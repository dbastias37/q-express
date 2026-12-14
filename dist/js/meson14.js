// Piezas de embalaje en metros. Cada modelo se construye una sola vez y sus
// instancias siguen al remitente, al operario y a la caja del mismo turno.
(()=>{
'use strict';
const E=QX.embalaje,{sin,cos,PI,atan2}=Math;
const sides=[-1,1];
const [W,D,H]=QX.tamanos[1],white='#fafbf9',edge='#d5dedd',kraft='#cab494';
const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>{const v=clamp(n);return v*v*(3-2*v)};
const lerp=(a,b,t)=>a+(b-a)*t,mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const frac=n=>n-Math.floor(n),hash=i=>frac(sin(i*13.873+41)*7537.62);
QX.regiones.material14=[580,1295,424,32];
QX.partes.push(o=>{
 if(!QX.mision)return;
 const {box,pole,tube,beam,sign,at,tilt,P,A,G,K,AL,I,ST}=o;
 const part=(k,fn)=>{const r=o.actor('m14'+k,fn);r.copies=[]};
 const flat=(key,x,y,z,w,d,mode='graphic',crop=null)=>tilt(x,y,z,-PI/2,()=>sign(key,0,0,0,w,0,d,mode,crop));

 // Las tazas y las macetas tienen borde, pared interior y fondo propios.
 function rim(y,r,thick,h,color,n=20){
   for(let j=0;j<n;j++)at(0,y,0,2*PI*j/n,()=>box(0,0,r-thick/2,2*r*Math.tan(PI/n),h,thick,color,'satin'))
 }
 part('taza',()=>{
   const blue='#298fb2';
   pole(0,0,0,.008,.048,blue,'satin',20,.055);
   rim(.058,.058,.006,.101,blue);rim(.111,.06,.009,.008,'#ffe5b0');
   rim(.028,.059,.004,.012,'#ffb53d');
   for(let i=0;i<7;i++){
     const pt=n=>[.051+.039*sin(n*PI/7),.063+.035*cos(n*PI/7),0];
     tube(pt(i),pt(i+1),.0095,blue,'satin',8)
   }
   for(let j=0;j<6;j++)at(0,.065,0,j*PI/3,()=>{
     tube([0,0,.055],[0,0,.059],.013,'#fff4dd','mat',10)
   })
 });
 const pot=(r,h,color)=>{
   pole(0,0,0,h,r*.74,color,'mat',18,r);
   pole(0,h*.81,0,h*.2,r*1.04,color,'mat',18);
   pole(0,h*.994,0,.004,r*.92,'#533e31','mat',18);
   pole(0,h*.64,0,.008,r*.938,'#ffdf94','mat',18)
 };
 part('cactus',()=>{
   pot(.06,.078,'#ca6440');
   const cactus=(x,y,r,h)=>{
     pole(x,y,0,h,r,'#398963','mat',10,r*.95);
     pole(x,y+h,0,r*.68,r*.95,'#4ea771','mat',10,r*.51);
     for(let j=0;j<7;j++)at(x,y,0,j*PI*2/7,()=>{
       pole(0,0,r*.94,h,.0026,'#8cc770','mat',5);
       for(let i=0;i<3;i++)box(0,h*(i+.6)/3,r+.002,.003,.004,.003,'#fff8d5')
     })
   };
   cactus(0,.08,.029,.083);cactus(.032,.089,.017,.044);cactus(-.033,.10,.015,.029);
   for(let j=0;j<5;j++)at(0,.182,0,j*PI*2/5,()=>pole(0,0,.009,.011,.008,'#ff6880','mat',6,.005));
   pole(0,.184,0,.012,.006,A)
 });
 part('planta',()=>{
   pot(.060,.074,'#efbd3d');
   for(let j=0;j<16;j++)at(0,.074,0,j*2.4,()=>{
     const r=.072-j*.0034,h=.029+j*.0032;
     tube([0,0,0],[0,h*.54,r*.57],.008,'#22785e','mat',7,.019);
     tube([0,h*.54,r*.57],[0,h,r],.019,j%2?'#69b886':'#98ce8a','mat',7,.0015)
   })
 });
 part('maceta',()=>{
   pole(0,.002,0,.019,.078,'#2b6b8c','satin',24,.084);
   for(let j=0;j<9;j++)rim(.025+j*.017,.086+j*.002,.012,.019,j===2||j===6?'#f09a46':'#3e91a4',24);
   rim(.177,.107,.017,.018,'#fff2d8',24);
   for(let j=0;j<16;j++)at(0,.093,0,j*PI/8,()=>{
     tube([0,0,.088],[0,0,.096],.017,'#e9f4e6','mat',8)
   })
 });
 part('vino',()=>{
   const green='#235443',gold='#ecc15e',red='#ac3852';
   const neck=(x,x2,r,r2,color)=>tube([x,.048,0],[x2,.048,0],r,color,'satin',20,r2);
   neck(-.166,.034,.046,.046,green);neck(.034,.082,.046,.018,green);
   neck(.082,.125,.018,.016,green);neck(.124,.166,.018,.018,red);
   neck(.147,.16,.021,.021,red);neck(.123,.129,.019,.019,gold);
   neck(-.131,-.021,.047,.047,'#fff0cd');
   for(const x of [-.119,-.034])neck(x,x+.004,.0475,.0475,gold);
   tube([-.078,.09,0],[-.078,.097,0],.021,red,'satin',14);
   tube([-.078,.097,0],[-.078,.098,0],.011,gold,'satin',12)
 });
 part('chaleco',()=>{
   const wool='#b14c63',hem='#f1bb86';
   box(0,.038,0,.315,.071,.226,wool,'mat',.024);
   for(let d of sides){
     box(.086*d,.077,.003,.132,.044,.215,wool,'mat',.018);
     for(let j=0;j<6;j++)box(.086*d,.099,.038+j*.01,.115,.003,.006,hem,'mat');
     box(.086*d,.095,-.036,.128,.008,.026,'#f1ded2','mat',.003)
   }
   for(let j=0;j<17;j++)box((j-8)*.016,.04,.111,.007,.042,.006,hem,'mat');
   rim(.083,.05,.014,.039,hem,16)
 });
 // Maní curvo con extremos redondeados y una cintura más fina.
 function peanut(c){
   const a=[-.018,.004,0],b=[0,-.003,.002],d=[.018,.004,0];
   tube(a,b,.011,c,'mat',6,.008,false);tube(b,d,.008,c,'mat',6,.011,false);
   tube([-.024,.007,0],a,.005,c,'mat',6,.011);
   tube(d,[.024,.007,0],.011,c,'mat',6,.005)
 }
 const whites=['#fffef5','#e3eceb','#fff9e9','#f7f9fe'];
 whites.forEach((color,i)=>part('nut'+i,()=>peanut(color)));
 part('scoop',()=>{
   const mint='#59b9ae';
   box(0,.01,0,.148,.014,.182,mint,'satin',.005);
   for(const d of sides)box(d*.071,.045,0,.009,.079,.184,mint,'satin',.004);
   box(0,.045,.088,.144,.08,.011,mint,'satin',.004);
   box(0,.046,.14,.033,.029,.105,P,'satin',.013);
   box(0,.045,0,.132,.054,.164,edge,'mat',.006);
   for(let i=0;i<15;i++)at((i%3-1)*.044,.077+.009*hash(i),(Math.floor(i/3)-2)*.032,hash(i+35)*1.4,()=>peanut(whites[i%4]))
 });
 part('roll',()=>{
   const r=.076;
   rim(.031,r,.035,.062,P,22);rim(.031,.043,.005,.062,kraft,22);
   rim(.062,r,.031,.002,'#31606a',22);
   for(let j=0;j<4;j++)at(0,.031,0,j*PI/2,()=>{
     sign('logo_inverso',0,0,.077,.101,0,.021);
     box(0,-.02,.076,.059,.005,.002,A)
   })
 });
 part('drawer',()=>{
   box(0,-.025,0,.884,.281,.041,'#174854','metal',.012);
   box(0,.106,.022,.875,.014,.006,A,'metal');
   box(0,.039,.029,.403,.032,.051,AL,'metal',.009);
   box(0,.051,.054,.379,.011,.015,A,'satin');
   sign('@material14',0,-.066,.022,.615,0,.048,'screen');
   for(const d of sides)box(.387*d,-.066,.023,.012,.012,.004,AL,'metal')
 });
 part('shelf',()=>{
   box(0,.0,0,.87,.033,.362,'#2c505b','metal');
   for(const x of [-.431,-.016,.181,.431])box(x,.045,0,.011,.091,.355,'#50747b','metal');
   for(let i=0;i<4;i++){
     const y=.027+i*.025;
     box(-.224,y,0,.381,.023,.27,white,'mat',.003);
     box(-.224,y,.135,.369,.006,.002,kraft,'mat')
   }
   box(-.224,.127,0,.003,.002,.264,edge)
 });
 part('mat',()=>{
   box(0,.002,0,.624,.006,.498,'#1e505a','mat',.003);
   for(const x of sides)for(const z of sides){
     box(x*.234,.006,z*.209,.101,.002,.012,A);
     box(x*.278,.006,z*.169,.012,.002,.091,A)
   }
   for(let i=0;i<13;i++)box(-.145+i*.024,.006,.218,.002,.002,i%3?.009:.017,'#86a7a8');
   flat('logo_inverso',0,.007,-.211,.19,.036)
 });
 part('open',()=>{
   box(0,.007,0,W,.014,D,white,'mat',.003);
   box(0,.015,0,W-.014,.002,D-.014,'#dfd9ca');
   for(const d of sides){
     box((W/2-.005)*d,H/2,0,.01,H,D,white,'mat',.002);
     box(0,H/2,(D/2-.005)*d,W-.018,H,.01,white,'mat',.002);
     box((W/2-.011)*d,H*.5,0,.001,H-.007,D-.022,'#e6e1d6');
     box(0,H/2,(D/2-.011)*d,W-.022,H-.007,.001,'#e3ded1')
   }
 });
 // La bisagra siempre es el origen de cada solapa. Los lados cortos
 // se pliegan primero para dejar libre el plano de la cinta.
 for(const short of [false,true])part(short?'short':'long',()=>{
   const w=short?D-.014:W-.005,d=short?.119:D/2-.001;
   box(0,0,d/2,w,.006,d,white,'mat',.002);
   box(0,0,d,w-.003,.004,.001,kraft,'mat')
 });
 const strip=(y,u=1)=>{
   const w=(W-.003)*u,x=(u-1)*(W-.003)/2;
   box(x,y,0,w,.002,.051,P,'satin');
   flat('cinta',x,y+.0014,0,w,.05,'tape',[0,0,u*W/.52,1])
 };
 for(let j=1;j<=12;j++)part('strip'+j,()=>strip(H+.007,j/12));
 part('white',()=>{
   box(0,H/2,0,W,H,D,white,'mat',.004);
   strip(H+.002);
   for(const d of sides){
     box((W/2+.0007)*d,H-.044,0,.0015,.088,.051,P,'satin');
     box(0,H-.005,d*(D/2+.0003),W-.009,.001,.001,edge,'mat')
   }
 });
 for(let j=0;j<QX.cupos;j++)if((o.muestraLista[j]?.size??(j+1)%3)===1)part('label'+j,()=>{
   flat('@g'+j,-W*.14,H+.002,D*.288,W*.39,W*.244,'label');
   sign('@g'+j,0,.135,D/2+.001,.188,0,.116,'label')
 });
 part('fill',()=>box(0,-.021,0,W-.034,.037,D-.034,'#e1e5e2','mat',.008))
});
QX.meson14=function(O,sim){
 const models=Object.entries(O.actors).filter(([k])=>k.startsWith('m14')).map(([,v])=>v);
 const put=(key,pos,yaw=0,pitch=0,roll=0,hand=false,size=1)=>{
   const v={visible:true,tx:pos[0],tz:pos[2],door:{y:pos[1]},sin:sin(yaw),cos:cos(yaw),pitch,roll,hand,size,radius:.66};
   O.actors['m14'+key].copies.push(v);return v
 };
 const glove=(d,pos,yaw,pitch,held=false)=>{
   const a=O.actors['primera'+d];
   O.pose(a,...pos,yaw);a.pitch=pitch;a.hand=held
 };
 function client(pack,taking,world,center,r){
   const start=pack.inside+(taking?1:0),items=pack.items.slice(start);
   items.forEach((id,n)=>{
     const side=items.length>1?(n-.5)*.188:0;
     put(id,world([center[0]+side,center[1]-.076,center[2]]),r+PI)
   })
 }
 function drawer(w,d,t){
   const rack=QX.sitios['drawer'+w],mat=QX.sitios['pack'+w],x=rack.x;
   put('mat',[mat.x,.95,mat.z]);
   const u=ease((t-d.at)/E.slide),shift=.345*(d.open?u:1-u);
   put('drawer',[x,.63,4.978+shift]);
   if(shift>.002){
     put('shelf',[x,.573,4.798+shift]);
     put('scoop',[x+.076,.597,4.779+shift],0,0,0,false,.9);
     put('roll',[x+.29,.603,4.8+shift],0,0,0,false,1.27)
   }
 }
 function cardboard(pos,p,t,yaw=0,hand=false){
   const [x,y,z]=pos;
   put('open',pos,yaw,0,0,hand);
   const u=p?.foldAt!=null?clamp((t-p.foldAt)/E.fold):0;
   for(const side of [-1,1]){
     const k=side===1?0:PI;
     const end=ease((u-(side>0?.07:0))/.46),top=ease((u-(side>0?.6:.43))/.4);
     const endAngle=yaw+side*PI/2,topAngle=yaw+k;
     put('short',[x+W/2*sin(endAngle),y+H-.004,z+W/2*cos(endAngle)],endAngle,lerp(.83,-PI,end),0,hand);
     put('long',[x+D/2*sin(topAngle),y+H+.003,z+D/2*cos(topAngle)],topAngle,lerp(side===1?1.03:.72,-PI,top),0,hand)
   }
 }
 // Una caída balística por pieza. El rebote se amortigua dentro del cartón.
 function goods(p,x,y,z,t){
   for(let j=0;j<p.inside;j++){
     const id=p.items[j],side=p.items.length===2?(j-.5)*.2:0;
     const age=j===p.inside-1?(t-p.dropAt)/1000:1;
     const u=clamp(age/.31),v=clamp((age-.31)/.13),soft=id==='chaleco';
     const dx=.055*(1-u),bounce=soft?0:.018*sin(v*PI);
     put(id,[x+side+dx,y+.017+.471*(1-u*u)+bounce,z+.016*(1-u)],.055*(1-j),-.13*(1-u),.082*(1-u))
   }
 }
 // Distribución reproducible. Cada porción viaja desde el pico del dosificador
 // a puntos distintos. Las capas inferiores se sustituyen por una base común.
 const scatter=Array.from({length:90},(_,i)=>{
   const slot=i*47%90,col=slot%10,row=Math.floor(slot/10);
   return {x:(col-4.5)*.039+(hash(i)-.5)*.009,z:(row-4)*.0295+(hash(540+i)-.5)*.008,
     rot:(hash(i+99)-.5)*2.4,tilt:hash(i+487)-.5,offset:hash(35+i)*.016,
     scale:.92+hash(220+i)*.29}
 });
 const spout=(x,y,z,t)=>[x+.071+.112*cos(t*.006),y+.464,z+.056*sin(t*.007)];
 function foam(p,x,y,z,t){
   if(!p.pours.length)return;
   const level=p.pours.reduce((n,at)=>n+ease((t-at-118)/E.interval),0)/E.portions;
   const surface=y+.02+.216*level;
   if(surface>y+.055)put('fill',[x,surface,z]);
   for(const [i,q] of scatter.entries()){
     const at=p.pours[Math.floor(i/9)];
     if(at==null)break;
     const age=t-at-i%9*22;
     if(age<0)continue;
     const from=spout(x,y,z,at+i%9*22),home=[x+q.x,surface+q.offset,z+q.z];
     const flight=Math.sqrt(2*(from[1]-home[1])/9.81)*1000;
     const u=clamp(age/flight),b=clamp((age-flight)/94);
     const pos=mix(from,home,u);
     pos[1]=lerp(from[1],home[1],u*u)+.019*sin(PI*b);
     put('nut'+i%4,pos,q.rot+5*(1-u),q.tilt+(1-u)*4,q.tilt*1.1,false,q.scale)
   }
 }
 let prev=0,last=0;
 function draw(s,cam,yaw,pitch){
   for(const a of models)a.copies.length=0;
   if(!s.drawers)return;
   if(s.clock!==prev){prev=s.clock;last=O.clock}
   const t=s.clock+Math.min(115,(O.clock-last)*1000*s.speed/60);
   const me=s.players[s.i],cy=cos(yaw),sy=sin(yaw);
   const relative=(x,y,z)=>[cam[0]+x*cy+(y*sin(pitch)+z*cos(pitch))*sy,
     cam[1]+y*cos(pitch)-z*sin(pitch),cam[2]-x*sy+(y*sin(pitch)+z*cos(pitch))*cy];
   for(let w=2;w<=4;w++)drawer(w,s.drawers[w],t);
   // Conservar la caja blanca, el precinto de la marca y la guía que le
   // corresponde en balanza, manos, conductos y repisas.
   for(const q of O.boxes)if(q?.wrapped){
     const a=O.actors['c'+q.j];
     if(a.visible){
       O.actors.m14white.copies.push(a);
       if(q.label)O.actors['m14label'+q.j].copies.push(a)
     }
   }
   for(const order of s.list){
     const p=order.pack;if(!p)continue;
     const person=s.shift.people.find(h=>h.no===order.no);
     const holder=s.players.find(v=>v.bundle?.code===order.code),held=holder?.bundle;
     const actor=person&&O.actors['publico'+person.style],pose=actor?.payload;
     if(actor?.visible&&pose)client(p,held?.what==='item',pose.world,pose.center,pose.r);
     if(pose)actor.payload=null;
     if(p.agreedAt==null)continue;
     const spot=QX.sitios['pack'+order.win],x=spot.x,y=.958,z=spot.z;
     if(p.placedAt!=null){
       const u=ease((t-p.placedAt)/385);
       cardboard([x,y+.17*(1-u),z+.13*(1-u)],p,t);
       if(p.foldAt==null||t-p.foldAt<E.fold){
         goods(p,x,y,z,t);foam(p,x,y,z,t)
       }
       if(p.foldAt!=null&&t-p.foldAt<E.fold&&me.role==='A'){
         const u=clamp((t-p.foldAt)/E.fold);
         for(const d of [-1,1]){
           const z0=z+d*(.18-.122*ease((u-.49)/.4));
           glove(d,[x+d*(.259-.157*ease(u/.55)),y+H+.087*sin(PI*u),z0],0,-.56)
         }
       }
     }
     // El rollo avanza sobre la junta. La cinta aparece solo detrás del rollo.
     if(p.tapeAt!=null){
       const u=ease((t-p.tapeAt-90)/(E.seal-250)),v=x+W*(u-.5);
       if(u>0)put('strip'+Math.ceil(12*u),[x,y,z]);
       if(t-p.tapeAt<E.seal-70){
         put('roll',[v,y+H+.084,z-.031],0,PI/2,-u*5.8);
         if(me.role==='A')glove(1,[v+.06,y+H+.111,z+.035],0,-.7)
       }
     }
     if(!held)continue;
     const local=holder===me,wrist=O.actors.colegamano1;
     if(!local&&!wrist.visible)continue;
     const r=local?yaw:atan2(wrist.sin,wrist.cos);
     const home=local?relative(.214,-.232,-.522):[wrist.tx,wrist.door.y+.015,wrist.tz];
     const right=(pos,d,h,z)=>[pos[0]+d*cos(r)+z*sin(r),pos[1]+h,pos[2]-d*sin(r)+z*cos(r)];
     const prev=p.pours.at(-1),pouring=held.what==='foam'&&prev!=null&&t-prev<425;
     if(held.what==='box'){
       const pos=local?relative(.095,-.409,-.781):right(home,-.228,-.094,0);
       cardboard(pos,null,t,r,local);
       if(local)for(const d of sides)glove(d,right(pos,d*.26,.116,.091),r,0,true)
     }else if(held.what==='item'){
       const id=p.items[p.inside],g=E.goods[id];
       let pos=right(home,0,-g.h*.44,0);
       if(g.big&&local)pos=relative(.1,-.255,-.552);
       put(id,pos,r,0,0,local);
       if(local)for(const d of g.big?sides:[1])glove(d,right(pos,d*(g.w*.48+.038),g.h*.39,.051),r,-.084,true)
     }else if(held.what==='tape'){
       put('roll',home,r,PI/2-.33,0,local,1.1);
       if(local)glove(1,right(home,.079,.045,.02),r,-.39,true)
     }else if(held.what==='foam'){
       const pos=pouring?spout(x,y,z,t):home;
       const handle=pouring?[pos[0]+.124,pos[1]+.119,pos[2]+.086]:pos;
       put('scoop',handle,pouring?1.09:r,pouring?-1.03:-.22,0,local&&!pouring);
       if(local)glove(1,pouring?[handle[0]+.098,handle[1]+.106,handle[2]+.078]:right(handle,.042,.052,.154),pouring?1.09:r,-.55,!pouring)
     }
   }
 }
 return {draw}
};
})();
