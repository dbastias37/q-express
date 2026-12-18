/* Controller extracted and adapted from Q-bits game.js (movePlayer,
   resolvePlayerWalk, cameraBasis and the distance-based walking blend).
   Frame timing does not change the fixed physical step. */
QX.simular=function(scene,porche=false){
 const C=CANNON,p=scene.p,cfg=p.avatar,r=cfg.radio,s=p.escalera,U=p.alto;
 const dt=1/QBitsFrameClock.simulationHz;
 const player={...(porche?p.inspeccion:p.inicio),y:0,bob:0,side:0,phase:0,distance:0,gait:0};
 // En el cruce del tráiler la cámara sube y baja 19 mm en una curva
 // de 31 radianes a lo largo de 12,1 m. Aquí manda la distancia real.
 const walkRate=2*Math.PI/1.25,runRate=31/12.1;
 const world=new C.World();world.allowSleep=true;world.gravity.set(0,-9.81,0);
 world.broadphase=new C.SAPBroadphase(world);world.broadphase.useBoundingBoxes=true;
 QBitsPhysics.attach(world,{});
 const up=new C.Vec3(0,1,0),bounds=new C.AABB(),nearby=[],peers=[];
 function sync(o){
   let b=o.body;b.position.set(o.x,o.y,o.z);b.quaternion.setFromAxisAngle(up,o.angle);
   o.cos=Math.cos(o.angle);o.sin=Math.sin(o.angle);
   b.aabbNeedsUpdate=true;b.computeAABB();world.broadphase.dirty=true
 }
 function register(o,movable=false){
   let b=new C.Body({mass:0,type:movable?C.Body.KINEMATIC:C.Body.STATIC,collisionFilterMask:0});
   b.addShape(new C.Box(new C.Vec3(o.w/2,o.h/2,o.d/2)));b.qx=o;o.body=b;
   sync(o);world.addBody(b);
 }
 scene.obstaculos.forEach(o=>register(o));
 function transform(l,t){
   const v=t*t*(3-2*t),a=l.a+l.spin*(l.door.swing??1)*v;
   l.cos=Math.cos(a);l.sin=Math.sin(a);l.tx=l.x+l.slide*v;l.tz=l.z;
   let o=l.rect;
   o.angle=a;o.cos=l.cos;o.sin=l.sin;o.x=l.tx+l.cos*l.w/2;
   o.z=l.slide?l.door.z:l.tz-l.sin*l.w/2;
 }
 for(let l of scene.piezas){
   // Las hojas correderas comparten la envolvente de los dos rieles. Así el
   // jugador no se encaja en el desnivel de 8 cm cuando una pasa sobre la otra.
   const depth=l.slide?l.d+2*Math.abs(l.z-l.door.z):l.d;
   l.rect={id:l.door.id,y:l.door.y+1.1,h:2.2,w:l.w,d:depth,mobile:true};
   transform(l,0);register(l.rect,true)
 }
 // Minkowski sum of the vertical capsule segment and a rounded rectangle in local space.
 function touches(o,x,z,y,pad=0){
   const dx=x-o.x,dz=z-o.z;
   let a=Math.max(0,Math.abs(dx*o.cos-dz*o.sin)-o.w*.5);
   let b=Math.max(0,Math.abs(dz*o.cos+dx*o.sin)-o.d*.5);
   let h=Math.max(0,Math.abs(y+cfg.altura*.5-o.y)-(o.h+cfg.altura)*.5+r);
   return a*a+b*b+h*h<(r+pad)**2-1e-10
 }
 function occupied(test){
   return test(player)||(api.doorPartner&&test(api.doorPartner))||peers.some(test)
 }
 // Misma tolerancia que al caminar. El contacto tangencial no frena la guía.
 const hitsLeaf=l=>occupied(v=>touches(l.rect,v.x,v.z,v.y));
 function placeDoor(d,t){
   for(const l of d.leaves)transform(l,t);
   if(d.leaves.some(hitsLeaf)){
     for(const l of d.leaves)transform(l,d.t);
     return false
   }
   d.t=t;for(const l of d.leaves)sync(l.rect);
   return true
 }
 // La partida guarda la orden, pero no el ángulo. Al cargar dentro del vano,
 // recuperar una pose libre antes del primer paso, sin mover a los jugadores.
 function restoreDoor(d){
   if(d.t!==0||!d.leaves.some(hitsLeaf)||placeDoor(d,1))return;
   if(d.leaves[0].spin){
     d.swing=-1;
     if(!placeDoor(d,1))d.swing=1
   }
 }
 // Sector de 90° de cada hoja, o el recorrido recto de cada guía de Personal.
 // Al iniciar el giro también se considera a quien viene caminando hacia la puerta.
 function inSweep(d,side,approach=0){
   return d.leaves.some(l=>{
     const c=Math.cos(l.a),s=Math.sin(l.a),half=l.rect.d/2;
     return occupied(v=>{
       if(Math.abs(v.y-d.y)>.48)return false;
       const dx=v.x-l.x,dz=v.z-l.z;
       if(l.slide){
         const gap=Math.max(0,-dx,dx-l.w-l.slide);
         return gap**2+Math.max(0,Math.abs(v.z-d.z)-half)**2<r*r-1e-10
       }
       const along=dx*c-dz*s,normal=-(dx*s+dz*c)*Math.sign(l.spin)*side;
       if(along<0||normal<0){
         const gap=Math.max(0,Math.max(along,normal)-l.w);
         return gap**2+Math.max(0,-Math.min(along,normal)-half)**2<r*r-1e-10
       }
       return Math.hypot(along,Math.max(0,normal-approach))<Math.hypot(l.w,half)+r
     })
   })
 }
 function drive(d){
   // Anticipar sólo el primer tramo con las mismas hojas sólidas. Hasta
   // confirmar, la abertura de una puerta cerrada no permite el paso.
   if(d.preview==null||d.open===d.preview)return driveLeaf(d);
   const original=d.open;
   d.open=d.preview;
   try{return driveLeaf(d,d.preview?Math.max(.12,d.t):Math.min(.88,d.t))}
   finally{d.open=original}
 }
 function driveLeaf(d,limit){
   d.blocked=false;
   if(d.t===0){
     d.reversing=d.reopening=false;
     if(!d.open)return false;
     // Cambiar el sentido solo en el marco, nunca saltar de un lado al otro.
     if(d.leaves[0].spin){
       const approach=inSweep(d,1)?0:1.5;
       d.swing=inSweep(d,1,approach)&&!inSweep(d,-1,approach)?-1:1
     }
   }
   if(d.open)d.reopening=false;
   else{
     d.reversing=false;
     // La orden de cierre se conserva. No volver a intentarlo cada fotograma
     // sobre una persona que sigue cruzando.
     if(d.t===1)d.reopening=inSweep(d,d.swing);
     d.blocked=!!d.reopening
   }
   const target=d.reopening?1:d.reversing?0:limit??Number(d.open);
   if(d.t===target)return false;
   const next=d.t+Math.sign(target-d.t)*Math.min(Math.abs(target-d.t),dt/(d.id==='personal'?.63:.78));
   if(placeDoor(d,next))return true;
   d.blocked=true;
   if(!d.open)d.reopening=true;
   else if(d.leaves[0].spin)d.reversing=!d.reversing&&d.t>0&&!inSweep(d,-d.swing);
   return false
 }
 // No step test on the modelled risers. The continuous support is a single incline.
 function floor(x,z,from=player.y){
   const deck=QX.patio.support(x,z);
   if(deck!=null)return deck;
   if(z< -4.01){
     const v=Math.min(1,(-z-4.01)/.44,(z+12.76)/.45);
     return -.147*Math.max(0,v)
   }
   if(x>=s.izq&&x<s.der&&z>=s.pie&&z<=p.oficina[3])return U*Math.min(1,(z-s.pie)/(s.fin-s.pie));
   if(x>=s.der&&z<=p.oficina[3]&&z>=p.oficina[2]-.12&&from>U-.28)return U;
   return 0
 }
 function region(x,z,y){
   bounds.lowerBound.set(x-r-.11,y-.15,z-r-.11);
   bounds.upperBound.set(x+r+.11,y+cfg.altura+.15,z+r+.11);
   nearby.length=0;world.broadphase.aabbQuery(world,bounds,nearby);
 }
 function obstacle(x,z){
   let y=floor(x,z);
   if(Math.abs(y-player.y)>.114)return 'desnivel';
   for(let b of nearby)if(touches(b.qx,x,z,y))return b.qx.id;
   if(api.extra?.(x,z,y))return 'equipamiento';
   if(api.bultos?.(x,z,y))return "paquete";
   for(let v of peers)if((x-v.x)**2+(z-v.z)**2<(2*r)**2&&Math.abs(y-v.y)<cfg.altura)return 'diagnóstico';
   return null
 }
 function advance(from,to,blocked){
   if(from===to||!blocked(to))return to;
   let free=from,solid=to;
   for(let i=0;i<10;i++){const mid=(free+solid)/2;if(blocked(mid))solid=mid;else free=mid}
   return free
 }
 function movePlayer(forward,sideways,run){
   const len=Math.hypot(forward,sideways);if(!len)return 0;
   const {x,z,y,yaw}=player;
   const step=(run?cfg.carrera:cfg.marcha)*dt/len*(api.carga?.()??1)*(api.ritmo?.(run)??1)*(api.analog?.()??1);
   let dx=(-Math.sin(yaw)*forward+Math.cos(yaw)*sideways)*step;
   let dz=(-Math.cos(yaw)*forward-Math.sin(yaw)*sideways)*step;
   region(x,z,y);
   player.x=advance(x,x+dx,v=>obstacle(v,z));
   player.z=advance(z,z+dz,v=>obstacle(player.x,v));
   player.y=floor(player.x,player.z,y);
   return Math.hypot(player.x-x,player.z-z)
 }
 function tick(f=0,s=0,run=false){
   let change=false;
   for(let d of scene.puertas)if(drive(d))change=true;
   const d=movePlayer(f,s,run),a=player;
   world.step(dt);
   const speed=d/dt,sprint=Math.min(1,Math.max(0,(speed-cfg.marcha)/(cfg.carrera-cfg.marcha)));
   const old=a.bob,side=a.side;
   a.distance+=d;
   a.phase=(a.phase+d*(walkRate+(runRate-walkRate)*sprint))%(Math.PI*2);
   const amount=api.reducirMovimiento?0:Math.min(1,speed/cfg.marcha);
   a.gait+=(amount-a.gait)*(1-Math.exp(-15*dt));
   if(a.gait<.0001){
     a.gait=a.bob=a.side=0
   }else if(amount>0){
     a.bob=Math.sin(a.phase)*(.012+.007*sprint)*a.gait;
     a.side=Math.cos(a.phase)*.009*a.gait
   }else{
     const decay=Math.exp(-15*dt);
     a.bob*=decay;a.side*=decay
   }
   return !!(d||change||Math.abs(a.bob-old)+Math.abs(a.side-side)>.00005)
 }
 function camera(){let a=player;return [a.x+Math.cos(a.yaw)*a.side,a.y+cfg.ojos+a.bob,a.z-Math.sin(a.yaw)*a.side]}
 // Slab test against walls including glazing. Check actual leaf handles and the jamb
 // so the player can close a recessed door while looking at the open passage.
 function occluded(x,y,z,ignore=null,a=player){
   for(let o of scene.obstaculos){
     if(ignore===o.id)continue;
     const u=a.x-o.x,v=a.z-o.z,dx=x-a.x,dz=z-a.z;
     let left=.001,right=.999;
     function slab(d,h,w){
        if(Math.abs(h)<1e-7)return Math.abs(d)<w;
        let t=(-w-d)/h,s=(w-d)/h;
        left=Math.max(left,Math.min(t,s));right=Math.min(right,Math.max(t,s));
        return left<right;
     }
     if(slab(u*o.cos-v*o.sin,dx*o.cos-dz*o.sin,o.w/2)&&slab(v*o.cos+u*o.sin,dz*o.cos+dx*o.sin,o.d/2)&&
        slab(a.y+cfg.ojos-o.y,y-a.y-cfg.ojos,o.h/2))return true
   }
   return false
 }
 function target(){
   const a=player,sy=Math.sin(a.yaw),cy=Math.cos(a.yaw),sp=Math.sin(a.pitch),cp=Math.cos(a.pitch);
   let best=null,score=Infinity;
   for(let d of scene.puertas){
     if(Math.abs(a.y-d.y)>.48||Math.hypot(a.x-d.x,a.z-d.z)>2.93)continue;
     function probe(x,z){
       let dx=x-a.x,dz=z-a.z,L=Math.hypot(dx,dz);if(L>2.12||L<.015)return;
       let dy=Math.max(-.66,Math.min(.28,Math.tan(a.pitch)*L));
       let dot=((-sy*dx-cy*dz)*cp+sp*dy)/Math.hypot(L,dy);
       if(dot<(L<.81?.43:.71)||dot<0)return;
       let value=L+(1-dot)*2;
       if(value<score&&!occluded(x,a.y+cfg.ojos+dy,z)){score=value;best=d}
     }
     probe(d.x,d.z);
     for(let l of d.leaves)for(let t of [.15,.55,.88])probe(l.tx+l.cos*l.w*t,l.tz-l.sin*l.w*t)
   }
   return best
 }
 function use(){let d=target();if(!d)return false;d.open=!d.open;return d.id}
 const api={player,dt,world,tick,camera,target,use,peers,touches,floor,occluded,scene,restoreDoor};return api
};
