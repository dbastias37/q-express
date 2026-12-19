'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),vm=require('node:vm');
const {setTimeout:delay}=require('node:timers/promises');
const {WebSocket}=require('ws');
const servicio=require('../servidor.cjs');
const {QX:q,sim,config}=require('../tools/base.cjs');
const cliente=require('../windows/cliente.cjs');
require('../dist/js/escena03.js');
async function until(fn){
 for(let n=0;n<250;n++){if(fn())return;await delay(10)}
 throw Error('Tiempo agotado: '+fn)
}
const src=fs.readFileSync(require.resolve('../dist/js/conexion.js'),'utf8');
async function sockets(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-red-'));
 const host=servicio({dir,info:()=>({authoritative:true})}),clients=[];
 await new Promise(resolve=>host.server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+host.server.address().port;
 function connect(pc){
   const user={player:{},received:[],views:0,errors:[],http:0};
   const home=pc?'http://127.0.0.1:17724':origin;
   class Socket extends WebSocket{
     constructor(url){
       super(url,{origin:home});user.ws=this;
       this.on('message',b=>{if(JSON.parse(b).status===200)user.replies++})
     }
   }
   const QX={local:{i:0},serverReady:Promise.resolve(pc?{desktop:true,invite:origin}:{})};
   vm.runInNewContext(src,{QX,URL,location:{origin:home},WebSocket:Socket,AbortSignal,
     addEventListener(){},removeEventListener(){},setTimeout,clearTimeout,setInterval,clearInterval,
     fetch:(url,opt)=>{user.http++;return fetch(origin+'/'+url,opt)}});
   user.replies=0;
   user.sim={player:user.player};
   user.client=QX.conexion({sim:user.sim,onView(v){user.view=v;user.views++},
     onMotion(steps){user.received.push(...steps)},onError:e=>user.errors.push(e),onDisconnect:e=>user.errors.push(e)});
   clients.push(user);return user
 }
 try{
   const a=connect(true),b=connect(false);
   const code=await a.client.connect('create');
   await b.client.connect('join',code);
   await until(()=>a.replies&&b.replies&&a.view.online[1]);
   const room=host.rooms.get(code),s=room.game.state;
   assert.equal(host.fastCount(room),2);
   assert(a.client.network.startsWith('WebSocket'));
   const begin=a.player.x;
   // Bloquear sólo las respuestas generales en J1. Los pasos deben llegar
   // en ambos sentidos sin esperar otro estado, incluso con dicha vista pendiente.
   const emit=a.ws.emit.bind(a.ws),held=[];
   a.ws.emit=function(kind,...args){
     if(kind==='message'&&JSON.parse(args[0]).status){held.push(args);return true}
     return emit(kind,...args)
   };
   await until(()=>held.length);
   for(let n=0;n<6;n++){
     a.player.x+=.014;b.player.x-=.014;
     a.client.step();b.client.step()
   }
   await until(()=>a.received.at(-1)?.[0]===b.player.x&&b.received.at(-1)?.[0]===a.player.x);
   assert.equal(a.view.players[1].x,b.player.x);assert.equal(b.view.players[0].x,a.player.x);
   assert.equal(held.length,1);
   a.ws.emit=emit;emit('message',...held[0]);
   await until(()=>a.view.players[1].x===b.player.x);
   assert.equal(a.http,1);assert.equal(b.http,1);
   assert.equal(s.players[0].x,a.player.x);
   const accepted=a.player.x;
   a.player.x+=30;a.client.step(true);a.player.x+=.01;a.client.step(true);
   await until(()=>a.player.x===accepted);
   assert.equal(s.players[0].x,accepted);
   assert(!b.received.some(step=>step[0]>begin+1));
   console.log('OK · Pasos bidireccionales con vista pendiente, corrección y descarte de pasos en vuelo');
   for(const u of clients)assert((await u.client.command({op:'punch'})).ok);
   await until(()=>a.view.phase==='live');
   const door=sim.scene.puertas.find(d=>d.id==='entrada');
   assert(!q.pasoAbierto(s,door.id));
   Object.assign(s.players[0],{x:door.x,y:door.y,z:door.z+.12});
   Object.assign(a.player,{x:door.x,y:door.y,z:door.z-.12});a.client.step(true);
   await until(()=>a.player.z===door.z+.12);
   assert.equal(s.players[0].z,door.z+.12);
   console.log('OK · Acción en orden y puerta cerrada en el canal de movimiento');
   // Una vista todavía no procesada no debe retener el tiro ni alterar
   // la dirección si el jugador ya está girando al llegar la confirmación.
   const parcel=Object.values(s.box)[0];
   Object.assign(parcel,{loc:'mano0',g:2000,size:1});
   Object.assign(s.players[0],{x:6.4,z:10,y:0,yaw:0,pitch:.15});
   Object.assign(a.player,s.players[0]);
   await until(()=>a.view.boxes.some(v=>v.uid===parcel.uid&&v.loc==='mano0'));
   const energy=s.players[0].life.energy;
   a.sim.cargaTiro=.65;
   await until(()=>b.view.cargaRival===.65);
   assert.equal(a.view.cargaRival,undefined);
   assert.equal(parcel.loc,'mano0');assert.equal(s.players[0].life.energy,energy);
   a.sim.cargaTiro=1.2;
   await until(()=>b.view.cargaRival===undefined);
   a.sim.cargaTiro=0;
   console.log('OK · Carga visual por WebSocket sin gasto, sin cambio de dueño y sin aceptar valores fuera de rango');
   held.length=0;
   a.ws.emit=function(kind,...args){
     if(kind==='message'&&JSON.parse(args[0]).status){held.push(args);return true}
     return emit(kind,...args)
   };
   await until(()=>held.length===1);
   const throwResult=a.client.command({op:'lanzar',code:parcel.id,fuerza:.65});
   a.player.yaw=1;a.client.step(true);
   await until(()=>held.length===2);
   assert.equal(parcel.flight.yaw,0);
   assert.equal(s.players[0].yaw,1);
   assert.equal(s.events.filter(e=>e.kind==='lanzada').length,1);
   a.ws.emit=emit;
   for(const args of held)emit('message',...args);
   assert((await throwResult).ok);
   assert.equal(a.view.boxes.find(v=>v.uid===parcel.uid).loc,'vuelo');
   assert.equal(a.http,1);
   console.log('OK · Tiro sin esperar una consulta previa, dirección al soltar y cobro único');
   a.ws.terminate();
   await until(()=>a.http>1);
   a.player.yaw+=.2;a.client.step();
   await until(()=>s.players[0].yaw===a.player.yaw);
   assert.equal(host.fastCount(room),1);
   assert(a.client.network.startsWith('HTTP'));
   assert.deepEqual(a.errors,[]);assert.deepEqual(b.errors,[]);
   console.log('OK · Cambio a HTTP sin perder la sala ni duplicar la acción');
   const real=global.fetch;
   try{
     for(const same of [true,false]){
       const calls=[];
       global.fetch=async(url,opts)=>{
         calls.push(url);
         if(url==='http://127.0.0.1:8080/servicio.json'&&!same)return Response.json({authoritative:true,instance:'otro',version:'qx-host-1'});
         return real(origin+new URL(url).pathname,opts)
       };
       const proxy=cliente();
       const c=await proxy.request({type:'create'});
       assert.equal(c.loopback,same);
       await proxy.request({type:'sync',token:c.token,session:c.session,code:c.code});
       assert.equal(calls.at(-1)==='http://127.0.0.1:8080/sala',same)
     }
   }finally{global.fetch=real}
   console.log('OK · Atajo en el PC anfitrión sólo si coincide la instancia pública')
 }finally{
   for(const u of clients)u.client.stop();
   host.server.close();host.server.closeAllConnections();fs.rmSync(dir,{force:true,recursive:true})
 }
}
function render(stride){
 sim.scene.actores=q.construir().actores;
 const O=q.operar(sim,undefined,undefined,true),rig=q.proyectar(O,sim,config.reglas);
 const state=q.partida(config,{sim}).view(0),p=state.players[1];
 state.online=[true,true];Object.assign(p,{x:14,y:0,z:5.8,yaw:3.13,pitch:0});
 rig.sync(state,true);
 let delivered=0,prior=14,stalls=0,maxJump=0;
 const lag=[];
 // Pasos a 60 Hz, dos por paquete, 50 ms de tránsito y 0–50 ms de variación.
 // Las ráfagas llegan en orden, como en WebSocket.
 for(let n=1;n<=390;n++){
   O.tick();
   while(delivered<360){
     const k=delivered/2,at=delivered+2+3+[0,1,0,2,0,0,3,0,0,1][k%10];
     if(n<at)break;
     const steps=[1,2].map(h=>[14-(delivered+h)*.03,0,5.8,h===1?3.13:-3.13,0]);
     p.x=steps[1][0];p.yaw=steps[1][3];rig.motion(steps);delivered+=2
   }
   if(!(n%6))rig.sync(state,true);
   if(n%stride)continue;
   O.view([4,1.62,6],-Math.PI/2,0);rig.draw();
   const x=O.actors.colegasombra.tx;
   assert(x>=p.x-1e-6&&x<=prior+1e-6,'Movimiento fuera del tramo confirmado');
   if(n>50&&n<=350){
     if(Math.abs(prior-x)<1e-6)stalls++;
     maxJump=Math.max(maxJump,(prior-x)/stride);
     lag.push((n-(14-x)/.03)*1000/60)
   }
   prior=x
 }
 const mean=lag.reduce((x,y)=>x+y)/lag.length;
 console.log(60/stride+' FPS · desfase medio '+mean.toFixed(1)+' ms · cuadros detenidos '+stalls+' · paso máximo '+maxJump.toFixed(4));
 assert(Math.abs(prior-p.x)<1e-6);assert(mean<150&&stalls===0&&maxJump<.042)
}
sockets().then(()=>{render(1);render(2)}).catch(e=>{console.error(e);process.exitCode=1});
