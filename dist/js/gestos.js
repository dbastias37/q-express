// Solo los operadores de la partida emiten gestos. Los tiempos son reales,
// incluso antes de fichar o si la jornada avanza a otra velocidad.
(()=>{
 'use strict';
 const duration=Object.freeze({saludo:1.95,no:1.95,apuntar:2.15,estres:2.85,risa:2.65});
 const valid=k=>typeof k==='string'&&Object.hasOwn(duration,k);
 function free(s,i){
   const p=s?.players[i];
   if(!p||!['prep','live','close'].includes(s.phase)||s.closed?.[i]||p.plan||p.life?.held||
      QX.energia.stunned(s)||QX.energia.panel(s,i)>=0)return false;
   const {flip,handOff}=s.shift||s;
   if(flip?.i===i&&s.clock-flip.at<860||handOff?.i===i&&s.clock-handOff.at<1000)return false;
   return !QX.enMano(p,s.boxes||Object.values(s.box))
 }
 function session(now,events=[]){
   // Fuera del guardado de campaña. El Worker conserva solo el último evento
   // de cada jugador entre solicitudes de la misma sala.
   function current(s,i,t){
     const e=events[i];
     if(!e)return null;
     const age=(t-e.start)/1000;
     if(!(age>=0&&age<duration[e.kind])||!free(s,i))return events[i]=null;
     return {kind:e.kind,start:e.start,age}
   }
   function start(s,i,c,id){
     if(!Number.isInteger(i)||!s.players[i]||!valid(c.kind)||
        c.day!=null&&c.day!==s.day||c.attempt!=null&&c.attempt!==s.attempt)
       return {ok:false,msg:'Gesto no disponible'};
     if(id&&events[i]?.id===id)return {ok:true};
     if(!free(s,i))return {ok:false,msg:'Necesitas las manos libres para hacer un gesto'};
     const t=now();
     if(current(s,i,t))return {ok:false,msg:'Termina el gesto en curso'};
     events[i]={kind:c.kind,start:t,id};
     return {ok:true}
   }
   function sample(s){
     if(!events.some(Boolean))return;
     const t=now(),list=s.players.map(p=>current(s,p.id,t));
     return list.some(Boolean)?list:undefined
   }
   return {events,start,sample}
 }
 const fade=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 function samplePose(kind,t){
   const end=duration[kind];
   if(!end||t<0||t>=end)return null;
   const slow=kind==='estres';
   return {kind,t,w:fade(t/(slow?.53:.32))*fade((end-t)/(slow?.55:.36))}
 }
 // Interpolar entre dos envíos de la sala. Un paquete tardío no rebobina los brazos.
 function playback(O){
   let playing=[],pending;
   function preview(s,kind){
     const i=s.i;
     if(pending||!valid(kind)||!free(s,i)||pose(i))return;
     const e=pending={i,kind,at:O.frame};
     return ()=>{if(pending===e)pending=null}
   }
   function sync(s,reset){
     if(reset||pending&&!free(s,pending.i))pending=null;
     playing=(s.emotes||[]).map((e,i)=>{
       if(!e||!valid(e.kind))return null;
       const last=playing[i],at=O.frame-e.age*60;
       if(pending?.i===i&&pending.kind===e.kind)return {...e,at:Math.min(at,pending.at)};
       return {...e,at:!reset&&last?.start===e.start?Math.min(last.at,at):at}
     })
   }
   function pose(i){
     const e=pending?.i===i?pending:playing[i];if(!e)return null;
     return samplePose(e.kind,(O.frame-e.at)/60)
   }
   return {sync,pose,preview}
 }
 QX.gestos={duration,free,session,playback,samplePose}
})();
