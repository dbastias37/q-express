'use strict';
// Prueba el controlador de la tienda y los objetos en la escena sin necesitar una GPU.
const assert=require('node:assert/strict'),{QX:q}=require('../tools/base.cjs');
global.QBitsBatteryLiquid=require('../dist/qbits/battery-liquid.js');
for(const k of ['productos05','modelos06','mano06','bolsillo06','lector18','compra05','escena03','luz'])require('../dist/js/'+k+'.js');
const ui={};
function element(id){return ui[id]??={classList:{add(){},remove(){},toggle(){},contains(){return false}},
 dataset:{},querySelector:element,style:{setProperty(){}},insertAdjacentHTML(){},setPointerCapture(){},hidden:false}}
global.document={getElementById:element,body:element('body')};
global.matchMedia=()=>({matches:false});
global.innerWidth=1280;global.innerHeight=800;
q.mision=false;delete require.cache[require.resolve('../dist/qbits/physics-manager.js')];require('../dist/qbits/physics-manager.js');
const scene=q.construir(),sim=q.simular(scene),a=sim.player,O=q.operar(sim),events=[];
const baked=require('../dist/luz.json');assert.equal(q.empaquetar(scene,baked.density).hash,baked.hash);
const shop=q.compras({sim,O,panel:{active:false},mission:false,params:new URLSearchParams('tienda'),
  avisar(msg){events.push(msg)},foley(){},clear(){},dirty(){}});
const l=shop.state.players[0].life;
const draw=(dt=.016)=>{shop.update(dt);shop.render([sim.camera(),a.yaw,a.pitch]);shop.display()};
const key=code=>shop.key({code,preventDefault(){}});
const copies=name=>O.actors['o5'+name].copies;
function derecha(){
 const thumb=copies('jthumb')[0],tips=copies('jtip');
 assert.equal(tips.length,4);
 assert(tips.every(t=>(thumb.tx-t.tx)*thumb.cos-(thumb.tz-t.tz)*thumb.sin>0),'Mano derecha al consumir')
}
const use=()=>{const act=shop.select();assert(act);act.run();draw()};
function pose(x,z,pitch=0,yaw=0){Object.assign(a,{x,z,pitch,yaw,y:sim.floor(x,z,0)})}
const checkFluid=(id)=>{
 const pool=copies('liquid'+id)[0].pool;
 assert(pool.every(Number.isFinite));assert(Math.abs(Math.hypot(...pool.slice(0,3))-1)<1e-5);
 return pool
};
let expected=l.balance;
for(const p of q.tienda.catalogo.slice(0,9)){
 const k=p.id;
 if(k<6)pose(q.tienda.bays[k].x,-20.615,-.22);
 else pose(14.32+(k-7)*.8,-17.14,-.568);
 draw();assert(element('card05').innerHTML.includes(p.joke));assert(!element('card05').hidden);
 key('KeyI');draw();assert(shop.active);assert(copies('pack'+k).length===1);
 assert(element('label05').innerHTML.includes(p.vol));
 if(k<3){
   const before=checkFluid(k),blobs=copies('aloe').map(b=>b.door.y);
   if(k===2)assert.equal(blobs.length,23);
   const stage=element('stage05');
   stage.onpointerdown({target:{closest(){}},clientX:0,clientY:0});stage.onpointermove({clientX:225,clientY:108});stage.onpointerup();
   for(let n=0;n<40;n++)draw();
   assert.notDeepEqual(before,checkFluid(k));if(k===2)assert.notDeepEqual(blobs,copies('aloe').map(b=>b.door.y))
 }
 if(k>=6){key('KeyR');draw();assert.equal(copies('open'+k).length,1);assert(!l.held)}
 key('ArrowRight');key('Equal');key('KeyI');draw();
 assert(!shop.active);assert.equal(l.balance,expected);
 key('KeyI');key('KeyE');draw();assert.equal(l.held.id,k);assert.equal(l.balance,expected-=p.price);
 draw(.48);assert.equal(copies('pack'+k)[0].hand,true);derecha();
 a.yaw=Math.PI;a.pitch=0; // Apartar la mira de la estantería para usar la compra.
 if(k>=6){use();assert(!l.effect&&l.held.open);assert(copies('open'+k).length)}
 if(k===2){pose(19.32,-16.48,-.475);use();assert.equal(l.held,null);draw(.74);use();assert.equal(l.balance,expected);a.pitch=0}
 use();assert(l.held.empty&&l.effect);draw(1);
 assert.equal(copies('empty'+k).length,1);derecha();
 if(k<3)assert.equal(copies('liquid'+k).length,0);
 if(k===0){key('KeyN');assert.equal(l.effect,null);assert.equal(l.rest,0);assert.equal(l.balance,expected)}
 if(k===2){pose(19.32,-16.48,-.475);use();draw(.86);use();assert.equal(copies('liquid2').length,0)}
 pose(19.86,-16.24,-.67,-Math.PI/2);use();assert(!l.held);draw(95);
}
assert.equal(shop.state.goods.length,0);assert.equal(l.balance,15750);
assert.equal(shop.sample.size,0);
console.log('OK · Inspección 3D, giro, envoltorios, información lateral, guantes, vaciado y 23 cubitos de aloe');
console.log('OK · Compras con E, recogida sin cobro, consumo, eliminación y atlas de iluminación '+baked.hash);
pose(q.tienda.bays[0].x,-20.615,-.22);use();use();draw(.5);
const pair=[l.held.key,l.offhand.key];
assert.notEqual(pair[0],pair[1]);assert.equal(copies('pack0').length,2);
assert.equal(copies('jthumb').length,2);assert.equal(copies('jtip').length,8);
assert.equal(l.balance,13750);use();assert.equal(l.balance,13750);
a.yaw=Math.PI;a.pitch=0;draw();assert.match(shop.select().detail,/cambiar de mano/i);
assert.equal(element('bag18').hidden,false);element('bag18').onclick();draw();
assert.deepEqual([l.held.key,l.offhand.key],[pair[1],pair[0]]);
key('KeyB');draw();assert.deepEqual([l.held.key,l.offhand.key],pair);
use();assert(l.held.empty&&!l.offhand.empty);
pose(19.86,-16.24,-.67,-Math.PI/2);use();assert.equal(l.held.key,pair[1]);assert(!l.offhand);
use();assert(!l.held);assert(element('bag18').hidden);
console.log('OK · Dos botellas independientes, guantes, cambio por botón y teclado, liberación de las manos');
