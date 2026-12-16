'use strict';
// Ejecutar con node pruebas/materiales22.cjs tras reconstruir figuras22.js.
const assert=require('node:assert/strict');
const {QX}=require('../tools/base.cjs');
require('../dist/js/figuras22.js');
const {prepare,estudio}=QX.figuras22;
const {ajuste}=estudio;
assert.deepEqual(ajuste.rugosidad,[.07,.41,0,-.08,-.22,.18,-.04,-.21,0,0,0,0,0,0]);
assert.equal(ajuste.trama,.84);
assert.equal(ajuste.relieve,1.35);
assert.equal(ajuste.granulado,1.51);
assert.equal(ajuste.brillo,1.34);
const materiales=new Set();
function check(scene){
 const frame=prepare(scene,[0,1.23,1.4],{intersectsSphere:()=>true});
 assert(frame.streams.length);
 for(const {v,i,count,used} of frame.streams){
   assert(count>0&&count<=65535&&used>0);
   assert(v.subarray(0,count*14).every(Number.isFinite));
   assert(i.subarray(0,used).every(x=>x<count));
   for(let j=0;j<count*14;j+=14){
     const k=-v[j+13]-2;
     assert.equal(v[j+9],6);
     assert(Number.isInteger(k)&&k>=0&&k<14);
     materiales.add(k);
   }
 }
 return frame.streams
}
const obj={tx:0,tz:0,door:{y:1},pitch:0,roll:0,sin:0,cos:1,dim22:{w:.294,h:.21}};
const catalogo={actores:[{key:'m14',copies:[obj]}]};
for(let id=0;id<200;id++){
 obj.art22=id;check(catalogo)
}
const npc22={x:0,y:0,z:0,r:0,time:1,cycle:.2,walk:1,base:0,variante:1};
const escena={actores:[{key:'publico1',visible:true,npc22}]};
const reposo=()=>check(escena).flatMap(q=>Array.from(q.v.subarray(0,14*q.count)).filter((v,j)=>j%14>=10));
const before=reposo();
npc22.time+=.08;npc22.cycle+=.11;
assert.deepEqual(reposo(),before,'La trama debe acompañar la misma prenda al cambiar de postura.');
for(const oficio of ['libreria','operador','vero']){
 npc22.oficio=oficio;check(escena)
}
assert.equal(materiales.size,14);
console.log('OK · 200 artículos y 14 familias de materiales. Coordenadas estables durante la caminata.');
