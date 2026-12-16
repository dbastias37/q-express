// Piezas de embalaje en metros. Cada modelo se construye una sola vez y sus
// instancias siguen al remitente, al operario y a la caja del mismo turno.
(()=>{
'use strict';
const E=QX.embalaje,{sin,cos,PI,atan2}=Math;
const sides=[-1,1];
const radius=.076,tapeWidth=.05,circumference=2*PI*radius;
const run=W=>W-.003;
QX.giroCinta15=(width,u)=>-PI/2-run(width)*u/radius;
const [W,D,H]=QX.tamanos[1],white='#fafbf9',edge='#d5dedd',kraft='#cab494';
const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>{const v=clamp(n);return v*v*(3-2*v)};
const lerp=(a,b,t)=>a+(b-a)*t,mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const frac=n=>n-Math.floor(n),hash=i=>frac(sin(i*13.873+41)*7537.62);
QX.regiones.material14=[580,1295,424,32];
QX.partes.push(o=>{
 if(!QX.mision)return;
 const {box,pole,tube,beam,sign,face,at,tilt,P,A,G,K,AL,I,ST,WH}=o;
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
 // Artículos pequeños para compartir caja. El eje vertical de cada modelo
 // empieza en su base, también en el instante del contacto con el cartón.
 const ink='#202c40',milk='#fff2d5',coral='#ef6948',mint='#51cbb6',chrome='#b8ced9';
 function disc(y,center){
   const shine=['#b1d4e1','#d4d1fa','#f7b7ca','#ffeaac','#9ee8d2','#87bed8','#c1bedd','#e1e7fa'];
   const point=(a,r)=>[r*sin(a),y,r*cos(a)];
   for(let j=0;j<32;j++){
     const a=j*PI/16,b=(j+1)*PI/16;
     face([point(a,.014),point(a,.061),point(b,.061),point(b,.014)],shine[(j>>1)%8],'metal')
   }
   pole(0,y-.0005,0,.001,.021,center,'satin',24);
   pole(0,y,0,.003,.009,ink,'metal',16)
 }
 part('discos',()=>{
   pole(0,0,0,.012,.071,ink,'satin',32);
   for(let i=0;i<8;i++)pole(0,.012+i*.004,0,.004,.061,i%2?chrome:'#7083a1','metal',32);
   disc(.0443,'#ab73ac');
   pole(0,.047,0,.016,.006,ink,'satin')
 });
 part('estuche',()=>{
   for(const [i,col] of [mint,coral,ink].entries())at(0,.012*i,0,(i-2)*.055,()=>{
     box(0,.006,0,.145,.011,.128,chrome,'satin',.003);
     box(0,.006,.064,.135,.006,.001,col);box(-.065,.006,0,.011,.012,.124,ink);
     box(.006,.011,0,.128,.002,.124,col)
   });
   disc(.037,mint);box(-.062,.037,0,.006,.003,.115,chrome);
   for(let i=0;i<4;i++)box(.047-i*.006,.038,.046,.003,.002,.016,coral)
 });
 part('figura',()=>{
   // Zorro de cerámica sobre peana de nogal.
   const orange='#d96c35',white='#fff2cf';
   pole(0,0,0,.016,.073,'#674337','wood',24);
   pole(0,.013,0,.005,.073,'#e5ac52','satin',24);
   pole(0,.018,0,.074,.043,orange,'satin',12,.029);
   pole(0,.024,.022,.055,.025,white,'satin',12,.014);
   box(0,.119,0,.12,.087,.092,orange,'satin',.028);
   for(const d of sides){
     pole(d*.039,.143,0,.055,.024,orange,'satin',5,.002);
     pole(d*.039,.157,.01,.031,.014,'#ffc393','mat',5,.001);
     box(d*.023,.035,.032,.019,.035,.024,orange,'satin',.008);
     box(d*.023,.024,.04,.022,.013,.021,ink,'satin',.005);
     box(d*.023,.103,.038,.056,.032,.038,white,'satin',.014);
     box(d*.027,.126,.046,.011,.015,.009,ink,'satin',.004);
     box(d*.025,.13,.051,.004,.004,.001,I)
   }
   box(0,.112,.059,.018,.012,.012,ink,'satin',.004);
   tube([.027,.031,-.025],[.065,.074,-.027],.014,orange,'satin',9,.021);
   tube([.065,.074,-.027],[.07,.103,-.034],.021,white,'satin',9,.002)
 });
 part('camara',()=>{
   box(0,.049,0,.15,.095,.062,'#345768','mat',.013);
   box(0,.087,0,.153,.028,.064,chrome,'metal',.007);
   box(-.049,.042,.029,.045,.069,.029,ink,'mat',.008);
   box(.014,.101,0,.047,.029,.038,ink,'metal',.006);
   box(.014,.103,.021,.031,.015,.003,'#f9eaad','light');
   pole(-.049,.1,0,.012,.012,coral,'metal');
   for(const [z,r,col] of [[.034,.037,chrome],[.041,.034,ink],[.054,.033,AL],[.059,.03,ink],[.064,.024,'#10465c'],[.065,.014,'#423976']]){
     tube([.014,.045,.03],[.014,.045,z],r,col,'satin',26)
   }
   box(.004,.056,.066,.008,.005,.001,'#b3fdff','light')
 });
 part('reloj',()=>{
   for(const d of sides){
     beam([d*.047,.005,0],[d*.025,.042,0],.014,.019,ink,'metal');
     pole(d*.038,.116,0,.032,.005,AL);
     pole(d*.038,.14,0,.018,.03,coral,'satin',16,.017);
     pole(d*.038,.136,0,.006,.031,ink)
   }
   for(const [z,r,col] of [[.023,.065,coral],[.025,.059,ink],[.026,.056,milk]]){
     tube([0,.077,-.026],[0,.077,z],r,col,'satin',32)
   }
   for(let i=0;i<12;i++)box(.049*sin(i*PI/6),.077+.049*cos(i*PI/6),.028,.004,.005,.003,ink);
   for(const [x,y] of [[-.025,.096],[.018,.114]])beam([0,.077,.03],[x,y,.03],.005,.004,ink);
   tube([0,.077,.031],[0,.077,.034],.006,coral)
 });
 // Las piezas de una sola mano quedan bajo el borde de la caja.
 part('zapatilla',()=>{
   const blue='#356cb0',leather='#f1e9d4';
   box(0,.014,0,.304,.028,.113,ink,'mat',.013);
   box(0,.027,0,.308,.026,.117,milk,'mat',.012);
   box(-.078,.066,0,.145,.093,.109,blue,'mat',.029);
   box(.046,.052,0,.203,.05,.108,leather,'mat',.022);
   box(.114,.05,0,.073,.037,.111,coral,'mat',.017);
   box(-.076,.111,0,.108,.023,.092,leather,'mat',.011);
   box(-.077,.122,0,.076,.006,.067,ink,'mat',.003);
   box(-.14,.104,0,.013,.053,.032,coral,'mat',.005);
   for(const d of sides){
     beam([-.036,.099,d*.039],[.074,.056,d*.039],.024,.032,blue);
     beam([-.107,.076,d*.056],[-.048,.048,d*.056],.01,.004,coral);
     beam([-.048,.048,d*.056],[.033,.064,d*.056],.01,.004,coral);
     for(let i=0;i<5;i++){
       const x=-.026+i*.019,h=.117-i*.007;
       beam([x,h,-d*.038],[x+.019,h-.008,d*.038],.005,.005,milk)
     }
   }
   for(let i=0;i<13;i++)box(-.128+.021*i,.004,0,.013,.008,.113,ink,'mat',.003)
 });
 part('audifonos',()=>{
   const arc=(a,r)=>[sin(a)*r,.061,-cos(a)*r];
   for(let i=-12;i<12;i++){
     const a=i*PI/20,b=(i+1)*PI/20;
     beam(arc(a,.111),arc(b,.111),.013,.038,ink,'satin');
     if(Math.abs(i)<8)beam(arc(a,.101),arc(b,.101),.016,.041,mint,'mat');
   }
   for(let d of sides){
     const knob=(x,k,r,col)=>tube([d*x,.06,.059],[d*k,.06,.059],r,col,'satin',24);
     knob(.059,.09,.056,ink);knob(.09,.103,.052,chrome);
     knob(.103,.127,.049,mint);knob(.126,.129,.029,ink);
     knob(.128,.13,.018,chrome);
     beam([d*.105,.065,.012],[d*.116,.06,.059],.011,.012,ink)
   }
 });
 part('libros',()=>{
   [coral,ink,mint].forEach((color,j)=>at(0,j*.038,0,(j-1)*.046,()=>{
     box(0,.019,0,.271,.033,.185,milk,'mat',.005);
     for(let h of [.003,.035])box(0,h,0,.278,.005,.196,color,'mat',.002);
     box(0,.019,.093,.277,.037,.017,color,'mat',.006);
     for(let x of [-.114,.114])box(x,.018,.102,.005,.031,.001,'#ffcd6c');
     box(0,.019,.102,.097,.007,.001,milk)
   }));
   pole(.066,.114,0,.002,.053,'#f5ac4d','mat',30);
   for(let j=0;j<4;j++)box(-.061,.115,-.036+j*.016,.097-j*.013,.002,.008,ink)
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
 // Los mangos tienen el mismo radio de 19,5 mm que el agarre de fuerza.
 part('scoop',()=>{
   const mint='#59b9ae',deep='#13505a';
   box(0,.01,0,.148,.014,.182,mint,'satin',.005);
   for(const d of sides)box(d*.071,.045,0,.009,.079,.184,mint,'satin',.004);
   box(0,.045,.088,.144,.08,.011,mint,'satin',.004);
   box(0,.017,-.09,.141,.005,.008,'#85d7c6','satin',.002);
   const grip=(z,b,r,c)=>tube([0,.046,z],[0,.046,b],r,c,'satin',24);
   grip(.084,.102,.023,deep);grip(.102,.108,.022,A);
   grip(.108,.212,.0195,P);grip(.212,.218,.022,A);grip(.218,.223,.022,deep)
 });
 // Los cacahuetes están dibujados en el mismo eje que la pala.
 for(let j=0;j<3;j++)part('carga'+j,()=>{
   const y=.023+.021*j;
   box(0,y,0,.132,.019,.164,edge,'mat',.006);
   for(let i=0;i<15;i++)at((i%3-1)*.044,y+.014+.007*hash(i+j),(Math.floor(i/3)-2)*.032,hash(i+35+j)*1.4,()=>peanut(whites[(i+j)%4]))
 });
 // Bastidor fijo, rodillo de presión y empuñadura del dispensador.
 // Sólo gira el carrete, que apoya su cara inferior sobre la junta.
 part('aplicador',()=>{
   const eje=(x,y,r,z1,z2,c)=>tube([x,y,z1],[x,y,z2],r,c,'satin',28);
   eje(0,0,.0379,-.034,.029,'#183c47');
   eje(0,0,.028,.029,.031,P);eje(0,0,.016,.031,.033,A);eje(0,0,.008,.033,.035,AL);
   for(const d of sides){
    beam([0,0,-.035],[.066*d,.092,-.035],.021,.013,P,'satin');
    box(.066*d,.106,-.019,.013,.061,.055,P,'satin',.004);
    eje(.066*d,.126,.012,-.041,.011,P);eje(.066*d,.126,.005,.011,.013,A);
    beam([-.007,-.003,d*.031],[-.086,-.062,d*.031],.012,.009,P,'satin');
    eje(-.086,-.062,.006,-.037,.037,AL)
   }
   tube([-.063,.126,0],[.063,.126,0],.0195,'#154753','satin',24);
   for(const d of sides)tube([d*.053,.126,0],[d*.059,.126,0],.0205,A,'satin',24);
   eje(-.086,-.062,.014,-.027,.027,'#274650')
 });
 // El eje del carrete es Z. La cara que toca el cartón avanza en X.
 // Un giro completo consume exactamente el largo de una vuelta de impresión.
 part('roll',()=>{
   const n=64,d=tapeWidth/2,core=.039;
   const point=(a,r,z)=>[r*cos(a),r*sin(a),z];
   for(let i=0;i<n;i++){
     const a=i*2*PI/n,b=(i+1)*2*PI/n;
     const band=(r,R,z)=>[point(a,r,z),point(a,R,z),point(b,R,z),point(b,r,z)];
     const outer=(r)=>[point(a,r,-d),point(b,r,-d),point(b,r,d),point(a,r,d)];
     face(outer(radius),white,'tape','cinta',[(n-i)/n,1,-1/n,-1]);
     face(outer(core).reverse(),kraft,'mat');
     for(const side of sides){
       const ring=(r,R,z,color)=>{
         const pts=band(r,R,z*side);
         face(side>0?pts:pts.reverse(),color,'satin')
       };
       ring(core,core+.004,d,'#e2bb8b');
       ring(core+.004,radius,d,'#2b5962');
       for(let k=1;k<4;k++)ring(core+.003+k*.008,core+.0037+k*.008,d+.00018,'#417079')
     }
   }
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
     box(-.224,y,0,.381,.023,.27,WH,'kraft',.003);
     box(-.224,y,.135,.369,.006,.002,kraft,'mat')
   }
   box(-.224,.127,0,.003,.002,.264,kraft);flat('logo_tinta',-.224,.128,.045,.176,.034)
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
 function brand(){
   for(const d of sides)at(0,H/2,d*(D/2+.001),d>0?0:PI,()=>{
     sign('logo_tinta',-W*.184,0,0,W*.50,0,W*.097)
   })
 }
 part('open',()=>{
   brand();
   box(0,.007,0,W,.014,D,WH,'kraft',.003);
   box(0,.015,0,W-.014,.002,D-.014,'#c89d69');
   for(const d of sides){
     box((W/2-.005)*d,H/2,0,.01,H,D,WH,'kraft',.002);
     box(0,H/2,(D/2-.005)*d,W-.018,H,.01,WH,'kraft',.002);
     box((W/2-.011)*d,H*.5,0,.001,H-.007,D-.022,'#c49767');
     box(0,H/2,(D/2-.011)*d,W-.022,H-.007,.001,'#ceaa79')
   }
 });
 // La bisagra siempre es el origen de cada solapa. Los lados cortos
 // se pliegan primero para dejar libre el plano de la cinta.
 for(const short of [false,true])part(short?'short':'long',()=>{
   const w=short?D-.014:W-.005,d=short?.119:D/2-.001;
   box(0,0,d/2,w,.006,d,WH,'kraft',.002);
   box(0,0,d,w-.003,.004,.001,kraft,'mat')
 });
 const strip=(y,u=1)=>{
   const w=run(W)*u,x=(u-1)*run(W)/2;
   box(x,y,0,w,.002,.051,P,'satin');
   flat('cinta',x,y+.0014,0,w,.05,'tape',[0,0,w/circumference,1])
 };
 for(let j=1;j<=32;j++)part('strip'+j,()=>strip(H+.007,j/32));
 part('carton',()=>{
   box(0,H/2,0,W,H,D,WH,'kraft',.004);
   brand();strip(H+.002);
   for(const d of sides){
     box((W/2+.0007)*d,H-.044,0,.0015,.088,.051,P,'satin');
     box(0,H-.005,d*(D/2+.0003),W-.009,.001,.001,edge,'mat')
   }
 });
 for(let j=0;j<QX.cupos;j++)if((o.muestraLista[j]?.size??(j+1)%3)===1)part('label'+j,()=>{
   flat('@g'+j,-W*.14,H+.002,D*.288,W*.39,W*.244,'label');
   for(const d of sides)at(0,H/2,d*(D/2+.001),d>0?0:PI,()=>sign('@g'+j,W*.263,.003,0,W*.358,0,W*.231,'label'))
 });
 part('fill',()=>box(0,-.021,0,W-.034,.037,D-.034,'#e1e5e2','mat',.008))
});
QX.meson14=function(O,sim){
 const models=Object.entries(O.actors).filter(([k])=>k.startsWith('m14')).map(([,v])=>v);
 const put=(key,pos,yaw=0,pitch=0,roll=0,hand=false,size=1)=>{
   const v={visible:true,tx:pos[0],tz:pos[2],door:{y:pos[1]},sin:sin(yaw),cos:cos(yaw),pitch,roll,hand,size,radius:.66};
   O.actors['m14'+key].copies.push(v);return v
 };
 // A diferencia de los artículos sueltos, cada útil entrega su marco
 // de contacto al guante. El mismo marco sirve para la portada y el dúo.
 const rot=(p,yaw,pitch,roll)=>{
   const a=p[0]*cos(roll)-p[1]*sin(roll),b=p[1]*cos(roll)+p[0]*sin(roll);
   const z=b*sin(pitch)+p[2]*cos(pitch);
   return [a*cos(yaw)+z*sin(yaw),b*cos(pitch)-p[2]*sin(pitch),z*cos(yaw)-a*sin(yaw)]
 };
 const sum=(a,b)=>a.map((x,j)=>x+b[j]);
 const frame=(pos,yaw=0,pitch=0,roll=0)=>({pos,yaw,pitch,roll});
 const heldAt=(a,q)=>sum(a.pos,rot(q,a.yaw,a.pitch,a.roll));
 const tilted=(key,a,hand=false)=>put(key,a.pos,a.yaw,a.pitch,a.roll,hand);
 const contact=(tipo,a,offset=[0,0,0],normal=null)=>({...a,pos:heldAt(a,offset),tipo,normal});
 const glove=(d,pos,yaw,pitch,held=false,agarre=null)=>{
   const a=O.actors['primera'+d];
   O.pose(a,...pos,yaw);a.pitch=pitch;a.hand=held;a.roll=agarre?.roll||0;a.agarre21=agarre
 };
 const attach=(d,a,held=false,other=null)=>{
   if(other){(other.embalaje21??={})[d]=a;return}
   glove(d,a.pos,a.yaw,a.pitch,held,a)
 };
 function scoop(a,full,held){
   tilted('scoop',a,held);
   for(let j=0;j<3*full-.001;j++)tilted('carga'+j,a,held);
   return contact('pala',a,[0,.046,.16])
 }
 function tape(a,angle,held){
   tilted('aplicador',a,held);tilted('roll',{...a,roll:a.roll+angle},held);
   return contact('cinta',a,[0,.126,0])
 }
 // El actor heredado conserva su trayectoria, escala física y prioridad en mano.
 function modelo(actor,p,i){
   if(p.especial22)actor.especial22=p.especial22;
   actor.art22=p.articulos22?.[i];
   actor.dim22=QX.embalaje.goods[p.items[i]]
 }
 function client(pack,taking,world,center,r){
   const start=pack.inside+(taking?1:0),items=pack.items.slice(start);
   items.forEach((id,n)=>{
     const side=items.length>1?(n-.5)*.188:0;
     modelo(put(id,world([center[0]+side,center[1]-.076,center[2]]),r+PI),pack,start+n)
   })
 }
 function drawer(w,d,t){
   const rack=QX.sitios['drawer'+w],mat=QX.sitios['pack'+w],x=rack.x;
   put('mat',[mat.x,.95,mat.z]);
   const u=ease((t-d.at)/E.slide),shift=.345*(d.open?u:1-u);
   put('drawer',[x,.63,4.978+shift]);
   if(shift>.002){
     put('shelf',[x,.573,4.798+shift]);
     scoop(frame([x+.076,.597,4.741+shift]),1,false);
     put('roll',[x+.29,.635,4.8+shift],0,PI/2,0,false,1.15)
   }
 }
 function cardboard(pos,p,t,yaw=0,hand=false,operator=null){
   const [x,y,z]=pos;
   put('open',pos,yaw,0,0,hand);
   const u=p?.foldAt!=null?clamp((t-p.foldAt)/E.fold):0;
   const short={},long={};
   for(const d of sides){
     const end=ease((u-(d>0?.089:.072))/.303),top=ease((u-(d>0?.584:.533))/(d>0?.296:.351));
     const ea=yaw+d*PI/2,ta=yaw+(d===1?0:PI);
     short[d]=frame([x+W/2*sin(ea),y+H-.004,z+W/2*cos(ea)],ea,lerp(-1.42,-PI,end));
     long[d]=frame([x+D/2*sin(ta),y+H+.003,z+D/2*cos(ta)],ta,lerp(-1.23,-PI,top));
     tilted('short',short[d],hand);tilted('long',long[d],hand)
   }
   if(!operator||p.foldAt==null||t<p.foldAt||u>=1)return;
   // Seguimiento por bisagra. Ambos apoyos se levantan entre los dos
   // pliegues. La mano izquierda llega a la hoja del fondo un poco antes.
   for(const d of sides){
     const a=short[d],b=long[d],turn=ease((u-(d>0?.399:.383))/(d>0?.182:.145));
     const reach=1-ease(u/.071),off=ease((u-.93)/.07),lift=4*turn*(1-turn);
     const end=heldAt(a,[d*.022,-.003,.081]);
     const top=heldAt(b,[.098,-.003,.102]);
     const pos=mix(end,top,turn);
     pos[0]+=d*(.14*reach+.112*off);
     pos[1]+=.189*lift+.07*reach+.052*off;
     pos[2]+=.20*reach+.23*off+d*.179*lift*turn;
     // Girar también las muñecas hacia afuera antes de bajar la palma.
     // Así los puños rodean la solapa frontal mientras sigue levantada.
     const angle=PI+b.pitch,edge=-d*(PI+a.pitch);
     const along=d*(.14+1.10*ease((-a.pitch-1.42)/(PI-1.42)));
     const roll=atan2(sin(edge)*cos(along),cos(edge))*(1-turn);
     const dir=atan2(cos(edge)*sin(along),cos(along))*(1-turn);
     const pitch=lerp(Math.asin(-sin(edge)*sin(along)),d*Math.min(d===1?.49:1.30,angle+(d<0?.31:0)),turn);
     const extra=(d*angle-pitch)*turn;
     const aHand=frame(pos,dir,pitch,roll);
     attach(d,contact('carton',aHand,[0,0,0],[0,cos(extra),sin(extra)]),false,operator===true?null:operator)
   }
 }
 // Una caída balística por pieza. El rebote se amortigua dentro del cartón.
 function goods(p,x,y,z,t){
   for(let j=0;j<p.inside;j++){
     const id=p.items[j],side=p.items.length===2?(j-.5)*.2:0;
     const age=j===p.inside-1?(t-p.dropAt)/1000:1;
     const u=clamp(age/.31),v=clamp((age-.31)/.13),soft=id==='chaleco';
     const dx=.055*(1-u),bounce=soft?0:.018*sin(v*PI);
     modelo(put(id,[x+side+dx,y+.017+.471*(1-u*u)+bounce,z+.016*(1-u)],.055*(1-j),-.13*(1-u),.082*(1-u)),p,j)
   }
 }
 // Distribución reproducible. Cada porción viaja desde el pico del dosificador
 // a puntos distintos. Las capas inferiores se sustituyen por una base común.
 const scatter=Array.from({length:90},(_,i)=>{
   const slot=i*47%90,col=slot%10,row=Math.floor(slot/10);
   return {x:(col-4.5)*.039+(hash(i)-.5)*.009,z:(row-4)*.0295+(hash(540+i)-.5)*.008,
     rot:(hash(i+99)-.5)*2.4,tilt:hash(i+487)-.5,offset:hash(35+i)*.012,
     scale:.92+hash(220+i)*.29}
 });
 const spout=(x,y,z,t)=>[x+.026+.092*cos(t*.0052),y+.472+.009*sin(t*.009),z+.047*sin(t*.006)];
 const lip=[0,.024,-.092];
 // Al invertir la pala se conserva un único origen para el vuelo de cada pieza.
 function pouringAt(x,y,z,t){
   const yaw=.38+.105*sin(t*.004),pitch=-.715+.075*cos(t*.009);
   const v=rot(lip,yaw,pitch,0);
   return frame(spout(x,y,z,t).map((c,k)=>c-v[k]),yaw,pitch)
 }
 function foam(p,x,y,z,t){
   if(!p.pours.length)return;
   const level=p.pours.reduce((n,at)=>n+ease((t-at-118)/E.interval),0)/E.portions;
   const surface=y+.02+.207*level;
   if(surface>y+.055)put('fill',[x,surface,z]);
   for(const [i,q] of scatter.entries()){
     const at=p.pours[Math.floor(i/9)];
     if(at==null)break;
     const start=at+124+i%9*16,age=t-start;
     if(age<0)continue;
     const from=spout(x,y,z,start),home=[x+q.x,surface+q.offset,z+q.z];
     const flight=Math.sqrt(2*(from[1]-home[1])/9.81)*1000;
     const u=clamp(age/flight),b=clamp((age-flight)/94);
     const pos=mix(from,home,u);
     pos[1]=lerp(from[1],home[1],u*u)+.019*sin(PI*b);
     put('nut'+i%4,pos,q.rot+5*(1-u),q.tilt+(1-u)*4,q.tilt*1.1,false,q.scale)
   }
 }
 const interp=(a,b,u)=>{
   const yaw=a.yaw+atan2(sin(b.yaw-a.yaw),cos(b.yaw-a.yaw))*u;
   return frame(mix(a.pos,b.pos,u),yaw,lerp(a.pitch,b.pitch,u),lerp(a.roll,b.roll,u))
 };
 // El precinto queda bajo el rodillo. La mano libre se aproxima, alisa la cinta
 // desde atrás y se levanta al llegar al borde del paquete.
 function seal(x,y,z,elapsed,operator=false,home=null){
   const u=ease((elapsed-178)/(E.seal-362)),v=x+run(W)*(u-.5);
   const laid=Math.floor(32*u);
   if(laid)put('strip'+laid,[x,y,z]);
   if(elapsed>=E.seal)return;
   const prep=1-ease(elapsed/178),exit=ease((elapsed-E.seal+183)/183);
   const contactAt=frame([v,y+H+.0084+radius,z]);
   const start=home||frame([x-.157,y+H+.226,z+.126],.14);
   const tool=interp(contactAt,start,prep);
   tool.pos[1]+=.62*prep*(1-prep)+.145*exit;
   tool.pos[0]+=.105*exit;tool.pos[2]+=.242*exit;
   tool.roll+=.17*exit;
   const right=tape(tool,QX.giroCinta15(W,u),false);
   if(operator){
     const who=operator===true?null:operator;
     attach(1,right,false,who);
     const k=ease((u-.378)/.196),lift=1-k+ease((elapsed-E.seal+116)/116);
     const s=Math.min(.186,v-x-.17)+.124*ease((elapsed-E.seal+181)/144);
     const point=[x+Math.max(-.188,s)-.063*lift,y+H+.0085+.077*lift,z-.005+.179*lift];
     attach(-1,contact('carton',frame(point,-.16,0,0),[0,0,0],[0,1,0]),false,who)
   }
   return right
 }
 const clear=()=>{for(const a of models)a.copies.length=0};
 function draw(s,cam,yaw,pitch){
   clear();
   if(!s.drawers)return;
   const t=O.visualMs??s.clock;
   const me=s.players[s.i],cy=cos(yaw),sy=sin(yaw);
   const relative=(x,y,z)=>[cam[0]+x*cy+(y*sin(pitch)+z*cos(pitch))*sy,
     cam[1]+y*cos(pitch)-z*sin(pitch),cam[2]-x*sy+(y*sin(pitch)+z*cos(pitch))*cy];
   for(const w of QX.local.envios)drawer(w,s.drawers[w],t);
   // Conservar el cartón, el precinto de la marca y la guía que le
   // corresponde en balanza, manos, conductos y repisas.
   for(const q of O.boxes)if(q?.wrapped){
     const a=O.actors['c'+q.j];
     if(a.visible){
       O.actors.m14carton.copies.push(a);
       if(q.label)O.actors['m14label'+q.j].copies.push(a)
     }
   }
   for(const order of s.list){
     const p=order.pack;if(!p)continue;
     const person=s.shift.people.find(h=>h.no===order.no);
     const holder=s.players.find(v=>v.bundle?.code===order.code),held=holder?.bundle;
     const actor=person&&O.actors['publico'+person.style],pose=actor?.payload;
     if(!p.especial22&&actor?.visible&&pose)client(p,held?.what==='item',pose.world,pose.center,pose.r);
     if(pose)actor.payload=null;
     if(p.agreedAt==null)continue;
     const staff=O.actors.colega?.npc22;
     const owner=id=>id===me.id?true:(s.players.some(v=>v.id===id)?staff:null);
     const spot=QX.sitios['pack'+order.win],x=spot.x,y=.958,z=spot.z;
     if(p.placedAt!=null){
       const u=ease((t-p.placedAt)/385);
       const pos=[x,y+.17*(1-u),z+.13*(1-u)];
       cardboard(pos,p,t,0,false,owner(p.foldBy));
       if(p.foldAt==null||t-p.foldAt<E.fold){
         goods(p,x,y,z,t);foam(p,x,y,z,t)
       }
     }
     if(p.tapeAt!=null){
       const start=p.sealBy===me.id?frame(relative(.145,-.255,-.51),yaw+.34,-.18+.48*pitch,-.12):null;
       seal(x,y,z,t-p.tapeAt,owner(p.sealBy),start)
     }
     // El último vertido ya no lleva inventario, pero la pala sigue en
     // la misma mano hasta que sale el último trozo de plumavit.
     const last=p.pours.at(-1),final=p.pours.length===E.portions&&t-last<E.fall;
     if(!held&&!final)continue;
     const previous=final?owner(p.pourBy):null;
     if(!held&&previous==null)continue;
     const local=holder===me||(!held&&previous===true),wrist=O.actors.colegamano1;
     if(!local&&!wrist?.visible)continue;
     const r=local?yaw:atan2(wrist.sin,wrist.cos);
     const home=local?relative(.214,-.232,-.522):[wrist.tx,wrist.door.y+.015,wrist.tz];
     const right=(pos,d,h,z)=>[pos[0]+d*cos(r)+z*sin(r),pos[1]+h,pos[2]-d*sin(r)+z*cos(r)];
     const keeper=local?null:staff;
     const what=held?.what||'foam';
     if(what==='box'){
       const pos=local?relative(.043,-.416,-.755):right(home,-.228,-.094,0);
       cardboard(pos,null,t,r,local);
       for(const d of sides)if(local||staff)attach(d,contact('caja',frame(pos,r),[d*(W*.5+.04),H*.43,D*.5-.065]),local,keeper)
     }else if(what==='item'){
       const id=p.items[p.inside],g=p.especial22?QX.clientes22.encargoEspecial(p.especial22):E.goods[id];
       let pos=right(home,0,-g.h*.44,0);
       if(g.big&&local)pos=relative(.1,-.255,-.552);
       modelo(put(id,pos,r,0,0,local),p,p.inside);
       if(local)for(const d of g.big?sides:[1])glove(d,right(pos,d*(g.w*.48+.038),g.h*.39,.051),r,-.084,true)
     }else if(what==='tape'){
       const tool=local?frame(relative(.145,-.255,-.51),r+.34,-.18+.48*pitch,-.12):frame(right(home,-.023,-.148,-.083),r);
       const grip=tape(tool,-PI/2,local);
       if(local||staff)attach(1,grip,local,keeper)
     }else if(what==='foam'){
       const rest=local?frame(relative(.117,-.227,-.567),r+.45,pitch*.55-.16):frame(right(home,-.125,-.094,-.14),r+.42);
       const age=t-last;
       let active=0;
       if(last!=null&&(!held||last>=(held.at??-Infinity))){
         let j=p.pours.length-1;
         while(j>0&&p.pours[j]-p.pours[j-1]<410)j--;
         active=ease((t-p.pours[j])/120)*(1-ease((age-(final?275:408))/(final?205:232)));
       }
       const from=interp(rest,pouringAt(x,y,z,t),active);
       from.pos[1]+=.73*active*(1-active);
       if(final&&local)from.pos[1]-=.27*ease((age-295)/180);
       const level=1-(p.pours.length-(last==null?0:1-ease((age-124)/145)))/E.portions;
       const inHand=local&&active<.00001;
       const grip=scoop(from,level,inHand);
       if(local||staff)attach(1,grip,inHand,keeper)
     }
   }
 }
 return {draw,clear,put,cardboard,goods,foam,seal,spout,scoop,pouringAt,lip,heldAt,frame}
};
})();
