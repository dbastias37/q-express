// La portada usa los personajes, los materiales y los objetos de la sucursal.
// Se anima con un reloj propio. No crea una sesión ni ejecuta órdenes de juego.
(()=>{
'use strict';
const {sin,cos,atan2,PI,hypot}=Math;
const loop=56;
const clamp=t=>Math.max(0,Math.min(1,t));
const smooth=t=>(t=clamp(t),t*t*(3-2*t));
const ramp=(t,a,b)=>smooth((t-a)/(b-a));
const pulse=(t,a,b,c,d)=>ramp(t,a,b)-ramp(t,c,d);
const mix=(a,b,t)=>a+(b-a)*t;
const wrap=(t,length=loop)=>(t%length+length)%length;
const turn=(a,b,u)=>a+atan2(sin(b-a),cos(b-a))*u;

QX.arco15=function(t,ratio){
 const phase=t*PI*2/loop,s=sin(phase),arc=1.17*s;
 const close=smooth(s*s);
 const eye=[9.65+5.48*sin(arc),1.77+.43*close,-.58-6.55*cos(arc)];
 const x=9.65+3.8*s,z=3.22,y=mix(1.46,1.04,close);
 const dx=eye[0]-x,dz=eye[2]-z;
 const scale=mix(1.13,2.94,close)*(ratio<1?.94:1);
 return [eye,PI+atan2(-dx,-dz),atan2(y-eye[1],hypot(dx,dz)),scale]
};

// Cada tramo incluye una orientación de llegada opcional. El largo recorrido
// da la fase de los pasos. Las pausas no hacen patinar los pies.
function follow(points,t,seed){
 let length=0,lastYaw=points[0][3]??PI;
 for(let j=1;j<points.length;j++){
   const [start,x,z]=points[j-1],[end,bx,bz,endYaw]=points[j];
   const dx=bx-x,dz=bz-z,d=hypot(dx,dz),yaw=d?atan2(-dx,-dz):lastYaw;
   if(t<=end){
     const u=clamp((t-start)/(end-start)),speed=d/(end-start);
     const foot=Math.min(1,speed/1.40);
     const angle=turn(lastYaw,yaw,ramp(t,start,start+.25));
     return {x:mix(x,bx,u),z:mix(z,bz,u),yaw:turn(angle,endYaw??yaw,ramp(t,end-.32,end)),
       walk:foot,phase:(length+d*u)*PI*2/1.25,seed,forward:1}
   }
   lastYaw=endYaw??yaw;length+=d
 }
}
const enter=[[0,21.56,-2.06,PI/2],[2.8,16.84,-2.06,PI],[5.2,16.84,1.57,1.57]];
const leave=(start,from)=>[
 [start,from,3.16,PI],[start+.8,from,2.33,PI/2],
 [start+.8+(from-1.39)/1.63,1.39,2.33,0],
 [start+3.24+(from-1.39)/1.63,1.39,-1.65,PI/2],
 [start+9.1+(from-1.39)/1.63,-8.1,-1.65]
];
const packet=[...enter,[7.69,12.68,1.57,PI],[8.72,12.68,3.16,PI],...leave(24.85,12.68)];
const parcel=[...enter,[12.27,5.84,1.57,PI],[13.45,5.84,3.16,PI],...leave(17.92,5.84)];
// En las plantas grandes la mesa de envíos de la derecha es la 06.
const desk=QX.sitios.pack6||QX.sitios.pack4,workerX=desk.x+.145;
const staffA=[[0,14.98,5.45,-1.25],[2.73,desk.x+.045,5.25,0],[4.1,desk.x+.045,5.25,0],
 [5.64,13.98,5.39,0],[6.76,13.98,5.39,0],[8.45,workerX,5.22,0],[16.87,workerX,5.22,0],
 [19.26,15.42,5.28,0],[20.26,15.42,5.28,0],[21.56,14.04,5.29,0],
 [22.64,14.04,5.29,0],[23.58,12.93,5.2,0],[24.99,12.93,5.2,0],[28,14.98,5.45,-1.25]];
const staffB=[[0,6.78,5.45,0],[4.15,6.78,5.45,0],[6.21,5.56,5.32,0],
 [7.67,5.56,5.32,0],[9.12,6.72,5.27,0],[11.41,6.72,5.27,0],[13.01,5.63,5.25,0],
 [16.21,5.63,5.25,0],[19.79,9.23,5.45,0],[22.20,9.23,5.45,0],[25.23,6.78,5.45,0],[28,6.78,5.45,0]];
QX.escaparate15=function(O,sim,m,persona,rig){
 if(!m)return;
 const a=O.actors,{pose}=O;
 const doors=sim.scene.puertas.filter(d=>d.id==='entrada'||d.id==='salida');
 const {put,cardboard,goods,foam,seal,spout}=m;
 const {x:X,z:Z}=desk,Y=desk.y+.008;
 const rest=[X+.41,QX.planta.cubierta-.003,Z+.075];
 let active=false;
 function gate(d,f){
   // Solo la pose de las hojas. La colisión de la partida permanece intacta.
   for(const leaf of d.leaves){
     const yaw=leaf.a+leaf.spin*f;
     leaf.cos=cos(yaw);leaf.sin=sin(yaw)
   }
 }
 function clear(){
   for(const k of rig)a[k].visible=false;
   a.recibo13.visible=false;
   m.clear()
 }
 function stop(){
   if(!active)return;
   clear();active=false;
   for(const d of doors)gate(d,0);
   a.soporte13.visible=a.cartel13.visible=false;
   for(let w=1;w<=4;w++)a['vent'+w].visible=false
 }
 const equipo=QX.clientes22.crearEquipo({semilla:Math.floor(Math.random()*4294967296)});
 const person=(style,p,state={empty:true})=>persona(O,typeof style==='number'?'publico'+style:style,p,state,1/60);
 // Las dos piezas de la vitrina siguen la trayectoria del escaparate original.
 const sampleId=id=>id==='figura'?172:153;
 function piece(id,...args){
   const copy=put(id,...args);
   copy.art22=sampleId(id);copy.dim22=QX.embalaje.goods[id]
 }
 const parcelState=center=>({box:{w:.45},center,prop:(pos,r)=>put('carton',[pos[0],pos[1]-.135,pos[2]],r),empty:false});
 const outside=[
   [9,-1,-2.94,15],[12,1,-2.92,43],
   [13,1,-2.31,0],[15,-1,-1.57,5],[16,1,-2.31,22],[17,-1,-1.57,28],[20,1,-2.31,34],[18,-1,-1.57,51]
 ];
 // La pala descansa junto a la caja. Primero se levanta para salvar la
 // solapa y recién entonces se inclina sobre el punto de caída del plumavit.
 function dosificador(t,worker,state){
   const grip=pulse(t,9.98,10.30,14.10,14.54);
   if(!grip){put('scoop',rest);return}
   const lift=pulse(t,10.30,10.85,13.55,14.10),over=lift*lift;
   const yaw=.85*over,pitch=-.80*over;
   // Borde de salida y centro del mango en la malla scoop de meson14.
   // Ambos están sobre el eje central y giran con la misma pala.
   const offset=(h,d)=>{
     const z=h*sin(pitch)+d*cos(pitch);
     return [z*sin(yaw),h*cos(pitch)-d*sin(pitch),z*cos(yaw)]
   };
   const lip=offset(.062,-.092),from=spout(X,Y,Z,t*1000);
   const pos=rest.map((v,i)=>mix(v,from[i]-lip[i],i===1?lift*(2-lift):over));
   put('scoop',pos,yaw,pitch);
   // persona() resuelve el codo a partir de la mano en ejes del operario.
   const handle=offset(.046,.14),dx=pos[0]+handle[0]-worker.x,dz=pos[2]+handle[2]-worker.z;
   const c=cos(worker.yaw),s=sin(worker.yaw);
   const local=[dx*c-dz*s,pos[1]+handle[1]-(worker.y||0),dx*s+dz*c];
   const hand=state.reach.map((v,i)=>mix(v,local[i],grip));
   hand[1]+=.56*grip*(1-grip);
   state.hands=d=>d===1&&{pos:hand,yaw:(yaw-worker.yaw)*grip,
     pitch:mix(.265-PI/2,pitch,grip),roll:PI/2*grip}
 }
 function draw(time){
   active=true;clear();
   const t=wrap(time),work=wrap(t+2.47,28),accept=wrap(t+.1,28);
   const sign=QX.sitios.cartel;
   pose(a.soporte13,sign.x,sign.y,sign.z);pose(a.cartel13,sign.x,sign.y,sign.z,PI);
   for(const [i,[l,r]] of QX.planta.vanos.entries())pose(a['vent'+(i+1)],(l+r)/2,2.44,4.097);
   for(const [style,dir,z,crossing] of outside){
     const u=wrap(t+loop/2-crossing),x=9.65+dir*(u-loop/2)*1.39;
     if(x< -8||x>28)continue;
     person(style,{x,z,yaw:-dir*PI/2,seed:style,walk:.97,phase:u*1.39*PI*2/1.25,forward:1},
       style===15||style===20?{box:{w:.392}}:{empty:true})
   }
   for(const [j,slot] of [1,4,6,9,12].entries()){
     const x=QX.planta.sillas.x+slot*.63;
     const p={x,z:.51,sit:1,yaw:PI+.058*sin(t*.7+j*4),pitch:.12*sin(t*.82+j),seed:j};
     person([10,19,2,23,3][j],p,j===2||j===4?{box:{w:.392}}:j===1?{empty:true}:{ticket:true})
   }
   let entry=0,exit=0;
   // Dos clientes de cada tipo se alternan, de modo que sea visible
   // la salida completa de quien acaba de ser atendido.
   for(let j=0;j<2;j++)for(const pack of [true,false]){
     const u=wrap(t+(pack?2.47:.1)+28*j),path=pack?packet:parcel;
     if(u>path.at(-1)[0])continue;
     const p=follow(path,u,4+2*j+Number(pack));
     entry=Math.max(entry,pulse(u,2.81,3.93,5.23,6.12));
     const out=path.at(-2)[0];
     exit=Math.max(exit,pulse(u,out-2.52,out-1.72,out-.54,out+.27));
     const step=pack?9.71:14.81,reach=ramp(u,step-.72,step);
     const state={empty:true};
     if(u<step){
       state.box={w:pack?.31:.45};
       if(pack)state.apoyo22={separacion:j?.086:.042,bajar:.074};
       state.center=[0,1.153+.044*reach-.031*p.walk,-.414-.224*reach];
       state.prop=(v,r)=>{
         if(pack)piece(j?'zapatilla':'figura',[v[0],v[1]-.074,v[2]],r+PI);
         else put('carton',[v[0],v[1]-.135,v[2]],r)
       }
     }else if(u<step+.56){p.grip=1-ramp(u,step,step+.56)}
     if(pack&&u>=23.42&&u<24.22)state.receipt=ramp(u,23.42,24.22);
     if(pack&&u>=24.22)state.empty=false;
     person(pack?(j?4:22):(j?21:1),p,state)
   }
   // Tres visitas cortas entre los clientes que vienen a embalar.
   // Todos usan los mismos vanos y la misma apertura de hoja que el juego.
   const paso=[...enter,[10.35,9.05,1.57,PI],[11.29,9.05,3.05,PI],
     [12.87,9.05,3.05,0],[13.54,9.05,2.28,PI/2],
     [18.44,1.39,2.28,0],[20.94,1.39,-1.68,PI/2],[26.82,-8.13,-1.68]];
   // Una visita se devuelve en el vestíbulo mientras la puerta sigue
   // abierta. También se ve en el encuadre vertical, que sólo abarca la entrada.
   const vuelta=[...enter.slice(0,2),[5.17,16.84,1.56,0],[5.72,16.84,1.56,0],
     [8.15,16.84,-1.86,PI/2],[24.86,-8.19,-1.86]];
   for(const [style,offset] of [[5,6.2],[8,13.3],[11,20.35]]){
     const u=wrap(t-offset,28),p=follow(style===5?vuelta:paso,u,style);
     if(!p)continue;
     person(style,p,u>=12.82&&style===11?{box:{w:.392}}:{empty:true});
     entry=Math.max(entry,pulse(u,2.81,3.93,5.23,6.12));
     if(style===5)entry=Math.max(entry,pulse(u,4.62,5.18,7.75,8.65));
     else exit=Math.max(exit,pulse(u,18.4,19.22,20.43,21.32))
   }
   for(const door of doors)gate(door,door.id==='entrada'?entry:exit);
   const right=follow(staffA,work,101),left=follow(staffB,accept,102);
   put('mat',[X,desk.y,Z]);
   // Se usan la misma caja, caída, dosificador y cinta que en Atención.
   const now=1000*work,pack={inside:1,items:[wrap(t+2.47)<28?'figura':'zapatilla'],dropAt:10280,
     pours:Array.from({length:QX.embalaje.portions},(_,i)=>10850+i*QX.embalaje.interval),foldAt:14120};
   pack.articulos22=pack.items.map(sampleId);
   const rightState={empty:true,...equipo[0],hablando:work>3&&work<4.25||work>22.52&&work<24.6};
   if(work>=3.07&&work<16.25){
     const lift=1-ramp(work,3.07,3.66);
     cardboard([X,Y+.18*lift,Z+.29*lift],pack,now);
     if(work>=9.71&&work<10.28){
       const q=ramp(work,9.71,10.28);
       piece(pack.items[0],[mix(12.68,X,q),1.123+.328*q,mix(3.798,Z,q)])
     }
     if(work>=10.28&&work<15){goods(pack,X,Y,Z,now);foam(pack,X,Y,Z,now)}
     if(work>=15.15)seal(X,Y,Z,now-15150);
     // Al soltar la pala, apoyar la mano sobre la solapa cercana antes
     // de alcanzar el extremo opuesto para encintar.
     const fold=ramp(work,14.54,15.15);
     rightState.reach=work<14?[.081+.088*sin(work*6),1.32,-.595]:
       [mix(.065,-.26,fold)+.46*ramp(work,15.24,16.09),mix(1.36,1.32,fold),mix(-.47,-.595,fold)];
     rightState.extend=pulse(work,8.92,9.61,16,16.29);
     right.pitch=-.29*rightState.extend
   }else if(work>=16.25&&work<20.14){
     const lift=ramp(work,16.25,16.94)-ramp(work,19.45,20.14);
     right.grip=1;
     Object.assign(rightState,parcelState([0,1.098+.193*lift,-.631+.223*lift]))
   }else if(work>=20.14&&work<25.1)put('carton',[15.52,1.094,4.49]);
   if(work>=21.55&&work<22.64)Object.assign(rightState,{reach:[.06,1.027,-.51],extend:.91+.09*sin(work*17)});
   if(work>=22.64&&work<24.96){
     const pass=ramp(work,23.57,24.22);
     Object.assign(rightState,{reach:[.05,1.092,-.35-.35*pass],extend:pulse(work,22.64,22.92,24.2,24.96)})
   }
   dosificador(work,right,rightState);
   person('colega',right,rightState);
   if(work>=22.81&&work<24.22){
     const wrist=a.colegamano1,q=ramp(work,23.78,24.22);
     pose(a.recibo13,mix(wrist.tx,12.86,q),mix(wrist.door.y+.07,1.1,q),mix(wrist.tz,3.8,q),PI);
     a.recibo13.pitch=-.32
   };
   // Otro operario recibe un bulto y lo lleva desde la 02 hacia la 03.
   const leftState={empty:true,...equipo[1],hablando:accept>12&&accept<14.9};
   if(accept>=14.81&&accept<15.64){
     const q=ramp(accept,14.81,15.64);
     put('carton',[mix(5.84,5.63,q),1.062+.118*sin(q*PI),mix(3.798,4.649,q)])
   }
   if(accept>=15.64&&accept<20.46){
     const lift=ramp(accept,15.64,16.18)-ramp(accept,19.85,20.46);
     left.grip=1;Object.assign(leftState,parcelState([0,1.197+.066*lift,-.601+.18*lift]))
   }else if(accept>=20.46&&accept<26.29)put('carton',[9.23,.955,4.72]);
   if(accept>=13.6&&accept<15.64)Object.assign(leftState,{reach:[.14,1.233,-.631],extend:ramp(accept,13.6,14.8)});
   if(accept<4.1||accept>9.12&&accept<11.41)Object.assign(leftState,{reach:[.06,1.027,-.51],extend:.91+.09*sin(accept*17)});
   person('colegaB',left,leftState)
 }
 return {draw,stop}
};
})();
