// Mallas móviles. No forman parte de los mapas de luz horneados.
(()=>{
'use strict';
const M=QX.mejoras;
for(let i=0;i<3;i++)QX.regiones['bas21'+i]=[1014,1652+i*44,116,39];
for(let i=0;i<4;i++)QX.regiones['due21'+i]=[457+(i%2)*109,1878+(i>>1)*39,105,35];
QX.marcadores21=(paint,s)=>{
 const f=s?.facility;if(!f)return;
 f.scales.forEach((k,i)=>{
   const v=s.boxes.find(b=>b.loc===k),ok=v&&v.scale?.at<=s.clock;
   const val=ok?QX.kg(v.g):v?'···':'0,000 kg';
   paint('bas21'+i,val,(t,b,w,h)=>{b(0,0,w,h,'#092527');t(val,w/2,29,27,ok?'#94ffd5':'#dbeeed',700,'center',w-6)})
 });
 f.locker?.forEach((d,i)=>{
   const name=d.name||'LIBRE';
   paint('due21'+i,name,(t,b,w,h)=>{b(0,0,w,h,'#103b46');t(name,w/2,25,21,'#fff',700,'center',w-7)})
 })
};
QX.partes.push(o=>{
 if(!QX.mision)return;
 const {actor,PI,P,A,G,K,AL,ST,WH,at,tilt,box,sign,beam,tube,pole}=o;
 const white='#edf1f1',edge='#afc1c6',dark='#152731',ink='#103b46',rubber='#1f292e',shine='#93ffe4';
 const make=(name,fn,r=.97)=>{const a=actor('eq21'+name,fn);a.radius=r;return a};
 for(let j=QX.cupos;j<QX.cupos+5;j++){
   actor('c'+j,()=>{
     box(0,.135,0,.45,.27,.32,P,'satin',.006);
     for(const d of [-1,1])at(0,0,0,d>0?0:PI,()=>{
       box(0,.269,.096,.447,.004,.126,'#185361','satin');
       box(.226,.234,0,.003,.073,.067,A,'satin');
       box(0,.036,.161,.448,.009,.002,A,'satin');
       sign('logo_inverso',0,.151,.1612,.306,0,.059,'graphic');
       sign('simbolo',.226,.119,0,.088,PI/2,.088,'graphic')
     });
     box(0,.272,0,.451,.003,.067,A,'satin');
     tilt(0,.274,0,-PI/2,()=>{for(const x of [-.11,.11])sign('logo_tinta',x,0,0,.18,0,.035,'graphic')});
   });
   actor('e'+j,()=>{});
   actor('s'+j,()=>box(0,0,0,.441,.0005,.316,'#736457','mat'))
 }
 for(let i=0;i<3;i++)make('scale'+i,()=>{
   box(0,.052,0,.66,.104,.505,P,'metal',.017);
   box(0,.123,0,.627,.041,.474,AL,'satin',.012);
   box(.23,.059,.254,.12,.009,.003,A,'light');
   sign('logo_inverso',-.16,.053,.254,.205,0,.04,'graphic');
   pole(.223,.077,-.205,.424,.018,ST);
   box(.223,.476,-.205,.342,.155,.066,K,'metal',.015);
   sign('@bas21'+i,.223,.476,-.17,.316,0,.114,'screen');
   for(const x of [-.242,.242])for(const z of [-.18,.18])box(x,.012,z,.065,.024,.067,rubber,'mat')
 });
 make('locker',()=>{
   for(const side of [-1,1]){
     for(const end of [-1,1]){
       box(.468*side,.075,.16*end,.047,.15,.05,edge,'metal',.007);
       box(.468*side,.009,.16*end,.053,.018,.055,G,'mat')
     }
     box(.51*side,.987,0,.026,1.753,.43,white,'metal',.005)
   }
   box(0,.981,-.205,1.011,1.714,.023,edge,'metal');
   box(0,.987,0,.026,1.735,.425,white,'metal');
   box(0,1.86,0,1.055,.033,.446,white,'metal',.007);
   box(0,.12,0,1.045,.036,.44,white,'metal',.005);
   for(let n=0;n<4;n++){
     const x=(n%2?.257:-.257),y=.13+(1-(n>>1))*.864;
     for(let l=0;l<3;l++){
       const h=y+l*.274;
       box(x,h-.007,0,.486,.017,.409,white,'metal',.003);
       box(x,h-.016,.201,.489,.029,.013,edge,'metal',.002)
     }
     for(const k of [-1,1])box(x+.238*k,y+.419,.201,.016,.827,.019,ST,'metal')
   }
 },2.16);
 for(let i=0;i<4;i++)make('door'+i,()=>{
   box(.245,0,0,.489,.846,.027,white,'metal',.006);
   box(.245,0,-.02,.444,.787,.015,'#cedadb','metal',.004);
   for(let k=0;k<4;k++){
     box(.244,-.278+k*.039,.014,.242,.015,.005,ST,'mat');
     tilt(.244,-.268+k*.039,.02,-.25,()=>box(0,0,0,.252,.019,.016,white,'metal',.004))
   }
   box(.391,0,.021,.055,.17,.019,AL,'metal',.005);
   box(.391,.006,.048,.023,.149,.043,WH,'metal',.005);
   tube([.391,-.115,.013],[.391,-.115,.026],.024,G,'metal',12);
   box(.391,-.115,.027,.005,.021,.002,A);
   for(const y of [-.31,.31])box(.006,y,.018,.024,.092,.021,ST,'metal',.004);
   box(.2,.272,.017,.268,.096,.012,AL,'metal');
   sign('@due21'+i,.2,.272,.024,.254,0,.086,'label');
   sign('simbolo',.39,.272,.015,.066,0,.066,'graphic')
 });
 make('dock',()=>{
   box(0,.009,0,.985,.017,.867,G,'metal',.008);
   for(const s of [-1,1]){
     box(s*.468,.019,0,.022,.004,.78,A,'satin');
     box(s*.34,.021,-.245,.154,.013,.047,AL,'metal')
   }
   box(0,.287,-.422,.888,.555,.116,P,'metal',.024);
   box(0,.559,-.423,.873,.023,.116,A,'satin');
   sign('logo_inverso',0,.435,-.362,.494,0,.096,'graphic');
   box(0,.26,-.34,.247,.067,.045,AL,'metal',.009);
   box(0,.57,-.42,.384,.013,.041,shine,'light')
 });
 make('base',()=>{
   box(0,.114,0,.594,.089,.594,P,'metal',.03);
   box(0,.077,0,.54,.051,.507,dark,'mat',.019);
   for(const d of [-1,1]){
     box(0,.123,.297*d,.43,.026,.019,G,'metal',.006);
     for(const x of [-.228,.228])box(x,.125,.298*d,.064,.023,.018,d===1?WH:'#ff4740','light',.004)
   }
 });
 make('wheel',()=>{
   tube([-.047,0,0],[.047,0,0],.105,rubber,'mat',18);
   tube([-.05,0,0],[.05,0,0],.075,'#40545b','metal',16);
   tube([-.054,0,0],[.054,0,0],.038,P,'metal',12);
   for(let j=0;j<6;j++){
     const y=.054*Math.cos(j*PI/3),z=.054*Math.sin(j*PI/3);
     tube([-.052,y,z],[.052,y,z],.006,AL,'metal',5)
   }
 });
 // Los tramos se deslizan uno dentro de otro. La base y los ejes conservan la cota del piso.
 for(let j=0;j<10;j++)make('mast'+j,()=>{
   for(const x of [-.242,.242])for(const z of [-.207,.207]){
     const r=.047-j*.003;
     pole(x,0,z,.132,r,j%2?AL:ST,'metal',8);
     pole(x,.118,z,.014,r+.003,K,'metal',8)
   }
 });
 make('cab',()=>{
   box(0,-.025,0,.754,.052,.649,P,'metal',.017);
   box(0,.009,0,.647,.018,.624,ST,'satin');
   box(0,.253,-.302,.722,.488,.061,dark,'metal',.018);
   for(const d of [-1,1]){
     box(d*.352,.215,0,.069,.44,.64,white,'metal',.023);
     box(d*.352,.028,0,.07,.046,.641,P,'satin',.011);
     box(d*.344,.21,.317,.027,.35,.009,edge,'metal',.004);
     at(d*.387,.235,0,d*PI/2,()=>{
       sign('logo',0,.015,.002,.438,0,.085,'graphic');
       for(let j=0;j<3;j++)box(.14,-.074-.024*j,0,.153,.008,.005,ST,'metal')
     });
     box(d*.24,.397,-.332,.137,.026,.012,'#f54835','light');
     box(d*.343,.352,.324,.025,.042,.008,shine,'light')
   }
   box(0,.478,0,.771,.135,.652,dark,'metal',.035);
   box(0,.541,0,.774,.018,.655,A,'satin',.006);
   box(0,.576,0,.784,.059,.664,white,'metal',.026);
   box(0,.608,0,.612,.018,.493,WH,'satin',.009);
   for(const x of [-.178,.178]){
     box(x,.479,.327,.086,.057,.016,'#03171b','metal',.007);
     box(x,.479,.336,.057,.034,.009,shine,'light',.004)
   }
   tube([0,.474,.323],[0,.474,.347],.038,G,'metal',16);
   tube([0,.474,.343],[0,.474,.35],.025,'#588493','satin',14);
   sign('logo_inverso',0,.459,-.335,.383,PI,.074,'graphic');
   pole(-.308,.598,-.226,.038,.035,K,'metal',10);
   pole(-.308,.622,-.226,.195,.01,dark,'metal',10)
 },1.1);
 make('shutter',()=>{box(0,0,0,.638,.068,.019,white,'metal',.005);box(0,-.027,.008,.574,.006,.009,edge,'metal')});
 for(const [name,color] of [['ok','#19ff81'],['alert','#ff291d'],['low','#ffbd00'],['dim','#6d5218']])
   make(name,()=>{pole(-.308,.805,-.226,.085,.043,color,name==='dim'?'mat':'light',12)},1.1).emergencyLight=true;
 for(const [sku,w,h,d] of [['scale',.66,.15,.51],['locker',1.04,1.87,.45],['bot',.96,.57,.85]]){
   for(const valid of [0,1])make(sku+valid+'plan',()=>{
     const c=valid?'#25aaff':'#ff3543',t=.014;
     for(const x of [-w/2,w/2])for(const z of [-d/2,d/2])box(x,h/2,z,t,h,t,c,'light');
     for(const y of [.016,h]){
       for(const x of [-w/2,w/2])box(x,y,0,t,t,d,c,'light');
       for(const z of [-d/2,d/2])box(0,y,z,w,t,t,c,'light')
     }
     for(let j=-2;j<=2;j++)box(w*j/6,.019,0,.004,.004,d,c,'light');
     if(sku==='locker'){
       box(0,h/2,d/2,t,h,t,c,'light');box(0,h/2,d/2,w,t,t,c,'light')
     }
     if(sku==='scale'){
       box(.21,.31,-.2,t,.36,t,c,'light');box(.21,.49,-.2,.34,.04,t,c,'light')
     }
   },2.45)
 }
});

QX.equipo21=function(O,sim){
 const actors=O.actors,pose=O.pose,keys=Object.keys(actors).filter(k=>k.startsWith('eq21'));
 const put=(k,...args)=>pose(actors['eq21'+k],...args);
 const wheels=actors.eq21wheel.copies=[],slats=actors.eq21shutter.copies=[];
 const copy=(list,...args)=>{const obj={door:{}};pose(obj,...args);list.push(obj);return obj};
 let platforms=[],signature='',smooth=null,shutter=0;
 const ease=t=>t*t*(3-2*t);
 function sync(s){
   const f=s.facility,key=f?.scales.join(',')||'';
   if(key!==signature){
     signature=key;for(const body of platforms)O.world.removeBody(body);
     platforms=(f?.scales||[]).map(k=>{const p=QX.sitios[k];return O.solid(p.x,p.y,p.z,.625,.474,.135)})
   }
 }
 function draw(s,dt){
   const now=O.visualMs??s.clock;
   for(const k of keys)actors[k].visible=false;
   wheels.length=slats.length=0;
   const f=s.facility;if(!f)return;
   const {cabinet:m,dock:d}=M;
   f.scales.forEach((k,j)=>{const a=QX.sitios[k];put('scale'+j,a.x,.95,a.z)});
   if(f.locker){
     put('locker',m.x,0,m.z,m.rot);
     f.locker.forEach((v,i)=>{
       const door=M.door(i),t=ease(Math.max(0,Math.min(1,(now-v.at)/355)));
       put('door'+i,door.x-.01,door.y+.032,door.z-.245,m.rot-(v.open?t:1-t)*1.59)
     })
   }
   const me=s.players[s.i],plan=me.plan&&s.boxes.find(v=>v.id===me.plan);
   if(plan){
     const t=M.plan(s,sim.player,plan.sku),g=t.ghost;
     put(plan.sku+Number(t.valid)+'plan',g.x,plan.sku==='scale'?.955:.007,g.z,g.rot||0);
     if(O.hand)actors['c'+O.hand.j].visible=false
   }
   const b=f.bot;if(!b){smooth=null;return}
   put('dock',d.x,.002,d.z,d.rot);
   if(!smooth||M.dist(smooth,b)>1.4)smooth={...b};
   const u=Math.min(1,1-Math.exp(-dt*21));
   for(const key of ['x','z','height','drive'])smooth[key]+=(b[key]-smooth[key])*u;
   smooth.yaw+=Math.atan2(Math.sin(b.yaw-smooth.yaw),Math.cos(b.yaw-smooth.yaw))*u;
   const {x,z,yaw,drive,height:y}=smooth,c=Math.cos(yaw),h=Math.sin(yaw);
   const floor=.002+.017*Math.min(1,Math.max(0,(.61-M.dist(smooth,d))/.23));
   put('base',x,floor,z,yaw);
   for(const dx of [-.338,.338])for(const dz of [-.231,0,.231]){
     copy(wheels,x+c*dx+h*dz,floor+.106,z-h*dx+c*dz,yaw).pitch=drive/.105
   }
   for(let j=0;j<10;j++)put('mast'+j,x,.098+floor+j*Math.max(0,(y-.218-floor)/9),z,yaw);
   put('cab',x,y,z,yaw);
   const pulse=((s.clock-s.power?.cut)/s.speed)%1500;
   put(b.emergency?(pulse<132||pulse>=265&&pulse<397?'alert':'dim'):b.blocked?'alert':b.low?Math.floor(s.clock/135)%2?'low':'dim':'ok',x,y,z,yaw);
   const j=b.job,opening=j&&['lift','load','unload'].includes(b.phase);
   shutter=Math.min(1,Math.max(0,shutter+(opening?1:-1)*dt*5.8));
   if(shutter<1)for(let n=0;n<6;n++){
     const height=.049+n*.064+.424*shutter;
     if(height<.42)copy(slats,x+h*.306,y+height,z+c*.306,yaw)
   }
   if(!j)return;
   const q=O.boxes.find(v=>v?.code===j.code);
   if(!q)return;
   const a=actors['c'+q.j];
   if(j.carry)a.visible=false;
   if(!['load','unload'].includes(b.phase))return;
   // El último paso de Q-01 es de 50 ms. Dibujar también el tramo intermedio.
   const slide=Math.max(0,Math.min(1,b.slide+(now-b.last)/QX.robot21.slideMs));
   const m1=QX.sitios[j.carry?j.to:j.from],chan=m1.id.startsWith('a'),t=ease(j.carry?1-slide:slide);
   actors['s'+q.j].visible=false;
   const rot=chan?0:Math.sin(yaw)>0?Math.PI/2:-Math.PI/2;
   pose(a,m1.x*(1-t)+x*t,m1.y*(1-t)+(y+.022)*t,(m1.z-(chan?.099:0))*(1-t)+z*t,rot*(1-t)+yaw*t)
 }
 return {sync,draw}
};
})();
