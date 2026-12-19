// Vista del segundo operador con la malla compilada del juego, sin GPU.
'use strict';
const assert=require('node:assert/strict');
const {QX:q,sim,config}=require('../tools/base.cjs');
global.QBitsBatteryLiquid=require('../dist/qbits/battery-liquid.js');
for(const file of ['productos05','modelos06','mano06','bolsillo06','lector18','compra05','escena03','meson14','figuras22'])
 require('../dist/js/'+file+'.js');
const ui={};
function element(id){return ui[id]??={classList:{add(){},remove(){},toggle(){},contains(){return false}},
 dataset:{},querySelector:element,style:{setProperty(){}},insertAdjacentHTML(){},hidden:false}}
global.document={getElementById:element,body:element('body')};
global.matchMedia=()=>({matches:false});
global.innerWidth=1280;global.innerHeight=800;
sim.scene.actores=q.construir().actores;
const O=q.operar(sim,undefined,undefined,true),proj=q.proyectar(O,sim,config.reglas);
const shop=q.compras({sim,O,panel:{active:false},mission:true,params:new URLSearchParams(),dirty(){}});
const game=q.partida(config,{sim,solo:true,one:false,frenzy:true});
const [me,peer]=game.state.players,l=peer.life,actor=O.actors.colega;
Object.assign(me,{x:7,z:8,y:0,yaw:0,pitch:-.25});
Object.assign(peer,{x:7,z:6,y:0,yaw:Math.PI,pitch:0});
Object.assign(sim.player,me);
const view=[sim.camera(),me.yaw,me.pitch],fr={intersectsSphere:()=>true};
const scene={actores:sim.scene.actores.filter(a=>a.key?.startsWith('colega'))};
const copies=k=>O.actors['o5'+k].copies;
function frame(network=false,connected=true){
 const state=game.view(0);
 if(network)state.online=[true,connected];
 proj.sync(state,network);O.tick();O.view(...view);proj.draw(view);
 shop.update(1/60);shop.render(view);
 const out=q.figuras22.prepare(scene,view[0],fr);
 for(const m of out.streams){
  assert(!m.hand,'El guante del compañero debe respetar la profundidad de la escena');
  assert(m.v.subarray(0,m.count*14).every(Number.isFinite));
 }
 return out.streams
}
const item=(id,key,open=false,empty=false)=>({id,key,open,empty,used:0});
function contact(streams,g,side){
 const p=q.tienda.catalogo[g.id],hand=actor.npc22.compras[side];
 assert.equal(hand.p,p);assert.equal(hand.left,side<0);
 const name=p.readable?'book':p.toy?g.open?['jpin','jsoft','jkeys'][p.family]:'jbox':
   g.empty?'empty':q.tienda.ice(p)&&g.open?'open':'pack';
 const base=copies(name+g.id).find(a=>!a.hand);
 assert(base);assert.equal(base.pitch,hand.pitch);
 assert.equal(base.cos,Math.cos(hand.yaw));assert.equal(base.sin,Math.sin(hand.yaw));
 const cp=Math.cos(base.pitch),sp=Math.sin(base.pitch);
 let front=0,back=0;
 // Comprobar vértices del guante a ambos lados del artículo en coordenadas
 // de su propia malla, con independencia del giro del compañero.
 for(const {v,count} of streams)for(let j=0;j<count*14;j+=14){
  const dx=v[j]-base.tx,dy=v[j+1]-base.door.y,dz=v[j+2]-base.tz;
  const x=side*(dx*base.cos-dz*base.sin),w=dx*base.sin+dz*base.cos;
  const y=dy*cp+w*sp,z=w*cp-dy*sp;
  if(p.readable||p.toy&&!g.open){
   const margin=(p.w||p.wide)/2-x,h=p.deep/2;
   if(margin<.005||margin>.048||Math.abs(y)>.09)continue;
   if(Math.abs(z+h)<.004)back++;
   if(Math.abs(z-(p.toy&&p.family!==1?.002-h:h))<.004)front++
  }else if(p.type==='giro'||p.type==='helado'&&(g.open||g.empty)){
   const pin=p.type==='giro';
   if(Math.hypot(x,y+(pin?0:g.empty?.007:.049))>.012)continue;
   if(Math.abs(Math.abs(z)-(pin?.0085:.0021))<.004)z>0?front++:back++
  }else if(p.type==='clic'){
   if(Math.abs(y)>.045)continue;
   if(Math.abs(x)<.01&&Math.abs(z-.0158)<.004)front++;
   if(Math.abs(x-.014)<.005&&Math.abs(z)<.016)back++
  }else{
   const ice=q.tienda.ice(p),r=p.toy?.0375:p.r;
   if(Math.abs(y+(p.toy?0:ice?.044:p.h*.203))>.043)continue;
   const edge=ice||p.id===1||p.id===13?Math.max(Math.abs(x)-r,Math.abs(z)-(ice?.014:r)):Math.hypot(x,z)-r;
   if(Math.abs(edge)<.004&&Math.abs(x)>.5*r)x>0?front++:back++
  }
 }
 assert(front&&back,[p.name,g.open,g.empty,side,front,back].join(' / '))
}
for(const p of q.tienda.catalogo){
 const cases=p.toy||p.readable?[[false,false],[true,false]]:[[false,false],[false,true]];
 if(q.tienda.ice(p))cases.push([true,false]);
 for(const [open,empty] of cases)for(const side of [-1,1]){
  const g=item(p.id,100+p.id,open,empty);
  l.held=side===1?g:item(p.id===0?1:0,9);l.offhand=side<0?g:null;
  peer.yaw+=.43;
  const streams=frame(side<0);
  contact(streams,g,side);
  if(side>0)assert(!actor.npc22.compras[-1])
 }
}
console.log('OK · Contacto en ambas manos para los 27 productos, con envoltorio y sin él, en dúo local y en red.');
// El intercambio se autoriza en la partida. Cada agarre debe seguir a su
// objeto al cambiar de lado, sin arrastrar la pose previa ni duplicarse.
l.held=item(2,31);l.offhand=item(9,32,true);
frame(true);
assert(game.command(1,{op:'shop',k:'swap',key:31,otherKey:32}).ok);
const pair=frame(true);
contact(pair,l.held,1);contact(pair,l.offhand,-1);
assert.equal(copies('jpin9').length,1);
l.held.used++;frame(true);
assert(actor.npc22.compras[1].s.speed>0);
assert.notEqual(copies('jrotor9')[0].roll,copies('jpin9')[0].roll);
frame(true,false);
assert(!actor.visible&&!copies('pack2').length&&!copies('jpin9').length);
l.held=l.offhand=null;frame(true);
assert(actor.visible&&!actor.npc22.compras);
console.log('OK · Intercambio real, giro sobre el eje, desconexión y manos libres al volver.');

// Al levantar dos artículos en primera persona, el guante no puede
// deslizarse por el envase ni perder el palito aunque la cámara gire.
me.life.held=item(0,51);me.life.offhand=item(6,52,true);
for(let i=0;i<22;i++){
 view[1]+=.23;view[2]=.61*Math.sin(i*.23);
 frame();
 for(const [key,d,offset] of [['pack0',1,q.tienda.catalogo[0].h*.203],['open6',-1,.044]]){
  const a=copies(key)[0],grip=a.manoEstudio;
  assert(a.hand&&grip.left===(d<0));
  const delta=[a.tx,a.door.y,a.tz].map((v,j)=>v-grip.handPos[j]);
  assert(Math.abs(Math.hypot(...delta)-offset)<1e-7)
 }
}
const full=q.figuras22.prepare(sim.scene,view[0],fr);
assert(full.streams.some(m=>m.hand&&m.count));
console.log('OK · Dos guantes en primera persona unidos a la compra durante toda la subida.');
