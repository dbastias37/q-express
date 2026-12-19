// Dos terminales locales, una jornada y un reloj controlado por la prueba.
'use strict';
const assert=require('node:assert/strict');
const {QX,config,sim}=require('../tools/base.cjs');
require('../dist/js/dividida19.js');
require('../dist/js/controles19.js');
const {session}=QX.dividida19;
function partida(opts={}){
 let t=0,saved,relocate;
 const seats=[0,1].map(i=>({i,sim:i?{player:{}}:sim,receive(view){this.v=view}}));
 const game=session({qx:QX,config,seats,now:()=>t,difficulty:'normal',incidencias:true,
   onSave:s=>saved=structuredClone(s),onMove:i=>relocate=i,...opts});
 const view=i=>seats[i].v;
 function pose(i,x,z,y=0){Object.assign(seats[i].sim.player,{x,y,z})}
 function wait(n){t+=n;game.tick()}
 function command(i,op,extra={},ok=true){
   const result=game.command(i,{op,...extra});
   assert.equal(result.ok,ok,op+' · '+result.msg);
   assert.equal(view(0).clock,view(1).clock);
   assert.equal(view(0).rev,view(1).rev)
 }
 return {game,pose,wait,view,command,seats,get saved(){return saved},get relocate(){return relocate}}
}
function abrir(g){
 g.command(1,'punch');g.command(1,'punch',{},false);g.wait(6000);
 assert.equal(g.view(0).phase,'prep');
 assert.equal(g.view(0).clock,0);
 g.command(0,'punch');g.wait(6500);
 assert.equal(g.view(1).phase,'live');
 assert.equal(g.view(1).truck,'listo');
 assert.equal(g.view(1).clock,6500)
}
const g=partida();
assert(g.view(0).players.every(p=>!p.role));
assert.deepEqual(g.view(1).players,g.view(0).players);
assert.notEqual(g.view(0).players,g.view(1).players);
assert.equal(g.view(0).i,0);assert.equal(g.view(1).i,1);
abrir(g);
g.pose(0,17.86,5.61);g.pose(1,12.125,11.933,2.88);
g.command(1,'order',{},false);g.command(0,'order');
const code=g.view(0).rows[0].codigo;
g.command(1,'draft',{code,x:'L1'});
// J1 edita abajo y J2 sigue desde arriba. Una edición obsoleta se rechaza.
g.pose(0,QX.sitios.pc3.x,5.7);
g.command(0,'draft',{k:3,code,x:'L2',previous:'L1'});
assert.equal(g.view(1).rows[0].entry,'L2');
g.command(1,'draft',{code,x:'Falta',previous:'L1'},false);
g.command(1,'draft',{code,x:'L1',previous:'L2'});
g.command(0,'mark',{code,x:'Conforme'});
assert.equal(g.view(0).rows[0].mark,'Conforme');
assert.equal(g.view(1).rows[0].entry,'L1');
assert.deepEqual(g.view(0).rows,g.view(1).rows);
g.pose(1,17.18,QX.sitios.b0.z,2.88);
g.command(1,'channel',{k:'b0'});g.wait(2300);
g.command(1,'take',{code});
assert(g.view(0).boxes.some(b=>b.id===code&&b.loc==='mano1'));
g.seats[1].sim.cargaTiro=.53;g.wait(0);
assert.equal(g.view(0).cargaRival,.53);assert.equal(g.view(1).cargaRival,undefined);
g.seats[1].sim.cargaTiro=0;g.wait(0);assert.equal(g.view(0).cargaRival,undefined);
g.command(0,'take',{code},false);
g.pose(1,QX.sitios.u0.x,12.02,2.88);g.command(1,'channel',{k:'u0'});
g.wait(2100);g.pose(0,QX.sitios.a0.x,7.82);g.command(0,'take',{code});
assert(g.view(1).boxes.some(b=>b.id===code&&b.loc==='mano0'));
console.log('OK · Fichajes, orden, inventario común y una caja de B1 a los dos pisos');
g.game.pause(true);
const prev=g.saved;
g.wait(50000);g.command(0,'mark',{code,x:'Falta'},false);
assert.deepEqual(prev,g.saved);
g.game.pause(false);g.wait(250);
assert.equal(g.view(0).clock,prev.clock+250);
g.game.save();
const back=partida({state:g.saved});
assert.deepEqual(back.view(1).players,g.view(1).players);
assert.deepEqual(back.view(0).boxes,g.view(0).boxes);
assert.equal(back.view(0).clock,prev.clock+250);
back.wait(800);assert.equal(back.view(0).clock,prev.clock+1050);
console.log('OK · Pausa y reanudación sin consumir tiempo ni duplicar la caja');
const original=partida();
const retry=partida({state:{...original.saved,phase:'lost',reason:'ventana'}});
retry.command(1,'retry');
assert(retry.view(0).players.every(p=>!p.punched&&!p.role));
assert.equal(retry.view(0).phase,'prep');
const tutorial=partida({practice:true});
assert(tutorial.view(0).practice&&tutorial.view(1).practice);
assert.equal(tutorial.saved,undefined);
const next=partida({state:{...original.saved,phase:'balance',day:6,history:[{}]}});
next.command(0,'buy',{x:'ahorro'});assert.equal(next.relocate,undefined);
next.command(1,'buy',{x:'ahorro'});assert.equal(next.relocate,1);assert.equal(next.saved.day,7);
assert.equal(next.saved.phase,'prep');
assert(next.saved.players.every(p=>!p.punched&&!p.role));
console.log('OK · Acceso libre, reintento, tutorial aislado y dos votos para el traslado');
const pad={axes:[.08,-.06,.92,-.92]};
assert.deepEqual(QX.controles19.stick(pad,0),[0,0]);
const [x,y]=QX.controles19.stick(pad,2);
assert(x>0&&y<0&&Math.abs(Math.hypot(x,y)-1)<1e-6);
console.log('OK · Zona muerta y normalización diagonal del control');
