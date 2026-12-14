'use strict';
// Prueba el controlador de la tienda y los objetos en la escena sin necesitar una GPU.
const assert=require('node:assert/strict'),{QX:q}=require('../tools/base.cjs');
global.QBitsBatteryLiquid=require('../dist/qbits/battery-liquid.js');
for(const k of ['productos05','modelos06','mano06','bolsillo06','lector18','compra05','escena03','luz'])require('../dist/js/'+k+'.js');
const ui={},listeners={};
function element(id){return ui[id]??={classList:{add(){},remove(){},toggle(){},contains(){return false}},
 dataset:{},querySelector:element,style:{setProperty(){}},insertAdjacentHTML(){},setPointerCapture(){},hidden:false}}
global.document={addEventListener(k,f){(listeners[k]??=[]).push(f)},getElementById:element,body:element('body')};
global.matchMedia=()=>({matches:false});
global.innerWidth=1280;global.innerHeight=800;
q.mision=false;delete require.cache[require.resolve('../dist/qbits/physics-manager.js')];require('../dist/qbits/physics-manager.js');
const scene=q.construir(),sim=q.simular(scene),a=sim.player,O=q.operar(sim),events=[];
const baked=require('../dist/luz.json');assert.equal(q.empaquetar(scene,baked.density).hash,baked.hash);
const shop=q.compras({sim,O,panel:{active:false},mission:false,params:new URLSearchParams('dopamine'),
  avisar(msg){events.push(msg)},foley(){},clear(){},dirty(){}});
const l=shop.state.players[0].life;
const draw=(dt=.016)=>{shop.update(dt);shop.render([sim.camera(),a.yaw,a.pitch]);shop.display()};
const key=code=>shop.key({code,preventDefault(){}});
const copies=name=>O.actors['o5'+name].copies;
for(const key of ['o5jthumb','o5jtip']){
 const hoja=100+scene.actores.findIndex(a=>a.key===key);
 const parts=scene.caras.filter(f=>f.hoja===hoja);
 assert(parts.length&&parts.every(f=>f.m==='sponge'&&f.c===parts[0].c),'Guante sin placas en los dedos')
}
function derecha(){
 const thumb=copies('jthumb')[0],tips=copies('jtip');
 assert.equal(tips.length,4);
 assert(tips.every(t=>(thumb.tx-t.tx)*thumb.cos-(thumb.tz-t.tz)*thumb.sin>0),'Pulgar a la derecha de los dedos')
}
const use=()=>{const act=shop.select();assert(act);act.run();draw()};
function pose(x,z,pitch=0,yaw=0){Object.assign(a,{x,z,pitch,yaw,y:sim.floor(x,z,0)})}
const J=q.dopamine,send=(type,event)=>listeners[type].forEach(f=>f(event));
const motion=key=>shop.toys3D.cache.get(key);
const repeat=n=>{for(let j=0;j<n;j++)draw()};
const wheel=()=>{key('KeyQ');assert(shop.wheel.active)};
let balance=37500;
for(let n=0;n<9;n++){
 const item=J.items[n],{id,family}=item;
 pose(item.x,-19.918,-.188);draw();assert.equal(q.tienda.aim(sim,a),id);
 assert(element('card05').innerHTML.includes(item.joke));assert.equal(l.balance,balance);
 key('KeyI');draw();assert(shop.active);assert(copies('jbox'+id).length===1);
 assert(element('label05').innerHTML.includes('Probar'));
 key('KeyR');draw();assert(!copies('jbox'+id).length);
 key('KeyF');repeat(6);
 const prev=motion('studio'+id);
 assert(prev.used===1);assert(!l.held&&!l.effect);assert.equal(l.balance,balance);
 key('KeyR');draw();assert.equal(prev.speed+prev.pinch,0);assert(copies('jbox'+id).length);
 key('KeyI');draw();use();draw(.45);assert(l.held&&!l.held.open);assert.equal(l.balance,balance-=item.price);
 assert(copies('jbox'+id)[0].hand);derecha();
 use();draw(.5);assert(l.held.open&&!l.effect);
 const toy=l.held,m=motion(toy.key);
 assert.equal(m.used,0);derecha();use();repeat(5);derecha();
 assert.equal(l.held.used,1);assert.equal(l.effect.id,id);
 if(family===0){
   const rpm=m.speed;assert(rpm>22&&rpm<28);
   assert(copies('jrotor'+id)[0].roll>copies('jpin'+id)[0].roll);
   repeat(33);assert(m.speed<rpm);use();assert(m.speed>rpm)
 }else if(family===1){
   assert(m.pinch>.4);assert(copies('jsoft'+id)[0].pinch===m.pinch);
   if(n===5){
     assert.equal(m.beads.length,106);
     const before=m.beads.map(b=>b.x);
     for(let r=0;r<60;r++){
        a.yaw+=.055;a.pitch+=.011;draw();
        for(const b of m.beads)assert(Math.hypot(b.x,b.y,b.z)<=.036951-b.size*.0038)
     }
     assert.notDeepEqual(before,m.beads.map(b=>b.x))
   }
   repeat(50);assert(m.pinch<.01)
 }else{
   assert.equal(m.struck,0);assert(m.lights[0]>.4&&m.spring[0]>.75);
   assert.equal(copies('jtip').length,4);
   const bend=m.bend;repeat(12);assert.notEqual(m.bend,bend);
   for(let j=1;j<=4;j++){
     use();repeat(4);assert(m.spring[j%4]>.73);
     assert.equal(m.struck,j%4);assert.equal(copies('jled'+j%4).length,1)
   }
   key('Digit3');draw();assert.equal(m.struck,2);
   key('KeyE');use();draw(.42);assert.equal(m.struck,0);
   send('keyup',{code:'KeyE'});repeat(30);assert.equal(m.struck,0)
 }
 const used=toy.used;
 wheel();key('Digit0');draw();assert.equal(l.held,null);
 assert.equal(l.pocket.length,n+1);wheel();key('Digit'+(n+1));draw();
 assert.equal(l.held.key,toy.key);assert.equal(toy.used,used);assert.equal(l.balance,balance);
 wheel();key('ArrowRight');key('Escape');assert(!shop.active&&l.held.key===toy.key);
 wheel();shop.wheel.choose(-1);draw(.12);key('KeyN');assert(!l.effect);
 assert.equal(shop.toys3D.cache.size,0)
}
assert.equal(l.balance,6000);
document.pointerLockElement=element('room');
wheel();send('mousemove',{movementX:0,movementY:-67});send('keyup',{code:'KeyQ'});draw();
assert(!shop.active&&l.held.id===9);assert.equal(l.pocket.length,8);
pose(8.7,-16.38);use();const spinning=motion(l.held.key);
pose(8.7,-16.38,-.493);use();repeat(60);
assert(!l.held&&shop.toys3D.moving());const phase=spinning.rot;
repeat(5);assert.notEqual(phase,spinning.rot);
for(let j=0;j<90;j++)draw(.12);
assert.equal(spinning.speed,0);assert(!shop.toys3D.moving());
use();assert.equal(l.held.id,9);
wheel();key('Digit9');draw();assert.equal(l.held.id,17);
assert(J.rueda(l,8).includes('EN MANO'));
console.log('OK · Visor, prueba sin cobro, blíster, guante, giro, 106 perlas confinadas, cuatro teclas, luz y retorno');
console.log('OK · Rueda Q con puntero capturado, selección por número, guardado, cambio, cancelación y desgaste');
