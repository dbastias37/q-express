// La jornada es la única autoridad del reloj, el enunciado y las dos palancas.
(()=>{
'use strict';
const sites=[
 {id:'tablero0',x:7.48,y:1.62,z:14.51,rot:-Math.PI/2,r:.46},
 {id:'tablero1',x:17.08,y:4.50,z:14.47,rot:Math.PI,r:.46}
];
const colors=['#d9322a','#202529','#ff8312'];
const symbols=['+','−','×'];
const names=['Rojo','Negro','Naranjo'];
const verbs=['Suma','Resta','Multiplica'];
// Una sola configuración por sucursal para el servidor, la bandeja y el gabinete.
// Un par de rojos, un par de negros y como máximo un naranjo.
const levels=[
 {count:2,types:[0,1],max:5},          // Cordillera
 {count:3,types:[0,1],max:6},          // Mapocho
 {count:2,types:[0,1,2],max:5,factor:2}, // Vicuña
 {count:3,types:[0,2],max:5,factor:2},   // Alameda
 {count:2,types:[0,1,2],max:6,factor:3}, // Puerto
 {count:3,types:[0,2],max:6,factor:3}    // Pudahuel
];
const level=levels[QX.local.i],{count,types}=level;
const stock=[[0,1],[2,3],[4]];
const pieces=type=>stock[type];
const tray=types.flatMap(pieces);
const initial=10;
const syncMs=1500,openMs=730,stunMs=780;
const off=s=>s?.power?.phase==='off';
const boot=s=>s?.power?.phase==='boot';
const stunned=s=>off(s)&&s.clock<s.power.stun;
const duration=(s,ms)=>Math.round(ms*s.speed);
const seconds=(s,end)=>Math.max(0,Math.ceil((end-s.clock)/(1000*s.speed)));
const bank=(size=count)=>({slots:Array(size).fill(null),user:null,pulled:null,latched:false});
const pair=size=>[bank(size),bank(size)];
const apply=(n,type,a)=>type===0?n+a:type===1?n-a:n*a;
function calculate(nums,ids,end){
 if(nums.length!==count||ids.length!==count)return null;
 let n=initial;
 for(let j=0;j<end;j++){
   const id=ids[j];
   if(!tray.includes(id)||ids.indexOf(id)!==j)return null;
   n=apply(n,id>>1,nums[j])
 }
 return n
}
// Sólo un circuito completo puede activar el relé. El visor puede leer un tramo.
function result(nums,ids){return calculate(nums,ids,nums.length)}
function meter(nums,ids,at,id){
 const gap=ids.indexOf(null);
 const current=calculate(nums,ids,gap<0?nums.length:gap);
 const reading={current,gap,at,id,preview:null};
 if(gap<0||at!==gap||!tray.includes(id)||ids.includes(id))return reading;
 // Una pieza intermedia puede volver a conectar varias operaciones ya instaladas.
 const trial=ids.slice();
 trial[at]=id;
 const next=trial.indexOf(null);
 reading.preview=calculate(nums,trial,next<0?nums.length:next);
 return reading
}
const display=n=>n==null?'-':String(n);
function valid(e,b){return result(e.nums,b.slots)===e.goal}
// Enumerar sólo recorridos cortos que se puedan armar con las piezas reales.
// Cada paso es positivo y cabe en dos cifras. Al tablero sólo viajan cifras y meta.
function challenges(){
 const options=[];
 function visit(nums,n,used){
   if(nums.length===count){
     if(n!==initial&&(!level.factor||used[2]))options.push({nums,goal:n});
     return
   }
   for(const type of types){
     if(used[type]>=pieces(type).length)continue;
     for(let a=2;a<=(type===2?level.factor:level.max);a++){
       if(nums.includes(a))continue;
       const next=apply(n,type,a);
       if(next<2||next>40)continue;
       used[type]++;
       visit([...nums,a],next,used);
       used[type]--
     }
   }
 }
 visit([],initial,[0,0,0]);
 return options
}
const options=challenges();
function puzzle(previous,random=Math.random){
 const pool=options.filter(p=>p.goal!==previous);
 const {nums,goal}=pool[Math.floor(random()*pool.length)];
 return {nums:nums.slice(),goal}
}
// Los guardados de cuatro posiciones tenían operaciones incompatibles. Conservar
// el turno y los relojes, y usar el mismo reto nuevo al volver al punto de control.
function migrate(s){
 const e=s.power;
 // Al continuar desde la portada, el navegador aún puede estar trasladando al jugador.
 if(!e||QX.mapa(s.day).i!==QX.local.i||e.boards[0].slots.length===count)return;
 const replacement=e.nums?puzzle(e.goal):{};
 for(const old of [e,s.powerCheckpoint?.power]){
   if(!old)continue;
   Object.assign(old,replacement);
   old.boards=pair();
   if(old.serial)old.serial+='-v2'
 }
}
// Tiempo real compartido por ambos pisos, incluso con la jornada a media velocidad.
const limitMs=165000;
const fresh=(s,end,enabled)=>({
 phase:'on',count:0,limit:enabled&&s.incidencias!==false&&!s.practice&&!s.test?.tour?
   (end>=460000&&Math.random()<.55?2:1):0,
 next:Math.min(Math.round((.09+.20*Math.random())*Math.min(end,600000)),
   Math.max(0,end-duration(s,limitMs+74000)-1000)),boards:pair(levels[QX.mapa(s.day).i].count)
});
function resetBoards(s){
 const e=s.power;
 Object.assign(e,{phase:'off',cut:s.clock,stun:s.clock+duration(s,stunMs),
   deadline:s.clock+duration(s,limitMs),boards:pair(),
   serial:s.attempt+'-'+s.day+'-'+e.count,first:e.count===1})
}
function start(s,log){
 const e=s.power;
 e.count++;
 Object.assign(e,puzzle(e.goal));
 resetBoards(s);
 // El reloj de la gente sigue en marcha. Únicamente se detienen los equipos.
 if(s.facility)s.facility.sessions=[];
 for(const player of s.players)delete player.plan;
 log('apagado')
}
function close(b){
 b.user=null;
 if(!b.latched)b.pulled=null
}
function tick(s,delta,end,log,lose){
 const e=s.power;
 if(!e)return;
 if(e.phase==='on'){
   if(e.count<e.limit&&s.phase==='live'&&s.openAt!=null&&s.t>=e.next&&
      (s.test?.power||s.t+duration(s,limitMs+74000)<end)&&
      s.people.some(p=>p.z>.06-QX.local.frente&&s.orders.some(o=>o.no===p.no&&o.out==null))){
     start(s,log)
   }
   return
 }
 if(boot(s)){
   if(s.clock>=e.ready){e.phase='on';log('sesionXD')}
   return
 }
 for(const t of s.trip){t.start+=delta;t.until+=delta}
 for(const b of Object.values(s.box)){
   if(b.guide?.loc==='imprimiendo')b.guide.until+=delta;
   if(b.scale?.at>s.clock-delta)b.scale.at+=delta
 }
 for(let k=0;k<2;k++){
   const b=e.boards[k];
   if(b.user!=null&&!nearFace(s.players[b.user],k))close(b);
   if(!b.latched&&b.pulled!=null&&s.clock-b.pulled>duration(s,syncMs)){
     b.pulled=null;log('desfase')
   }
 }
 if(s.clock>=e.deadline){
   for(const o of s.orders)if(o.out==null){o.out=s.t;o.state='abandono';o.points=0}
   s.people=[];s.admission=false;e.boards.forEach(close);lose('apagon')
 }
}
function restore(s,log){
 const e=s.power;
 delete s.powerCheckpoint;
 e.phase='boot';e.restored=s.clock;
 e.ready=s.clock+duration(s,60000+Math.floor(Math.random()*11)*1000);
 e.robotReady=s.clock+duration(s,60000);
 e.next=s.t+duration(s,115000)+Math.floor(Math.random()*Math.max(25000,s.plan16.duracion*175));
 e.boards.forEach(b=>{b.latched=true;b.user=null});
 log('restablecido')
}
function boundary(s,visit){
 const e=s.power;
 if(!e)return;
 if(off(s)){
   visit(e.deadline);visit(e.stun);
   for(const b of e.boards)if(!b.latched&&b.pulled!=null)visit(b.pulled+duration(s,syncMs)+1)
 }else if(boot(s)){visit(e.robotReady);visit(e.ready)}
 else if(s.openAt!=null&&e.count<e.limit)visit(s.openAt+e.next)
}
function nearFace(p,k){
 const m=sites[k];
 return !!p&&Math.abs(p.y+1.62-m.y)<.5&&Math.hypot(p.x-m.x,p.z-m.z)<2.49&&
   (p.x-m.x)*Math.sin(m.rot)+(p.z-m.z)*Math.cos(m.rot)>.025
}
const panel=(s,i)=>s?.power?.boards.findIndex(b=>b.user===i)??-1;
const sequential=s=>!!(s.one||s.solo||s.power?.sequential);
function action(s,i,c,check,near,log){
 const e=s.power,{x,k}=c;
 check(off(s)&&s.phase==='live'&&e.serial===c.serial,'El corte ya terminó');
 check(!stunned(s),'Recuperando el equilibrio');
 check(k===0||k===1,'Tablero no válido');
 const b=e.boards[k],other=e.boards[1-k];
 if(x==='leave'){
   check(b.user===i,'Tablero cerrado');close(b);return ''
 }
 check(nearFace(s.players[i],k),'Ponte frente al tablero');near(sites[k]);
 if(x==='enter'){
   check(b.user==null&&panel(s,i)<0,'Este tablero está ocupado');
   check(!b.latched,'Palanca asegurada. Ve al otro piso');
   if(!s.one&&sequential(s))check(other.by!==i,'Cambia de operador con Tab');
   b.user=i;b.opened=s.clock;return ''
 }
 check(b.user===i&&!b.latched,'Abre primero este tablero');
 check(s.clock>=b.opened+duration(s,openMs),'Abriendo tablero');
 if(x==='place'||x==='remove'){
   const {at,id}=c;
   check(Number.isInteger(at)&&at>=0&&at<b.slots.length,'Elige una ranura');
   if(x==='remove'){
     check(b.slots[at]!=null&&b.slots[at]===id,'Ranura vacía');
     b.slots[at]=null
   }else{
     check(tray.includes(id)&&!b.slots.includes(id),'Fusible no disponible');
     check(b.slots[at]==null,'Retira el fusible antes de cambiarlo');
     b.slots[at]=id
   }
   b.pulled=null;return ''
 }
 check(x==='pull','Acción no válida');
 const missing=b.slots.indexOf(null);
 check(missing===-1,'Falta un fusible en la ranura '+(missing+1));
 check(valid(e,b),'El resultado debe ser '+e.goal);
 if(sequential(s)){
   b.pulled=s.clock;b.by=i;b.latched=true;close(b);
   if(other.latched&&valid(e,other))restore(s,log);
   else log('retenida');
   return ''
 }
 check(other.user!=null&&other.user!==i&&nearFace(s.players[other.user],1-k),'Falta un operador en el otro piso');
 check(other.opened+duration(s,openMs)<=s.clock&&valid(e,other),'El otro circuito aún no coincide');
 check(b.pulled==null,'Espera la otra palanca');
 b.pulled=s.clock;
 if(other.pulled!=null&&s.clock-other.pulled<=duration(s,syncMs))restore(s,log);
 return ''
}
function block(s,i,c,check){
 const {op,k}=c;
 check(!stunned(s),'Recuperando el equilibrio');
 check(panel(s,i)<0,'Sal del tablero para continuar');
 if(off(s))check(op==='door'||op==='drop'||op==='handoff'||op==='take'||op==='shop'||op==='put'&&!/^peso|^bas21/.test(k),
   'Sin corriente. Revisa los tableros');
 if(boot(s)){
   const pc=['call','print','receipt','fix16','guideField','draft','save','record','loss'].includes(op)||
     op==='equipment'&&['login','request','logout','dispatch','control'].includes(k);
   check(!pc,'Windows XD · '+seconds(s,s.power.ready)+' s');
   check(!(op==='equipment'&&['robot','retrieve'].includes(k)&&s.clock<s.power.robotReady),'Q-01 se está reiniciando')
 }
}
function spawn(k){
 const m=sites[k];
 return {x:m.x+Math.sin(m.rot)*1.17,y:k?2.88:0,z:m.z+Math.cos(m.rot)*1.17,yaw:m.rot,pitch:0}
}
QX.energia={initial,count,types,pieces,tray,migrate,spawn,sites,colors,symbols,names,verbs,openMs,syncMs,off,boot,stunned,duration,seconds,bank,result,meter,display,valid,puzzle,fresh,resetBoards,tick,boundary,nearFace,panel,sequential,action,block}
})();
