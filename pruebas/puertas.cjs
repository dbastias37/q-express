// Cruces con el controlador de producción. Una sola pulsación, incluso a ras de la hoja.
'use strict';
const assert=require('node:assert/strict');
const {sim,QX:q,config}=require('../tools/base.cjs');
const {motor}=require('../tools/autoridad.cjs');
const a=sim.player,doors=sim.scene.puertas;
const pose=(d,side,gap,offset=0)=>({
 x:d.x+(d.angle?side*gap:offset),y:d.y,z:d.z+(d.angle?offset:side*gap),
 yaw:d.angle?side*Math.PI/2:side>0?0:Math.PI,pitch:0
});
const distance=(d,p)=>d.angle?p.x-d.x:p.z-d.z;
function step(d,count,f=0,run=false){
 for(let n=0;n<count;n++){
   const old=d.t,x=a.x,z=a.z;
   sim.tick(f,0,run);
   assert(Math.abs(d.t-old)<=sim.dt/.63+1e-8,d.id+' saltó');
   if(!f){assert.equal(a.x,x);assert.equal(a.z,z)}
   for(const l of d.leaves){
     assert(!sim.touches(l.rect,a.x,a.z,a.y),d.id+' atravesó al jugador');
     assert.equal(l.rect.body.position.x,l.rect.x);
     assert.equal(l.rect.body.position.z,l.rect.z)
   }
 }
}
function reset(d){
 Object.assign(a,{x:6,z:6,y:0});sim.doorPartner=null;d.open=false;
 step(d,54);assert.equal(d.t,0);assert(!d.blocked)
}
for(const d of doors){
 for(const side of [-1,1])for(const offset of d.id==='personal'?[-.2,0,.2]:[0]){
   Object.assign(a,pose(d,side,1.2,offset));
   step(d,50,1);assert(side*distance(d,a)>.3);assert.equal(d.t,0);
   assert.equal(sim.use(),d.id);
   step(d,60,1,side===1);
   assert.equal(d.t,1);assert(side*distance(d,a)<-.4,d.id+' quedó atascada');
   reset(d)
 }
 // El cierre ya empezó. El jugador llega al centro y se detiene.
 Object.assign(a,pose(d,-1,1.25));d.open=true;step(d,50);
 d.open=false;step(d,7);assert(d.t>0&&d.t<1);
 Object.assign(a,pose(d,-1,.02));
 step(d,100);assert.equal(d.t,1);assert(d.blocked&&!d.open);
 for(let k=0;k<30;k++){step(d,1);assert.equal(d.t,1)}
 step(d,20,1,true);step(d,55);assert.equal(d.t,0);assert(!d.blocked);
 // La cámara del compañero también debe mantener libre el paso.
 Object.assign(a,pose(d,-1,1.25));d.open=true;step(d,50);
 sim.doorPartner=pose(d,1,.04);d.open=false;step(d,60);
 assert(d.blocked&&d.t===1);reset(d);
 console.log('OK · '+d.id+' · ambos lados, interrupción, reapertura y cierre automático')
}
const entrance=doors.find(d=>d.id==='entrada');
// Un obstáculo llega a media apertura. La bisagra solo invierte al llegar al marco.
Object.assign(a,pose(entrance,-1,1.7));entrance.open=true;step(entrance,8);
Object.assign(a,pose(entrance,1,.59));
let last=entrance.leaves[0].rect.angle;
for(let n=0;n<90;n++){
 step(entrance,1);
 const next=entrance.leaves[0].rect.angle;
 assert(Math.abs(next-last)<.052);last=next
}
assert(entrance.t===1&&entrance.swing===-1);
reset(entrance);
// Si las dos caras están ocupadas, basta con despejar una de ellas.
Object.assign(a,pose(entrance,-1,.55));sim.doorPartner=pose(entrance,1,.55);
entrance.open=true;step(entrance,65);assert(entrance.blocked&&entrance.t<1);
sim.doorPartner=null;step(entrance,50);assert.equal(entrance.t,1);
reset(entrance);
console.log('OK · Giro continuo, bloqueo por ambos lados y reanudación sin otra pulsación');

// Partida en red. J1 cierra mientras J2 cruza. Salir del vano consume el paso.
let id=0,now=10000;
const server=motor({config,sim,mundo:()=>({sim,QX:q}),now:()=>now,secret:()=>String(++id),save(){}});
const room=server.init('ABCDEF'),s=room.game.state;
const auth=['create','join'].map(type=>server.api(room,{type}));
function sync(i,steps,action){
 now+=300;
 const {token,session}=auth[i];
 const out=server.api(room,{type:'sync',token,session,id:String(++id),steps,action});
 if(action)assert(out.result.ok,out.result.msg);
 return !out.correct
}
for(const d of doors){
 const at=gap=>{const {x,y,z,yaw}=pose(d,1,gap);return [x,y,z,yaw,0]};
 Object.assign(s.players[0],pose(d,-1,1));Object.assign(s.players[1],pose(d,1,.7));
 const toggle=x=>sync(0,[],{day:s.day,op:'door',k:d.id,x});
 toggle(true);assert(sync(1,[at(.12)]));toggle(false);
 assert(!q.pasoAbierto(s,d.id));assert(sync(1,[at(-.12),at(-.64)]));
 assert(!sync(1,[at(.12)]),'Se pudo volver a cruzar '+d.id+' cerrada')
}
s.locked=true;s.doors.entrada=true;s.visitas.entrada=s.clock+999;
assert(!q.pasoAbierto(s,'entrada'));
assert(!room.game.command(0,{op:'door',k:'entrada',x:true}).ok);
console.log('OK · Dúo online, cruce pendiente, rechazo al reingreso y cierre con llave')

// La fila actual usa las posiciones reales, incluidas las visitas automáticas.
require('../dist/js/escena03.js');
sim.scene.actores=q.construir().actores;
const O=q.operar(sim,undefined,undefined,true),rig=q.proyectar(O,sim,config.reglas);
const view=q.partida(config,{sim}).view(0);
view.online=[true,true];
function draw(){
 rig.sync(view,true);O.tick();O.view(sim.camera(),a.yaw,a.pitch);rig.draw()
}
for(const d of doors.filter(d=>q.puertaPublica(d.id))){
 view.shift.people=[{...pose(d,-1,1),no:'A024',style:1,sit:0}];
 draw();step(d,52);assert(d.open&&d.visitor&&d.t===1);
 Object.assign(view.players[1],pose(d,1,.09));
 view.shift.people=[];draw();step(d,55);assert(!d.open&&d.blocked&&d.t===1);
 view.online[1]=false;draw();step(d,55);assert.equal(d.t,0);
 view.online[1]=true;view.locked=true;view.shift.people=[{...pose(d,-1,1),no:'A024',style:1,sit:0}];
 draw();step(d,55);assert(!d.visitor&&!d.open&&d.t===0);
 view.locked=false
}
console.log('OK · Clientes en ambas puertas, compañero en el paso, desconexión y llave')

// Al reanudar en mitad del paso el modelo vuelve a construirse desde cero.
for(const d of doors){
 const saved=q.partida(config,{sim,solo:true,one:true}).view(0);
 Object.assign(a,pose(d,1,.13));Object.assign(saved.players[0],a);
 saved.doors[d.id]=d.id!=='salida';
 const scene=q.proyectar(q.operar(sim,undefined,undefined,true),sim,config.reglas);
 scene.sync(saved);assert.equal(d.t,1);
 assert.equal(d.open,saved.doors[d.id]);
 step(d,20,1,true);assert(distance(d,a)<-.55);reset(d)
}
console.log('OK · Reanudar dentro de las cinco puertas, incluso con el cierre pendiente')
