// El reloj de simulación sigue a 60 Hz. Cambian solo la frecuencia de dibujo
// y la de recepción de la posición del otro jugador.
'use strict';
const assert=require('node:assert/strict');
const {QX:q,config,sim}=require('../tools/base.cjs');
require('../dist/js/escena03.js');
sim.scene.actores=q.construir().actores;
const near=(x,y,tol=1e-6)=>assert(Math.abs(x-y)<tol,x+' ≠ '+y);
function scene(){
 const O=q.operar(sim,undefined,undefined,true);
 const rig=q.proyectar(O,sim,config.reglas);
 const s=q.partida(config,{sim}).view(0);
 s.online=[true,true];s.phase='live';
 const p=s.players[1];
 Object.assign(p,{x:14,y:0,z:5.8,yaw:Math.PI/2,pitch:0});
 const sync=()=>{s.rev++;rig.sync(structuredClone(s),true)};
 const frame=(ticks=1)=>{
   for(let i=0;i<ticks;i++)O.tick();
   O.view([4,1.62,6],-Math.PI/2,0);rig.draw()
 };
 return {s,p,a:O.actors,sync,frame,O}
}
for(const cadence of [5,10])for(const stride of [1,2]){
 const {s,p,a,sync,frame,O}=scene();
 const speed=1.6,dt=stride/60;
 let previous,legs=[],speeds=[];
 for(let n=0;n<=300;n++){
   if(n%cadence===0){p.x=14-n*speed/60;sync()}
   O.tick();if((n+1)%stride)continue;
   frame(0);
   const x=a.colegasombra.tx;
   if(n>60){speeds.push((previous-x)/dt);legs.push(a.colegamuslo1.pitch)}
   previous=x
 }
 near(Math.min(...speeds),speed,.002);near(Math.max(...speeds),speed,.002);
 assert(Math.max(...legs)-Math.min(...legs)>.45);
 for(let i=0;i<60;i++)frame();
 near(a.colegasombra.tx,p.x);
 s.online[1]=false;sync();frame();assert(!a.colega.visible);
 s.online[1]=true;p.x=12;sync();frame();near(a.colegasombra.tx,p.x);
 console.log('OK · Marcha de 1,60 m/s · '+60/stride+' FPS simulados · muestras cada '+Math.round(cadence*1000/60)+' ms · reposo y reingreso')
}
{
 const {s,p,a,sync,frame,O}=scene();
 s.boxes=[{id:'Q201',uid:'001-Q201',kind:'Q',size:1,g:2350,loc:'peso',center:0,
  guide:{loc:'papel1',printer:4,center:0,g:2350,id:'001-Q201'}}];
 for(let i=0;i<160;i++){
   if(i%5===0){p.x-=.14;p.yaw=i<80?3.13:-3.13;sync()}
   frame();
   const hand=a.colegamano1,label=a['e'+O.boxes.find(Boolean).j];
   assert(hand.visible&&label.visible&&hand.cos<-.99);
   near(Math.hypot(hand.tx-label.tx,hand.tz-label.tz),.065);
   near(label.door.y-hand.door.y,.063)
 }
 console.log('OK · Giro por el arco corto y guía en la mano del compañero')
}
function retiro(stride){
 const {s,a,sync,frame}=scene();
 // Esta reproducción de la edición 08 anima la fila a partir de s.list.
 s.shift=null;
 s.list=[{no:'A024',code:'R101',win:0,type:'retiro',red:false}];sync();frame();
 const path=[];let taken=false,exit=false,arrived=false;
 for(let n=0;n<780;n+=stride){
   if(n===30){s.list[0].win=1;sync()}
   if(n===60){s.list=[];s.events=[{kind:'atendido',code:'R101'}];sync()}
   frame(stride);
   const c=a.publico1sombra;
   if(!c.visible)continue;
   if(n%6===6-stride)path.push([c.tx,c.tz]);
   if(c.tz>3.3&&Math.abs(c.tx-q.sitios.v1.x)<.02)arrived=true;
   if(a.publico1bulto.visible){assert(arrived);taken=true}
   if(c.tz<0&&taken){assert(c.tx<2.33);exit=true}
   const pos=[c.tx,c.tz];frame(0);assert.deepEqual([c.tx,c.tz],pos)
 }
 assert(arrived&&taken&&exit&&!a.publico1.visible);
 return path
}
assert.deepEqual(retiro(1),retiro(2));
console.log('OK · A024 llega a 01 antes de llevarse la caja y sale por la puerta correcta a 30 y 60 FPS');
{
 const a=sim.player;
 function start(){
   Object.assign(a,{x:3.85,y:0,z:5.84,yaw:-Math.PI/2,phase:0,distance:0,bob:0,side:0,gait:0})
 }
 start();
 for(let j=0;j<180;j++){
   sim.tick(1,0,true);
   near(a.bob,.019*Math.sin(31*a.distance/12.1)*a.gait);
   assert(Math.abs(a.side)<=.009001)
 }
 near(a.distance,3*q.planta.avatar.carrera);
 for(let i=0;i<60;i++)sim.tick();
 assert.equal(a.bob,0);assert.equal(a.side,0);
 const end=[a.x,a.y,a.z];
 sim.reducirMovimiento=true;start();
 for(let j=0;j<180;j++){sim.tick(1,0,true);assert.equal(a.bob,0);assert.equal(a.side,0)}
 assert.deepEqual([a.x,a.y,a.z],end);
 sim.reducirMovimiento=false;start();a.yaw=0;
 for(let j=0;j<120;j++)sim.tick(1,0,false);
 const z=a.z;assert.equal(a.bob,0);assert.equal(a.side,0);sim.tick(1);near(a.z,z);
 console.log('OK · Curva de la cámara, frenado, pared y movimiento reducido sin cambio de distancia')
}
{
 const {s,a,sync,frame}=scene();
 s.shift=null; // Los paseos de la edición 08 usan el mismo proyector clásico.
 for(const [at,id] of [[75000,5],[190000,1]]){
   const shadow=a['publico'+id+'sombra'];
   s.t=at-4000;sync();frame();assert(shadow.visible);const x=shadow.tx;
   s.t=at;sync();frame();assert(shadow.visible&&shadow.tz<0);
   near(shadow.tx,10.2);assert(Math.abs(x-shadow.tx)>3);
   s.t=at+17000;sync();frame();assert(!shadow.visible)
 }
 console.log('OK · Dos peatones observan la sucursal al publicar sus reseñas')
}
