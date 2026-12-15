// Sobre la geometría fuente, tras npm ci en tools/npc22.
import assert from 'node:assert/strict';
import {cliente} from './persona.js';
import {nivel,v} from './forma.js';
const build=(base,oficio)=>nivel(.32,()=>cliente(base,{oficio,variante:base%10,juego:true,lejano:true}));
const pose={time:1.4,cycle:.36,walk:1,run:1,side:.6,forward:.8};
const feet=a=>a.sides.map(s=>s.ankle.matrix.toArray());
const arms=a=>a.sides.map(s=>[s.wrist.matrix.toArray(),...s.wrist.children.map(b=>b.matrix.toArray())]);
const emote=(kind,t=.95)=>({kind,t,w:1});
for(let base=0;base<30;base++){
 const a=build(base,'operador');
 a.pose(pose);
 const step=feet(a),normal=arms(a);
 for(const kind of ['saludo','no','apuntar','estres','risa']){
   for(const pitch of [-1.5,0,1.5]){
     a.pose({...pose,pitch,emote:emote(kind)});
     assert.deepEqual(feet(a),step);
     for(const {d,wrist} of a.sides){
       const shoulder=v(d*(a.b?.231:.211),.398,.004).applyMatrix4(a.torso.matrix);
       assert(shoulder.distanceTo(wrist.position)<=(a.b?.535:.519)+1e-6);
       assert(Math.abs(wrist.quaternion.length()-1)<1e-6);
       if(kind==='estres')assert(wrist.position.y>1.2&&a.face.pivot.rotation.x>.3);
       if(kind==='no')assert(wrist.position.y>1.1);
       if(d===-1&&(kind==='apuntar'||kind==='risa')){
         const angle=j=>Math.abs(wrist.getObjectByName('Dedo-1_'+j).rotation.y);
         assert(angle(0)<.06&&[1,2,3].every(j=>angle(j)>1));
         assert(wrist.getObjectByName('Punta-1_2').rotation.y>1)
       }
     }
   }
   a.pose(pose);assert.deepEqual(arms(a),normal)
 }
 const hand={...pose,manos:{1:{pos:[.21,1.04,-.37],pitch:.16}}};
 a.pose(hand);const anchored=arms(a);
 a.pose({...hand,emote:emote('risa')});assert.deepEqual(arms(a),anchored)
}
for(const role of [undefined,'libreria']){
 const a=build(2,role);a.pose(pose);const normal=arms(a),head=a.face.pivot.matrix.toArray();
 a.pose({...pose,emote:emote('estres')});
 assert.deepEqual(arms(a),normal);assert.deepEqual(a.face.pivot.matrix.toArray(),head)
}
console.log('OK · 30 bases, 5 gestos, 3 ángulos, pasos, índice y falanges, anclaje manual, clientes y Lía');
