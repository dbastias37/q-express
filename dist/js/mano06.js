/* Dinámica local de un juguete. Los eventos de uso y la vida útil provienen de la partida.
   Muelles amortiguados, giro libre, inercia del llavero y esferas confinadas en el gel. */
QX.animarJuguetes=function(project,basis,plus){
 const {sin,cos,exp,hypot,PI}=Math,J=QX.dopamine;
 const limit=(x,b)=>Math.max(-b,Math.min(b,x));
 const cache=new Map();
 const make=g=>({used:g.used||0,yaw:0,pitch:0,rot:0,speed:0,time:3,pinch:0,dp:0,bend:0,db:0,
   spring:[0,0,0,0],ds:[0,0,0,0],lights:[0,0,0,0],struck:0,age:0});
 function pearls(){
   // Muestra cuasiuniforme con radios alternados y una pequeña holgura inicial.
   return Array.from({length:106},(_,i)=>{
     const y=2*(i+.5)/106-1,a=2.39996323*i,d=.032*Math.cbrt((i*.754877666)%1*.93+.06),r=d*Math.sqrt(1-y*y);
     return {x:sin(a)*r,y:y*d,z:cos(a)*r,vx:0,vy:0,vz:0,size:.81+.51*((i*47%79)/79)}
   })
 }
 function movePearls(s,step,acc,twist,dp){
   const beads=s.beads??=pearls();
   const drag=exp(-5.6*step);
   for(const b of beads){
     const {x,y,z}=b;
     b.vx=(b.vx+(acc[0]-twist[0]*z-1.96*x)*step)*drag;
     b.vy=(b.vy+(acc[1]+twist[1]*z+Math.tanh(y*128)*dp*.24-2.05*y)*step)*drag;
     b.vz=(b.vz+(acc[2]+twist[0]*x-twist[1]*y-1.96*z)*step)*drag;
     b.x+=step*b.vx;b.y+=step*b.vy;b.z+=step*b.vz
   }
   // Contactos amortiguados entre bolitas en coordenadas del material.
   for(let i=0;i<beads.length;i++){
     const a=beads[i];
     for(let j=0;j<i;j++){
       const b=beads[j],x=a.x-b.x,y=a.y-b.y,z=a.z-b.z;
       const d=x*x+y*y+z*z,m=(a.size+b.size)*.00348;
       if(d>=m*m||d<1e-12)continue;
       const n=Math.sqrt(d),push=(m-n)*.49/n,v=Math.min(0,(a.vx-b.vx)*x+(a.vy-b.vy)*y+(a.vz-b.vz)*z)*.548/d;
       a.x+=push*x;a.y+=push*y;a.z+=push*z;b.x-=push*x;b.y-=push*y;b.z-=push*z;
       a.vx-=v*x;a.vy-=v*y;a.vz-=v*z;b.vx+=v*x;b.vy+=v*y;b.vz+=v*z
     }
   }
   for(let b of beads){
     const dist=hypot(b.x,b.y,b.z),max=.03695-b.size*.0038;
     if(dist>max){
       const u=Math.max(0,b.x*b.vx+b.y*b.vy+b.z*b.vz)*1.35/(dist*dist);
       b.vx-=b.x*u;b.vy-=b.y*u;b.vz-=b.z*u;b.x*=max/dist;b.y*=max/dist;b.z*=max/dist
     }
   }
 }
 function draw(g,xyz,yaw,pitch,hand,dt,kind='world',left=false){
   const p=QX.tienda.catalogo[g.id],f=p.family;
   const id=kind==='studio'?'studio'+p.id:g.key;
   const s=cache.get(id)||make(kind==='studio'?{}:g);cache.set(id,s);s.alive=true;
   const play=g.open&&(g.used||0)!==s.used;
   if(!g.open){
     s.rot=s.speed=s.dp=s.pinch=0;s.time=3;s.spring.fill(0);s.ds.fill(0);s.lights.fill(0)
   }
   if(play){
     s.time=0;s.used=g.used||0;s.struck=g.finger??0;
     if(f===0)s.speed=Math.min(40,s.speed*.31+27.7);
     if(f===1)s.dp+=2.7;
     if(f===2){s.ds[s.struck]=19;s.lights[s.struck]=1}
   }
   const spinY=s.age?limit((yaw-s.yaw)/dt,8):0,spinX=s.age?limit((pitch-s.pitch)/dt,8):0;
   const vel=xyz.map((v,k)=>s.xyz?limit((v-s.xyz[k])/dt,3):0);
   const accel=vel.map((v,k)=>limit((v-(s.vel?.[k]||0))*.75,.67));
   const a0=accel[0]*cos(yaw)-accel[2]*sin(yaw),az=accel[2]*cos(yaw)+accel[0]*sin(yaw);
   const force=[-a0,-.019*cos(pitch)-accel[1]*cos(pitch)-az*sin(pitch),.019*sin(pitch)+accel[1]*sin(pitch)-az*cos(pitch)];
   s.vel=vel;s.xyz=xyz;s.yaw=yaw;s.pitch=pitch;
   const n=Math.ceil(dt*100),h=dt/n;
   for(let j=0;j<n;j++){
     s.time+=h;s.age+=h;
     s.speed=Math.max(0,s.speed*exp(-(g.broken?14:.37)*h)-.46*h);
     s.rot=(s.rot+h*s.speed)%(2*PI);
     const target=f===1&&s.time<.278?(p.variant===1?.74:1):0;
     s.dp+=h*(340*(target-s.pinch)-25.2*s.dp);
     s.pinch=Math.min(1.04,Math.max(0,s.pinch+h*s.dp));
     const aim=kind==='world'&&!hand?.69:.268;
     s.db+=(45*(aim-s.bend)-5.7*s.db-spinY*3-a0*11+(s.time<.064?11:0))*h;
     s.bend=limit(s.bend+h*s.db,1.22);
     if(f===2)for(let i=0;i<4;i++){
       const press=i===s.struck&&s.time<.095?1:0;
       s.ds[i]+=h*(1450*(press-s.spring[i])-43*s.ds[i]);
       s.spring[i]=Math.max(-.047,Math.min(1.06,s.spring[i]+h*s.ds[i]));s.lights[i]*=exp(-h*5.65)
     }
     if(p.id===14)movePearls(s,h,force,[spinY*7,spinX*7],s.dp)
   }
   const open=g.open,roll=hand?(f===2?-.116:.098):0;
   const offset=(vec,r=roll)=>{
     const [x,y,z]=vec;
     return plus(xyz,basis([x*cos(r)-y*sin(r),x*sin(r)+y*cos(r),z],yaw,pitch))
   };
   function part(name,v=[0,0,0],rot=0,pinch=0,size=1,lit=0,tilt=0){
     const a=project('j'+name,offset(v),yaw,pitch+tilt,hand);
     Object.assign(a,{roll:roll+rot,pinch,size,lit});return a
   }
   const y0=open||f===1?0:-.018;
   // El anclaje vive una sola imagen, igual que la copia dibujada por la
   // tienda. Usar el eje fijo del spinner evita girar la mano con las palas.
   let base;
   if(!open)base=part('box'+p.id);
   if(f===0){
      part('rotor'+p.id,[0,y0,0],s.rot);
      const eje=part('pin'+p.id,[0,y0,0]);
      if(open)base=eje;
      if(g.broken)part('crack',[0,0,.009])
   }else if(f===1){
     const cuerpo=part('soft'+p.id,[0,0,0],0,s.pinch);
     if(open)base=cuerpo;
     if(p.id===14)for(const [k,b] of s.beads.entries()){
       const u=s.pinch,c=exp(-((b.y*57)**2));
       part('pearl'+k%J.perlas.length,[b.x*(1+u*(.196-.676*c)),b.y*(1+.36*u),b.z*(1+u*(.195-.306*c))],0,0,b.size*(1-.16*u*c))
     }
     if(g.broken)part('crack',[0,.003,.039])
   }else{
     const teclado=part('keys'+p.id,[0,y0,0]);
     if(open)base=teclado;
     const bend=open?-s.bend:-.18;
     part('clasp',[-.012,.046+y0,.002],bend,0,1,0,open?-.13:0);
     for(let j=0;j<4;j++){
       const v=[0,.03225-.0215*j+y0,-.0056*s.spring[j]-(g.broken&&j===1?.006:0)];
       part('key'+p.id+'-'+j,v,g.broken&&j===1?.21:0);
       if(s.lights[j]>.078&&!g.broken)part('led'+j,v,0,0,1,s.lights[j])
     }
     if(g.broken)part('crack',[0,.011,.015],0,0,.69)
   }
   if(hand){
     if(kind==='world'&&QX.figuras22?.prepare)base.manoEstudio={p,s,left,open:!!open,broken:!!g.broken};
     else grip(xyz,yaw,pitch,roll,p,g,s,left)
   }
 }
 // Con la palma derecha detrás del objeto y mirando al jugador, el pulgar
 // nace a la derecha de la pantalla. Los cuatro dedos cierran por la izquierda.
 // X, Y y Z locales del objeto apuntan a la derecha, arriba y hacia los ojos.
 function grip(xyz,yaw,pitch,roll,p,g,s,left=false){
   const sign=left?-1:1;
   const point=([x,y,z])=>plus(xyz,basis([sign*x*cos(roll)-y*sin(roll),sign*x*sin(roll)+y*cos(roll),z],yaw,pitch));
   function part(k,v,r=0,size=1){
     const a=project('j'+k,point(v),yaw,pitch,true);a.roll=roll+sign*r;a.size=size
   }
   // Orientar el eje Z de cada falange entre articulaciones. Elegir una
   // longitud cercana evita que el grosor dependa del tamaño del producto.
   function link(from,to,width=1){
     const a=point(from),b=point(to),x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];
     const len=hypot(x,y,z);
     if(len<.003)return;
     const target=(len+.014)/width-.014;
     let i=0;
     while(i+1<J.links.length&&target>.5*(J.links[i]+J.links[i+1]))i++;
     const v=project('jlink'+i,[(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5],
       Math.atan2(x,z),-Math.atan2(y,hypot(x,z)),true);
     v.size=(len+.014)/(J.links[i]+.014)
   }
   function finger(j,root,outer,bend,tip,angle=.044*(j-1.5)){
     const size=j===3?.89:j===0?.97:1;
     link(root,outer,size);link(outer,bend,size);link(bend,[tip[0]-.006,tip[1],tip[2]],size);
     part('tip',tip,angle,size)
   }
   function thumb(root,base,tip,angle){
     const heel=[tip[0]+.013*sin(angle),tip[1]-.013*cos(angle),tip[2]];
     link(root,base,1.54);link(base,heel,1.43);part('thumb',tip,angle)
   }
   if(p.toy&&!g.open){
     // El cartón se sujeta por el margen derecho, fuera del blíster.
     // En la caja gruesa el pulgar debe rodear también el borde delantero.
     const x=.5*p.wide,back=-.5*p.deep,front=p.family===1?-back:back+.002;
     const depth=(front+back)*.5;
     part('palm',[x+.026,-.037,depth],-.13);
     for(let j=0;j<4;j++){
       const y=-.008-.0185*j;
       finger(j,[x+.025,y,depth],[x+.014,y,back-.008],[x-.017,y,back-.011],[x-.034,y,back-.009])
     }
     thumb([x+.031,-.049,depth],[x+.017,-.040,front+.010],[x-.009,-.022,front+.012],.74);
     return
   }
   if(p.family===0){
     // Pinza sobre el eje del spinner. El dedo medio impulsa una de las palas.
     const hit=sin(Math.min(1,s.time/.24)*PI);
     part('palm',[.021,-.037,-.039],.10);
     finger(0,[.024,-.010,-.035],[.009,.001,-.031],[-.009,0,-.022],[0,0,-.016],-.08);
     finger(1,[.004,-.018,-.039],[-.027,-.030,-.029],[-.044-.008*hit,-.036+.038*hit,-.016],[-.038-.010*hit,-.041+.042*hit,-.003],.7-.95*hit);
     for(let j=2;j<4;j++){
       const y=-.051-.018*(j-2);
       finger(j,[.003,y,-.038],[-.020,y,-.034],[-.023,y,-.010],[-.009,y,.002],.10)
     }
     thumb([.048,-.043,-.034],[.044,-.042,.013],[.012,-.010,.020],.82);
     return
   }
   const stick=QX.tienda.ice(p)&&(g.open||g.empty);
   if(stick){
     // La pinza está debajo de la cobertura, sobre el palito.
     part('palm',[.016,-.039,-.029]);
     for(let j=0;j<4;j++){
       const y=-.002-.018*j;
       finger(j,[.011,y,-.023],[-.016,y,-.024],[-.022,y,-.006],[-.011,y,.007],.02)
     }
     thumb([.036,-.041,-.025],[.033,-.032,.012],[.009,-.011,.014],.60);
     return
   }
   const keys=p.family===2,soft=p.family===1,round=soft?p.id!==13:!keys&&!QX.tienda.ice(p);
   const w=keys?.014:soft?.037:p.r,depth=keys?.015:soft?.037:round?p.r:.014;
   const behind=-depth-.015,press=soft?s.pinch:0;
   part('palm',[.008,-.006,behind]);
   for(let j=0;j<4;j++){
     const down=keys?s.spring[j]:0;
     const y=keys?.03225-.0215*j:.027-.0187*j;
     // Misma deformación transversal que la espuma en el sombreador.
     const v=y/(1+.36*press),c=exp(-((v*57)**2));
     const r=soft&&round?Math.sqrt(1-(v/w)**2):1;
     const rx=w*r*(1+press*(.196-.676*c)),rz=depth*r*(1+press*(.195-.306*c));
     const x=-rx-.008,z=round?rz*.48:rz-.010;
     const tip=keys?[-.019+.007*down,y,.022-.0056*down]:
        [-(round?rx*.70:rx-.005)+(j===3? .003:0),y,(round?rz*.81:rz)+.007];
     finger(j,[-.019,y,behind],[x,y,-(round?rz*.35:rz-.006)],[x,y,z],tip)
   }
   if(keys)thumb([.035,-.023,behind],[.030,-.022,.002],[.023,.006,.005],.22);
   else{
     const x=(round?w*.73:w-.005)*(1-.38*press),z=(round?depth*.78:depth)+.011;
     thumb([.035,-.022,behind],[w+.012,-.023,depth*.46],[x,.004,z],.49+.22*press)
   }
 }
 function moving(){
   // El reloj de dibujo puede detenerse si la cámara está quieta. Conserva
   // la inercia de las piezas visibles incluso después de soltarlas.
   for(const s of cache.values()){
     if(s.speed>.012||s.pinch>.001||s.time<.76||Math.abs(s.db)>.016)return true;
     if(s.beads&&s.beads.some(b=>b.vx*b.vx+b.vy*b.vy+b.vz*b.vz>1.44e-6))return true
   }
   return false
 }
 return {draw,grip,cache,moving,begin(){for(const s of cache.values())s.alive=false},end(){for(const [key,s] of cache)if(!s.alive)cache.delete(key)}}
};
