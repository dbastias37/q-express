// La física y los cobros se prueban contra la autoridad real de la jornada.
'use strict';
const assert=require('node:assert/strict');
const {QX:q,sim,config}=require('../tools/base.cjs');
const run=require('./turno13.cjs');
for(const f of ['render','escena03','meson14','equipo21','manual-contenido'])require('../dist/js/'+f+'.js');
const T=q.tiro,ok=r=>assert(r.ok,r.msg);
function turno(pitch=.15){
 const g=q.partida(config,{sim}),s=g.state,[p,r]=s.players,b=Object.values(s.box)[0];
 s.phase='live';Object.assign(b,{loc:'mano0',g:2000,size:1,fragil:false});
 Object.assign(p,{x:6.4,z:10,y:0,yaw:0,pitch});
 Object.assign(r,{x:6.4,z:6,y:0,yaw:Math.PI,pitch:0});
 const lanzar=(fuerza=.67,key)=>g.command(0,{op:'lanzar',code:b.id,fuerza},s.clock,key);
 const atrapar=t=>g.command(1,{op:'atrapar',code:b.id},t);
 return {g,s,p,r,b,lanzar,atrapar}
}
for(const fuerza of [0,.25,.5,.75,1]){
 const {p,lanzar,g,b}=turno(),e=p.life.energy;
 ok(lanzar(fuerza,'unico'));ok(lanzar(fuerza,'unico'));
 assert(Math.abs(e-p.life.energy-T.costo(fuerza))<1e-6);
 assert.equal(b.loc,'vuelo');assert(!lanzar(fuerza).ok);
 const saved=q.partida(config,{state:JSON.parse(JSON.stringify(g.state)),sim});
 for(let t=17;t<2000;t+=17)saved.advance(t);
 g.advance(2000);saved.advance(2000);
 const copied=saved.state.box[b.id];assert.deepEqual(copied.floor,b.floor);
 assert.equal(b.golpes,1);assert.equal(T.estado(b),93);assert(b.floor)
}
{
 const {b,p,s,lanzar,g}=turno();
 assert(!T.zona(q.patio.scanner+.15,q.planta.porche[3]+.85,0,q.local.fondo));
 s.money=35;s.costs.push({code:'x',cause:'Caja estropeada',cost:12});
 assert.equal(g.view(0).prestige,23);s.costs.pop();
 assert(!lanzar(NaN).ok&&!lanzar(1.2).ok);
 s.boardOwner=0;assert(!lanzar().ok);s.boardOwner=null;
 p.life.offhand={};assert(!lanzar().ok);p.life.offhand=null;
 const x=p.x;p.x=21;assert(!lanzar().ok);p.x=x;
 const antes=p.life.energy;
 ok(g.command(0,{op:'drop',px:6.4,pz:9.3}));
 assert.equal(p.life.energy,antes);assert.equal(T.estado(b),100);
 ok(g.command(0,{op:'take',code:b.id}));
 const light=turno(),heavy=turno();
 light.b.g=160;heavy.b.g=28000;
 ok(light.lanzar());ok(heavy.lanzar());
 assert(Math.abs(heavy.b.flight.vz)<Math.abs(light.b.flight.vz))
}
for(const [stress,at,catchOK] of [[0,96,true],[100,96,false],[100,234,true]]){
 const {s,g,b,r,lanzar,atrapar}=turno();
 r.life.stress=stress;
 ok(lanzar());g.advance(at);
 Object.assign(sim.player,r);
 assert.equal(q.accion03(sim,g.view(1),()=>{}).kind,'atrapar');
 ok(atrapar(at));assert(!atrapar(at).ok);
 g.advance(1400);
 assert.equal(b.loc==='mano1',catchOK);
 assert.equal(T.estado(b),catchOK?100:93);
 assert.equal(s.events.filter(e=>e.kind==='caida').length,catchOK?0:1)
}
for(const cara of [true,false]){
 const {r,lanzar,g,b,atrapar}=turno(cara?.245:.045);
 ok(lanzar());g.advance(410);assert.equal(r.impacto?.cara,cara);
 assert(!atrapar(415).ok);g.advance(2500);
 assert.equal(b.golpes,1);assert(!r.impacto);
 assert(q.aMano(sim,r,b.floor))
}
for(const [stress,energy,cae] of [[90,15,true],[90,80,false],[30,15,false]]){
 const {p,g,b}=turno();Object.assign(p.life,{stress,energy});
 g.advance(7000);assert.equal(b.loc,'mano0');
 for(let n=0;n<45;n++){p.z=10+Math.sin(n*.38);g.advance(g.state.clock+85)}
 g.advance(g.state.clock+1800);assert.equal(!!b.floor,cae)
}
for(const golpes of [2,15]){
 const {b,p,g,lanzar,s}=turno(-.6);
 b.fragil=golpes===2;
 for(let n=1;n<=golpes;n++){
   ok(lanzar(0));g.advance(s.clock+1800);assert.equal(b.golpes,n);
   assert.equal(T.estado(b),100-Math.round(100*n/golpes));
   ok(g.command(0,{op:'take',code:b.id}))
 }
 const k=2,c={op:'reforzar',k,code:b.id};
 assert(!g.command(0,c).ok);
 for(const prefix of ['drawer','tape']){
   const pt=q.sitios[prefix+k];
   Object.assign(p,{x:pt.x,z:5.96,yaw:0,pitch:Math.atan2(pt.y-1.62,5.96-pt.z)});
   Object.assign(sim.player,p);
   let result;const act=q.accion03(sim,g.view(0),a=>result=g.command(0,a));
   assert.equal(act?.kind,prefix+k);act.run();ok(result);g.advance(s.clock+320)
 }
 assert.equal(T.estado(b),13);assert(!g.command(0,c).ok)
}
console.log('OK · Fuerza, gasto único, obstáculos, peso, dos manos, disparidad de reloj, recepción, estrés, 15/2 caídas y cinta');
{
 const scene=q.construir(),act=scene.actores.find(v=>v.carton),leaf=scene.actores.indexOf(act)+100;
 const batches=q.lotes({actores:scene.actores,caras:scene.caras.filter(c=>c.hoja===leaf)},{json:require('../dist/marca/atlas.json')},{});
 const b=batches.find(b=>b.original);
 assert(b&&b.tiras.length>3);
 const original=b.sana.slice();
 let max=Infinity;
 for(let n=1;n<=15;n++){
   act.etapa=n;const m=q.pliegues(b,act);assert(m.every(Number.isFinite));
   let y=0;for(let j=1;j<m.length;j+=14)y=Math.max(y,m[j]);
   assert(y<max);max=y;assert(!q.pliegues(b,act))
 }
 act.fragil=act.refuerzo=true;const m=q.pliegues(b,act);
 for(const t of b.tiras)assert(m.subarray(t.start,t.end).some(Boolean));
 act.fragil=act.refuerzo=false;act.etapa=0;assert.deepEqual(q.pliegues(b,act),original);
 assert(q.capitulosManual().some(c=>c[1]==='Pases y cuidado de cajas'))
}
{
 const {g,lanzar}=turno(.23),scene={...sim.scene,actores:q.construir().actores};
 const prueba={...sim,scene},O=q.operar(prueba,undefined,undefined,true),proj=q.proyectar(O,prueba,config.reglas);
 const frame=at=>{
   g.advance(at);proj.sync(g.view(0),true);
   O.tick();O.view([6.4,1.62,10],0,.1);proj.draw()
 };
 frame(0);const v=O.actors['c'+O.hand.j];ok(lanzar());frame(125);
 assert(v.visible&&v.tz<9.5&&v.tz>6&&!O.hand);
 frame(420);assert(scene.rubor&&O.actors.destello1.visible);
 frame(2600);assert(!scene.rubor&&!O.actors.destello1.visible);assert.equal(v.roll,0)
}
console.log('OK · Malla, 15 deformaciones, restablecimiento, vuelo, rubor y estrellas en la escena del juego');
{
 const afectadas=new Set();
 run({one:true,walk:false,expectedClaims:2,onAction(i,c,result,s){
   if(!result.ok||c.op!=='take')return;
   const b=s.box[c.code];
   if(!b||b.kind==='R'&&!b.inStore||b.kind==='Q'&&!b.accepted)return;
   if([...afectadas].some(id=>s.box[id].kind===b.kind))return;
   b.golpes=15;b.fragil=false;afectadas.add(b.id)
 },checkpoint(nombre,s){
   if(nombre!=='balance')return;
   assert.equal(afectadas.size,2);
   for(const code of afectadas){
     const reviews=s.reviews.filter(v=>v.code===code);
     assert.equal(reviews.length,1);assert.equal(reviews[0].stars,1);assert.match(reviews[0].text,/estropead/);
     assert.equal(s.bill.find(v=>v.code===code).value,0);
     assert.equal(s.costs.filter(v=>v.code===code&&v.cost===12).length,1);
     assert.equal(s.orders.find(o=>o.code===code).points,0)
   }
   assert.equal(s.history.at(-1).claims,2);
   assert.equal(s.history.at(-1).net,s.history.at(-1).income-24)
 }})
}
console.log('OK · Jornada completa con un retiro y un envío dañados. Una sola reseña y multa por pedido');
