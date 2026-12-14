// Continuous routes with the production controller. No pose writes except yaw and pitch.
// Independently reset the simulation between test cases, never along a route.
const assert=require('node:assert/strict'),fs=require('fs');
const geo=require('../tools/modelo.cjs');
global.CANNON=require('../dist/qbits/cannon.min.js');
global.QBitsFrameClock=require('../dist/qbits/frame-clock.js');
require('../dist/js/movimiento.js');
const cfg=QX.planta,res={};
const atlas=require('../dist/marca/atlas.json');
for(let face of geo.caras)if(face.key)assert(face.key[0]==='@'?QX.regiones[face.key.slice(1)]:atlas.regiones[face.key],face.key);
assert.equal(geo.obstaculos.filter(c=>c.id.startsWith('silla-')).length,13);
assert.equal(geo.puertas.length,5);
assert.equal(geo.piezas.length,8);
assert.equal(geo.obstaculos.filter(c=>/^[LS][123]$/.test(c.id)).length,6);
const etiquetas=new Set(geo.caras.filter(c=>c.key).map(c=>c.key));
assert(etiquetas.has('@tv')&&etiquetas.has('@peso')&&etiquetas.has('@banco'));
function visit(test,porche=false){
 delete require.cache[require.resolve('../dist/qbits/physics-manager.js')];
 require('../dist/qbits/physics-manager.js');
 const sim=QX.simular(QX.construir(),porche),P=sim.player;
 let frames=0,sprint=false,peak=0,log=[],trail=[];
 const step=(f=0,s=0)=>{
   let x=P.x,z=P.z,y=P.y;sim.tick(f,s,sprint);frames++;
   const change=Math.abs(P.y-y);peak=Math.max(peak,change);assert(change<=cfg.avatar.carrera*sim.dt*cfg.alto/(cfg.escalera.fin-cfg.escalera.pie)+1e-6);
   assert(Math.hypot(P.x-x,P.z-z)<cfg.avatar.carrera*sim.dt+1e-6,'Desplazamiento inesperado');
   for(let b of sim.world.bodies)assert(!sim.touches(b.qx,P.x,P.z,P.y),'Contacto '+b.qx.id);
   if(frames%4===0)trail.push([P.x,P.y,P.z].map(n=>+n.toFixed(3)));
 };
 const wait=t=>{for(let i=0;i<t;i++)step()};
 const face=(x,z)=>{P.yaw=Math.atan2(P.x-x,P.z-z);P.pitch=0};
 const go=(x,z,label=null)=>{
   let ticks=0;
   while(Math.hypot(x-P.x,z-P.z)>(sprint?cfg.avatar.carrera:cfg.avatar.marcha)*sim.dt*.51){
    if(++ticks>990)throw Error(JSON.stringify({test,to:[x,z],at:P,log}));
    face(x,z);step(1)
   }
   if(label)log.push(label)
 };
 const door=(id,settle=true)=>{
   let d=sim.scene.puertas.find(d=>d.id===id);face(d.x,d.z);
   assert.equal(sim.use(),id,'No alcanzó '+id+' desde '+JSON.stringify(P));
   if(settle){wait(48);assert.equal(d.t,+d.open,'Obstrucción '+id)}
   log.push(id+(d.open?' +':' -'));return d
 };
 function push(x,z,t=50){face(x,z);for(let i=0;i<t;i++)step(1)}
 function mark(){return {frames,meters:P.distance}}
 function since(m){return {segundos:+((frames-m.frames)/60).toFixed(3),metros:+(P.distance-m.meters).toFixed(3)}}
 function finish(){res[test]={frames,metros:+P.distance.toFixed(2),altura:P.y,maxDeltaY:+peak.toFixed(5),log};return trail}
 return {sim,P,go,step,wait,face,door,push,mark,since,finish,run:x=>sprint=x}
}
const shot=visit('público');
{
 const {go,door,P,push,finish}=shot;
 assert(!shot.sim.occluded(16.85,1.47,-.12));assert(shot.sim.occluded(13.16,1.54,1.32));
 faceOutside: {shot.face(0,-1.8);assert.equal(shot.sim.use(),false)}
 push(16.85,2,100);assert(P.z<-.45);
 door('entrada');go(16.85,1.6);go(17.11,3.052,'tótem');go(17.11,1.61);
 go(13.16,1.234,'extremo 13');go(5.6,1.234,'extremo 1');
 for(let [a,b] of cfg.vanos){go((a+b)/2,2.8);go((a+b)/2,3.213,'V'+(1+cfg.vanos.findIndex(q=>q[0]===a)));push((a+b)/2,6);assert(P.z<3.29);go((a+b)/2,2)}
 go(1.36,1.78);door('salida');go(1.36,-1.35,'calle');door('salida');finish();
}
const visita=visit('servicio');
let ruta;
{
 const {sim,go,door,P,push,finish}=visita;
 door('entrada');go(16.85,2);door('entrada');go(3.58,2.68);door('personal');go(3.58,5.62);
 for(let [a,b] of cfg.vanos){go((a+b)/2,5.436,'interior V'+(1+cfg.vanos.findIndex(q=>q[0]===a)));push((a+b)/2,2);assert(P.z>5.27)}
 go(18.612,5.625,'D1');push(22,5.63);assert(P.x<18.73);go(17.9,5.66);
 for(let i of [2,1,0]){
  let x=cfg.A.centros[i];go(x,5.71);go(x,7.75,'L'+(i+1));go(x,8.594,'A'+(i+1));push(x,9.47);assert(P.z<8.68);
  go(x,5.69)
 }
 go(5.28,5.72);for(let [i,z] of [7.24,9.246,11.29].entries()){
   go(5.034,z,'S'+(i+1));push(1,z);assert(P.x>4.77)
 }
 go(6.915,11.882);go(6.879,14.06);door('baño');go(5.218,14.058);go(2.659,14.508,'lavamanos y ducha');
 go(5.219,14.05);go(6.91,14.05);door('baño');go(6.88,8.792);go(8.85,8.791);
 go(8.85,14.26,'lector');assert.equal(P.y,2.88);door('despacho');go(11.125,14.279);go(12.22,13.305);go(12.205,11.13,'PC');
 go(14.17,11.479);go(14.17,10.23,'panorámica');push(14.17,8);assert(P.z>10.15);
 go(14.166,14.134,'archivo');go(17.75,13.96);
 for(let [i,z] of cfg.B.centros.entries()){go(17.826,z,'B'+(i+1));push(20,z);assert(P.x<18.122);go(17.886,z)}
 go(12.04,13.578);go(11.182,14.313);go(8.914,14.309);door('despacho');
 go(8.872,8.044);assert.equal(P.y,0);go(5.241,6.016);go(3.608,5.611);go(3.606,2.27);door('personal');
 go(1.418,1.806);door('salida');go(1.418,-2,'regreso calle');ruta=finish();
}
for(let run of [false,true]){
 const {P,run:speed,sim,go,door,mark,since,finish,push,face,step,wait}=visit(run?'carrera':'marcha');
 door('entrada');go(16.85,2.089);go(3.6,2.214);door('personal');go(3.6,5.658);go(6.04,5.455);
 speed(run);
 let a=mark();go(8.856,8.209);go(8.856,14.318);let b=mark();door('despacho');go(12.227,14.198);go(12.21,11.13);let time=since(a);
 a=mark();go(12.227,14.198);go(8.856,14.318);go(8.856,8.209);go(6.04,5.455);let vuelta=since(a);
 go(8.86,10.09);
 sim.peers.push({x:8.443,y:2.88,z:14.258});
 face(8.86,17);
 for(let i=0;i<(run?35:85);i++)step(1,1);
 assert(P.x<8.45&&P.x>8.35);go(9.266,P.z);go(9.266,14.331);go(11.191,14.331);
 door('despacho');door('despacho');go(9.241,14.332);go(9.241,13.52);
 face(9.241,0);for(let i=0;i<(run?92:214);i++){step(1,1);if(P.z>=9.75)assert(P.x<=9.33)};
 assert(P.y===0&&P.z<9.75);sim.peers.pop();finish();
 res[run?'carrera':'marcha'].ida=time;res[run?'carrera':'marcha'].vuelta=vuelta
}
{
 const {go,P,door,wait,push,finish}=visit('puerta ocupada');
 door('entrada');go(16.85,-.102);let d=door('entrada',false);wait(61);
 assert(d.blocked&&d.t>0);go(16.85,-1.574);wait(55);assert.equal(d.t,0);
 go(13.692,-1.683);push(13.692,1.901,160);assert(P.z<-.31);push(13.692,-6,237);assert(P.z< -5.8&&P.y===-.147,'Cruce habilitado al frente');go(16.65,-8);go(16.65,-15.03);go(16.65,-20.38);push(16.65,-23,125);assert(P.z> -21.29);go(16.65,-1.55);
 finish()
}
{
 const {go,P,sim,push,finish}=visit('porche',true);
 go(20.664,5.58,'entrega D1');push(17,5.58);assert(P.x>20.11);
 go(20.705,3.029);go(22.914,2.059);push(22.914,-1,154);assert(P.z>.205);push(22.914,7.7,225);assert(P.z<3.902);
 go(22.914,2.051);go(25.324,2.051);go(25.336,13.411);go(22.962,13.651,'portones traseros');go(21.119,13.564);go(21.124,10.716,'conexiones B');finish()
}
{
 const {P,go,door,sim,finish,push,step}=visit('barrido superior');
 door('entrada');go(16.85,1.86);go(3.601,2.736);door('personal');go(3.61,5.65);
 go(8.886,5.727);go(8.886,14.323);let x=P.x,z=P.z;
 sim.peers.push({x:10.255,z:14.32,y:2.88});
 const d=door('despacho',false);for(let i=0;i<60;i++)step();
 assert(d.blocked&&d.t<1);assert.equal(P.x,x);assert.equal(P.z,z);
 sim.peers.length=0;for(let i=0;i<54;i++)step();assert.equal(d.t,1);
 go(11.231,14.301);door('despacho');push(8.6,14.31,80);assert(P.x>10.08);door('despacho',false);
 push(11.47,14.173);go(8.856,14.304);go(8.859,8.442);assert.equal(P.y,0);finish()
}
function sequence(fps){
 const {step,sim,door,P,finish}=visit('límite '+fps);
 let due=QBitsFrameClock.createFrameLimiter(),acc=0,shots=0;
 door('entrada',false);
 for(let n=1;n<=180;n++){
   acc+=1/60;
   if(due(1000*n/60,fps)){
     shots++;
     while(acc>=1/60-1e-8){step(1);acc-=1/60}
   }
 }
 while(acc>=1/60-1e-8){step(1);acc-=1/60}
 finish();return [shots,P.z]
}
const low=sequence(30),high=sequence(60);assert.equal(low[1],high[1]);res.limites=[low,high];
console.log(JSON.stringify(res,null,2));
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify({res,ruta},null,1));

