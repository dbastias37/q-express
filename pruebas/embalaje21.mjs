// Pruebas en metros sobre las transformaciones de la escena de juego.
// Ejecutar después de construir los personajes con tools/npc22/construir.mjs.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mano20,apoyar21} from '../tools/npc22/manosEstudio.js';
const require=createRequire(import.meta.url);
const T=createRequire(new URL('../tools/npc22/package.json',import.meta.url))('three');
const {QX:q,sim,config}=require('../tools/base.cjs');
for(const file of ['escena03','meson14','equipo21','vitrina15','figuras22'])require('../dist/js/'+file+'.js');
sim.scene.actores=q.construir().actores;
const O=q.operar(sim,undefined,undefined,true),actors=O.actors,bench=q.meson14(O,sim);
const E=q.embalaje,[W,D,H]=q.tamanos[1],{x,z}=q.sitios.pack4,y=.958;
const eye=[x+.012,1.616,z+.786],player={id:0},peer={id:1};
const plan={items:['figura'],agreedAt:0,placedAt:0,inside:1,dropAt:40,pours:[],pourBy:0,foldBy:0,sealBy:0};
const s={drawers:Object.fromEntries(q.local.envios.map(w=>[w,{open:false,at:-1000}])),
 players:[player,peer],i:0,shift:{people:[]},list:[{code:'Q',win:4,pack:plan}]};
const hand=d=>actors['primera'+d],pieces=k=>actors['m14'+k].copies;
const matrix=a=>new T.Matrix4().makeRotationFromEuler(
 new T.Euler(a.pitch,Math.atan2(a.sin,a.cos),a.roll,'YXZ')).setPosition(a.tx,a.door.y,a.tz);
function draw(t,yaw=0,pitch=-.45){
 O.visualMs=s.clock=t;
 for(const d of [-1,1]){const h=hand(d);h.visible=false;h.agarre21=null}
 bench.draw(s,eye,yaw,pitch);
}
function checkHandle(name,type,offset){
 const [tool]=pieces(name),a=hand(1),grip=a.agarre21;
 assert.equal(pieces(name).length,1);
 assert(a.visible&&grip&&grip.tipo===type);
 const center=new T.Vector3(...offset).applyMatrix4(matrix(tool));
 assert(center.distanceTo(new T.Vector3(...grip.pos))<1e-7);
 for(const field of ['hand','pitch','sin','cos','roll'])assert.equal(tool[field],a[field]);
}
function checkRender(){
 const frame=q.figuras22.prepare(sim.scene,eye,{intersectsSphere:()=>true});
 for(const d of [-1,1])if(hand(d).visible)assert(frame.hidden.has(hand(d)));
 assert(frame.streams.length>0);
 for(const stream of frame.streams)assert(stream.v.subarray(0,14*stream.count).every(Number.isFinite))
}
const scoop=()=>checkHandle('scoop','pala',[0,.046,.16]);
const tape=()=>checkHandle('aplicador','cinta',[0,.126,0]);
for(const what of ['foam','tape']){
 player.bundle={code:'Q',what,at:100};
 for(let i=0;i<20;i++){
  draw(300+i,.356*i,Math.sin(i)*1.32);
  if(what==='foam')scoop();else tape();
  if(i===2)checkRender()
 }
}
player.bundle={code:'Q',what:'foam',at:500};
for(let i=0;i<E.portions;i++){
 const at=1100+E.interval*i;
 plan.pours.push(at);
 if(i===E.portions-1)player.bundle=null;
 for(let j=0;j<9;j++){
  const t=at+124+j*16;
  draw(t);scoop();
  const lip=new T.Vector3(0,.024,-.092).applyMatrix4(matrix(pieces('scoop')[0]));
  const nut=pieces('nut'+((9*i+j)%4)).at(-1);
  assert(lip.distanceTo(new T.Vector3(nut.tx,nut.door.y,nut.tz))<1e-7);
  if(j===2&&i===9)checkRender()
 }
}
draw(plan.pours.at(-1)+E.fall);
assert.equal(pieces('scoop').length,0);
assert(!hand(1).visible);
const rigs=[mano20({mirror:true}),mano20()],point=new T.Vector3(),mat=new T.Matrix4();
const {abs,min,max}=Math;
let hits=0;
plan.foldAt=5000;
for(let k=0;k<100;k++){
 draw(plan.foldAt+E.fold*k/100);
 if(k%20===0)checkRender();
 const flaps=['short','long'].flatMap(name=>pieces(name).map((a,j)=>{
  const [w,l]=name==='short'?[(D-.014)/2,.119]:[(W-.005)/2,D/2-.001];
  return {name:name+j,w,l,inverse:matrix(a).invert()}
 }));
 assert.equal(flaps.length,4);
 for(const d of [-1,1]){
  const a=hand(d),r=rigs[+(d>0)];
  assert.equal(a.agarre21.tipo,'carton');
  const dx=eye[0]-a.tx,dz=eye[2]-a.tz,len=max(.08,Math.hypot(dx,dz));
  apoyar21(r,a.agarre21,d,[eye[0]+d*.26*dz/len,eye[1]-.27,eye[2]-d*.26*dx/len]);
  r.root.updateMatrixWorld(true);
  const glove=r.root.children[0],parts=[glove,r.cuff.getObjectByName('Tela de uniforme'),...r.cuff.children.filter(v=>v.name==='Puño')].filter(o=>o.visible);
  const target=k>=9&&k<=38?'short'+(+(d>0)):k>=59&&k<=92?'long'+(+(d>0)):null;
  for(const {name,w,l,inverse} of flaps)for(const obj of parts){
   const pos=obj.geometry.attributes.position.array;
   mat.multiplyMatrices(inverse,obj.matrixWorld);
   let depth=Infinity;
   for(let j=0;j<pos.length;j+=3){
    point.fromArray(pos,j).applyMatrix4(mat);
    depth=min(depth,max(abs(point.x)-w,-point.z,point.z-l,abs(point.y)-.003))
   }
   assert(depth>-.0015,'Intersección '+[k,d,name,obj.name,depth]);
   if(target===name&&obj===glove){
    assert(depth<.001,'Falta de apoyo '+[k,d,name,depth]);hits++
   }
  }
 }
}
assert.equal(hits,128);
plan.tapeAt=6200;
const ease=u=>u*u*(3-2*u);
for(let k=0;k<=80;k++){
 const u=k/80,v=ease(u);
 draw(plan.tapeAt+178+u*(E.seal-362));tape();
 const [roll]=pieces('roll'),[frame]=pieces('aplicador');
 assert.equal(roll.tx,frame.tx);assert.equal(roll.door.y,frame.door.y);
 assert(abs(roll.roll-frame.roll-q.giroCinta15(W,v))<1e-6);
 assert(abs(roll.door.y-.076-y-H-.0084)<1e-6);
 assert(abs(roll.tx-x-(W-.003)*(v-.5))<1e-6);
 if(v>.58){
  const left=hand(-1).agarre21;
  assert(left.tipo==='carton'&&left.pos[0]<roll.tx);
  assert(abs(left.pos[1]-y-H-.0085)<.00001)
 }
 if(k%25===0)checkRender()
}
draw(plan.tapeAt+E.seal);
assert.equal(pieces('strip32').length,1);
assert.equal(pieces('aplicador').length,0);
assert(!hand(1).visible&&!hand(-1).visible);
actors.colega.npc22={};
plan.sealBy=1;draw(plan.tapeAt+E.seal*.62);
assert.equal(actors.colega.npc22.embalaje21[1].tipo,'cinta');
assert.equal(actors.colega.npc22.embalaje21[-1].tipo,'carton');
assert(!hand(1).visible&&!hand(-1).visible);
console.log('OK · 90 salidas por la pala, 100 pasos de plegado,',hits,'apoyos, 81 posiciones del rodillo y separación de jugadores.');

// El operario del menú usa el mismo mesón que el jugador. Al dejar cada
// herramienta deben volver las manos de su modelo, incluidas las dos mangas.
const projection=q.proyectar(O,sim,config.reglas);
for(const [work,type] of [[10.24,null],[10.63,'pala'],[11.7,'pala'],[13.9,'pala'],
 [14.25,'carton'],[14.67,'carton'],[14.899,'carton'],[15.054,null],
 [15.242,'cinta'],[15.75,'cinta'],[16.05,'cinta'],[16.36,null]]){
 const t=work-2.47,view=q.arco15(t,1.7);
 projection.draw(view,t);
 const op=actors.colega.npc22,grip=op.embalaje21;
 assert.equal(grip?.[1]?.tipo??null,type);
 assert.equal(grip?.[-1]?.tipo??null,type==='cinta'||type==='carton'?'carton':null);
 const frustum={intersectsSphere:(x,y,z)=>Math.hypot(x-op.x,z-op.z)<.25};
 const frame=q.figuras22.prepare(sim.scene,view[0],frustum);
 assert(frame.hidden.has(actors.colega)&&frame.streams.length);
 for(const stream of frame.streams)assert(stream.v.subarray(0,14*stream.count).every(Number.isFinite))
}
console.log('OK · Pala, cierre, cinta y liberación de ambas manos en la portada.');
