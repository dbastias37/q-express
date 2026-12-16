// El guante de trabajo es independiente del emote original.
import assert from 'node:assert/strict';
import {firstPerson} from '../tools/npc22/gestos.js';
import {mano20,apoyar21} from '../tools/npc22/manosEstudio.js';
import {libre20} from '../tools/npc22/poses20.js';
import {v} from '../tools/npc22/forma.js';

const data=g=>['position','normal','color'].map(k=>g.attributes[k].array).concat(g.index.array);
for(const d of [1,-1]){
 const emote=firstPerson(-d),event={kind:d>0?'saludo':'no',w:1,t:.3,eye:[0,0,0],yaw:0,pitch:0};
 const original=emote(event),arm=original.getObjectByName('Puño'+(-d)+'_malla');
 const before=[];
 original.traverse(o=>{if(o.isMesh)before.push(data(o.geometry).map(a=>a.slice()))});
 const r=mano20({mirror:d<0}),cloth=r.cuff.getObjectByName('Tela de uniforme'),end=r.cuff.getObjectByName('Puño');
 assert.notEqual(cloth.geometry,arm.geometry);
 assert.deepEqual(data(cloth.geometry),data(arm.geometry));
 assert(cloth.visible&&!end.visible);
 const originalLength=cloth.geometry.attributes.position.array.slice();
 const g=r.root.children[0].geometry;
 for(const tipo of ['pala','cinta','carton']){
  let prev;
  for(const dist of [0,.32,1.2,3,12]){
   const anchor={tipo,pos:[.45,1.03,1.21],pitch:tipo==='pala'?-.79:0,roll:0,yaw:.43,normal:[0,1,0]};
   const p=apoyar21(r,anchor,d,[d*.28,1.52,dist]);
   assert(!cloth.visible&&end.visible);
   assert.deepEqual(r.cuff.scale.toArray(),[1,1,1]);
   const points=g.attributes.position.array;
   if(prev)assert.deepEqual(points,prev);
   prev=points.slice();
   if(tipo==='pala'){
    const [i,m,a,l]=p.digits.map(c=>v(...c[0]));
    const dorsal=l.sub(i).cross(m.lerp(a,.5).sub(v(...p.wrist))).normalize();
    assert(dorsal.y>.95,'El dorso debe quedar arriba del mango');
    assert(dorsal.applyQuaternion(r.root.quaternion).y>.6,'La mano se invirtió durante el vertido');
    assert(p.digits.slice(0,4).every(c=>c[0][1]>0&&c[3][1]<0));
    assert(p.digits[4][3][1]<0,'El pulgar debe cerrar por debajo');
    assert(p.digits[0][0][2]>p.digits[3][0][2],'Índice y meñique intercambiados')
   }
  }
 }
 for(const dist of [.45,2,12]){
  apoyar21(r,{tipo:'caja',pos:[.31,1.2,0],pitch:.06,yaw:.4,roll:0},d,[d*.32,1.22,dist]);
  assert(cloth.visible&&!end.visible);
  assert.deepEqual(cloth.geometry.attributes.position.array,originalLength);
  assert.deepEqual(r.cuff.scale.toArray(),[1,1,1])
 }
 r.update(libre20(0,0,.16));
 assert(g.attributes.position.count>0);
 const check=[];
 emote(event).traverse(o=>{if(o.isMesh)check.push(data(o.geometry))});
 assert.deepEqual(check,before)
}
console.log('OK · Palma hacia abajo, cierre del pulgar, mangas fijas y geometría de los emotes intacta.');
