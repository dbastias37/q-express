'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const servicio=require('../servidor.cjs');
function recibir(mode){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-lag-'));
 let now=50000;
 const host=servicio({dir,now:()=>now});
 try{
   const a=host.api({type:'create',delta:1}),b=host.api({type:'join',code:a.code,delta:1});
   const sync=({code,session,token},extra)=>host.api({type:'sync',code,session,token,steps:[],delta:1,day:0,attempt:1,overlay:true,...extra});
   for(const u of [a,b])assert(sync(u,{id:'inicio',action:{op:'punch',day:0,attempt:1}}).result.ok);
   const s=host.rooms.get(a.code).game.state,box=Object.values(s.box)[0],[p,r]=s.players;
   Object.assign(box,{loc:'mano0',g:2000,size:1,fragil:false});
   Object.assign(p,{x:6.4,z:10,y:0,yaw:0,pitch:.15});
   Object.assign(r,{x:6.4,z:6,y:0,yaw:Math.PI,pitch:0});
   const action={op:'lanzar',code:box.id,day:0,attempt:1,fuerza:.67};
   assert(sync(a,{id:'throw',action}).result.ok);
   now+=200;const view=sync(b);
   now+=mode==='expired'?245:190;sync(a);
   assert(r.impacto&&box.flight.hit);
   if(mode==='otherHit')r.impacto={...r.impacto};
   if(mode==='busy')r.life.held='agua';
   if(mode==='bounce')box.flight.bounce=true;
   if(mode==='new')box.flight={...box.flight};
   const request={id:'catch',action:{...action,op:'atrapar',frame:mode==='foreign'?sync(a).frame:view.frame,elapsed:mode==='late'?180:5}};
   const result=sync(b,request).result;
   if(mode==='valid'){
     assert(result.ok);assert.equal(box.loc,'mano1');assert(!r.impacto&&!box.flight);
     assert(sync(b,request).result.ok);
     assert.equal(s.events.filter(e=>e.kind==='atrapada').length,1);
     assert(!s.events.some(e=>e.kind==='impacto'))
   }else{
     assert(!result.ok,mode);assert(box.flight&&r.impacto)
   }
 }finally{host.server.close();fs.rmSync(dir,{recursive:true,force:true})}
}
for(const mode of ['valid','expired','foreign','late','busy','bounce','new','otherHit'])recibir(mode);
console.log('OK · Recepción con 190 ms, duplicado, caducidad, otra sesión, manos ocupadas, rebote y cambio de vuelo');
const {QX:q,sim,config}=require('../tools/base.cjs');
for(const f of ['render','escena03','meson14','equipo21'])require('../dist/js/'+f+'.js');
const g=q.partida(config,{sim}),s=g.state,p=s.players[0],b=Object.values(s.box)[0];
s.phase='live';Object.assign(p,{x:6.4,z:10,y:0,yaw:0,pitch:0});
Object.assign(b,{loc:'piso',floor:{x:6.4,z:9,y:0,rot:0},size:1});
const scene={...sim.scene,actores:q.construir().actores};
const local={...sim,player:{...sim.player,...p},scene};
const O=q.operar(local,undefined,undefined,true),rig=q.proyectar(O,local,config.reglas);
const view=[[p.x,1.62,p.z],0,0];
const draw=()=>{O.tick();O.view(...view);rig.draw(view)};
const sync=()=>{const v=g.view(0);v.online=[true,true];rig.sync(v,true);draw()};
sync();
const gesture=rig.preview({op:'emote',kind:'saludo'});draw();assert(O.gesto(0));gesture(false);assert(!O.gesto(0));
const d=scene.puertas.find(d=>d.id==='personal'),door=rig.preview({op:'door',k:d.id,x:true});
assert(d.preview&&!d.open);door(false);assert(!d.preview&&!d.open);
const take=()=>rig.preview({op:'take',code:b.id});
let finish=take();draw();assert(O.preview.take&&!O.hand);sync();assert(O.preview.take&&!O.hand);
finish(false);draw();assert(!O.hand&&!O.preview);
finish=take();const start=O.frame;draw();b.loc='mano0';delete b.floor;sync();finish(true);
assert.equal(O.hand.holdStart,start);
finish=rig.preview({op:'drop',px:6.4,pz:9});
for(let j=0;j<22;j++)draw();
assert(O.preview.put&&O.hand);finish(false);draw();assert(O.hand&&!O.preview);
console.log('OK · Gestos, puerta, toma, confirmación y rechazo sin mutar la posesión');
Object.assign(b,{loc:'piso',floor:{x:6.4,z:9,y:0,rot:0},guide:{id:'guia',loc:'imp1',printer:1}});
sync();finish=rig.preview({op:'peel',k:1,code:b.id});draw();assert(!O.paper&&O.preview.paper);
b.guide.loc='papel0';sync();finish(true);assert(O.paper);
for(const op of ['paperDown','returnPaper','stick']){
 const k=op==='paperDown'?Object.keys(q.sitios).find(k=>k.startsWith('apoyo')):1;
 finish=rig.preview({op,k,code:op==='paperDown'?undefined:b.id});
 for(let j=0;j<35;j++)draw();
 assert(O.preview.paper&&O.paper);
 const actor=O.actors['e'+O.paper.q.j];assert([actor.tx,actor.door.y,actor.tz].every(Number.isFinite));
 finish(false);draw();assert(O.paper)
}
delete b.guide;
const k=q.local.envios[0];s.drawers=Object.fromEntries(q.local.envios.map(w=>[w,{at:-5000,open:false}]));
sync();finish=rig.preview({op:'pack',k,x:'open'});draw();
assert(O.preview.pack.drawers[k].open&&!O.estado.drawers[k].open);
finish(false);draw();assert(!O.estado.drawers[k].open);
console.log('OK · Guías, adhesión, devolución y cajón provisional sin cambios de inventario');
Object.assign(s.players[1],{x:6.6,y:0,z:10,yaw:0,pitch:0});
finish=take();draw();
const cmd={op:'take',code:b.id};
const other=g.command(1,cmd,s.clock,'primero');
assert(other.ok,other.msg);
const mine=g.command(0,cmd,s.clock,'segundo');assert(!mine.ok);
sync();finish(mine.ok);draw();
assert(!O.hand&&!O.preview);assert.equal(b.loc,'mano1');
console.log('OK · Dos tomas en el mismo instante, solo un dueño y animación local cancelada');
