'use strict';
// Dibujo de la misma escena que aparece al iniciar el juego, sin navegador.
const assert=require('node:assert/strict');
const {QX:q,sim,config}=require('../tools/base.cjs');
for(const script of ['escena03','meson14','vitrina15','figuras22'])require('../dist/js/'+script+'.js');
const fr=require('../dist/qbits/culling.js').createFrustum();
const scene=q.construir();
scene.caras.length=0;sim.scene.actores=scene.actores;
const O=q.operar(sim,undefined,undefined,true),proj=q.proyectar(O,sim,config.reglas);
const shots=new Set();
function frame(t){
 const view=q.arco15(t,16/9),[cam,yaw,pitch,scale]=view;
 O.tick();O.view(...view);proj.draw(view,t);
 fr.set(cam,yaw,pitch,16/9,1.456*scale);
 const draw=q.figuras22.prepare(scene,cam,fr,true);
 for(const item of draw.hidden){
   if(Number.isInteger(item.art22))shots.add(item.art22);
   assert(!item.key||/^(publico|colega)/.test(item.key)&&!/(ticket|sombra|bulto)/.test(item.key))
 }
 for(const mesh of draw.streams){
   assert(mesh.used>0&&mesh.count>0&&mesh.count<65536);
   assert(mesh.i.subarray(0,mesh.used).every(k=>k<mesh.count));
   assert(mesh.v.subarray(0,mesh.count*14).every(Number.isFinite))
 }
 return draw
}
for(const t of [0,1,4,5,6,6.7,7.42,8.2,9,18,25,28,31,34,35,36,38,41,47,54])frame(t);
assert.deepEqual([...shots].sort(),[153,172]);
const h=400,w=700,a=O.actors;
assert(a.publico10.npc22.sit>0);
assert.equal(a.publico10.npc22.manos[-1].pos.length,3);
for(const actor of [a.colega,a.colegaB]){
 assert.equal(actor.npc22.oficio,'operador');
 assert(Number.isInteger(actor.npc22.base)&&Number.isInteger(actor.npc22.variante))
}
assert.notEqual(a.colega.npc22.base,a.colegaB.npc22.base);
assert.notEqual(a.colega.npc22.variante,a.colegaB.npc22.variante);
// Encuadre de un tramo de la fila. Siempre se procesa la profundidad del resto del juego.
const cam=[a.publico10.tx+1,1.2,3.1],pitch=-.16;
fr.set(cam,0,pitch,w/h,1.456);
const d=q.figuras22.prepare(scene,cam,fr,true);
assert(d.hidden.has(a.publico10cabeza));
for(const key of ['colega','colegaB']){
 assert(d.hidden.has(a[key+'cabeza']));
 assert(d.hidden.has(a[key+'mano1']));
 assert(!d.hidden.has(a[key+'sombra']))
}
assert(!d.hidden.has(a.publico10ticket));assert(!d.hidden.has(a.publico10sombra));
const pixels=new Uint8ClampedArray(w*h*4),Z=new Float64Array(w*h);
q.figuras22.raster(d,w,h,h*.728,cam,1,0,Math.cos(pitch),Math.sin(pitch),Z,pixels,1,0,0,0,{calls:0,vertices:0});
assert(Z.filter(n=>n>0).length>2200);
if(process.env.QX_MUESTRA)require('node:fs').writeFileSync(process.env.QX_MUESTRA,pixels);
console.log('OK · Portada animada, caja y tickets originales, 2 artículos, fila sentada y profundidad.');
