// Breves movimientos durante la entrega. Cada función recompone la pose
// desde el instante absoluto, incluso al interrumpir, repetir o cambiar de cámara.
const {PI,sin,cos}=Math;
const fade=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const pulse=(t,start,up,hold,down)=>fade((t-start)/up)*fade((start+up+hold+down-t)/down);
const both=[-1,1];
const piano=[[7,60,.56],[11,67,.76],[9,64,1.01],[15,74,1.29]];
const rings=[.57,1.26], beats=[.49,1.23];
const tri='triangle',sine='sine';
// Nota MIDI, entrada en segundos, duración, oscilador y amplitud.
// Los fragmentos son originales. El reloj de la escena también rige la música.
export const effects={
 ozzy0:{
  hint:'El murciélago aletea',
  notes:[40,43,45].flatMap((n,i)=>[[n,.49+i*.39,.23,tri,.18],[n+7,.5+i*.39,.24,'sawtooth',.023],[n+12,.5+i*.39,.16,sine,.062]]),
  setup(g){
   const wings=both.map(d=>[d,g.getObjectByName('Ala '+d)]);
   return t=>{
    const a=pulse(t,.38,.19,.9,.32),cycle=(t-.49)*PI*2/.39;
    for(const [d,w] of wings){
     w.rotation.y=d*(.134-.41*a*sin(cycle));
     w.rotation.z=d*(.09+.14*cos(cycle))*a
    }
   }
  }
 },
 salvador2:{
  hint:'Suena el teléfono langosta',
  notes:rings.flatMap(start=>Array.from({length:5},(_,i)=>[i%2?80:85,start+i*.075,.075,sine,.083])),
  setup(g){
   const handle=g.getObjectByName('Auricular'),y=handle.position.y;
   return t=>{
    const a=rings.reduce((sum,start)=>sum+pulse(t,start,.04,.28,.13)*sin((t-start)*PI*16),0);
    handle.position.y=y+.036*Math.abs(a);
    handle.rotation.z=.055*a
   }
  }
 },
 jhon0:{
  hint:'Las teclas tocan cuatro notas',
  notes:piano.flatMap(([,n,t])=>[[n,t,.45,tri,.129],[n+12,t,.23,sine,.045],[n+19,t,.061,sine,.018]]),
  setup(g){
   const keys=piano.map(([k,,at])=>[g.getObjectByName('Tecla '+k),at]);
   return t=>{for(const [key,at] of keys)key.rotation.x=.096*pulse(t,at,.035,.13,.124)}
  }
 },
 edgar2:{
  hint:'El corazón late dos veces',
  notes:beats.flatMap(t=>[[38,t,.103,sine,.263],[48,t+.02,.06,tri,.11],[35,t+.2,.12,sine,.25],[47,t+.21,.079,tri,.094]]),
  setup(g){
   const heart=g.getObjectByName('Corazón');
   return t=>{
    let k=0;
    for(const at of beats)k+=pulse(t,at,.059,.015,.121)+.72*pulse(t,at+.2,.057,0,.178);
    heart.scale.set(1+.079*k,1+.054*k,1+.056*k)
   }
  }
 },
 miranda2:{
  hint:'Se despliegan las revistas',
  notes:[0,1,2,3].flatMap(i=>[[74+i*3,.53+.109*i,.088,tri,.073],[86+i*3,.533+.109*i,.15,sine,.032]]),
  setup(g){
   const magazines=Array.from({length:4},(_,i)=>g.getObjectByName('Revista '+i));
   return t=>magazines.forEach((m,i)=>{
    const a=pulse(t,.44+i*.06,.38,.58,.389);
    m.position.x=(i-1.5)*(.087+.194*a)
   })
  }
 },
 beatrix2:{
  hint:'El auto rueda y toca la bocina',
  notes:[.75,1.07].flatMap(t=>[[68,t,.104,tri,.096],[64,t,.107,'square',.024]]),
  setup(g){
   const car=g.getObjectByName('Auto');
   const wheels=both.flatMap(d=>both.map(e=>[d,g.getObjectByName('Rueda '+d+' '+e)]));
   return t=>{
    const s=-.203*pulse(t,.401,.456,.152,.55);
    car.position.set(s*cos(.22),0,-s*sin(.22));
    for(const [d,w] of wheels)w.rotation.z=-s*d/.279
   }
  }
 },
 ramona1:{
  hint:'El DVD asoma desde la caja',
  notes:[64,71,78,76].map((n,i)=>[n,.55+.109*i,.105,'square',.035]),
  setup(g){
   const dvd=g.getObjectByName('DVD'),y=dvd.position.y;
   return t=>{dvd.position.y=y+.376*pulse(t,.456,.401,.578,.324)}
  }
 }
};
