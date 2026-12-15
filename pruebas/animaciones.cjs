// El dibujo se prueba aparte de la publicación de estado y la física a 60 Hz.
'use strict';
const assert=require('node:assert/strict');
const {sim,config,QX:q}=require('../tools/base.cjs');
for(const file of ['escena03','meson14','equipo21'])require('../dist/js/'+file+'.js');
sim.scene.actores=q.construir().actores;
const rules=config.reglas;
const near=(v,w,eps=1e-6)=>assert(Math.abs(v-w)<eps,v+' ≠ '+w);
const box=(id,loc)=>({id,uid:'A-'+id,loc,g:2450,center:0,kind:'Q',size:1});
const guide=(b,loc,until)=>({id:'G-'+b.uid,code:b.id,printer:4,center:b.center,g:b.g,loc,until});
function setup(speed=1){
 const O=q.operar(sim,undefined,undefined,true),a=O.actors,projection=q.proyectar(O,sim,rules);
 const game=q.partida(config,{sim,solo:true,one:true,speed});
 assert(game.command(0,{op:'punch'},0).ok);
 const s=game.view(0);
 const sync=(t,net=false)=>{
   s.clock=t;
   const v=structuredClone(s);
   projection.sync(v,net);
   assert.deepEqual(v,s)
 };
 const draw=(ticks=1)=>{
   for(let i=0;i<ticks;i++)O.tick();
   O.view([15.42,1.62,5.61],0,-.31);projection.draw()
 };
 const actor=(id,key='c')=>a[key+O.boxes.find(v=>v?.code===id).j];
 return {s,O,a,sync,draw,actor}
}
for(const fps of [60,30])for(const gap of [85,50,165]){
 const {s,O,a,sync,draw,actor}=setup();
 const parcel=box('Q101','transito'),printing=box('Q102','peso'),sticking=box('Q103','base0'),load=box('Q104','a1');
 printing.guide=guide(printing,'imprimiendo',900);sticking.guide=guide(sticking,'pegando',280);
 const trip={id:'test',code:parcel.id,from:'u0',to:'a0',start:0,until:1800};
 s.trip=[trip];s.boxes=[parcel,printing,sticking,load];
 const bot={x:13.6,z:8.21,height:1.05,yaw:0,drive:0,job:{code:load.id,from:load.loc,carry:false},phase:'load'};
 s.facility={scales:[],locker:[{at:0,open:true}],bot};
 const counts={},values={};
 function motion(key,value){
   assert(Number.isFinite(value),key);
   if(key in values)assert(Math.abs(value-values[key])>1e-10,key+' repite un cuadro a '+fps+' FPS');
   counts[key]=(counts[key]||0)+1;values[key]=value
 }
 let last=-1;
 for(let i=0;i<fps*6;i++){
   const t=i*1000/fps,ms=Math.floor(t/gap)*gap;
   if(last!==ms){
     last=ms;bot.last=Math.floor(ms/50)*50;bot.slide=Math.min(1,bot.last/850);
     if(ms>=280)sticking.guide=guide(sticking,'pegada');
     if(ms>=900)printing.guide=guide(printing,'imp4');
     if(ms>=1800){parcel.loc='a0';s.trip=[]}
     sync(ms,gap===165)
   }
   draw(i?60/fps:0);
   if(t<1600)motion('porton',a.porton.door.y);
   else motion('camion',a.camion.tz);
   if(t<900)motion('impresora',actor(printing.id,'e').tz);
   if(t<280)motion('guia',actor(sticking.id,'e').tz);
   if(t<355)motion('locker',a.eq21door0.sin);
   if(t<850)motion('robot',actor(load.id).tz);
   if(t<162)motion('compuerta',a.fu0.pitch);
   if(t>=162&&t<612)motion('entrada',actor(parcel.id).tz);
   if(t>=1188&&t<1638)motion('salida',actor(parcel.id).tz);
   assert.equal(O.estado.clock,ms);assert.equal(O.transitos.length,0)
 }
 assert.equal(counts.camion,4.4*fps);assert.equal(counts.guia,Math.ceil(.28*fps));
 assert.equal(O.canales.find(c=>c.id==='a0').box.code,parcel.id);
 assert(!actor(sticking.id,'e').visible);
 s.phase='close';s.truck='saliendo';s.truckAt=6000;
 for(let n=0;n<=fps*6;n++){
   const t=n*1000/fps;
   if(n%(fps/10)===0)sync(6000+Math.round(t));
   draw(60/fps);
   if(t<4300)motion('retirada',a.camion.tz)
 }
 assert(!a.camion.visible);near(a.porton.door.y,0,.003);
 console.log('OK ·',fps,'FPS simulados · muestras cada',gap,'ms ·',JSON.stringify(counts))
}
{
 const {s,O,sync,draw,actor}=setup();
 const b=box('Q200','mano0');s.boxes=[b];sync(0);draw(0);
 const v=actor(b.id),start=v.tz;
 b.loc='peso';sync(0);draw(0);near(v.tz,start);
 for(let n=1;n<=12;n++){
   const before=v.tz;draw();
   assert(v.tz<before);const current=v.tz;draw(0);near(v.tz,current);
   if(n===5)sync(83)
 }
 near(v.tz,q.sitios.peso.z);
 b.guide=guide(b,'imp4');sync(500);draw(0);
 const e=actor(b.id,'e'),tray=e.tz;
 b.guide.loc='papel0';sync(500);draw(0);near(e.tz,tray);
 for(let n=1;n<=11;n++){
   const old=e.tz;draw();assert(e.tz>old);
   if(n===5)sync(583)
 }
 const hand=e.tz;
 b.guide=guide(b,'pegando',963);sync(683);draw(0);near(e.tz,hand,.001);
 for(let n=1;n<=17;n++){
   if(n===6||n===12)sync(683+Math.round((n-1)*1000/60));
   const old=e.tz;draw();assert(e.tz<old);
   assert.equal(O.estado.boxes[0].guide.loc,'pegando')
 }
 near(e.tz,q.sitios.peso.z+.288*q.tamanos[1][1],.001);
 b.guide=guide(b,'pegada');sync(970);draw();assert(!e.visible);
 const stable=O.boxes.find(v=>v?.code===b.id),age=stable.age;
 s.players[1]={...s.players[0],id:1};s.i=1;sync(970);
 assert.equal(stable.age,age);
 s.i=0;sync(970);assert.equal(stable.age,age);
 console.log('OK · Dejar en balanza, retirar, pegar y confirmar una sola guía')
}
{
 const {s,O,a,sync,draw}=setup(.5);
 sync(2000);draw(0);const z=a.camion.tz;
 O.fraction=.5;draw(0);assert(a.camion.tz>z);
 const now=O.visualMs;draw(0);near(O.visualMs,now);
 O.fraction=0;draw(6);near(O.visualMs,2050);
 draw(60);near(O.visualMs,2125);
 sync(2100);draw(1);assert(O.visualMs>=2125);
 sync(4100);draw(0);near(O.visualMs,4100);
 s.phase='balance';sync(4200);draw(25);near(O.visualMs,4200);
 s.phase='live';s.attempt++;sync(0);draw(0);near(O.visualMs,0);
 console.log('OK · Medio paso, velocidad 0,5×, pausa, pérdida de muestras, reanudación y reinicio')
}
{
 // El servidor pospone la llegada y la impresión durante un corte. El dibujo
 // debe conservar su posición entre muestras aunque siga avanzando la fila.
 const {s,O,sync,draw,actor}=setup();
 const parcel=box('Q301','transito'),printing=box('Q302','peso');
 const trip={id:'viaje',code:parcel.id,from:'u0',to:'a0',start:0,until:1800};
 printing.guide=guide(printing,'imprimiendo',900);
 s.boxes=[parcel,printing];s.trip=[trip];
 sync(300);draw(0);
 const pos=()=>[actor(parcel.id).tz,actor(printing.id,'e').tz];
 const start=pos(),still=()=>pos().forEach((v,i)=>near(v,start[i]));
 s.power={phase:'off',cut:300};sync(300);draw(5);still();
 for(const t of [385,470,1360,5500]){
   trip.start=t-300;trip.until=trip.start+1800;printing.guide.until=trip.start+900;
   sync(t,true);draw(4);still()
 }
 s.power={phase:'boot',restored:5500,ready:65500};sync(5500);draw(0);still();
 draw(4);assert(pos().every((v,i)=>Math.abs(v-start[i])>.001));
 assert.equal(O.estado.clock,5500);
 console.log('OK · La toma y la impresora se detienen y se reanudan en la misma posición')
}
