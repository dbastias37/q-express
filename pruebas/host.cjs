// Esta prueba usa tres procesos lógicos con sockets reales, datos y claves desechables.
'use strict';
const assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {setTimeout:delay}=require('node:timers/promises');
const servicio=require('../servidor.cjs'),{relay,dial}=require('../tools/enlace.cjs');
const cliente=require('../windows/cliente.cjs'),{destino,privado}=require('../windows/red.cjs');
const pair=()=>crypto.generateKeyPairSync('ed25519',{publicKeyEncoding:{type:'spki',format:'pem'},privateKeyEncoding:{type:'pkcs8',format:'pem'}});
const listen=app=>new Promise(resolve=>app.server.listen(0,'127.0.0.1',()=>resolve('http://127.0.0.1:'+app.server.address().port)));
const wait=async fn=>{for(let n=0;n<200;n++){if(fn())return;await delay(20)}throw Error('Tiempo de espera agotado')};
const post=async(url,b,status=200)=>{
 const r=await fetch(url+'/sala',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});
 const data=await r.json();assert.equal(r.status,status,b.type+' '+(data.error||''));return data
};
const sync=({code,session,token},extra={})=>({type:'sync',code,session,token,steps:[],day:0,attempt:1,overlay:true,...extra});
(async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-host-'));
 const keys=pair(),remote=relay(keys.publicKey);
 let t=50000,link,bad,other,denied=false,duplicate=false;
 const host=servicio({dir,now:()=>t}),web=servicio({dir:path.join(dir,'web'),remote});
 let desktop;
 try{
   const home=await listen(host),url=await listen(web);
   assert.equal(privado('8.8.8.8'),false);assert(privado('100.85.2.5'));
   assert.equal(destino('192.168.2.3'),'http://192.168.2.3:8080');
   assert.equal(destino('https://pc.amigos.ts.net:8443/?sala=ABCD22'),'https://pc.amigos.ts.net:8443');
   for(const u of ['file:///','http://example.org','https://pc.ts.net.example.org/','https://x:y@host.ts.net'])assert.throws(()=>destino(u));
   assert.equal((await fetch(home+'/anfitrion.key')).status,404);
   assert.equal((await fetch(home+'/partidas/ABCDEF.json')).status,404);
   await post(url,{type:'create'},503);
   bad=dial({url,privateKey:pair().privateKey,api:host.api,report:ok=>{denied=!ok}});
   await wait(()=>denied);bad.stop();assert(!remote.status().hostOnline);
   const dialHost=()=>dial({url,privateKey:keys.privateKey,api:host.api});
   link=dialHost();await wait(()=>link.online);
   other=dial({url,privateKey:keys.privateKey,api:host.api,report:ok=>{duplicate=!ok}});
   await wait(()=>duplicate);other.stop();assert(link.online);
   console.log('OK · Firma del anfitrión, rechazo de duplicados y aislamiento de los archivos privados');
   const proxy=cliente('127.0.0.1');
   // El proxy de escritorio solo acepta el puerto privado 8080. Redirigir el destino
   // de la prueba a un puerto efímero sin reservar el puerto real en el equipo.
   const actual=global.fetch;
   global.fetch=(address,opts)=>actual(typeof address==='string'?address.replace('http://127.0.0.1:8080/',url+'/'):address,opts);
   desktop=servicio({dir:path.join(dir,'cliente'),remote:proxy});
   const app=await listen(desktop);
   const a=await post(url,{type:'create',delta:1}),b=await post(home,{type:'join',code:a.code});
   const c=await post(app,{type:'create'}),d=await post(url,{type:'join',code:c.code});
   assert.equal(a.i,0);assert.equal(b.i,1);assert.equal(c.i,0);assert.equal(d.i,1);
   assert.notEqual(a.code,c.code);assert.equal(host.rooms.size,2);assert(!web.rooms.size&&!desktop.rooms.size);
   await post(app,{type:'join',code:a.code},409);await post(home,sync(c,{code:a.code}),403);
   const patch=await post(url,sync(a,{delta:1,base:a.frame}));
   assert(!patch.view&&patch.changed&&patch.base===a.frame&&!patch.token);
   assert.equal(patch.changed.online[1],true);
   assert((await post(url,sync(a,{delta:1,base:'lost'}))).view);
   console.log('OK · Dos salas y cuatro jugadores por web, cliente y host. Tercero rechazado y recuperación de estados');
   for(const p of [a,b])assert((await post(url,sync(p,{id:'inicio',action:{op:'punch',day:0,attempt:1}}))).result.ok);
   const vote={pause:true,restart:true};
   await post(home,sync(a,vote));const alone=await post(url,sync(b,{pause:true}));
   assert(alone.view.restartRequested&&!alone.view.pausedTogether);t+=850;
   const still=await post(url,sync(b,{pause:true}));
   assert(still.view.clock>alone.view.clock);assert.equal(still.view.attempt,1);
   await post(url,sync(a));assert(!(await post(home,sync(b))).view.restartRequested);
   await post(url,sync(a,vote));t+=10200;assert.equal((await post(url,sync(b,vote))).view.attempt,1);
   assert.equal((await post(home,sync(a,vote))).view.attempt,2);
   assert.equal((await post(url,sync(b,vote))).view.attempt,2);
   assert.equal((await post(app,sync(c))).view.attempt,1);
   console.log('OK · Reloj activo con los dos menús, aviso, cancelación, caducidad y un único reinicio en la sala correcta');
   link.stop();await wait(()=>!remote.status().hostOnline);await post(app,sync(c),503);
   link=dialHost();await wait(()=>link.online);assert((await post(app,sync(c))).view);
   host.flush();host.rooms.clear();await post(url,sync(c),410);
   const fresh=await post(url,{type:'resume',code:c.code,token:c.token});
   assert.equal(fresh.i,0);assert.notEqual(fresh.session,c.session);
   await post(app,sync(c),409);await post(url,sync(fresh));
   console.log('OK · Caída del puente, reconexión del host, sesión recuperada y credencial antigua rechazada')
 }finally{
   bad?.stop();other?.stop();link?.stop();remote.stop();
   for(const item of [host,web,desktop])if(item){item.server.close();item.server.closeAllConnections()}
   fs.rmSync(dir,{force:true,recursive:true})
 }
})().catch(e=>{console.error(e);process.exitCode=1})
