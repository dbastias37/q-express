'use strict';
const assert=require('node:assert/strict'),{config,sim,QX:q}=require('../tools/base.cjs');
const start=require('./inicio.cjs');
require('../dist/js/escena03.js');
assert.equal(q.clp(4500).replaceAll(/\s/g,''),'$4.500');
assert.equal(q.tienda.salary,4500);assert.equal(q.tienda.bonus,1000);
assert.deepEqual([...new Set(q.tienda.catalogo.map(p=>p.price))],[1000,2250,1500,4000,3000,3500,3600,4400,2800]);
const old=structuredClone(q.partida(config,{sim,solo:true}).state);delete old.moneda;
Object.assign(old.players[0].life,{balance:14,earned:18,spent:4});old.money=60;
for(let i=0;i<2;i++){
 const restored=q.partida(config,{sim,state:old}).state;
 assert.equal(restored.players[0].life.balance,3500);assert.equal(restored.players[0].life.earned,4500);
 assert.equal(restored.players[0].life.spent,1000);assert.equal(restored.money,60)
}
const f=start().open().intake(0).intake(1).intake(2).docs().at(30);
assert.equal(f.g.view(0).performance,null);
assert.equal(f.g.view(0).doors.entrada,true);
f.retire(0);
assert.equal(f.g.view(0).doors.salida,true);
assert.equal(f.g.view(0).performance,100);
assert.equal(f.g.view(0).players[0].life.balance,2750);
f.at(65).ship('Q201').cargo('Q201').at(90).at(95).call(1).pickup(1).at(156).deliver(1);
assert.equal(f.g.view(0).performance,80);
f.at(165).retire(2).at(180).at(230).ship('Q202').cargo('Q202').finish();
assert.equal(f.g.view(0).performance,88);
assert.equal(f.s.history[0].medal,'Plata');assert.equal(f.s.money,100);
assert.equal(f.s.players[0].life.balance,4750);
f.buy('luz');assert.equal(f.s.money,40);assert.equal(f.s.players[0].life.balance,7000);
assert.equal(f.g.view(0).performance,null);
console.log('OK · Sueldo CLP, migración única, seis precios, prestigio, medalla, saldo y mejoras por prestigio');
const stage=q.construir();
sim.scene.actores=stage.actores;
const O=q.operar(sim,undefined,undefined,true),proj=q.proyectar(O,sim,config.reglas);
const state=q.partida(config,{sim,solo:true}).view(0);
state.phase='live';state.players[1].x=11;state.players[1].z=5.83;state.players[1].yaw=Math.PI/2;
state.boxes=[{id:'R102',uid:'001-R102',size:2,kind:'R',center:1,g:4850,loc:'mano1'}];
state.list=[{no:'A024',type:'retiro',code:'R101',win:1,red:true}];
const a=O.actors;
const pose=k=>[a[k].tx,a[k].door.y,a[k].tz];
const pts=[],legs=[],arms=[];
const step=()=>{
 state.clock+=1000/60;state.rev++;proj.sync(state);sim.tick();O.tick();O.view([2,1.62,6],0,0);proj.draw()
};
for(let j=0;j<420;j++){
 if(j<180)state.players[1].x-=1.6/60;step();
 if(j>350)pts.push(a.publico1mano1.tz);
 legs.push(a.colegamuslo1.pitch);
 if(j>50&&j<300){
  const b=O.boxes.find(Boolean),h=pose('colegamano1'),box=pose('c'+b.j);
  assert(Math.abs(Math.hypot(h[2]-box[2],h[0]-box[0])-b.w/2)<.055);
  assert(h[1]>=box[1]&&h[1]<=box[1]+b.h)
 }
}
const spread=x=>Math.max(...x)-Math.min(...x);
assert(spread(legs)>.4);assert(spread(pts)>.141);assert(a.publico1enojo.visible);
state.events=[{kind:'atendido',code:'R101'}];state.list=[];state.boxes=[];
for(let j=0;j<300;j++){
 if(j<180)state.players[1].x+=1.6/60;step();arms.push(a.colegabrazo1.pitch);
 if(j===24)assert(a.publico1bulto.visible);
 if(j===120){assert(a.publico1.tz<0);assert(sim.scene.puertas.find(p=>p.id==='salida').visitor)}
}
assert(!a.publico1.visible);assert(spread(arms)>.38);
for(const k of stage.actores)if(k.visible)assert([k.tx,k.tz,k.door.y,k.pitch,k.cos,k.sin].every(Number.isFinite));
console.log('OK · 720 pasos, marcha, rodilla y brazo articulados, contacto de la mano con caja grande, reclamo y salida con encomienda');
