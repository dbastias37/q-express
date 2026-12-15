// Q-01. Rutas de planta baja y reservas de ambos extremos de cada traslado.
(()=>{
'use strict';
const {dist,dock}=QX.mejoras,point=QX.sitios,step=.15,R=.46;
const grids=new WeakMap();
function navigator(sim){
 const scene=sim.scene;
 if(grids.has(scene))return grids.get(scene);
 const W=94,N=W*Math.ceil((QX.local.fondo-4.8)/step);
 const xy=k=>({x:5.65+(k%W)*step,z:4.8+Math.floor(k/W)*step});
 const walls=scene.obstaculos.filter(o=>o.y+o.h/2>.03&&o.y-o.h/2<1.32).map(o=>({...o,c:Math.cos(o.angle||0),s:Math.sin(o.angle||0)}));
 const free=({x,z})=>x>6.4&&x<19.3-R&&z>4.98+R&&z<QX.local.fondo-R&&
   !(x>8-R&&x<9.75+R&&z>9.75-R&&z<15.2+R)&&!(x>7.5-R&&z>12.68&&z<13.82&&x<8)&&
   !walls.some(o=>{
     const u=x-o.x,v=z-o.z;
     return Math.hypot(Math.max(0,Math.abs(u*o.c-v*o.s)-o.w/2),Math.max(0,Math.abs(u*o.s+v*o.c)-o.d/2))<R
   });
 const nodes=Array.from({length:N},(_,i)=>xy(i)).map(v=>free(v)?v:null);
 const nearest=p=>{
   const k=Math.round((p.x-5.65)/step)+W*Math.round((p.z-4.8)/step);
   if(nodes[k])return k;
   let d=.41,id=-1;
   for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){
     const n=k+W*j+i;if(nodes[n]&&dist(nodes[n],p)<d){id=n;d=dist(nodes[n],p)}
   }
   return id
 };
 const clear=(a,b)=>{
   const n=Math.ceil(dist(a,b)/.06);
   for(let i=1;i<n;i++)if(!free({x:a.x+(b.x-a.x)*i/n,z:a.z+(b.z-a.z)*i/n}))return false;
   return true
 };
 function route(p,to){
   if(!free(to))return null;
   const src=nearest(p),dest=nearest(to);if(src<0||dest<0)return null;
   const prev=new Int32Array(N).fill(-1),queue=[src];prev[src]=src;
   for(let j=0;j<queue.length&&prev[dest]===-1;j++){
     const k=queue[j];
     for(const n of [k+1,k-1,k+W,k-W])if(nodes[n]&&prev[n]===-1){prev[n]=k;queue.push(n)}
   }
   if(prev[dest]===-1)return null;
   const pts=[{x:to.x,z:to.z}];
   for(let k=dest;k!==src;k=prev[k])pts.push(nodes[k]);
   pts.reverse();
   const path=[];let from=p;
   for(let i=0;i<pts.length;){
     let j=i;
     while(j+1<pts.length&&clear(from,pts[j+1]))j++;
     if(!clear(from,pts[j]))return null;
     path.push(from=pts[j]);i=j+1
   }
   return path
 }
 const nav={route,free};grids.set(scene,nav);return nav
}
const options=k=>{
 const m=point[k];
 if(k.startsWith('a'))return [{x:m.x,z:m.z-.78,yaw:0}];
 // El extremo de L1–L3 está junto a la carcasa del canal. Acercarse en
 // diagonal desde el pasillo y terminar el movimiento con la succión.
 const dz=+k[1]<=3&&+k.split('.')[1]%4===3?.76:0;
 return [-1,1].map(side=>({x:m.x+side*.99,z:m.z-dz,yaw:Math.atan2(-side*.99,dz)}))
};
const free=(s,ch)=>!Object.values(s.box).some(v=>v.loc===ch||v.loc==='u'+ch[1])&&!s.trip.some(j=>j.from===ch||j.to===ch);
function reserve(s,bot,nav,v,dest){
 const from=v.loc;
 for(const a of options(from).sort((a,b)=>dist(bot,a)-dist(bot,b))){
   const path=nav.route(bot,a);if(!path)continue;
   for(const b of options(dest).sort((b,c)=>dist(a,b)-dist(a,c))){
     const next=nav.route(a,b);if(!next)continue;
     bot.job={code:v.id,from,to:dest,face:a.yaw,next,turn:b.yaw,carry:false};
     bot.path=path;bot.phase='approach';bot.wait='';bot.request=null;return true
   }
 }
 return false
}
function select(s,b,nav){
 const boxes=Object.values(s.box),taken=new Set(boxes.map(v=>v.loc));
 if(b.request){
   const v=s.box[b.request],k=v&&'a'+(+v.loc[1]-1);
   if(v?.loc.startsWith('L')&&free(s,k)&&reserve(s,b,nav,v,k))return true;
   b.request=null
 }
 for(const v of boxes)if(v.kind==='R'&&/^a\d$/.test(v.loc)&&!v.pass&&!v.return21){
   const rack='L'+(1+Number(v.loc[1]));
   for(const n of [0,1,2,3,4,5,6,7,8,9,10,11]){
     const dest=rack+'.'+n;
     if(!taken.has(dest)&&reserve(s,b,nav,v,dest))return true
   }
   b.wait=rack+' sin espacio accesible'
 }
 return false
}
const angle=(a,z)=>Math.atan2(Math.sin(z-a),Math.cos(z-a));
const ease=(x,z,delta)=>x+Math.sign(z-x)*Math.min(Math.abs(z-x),delta);
function face(b,yaw,dt){
 const delta=angle(b.yaw,yaw);
 b.yaw+=Math.sign(delta)*Math.min(Math.abs(delta),4.4*dt);
 return Math.abs(delta)<.045
}
function move(b,s,dt,log){
 const to=b.path[0];
 if(!to){b.blocked=false;return true}
 const d=dist(b,to),yaw=Math.atan2(to.x-b.x,to.z-b.z);
 if(d<.018){b.path.shift();return false}
 face(b,yaw,dt);
 const t=Math.min(1,dt*1.38/d),next={x:b.x+(to.x-b.x)*t,z:b.z+(to.z-b.z)*t};
 const blocked=p=>dist(p,next)<.82&&dist(p,next)<dist(b,p);
 b.blocked=s.players.some(p=>p.y<1&&s.online?.[p.id]!==false&&blocked(p))||
   Object.values(s.box).some(v=>v.floor?.y<.63&&blocked(v.floor))||s.goods.some(g=>g.floor&&g.y<.4&&blocked(g));
 if(b.blocked){
   if(!b.buzz||b.last-b.buzz>1850){b.buzz=b.last;log('bocina21')}
   return false
 }
 if(Math.abs(angle(b.yaw,yaw))>.29)return false;
 b.drive+=t*d;Object.assign(b,next);return false
}
// Con la reserva de emergencia Q-01 vuelve a la base. Conserva su carga y
// ambas reservas. Al volver la luz se recalcula el camino desde la base.
function emergency(s,b,nav,dt,log){
 const outage=QX.energia.off(s)||b.last<(s.power?.robotReady||0);
 if(!outage&&!b.emergency)return false;
 if(!b.emergency){
   b.emergency=true;b.phase='retorno';b.slide=0;b.path=null;b.blocked=false
 }
 b.height=ease(b.height,.24,.95*dt);
 if(b.height!==.24)return true;
 if(b.phase==='retorno'){
   b.path??=nav.route(b,dock);
   if(!b.path||!move(b,s,dt,log)||!face(b,dock.rot,dt))return true;
   b.x=dock.x;b.z=dock.z;b.phase='reserva'
 }
 if(outage)return true;
 const j=b.job;
 if(j){
   const k=j.carry?j.to:j.from,angle=j.carry?j.turn:j.face;
   const to=options(k).find(p=>p.yaw===angle);
   const path=to&&nav.route(b,to);
   if(!path)return true;
   b.path=path;b.phase=j.carry?'deliver':'approach'
 }else b.phase=b.low||!b.enabled?'charging':'idle';
 b.emergency=false;b.blocked=false;b.scan=b.last;log('robotListo');
 return false
}
const slideMs=850;
function tick(s,sim,place,log){
 const b=s.facility?.bot;if(!b||!sim)return;
 if(b.last>s.clock)b.last=s.clock;
 if(s.clock-b.last>600000)b.last=s.clock-600000;
 const nav=navigator(sim),dt=.05;
 while(b.last+50<=s.clock){
   b.last+=50;
   if(emergency(s,b,nav,dt,log)){
     if(b.phase==='reserva'){
       const end=QX.energia.off(s)?s.clock:Math.min(s.power.robotReady,s.clock);
       b.last+=Math.max(0,Math.floor((end-b.last)/50))*50
     }
     continue
   }
   const j=b.job;
   if(b.phase==='charging'){
     b.battery=Math.min(100,b.battery+dt*3.5);
     if(b.battery>=100){b.low=false;b.home=false;b.phase='idle';b.scan=b.last}
     continue
   }
   if(b.battery<=23)b.low=true;
   // La reserva cubre una tarea completa y el camino al cargador más lejano.
   if(!b.enabled&&!b.home&&!b.low&&!b.finish){b.blocked=false;b.last=s.clock;break}
   if(b.phase==='idle'&&dist(b,dock)<.06)b.battery=Math.min(100,b.battery+dt*3.5);
   else if(!b.blocked)b.battery=Math.max(0,b.battery-dt*(b.phase==='idle'?.041:.195));
   if(b.phase==='idle'){
     if(b.low||b.home){
       b.path=nav.route(b,dock);if(!b.path){b.wait='Ruta a la base bloqueada';break}
       b.phase='home';continue
     }
     if(b.last<(b.scan||0))continue;
     b.scan=b.last+400;b.wait='';
     if(!select(s,b,nav)&&dist(b,dock)>.15&&!b.wait){
       b.path=nav.route(b,dock);if(b.path)b.phase='home'
     }
     continue
   }
   if(b.phase==='home'){
     if(move(b,s,dt,log)&&face(b,dock.rot,dt)){
       b.x=dock.x;b.z=dock.z;b.home=false;
       b.phase=b.low||!b.enabled?'charging':'idle'
     }
     continue
   }
   if(b.phase==='lower'){
     b.height=ease(b.height,.24,.95*dt);
     if(b.height===.24){
       if(j?.carry){b.path=j.next;b.phase='deliver'}
       else{b.job=null;b.finish=false;b.phase='idle';b.scan=b.last}
     }
     continue
   }
   const v=s.box[j.code],k=j.carry?j.to:j.from;
   if(!v||v.loc!==(j.carry?'robot21':j.from)){b.phase='lower';b.job=null;continue}
   if(b.phase==='approach'||b.phase==='deliver'){
     if(move(b,s,dt,log)&&face(b,j.carry?j.turn:j.face,dt))b.phase='lift';
     continue
   }
   if(b.phase==='lift'){
     b.height=ease(b.height,point[k].y,.83*dt);
     if(Math.abs(b.height-point[k].y)<.002){
       b.phase=j.carry?'unload':'load';b.slide=0;log('succion21',j.code)
     }
     continue
   }
   b.slide=Math.min(1,b.slide+dt*1000/slideMs);
   if(b.slide<1)continue;
   if(j.carry){
     place(v,j.to);v.return21=j.to.startsWith('a');log('guardada21',v.id,j.to);
     j.carry=false;b.job=null;b.finish=false
   }else{place(v,'robot21');j.carry=true}
   b.phase='lower';b.slide=0
 }
}
const locked=(s,k)=>{const j=s.facility?.bot?.job;return !!j&&(j.to===k||!j.carry&&j.from===k)};
const status=b=>b.emergency?(b.phase==='retorno'?'Regresando sin corriente':'Reiniciando'):b.blocked?'Paso bloqueado':b.phase==='charging'?'Cargando':b.low?'Batería baja':b.phase==='home'?'Volviendo a la base':!b.enabled&&!b.home?'En pausa':b.job?b.job.code+' → '+b.job.to.toUpperCase().split('.')[0]:b.wait||'Esperando llegadas';
QX.robot21={navigator,options,tick,free,locked,status,slideMs};
})();
