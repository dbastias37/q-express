// Arte de la sucursal en el espacio libre del atlas de la marca.
QX.imprenta16=(atlas,im)=>{
 const panel=document.createElement('canvas');panel.width=panel.height=2048;
 const g=panel.getContext('2d'),P='#103b46',A='#ffba39',W='#fffdf0';
 g.drawImage(im,0,0);
 QX.fondoLogo(g,atlas.regiones.fachada);
 // Igualar el peso de Entrada, Salida y Carga. Medir la tinta real evita
 // deformar nombres largos y deja aire sobre la tilde de ENVÍOS y VICUÑA.
 function texto(text,x,y,px,max,ink,tracking=0){
   g.save();
   g.fillStyle=ink;g.textAlign='center';g.textBaseline='alphabetic';
   g.font='700 '+px+'px Plex, sans-serif';
   if('letterSpacing' in g)g.letterSpacing=tracking+'px';
   const m=g.measureText(text),scale=Math.min(1,max/m.width);
   g.translate(x,y);g.scale(scale,scale);
   g.fillText(text,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
   g.restore()
 }
 function rotulo(id,text,x,y,w,h,bg=P,ink=W,r=0){
   atlas.regiones[id]=[x,y,w,h];g.fillStyle=bg;g.fillRect(x,y,w,h);g.fillStyle=ink;
   texto(text,x+w/2,y+h/2,h*.61,w-16,ink);
   if(r){g.fillStyle=A;g.fillRect(x,y+h-8,w,8)}
 }
 ['L4','L5','S4','S5','A4','05','06'].forEach((id,i)=>rotulo(id,id,12+i*141,1754,131,90,i===4?'#334651':P,i===4?A:W));
 rotulo('ventanilla_05','05   RETIROS',12,1859,470,107,P,W,1);
 rotulo('ventanilla_06','06   ENVÍOS',495,1859,470,107,P,W,1);
 rotulo('norte','▲  NORTE',981,1859,371,107,'#116761',W);
 rotulo('sur','●  SUR',1364,1859,333,107,'#ab502d',W);
 const [sx,sy,sw,sh]=atlas.regiones.sede=[1543,1716,487,120];
 g.fillStyle=P;g.fillRect(sx,sy,sw,sh);
 texto(QX.local.nombre.toUpperCase(),sx+sw/2,sy+sh/2,sh*.53,sw*.845,A,2);
 rotulo('futuro','PRÓXIMAMENTE',12,1978,466,63,'#ece6d3',P);
 rotulo('rio','FERIA MAPOCHO',505,1978,468,63,'#a04432',W);
 rotulo('metro','VICUÑA   /   SUR',1002,1978,420,63,'#206360',W);
 if(QX.local.i>=3){
   const n=QX.local.i-3,labels=['ANDÉN','MUELLE','PABELLÓN'],colors=['#16746e','#255683','#964526'];
   ['L4','L5','L6','L7','L8','L9','S4','S5','S6','S7','S8','S9','A4','05','06','07'].forEach((id,k)=>rotulo(id,id,12+k%8*125,1754+Math.floor(k/8)*47,116,42,P,k===12?A:W));
   rotulo('ventanilla_07','07   RETIROS',1709,1859,323,92,P,W,1);
   rotulo('nave',['INTERCAMBIADOR','TERMINAL PORTUARIO','GRAN CENTRAL'][n],501,1978,470,63,P,A);
   for(let k=0;k<3;k++)rotulo('zona'+k,labels[n]+' 0'+(k+1),987+348*k,1978,336,63,k===0?P:k===1?colors[n]:A,k===2?P:W);
   rotulo('norte',n===2?'PABELLÓN 01':n===0?'CENTRAL':'MUELLE 01',981,1859,371,107,colors[n],W)
 }
 for(let k=1;k<=QX.local.ventanas;k++){
   const key='ventanilla_0'+k,num=QX.numero(k),[x,y,w,h]=atlas.regiones[key];
   g.fillStyle=P;g.fillRect(x,y,w,h);
   g.fillStyle=A;g.fillRect(x,y+h*.945,w,h*.055);
   texto(num,x+w*.163,y+h*.471,h*.63,w*.255,A);
   g.fillStyle='#487079';g.fillRect(x+w*.314,y+h*.21,w*.004,h*.52);
   texto(QX.retiro(k)?'RETIROS':'ENVÍOS',x+w*.66,y+h*.47,h*.444,w*.596,W,h*.011);
   if(k>4){const [u,v,a,b]=atlas.regiones['0'+k];rotulo('0'+k,num,u,v,a,b,P,A)}
 }
 return panel
};
QX.partes.push(o=>{
 const {PI,E,W,N,P,A,I,G,AL,K,WH,ST,at,p,box,block,beam,tube,pole,wall,hit,sign,plaque,light,group}=o;
 const {i,fondo:D,frente:F}=QX.local,teal='#146c68',rust='#bb5939',cream='#f4e8cf';
 group('marca de sucursal',()=>{
   sign('sede',3.18,3.49,-.49-F,3.4,N,.81);
   plaque('sede',7.07,2.83,4.136,1.78);
 });
 if(!i)return;
 function banner(key,x,y,z,angle=0,w=2.73,h=.75){
   at(x,y,z,angle,()=>{
     for(const d of [-1,1]){pole(d*w*.42,h/2,0,5.77-y-h/2,.016,ST);sign(key,0,0,d*.044,w,d>0?0:N,h)}
     box(0,0,0,w+.06,h+.05,.08,P,'metal')
   })
 }
 function watch(x,y,z,angle){
   at(x,y,z,angle,()=>{
     tube([0,0,-.03],[0,0,.055],.64,P,'metal',40);
     tube([0,0,.056],[0,0,.069],.575,cream,'satin',40);
     for(let k=0;k<12;k++){
       const u=Math.sin(k*PI/6),v=Math.cos(k*PI/6);
       beam([u*.44,v*.44,.077],[u*.525,v*.525,.077],k%3?.026:.052,.016,P)
     }
     beam([0,0,.091],[-.17,-.28,.091],.059,.022,P);
     beam([0,0,.09],[.09,.38,.09],.039,.025,P);tube([0,0,.09],[0,0,.12],.057,rust)
   })
 }
 if(i>=3)terminal17(o,banner,watch);else {
 group('nave ampliada',()=>{
   wall(0,5.95,0,3.01,15.20,15.32,I);
   wall(7.98,19.30,0,p.techo,15.20,15.36,'#e0e7e6');
   block(7.98,19.30,.05,.64,15.36,15.38,ST);
   // Un corredor de dos metros a la izquierda de la escalera desemboca en el cruce.
   for(let z=15.98;z<D;z+=2.9){
     for(const h of [5.06,5.73])box(9.61,h,z,19.22,.096,.10,G,'metal');
     for(let x=0;x<19;x++)beam([x,x%2?5.73:5.06,z],[x+1,x%2?5.06:5.73,z],.05,.05,ST);
     for(const x of [2.8,6.94,11.6,16.7]){
       pole(x,4.62,z,.52,.02,G);box(x,4.64,z,1.88,.093,.37,ST,'metal');
       box(x,4.58,z,1.83,.054,.32,WH,'light');light(x,4.5,z,8.2,.75,-.35)
     }
   }
   const strip=(x,z,w,d,c)=>box(x,.004,z,w,.006,d,c);
   for(const dx of [-.74,.74])strip(6.94+dx,13.36,.073,7.08,i===1?A:teal);
   for(const dz of [-.68,.68])strip(i===1?10.72:12.94,16.97+dz,i===1?6.05:10.49,.082,i===1?A:rust);
   for(let x=8.4;x<=(i===1?13.35:18);x+=1.18)for(const d of [-1,1])beam([x,.014,16.97+d*.22],[x+.22,.014,16.97],.043,.02,i===1?A:rust);
   if(i===1){
     watch(6.88,3.03,D-.13,N);banner('L4',6.93,2.67,12.55,0,1.17,.78);
     plaque('llegadas',11.51,2.43,15.413,2.24);plaque('salidas',3.05,2.42,15.39,2.15);
     for(let x=1.3;x<19;x+=2.1){
      if(Math.abs(x-6.88)<1.8)continue;
      box(x,3.27,D-.036,1.73,1.67,.043,'#90bac2','mirror');box(x,3.26,D-.061,.054,1.72,.057,G)
     }
   }else{
     banner('norte',13.3,3.42,9.37);banner('norte',4.22,3.32,6.26);
     banner('sur',6.93,2.66,13.72,0,1.93,.61);
     banner('sur',10.41,2.91,17.03,E);banner('sur',14.59,3.33,20.04);
     for(const x of [.1,19.2]){
       box(x,1.69,20,.09,3.31,8.4,rust);
       for(let z=16;z<24;z+=1.4)box(x,3.73,z,.14,.55,1.32,'#ddedea','skyroof')
     }
     for(let x=1;x<19;x+=2)box(x,1.86,D-.049,1.88,3.72,.074,x%4===1?'#d8d8cc':'#e0e1d7');
     plaque('A4',14.54,2.7,D-.14,1.6,N,1.03)
   }
 });
 group('sala de espera',()=>{
   const key=i===1?'rio':'metro';
   sign('sede',9.5,2.58,-F+.078,2.11,0,.46);
   for(const [x,z,n] of QX.local.espera){
     const mid=x+.315*(n-1);
     box(mid,.509,z-.30,n*.63,.93,.062,i===1?teal:P,'metal');
     for(let j=0;j<n;j++)box(x+j*.63,.889,z-.335,.592,.097,.032,i===1?A:rust);
     if(i===2){
       const sector=x<7?'norte':'sur';
       plaque(sector,mid,2.13,z-.31,1.96,N,.49);
       sign(sector,mid,2.13,z-.288,1.96,0,.49);
       for(const d of [-1,1])pole(mid+d*.77,2.38,z-.31,.77,.014,ST)
     }
   }
   if(i===1)watch(.22,2.06,.04,E);
   for(let x=1;x<19;x+=1.22)box(x,5.04,-F-.322,.98,.89,.15,i===1?teal:rust,'metal');
   if(i===2)for(let x=.81;x<19;x+=2.2)box(x,4.94,-F-.481,.11,1.69,.39,cream,'metal');
   else for(let n=0;n<12;n++)beam([n*1.6,n%2?4.52:5.54,-F-.51],[n*1.6+1.6,n%2?5.54:4.52,-F-.51],.11,.12,'#69b0ae')
 });
 }
 group('galería',()=>{
   for(const [j,x] of [11.46,15.07].entries()){
     if(x===QX.libreria.door)continue;
     const c=j?'#884c4f':'#306865',u=j?'#f6ae78':'#95cec1';
     wall(x-1.795,x+1.795,0,4.32,-15.62,-15.15,c);
     for(let n=0;n<21;n++)box(x,.068+.122*n,-15.09,3.30,.114,.087,j?'#747177':'#748987','metal');
     const v=x+(j?-.98:.98);
     box(v,1.21,-15.015,1.05,1.97,.15,c,'metal');
     box(v,1.2,-14.924,.946,1.8,.053,'#294852','mirror');
     for(let n=0;n<4;n++){
       const y=.54+.36*n;
       box(v,y,-14.844,.963,.04,.189,u);
       if(j)pole(v,y+.02,-14.85,.22,.1,n%2?cream:u,'satin',8,.17);
       else for(let d of [-1,1])box(v+d*.21,y+.137,-14.83,.31,.23,.093,n%2?u:cream)
     }
     box(v,1.2,-14.748,.96,1.8,.024,'#8ca2a8','glass');
     box(x,3.04,-14.99,3.36,.66,.21,c);sign('futuro',x,3.04,-14.881,3.23,0,.46);
     box(x,3.56,-14.84,3.58,.17,.86,u);box(x,3.46,-14.76,3.24,.04,.062,cream,'light')
   }
   for(const x of [9.39,17.07])box(x,1.94,-15.29,.64,3.88,.45,AL,'metal');
   if(i>=3)entorno17(o,banner);else if(i===1){
     // Puente de celosía, baranda y puestos en el extremo del río.
     for(const z of [-4.08,-12.63])for(const h of [1.02,3.85])box(-6,h,z,12,.185,.217,teal,'metal');
     for(const z of [-4.08,-12.63])for(let x=-12;x<0;x+=2){
       beam([x,1,z],[x+2,3.84,z],.164,.149,teal);beam([x,3.84,z],[x+2,1,z],.119,.114,'#76a7a3')
     }
     for(let x=-12;x<1;x+=3)beam([x,3.86,-4.07],[x,3.86,-12.62],.201,.178,G);
     for(let z=-14;z<-1.24;z+=.54)pole(.08,0,z,1.05,.038,teal);
     for(let h of [.43,.97])beam([.08,h,-14],[.08,h,-1.24],.073,.081,teal);
     for(const [n,x] of [1.99,7.31,11.16].entries()){
       const z=-3.32;
       hit(x-1.32,x+1.32,z-.53,z+.48,0,2.2,'feria');
       for(const d of [-1,1])pole(x+d*1.22,0,z,2.36,.04,G);
       box(x,.462,z,2.64,.924,.83,'#b88d61','wood');
       for(let k=-4;k<=4;k++){
        box(x+k*.31,2.29,z,.309,.146,1.38,k%2?cream:[teal,rust,'#d59836'][n]);
        for(let j=-1;j<2;j++)pole(x+k*.261,.928,z+j*.224,.187,.099,[A,'#b44430','#83a148'][(n+j+1)%3],'mat',7,.085)
       }
       if(n===1)plaque('rio',x,2.57,z+.41,2.38)
     }
   }else{
     for(const z of [-7.6,-9.36])box(12,5.26,z,59,.89,1.86,'#99a7a8','crete');
     for(let x=-11;x<46;x+=14){
       box(x,2.31,-8.43,1.05,5.02,1.31,'#99a5a3','crete',.09);
       box(x,4.47,-8.43,2.11,.72,3.92,AL,'crete');hit(x-.53,x+.53,-9.09,-7.77,0,4.5,'viaducto')
     }
     for(const z of [-5.77,-11.19]){
       box(11,5.52,z,59,.28,.15,teal);
       for(let x=-12;x<41;x+=1.11)pole(x,5.58,z,.86,.026,G);
       box(12,6.43,z,59,.058,.054,P)
     }
     box(13,3.78,-14.12,27.96,.28,3.54,teal);box(13,3.61,-12.38,27.9,.08,.063,cream,'light');
     for(const x of [1,8.48,18.4,25.5]){pole(x,0,-12.72,3.69,.089,ST);hit(x-.1,x+.1,-12.82,-12.62)}
     box(6.41,2.56,-3.29,4.85,.16,1.52,P);plaque('metro',6.41,2.23,-2.61,3.4,0,.491);sign('metro',6.41,2.23,-2.632,3.4,N,.491);
     for(const x of [4.31,8.49])pole(x,0,-3.79,2.52,.061,ST);
     box(6.41,1.21,-3.77,4.13,2.41,.04,'#7bacb6','glass');box(6.41,.49,-3.42,3.86,.116,.57,rust);
     hit(4.18,8.62,-3.84,-3.1,0,2.5,'paradero')
   }
 });
});
// En el patio largo se puede cambiar de pasillo antes de cada par de módulos.
function terminal17(o,banner,watch){
 const {PI,W,N,E,P,A,I,G,AL,WH,ST,at,box,beam,pole,wall,hit,sign,plaque,light,group}=o;
 const {i,fondo:D,frente:F,espera,pasillos}=QX.local;
 const central=i===5,puerto=i===4,trenes=i===3;
 const color=trenes?'#18786f':puerto?'#23517a':'#b55826',dark=puerto?'#1e3e60':P;
 const ac=trenes?'#ffd449':puerto?'#ef7643':A;
 const tramos=trenes?[17.75,25.12]:puerto?[17.51,25.35,32.09]:[17.54,27.58,38.16,45.91];
 const tira=(x,z,w,d,t=ac)=>box(x,.007,z,w,.009,d,t);
 group('eje logístico',()=>{
  wall(0,5.95,0,3.01,15.20,15.32,I);
  wall(7.98,19.30,0,5.85,15.20,15.36,'#d5dee0');
  box(13.63,.46,15.405,11.34,.89,.07,dark);
  for(const x of [6.13,7.68])tira(x,(D+9.95)/2,.073,D-10);
  for(let z=11.2;z<D-1.1;z+=1.88)for(const s of [-1,1])beam([6.9+s*.27,.017,z],[6.9,.017,z+.25],.074,.018,color);
  banner('nave',6.94,2.69,13.02,0,1.94,.47);
  banner('norte',12.47,3.32,7.31,0,3.07,.67);
  for(const [j,z] of tramos.entries()){
   const k=Math.min(j,2);
   for(const d of [-1,1])tira(12.6,z+d*.58,10.05,.068,k===1?color:ac);
   if(j<tramos.length-1){
    banner('zona'+k,6.91,3.28,z,0,3.29,.82);
    banner('zona'+k,13.64,3.03,z,E,2.88,.72);
   }
   for(const x of [.27,18.96]){
    box(x,2.91,z,.37,5.82,.37,G,'metal');box(x,.76,z,.416,1.52,.416,ac);
    hit(x-.21,x+.21,z-.21,z+.21,0,5.8,'pilar');
    for(let y=.24;y<1.54;y+=.38)box(x,y,z,.428,.142,.428,dark);
   }
   for(let k=0;k<2;k++)box(9.62,4.93+k*.78,z,19.22,.143,.19,dark,'metal');
   for(let k=0;k<16;k++)beam([k*1.20,k%2?4.93:5.71,z],[(k+1)*1.20,k%2?5.71:4.93,z],.075,.084,AL)
  }
  for(let z=16.4;z<D;z+=2.65){
   for(const x of [2.91,6.86,11.54,16.56]){
    box(x,4.67,z,2.52,.115,.51,G,'metal');box(x,4.602,z,2.43,.031,.427,'#fff8dd','light');
    for(const d of [-1,1])pole(x+d*.89,4.69,z,1.17,.016,ST);
    light(x,4.53,z,8.86,.81,-.33)
   }
   for(const x of [.08,19.205]){
    box(x,1,z,.1,1.98,2.63,color);
    box(x,3.62,z,.108,1.04,2.39,trenes?'#dfedcb':'#bfdce9','skyroof');
    box(x,3.61,z,.138,.066,2.44,AL);
   }
  }
  for(const [n,[x,z]] of pasillos.entries()){
   banner('L'+(n+4),x,2.64,z-.21,0,1.1,.63);
   for(const dx of [-.64,.64])tira(x+dx,z+1.69,.047,3.53,color)
  }
  for(const [n,[a,b,z]] of o.p.salidas.slice(3).entries())banner('S'+(n+4),4.54,2.74,z+.43,E,.92,.56);
  // Muelles con cortinas, topes de goma y límites de carga.
  const dock=(x,z,a,k)=>at(x,0,z,a,()=>{
   box(0,2,0,4.28,4.04,.114,dark);
   for(let n=0;n<19;n++)box(0,.106+n*.185,.072,3.62,.176,.052,n===6||n===7?color:'#80949d','metal');
   for(const d of [-1,1]){
    box(d*1.93,1.79,.088,.20,3.58,.252,'#22303b','metal');
    for(let n=0;n<7;n++)box(d*1.93,.166+n*.50,.223,.17,.238,.036,ac)
   }
   box(0,3.58,.18,3.64,.054,.16,'#ffeabb','light');
   plaque('zona'+k,0,3.94,.144,2.44,0,.55)
  });
  if(trenes){
    watch(6.92,3.04,D-.14,N);
    for(let x=1.38;x<19;x+=2.34){
      if(Math.abs(x-6.92)<1.76||Math.abs(x-13.65)<1.61)continue;
      box(x,2.39,D-.055,2.15,4.7,.08,'#91bac2','mirror');
      for(let k=1;k<5;k++)box(x,k*.92,D-.113,2.18,.048,.063,I)
    }
    for(let x of [9.32,12.77,15.8]){box(x,4.9,21.44,.11,.21,11.76,color);tira(x,22.03,.072,9.44,ac)}
  }else{
    for(let n=0;n<3;n++)dock(19.086,tramos[n]+(puerto?2.32:3.3),W,n);
    dock(3.61,D-.14,N,2);dock(9.05,D-.14,N,1);
    for(const z of tramos.slice(0,-1)){
     for(const x of [2.98,6.87,11.42,16.53])box(x,5.79,z+2.55,.31,.093,5.52,AL,'metal');
     for(let x=8.27;x<17.92;x+=.419)tira(x,z+.76,.19,.44,ac)
    }
    if(central)for(let z=18.9;z<D;z+=.99)for(const x of [8.64,8.89,14.65])box(x,5.51,z,.11,.16,1.03,x>10?ac:color,'metal');
  }
  plaque('A4',13.65,2.96,D-.14,1.34,N,.81);
  for(let z=17;z<D;z+=4.85)for(const x of [2,7.2,13.82,18.18])box(x,5.82,z,1.05,.026,3.55,'#dceff4','skyroof')
 });
 group('estación de atención',()=>{
  for(const [j,[x,z,n]] of espera.entries()){
   const mid=x+.315*(n-1);
   box(mid,.465,z-.30,n*.63,.866,.066,color,'metal');
   box(mid,.877,z-.34,n*.63,.067,.081,ac);
   for(const d of [-1,1])pole(mid+d*.898,2.16,z-.31,.90,.018,ST);
   box(mid,2.16,z-.31,2.27,.572,.046,P);
   for(const d of [-1,1])sign('zona'+j,mid,2.16,z-.31+d*.027,2.25,d>0?0:N,.53)
  }
  if(trenes)watch(.19,2.28,.36,E);
  for(const x of [1.41,9.36,17.66])box(x,2.87,-F+.03,2.78,.068,1.06,ac,'light');
  sign('sede',9.5,2.52,-F+.072,2.68,0,.501);
  for(let j=0;j<16;j++)box(.61+j*1.20,4.93,-F-.344,1.184,1.34,trenes?.59:.26,color,'metal');
  const z=-F-.87;
  box(9.57,4.23,z,19.44,.216,1.39,P,'metal');box(9.57,4.116,z-.59,19.31,.035,.066,'#fff3c8','light');
  if(trenes){
    for(let k=0;k<10;k++){
      const x=.99+k*1.9;
      beam([x-.96,4.3,z-.65],[x,5.4,z-.65],.096,.136,ac);
      beam([x,5.4,z-.65],[x+.96,4.3,z-.65],.096,.136,ac)
    }
  }else for(let x=.18;x<19;x+=.61)box(x,5.11,z+.23,.108,1.41,.32,puerto?'#7eaab8':ac);
  plaque('nave',9.62,4.99,z-.75,6.63,N,1.06)
 });
}
function entorno17(o,banner){
 const {W,N,E,P,A,I,G,AL,ST,WH,at,box,beam,pole,hit,plaque,group}=o;
 const {i}=QX.local;
 group('barrio',()=>{
   if(i===3){
    // Andenes de conexión sobre el eje de la avenida.
    for(const x of [-6,1.81,9.4,20.05,29,39]){
     box(x,2.57,-8.18,.769,5.32,.914,'#b1bec2','crete');hit(x-.4,x+.4,-8.65,-7.71,0,5.3,'andén');
     for(const d of [-1,1])beam([x,3.15,-8.18],[x,5.24,-8.18+d*1.83],.25,.38,'#8198a1')
    }
    box(13,5.41,-8.18,63,.57,4.38,G,'metal');
    for(let n=0;n<4;n++){
      const x=-10+13.58*n;
      box(x,7.15,-8.2,13.37,2.71,2.73,'#e6eee8','metal',.18);
      for(let j=0;j<8;j++)box(x-5.74+j*1.625,7.41,-6.817,1.452,1.18,.047,'#30505a','mirror');
      box(x,6.56,-6.817,13.11,.34,.05,'#18786f');box(x,6.31,-6.817,13.11,.12,.05,A)
    }
    for(let x=-12;x<42;x+=.87)pole(x,5.52,-6.127,.84,.028,ST);
    for(const h of [5.84,6.34])box(12,h,-6.12,58,.053,.071,AL);
    for(const x of [5.53,17.28]){box(x,3.2,-13.54,7.53,.29,1.63,'#18786f');plaque('nave',x,2.78,-12.887,3.84,0,.598)}
   }else if(i===4){
     for(let j=0;j<3;j++)at(-4-j*6,0,-6.4-j*3.32,0,()=>{
       for(const x of [-1.56,1.56])beam([x,0,0],[x*.56,11.61,0],.35,.37,'#be5535');
       beam([-4,10.9,0],[6.4,14.4,0],.456,.41,'#d87e40');box(.04,10.22,0,2.14,1.69,1.9,'#296780');
       pole(5.93,6.95,0,7.26,.042,G);box(5.93,6.72,0,1.1,.43,1.47,A)
     });
     for(let n=0;n<5;n++)for(let j=0;j<=n%3;j++){
       const x=28.27+n*2.53,y=1.25+2.56*j;
       box(x,y,-8.5,2.46,2.49,6.06,['#af4d2d','#366984','#26807f'][(n+j)%3],'metal');
       for(let k=0;k<8;k++)box(x-1.12+k*.32,y,-5.43,.069,2.42,.06,AL,'metal')
     }
     for(let x=1.22;x<26;x+=3.48){pole(x,0,-12.79,.92,.089,'#286479');hit(x-.095,x+.095,-12.897,-12.7,0,1)}
   }else{
     for(const x of [-6,2,10,18,26,34]){
      box(x,2.61,-13.46,.275,5.2,.39,G,'metal');hit(x-.14,x+.14,-13.67,-13.27,0,5.2);
      for(const d of [-1,1])beam([x,3.8,-13.46],[x+d*3.15,5.18,-13.46],.14,.15,ST)
     }
     box(14,5.36,-13.74,49,.38,3.62,'#a75729');box(14,5.15,-12.02,48,.06,.12,'#ffe5a6','light');
     for(const x of [-5.2,32.3]){
      box(x,5.87,1,2.87,11.77,2.85,AL,'crete');
      box(x,11.49,1,5.8,1.23,5.88,'#265369','mirror');
      box(x,12.34,1,6.02,.77,6.05,G);pole(x,12.57,1,2.93,.048,A);pole(x,15.43,1,.177,.129,'#ff5b26','light')
     }
     for(let x=-9;x<39;x+=1.92)box(x,.032,-4.01,.91,.065,.116,x%2>=1?A:'#e4edec','light')
   }
 })
}
