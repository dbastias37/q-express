// Los dos jugadores ven la misma fila. La posición, la silla y el turno
// se guardan juntos. Toda la simulación avanza en pasos de 50 ms.
(()=>{
'use strict';
const {hypot,PI,atan2}=Math;
const seats=QX.planta.sillas;
const count=QX.planta.turnos.length; // Dejar una silla libre entre bultos.
const seatX=n=>QX.planta.turnos[n][0];
const distance=(p,x,z)=>hypot(p.x-x,p.z-z);
const space=(all,p,x,z)=>all.every(q=>q===p||distance(q,x,z)>=.83);
const pool=[1,18,2,19,3,20,4,21,5,22,6,23,7,8,9,10,11,12];
function freeSeat(s){
 return Array.from({length:count},(_,j)=>j).find(j=>!s.people.some(p=>p.seat===j))
}
function available(s){
 return freeSeat(s)!=null&&s.people.length<pool.length&&space(s.people,null,16.84,-1.68-QX.local.frente)
}
function enter(s,o){
 const offset=(s.day*3+Number(o.no.slice(1))-24)%pool.length;
 const style=o.perfil&&!s.people.some(p=>p.style===o.perfil.style)?o.perfil.style:pool.map((_,i)=>pool[(i+offset)%pool.length]).find(n=>!s.people.some(p=>p.style===n));
 s.people.push({no:o.no,style,...QX.clientes22.apariencia(o),seat:freeSeat(s),x:16.84,z:-1.68-QX.local.frente,yaw:PI,sit:0,
   step:'entrada',win:0,box:o.type==='envio'&&!s.box?.[o.code]?.pack,ticket:o.type==='retiro'})
}
function call(p,w){p.win=w}
function finish(s,o){
 const p=s.people.find(a=>a.no===o.no);
 p.step='entrega';p.box=o.type==='retiro';p.ticket=false;
 p.until=s.clock+1050;p.receipt=o.type==='envio';
 // La puerta sigue el cruce real de la persona, incluso si hay fila.
 s.visitas.salida=Math.max(s.visitas.salida||0,s.clock+11500)
}
// Dos pasillos paralelos. Las personas que se sientan y las que se van
// avanzan en la misma dirección. El paso entre las sillas y el mesón
// queda reservado hasta que la persona llega o se incorpora a la salida.
const lane=1.47,desk=2.34,exit=QX.sitios.v1.x;
function walk(all,p,x,z){
 const d=distance(p,x,z);
 if(d<.001)return true;
 const f=Math.min(1,(p.win?.119:.091)/d),dx=(x-p.x)*f,dz=(z-p.z)*f;
 // Reservar también el punto de cruce. Si alguien ya lo ocupa,
 // dejarlo pasar antes de entrar al pasillo.
 if((p.step==='levantar'&&p.z<lane||p.step==='salir')&&!space(all,p,p.x,lane))return false;
 if(all.some(q=>q!==p&&(q.step==='levantar'||q.step==='salir')&&Math.abs(q.z-lane)<.83&&
   hypot(p.x+dx-q.x,p.z+dz-lane)<.83))return false;
 if(!space(all,p,p.x+dx,p.z+dz))return false;
 p.x+=dx;p.z+=dz;p.yaw=atan2(-dx,-dz);
 return distance(p,x,z)<.001
}
function update(s,p,t){
 const go=(x,z)=>walk(s.people,p,x,z);
 const free=()=>!s.people.some(q=>['levantar','llamado','meson','salir','despejar','cruzar'].includes(q.step));
 if(p.win&&(p.step==='sentado'||p.step==='fila')&&free()&&!s.people.some(q=>q.win===p.win&&q.step==='entrega'))p.step='levantar';
 switch(p.step){
 case 'entrada':
   s.visitas.entrada=t+850;
   if(go(16.84,lane))p.step='fila';
   break;
 case 'fila':
   if(go(seatX(p.seat),lane))p.step='silla';
   break;
 case 'silla':
   if(go(seatX(p.seat),QX.planta.turnos[p.seat][1]+.04)){
     p.yaw=PI;p.sit=Math.min(1,p.sit+.125);
     if(p.sit===1)p.step='sentado'
   }
   break;
 case 'levantar':
   if(p.sit>0){p.sit=Math.max(0,p.sit-.125);break}
   if(go(p.x,desk)){p.seat=null;p.step='llamado'}
   break;
 case 'llamado':
   if(go(QX.sitios['v'+p.win].x,desk))p.step='meson';
   break;
 case 'meson':
   if(go(QX.sitios['v'+p.win].x,3.20)){
     p.yaw=PI;p.step='atencion';
     if(p.especial22)p.presentado22=t
   }
   break;
 case 'entrega':
   if(t>=p.until&&free())p.step=p.x>16?'despejar':'salir';
   break;
 // Quienes salen de la primera ventanilla doblan por el lado interior.
 // Así cruzan el eje de la entrada antes de incorporarse a la fila de salida.
 case 'despejar':
   if(go(p.x,desk))p.step='cruzar';
   break;
 case 'cruzar':
   if(go(15.36,desk))p.step='salir';
   break;
 case 'salir':
   if(go(p.x,lane))p.step='pasillo';
   break;
 case 'pasillo':
   if(go(exit,lane))p.step='salida';
   break;
 case 'salida':
   s.visitas.salida=t+670;
   if(go(exit,-1.79-QX.local.frente))p.step='fuera'
 }
}
function tick(s){
 if(!s.people.length){s.lastStep=Math.floor(s.clock/50)*50;return}
 while(s.lastStep+50<=s.clock&&s.people.length){
   s.lastStep+=50;
   for(const p of s.people)update(s,p,s.lastStep);
   s.people=s.people.filter(p=>p.step!=='fuera')
 }
 if(!s.people.length)s.lastStep=Math.floor(s.clock/50)*50
}
QX.fila13={available,enter,call,finish,tick};
})();
