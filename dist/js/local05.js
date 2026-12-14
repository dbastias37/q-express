/* Planta y mobiliario de OCHO. Hueco de acceso permanente de 2,30 m.
   El atlas tiene una retícula lógica de 2048 px, escalable a alta densidad. */
(()=>{
const {front:F,back:B,shelves,wallZ:Z,freezer:[,fz],bins}=QX.tienda;
const dx=QX.local.ocho,X=16.65,fx=14.32,bays=QX.tienda.bays.map(o=>({...o,x:o.x-dx}));
const map=QX.regiones;
for(let i=0;i<5;i++)map["despensa"+i]=[4+i*202,1649,192,136];
for(let k=0;k<6;k++)map['env'+k]=[2+1024*(k%2),2+420*Math.floor(k/2),1020,416];
for(let k=6;k<9;k++)map['env'+k]=[(k-6)*512+2,1263,508,782];
const keys={ocho:[0,137],fresco:[140,67],agua:[210,62],energia:[275,62],hielo:[340,60],caja:[403,67],basura:[473,51],gondola:[527,58],salir:[589,54],paso:[647,60],turno:[711,71]};
for(let [key,[y,h]] of Object.entries(keys))map['o'+key]=[1539,1262+y,506,h];
QX.partes.push(o=>{
 const {PI,N,E,W,at,tilt,group,box,block,face,xy,sign,pole,tube,beam,hit,wall,light}=o;
 const L=11.79,R=21.51,C='#182328',steel='#425258',silver='#acbab9',white='#f8f6f0',red='#d93027',gold='#ffb62c',wood='#e4b685',ice='#f1ffff',lit='#fcfff5',charcoal='#0e171d';
 const print=(key,x,y,z,w,h,a=0)=>sign('@o'+key,x,y,z,w,a,h,'retail');
 at(dx,0,0,0,()=>{group('fachada OCHO',()=>{
   for(const [a,b] of [[10.72,L],[R,23.37]]){
     if((dx<=0&&a===R)||(dx>0&&b===L))continue;
     wall(a,b,0,4.06,F-.68,F-.17,'#c2bbae','crete');
     box((a+b)/2,1.48,F-.14,b-a-.3,2.96,.08,steel,'metal');
     for(let j=0;j<29;j++)box((a+b)/2,.075+j*.094,F-.07,b-a-.32,.083,.064,'#858b8e','metal')
   }
   // Pisos superiores del edificio. El local ocupa la planta baja.
   box(X,7.61,-19.3,13.38,7.32,7.65,'#ebdeca','crete');
   for(let k=0;k<2;k++)for(let n=-4;n<=4;n++){
     const y=5.84+3.35*k,x=X+n*1.461;
     box(x,y,F-.022,1.109,1.91,.106,steel,'metal');box(x,y,F+.039,1,1.836,.058,'#79949e','mirror');
     box(x,y-.11,F+.08,.038,1.728,.061,steel,'metal');box(x,y-.914,F+.087,1.211,.119,.312,white);
   }
   box(X,4.084,F+.04,13.69,.216,.83,white);
   for(let side of [-1,1]){
     const A=X+side*1.15,D=X+side*4.78;
     hit(Math.min(A,D),Math.max(A,D),F-.084,F+.082,0,2.88,'ventanal OCHO');
     box((A+D)/2,1.41,F,3.62,2.812,.022,'#93c2d2','glass');
     for(let j=0;j<=3;j++)box(A+side*j*1.21,1.425,F,.067,2.85,.134,C,'metal');
     for(let y of [.12,2.79])box((A+D)/2,y,F,3.66,.15,.151,C,'metal');
     for(let y of [1.006,1.059])box((A+D)/2,y,F,3.62,.027,.044,y>1.02?gold:red,'brand');
     box(D,1.54,F,.24,3.08,.35,charcoal,'metal')
   }
   block(L-.10,R+.10,2.84,3.995,F-.23,F+.18,red,'brand');
   for(let y of [2.885,3.918])box(X,y,F+.2,9.95,.119,.078,gold,'brand');
   box(X,3.401,F+.292,3.85,1.287,.2,white,'satin',.07);
   print('ocho',X,3.401,F+.398,3.791,1.221);
   for(let i of [-1,1])print(i>0?'caja':'paso',X+i*3.353,3.397,F+.187,2.29,.387);
   box(X,2.739,F+.132,9.89,.148,1.016,charcoal,'metal');
   for(let j of [-3,-1,1,3]){box(X+j,2.655,F+.32,1.52,.034,.091,lit,'light');light(X+j,2.59,F+.31,1.73,.5,.12)}
   box(X,2.525,F,2.307,.292,.12,C,'metal');
   print('turno',X,2.511,F+.066,1.84,.24);
   print('salir',X,2.511,F-.066,1.96,.231,N);
   box(X,.007,F,2.308,.014,.304,silver,'metal');
   box(X,.012,F-.83,2.22,.023,1.27,'#273436','mat');
   tilt(X,.025,F-.83,-PI/2,()=>print('ocho',0,0,0,1.407,.427,N*0));
   // Baldosas de la acera y límite visual del carril de carga.
   for(let i=0;i<=27;i++)box(i,-.0009,-14.047,.012,.002,2.701,'#adb1ad');
   for(let j=0;j<=3;j++)box(13,-.0005,-12.72-j*.86,29,.003,.012,'#afb4af');
   for(let z=-5.09;z>-12.48;z-=1.63){
     pole(19.53,-.146,z,.56,.063,'#db6c19','satin');pole(19.53,.21,z,.089,.066,white);pole(19.53,-.146,z,.063,.141,steel)
   }
 });
 group('OCHO',()=>{
   block(L,R,-.162,.001,B,F,white,'satin');
   wall(L-.19,L,0,3.4,B-.2,F+.05,white);wall(R,R+.19,0,3.4,B-.2,F+.05,white);
   wall(L,R,0,3.42,B-.2,B,white);
   block(L-.1,R+.1,3.32,4.02,B-.13,F+.03,C,'metal');
   for(let i=0;i<12;i++)box(L+.81*i,.002,(F+B)/2,.008,.002,F-B,'#a4aaa8');
   for(let i=0;i<9;i++)box(X,.002,B+.81*i,R-L,.002,.008,'#a4aaa8');
   for(let x of [L+.018,R-.018]){
     box(x,.077,(F+B)/2,.036,.154,F-B,steel);
     for(let j=0;j<2;j++)box(x,2.591+j*.17,(F+B)/2,.042,j?.163:.115,F-B,j?red:gold,'brand')
   }
   for(let j=0;j<5;j++)box(X,3.307,-15.54-j*1.697,9.66,.06,.056,steel,'metal');
   for(let x of [13.2,15.49,17.81,20.1])for(let z of [-16.8,-18.86,-20.96]){
     box(x,3.273,z,1.57,.091,.392,steel,'metal',.015);box(x,3.221,z,1.47,.019,.313,lit,'light');
     light(x,3.168,z,2.85,.63,.16)
   }
   for(let d of [-1,1]){
     const x=X+3.18*d;
     box(x,1.58,B+.25,.9,3.16,.48,wood,'wood');
     for(let i=-5;i<6;i++)box(x+i*.078,1.58,B+.505,.034,3.12,.056,'#ac7851','wood');
     pole(x,2.818,B+.989,.5,.008,steel);
     pole(x,2.67,B+.989,.186,.154,C,'metal',16,.084);
     pole(x,2.655,B+.989,.015,.143,lit,'light');
   }
   box(X,2.77,B+.415,5.76,1.069,.77,white);
   print('fresco',X,2.789,B+.805,4.57,.558);
   box(X,2.427,B+.82,5.63,.057,.053,gold,'brand');
   box(X,1.123,B+.286,5.61,2.246,.55,charcoal,'metal');
   hit(X-2.82,X+2.82,B,Z+.122,0,2.37,'vitrina');
   for(const b of bays){
     const x=b.x;
     box(x,1.122,Z-.272,.87,1.941,.04,'#b7cece','satin');
     box(x,.149,Z-.08,.912,.278,.373,C,'metal');
     for(let n=0;n<5;n++)box(x,.065+n*.031,Z+.111,.722,.013,.014,'#050d12');
     for(let side of [-1,1]){
       box(x+side*.451,1.177,Z-.086,.029,1.872,.399,C,'metal');
       box(x+side*.423,1.17,Z+.019,.021,1.775,.042,ice,'light');
       box(x+side*.44,1.17,Z+.112,.033,1.887,.05,C,'metal')
     }
     for(let y of shelves){
       box(x,y-.018,Z-.086,.872,.036,.356,silver,'metal');
       box(x,y-.02,Z+.08,.88,.057,.025,white);
       for(let j=-1;j<=1;j++){
         box(x+j*.25,y-.02,Z+.096,.106,.043,.006,gold,'brand');
         box(x+j*.25,y-.02,Z+.101,.052,.013,.004,C)
       }
     }
     box(x,1.171,Z+.109,.844,1.821,.009,ice,'glass');
     box(x,2.135,Z-.086,.916,.20,.45,charcoal,'metal');
     box(x,2.018,Z+.051,.837,.028,.05,ice,'light');
     const handle=x+.37*(b.id%2?1:-1);
     pole(handle,.943,Z+.192,.531,.015,silver);
     for(let y of [.954,1.468])box(handle,y,Z+.145,.035,.022,.119,silver,'metal')
   }
   for(let d of [-1,1]){
     box(X+1.38*d,2.192,Z+.15,2.74,.285,.048,d<0?'#0b797c':'#55257b','brand');
     print(d<0?'agua':'energia',X+1.38*d,2.192,Z+.178,2.22,.251)
   }
   // Congelador de cubetas, separadores, guías, tiradores y tapa de vidrio.
   at(fx,0,fz,0,()=>{
     hit(-1.226,1.226,-.523,.523,0,.948,'congelador');
     box(0,.119,0,2.294,.195,.922,C,'metal',.031);
     box(0,.443,0,2.414,.636,1.019,'#f8f5ed','satin',.046);
     for(let d of [-1,1]){
       box(0,.469,d*.504,2.365,.483,.04,'#ed4c32','brand');
       print('hielo',0,.49,d*.528,2.055,.284,d<0?N:0);
       box(0,.217,d*.509,2.33,.049,.026,gold,'brand');
       box(0,.814,d*.461,2.424,.239,.091,white,'satin',.023);
       box(0,.931,d*.468,2.441,.045,.081,'#8caaac','metal',.009);
       box(d*1.168,.813,0,.098,.24,1.014,white,'satin',.021);
       box(d*1.195,.936,0,.056,.04,1.015,silver,'metal');
       for(let j=0;j<6;j++)box(d*1.208,.24+j*.032,.082,.018,.012,.48,steel);
       box(d*.4,.829,0,.018,.163,.885,silver,'metal');
       box(0,.878,d*.402,2.244,.027,.028,ice,'light');
       box(d*.582,.922,0,1.171,.014,.86,ice,'glass');
       box(d*.055,.952,0,.042,.034,.336,steel,'metal',.011)
     }
     light(0,1.26,0,.54,.7,-.83)
   });
   // Estante de conveniencia con frentes de cartón. No hay otros consumibles.
   for(const [x,z,a,w,n] of [[12.05,-20.13,E,2.83,9],[21.238,-20.15,W,2.92,10]]){
     at(x,0,z,a,()=>{
       hit(-w/2,w/2,-.238,.275,0,2.094,'góndola');
       box(0,1.014,-.193,w,2.028,.072,steel,'metal');
       for(let j=0;j<=2;j++)box(w*(j-1)*.49,1.04,-.126,.049,2.08,.073,C,'metal');
       box(0,2.019,0,w,.235,.436,C,'metal');print('gondola',0,2.025,.221,1.68,.192);
       for(let j=0;j<4;j++){
         const y=.185+j*.426;
         box(0,y-.025,0,w,.052,.51,steel,'metal');
         box(0,y-.024,.256,w,.061,.019,white);
         const hues=['#f4a425','#1f7b74','#e7483b','#226299','#ebc889'];
         for(let k=0;k<n;k++){
           const i=(j+Math.floor(k/3))%5,u=(k-(n-1)/2)*w/n,h=.259+.039*(j%2);
           box(u,y+h/2,.097,.72*w/n,h,.141,hues[i],'satin');
           sign('@despensa'+i,u,y+h/2,.1689,.718*w/n,0,h*.992,'label');
           box(u,y-.025,.269,.113,.046,.009,gold)
         }
       }
     })
   }
   // Mesón sin dependiente y barra de apoyo junto al ventanal.
   hit(18.62,20.76,-18.11,-17.39,0,.964,'mostrador');
   box(19.69,.452,-17.75,2.074,.898,.663,C,'metal',.022);
   box(19.69,.912,-17.75,2.14,.104,.72,wood,'wood',.018);
   for(let d of [-1,1]){
     print('ocho',19.69,.5,-17.75+d*.337,1.245,.365,d<0?N:0);
     box(19.69,.779,-17.75+d*.339,2.048,.034,.013,gold,'brand')
   }
   at(20.39,.965,-17.87,-.34,()=>{
      box(0,.013,0,.226,.026,.162,C,'metal');box(0,.156,0,.083,.28,.059,steel,'metal');
      tilt(0,.303,.012,-.13,()=>{box(0,0,0,.459,.282,.047,C,'metal',.016);box(0,0,.026,.414,.24,.008,red,'brand');print('caja',0,0,.032,.384,.055);box(0,-.083,.034,.162,.011,.005,gold,'brand')})
   });
   box(13.24,.982,-16.04,2.38,.078,.42,wood,'wood',.013);
   hit(12.05,14.43,-16.25,-15.83,0,1.021,'barra');
   for(let x of [12.18,14.30])box(x,.48,-16.04,.071,.96,.342,C,'metal');
 });});
 group('papeleras',()=>{for(const {x,z} of bins)at(x,0,z,0,()=>{
     hit(-.18,.18,-.18,.18,0,.809,'basurero');
     pole(0,0,0,.773,.167,steel,'metal',20,.20);
     pole(0,.744,0,.076,.209,'#068175','satin',20);pole(0,.82,0,.003,.156,'#081519','mat',22);
     pole(0,.063,0,.028,.175,C,'metal',20);pole(0,.716,0,.03,.204,C,'metal',20)
   })
 })
});
})();
