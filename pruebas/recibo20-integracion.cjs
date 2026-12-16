'use strict';
const assert=require('node:assert/strict');
const {sim,config,QX:q}=require('../tools/base.cjs');
for(const file of ['escena03','meson14','equipo21','figuras22'])require('../dist/js/'+file+'.js');
sim.scene.actores=q.construir().actores;
const game=q.partida(config,{sim,solo:true,one:true,speed:1});
assert(game.command(0,{op:'punch'},0).ok);
const s=game.view(0), O=q.operar(sim,undefined,undefined,true);
const proj=q.proyectar(O,sim,config.reglas),a=O.actors,glove=a.primera1,receipt=a.recibo13;
const attached=()=>{
 assert(receipt.visible&&glove.visible&&glove.papel20);
 for(const k of ['tx','tz','pitch','roll','cos','sin','hand'])assert.equal(receipt[k],glove[k]);
 assert.equal(receipt.door.y,glove.door.y);
};
const cx=q.sitios.v4.x,eye=[cx-.11,1.62,4.63],clip={intersectsSphere:()=>false};
function draw(t,yaw,pitch){
 s.clock=t;proj.sync(structuredClone(s));
 const view=[eye,yaw,pitch];
 O.tick();O.view(...view);proj.draw(view);
 if(t%100===0){
  const f=q.figuras22.prepare(sim.scene,eye,clip);
  if(glove.visible){assert(f.hidden.has(glove));assert(f.streams.length)}
  for(const stream of f.streams){
   assert(Array.from(stream.v.subarray(0,14*stream.count)).every(Number.isFinite));
  }
 }
}
s.players[0].label16='Q-17';
for(let n=0;n<120;n++){draw(n*10,n*.22,1.546*Math.sin(.12*n));attached()}
s.players[0].label16=null;s.players[0].receipt={code:'Q-18',win:4};
for(let n=120;n<240;n++){draw(n*10,n*.22,1.546*Math.sin(.12*n));attached()}
s.players[0].receipt=null;
s.shift.handOff={i:0,win:4,at:2400,no:6,code:'Q-18'};
s.shift.people=[{no:6,style:8,base:8,variante:2,step:'entrega',win:4,x:cx,z:3.2,yaw:Math.PI,sit:0,receipt:true}];
for(let n=240;n<=345;n++){
 draw(n*10,0,-.4);
 if(O.visualMs<2930)attached();
 if(O.visualMs>=2930){assert(receipt.visible);assert(!a.publico8ticket.visible);assert.equal(receipt.tx,a.publico8ticket.tx)}
}
assert(!glove.papel20);
console.log('OK · 346 cuadros de escena · proyección, embalaje, operaciones y geometría de los guantes en el motor');
