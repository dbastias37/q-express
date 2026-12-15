'use strict';
const assert=require('node:assert/strict');
const {QX:q,sim,config}=require('../tools/base.cjs');
const {crearEquipo}=q.clientes22,{bases}=q.catalogo22;
const elegidos=new Map(),porSexo=[new Set(),new Set()];
for(let semilla=0;semilla<5000;semilla++){
 const equipo=crearEquipo({semilla}),[a,b]=equipo;
 assert.notEqual(a.nombre.split(' ')[0],b.nombre.split(' ')[0]);
 assert.notEqual(a.base,b.base);assert.notEqual(a.variante,b.variante);
 for(const {base,variante,nombre} of equipo){
   const clave=10*base+variante;
   assert(nombre.length<=22);
   if(!elegidos.has(clave))elegidos.set(clave,new Set());
   const n=nombre.split(' ')[0];
   elegidos.get(clave).add(n);
   porSexo[+bases[base].hombre].add(n)
 }
}
assert.equal(elegidos.size,300);
for(const nombres of elegidos.values())assert(nombres.size>4);
for(const nombre of porSexo[0])assert(!porSexo[1].has(nombre));
console.log('OK · 5000 equipos, 300 modelos, nombres independientes del peinado y uniformes distintos.');
for(const script of ['escena03','meson14','vitrina15','figuras22'])require('../dist/js/'+script+'.js');
const scene=q.construir();
scene.caras.length=0;sim.scene.actores=scene.actores;
const O=q.operar(sim,undefined,undefined,true),proj=q.proyectar(O,sim,config.reglas);
const a=O.actors,fr={intersectsSphere:()=>true};
const partida=q.partida(config,{sim,solo:true,one:false});
const modelos=g=>g.state.players.map(p=>p.trabajador22);
const equipo=modelos(partida);
const antigua=structuredClone(partida.state);
for(const p of [...antigua.players,...antigua.inicio16.players])delete p.trabajador22;
const recuperada=q.partida(config,{sim,state:antigua});
assert.deepEqual(modelos(recuperada),equipo);
assert.deepEqual(recuperada.state.inicio16.players.map(p=>p.trabajador22),equipo);
const puesta=recuperada.state;
Object.assign(puesta.players[0],{x:7,z:6,yaw:0,pitch:0});
Object.assign(puesta.players[1],{x:7,z:4,yaw:Math.PI,pitch:0});
const cargo=Object.values(puesta.box).find(b=>b.uid);
assert(cargo);
cargo.loc='mano1';
for(const id of [0,1,0]){
 const v=recuperada.view(id);
 assert.deepEqual(v.players.map(p=>p.trabajador22),equipo);
 Object.assign(sim.player,v.players[id]);
 v.online=[true,true];proj.sync(v,true);
 for(let frame=0;frame<22;frame++){
   O.tick();O.view(sim.camera(),sim.player.yaw,sim.player.pitch);proj.draw()
 }
 const other=a.colega.npc22;
 assert.equal(other.oficio,'operador');
 assert.equal(other.base,equipo[1-id].base);
 assert.equal(other.variante,equipo[1-id].variante);
 const before=O.boxes.find(b=>b?.uid===cargo.uid),actor=a['c'+before.j];
 const pose=()=>[actor.tx,actor.tz,actor.door.y,actor.pitch,actor.hand,before.slot];
 const prev=pose();
 const d=q.figuras22.prepare(scene,sim.camera(),fr);
 assert.deepEqual(pose(),prev);
 assert(!d.hidden.has(actor)&&actor.visible);
 assert(d.hidden.has(a.colegamano1)&&!d.hidden.has(a.colegasombra));
 for(const m of d.streams)assert(m.v.subarray(0,m.count*14).every(Number.isFinite));
 if(!id){
   assert(other.manos[1]&&other.manos[-1]);
   assert(!d.hidden.has(a.primera1))
 }else{
   assert(!other.manos[1]&&!other.manos[-1]);
   assert(d.hidden.has(a.primera1)&&d.hidden.has(a['primera-1']));
   assert(d.streams.some(m=>m.hand&&m.count>0))
 }
}
const {desk,counter}=q.libreria;
Object.assign(sim.player,{x:desk,z:counter[2]+.85});
q.libreraNPC(O,sim)(1/60,.82);
assert.equal(a.publicoLia.npc22.oficio,'libreria');
assert.equal(a.publicoLia.npc22.talk,1);
assert(q.figuras22.prepare(scene,sim.camera(),fr).hidden.has(a.publicoLiacabeza));
console.log('OK · Reanudación, cambio de jugador, caja y guantes en ambas perspectivas, mirada y saludo de Lía.');
