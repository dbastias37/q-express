/* Impresión vectorial original. Cada envase usa UV continuas, con arte frontal,
   reverso, lote y código de barras ficticio. Ninguna dependencia de red. */
QX.arteOcho=function(scale=1){
 const sheet=document.createElement('canvas');sheet.width=sheet.height=2048*scale;
 const c=sheet.getContext('2d');c.scale(scale,scale);c.lineJoin='round';
 const W='#fff',K='#141d2b',R='#db2821',Y='#ffbe27',B='#064ea4',G='#0b7541';
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 function path(a,col,stroke,width=1){
   const p=new Path2D(a);if(col){c.fillStyle=col;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
 }
 function oval(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()}
 function grad(x,y,X,Y,cols){
   let g=c.createLinearGradient(x,y,X,Y);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g
 }
 function pop(x,y,a,f,sx=1,sy=sx){c.save();c.translate(x,y);c.rotate(a);c.scale(sx,sy);f();c.restore()}
 function txt(t,x,y,size,col,max=500,font='900',family='Arial',layers=[]){
   c.textAlign='center';c.font=font+' '+size+'px '+family+', sans-serif';
   for(let [w,ink] of layers){c.lineWidth=w;c.strokeStyle=ink;c.strokeText(t,x,y,max)}
   c.fillStyle=col;c.fillText(t,x,y,max)
 }
 function area(key,fn){
   const [x,y,w,h]=QX.regiones[key];c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();fn(w,h);c.restore()
 }
 let seed=3241;
 const ran=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 function code(x,y,w,h){
   box(x-6,y-6,w+12,h+22,W);for(let k=0;k<w-3;){const n=1+Math.floor(ran()*4);box(x+k,y,n,h,K);k+=n+1+Math.floor(ran()*3)}
   txt('7 801 629   001 824',x+w/2,y+h+13,13,K,w)
 }
 function info(p,x,w,y){
   box(x-w/2,y,w,198,'#fffffff0');box(x-w/2,y,w,5,K);
   txt('INFORMACIÓN DEL PRODUCTO',x,y+29,18,K,w-12);
   for(let [i,t] of [p.name,p.flavour,'Contenido neto   '+p.vol,'Lote  024    /    Serie 05','Envasado para OCHO','Sucursal Cordillera'].entries()){
     box(x-w/2+6,y+39+i*25,w-12,1.6,'#65737b');
     txt(t,x,y+58+i*25,16,K,w-16,i%2?500:700)
   }
 }
 // Sol, franja roja y un ocho de rotulación gruesa.
 const signs={
  ocho:[R,'OCHO',W],fresco:['#fffaf0','REFRESCA   tu turno',K],agua:['#0b797c','AGUAS    /    '+QX.clp(QX.tienda.familias.agua.price),W],
  energia:['#55257b','ENERGÉTICAS    /    '+QX.clp(QX.tienda.familias.lata.price),W],hielo:['#ed4c32','HELADOS    /    '+QX.clp(QX.tienda.familias.helado.price),W],
  caja:[R,'PAGO  AL  TOMAR',W],basura:[W,'ENVASES',K],gondola:['#182328','DESPENSA',W],
  salir:['#182328','SALIDA    •    Q-EXPRESS',W],paso:[R,'ABIERTO   24 H',W],turno:['#182328','AUTOSERVICIO',Y]
 };
 for(let [key,[bg,label,fg]] of Object.entries(signs))area('o'+key,(w,h)=>{
    box(0,0,w,h,bg);
    if(key==='ocho'){
      for(let y of [0,124])box(0,y,w,13,Y);
      pop(251,0,0,()=>{c.transform(1,0,-.116,1,0,0);txt('OCHO',8,111,122,W,421,'900','Arial',[[6,W]])},1.16,1);
    }else if(key==='fresco'){
      txt('REFRESCA',142,51,50,K,278,'900','Arial',[[1.6,K]]);
      txt('tu turno',393,51,54,R,211,'italic 700','Georgia')
    }else txt(label,w/2,.785*h,h*.79,fg,w-17,'900','Arial',[[1.1,fg]])
 });
 function hibiscus(x,y,size){
   pop(x,y,-.24,()=>{
     for(let k=0;k<5;k++)pop(0,0,k*1.257,()=>{
       path('M0 6 Q-42 -7 -62 -65 Q-58 -103 -18 -105 Q14 -123 50 -96 Q81 -55 0 6',grad(0,0,0,-112,['#760332','#eb0052','#ff528b']));
       for(let j=-3;j<=3;j++)path('M0 0 Q '+(j*5)+' -40 '+(j*12)+' -90',null,'#ffbbc344',1.6)
     });
     path('M0 3 Q-35 -17 -23 -59',null,'#f05f37',4);
     for(let k=0;k<25;k++)oval(-29+ran()*24,-53+ran()*21,2.7,2.3,Y);
     oval(0,1,14,14,'#770626')
   },size)
 }
 function aloe(x,y,angle,s){
   pop(x,y,angle,()=>{
     path('M -23 0 Q-61 -54 -12 -154 Q-11 -80 34 -15 Q12 8 -23 0',grad(-34,0,30,0,['#07641d','#b0e422','#16781b']),'#136219',2);
     for(let i=0;i<4;i++){const X=-18+ran()*16,t=-26-i*21;oval(X,t,5,7,'#e1ffeb88');oval(X-1,t-3,2.8,2,W)}
   },s)
 }
 for(const p of QX.tienda.catalogo.slice(0,6))area('env'+p.id,(w,h)=>{
   const k=p.id,can=k>=3;let bg=can?(k===4?'#fbfcff':'#101019'):W;
   box(0,0,w,h,bg);
   if(k===0){
     box(0,0,w,16,'#00a9d8');box(0,h-14,w,14,B);
     path('M 242 258 L 364 200 L 456 228 L 568 184 L 759 260 L 759 273 L 242 275','#e2eef5');
     txt('cachacún',510,152,112,B,326,'900','Arial',[[3,B]]);
     txt('EL SABOR DE LA CORDILLERA',510,195,23,K,312);
     txt('AGUA MINERAL',510,267,23,B);txt('DE ORIGEN NATURAL',510,297,19,K);
     txt('G A S I F I C A D A',510,362,28,B);txt('600 ml',327,302,19,B);
   }else if(k===1){
     box(0,0,w,h,grad(0,0,0,h,['#13c9e7','#0859a6','#1d327b']));
     path('M200 255 L 415 192 L514 264 L580 180 L830 295 L800 400 L210 400','#09336c66');
     txt('Agua de las islas',510,61,32,W,224,'italic 500','Georgia');
     txt('FIKA',510,210,161,W,213,700,'Georgia',[[7,'#e0aa64']]);
     txt('AGUA NATURAL',510,242,19,W,192);hibiscus(544,332,.928);txt('500 ml',433,398,19,W)
   }else if(k===2){
     box(0,369,w,47,grad(0,0,980,0,['#92cd1e',G,'#b7e731']));
     oval(467,44,83,27,R);txt('Nativa',468,59,40,W,147,'italic 700','Georgia');
     txt('Aloe',506,178,142,'#065723',366,'italic 900','Georgia',[[2,G]]);
     txt('PULPA DE ALOE VERA',535,208,22,R,315);
     for(let n=-4;n<=4;n++)aloe(503+n*33,363,n*.33-.16,.82+ran()*.39);
     for(let n=0;n<5;n++)pop(392+n*51,342-ran()*28,n*.58,()=>{
       box(-16,-16,32,32,'#efffc3db');box(-16,10,32,6,'#b9e184');box(-16,-16,5,31,'#fff')
     });
     txt('Original     1,5 L',506,405,33,W,263,'italic 700','Georgia')
   }else if(k===3||k===4){
     const ultra=k===4,ink=ultra?'#273343':'#f4f5ed',spot=ultra?'#60a9c8':'#98ef22';
     if(ultra)for(let j=0;j<92;j++){
       const x=ran()*w,y=ran()*h;
       pop(x,y,ran()*7,()=>{for(let v=0;v<3;v++)path('M-45 18 Q0 -48 44 7 Q14 -2 15 17 Q-20 -8 -45 18',null,'#8296aa44',1.5)},.4+ran())
     }
     txt('T A U R I N A    +    G I N S E N G',510,28,17,ink,297);
     // Tres colmillos facetados.
     for(let n=-1;n<=1;n++)pop(510+n*76,52,n*.098,()=>{
       const l=208-Math.abs(n)*26;
       path('M-58 10 L-25 -7 L27 4 L44 29 L22 57 L29 67 L13 104 L20 115 L-2 '+l+' L-14 127 L-9 110 L-18 88 L-10 61 L-26 33 Z',
         grad(-43,5,31,46,ultra?['#242937','#687687','#101924']:['#467a0b','#e6ff2f','#38bf17']),ultra?'#121619':'#9add1c',2);
       path('M-32 10 L22 12 L7 39 L-7 62 L-9 27 Z',ultra?'#ccd3da':'#e2ff83')
     },.95,1);
     txt('MORDAX',510,313,70,ink,307,'italic 900','Georgia',[[2,ink]]);
     txt(ultra?'U L T R A':'E N E R G Y',510,359,35,spot,315);
     txt((ultra?'SIN AZÚCAR   •   ':'')+p.vol,510,402,20,ink,306)
   }else{
     box(0,0,w,19,'#9824bd');box(0,h-17,w,17,'#9824bd');txt('BEBIDA CARBONATADA    •    ENERGÍA',510,14,13,W);
     for(let i=0;i<480;i++)oval(210+ran()*600,39+ran()*328,2+ran()*10,2+ran()*9,i%3?'#8822b5':'#dae1e6');
     pop(509,111,-.15,()=>{
       txt('SUBE',0,0,93,'#111018',304,'900','Arial',[[18,K],[12,W]]);
       txt('E N E R G Y   D R I N K',0,32,22,W,327,900,'Arial',[[8,K]]);
       txt('GORILA',60,84,49,'#ffd450',243,'italic 900','Georgia',[[10,K],[4,W]])
     });
     path('M373 338 L373 231 L340 255 L399 183 L455 253 L421 237 L421 338Z',W,K,11);
     pop(570,267,-.09,()=>{
       path('M-106 9 L-95 -43 L-56 -66 L-11 -60 L61 -62 L95 -28 L110 22 L73 65 L42 92 L-39 86 L-69 46Z','#752294','#191021',7);
       for(let s of [-1,1])pop(0,0,0,()=>{
         path('M-90 -22 L-48 -51 L0 -20 L-13 -4 L-51 -26Z','#d468ed',K,4);oval(-37,-19,15,6,Y);oval(-38,-18,5,5,K)
       },s,1);
       oval(0,39,61,51,'#22152a');oval(0,53,39,22,'#b54e84');
       for(let s of [-1,1])pop(0,0,0,()=>path('M-49 13 L-24 22 L-35 54Z M-40 74 L-29 41 L-19 76Z','#ffdd8a'),s,1);
       oval(0,0,38,16,K);oval(-14,-1,8,5,'#aa71b7');oval(14,-1,8,5,'#aa71b7')
     },1,.96);
     txt('500 ml',449,389,23,Y,140,900,'Arial',[[6,K]])
   }
   for(let d of [-1,1]){
     const x=510+d*373;
     if(d<0){info(p,x,215,51);code(x-73,277,145,65)}
     else{
       const col=can&&k!==4||k===1?W:K;
       txt(p.name.toUpperCase(),x,103,34,col,198);txt(p.vol,x,144,26,col,188);
       txt('CONSERVAR EN FRÍO',x,202,18,col,204);txt('RECICLA EL ENVASE',x,231,18,col,209);
       oval(x,311,34,34,col);oval(x,311,30,30,k===4?W:K);txt(can?'AL':'PET',x,319,22,k===4?K:W)
     }
   }
 });
 function scoop(k){
   const star=k===6,choc=k===8;
   box(-12,75,24,91,'#d49450');oval(0,165,12,9,'#e8bc80');
   path('M-10 105 L11 105 L11 166 L-10 166Z','#f6ce91');
   if(star){
     path('M-82 87 Q-92 61 -68 14 L-23 -157 Q0 -197 25 -157 L73 15 L83 82 Q61 112 -82 87',grad(-60,0,60,0,['#f5ae12','#fff486','#ffdf02','#efaa0c']));
     path('M-75 32 Q-63 -17 -34 -8 L20 -10 Q58 -14 71 27 L82 89 Q52 117 -83 87Z',grad(-70,0,75,0,['#027147','#20bb64','#009144','#005e46']));
     path('M-61 46 L-17 -145 L-10 -151 L-43 54Z','#ffffffaa')
   }else{
     path('M-68 79 L-68 -105 Q-61 -166 0 -171 Q54 -171 62 -110 L65 78 Q34 104 -68 79Z',grad(-69,0,68,0,choc?['#321009','#a85b32','#542719','#753c20','#30160d']:['#de380a','#ff9823','#ff6400','#ff8921','#cf3b00']));
     path('M-55 37 L-52 -110 Q-41 -147 -20 -141 L-31 -124 L-45 42Z','#fff5c057');
     path('M16 -163 Q26 -154 13 -136 Q9 -123 22 -112 Q18 -82 59 -84 L63 -115 Q54 -159 16 -163',W,choc?'#783622':'#ef7d20',5);
     for(let n=0;n<42;n++)oval(23+ran()*22,-134+ran()*28,2,2,'#d6c5a6')
   }
 }
 for(const p of QX.tienda.catalogo.slice(6,9))area('env'+p.id,(w,h)=>{
   const k=p.id,star=k===6,choc=k===8;
   box(0,0,w,h,star?'#0b2c77':choc?'#2a1413':'#fcfbf6');
   if(star)pop(127,391,-Math.PI/2,()=>{
     let g=c.createRadialGradient(0,0,9,0,0,345);g.addColorStop(0,'#fff794');g.addColorStop(.49,'#0099e0');g.addColorStop(1,'#092765');box(-391,-127,782,254,g);
     for(let i=0;i<70;i++){
       let x=ran()*680-340,y=ran()*244-122;path('M0 0 L'+x+' '+y+' l10 3Z','#fff29b45');oval(x,y,1.4,1.4,W)
     }
     oval(-246,-51,51,35,'#138fd1');oval(-244,-50,45,28,W);txt('Savroso',-244,-43,20,R,87,'italic 900');
     pop(39,38,1.12,()=>scoop(k),.59);
     txt('ESTRELLA',47,-12,91,grad(0,-74,0,-12,['#ff8542',R,'#c51215']),433,'italic 900','Arial',[[17,'#0a1f63'],[10,W]]);
     txt('PIÑA  ·  LIMÓN      50 ml',192,91,20,W,210,700,'Arial',[[4,'#042061']])
   });
   else{
     if(choc)box(0,97,254,528,grad(0,97,0,625,['#5b2719','#e4b476','#fff1b7','#b77339','#471d13']));
     else for(let n=0;n<7;n++){
       const x=n%2?23:232,y=92+n*73;
       oval(x,y,26,27,'#fa6924');oval(x+11,y-29,15,6,G);
       if(n%3){oval(x,y,19,24,'#ffefd9');for(let j=0;j<7;j++)oval(x+(ran()-.5)*27,y+(ran()-.5)*32,2,4,K)}
     }
     oval(127,101,59,25,R);txt('Fruma',127,116,39,W,108,'italic 900','Georgia');
     pop(127,194,-.096,()=>{
       const layer=[[17,'#592519'],[12,W],[6,'#b55713']];
       txt(choc?'Choco':'Chiri',0,0,72,choc?'#ffdc5f':G,193,'italic 900','Arial',layer);
       txt('Frú',23,60,78,choc?'#ffb621':'#fb6515',156,'italic 900','Arial',layer)
     });
     pop(127,421,.291,()=>scoop(k),.86);
     txt(p.vol,188,606,25,choc?W:G,88);
     for(let j=0;j<2;j++)pop(89+j*78,666,0,()=>{
       path('M-15 -36 L15 -36 L36 -15 L36 15 L15 36 L-15 36 L-36 15 L-36 -15Z','#141416',W,3);
       txt('ALTO EN',0,-3,11,W,56);txt(j?'SABOR':'PAUSAS',0,12,12,W,60)
     })
   }
   box(255,40,254,702,choc?'#381a13':star?'#0b3677':'#eee9d9');
   pop(381,115,0,()=>{
     txt(p.name,0,0,35,k===7?G:W,199,'italic 900');
     info(p,0,182,44);code(-68,275,136,63);
     const col=k===7?K:W;
     for(let [i,t] of ['MANTENER CONGELADO','Consumir en una pausa.','No canjear por vacaciones.','Hecho para OCHO'].entries())txt(t,0,410+i*33,15,col,186)
   });
   for(let y of [0,h-46])for(let i=0;i<w;i+=10)box(i,y,10,46,grad(i,0,i+10,0,['#0005','#fff3','#0002']));
   for(let x of [4,247,259,499])box(x,44,4,h-88,'#ffffff50')
 });
 return sheet
};
