'use strict';
const same=(a,b)=>typeof a==='string'&&a===b;
function check(ok,why,status=400){if(!ok)throw Object.assign(new Error(why),{status})}
function mover(sim,room,i,steps,now,QX){
 const s=room.game.state,p=s.players[i];
 if(!Array.isArray(steps)||!steps.length||!['prep','close','live'].includes(s.phase))return true;
 const dt=Math.max(0,(now-room.lastMove[i])/1000);room.lastMove[i]=now;
 const frozen=QX.energia.stunned(s)||QX.energia.panel(s,i)>=0;
 const speed=QX.planta.avatar.carrera,carrying=Object.values(s.box).some(b=>b.loc==='mano'+i);
 let credit=Math.min(speed,room.credit[i]+dt*speed*1.016);
 const doors=sim.scene.puertas;
 for(const a of steps.slice(0,72)){
   if(!Array.isArray(a)||a.length!==5||!a.every(Number.isFinite))return false;
   let [x,y,z,yaw,pitch]=a;
   const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);
   if(frozen&&d>1e-6)return false;
   if(d>credit+1e-6||Math.abs(pitch)>1.55||Math.abs(y-p.y)>.36||Math.abs(y-sim.floor(x,z,p.y))>.006)return false;
   const n=Math.ceil(d/.066);
   let threshold;
   for(let k=1;k<=n;k++){
     const X=p.x+dx*k/n,Z=p.z+dz*k/n,Y=sim.floor(X,Z,p.y);
     if(QX.patio.blocked(s,X,Z)||carrying&&(QX.pasoConCaja(p,X,Z)||QX.patio.crossing(p,X,Z)))return false;
     if(sim.scene.obstaculos.some(o=>sim.touches(o,X,Z,Y,-.002))||QX.extra(s.upgrade==='mesa',X,Z,Y,s.facility))return false;
     for(const door of doors)if(Math.abs(door.y-Y)<.3){
       const high=['baño','despacho'].includes(door.id);
       if(high?Math.abs(Z-door.z)>=.61:Math.abs(X-door.x)>=1.05)continue;
       const from=high?p.x-door.x:p.z-door.z,to=high?X-door.x:Z-door.z;
       // Solo quien ya entró en el vano abierto puede terminar de cruzar al
       // recibir un cierre. La llave del local siempre tiene prioridad.
       const margin=QX.planta.avatar.radio+.08;
       const crossing=p.umbral===door.id&&Math.abs(from)<margin&&!(s.locked&&QX.puertaPublica(door.id));
       if(!crossing&&!QX.pasoAbierto(s,door.id)){
         if(from*to<=0&&from!==to)return false
       }else if(k===n&&Math.abs(to)<margin)threshold=door.id
     }
   }
   if(n){
     if(threshold)p.umbral=threshold;
     else if(p.umbral)delete p.umbral
   }
   Object.assign(p,{x,y,z,yaw,pitch});credit-=d;room.credit[i]=credit;
 }
 return true
}

function motor({config,sim,secret,now,save,mundo=()=>({sim,QX})}){
 const index=s=>s?.edition>=16&&!s.practice?Math.min(5,Math.floor(s.day/7)):0;
 const build=(s,data={})=>{
   const m=mundo(index(s));
   return m.QX.partida(config,{sim:m.sim,nowMs:now,emotes:data.emotes,apagones:true,state:s,frenzy:data.frenzy===true,onlineFrenzy:true,duoPractice:data.practice===true,difficulty:data.difficulty,incidencias:data.incidencias!==false,speed:config.reglas.velocidadCooperativo})
 };
 function init(code,data={}){
   const o={code,tokens:data.tokens||[secret(),null],sessions:[null,null],epoch:data.epoch??now(),last:[0,0],lastMove:[0,0],credit:[.42,.42],lastSave:0,
    overlay:[false,false],breaks:data.breaks||[0,0],votes:data.votes||[false,false],heldAt:data.heldAt??null,
    game:build(data.state,data)};
   if(data.sessions)for(const k of ["sessions","credit","lastMove","last"])o[k]=data[k];return o
 }
 function advance(o,t,fn){
   const s=o.game.state;
   // Dos confirmaciones vivas detienen el reloj. Si una pestaña desaparece
   // su señal vence, incluso cuando la sala se restaura entre solicitudes.
   if(o.heldAt!==null){
     const limit=Math.min(...o.breaks);
     const elapsed=Math.max(0,Math.min(t,limit)-o.heldAt);
     o.epoch+=elapsed;
     for(const e of o.game.emotes)if(e)e.start+=elapsed;
     o.heldAt=t>=limit?null:Math.max(o.heldAt,t)
   }
   let at=['live','close'].includes(s.phase)?Math.max(s.clock,Math.round((t-o.epoch)*s.speed)):s.clock;
   const old=s.phase,seq=s.seq,map=index(s);
   const result=fn?fn(at):o.game.advance(at);
   if(index(s)!==map){o.game=build(s);o.credit=[.5,.5];o.lastMove=[t,t]}
   if((old==='prep'||old==='lost')&&s.phase==='live')o.epoch=t-s.clock/s.speed;
   if(fn||s.seq!==seq||old!==s.phase||t-o.lastSave>3000)save(o);
   return result
 }
 // El canal rápido sólo mueve al trabajador autenticado. No construye una
 // vista ni avanza una segunda simulación por cada muestra de movimiento.
 function move(o,i,b){
   const s=o.game.state,t=now();
   check(Array.isArray(b.steps)&&b.steps.length>0&&b.steps.length<=72,'Tramo inválido');
   if(b.day!==s.day||b.attempt!==s.attempt||!['prep','live','close'].includes(s.phase))return false;
   const m=mundo(index(s));
   o.last[i]=t;
   return mover(m.sim,o,i,b.steps,t,m.QX)
 }
 function api(o,b){
   let t=now(),code=o.code,i;
   if(b.type==='create'){
     i=0
   }else{
     if(b.type==='join'){
       check(!o.tokens[1]&&o.game.state.phase==='prep','La sala ya tiene dos trabajadores',409);
       i=1;o.tokens[1]=secret()
     }else{
       i=o.tokens.findIndex(token=>same(token,b.token));check(i!==-1,'Sesión desconocida',403);
       if(b.type!=='resume'&&!o.sessions[i])check(false,'Reconectando con la sala…',410);
       if(b.type!=='resume')check(same(o.sessions[i],b.session),'Esta sesión se abrió en otra ventana',409)
     }
   }
   const start=['create','join','resume'].includes(b.type);
   if(start){o.votes.fill(false);o.sessions[i]=secret();o.lastMove[i]=t;o.credit[i]=.5;save(o)}
   o.last[i]=t;
   let result=null,ok=true;
   if(!start){
     check(b.type==='sync','Solicitud desconocida');
     const m=mundo(index(o.game.state));
     const current=o.game.state;
     ok=!(b.pause&&(b.overlay||o.heldAt!==null)&&(b.action||b.steps?.length))&&(b.day==null||b.day===current.day)&&(b.attempt==null||b.attempt===current.attempt)&&mover(m.sim,o,i,b.steps,t,m.QX);
     if(b.action){
       check(typeof b.id==='string'&&/^[\w.-]{1,80}$/.test(b.id)&&b.action.day===o.game.state.day,'Acción desactualizada');
       const ref=b.action.op==='atrapar'&&o.frames?.[i].find(v=>v.id===b.action.frame);
       if(ok)result=advance(o,t,at=>o.game.command(i,b.action,at,b.id,ref));
       else result={ok:false,msg:'Posición corregida. Acércate de nuevo.'}
     }
   }
   if(!result||!ok)advance(o,t);
   const s=o.game.state;
   const paused=!start&&ok&&b.pause===true&&b.day===s.day&&b.attempt===s.attempt&&['prep','live','close'].includes(s.phase);
   o.breaks[i]=paused?t+(b.overlay===true?10000:5000):0;
   o.votes[i]=paused&&(b.restart==='checkpoint'&&s.powerCheckpoint?'checkpoint':b.restart===true);
   // El menú nuevo mantiene el mundo activo. Conservar la pausa conjunta
   // solamente para dos clientes antiguos que no anuncian la superposición.
   o.overlay[i]=b.overlay===true;
   const both=Math.min(...o.breaks)>t;
   o.heldAt=both&&!o.overlay.some(Boolean)?t:null;
   const vote=o.votes[0];
   if(both&&vote&&vote===o.votes[1]&&o.game.restart(vote==='checkpoint'?'checkpoint':'day')){
     o.heldAt=null;o.breaks.fill(0);o.votes.fill(false);
     o.epoch=t-s.clock/s.speed;o.credit=[.5,.5];o.lastMove=[t,t];save(o)
   }
   const view=o.game.view(i);
   // Pose transitoria para la otra cámara. No se guarda en la partida,
   // no concede fuerza y caduca aunque el cliente deje de responder.
   o.cargas??=[null,null];
   const playing=['live','close'].includes(s.phase);
   const charge=!start&&ok&&playing&&!paused&&!b.action&&Number.isFinite(b.cargaTiro)&&b.cargaTiro>0&&b.cargaTiro<=1;
   const box=charge&&view.boxes.find(q=>q.loc==='mano'+i&&q.kind!=='M');
   o.cargas[i]=box?{uid:box.uid,day:s.day,attempt:s.attempt,value:b.cargaTiro,until:t+650}:null;
   const other=o.cargas[1-i];
   if(playing&&other&&other.until>t&&other.day===s.day&&other.attempt===s.attempt&&
     view.boxes.some(q=>q.loc==='mano'+(1-i)&&q.uid===other.uid))view.cargaRival=other.value;
   view.pausedTogether=o.heldAt!==null;
   view.restartRequested=o.breaks[1-i]>t&&o.votes[1-i];
   view.online=o.last.map(last=>last>0&&t-last<4900);
   return {code,i,...start&&{token:o.tokens[i],session:o.sessions[i]},result,correct:!ok,view}
 }
 return {api,advance,init,move}
}
module.exports={motor,check};
