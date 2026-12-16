'use strict';
const assert=require('node:assert/strict');
const {QX:q,sim,config}=require('../tools/base.cjs');
const play=require('./turno13.cjs'),assemble=require('./embalar14.cjs'),E=q.embalaje;
const small=Object.keys(E.goods).filter(k=>!E.goods[k].big);
let seed=296;
for(let day=0;day<40;day++){
 const n=q.volumen13(day).envios;
 const plan=E.generate(day,n,()=>((seed=seed*16807%2147483647)/2147483647));
 if(day<2){assert.deepEqual(plan,{});continue}
 if(day===2){assert(plan[0]);assert.equal(Object.keys(plan).length,2)}
 assert(Object.keys(plan).every(k=>k>=0&&k<n));
 for(const {items} of Object.values(plan)){
   assert(items.length===1||items.length===2&&items.every(x=>small.includes(x)));
   assert.equal(new Set(items).size,items.length)
 }
}
// Partir de una llegada auténtica, antes de aceptar el encargo.
let sample;
const final=play({days:3,walk:false,checkpoint(name,s){
 if(s.day<2)assert(!s.drawers);
 if(!sample&&s.day===2&&name==='client')sample=structuredClone(s)
}});
assert.equal(final.history[2].audit.packed.length,2);
require('../dist/js/escena03.js');require('../dist/js/meson14.js');require('../dist/js/luz.js');
require('../dist/js/vitrina15.js');
const scene=q.construir();
assert.deepEqual(q.empaquetar(scene),require('../dist/luz.json'));
sim.scene.actores=scene.actores;
const O=q.operar(sim,undefined,undefined,true),proj=q.proyectar(O,sim,config.reglas);
const count=k=>O.actors['m14'+k].copies.length;
// Toda la marca debe estar en el cilindro y sin letras en espejo.
const film=scene.caras.filter(c=>c.hoja===100+scene.actores.indexOf(O.actors.m14roll)&&c.key==='cinta');
assert.equal(film.length,64);
for(const [j,c] of film.entries()){
 assert.equal(c.uv[0],1-j/64);
 assert.equal(c.uv[2],-1/64);
 assert.equal(c.uv[3],-1);
 for(const [x,y,z] of c.v){
   assert(Math.abs(Math.hypot(x,y)-.076)<1e-8);
   assert.equal(Math.abs(z),.025)
 }
}
assert(Math.abs((q.giroCinta15(.45,0)-q.giroCinta15(.45,1))*.076-.447)<1e-8);
// Recorrer una vuelta entera sin crear pedidos ni mover la posición de juego.
const playerBefore=structuredClone(sim.player),observed=new Set();
for(let j=0;j<=224;j++){
 const t=j/4,view=q.arco15(t,16/9);
 assert(view.flat().every(Number.isFinite)&&view[0][2]<0);
 O.tick();O.view(...view);proj.draw(view,t);
 assert(O.actors.colega.visible&&O.actors.colegaB.visible&&O.actors.publico10.visible);
 assert(!O.estado);
 for(const k of ['open','carton','scoop','roll','zapatilla','figura'])if(count(k))observed.add(k)
}
assert.equal(observed.size,6);assert.deepEqual(sim.player,playerBefore);
// Medir las piezas que realmente se dibujan. Tanto el mango como la boca
// están sobre el eje central del modelo, antes del cabeceo y el giro.
function scoopPoint(s,h,d){
 const c=Math.cos(s.pitch),r=Math.sin(s.pitch),z=h*r+d*c;
 return [s.tx+z*s.sin,s.door.y+h*c-d*r,s.tz+z*s.cos]
}
const gap=(v,[x,y,z])=>Math.hypot(v.tx-x,v.door.y-y,v.tz-z);
for(const start of [0,28]){
 const sampleScoop=work=>{
   const t=start+work-2.47,view=q.arco15(t,16/9);
   O.view(...view);proj.draw(view,t);
   assert.equal(count('scoop'),1);
   return O.actors.m14scoop.copies[0]
 };
 const rest=sampleScoop(9.95);
 for(let j=0;j<=228;j++){
   const work=10.30+3.799*j/228,scoop=sampleScoop(work),hand=O.actors.colega.npc22.embalaje21?.[1];
   assert.equal(hand?.tipo,'pala');
   const grip=scoopPoint(scoop,.046,.16);
   assert(Math.hypot(...hand.pos.map((v,i)=>v-grip[i]))<1e-6,'Mango separado del guante en '+work);
   assert(Math.abs(hand.pitch-scoop.pitch)<1e-6&&Math.abs(Math.sin(hand.yaw)-scoop.sin)<1e-6);
 }
 sampleScoop(14.11);
 assert.notEqual(O.actors.colega.npc22.embalaje21?.[1]?.tipo,'pala');
 // Justo después de cada emisión, la nueva pieza debe tocar la boca.
 for(let i=0;i<90;i++){
   const ms=10850+Math.floor(i/9)*E.interval+124+i%9*16;
   const scoop=sampleScoop(ms/1000+1e-7),nut=O.actors['m14nut'+i%4].copies.at(-1);
   assert(nut&&gap(nut,scoopPoint(scoop,.024,-.092))<1e-5,'Plumavit separado de la pala en '+ms)
 }
 assert.deepEqual(sampleScoop(14.55),rest)
}
proj.draw();
assert(!O.actors.colegaB.visible&&!O.actors.colega.visible&&!O.actors.publico10.visible);
assert.equal(count('mat'),0);assert.equal(count('scoop'),0);
console.log('OK · Vuelta de portada de 56 s, dos funcionarios, cámara exterior, cinta continua y rodadura');
let frames=0,total=0;
const choices=Object.keys(E.goods).map(k=>[k]);
for(const a of small)for(const b of small)if(a!==b)choices.push([a,b]);
for(const w of [2,3,4])for(const items of choices){
 const s=structuredClone(sample);s.seen={};
 const o=s.orders.find(o=>o.win===4&&o.out==null),b=s.box[o.code],person=s.people.find(p=>p.no===o.no);
 o.win=w;person.win=w;person.x=q.sitios['v'+w].x;person.style=18+total%6;
 b.pack=E.create({items,phrase:total%4});b.declared=b.g=b.pack.net+b.pack.tare;
 const g=q.partida(config,{sim,state:s}),f=q.flujo(g,sim);
 const stage=name=>{
   const v=g.view(0);
   Object.assign(sim.player,v.players[0]);proj.sync(v);O.tick();O.view(sim.camera(),sim.player.yaw,sim.player.pitch);proj.draw();
   for(const [key,actor] of Object.entries(O.actors)){
     if(!key.startsWith('m14'))continue;
     for(const x of actor.copies)assert([x.tx,x.tz,x.door.y,x.sin,x.cos,x.pitch??0,x.roll??0].every(Number.isFinite),key+' '+JSON.stringify([x.tx,x.tz,x.door.y,x.sin,x.cos,x.pitch,x.roll]))
   }
   if(name==='open'&&b.pack.placedAt==null)for(const item of items)assert.equal(count(item),1);
   if(name==='partial')assert.equal([0,1,2,3].reduce((a,k)=>a+count('nut'+k),0),45);
   if(name==='fold')assert.equal([0,1,2,3].reduce((a,k)=>a+count('nut'+k),0),90);
   if(name==='sealed'){assert.equal(count('carton'),1);assert.equal(count('open'),0)}
   frames++
 };
 f.go(0,q.sitios['drawer'+w].x-.12,5.78);
 assemble({s,g,f,i:0,code:b.id,w,stage});total++;
 assert.equal(b.loc,'mano0')
}
console.log('OK ·',total,'encargos en 02, 03 y 04 ·',frames,'vistas 3D · 14 artículos y 56 pares ordenados · luz y materiales');
// Comprobar la perspectiva del compañero con objetos en la mano y el
// traspaso del mismo cartón al pegar la etiqueta sobre la balanza.
let remote=0,labels=0;
play({one:false,days:3,checkpoint(name,s,i){
 if(s.day!==2||!(s.players[i].bundle||name==='paper'))return;
 const g=q.partida(config,{sim,state:structuredClone(s)});
 for(const id of [1-i,i]){
   const v=g.view(id);
   Object.assign(sim.player,v.players[id]);proj.sync(v,true);O.tick();O.view(sim.camera(),sim.player.yaw,sim.player.pitch);proj.draw();
   if(id!==i&&s.players[i].bundle){
     assert(O.actors.colegamano1.visible);remote++
   }
   if(id===i&&name==='paper'){
     const b=O.boxes.find(q=>q?.wrapped&&q.slot==='peso');
     if(b){assert.equal(count('label'+b.j),1);labels++}
   }
 }
}});
assert(remote>20&&labels===2);
console.log('OK ·',remote,'vistas del compañero con material ·',labels,'cajas de cartón etiquetadas');
