QX.partes.push(o=>{
const {p,PI,N,E,S,W,P,A,I,G,K,AL,ST,WH,rand,at,tilt,group,box,block,face,xy,sign,plaque,beam,tube,pole,hit,wall,light,anchor,door,leaf}=o;
group('calle',()=>{
 let [x,X,z,Z]=p.calle;
 hit(-.36,0,-15.6,0);hit(X,X+.36,-15.6,0);
 if(QX.local.i){
   const [a,b]=[QX.tienda.center,QX.dopamine.X].sort((x,y)=>x-y);
   hit(-2,a-4.7,-15.73,-15.39);const gate=QX.libreria.door;
   hit(a+4.7,gate-.83,-15.73,-15.39);hit(gate+.83,b-4.7,-15.73,-15.39);hit(b+4.7,29,-15.73,-15.39);
 }else{hit(0,1.08,-15.73,-15.39);hit(10.68,11.79,-15.73,-15.39);hit(21.51,QX.libreria.door-.83,-15.73,-15.39);hit(QX.libreria.door+.83,X,-15.73,-15.39);}
 // Resguardo del carril de maniobra de la sucursal.
 hit(19.49,19.54,-12.55,-3.99,0,3,'carril de carga');hit(19.49,X,-12.55,-12.49,0,3,'carril de carga');
 for(let i=0;i<8;i++)box(19.48,-.143,-4.9-i*.99,.10,.005,.62,A);
 for(let j=0;j<10;j++)box(QX.local.cebra,-.140,-5.22-j*.721,2.65,.007,.381,'#faf6e4','mat');
 for(let j=0;j<3;j++)for(let a of [-1,1])box(QX.local.cebra,-.0001,a<0?-4.03+j*.102:-12.84-j*.102,2.67,.009,.073,'#f4ab1d','satin');
 block(-24,50,-.194,-.002,-4.165,-.029,'#ebe8df','crete');
 for(let i=-7;i<35;i+=1.053)box(i,-.001,-2.097,.009,.0017,4.128,'#979995');
 for(let i=-4;i<0;i+=.5)box(14,-.0011,i,44,.0015,.009,'#989e9b');
 for(let i=-7;i<35;i+=1.22)box(i,-.094,-4.205,1.216,.188,.218,'#ced0cb','crete',.014);
 block(-36,54,-.42,-.147,-14,-4.276,'#757e85','crete');
 for(let i=-23;i<52;i+=5.6)if(Math.abs(i-QX.local.cebra)>2.65)box(i,-.145,-8.043,2.48,.003,.119,'#efe6c4');
 box(11,-.146,-4.681,74,.002,.097,'#f7ce68');
 block(-32,56,-.201,-.002,-15.55,-12.682,WH,'crete');
 for(let x of [.281,4.7,14.93,19.719,26.037]){
   if(QX.local.i&&(x===4.7||x===14.93))continue;
   pole(x,0,-3.715,.872,.075,G,'metal',12);pole(x,.682,-3.715,.106,.077,A);pole(x,0,-3.715,.046,.135,ST);
   hit(x-.085,x+.085,-3.813,-3.629,0,.877,'bolardo')
 }
 for(let s of [-5.35,31.65]){
   box(s,3.024,.954,10.17,6.282,2.267,'#d5cbc0','crete');
   for(let i=-2;i<3;i++){
     box(s+i*1.84,1.6,-.204,1.67,2.784,.106,G);
     box(s+i*1.84,1.6,-.29,1.54,2.66,.077,'#6d8891','mirror')
   }
 }
});
group('barrio',()=>{
 // Backdrop beyond the playable pavement. Low-detail tiers of city blocks and hill ridges.
 for(let i=-4;i<9;i++){
   if(i>=0&&i<=4)continue;
   let w=6+rand(),x=i*6.6,y=4+Math.floor(4*rand())*2.862,c=['#bd9581','#d8c9b0','#bbc5c7','#efdec6','#c0b9a8'][(i+5)%5];
   box(x,y/2,-18.74,w,y,6,c);
   box(x,3.335,-15.369,w,.214,1.374,'#e7e5d6');
   box(x,1.621,-15.693,w-.471,2.962,.18,'#556873','mirror');
   for(let j=0;j<4;j++){
     let xx=x+(j-1.5)*1.5;
     box(xx,1.627,-15.554,.174,3.16,.121,G);
     for(let yy=4.92;yy<y;yy+=2.862){
       box(xx,yy,-15.656,1.014,1.779,.173,G,'metal');
       box(xx,yy,-15.539,.936,1.676,.12,'#70909e','mirror');
       box(xx,yy-.853,-15.436,1.136,.11,.454,I)
     }
   }
   box(x,y,-18.723,w+.18,.219,6.352,I);
 }
 for(let seedX=-14;seedX<46;seedX+=6.5){
   const x=seedX===12?(QX.local.i===1?8.66:11.24):seedX===5.5?.21:seedX;
   if(Math.abs(x-QX.libreria.door)<1.6||Math.abs(x-QX.tienda.center)<2||Math.abs(x-QX.dopamine.X)<2||Math.abs(x-QX.local.cebra)<1.7)continue;
   let z=-13.493;hit(x-.16,x+.16,z-.16,z+.16,0,3,'árbol');
   pole(x,0,z,3.115,.153,'#725642','mat',7,.088);
   for(let i=0;i<7;i++){
     let a=x+rand()*3.23-1.625,b=z+rand()*1.79-.891,y=2.61+rand()*1.34,r=.832+rand()*.924;
     beam([x,1.65,z],[a,y,b],.089,.092,'#755a41','mat');
     pole(a,y-.52,b,.788,.512,'#58744c','mat',7,r);
     pole(a,y+.268,b,1.292,r,i%2?'#87a35c':'#779660','mat',7,.432)
   }
 }
 for(let i of [-6,1.34,QX.local.i?24:25.86,39]){
   hit(i-.09,i+.09,-13.07,-12.89,0,5);pole(i,0,-12.98,5.561,.078,ST);
   beam([i,5.391,-12.98],[i,5.83,-11.219],.071,.066,G);
   box(i,5.779,-11.24,.503,.128,.884,ST)
 }
 for(let x of [-26,51]){
  box(x,1.5,-8,9,11,30,'#c5b6a2');
  for(let j=-4;j<6;j++){
   let X=x+(x<0?4.55:-4.55);
   box(X,1.669,j*2.234,.342,2.995,1.86,'#587e88','mirror');
   box(X,5.41,j*2.234,.342,1.623,1.46,'#658b98','mirror');
   box(X,3.944,j*2.234,1.083,.307,2.25,'#f2e8d0')
  }
 }
});
});
