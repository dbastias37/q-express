'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {config,sim,QX:q}=require('../tools/base.cjs'),service=require('../servidor.cjs'),fixture=require('./inicio.cjs');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'astra-'));let time=1000000,svc,base,players=[],sequence=0,bytes=0,posts=0;
const advance=n=>time+=n;
async function boot(){
 svc=service({dir:tmp,now:()=>time});await new Promise(ok=>svc.server.listen(0,'127.0.0.1',ok));base='http://127.0.0.1:'+svc.server.address().port+'/';
}
async function post(b,expect=200,delay=0){
 if(delay)await new Promise(ok=>setTimeout(ok,delay));
 const r=await fetch(base+'sala',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});
 const data=await r.text();bytes+=Buffer.byteLength(data);posts++;assert.equal(r.status,expect,data.slice(0,128));return JSON.parse(data)
}
async function login(type,i,code){
 const {token,session,view,code:c}=await post({type,code,token:type==='resume'?players[i].token:null});players[i]={code:c,token,session};return view
}
const sync=(i,action,steps,id='x'+ ++sequence,delay=0)=>post({...players[i],type:'sync',steps,id,action:action&&{day:0,...action}},200,delay);
async function cmd(i,op,k,x,code){
 const res=await sync(i,{op,k,x,code});assert(res.result.ok,JSON.stringify([op,res.result]));return res.view
}
async function walk(i,x,z){
 const view=(await sync(i)).view,p=view.players[i],a=sim.player;
 Object.assign(a,p,{side:0,bob:0,distance:0,phase:0});
 for(const d of sim.scene.puertas)d.open=!!view.doors[d.id];
 for(let n=0;n<54;n++)sim.tick();
 let batch=[];
 for(let j=0;Math.hypot(x-a.x,z-a.z)>.038;j++){
  assert(j<450,'Trayecto bloqueado en '+[a.x,a.y,a.z]+' hacia '+[x,z]);a.yaw=Math.atan2(a.x-x,a.z-z);sim.tick(1,0,true);advance(17);
  batch.push([a.x,a.y,a.z,a.yaw,0]);if(batch.length===10){assert(!(await sync(i,null,batch)).correct);batch=[]}
 }
 assert(!(await sync(i,null,batch)).correct)
}
async function close(){await new Promise(ok=>svc.server.close(ok))}
(async()=>{
 await boot();await login('create',0);const code=players[0].code;await login('join',1,code);await post({type:'join',code},409);
 assert(!(await sync(1,null,[[16,0,5,0,0]])).correct===false);
 await cmd(0,'role',null,'A');assert(!(await sync(1,{op:'role',x:'A'})).result.ok);await cmd(1,'role',null,'D');
 for(let i of [0,1]){await cmd(i,'punch');await cmd(i,'ready')}
 // Cruce de ida y regreso con los dos clientes reales de la sala.
 const runShop=async(i,k,pitch,yaw,fields={})=>{
    const {x,y,z}=(await sync(i)).view.players[i];
    const answer=await sync(i,{op:'shop',k,...fields},[[x,y,z,yaw,pitch]]);
    assert(answer.result.ok,answer.result.msg);return answer.view
 };
 const via=async(i,pts)=>{for(const [x,z] of pts)await walk(i,x,z)};
 const road=[[3.6,5.71],[3.6,2.24],[3.6,1.54],[16.85,1.54],[16.85,-1.65],[16.65,-6.1],[16.65,-15.68],[16.65,-17.16]];
 await cmd(0,'door','personal',true);await via(0,road.slice(0,4));
 await cmd(0,'door','entrada',true);await via(0,road.slice(4));
 await via(0,[[16.65,-19.87],[16.19,-20.62]]);
 const bill=await runShop(0,'buy',-.22,0,{id:2}),key=bill.players[0].life.held.key;
 assert.equal(bill.players[0].life.balance,3500);assert.equal(bill.money,0);
 const cashier=[[16.65,-17.14],[17.28,-16.83],[19.32,-16.48]];
 await via(0,cashier);await runShop(0,'place',-.475,0,{key});
 await via(0,cashier.slice().reverse());
 const paseo=[[16.65,-14.81],[5.88,-14.81],[5.88,-19.91],[6.53,-19.91]];
 await via(0,paseo);
 const toy=await runShop(0,'buy',-.188,0,{id:14}),obj=toy.players[0].life.held;
 assert.equal(toy.players[0].life.balance,500);assert(!obj.open);
 for(let n=0;n<2;n++)await runShop(0,'use',-.188,0,{key:obj.key});
 await runShop(0,'equip',0,0,{key:0});
 const peer=(await sync(1)).view.players[0].life;
 assert(!peer.held&&peer.pocket.length===1);assert.equal(peer.pocket[0].used,1);
 await via(0,paseo.slice(0,-1).reverse());
 console.log('OK · LAN a pie de OCHO a DOPAMINE MAXXING, compra, apertura, uso y bolsillo vistos por el segundo cliente');
 await via(0,road.slice().reverse());await walk(0,4.04,5.87);
 await via(1,[...road,...cashier.slice(1)]);
 const picked=await runShop(1,'pick',-.475,0,{key});
 assert.equal(picked.goods.length,0);assert.equal(picked.players[1].life.balance,4500);
 const drank=await runShop(1,'use',0,0,{key});assert(drank.players[1].life.held.empty);
 await walk(1,19.86,-16.24);
 await runShop(1,'discard',-.67,-Math.PI/2,{key});
 await walk(1,16.65,-17.17);await via(1,road.slice().reverse());await walk(1,4.96,5.87);
 console.log('OK · LAN a pie desde Personal hasta OCHO, compra de aloe, cesión en mesón, consumo, basura y regreso');
 advance(80000);assert.equal((await sync(0)).view.t,0);
 await walk(0,17.86,5.61);await walk(1,8.85,5.8);await walk(1,8.85,14.26);
 await cmd(1,'validate');let epoch=time;advance(6000);
 const res=await Promise.all([sync(0,{op:'order'},[],'doble',85),sync(0,{op:'order'},[],'doble')]);assert.deepEqual(res[0].result,res[1].result);
 await walk(1,11.125,14.26);await walk(1,12.22,13.305);await walk(1,17.19,10.95);
 await cmd(1,'channel','b0');advance(2200);await cmd(1,'take',null,null,'R101');await walk(1,16.08,12.02);
 let v=(await sync(0)).view;assert.equal(v.boxes[0].loc,'mano1');assert(v.players[1].yaw);
 await cmd(1,'channel','u0');await walk(0,10.65,5.78);await walk(0,10.65,7.83);
 const race=await Promise.all([0,1].map(i=>sync(i,{op:'take',code:'R101'})));assert.deepEqual(race.map(a=>a.result.ok),[true,false]);
 await cmd(0,'put','L1.5');await walk(0,10.65,5.78);await walk(0,1.5,5.99);
 time=Math.max(time,epoch+30000);await cmd(0,'call',1);await walk(0,10.65,5.78);await walk(0,10.65,7.83);await cmd(0,'take',null,null,'R101');
 await walk(0,10.65,5.78);await walk(0,1.5,5.99);
 const blocked=await sync(0,{op:'serve',code:'R101',k:1});
 assert(!blocked.result.ok);assert.match(blocked.result.msg,/boleta/i);
 const checked=await cmd(0,'read',1,null,'R101');
 assert(checked.list.find(o=>o.code==='R101').read);
 const delivery=await Promise.all([sync(0,{op:'serve',code:'R101',k:1},[],'d1'),sync(0,{op:'serve',code:'R101',k:1},[],'d2',115)]);
 assert.equal(delivery.filter(v=>v.result.ok).length,1);
 const room=svc.rooms.get(code);assert.equal(room.game.state.bill.length,1);
 console.log('OK · 2 clientes HTTP, entrada por código, tercer acceso rechazado, desplazamiento físico, D1 repetido, R101 completo y carrera de posesión · 85 y 115 ms');
 const old=players[1];advance(5200);assert.equal((await sync(0)).view.online[1],false);
 const recovered=await login('resume',1,code);assert.equal(recovered.players[1].role,'D');await post({...old,type:'sync'},409);
 await walk(1,12.22,13.305);await walk(1,11.125,14.26);await walk(1,8.85,14.26);await walk(1,8.85,8.7);
 await cmd(1,'meet');await walk(0,8.85,5.83);await walk(0,8.85,8.7);await cmd(0,'meet');await walk(0,8.85,14.26);await cmd(0,'validate');
 time=epoch+125000;let [u,v2]=await Promise.all([sync(0),sync(1)]);
 assert.equal(u.view.list.find(o=>o.code==='R102').seconds,30);assert(!JSON.stringify(v2).includes('naranjo'));assert(!v2.view.list.some(o=>o.seconds));
 console.log('OK · desconexión, recuperación con sesión anterior revocada, relevo físico y aviso de R102 privado en el segundo 125');
 time=epoch+300000;assert.equal((await sync(1)).view.phase,'lost');await close();await boot();let lost=await login('resume',0,code);
 assert.equal(lost.phase,'lost');assert(!(await sync(0,{op:'close'})).result.ok);
 console.log('OK · derrota persistente al reiniciar el servidor');
 // Cargar un punto de control obtenido jugando la ruta con el controlador.
 let f=fixture({caminar:true}).open().intake(0).intake(1).intake(2).docs().at(30).retire(0).at(65).ship('Q201').cargo('Q201').at(90).relay().at(95).retire(1).at(165).retire(2).at(180).relay().at(230).ship('Q202').cargo('Q202');
 f.go(f.A(),17.86,5.61).doIt(f.A(),'release').next(6.1);
 await login('create',0);let c=players[0].code;await login('join',1,c);
 const saved=svc.rooms.get(c);saved.game=q.partida(config,{state:structuredClone(f.s),sim});saved.epoch=time-f.s.clock;
 assert(!(await sync(1,{op:'close'})).result.ok);
 assert(!(await sync(f.A(),{op:'lock'})).result.ok);
 await walk(f.A(),4.49,5.83);
 const locked=await cmd(f.A(),'lock');
 assert(locked.locked&&!locked.doors.entrada&&!locked.doors.salida);
 assert((await sync(f.D())).view.locked);
 assert(!(await sync(f.A(),{op:'lock'})).result.ok);
 assert(!(await sync(f.D(),{op:'close'})).result.ok);
 for(const [x,z] of [[12.32,13.21],[11.12,14.27],[8.85,14.26],[8.85,5.83],[4.96,5.83]])await walk(f.D(),x,z);
 await Promise.all([cmd(1,'close'),cmd(0,'close')]);
 assert.equal(saved.game.state.history.length,1);assert.equal(saved.game.state.money,100);
 await cmd(0,'buy',null,'mesa');await cmd(1,'buy',null,'luz');assert.equal(saved.game.state.money,100);await cmd(1,'buy',null,'mesa');
 assert.equal(saved.game.state.day,1);assert.equal(saved.game.state.money,10);
 await close();await boot();const after=await login('resume',0,c);
 assert.equal(after.money,10);assert.equal(after.name,'Costa');assert.equal(after.upgrade,'mesa');
 console.log('OK · cierre simultáneo, votos discrepantes, compra única y llegada a Costa tras reiniciar · '+posts+' respuestas, '+Math.round(bytes/posts)+' bytes medios JSON por respuesta')
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(svc?.server.listening)await close();fs.rmSync(tmp,{recursive:true,force:true})});
