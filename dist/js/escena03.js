// Todo lo que cambia en la misión se dibuja como pieza móvil. Ninguna
// sombra de estos actores se graba en el atlas precalculado.
(()=>{
 const signs=[null,null,null,'D1','M1','M2','!  RECLAMO',...[1,2,3,4].map(QX.numero),'ENTRADA','L1','L2','L3','S1','S2','S3'];
 QX.regiones.huella=[3,1876,79,79];
 for(let i=1;i<signs.length;i++)QX.regiones['astro'+i]=[3+i%9*226,1876+Math.floor(i/9)*84,222,79];
 QX.regiones.vigilancia=[532,1456,QX.local.i>=2?307:590,153];
 QX.regiones.cierre=[1566,1200,230,108];
 QX.regiones.cerrado=[1805,1200,230,108];
 QX.carteles=(paint,s)=>{
   if(QX.regiones.material14)paint('material14',1,(t,b,w,h)=>{
     b(0,0,w,h,'#174854');t('E M B A L A J E',w/2,27,29,'#ffcf70',800,'center')
   });
   paint('comun','abierto',(t,b,w,h)=>{
     b(0,0,w,h,'#08705d');b(0,h-10,w,10,'#78dfba');
     t('ABIERTO',w/2,102,94,'#ffffff',800,'center',w-36)
   });
   const code=s?.players[s.i]?.label16||s?.players[s.i]?.receipt?.code||s?.players[1-s.i]?.label16||s?.players[1-s.i]?.receipt?.code||s?.shift?.handOff?.code||'Q-EXPRESS';
   paint('serie',code,(t,b,w,h)=>{
     b(0,0,w,h,'#fffdf4');t(code,w/2,80,88,'#103b46',800,'center',w-10)
   });
   paint('vigilancia',1,(t,b,w,h)=>{
     b(0,0,w,h,'#103b46');b(0,0,w,11,'#ffba39');
     t('ZONA VIGILADA',w/2,64,45,'#ffca58',800,'center');
     t('CAJAS POR CANALES A',w/2,127,47,'#ffffff',800,'center')
   });
   for(const k of ['cierre','cerrado'])paint(k,k,(t,b,w,h)=>{
     b(0,0,w,h,k==='cerrado'?'#af2540':'#103b46');
     t(k.toUpperCase(),w/2,71,45,'#ffffff',800,'center',w-18)
   });
   signs.forEach((v,j)=>v&&paint('astro'+j,v,(t,b,w,h,c)=>{
     b(0,0,w,h,j===6?'#ce3522':j===1||j>=7?'#ffba39':'#103b46');
     if(j>=7&&j<=10){
       c.font='700 58px Plex, sans-serif';c.fillStyle='#103b46';c.textAlign='center';c.fillText(v,w/2,59)
     }else t(v,w/2,59,v.length>4?40:56,j===1||j>=7?'#103b46':'#ffffff',700,'center',w-8)
   }));
   const yo=s?.players[s.i],salida=QX.salidaDisponible(s);
   const estado=!yo?'PERSONAL':s.closed[s.i]?'REGISTRADA':salida?'SALIDA':
     s.phase!=='prep'||yo.punched?'EN TURNO':'ENTRADA';
   const listo=estado==='REGISTRADA'||estado==='EN TURNO',color=salida&&!listo?'#ffba39':'#6ff5c5';
   paint('estadoHuella',estado,(_,b,w,h,c)=>{
     b(0,0,w,h,'#071e26');
     c.fillStyle=color;c.textAlign='center';c.font='700 40px Plex, sans-serif';
     c.fillText(estado,w/2,57,w-16);
     b(12,h-7,w-24,3,color)
   });
   // Icono del cristal óptico. Solo cambia al pasar de un estado a otro.
   paint('huella',estado,(_,b,w,h,c)=>{
     b(0,0,w,h,'#061e23');c.scale(w/80,h/80);
     const glow=c.createRadialGradient(40,40,4,40,40,39);
     glow.addColorStop(0,color+'60');glow.addColorStop(1,color+'00');
     c.fillStyle=glow;c.fillRect(0,0,80,80);
     c.lineWidth=3.1;c.lineCap='round';c.strokeStyle=color;
     c.stroke(new Path2D('M13 33C17 6 58 0 67 32 M14 46C17 39 17 33 21 28 C32 11 58 17 60 37 Q60 45 66 49 M17 55C26 44 19 28 38 26 C47 25 53 30 53 40 Q54 55 64 58 M23 61Q32 51 32 41C32 31 45 30 46 40 Q47 55 57 64 M30 66 Q41 54 39 40 M39 65L42 60 Q44 66 49 69'));
   })
 };
 QX.partes.push(o=>{
 if(!QX.mision)return;
 const {actor,box,sign,beam,pole,at,tilt,PI,P,A,I,K,G,AL,ST}=o;
 const piece=(id,build,r=2)=>{const a=actor(id,build);a.radius=r;return a};
 const flat=(k,x,y,z,w,h)=>tilt(x,y,z,-PI/2,()=>sign('@astro'+k,0,0,0,w,0,h));
 // Terminal de asistencia anclado al mesón junto a la puerta de Personal.
 piece('fichador',()=>{
   box(0,-.474,-.062,.254,.032,.196,K,'metal',.014);
   box(0,-.454,-.062,.206,.016,.146,ST,'satin',.007);
   box(0,-.288,-.071,.082,.332,.066,G,'metal',.012);
   box(0,-.327,-.036,.044,.218,.005,ST,'satin');
   tilt(0,0,0,-.105,()=>{
     box(0,0,-.026,.307,.408,.104,'#192b34','mat',.033);
     box(0,0,.015,.300,.401,.045,AL,'satin',.018);
     box(0,0,.033,.288,.389,.026,P,'metal',.012);
     box(0,.067,.046,.265,.226,.009,'#0a252d','satin',.004);
     sign('logo_inverso',0,.142,.051,.153,0,.153*91/470,'graphic');
     box(0,.068,.05,.243,.084,.009,'#081b22','mat',.004);
     sign('@estadoHuella',0,.068,.055,.227,0,.071,'screen');
     // Escáner inclinado hacia la mano, reborde de protección y guías laterales.
     tilt(0,-.073,.066,-.24,()=>{
       box(0,0,-.004,.164,.165,.071,K,'metal',.019);
       box(0,0,.026,.143,.143,.023,ST,'satin',.01);
       box(0,0,.036,.129,.129,.013,'#061e23','satin',.006);
       sign('@huella',0,0,.043,.115,0,.115,'screen');
       for(const d of [-1,1])box(.073*d,0,.04,.012,.122,.03,G,'satin',.005)
     });
     for(const d of [-1,1]){
       for(let j=0;j<4;j++)box(.109*d,-.068-j*.01,.047,.022,.004,.003,'#071d23');
       o.tube([.12*d,-.17,.046],[.12*d,-.17,.048],.004,ST,'metal',8)
     }
     box(0,-.173,.047,.066,.005,.003,A,'brand')
   })
 });
 // Interruptor de los accesos de calle sobre el lector de Personal.
 piece('cierre',()=>{
   box(0,0,-.27,.48,.292,.57,G,'metal',.022);
   box(0,0,.019,.45,.261,.018,I,'satin',.008);
   box(.125,0,.035,.128,.203,.026,K,'mat',.009)
 });
 for(const k of ['cierre','cerrado'])piece('llave'+k,()=>{
   const down=k==='cerrado';
   sign('@'+k,-.08,0,.029,.242,0,.118,'screen');
   tilt(.125,0,.057,down?.28:-.28,()=>box(0,0,0,.102,.172,.048,down?'#bc2946':A,'satin',.011))
 });
 piece('luzCierre',()=>box(.125,.055,.067,.064,.009,.008,'#a4ffd6','light'));
 for(const id of ['entrada','salida'])piece('cierre'+id,()=>{
   box(0,0,0,.71,.284,.03,G,'metal',.01);
   for(const d of [-1,1]){
     sign('@cerrado',0,0,d*.016,.68,d<0?PI:0,.257,'screen');
     box(d*.262,.31,0,.013,.35,.013,G,'metal')
   }
 });
 // Eje vertical sujeto a la vitrina. La cara verde apunta al interior al amanecer.
 piece('soporte13',()=>{
   pole(0,.215,0,.97,.014,G,'metal',12);
   box(0,.69,-.211,.038,.032,.45,G,'metal');
   pole(0,-.212,0,.046,.037,A,'metal',12)
 });
 piece('cartel13',()=>{
   box(0,0,0,.806,.386,.044,P,'metal',.021);
   for(const side of [1,-1])at(0,0,0,side===1?0:PI,()=>{
     const open=side===1;
     box(0,0,.023,.777,.358,.008,open?'#08705d':'#af2540','satin',.012);
     sign(open?'@comun':'@cerrado',0,0,.028,.747,0,.256,'screen');
     for(const d of [-1,1])box(d*.35,.149,.029,.019,.019,.006,AL,'metal',.005)
   })
 });
 piece('recibo13',()=>{
   box(0,0,0,.155,.216,.003,'#fffdf4','mat');
   box(0,.084,.002,.155,.044,.002,P,'brand');
   sign('logo_inverso',0,.084,.004,.128,0,.025);
   box(0,.06,.002,.155,.005,.002,A,'brand');
   sign('@serie',0,.029,.003,.138,0,.031,'screen');
   for(let n=0;n<4;n++)box(-.009+n%2*.011,-.004-n*.012,.002,.112-(n%2)*.025,.004,.002,G);
   for(let n=0;n<24;n++)box(-.061+n*.0052,-.077,.002,.0015+(n%3)*.001,.031,.002,K)
 });
 // Cámara de la baranda. La señal queda fuera del ancho útil de la escalera.
 piece('camara',()=>{
   pole(-.44,.34,-.046,1.94,.034,G,'metal',10);
   box(-.22,2.23,-.046,.46,.048,.064,G,'metal');
   box(0,1.65,0,1.12,.32,.05,P,'metal',.014);
   sign('@vigilancia',0,1.65,.028,1.08,0,.284,'screen');
   tilt(0,2.24,.12,.28,()=>{
     box(0,0,0,.25,.19,.43,I,'satin',.03);
     box(0,0,.212,.219,.155,.028,G,'metal',.009);
     box(0,.005,.233,.096,.098,.021,'#112931','mirror',.01);
     box(.079,.042,.23,.021,.021,.012,'#ff3f43','light')
   })
 },2.65);
 for(const id of ['apoyo','mesa'])piece(id,()=>{
   const w=id==='mesa'?1.41:1.57;
   box(0,.866,0,w,.089,.63,I,'satin',.018);
   box(0,.758,0,w-.055,.135,.579,P,'metal',.01);
   for(let d of [-1,1]){
     for(let e of [-1,1])box((w/2-.066)*d,.382,e*.236,.061,.764,.061,G,'metal');
     box(0,.877,d*.314,w-.02,.024,.011,A);
     sign('@astro'+(id==='mesa'?d===-1?4:5:2),d*w/4,.75,.296,.334,0,.109);
     flat(id==='mesa'?d===-1?4:5:2,d*w/4,.915,0,.339,.12)
   }
   box(0,.915,0,.022,.008,.59,A);
 });
 piece('ordenD1',()=>{box(0,.002,0,.04,.064,.77,'#62ffbe','light');sign('@astro3',-.055,.035,0,.29,-PI/2,.095)});
 for(const [idx,[l,h,f,b]] of [...o.p.salidas,...o.p.llegadas].entries()){
   piece('nums'+idx,()=>{
     const count=QX.local.filas,number=idx%count+1,letter=idx<count?'S':'L';
     const signId=number>3?letter+number:'@astro'+((letter==='S'?14:11)+number);
     const w=(idx<count?h-l:b-f)/2;
     for(let d of [-1,1]){
       at(0,0,0,d>0?0:PI,()=>{
         for(const x of [-w*.54,w*.54]){
           box(x,0,.405,.682,.259,.035,P,'metal',.009);
           sign(signId,x,0,.427,.644,0,.229,'screen')
         }
       });
       sign(signId,w*d,0,0,.67,d*PI/2,.239,'screen')
     }
   },2.6);
   if(idx>=QX.local.filas)piece('led'+idx,()=>{
     for(let d of [-1,1]){box(0,.016,d*.435,3.38,.075,.055,'#56ffca','light');box(d*1.64,-.868,0,.046,1.75,.88,'#67ffcd','light')}
   },2.6)
 }
 for(let k=1;k<=QX.local.ventanas;k++){
   piece('alarma'+k,()=>{
     box(0,0,0,1.23,.337,.04,'#dd3e1e','light');
     sign('@astro6',0,0,.027,1.165,0,.321,'screen');
     for(let d of [-1,1])pole(d*.642,-.136,0,.27,.031,'#ff593a','light');
   });
   piece('vent'+k,()=>sign(k>4?'0'+k:'@astro'+(k+6),0,0,0,.38,0,.135,'screen'));
 }
 for(let j=0;j<6;j++)piece('grieta'+j,()=>{
   for(let n=0;n<8;n++){
     let a=n*PI/4+.19*j,v=[0,0,0];
     for(let m=1;m<=3;m++){
       const t=a+(m===2?.18:0),w=[Math.sin(t)*m*.096,Math.cos(t)*m*.085,0];
       beam(v,w,.009,.009,'#e1f5ff','light');
       beam([v[0]+.007,v[1],.002],[w[0]+.007,w[1],.002],.005,.006,G);v=w
     }
   }
 });
 });
 // El banco libre también necesita el esqueleto común para el personal del barrio.
 const librera='publicoLia';
 QX.partes.push(o=>{
 const {actor,box,sign,beam,pole,tilt,PI,P,A,I,K,G,AL}=o;
 // Destellos de cuatro puntas, con el mismo oro del uniforme.
 for(let j=0;j<3;j++)actor('destello'+j,()=>{
   for(let k=0;k<4;k++){
     const giro=k*PI/2,pt=(x,y)=>[x*Math.cos(giro)-y*Math.sin(giro),x*Math.sin(giro)+y*Math.cos(giro),0];
     o.face([pt(0,0),pt(.009,-.009),pt(.038,0),pt(.009,.009)],j===1?I:A,'light')
   }
 });
 // Personajes articulados. Cada segmento tiene su pivote en la articulación.
 const ropa=[
   [P,'#233849','#bf774e','#302635',A],
   ['#ec5e40','#243951','#d58a5d','#43282a','#ffca54'],
   ['#268f89','#303754','#9d593c','#251e2a','#dbf6ee'],
   ['#8c6cbb','#354458','#efb985','#844531','#ffd08a'],
   ['#ed9d23','#364064','#ad6847','#212133','#fce6ac'],
   ['#447db4','#382e43','#f2b583','#532b2d','#e5ead8'],
   ['#be466e','#312e45','#b4724c','#3c231d','#a9fbeb'],
   ['#588450','#1b364e','#edb793','#6a4530','#ffe489'],
   ['#52627b','#403736','#a76543','#281a1c','#f6a657'],
   ['#349ca5','#303343','#efb38a','#523729','#acffce'],
   ['#df7350','#273e5d','#c88251','#36262a','#fbdaa1'],
   ['#80518c','#332e43','#e1a477','#6e3726','#ffdc61'],
   ['#92a83c','#353743','#d48661','#613923','#fcf8ed'],
   ['#e48d48','#324357','#af6847','#43372b','#ffedbb'],
   ['#895575','#243951','#e0aa78','#302635','#ffe489'],
   ['#357889','#452e45','#f2b583','#623d24','#cefbea'],
   ['#b44743','#272439','#894a34','#2f1b18','#edb29b'],
   ['#5871bc','#354057','#dea77c','#553720','#f4d25a'],
   // 18–23 · Dos siluetas góticas, dos conjuntos técnicos y dos de escenario.
   ['#231d30','#1c182b','#edba9c','#251736','#c86daa'],
   ['#531f43','#211c30','#bc805a','#201b25','#dfbcc8'],
   ['#23313c','#1d2430','#efb987','#24202c','#b6f34a'],
   ['#c4d1da','#25313e','#ad6847','#bed3e2','#5ce1d8'],
   ['#63417f','#313147','#efb38a','#eb87b3','#ffd2e1'],
   ['#416d86','#253749','#d58a5d','#373348','#8cdef4'],
   [P,'#2b4651','#eeb590','#432537',A]
 ];
 const glove='#1f3649',sole='#132536';
 function mano(d,color,primera=false){
   // Las palmas se enfrentan. Los dedos descansan sobre los costados y
   // los pulgares abrazan el borde más cercano al cuerpo.
   box(0,0,.006,.084,.118,.108,color,'mat',.031);
   for(let j=0;j<4;j++){
     const len=[.087,.094,.088,.074][j];
     box(-d*.017,.038-.026*j,-.016-len/2,.045,j===3?.023:.025,len,color,'mat',.011)
   }
   const x=primera?.070:.038,z=primera?.084:.053;
   o.tube([-d*.013,.017,.021],[-d*.025,.043,.063],.029,color,'mat',12,.022);
   o.tube([-d*.024,.043,.063],[-d*x,.063,z],.022,color,'mat',12,.019);
   box(-d*x,.063,z,.038,.039,.039,color,'mat',.016)
 }
 // El puesto de Lía reutiliza el estilo 22 con su propia ropa. El cliente
 // de ese estilo conserva su lugar en la fila y todos sus huesos independientes.
 const personas=QX.mision?ropa.map((colors,j)=>({j,colors})):[];
 if(QX.libreria)personas.push({j:22,colors:['#fff1dc','#29374a',ropa[22][2],'#ed72a4','#12635c'],local:true});
 for(const {j,colors,local} of personas){
   const [shirt,pants,skin,hair,accent]=colors,staff=j===0||j===24;
   const name=local?librera:j===24?'colegaB':staff?'colega':'publico'+j;
   const part=(id,fn)=>{actor(name+id,fn).radius=1.1};
   part('',()=>{
     box(0,.268,0,.453,.562,.283,shirt,'mat',.059);
     box(0,.031,0,.415,.115,.273,pants,'mat',.028);
     box(0,.076,0,.431,.042,.289,sole,'mat',.012);
     pole(0,.506,0,.144,.084,skin,'mat',12);
     pole(0,.54,0,.028,.113,accent,'mat',14);
     if(staff){
       sign('logo_inverso',0,.403,.144,.338,0,.066);
       sign('simbolo',.114,.411,-.144,.081,PI,.081);
       for(let d of [-1,1]){
         box(d*.145,.024,-.146,.067,.073,.023,G,'metal',.007);
         box(d*.11,.298,0,.209,.032,.288,A,'satin',.007)
       }
       box(0,.077,-.153,.092,.051,.017,AL,'metal',.005);
       box(-.109,.409,-.146,.077,.099,.011,I,'mat');
       box(-.109,.441,-.153,.078,.022,.006,A);
       box(-.109,.406,-.153,.044,.025,.006,P)
     }else if(local){
       // El delantal se mueve con el torso, igual que la credencial.
       box(0,.176,-.145,.395,.358,.022,accent,'mat',.01);
       box(0,.361,-.147,.323,.141,.022,accent,'mat',.009);
       box(0,.117,0,.462,.042,.307,accent,'mat',.016);
       for(const d of [-1,1]){
         // Los tirantes siguen el bisel del hombro y se cruzan en la espalda.
         beam([d*.121,.415,-.149],[d*.139,.491,-.149],.037,.014,accent,'mat');
         for(const k of [-1,1])beam([d*.139,.489,k*.149],[d*.139,.555,k*.081],.037,.014,accent,'mat');
         box(d*.139,.553,0,.037,.014,.17,accent,'mat',.004);
         beam([d*.139,.491,.147],[-d*.127,.118,.147],.037,.014,accent,'mat');
         box(d*.122,.408,-.161,.021,.021,.009,'#ffc963','satin',.004)
       }
       box(0,.186,-.16,.239,.107,.015,'#0b524e','mat',.007);
       box(0,.229,-.169,.233,.007,.004,'#edc28b','mat');
       box(0,.344,-.161,.191,.07,.009,'#fff1cf','satin',.004);
       sign('@l18name',0,.344,-.166,.185,PI,.062,'vinyl')
     }else if(j>=18){
       if(j<20){
         // Cuello de encaje, cordones, dos cadenas y broche.
         pole(0,.576,0,.029,.092,'#191527','mat',16);
         for(let d of [-1,1]){
           beam([d*.157,.488,-.148],[0,.287,-.157],.017,.012,'#131222');
           beam([d*.112,.488,-.153],[0,.383,-.16],.008,.008,'#d6beca');
           for(let n=0;n<3;n++)beam([d*.046,.152+n*.047,-.155],[-d*.045,.195+n*.047,-.156],.008,.007,accent)
         }
         box(0,.374,-.164,.033,.048,.012,accent,'satin',.009);
         for(let n=-3;n<=3;n++)box(n*.047,.076,-.147,.018,.018,.009,AL,'metal',.005)
       }else if(j<22){
         // Chaqueta de cuello alto y bandolera.
         box(0,.507,0,.36,.138,.318,pants,'mat',.043);
         box(0,.296,-.154,.016,.423,.018,accent);
         beam([.199,.513,-.162],[-.209,.114,-.164],.055,.019,sole,'mat');
         box(.056,.39,-.177,.055,.064,.022,AL,'metal',.008);
         box(-.096,.222,-.189,.234,.178,.102,'#101c28','mat',.024);
         box(-.096,.258,-.242,.203,.012,.012,accent);
         box(-.037,.234,-.247,.012,.044,.01,AL);
         for(let d of [-1,1])box(d*.193,.378,-.126,.033,.161,.036,pants,'mat',.011)
       }else{
         box(0,.28,-.148,.179,.402,.014,I,'mat',.005);
         for(const d of [-1,1]){
           beam([d*.126,.515,-.16],[d*.062,.313,-.16],.047,.018,accent,'mat');
           for(let n=0;n<3;n++)box(d*.102,.147+n*.054,-.158,.016,.016,.014,AL,'metal',.004)
         }
         box(-.172,.378,-.146,.056,.069,.015,accent,'mat',.007)
       }
     }else if(j%2){
       for(let s of [-1,1])box(0,.345+s*.039,0,.423,.025,.286,accent,'mat',.009);
       if(j===3)box(0,.285,.151,.345,.346,.173,'#854e43','mat',.049)
     }else{
       box(.107,.35,-.143,.104,.109,.012,accent,'mat',.005);
       box(.107,.4,-.15,.107,.019,.012,I);
       box(0,.108,0,.435,.047,.281,accent,'mat',.009)
     }
   });
   part('cabeza',()=>{
     box(0,.126,0,.307,.326,.286,skin,'mat',.075);
     box(0,.231,.061,.332,.204,.217,hair,'mat',.063);
     box(0,.274,0,.335,.124,.331,hair,'mat',.051);
     for(let d of [-1,1]){
       box(d*.153,.113,0,.051,.085,.062,skin,'mat',.021);
       box(d*.143,.197,-.072,.026,.112,.087,hair,'mat',.012);
       box(d*.067,.133,-.144,.028,.044,.016,'#251f2b','mat',.007);
       box(d*.067-.004,.143,-.153,.009,.01,.004,I,'light');
       if(staff)box(d*.067,.179,-.141,.053,.013,.012,hair,'mat',.005);
       if(j===2||j===5){
         for(let m of [-1,1]){
           box(d*.068,.135+m*.046,-.157,.115,.012,.014,K,'mat',.005);
           box(d*.068+m*.052,.135,-.157,.012,.091,.014,K,'mat',.005)
         }
         box(0,.145,-.16,.028,.011,.013,K)
       }
     }
     box(0,.097,-.147,.03,.033,.031,skin,'mat',.012);
     box(0,.059,-.142,.058,.011,.008,'#743d35','mat',.004);
     if(staff){
       box(0,.289,0,.359,.147,.351,P,'mat',.054);
       box(0,.247,-.157,.351,.026,.241,A,'mat',.012);
       box(0,.26,-.158,.348,.021,.238,P,'mat',.009);
       sign('simbolo',0,.302,-.177,.066,PI,.066)
     }else if(j>=18){
       for(let d of [-1,1]){
         box(d*.165,.061,-.003,.018,.048,.021,AL,'metal',.006);
         if(j===18||j===22){
           // Dos moños altos y mechones que enmarcan la cara.
           box(d*.15,.347,.05,.157,.162,.173,hair,'mat',.065);
           box(d*.13,.32,.025,.123,.027,.161,accent,'satin',.012);
           box(d*.154,.073,-.089,.043,.288,.084,hair,'mat',.018);
           box(d*.15,.066,-.13,.011,.233,.012,j===18?'#975575':'#ffcbdb','mat',.005)
         }
       }
       if(j===18||j===19){
         box(0,.091,.118,.355,.431,.171,hair,'mat',.054);
         for(let n=-2;n<=2;n++){
           const h=.09+.021*Math.cos(n*2);
           box(n*.052,.293-h*.5,-.155,.062,h,.049,hair,'mat',.018)
         }
         if(j===19){
           beam([.162,.308,-.145],[-.104,.161,-.167],.082,.043,hair,'mat');
           beam([.136,.311,-.169],[-.078,.19,-.19],.022,.008,'#a13058','mat')
         }
         box(0,.054,-.146,.06,.014,.008,'#792850','mat',.004)
       }else if(j===20){
         box(0,.289,-.012,.377,.147,.357,'#18212f','mat',.061);
         box(0,.239,-.124,.354,.038,.216,'#121c25','mat',.016);
         box(.083,.286,-.19,.062,.015,.008,accent);
         for(const d of [-1,1]){
           box(d*.169,.148,.041,.071,.16,.112,pants,'mat',.029);
           box(d*.204,.148,.041,.01,.075,.05,accent,'satin',.004)
         }
       }else{
         // Raya al centro con flequillo en dos capas.
         for(const d of [-1,1]){
           box(d*.085,.306,-.049,.167,.132,.245,hair,'mat',.055);
           for(let n=0;n<3;n++)beam([d*(.023+.036*n),.314,-.132],[d*(.107+.021*n),.184+n*.017,-.165],.052,.044,hair,'mat')
         }
         if(local){
           for(const h of [0,.029]){
             beam([-.137,.245+h,-.191],[-.086,.274+h,-.186],.011,.009,'#ffcd68','satin')
           }
         }
         if(j===23)for(let d of [-1,1])beam([d*.017,.312,-.155],[d*.093,.199,-.18],.014,.014,'#7789ba','mat')
       }
     }else if(j===1||j===3){
       box(0,.098,.12,.349,.352,.141,hair,'mat',.064);
       box(-.066,.245,-.137,.188,.071,.065,hair,'mat',.028);
       if(j===1)box(0,.343,.097,.18,.162,.168,hair,'mat',.073)
     }else if(j===2){
       for(let n=0;n<6;n++)box(-.127+n*.051,.273+.028*Math.sin(n*2),-.125,.099,.108,.095,hair,'mat',.046)
     }else if(j===4){
       box(0,.313,0,.354,.18,.333,'#b03640','mat',.065);
       box(0,.248,0,.372,.066,.36,'#dc414b','mat',.019)
     }else{
       box(.065,.257,-.097,.233,.126,.16,hair,'mat',.048)
     }
   });
   part('sombra',()=>tilt(0,0,0,-PI/2,()=>o.xy(0,0,0,1.1,.84,K,'sombra')));
   if(!staff){
     part('cejas',()=>{for(let d of [-1,1])box(d*.067,.179,-.141,.054,.013,.012,local?'#903e63':hair,'mat',.005)});
   }
   if(!staff&&!local){
     part('enojo',()=>{
       for(let d of [-1,1]){
         beam([d*.025,.159,-.151],[d*.103,.193,-.145],.019,.016,hair,'mat');
         box(d*.095,.094,-.144,.042,.016,.005,'#d5684c','mat',.002)
       }
       box(0,.058,-.146,.085,.047,.009,'#6c2c27','mat',.004);
       box(0,.072,-.152,.071,.012,.006,I,'mat',.002)
     });
     part('bulto',()=>{
       box(0,0,0,.392,.218,.289,'#cf965e','kraft',.007);
       box(0,.11,0,.39,.003,.045,P,'satin');
       sign('logo_tinta',0,.003,-.146,.209,PI,.041)
     });
     part('ticket',()=>{
       box(0,0,0,.086,.124,.005,I);
       box(0,.034,0,.084,.017,.008,A);
       for(let n=0;n<3;n++)box(0,.01-n*.015,0,.051,.005,.008,K)
     })
   }
   for(let d of [-1,1]){
     part('muslo'+d,()=>{
       box(0,-.193,0,.185,.44,.222,pants,'mat',.04);
       if(j===20||j===21){
         box(d*.093,-.241,0,.067,.177,.163,shirt,'mat',.015);
         box(d*.124,-.194,0,.013,.022,.141,accent,'mat',.005);
         box(0,-.135,0,.191,.04,.224,sole,'mat',.012)
       }
     });
     part('pierna'+d,()=>{box(0,-.168,0,.16,.403,.186,pants,'mat',.036)});
     part('pie'+d,()=>{
       box(0,-.025,-.048,.183,.139,.303,staff?sole:hair,'mat',.043);
       box(0,-.083,-.048,.189,.043,.319,staff?'#375067':I,'mat',.017);
       box(0,.009,-.122,.142,.038,.051,accent,'mat',.013)
     });
     part('brazo'+d,()=>{
       box(0,-.113,0,.157,.287,.174,shirt,'mat',.047);
       box(0,-.225,0,.161,.035,.175,accent,'mat',.013);
       box(0,-.278,0,.119,.136,.131,skin,'mat',.031)
     });
     part('codo'+d,()=>{
       box(0,-.136,0,.113,.337,.123,skin,'mat',.041);
       if(j>=18){
         box(0,-.127,0,.125,.289,.135,shirt,'mat',.032);
         box(0,-.232,0,.132,.021,.141,accent,'mat',.009)
       }
       if(staff){
         box(0,-.239,0,.127,.126,.134,glove,'mat',.022);
         box(0,-.204,0,.132,.025,.14,A,'mat',.011)
       }
     });
     part('mano'+d,()=>mano(d,staff?glove:skin));
     if(j===0)actor('primera'+d,()=>{
       mano(d,glove,true);
       box(0,-.038,.12,.131,.136,.167,glove,'mat',.025);
       box(0,-.042,.181,.141,.153,.026,A,'mat',.008);
       tilt(0,-.147,.281,.59,()=>box(0,0,0,.146,.158,.261,P,'mat',.031))
     }).radius=2
   }
 }
 });
 // Cinemática de dos tramos. El pie sigue el suelo, la mano sigue el bulto.
 // El eje local de cada hueso es -Y, después se aplican alabeo y cabeceo.
 const {sin,cos,hypot,PI,atan2}=Math,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
 const plus=(p,q,f=1)=>p.map((x,k)=>x+f*q[k]);
 const mix=(p,q,f)=>p.map((x,k)=>x+(q[k]-x)*f);
 // Cancha de lanzamientos · 36 % de extensión y 64 % de retirada.
 // Usar segundos de pantalla incluso si la jornada va a media velocidad.
 function gestoTiro(seconds){
   const t=seconds/.31;
   if(t<0||t>=1-1e-9)return null;
   const smooth=u=>{u=clamp(u);return u*u*(3-2*u)};
   return {extend:smooth(t/.36),back:smooth((t-.36)/.64)}
 }
 function bend(a,b,L1,L2,guide){
   const v=plus(b,a,-1),r=Math.max(.001,hypot(...v)),n=v.map(x=>x/r);
   const proj=n.reduce((u,x,k)=>u+x*guide[k],0),axis=plus(guide,n,-proj);
   const m=clamp((r*r+L1*L1-L2*L2)/(2*r),0,L1);
   return plus(plus(a,n,m),axis,Math.sqrt(Math.max(0,L1*L1-m*m))/Math.max(.0001,hypot(...axis)))
 }
 function persona(O,key,p,state,dt){
   const {actors:a,pose}=O,staff=key.startsWith('colega'),phase=p.phase||0,m=p.walk||0;
   const x=p.x,y=p.y||0,z=p.z,r=p.yaw,c=cos(r),s=sin(r),time=O.frame/60+(p.seed||0);
   const bob=.032*m*Math.cos(2*phase),breath=.006*sin(time*3.1);
   const cargo=state.box,grip=p.grip??(cargo?1:0),sway=.025*m*cos(phase);
   const sit=p.sit||0;
   const lean=grip*.064+.052*m+.052*sit,hip=.867+bob-.019*m-.023*grip-.324*sit;
   const lift=hip+breath;
   const world=([u,v,w])=>[x+u*c+w*s,y+v,z-u*s+w*c];
   const put=(id,v,pitch=0,roll=0,yaw=0,size=1)=>{
     const o=a[key+id];pose(o,...world(v),r+yaw);o.pitch=pitch;o.roll=roll;o.size=size;return o
   };
   function bone(k,u,v,len){
     const [i,j,h]=plus(v,u,-1),L=hypot(i,j,h);
     put(k,u,atan2(-h,-j),Math.asin(clamp(i/Math.max(.001,L),-1,1)),0,L/len)
   }
   const twist=.12*m*sin(phase)*(1-grip*.79);
   put('',[sway,lift,0],-lean,-sway*.8,twist);
   const head=[[1.4*sway,lift+.589,-lean*.6],clamp((p.pitch||0)*.48,-.5,.48)+.031*sin(3*time)+.024*m*cos(phase*2),-.02*sin(time*2),-.37*twist+.079*sin(1.67*time)+(p.lookYaw||0)];
   put('cabeza',...head);
   if(!staff)put(state.angry?'enojo':'cejas',...head);
   put('sombra',[0,.013,0]);
   // Pose visual independiente del actor que sigue resolviendo carga y gestos.
   const manos={};
   const oficio=staff?'operador':key===librera?'libreria':undefined;
   a[key].npc22={x,y,z,r,time,cycle:phase/(2*PI),walk:m,sit,manos,oficio,
     forward:p.forward,side:p.side,run:p.run,carga:grip,pitch:p.pitch,look:p.lookYaw,
     emote:staff?state.emote:null,apariencia:state.apariencia,
     ...state.especial22&&{especial22:state.especial22,prop22:state.prop22,elapsed22:state.elapsed22},
     base:state.base,variante:state.variante,talk:state.hablando||state.angry?1:0,
     mood:state.angry||state.molesto?[0,1,0]:state.receipt!=null?[1,0,0]:[.18,0,0]};
   const pull=state.cargaTiro||0;
   let center=[sway*.77,1.119+.71*(lift-.84)-.058*(1-grip)-.069*sit-.025*pull,-.414+.022*sin(phase)*m+.112*sit+.068*pull];
   if(state.center)center=state.center;
   if(cargo){
     if(state.prop)state.prop(world(center),r);
     else if(staff){
       const o=a['c'+cargo.j];
       pose(o,...world([center[0],center[1]-cargo.h*.5,center[2]]),r);
       o.pitch=0;o.hand=false
     }else if(state.packPerson){
       if(state.atDesk){center[1]=1.082;center[2]=-.628}
       a[key].payload={world,center,r}
     }else put('bulto',center)
   }
   if(!staff&&state.apoyo22)a[key].npc22.apoyo={center,...state.apoyo22};
   for(const d of [-1,1]){
     const step=phase+(d<0?PI:0),u=sin(step),up=Math.max(0,cos(step))*m;
     const stride=u*m*(.292+.103*(p.run||0)),side=p.side||0,forward=p.forward??1;
     const base=[d*.106+sway,hip,.013],ankle=[d*.116+side*stride,.104+up*(.116+.085*(p.run||0)),-stride*forward-.391*sit];
     const knee=bend(base,ankle,.403,.382,[0,.1,-1]);
     bone('muslo'+d,base,knee,.403);bone('pierna'+d,knee,ankle,.382);
     put('pie'+d,ankle,.39*u*up,0,-d*.065);
     const arm=[sway+d*.232,lift+.46,-.46*lean-twist*d*.23];
     const arc=-u*m*(.52+.32*(p.run||0)),elbow=[arm[0]+d*.059,arm[1]-.301*cos(arc),arm[2]-.301*sin(arc)];
     const fore=arc+.265+m*.189+.49*(p.run||0);
     let hand=[elbow[0]-.008*d,elbow[1]-.308*cos(fore),elbow[2]-.308*sin(fore)];
     if(!staff&&state.angry&&d===1){
       const strike=Math.pow((1+sin(time*10))*.5,4);
       hand=[.239,1.457+.08*sin(5*time),-.374-.236*strike]
     }else if(!staff&&d===-1&&state.receipt!=null){
       const reach=state.receipt;
       hand=[-.18,.99+.147*reach,-.30-.323*reach]
     }else if(!staff&&d===-1&&!cargo&&!state.empty){
       hand=[-.208,1.143+.033*sin(time*4)-sit*.381,-.371];put('ticket',[hand[0],hand[1]+.074,hand[2]],-.25,-.12)
     }else if(staff&&(d===1?state.held:state.offhand))hand=[d*.217,1.184+.017*sin(time*4),-.394];
     if(grip>0)hand=mix(hand,[center[0]+d*((cargo?.w||.392)*.5+.040),center[1]-.037,center[2]+.014],grip);
     if(state.reach&&d===1)hand=mix(hand,state.reach,state.extend);
     let gesture=state.hands?.(d);
     if(state.empuje&&!gesture){
       const {extend,back,width,pull}=state.empuje;
       const pos=[d*(width/2+.04+.095*extend),1.082-.025*pull+.156*extend,-.40+.068*pull-.21*extend];
       gesture={pos:mix(pos,hand,back),pitch:(-.054+.82*extend)*(1-back)+(fore-PI/2)*back,
         roll:d*.97*extend*(1-back),yaw:-d*.10*extend*(1-back)}
     }
     if(gesture)hand=gesture.pos;
     const mid=bend(arm,hand,.303,.31,[.42*d,-.82,1]);
     bone('brazo'+d,arm,mid,.303);bone('codo'+d,mid,hand,.31);
     const relaxed=staff?!(d===1?state.held:state.offhand):state.empty||d===1&&!state.angry;
     const palm=(relaxed?fore-PI/2:.21)*(1-grip)-.054*grip;
     put('mano'+d,hand,gesture?.pitch??palm,gesture?.roll||0,gesture?.yaw||0);
     if(grip||gesture||staff&&d===-1&&state.offhand||d===1&&(state.reach||state.angry||staff&&state.held)||
        !staff&&d===-1&&(state.receipt!=null||!cargo&&!state.empty))
       manos[d]={pos:hand,pitch:gesture?.pitch??palm,roll:gesture?.roll,yaw:gesture?.yaw}
   }
 }
 // Lía comparte la postura, la mirada, la cinemática y las sombras de persona().
 // Su puesto es fijo, no se le asigna turno, encomienda ni número de cliente.
 QX.libreraNPC=function(O,sim){
   const {desk:x,counter,door}=QX.libreria,z=counter[2]-.309;
   const p={x,z,seed:2.3},idle=atan2(door-x,-15.35-z);
   const smooth=u=>{u=clamp(u);return u*u*(3-2*u)};
   const bones=Object.values(O.actors).filter(b=>b.key.startsWith(librera));
   let look=idle,shown=false;
   return function(dt,elapsed=0){
     const a=sim.player,dx=a.x-x,dz=a.z-z;
     if(dx*dx+dz*dz>22*22){
       if(shown)for(const b of bones)b.visible=false;
       shown=false;look=idle;return
     }
     shown=true;
     const attentiveness=smooth((dz+1.2)/1.7)*smooth((7-hypot(dx,dz))/3);
     const target=clamp(atan2(dx,Math.max(.27,dz)),-1.25,1.25);
     look+=(idle+(target-idle)*attentiveness-look)*(1-Math.exp(-12*dt));
     const turn=.21*look,c=cos(turn),s=sin(turn);
     p.yaw=PI+turn;
     p.lookYaw=look-turn;
     // Solo saluda cuando se activa su bienvenida. Al terminar apoya ambas manos.
     const t=sim.reducirMovimiento?0:elapsed;
     const wave=smooth(t/.38)*smooth((1.93-t)/.45);
     p.pitch=-.19*wave*sin(PI*clamp((t-.21)/.75));
     persona(O,librera,p,{empty:true,hablando:wave>.25,hands(d){
       // La mano opuesta a la puerta deja la cara despejada al entrar.
       const u=d===(door<x?-1:1)?wave:0;
       // Invertir el giro del cuerpo mantiene las manos fijas sobre la madera.
       const rest=[d*.159*c+.439*s,counter[4]+.062,d*.159*s-.439*c];
       const hi=[d*(.39+.064*sin(t*10)),1.541+.017*sin(t*5),-.275];
       return {pos:mix(rest,hi,u),pitch:-.19+1.72*u,
         roll:d*(PI/2+.21*u*sin(t*10)),yaw:(d*.18-turn)*(1-u)};
     }},dt)
   }
 };
 function caminar(p,dx,dz,dt){
   if(dt<=0)return;
   const step=hypot(dx,dz),speed=step/dt,run=clamp((speed-1.9)/1.8);
   const f=1-Math.exp(-dt*15);
   p.run=(p.run||0)*(1-f)+run*f;
   p.walk=(p.walk||0)*(1-f)+clamp(speed/1.46)*f;
   if(step>.0001){
     p.phase=((p.phase||0)+step*2*PI/(1.25+.62*run))%(2*PI);
     p.side=(dx*cos(p.yaw)-dz*sin(p.yaw))/step;
     p.forward=(-dx*sin(p.yaw)-dz*cos(p.yaw))/step
   }
 }
 // La posición del compañero llega por lotes, mientras el dibujo sigue a
 // 30 o 60 Hz. Interpolar las muestras antes de calcular la zancada evita
 // convertir cada paquete en una arrancada. El servidor conserva el control.
 const giro=(a,b)=>atan2(sin(b-a),cos(b-a));
 function recorridoRemoto(){
   const samples=[];
   let delay=6,cursor=-Infinity;
   function record(t,p){
     const last=samples.at(-1),gap=last?t-last.t:0;
     const reset=!last||gap>30||hypot(p.x-last.x,p.y-last.y,p.z-last.z)>2.4;
     if(reset){samples.length=0;delay=6;cursor=-Infinity}
     else if(!gap)samples.pop();
     else delay=clamp(Math.max(gap+1,delay-.2),6,13);
     const {x,y,z,yaw,pitch}=p;
     samples.push({t,x,y,z,yaw,pitch});
     if(samples.length>20)samples.shift();
     return reset
   }
   function read(t){
     cursor=Math.max(cursor,t-delay);
     while(samples.length>1&&samples[1].t<=cursor)samples.shift();
     const [a,b]=samples;
     if(!b||cursor<=a.t)return a;
     const u=(cursor-a.t)/(b.t-a.t);
     return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,z:a.z+(b.z-a.z)*u,
       pitch:a.pitch+(b.pitch-a.pitch)*u,yaw:a.yaw+giro(a.yaw,b.yaw)*u}
   }
   return {record,read}
 }
 // En el canal directo cada muestra representa un paso de física (1/60 s).
 // Reproducir el camino ya validado, sin proyectarlo más allá del último
 // punto. El margen crece si falta una entrega y se reduce al estabilizarse.
 function recorridoDirecto(t,p){
   const points=[p];
   let cursor=0,last=t,margin=2.5,arrival=t;
   function append(now,steps){
     if(now-arrival>15&&points.length===1)margin=2.5;
     else if(points.length===1)margin=Math.min(5,margin+.5);
     else margin=Math.max(2.5,margin-.035);
     arrival=now;
     for(const [x,y,z,yaw,pitch] of steps)points.push({x,y,z,yaw,pitch});
     // Una pestaña suspendida no debe reproducir segundos de retraso.
     if(points.length>16){points.splice(0,points.length-4);cursor=0}
   }
   function matches(p){
     const q=points.at(-1);
     return p.x===q.x&&p.z===q.z&&p.y===q.y&&p.yaw===q.yaw&&p.pitch===q.pitch
   }
   function read(now){
     const dt=Math.max(0,now-last);last=now;
     const buffered=points.length-1-cursor;
     if(!buffered)return points[0];
     const rate=now-arrival>4?1:clamp(1+(buffered-margin-1)*.065,.8,1.35);
     cursor+=dt*rate;
     while(cursor>=1&&points.length>1){points.shift();cursor--}
     if(points.length===1){cursor=0;return points[0]}
     const [a,b]=points,u=cursor;
     return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,z:a.z+(b.z-a.z)*u,
       pitch:a.pitch+(b.pitch-a.pitch)*u,yaw:a.yaw+giro(a.yaw,b.yaw)*u}
   }
   return {read,append,matches}
 }
 function publico(O,sim){
   let people=new Map(),day=-1,walker=null;
   // La caja permanece en las manos del remitente hasta llegar a su ventanilla.
   sim.enMeson=o=>{
     if(o.arrived!=null)return o.arrived;
     const p=people.get(o.no);
     return !!(p&&p.t.code===o.code&&p.win===o.win&&!p.queue.length)
   };
   // Un vecino se detiene frente al vidrio en el instante en que evalúa el local.
   // En la primera visita el quinto cliente aún no llegó. En la segunda el
   // primero ya salió. Nunca se reemplaza a alguien que esté haciendo la fila.
   function paseo(s,dt){
     if(s.practice||s.phase!=='live')return;
     const n=QX.paseos10.findIndex(t=>Math.abs(s.t-t)<15500);
     if(n<0){walker=null;return}
     const seed=((n?0:4)+s.day*2)%5,key='publico'+(seed+1);
     if(Array.from(people.values()).some(p=>p.k===key))return;
     const time=(s.t-QX.paseos10[n])*.001,dir=n?-1:1;
     const pos=10.2+dir*Math.sign(time)*Math.max(0,Math.abs(time)-1.25)*1.52;
     if(!walker||walker.k!==key||Math.abs(walker.x-pos)>1.8)walker={k:key,x:pos,z:-2.56,yaw:-dir*PI/2,seed};
     const face=clamp((1.82-Math.abs(time))/.57),dx=(pos-walker.x)*(1-Math.exp(-16*dt));
     walker.x+=dx;walker.yaw=-dir*PI/2*(1+face);
     caminar(walker,dx,0,dt);
     if(hypot(sim.player.x-walker.x,sim.player.z-walker.z)>.5)persona(O,key,walker,{},dt)
   }
   function salir(p,box){
     p.leaving=true;p.hasBox=box;
     p.queue=[[p.x,1.42],[1.36,1.42],[1.36,-1.87],[-1.2,-2.42]]
   }
   // Resolver los giros en pasos de simulación para que la ruta sea
   // la misma aunque un cuadro abarque varios pasos o se repinte en pausa.
   function avanzar(p,t){
     const goal=p.queue[0],dx=goal?goal[0]-p.x:0,dz=goal?goal[1]-p.z:0;
     const d=hypot(dx,dz),speed=p.leaving?1.82:t?.red?3.7:p.win?2.68:1.93;
     const factor=Math.min(1,speed/60/(d||1));
     p.x+=dx*factor;p.z+=dz*factor;
     if(goal&&d<=speed/60)p.queue.shift();
     const dir=d>.0001?atan2(-dx,-dz):PI;
     p.yaw+=giro(p.yaw,dir)*(1-Math.exp(-13/60));
     caminar(p,dx*factor,dz*factor,1/60);
     if(p.delivery&&!p.queue.length){
       p.hasBox=true;
       if(--p.delivery===0)salir(p,true)
     }
   }
   return (s,dt)=>{
     if(day!==s.lot||s.locked){people.clear();day=s.lot}
     const active=new Map(s.list.map(o=>[o.no,o]));
     for(let t of s.list)if(!people.has(t.no)){
       const n=Number(t.no.slice(1)),seed=(n-24+7+s.day*2)%7;
       const k='publico'+(1+seed);
       const fromStreet=!t.red;
       people.set(t.no,{k,x:16.84,z:fromStreet?-1.61:1.38,yaw:PI,seed,queue:[],t})
     }
     for(let [no,p] of people){
       const t=active.get(no);
       if(!t&&!p.leaving&&!p.delivery){
         const served=s.events.some(e=>e.kind==='atendido'&&e.code===p.t.code);
         // Una entrega rápida puede confirmarse mientras el cliente aún
         // viene por el pasillo. Recoge la encomienda en 01 antes de salir.
         if(p.t.type==='retiro'&&served){
           if(!p.win){
             const x=QX.sitios.v1.x;
             p.queue=[[p.x,1.83],[x,1.83],[x,3.32]];p.win=1
           }
           if(p.queue.length)p.delivery=9;else salir(p,true)
         }else salir(p,p.t.type==='envio'&&!served&&p.t.waiting)
       }else if(t){
         if(t.win!==p.win){
           const pos=t.win?QX.sitios['v'+t.win]:null;
           const tx=pos?pos.x:(t.type==='retiro'?4.98:14.62)-.65*(p.seed%3);
           p.queue=[...(p.z<.92?[[16.84,1.55]]:[]),[p.x,1.83],[tx,1.83],[tx,pos?3.32:2.29]];
           if(pos&&p.win===0&&Math.abs(p.x-tx)<2.1&&p.z>1.82)p.queue=[[tx,3.32]];
           p.win=t.win
         }
         p.t=t;p.hasBox=t.type==='envio'&&t.waiting
       }
       for(let n=Math.round(60*dt);n>0;n--)avanzar(p,t);
       if(!p.queue.length&&p.leaving){people.delete(no);continue}
       if(hypot(sim.player.x-p.x,sim.player.z-p.z)>.47)
         persona(O,p.k,p,{...QX.clientes22?.apariencia(p.t),box:p.hasBox?{w:.392}:null,angry:t?.red&&!p.queue.length},dt)
     }
     paseo(s,dt);
     for(let door of sim.scene.puertas)if(door.id==='entrada'||door.id==='salida'){
       const near=Array.from(people.values()).some(p=>Math.abs(p.x-door.x)<.79&&p.z<1.85&&p.z>-1.99);
       door.visitor=!s.locked&&near;door.open=!s.locked&&(near||!!s.doors[door.id])
     }
   }
 }
 // Tránsito ambiental independiente de los turnos. Las rutas entran por
 // el centro de ambas vitrinas y se detienen delante de los productos.
 function barrio(O,sim){
   const {actors:a,pose}=O,tracked=new Map(),cartel=QX.sitios.cartel;
   const routes=[
     [[-8,-2.74],[9.88,-2.74,2.6],[22,-2.74,1]],
     [[23,-1.37],[12.85,-1.37,2],[-7,-1.37,3]],
     [[-7,-11.82],[5.82,-11.82],[5.82,-19.89,5.2],[6.31,-14.53],[6.31,-10.76],[-7,-10.76]],
     [[17.08,-2.95],[17.08,-13.85],[16.57,-16.84],[16.57,-20.27,4.4],[17.11,-17.01],[16.18,-14.27],[16.18,-3.00],[17.08,-2.95]],
     [[-8,-14.46],[8.78,-14.46,3.4],[24,-14.46,1]]
   ].map((points,j)=>{
     const f=QX.local.frente;
     if(f){
       if(j===0)points=[[-8,-2.31],[9.88,-2.31,2.7],[22,-2.31,1]];
       if(j===1)points=[[23,-1.96],[13.86,-1.96,2],[-7,-1.96,3]];
       if(j===2)points=points.map(([x,z,t])=>[x<0?x:x+QX.local.juguetes,z,t]);
       if(j===3){const x=QX.tienda.center,c=QX.local.cebra;points=[[c,-3.99],[c,-13.98],[x,-13.98],[x,-20.27,4.4],[x,-14.31],[c,-14.31],[c,-3.99]]}
     }
     let t=0;
     const parts=points.slice(1).map(([x,z,wait=0],n)=>{
       const [fromX,fromZ]=points[n],d=hypot(x-fromX,z-fromZ)/(1.27+.094*j);
       const v={start:t,d,fromX,fromZ,x,z,end:t+d+wait};t=v.end;return v
     });
     return {parts,t}
   });
   function human(key,x,z,yaw,sit,state,dt,seed){
     let p=tracked.get(key);
     if(!p||hypot(x-p.x,z-p.z)>1.6){
       p={x,z,yaw,sit,seed};tracked.set(key,p)
     }
     const f=1-Math.exp(-dt*18),dx=(x-p.x)*f,dz=(z-p.z)*f;
     p.x+=dx;p.z+=dz;p.yaw+=giro(p.yaw,yaw)*f;p.sit+=(sit-p.sit)*f;
     caminar(p,dx,dz,dt);
     if(hypot(sim.player.x-p.x,sim.player.z-p.z)>.45)persona(O,key,p,state,dt)
   }
   function street(dt){
     routes.forEach(({parts,t},j)=>{
       const time=(O.frame/60+QX.local.i*(j+1)*2.9+[6.2,4.4,12.6,1,8.4][j])%t;
       const u=parts.find(q=>time<q.end)||parts.at(-1),f=clamp((time-u.start)/u.d);
       const dx=u.x-u.fromX,dz=u.z-u.fromZ;
       const yaw=f<1?atan2(-dx,-dz):j<2?PI:0;
       human('publico'+(13+(j+QX.local.i)%5),u.fromX+dx*f,u.fromZ+dz*f,yaw,0,{empty:true},dt,8+j)
     })
   }
   const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
   const prehension=(pos,yaw,pitch=0)=>{
     const arm=a.primera1;
     pose(arm,...pos,yaw);arm.hand=true;arm.pitch=pitch
   };
   function print(pos,yaw,pitch,held){
     const v=a.recibo13;pose(v,...pos,yaw);v.pitch=pitch;v.roll=0;v.hand=held
   }
   // La pinza 2.0 y la hoja comparten el origen del papel, la base YXZ y
   // la capa de profundidad. Ningún desplazamiento depende del norte del mapa.
   function sujetarPapel(pos,yaw,pitch,held,soltar=null){
     const arm=a.primera1;
     pose(arm,...pos,yaw);arm.pitch=pitch;arm.roll=0;arm.hand=held;
     arm.papel20=true;arm.soltarPapel20=soltar??0;
     if(soltar==null)print(pos,yaw,pitch,held)
   }
   let lastLot,desde;
   return (s,dt,view)=>{
     if(s.lot!==lastLot){tracked.clear();lastLot=s.lot;desde=null}
     const now=O.visualMs;
     const {flip,people,handOff}=s.shift,me=s.players[s.i];
     const [cam,yaw,pitch]=view||[sim.camera(),sim.player.yaw,sim.player.pitch];
     const cy=cos(yaw),sy=sin(yaw);
     const relative=(x,y,z)=>[cam[0]+x*cy+(y*sin(pitch)+z*cos(pitch))*sy,
       cam[1]+y*cos(pitch)-z*sin(pitch),cam[2]-x*sy+(y*sin(pitch)+z*cos(pitch))*cy];
     const {x,y,z}=cartel;
     pose(a.soporte13,x,y,z);
     const progress=flip?clamp((now-flip.at)/860):0;
     const angle=flip?(flip.open?0:PI)+PI*smooth((progress-.18)/.60):0;
     pose(a.cartel13,x,y,z,angle);
     if(flip?.i===s.i&&progress<1&&!O.hand&&!O.paper){
       const reach=smooth(progress/.22)*smooth((1-progress)/.23);
       const side=flip.open?-1:1;
       const grip=[x+side*.35*cos(angle),y-.097,z-side*.35*sin(angle)+.085];
       prehension(mix(relative(.29,-.43,-.38),grip,reach),yaw,.13*(1-reach))
     }
     street(dt);
     const handTime=handOff?(now-handOff.at)/1000:2;
     let receptor;
     for(const p of people){
       const held=handOff?.no===p.no;
       const phase=held?handTime:2;
       const state={base:p.base,variante:p.variante,hablando:p.step==='atencion'||p.receipt,
         molesto:p.step==='atencion'&&s.list.some(o=>o.no===p.no&&o.red),box:p.box?{w:.392}:null,empty:!p.box&&!p.ticket&&!p.receipt,
         receipt:p.receipt?smooth(phase/.41)*smooth((1.07-phase)/.44):null};
       const request=s.list.find(o=>o.no===p.no&&o.pack);
       if(request){
         const pkg=request.pack,offset=pkg.inside+Number(s.players.some(w=>w.bundle?.code===request.code&&w.bundle.what==='item'));
         const remaining=pkg.items.slice(offset);
         if(remaining.length){
           state.box={w:remaining.length===2?.326:QX.embalaje.goods[remaining[0]].w};
           state.packPerson=true;state.atDesk=p.step==='atencion';
           if(Number.isInteger(pkg.articulos22?.[offset]))
             state.apoyo22={separacion:remaining.length===2?.094:Math.min(.085,state.box.w*.28),bajar:.076}
         }
       }
       if(p.especial22){
         // El objeto del invitado se mueve con sus manos hasta que un operador lo toma.
         state.especial22=p.especial22;
         state.prop22=!!state.box;
         state.elapsed22=p.presentado22==null?-1:(now-p.presentado22)/1000;
         state.box=null;state.empty=!p.receipt
       }
       const key='publico'+p.style;
       human(key,p.x,p.z,p.yaw,p.sit,state,dt,p.style);
       if(p.receipt){
         const v=a[key+'mano-1'];
         if(v.visible){
           // El cliente sujeta el otro borde. Las dos poses coinciden al
           // transferir la hoja, incluso si el cliente aún se está girando.
           const pos=[v.tx-.061*v.cos-.045*v.sin,v.door.y+.054,v.tz+.061*v.sin-.045*v.cos];
           const r=atan2(-v.sin,-v.cos);
           const paper=a[key+'ticket'];
           if(held)receptor={pos,yaw:r,paper};
           if(phase>=.53){
             pose(paper,...pos,r);paper.pitch=-.11;paper.roll=0;paper.size=1.75
           }
         }
       }
     }
     a.recibo13.visible=false;
     const giving=handOff?.i===s.i&&handTime<1&&!me.receipt&&!me.label16;
     if(!giving)desde=null;
     if(me.label16){
       const q=O.preview?.label,u=q?clamp((O.frame-O.preview.at)/16):0;
       const pos=relative(.22,-.20,-.5);
       sujetarPapel(q?mix(pos,[q.x,q.y+q.h+.01,q.z],u):pos,yaw,pitch-.24,u<.25)
     }
     else if(me.receipt)sujetarPapel(relative(.159,-.103,-.47),yaw,pitch+.165,true);
     else if(giving&&!O.hand&&!O.paper&&!O.releasing&&!me.bundle&&!me.life?.held){
       a.primera1.entrega22=true;
       // Una vez confirmada la entrega, partir de una sola pose evita que
       // un giro que cruza ±π invierta el recorrido a mitad de la animación.
       if(!desde||desde.at!==handOff.at||desde.i!==s.i)
         desde={at:handOff.at,i:s.i,pos:relative(.159,-.103,-.47),yaw,pitch:pitch+.165};
       const u=clamp(handTime),reach=smooth(u/.53),back=smooth((u-.54)/.43);
       const v=QX.sitios['v'+handOff.win];
       const end=receptor||{pos:[v.x+.241,1.191,3.868],yaw:0};
       if(u>=.53)desde.contacto??=end;
       const target=desde.contacto||end;
       const point=mix(desde.pos,target.pos,reach);
       point[1]+=.056*sin(PI*reach);
       desde.rumbo??=desde.yaw;
       desde.rumbo+=giro(desde.rumbo,target.yaw);
       const angle=desde.yaw+(desde.rumbo-desde.yaw)*reach;
       const tilt=desde.pitch*(1-reach)-.11*reach;
       sujetarPapel(mix(point,relative(.29,-.42,-.41),back),angle,
         tilt+(pitch-tilt)*back,u<.31||u>.8,u<.53?null:smooth((u-.53)/.105))
     }else if((s.players[1-s.i]?.receipt||s.players[1-s.i]?.label16)&&a.colegamano1.visible){
       const v=a.colegamano1;
       print([v.tx-.061*v.cos-.03*v.sin,v.door.y+.054,v.tz+.061*v.sin-.03*v.cos],atan2(v.sin,v.cos),.12,false)
     }
     // Mantener el mismo modelo, tamaño y folio al cambiar de dueño.
     // El ticket sencillo queda de respaldo si se emite otra hoja.
     if(receptor&&handTime>=.53&&!a.recibo13.visible){
       receptor.paper.visible=false;
       print(receptor.pos,receptor.yaw,-.11,false)
     }
     for(const door of sim.scene.puertas)if(QX.puertaPublica(door.id)){
       const near=people.some(p=>Math.abs(p.x-door.x)<.79&&p.z<1.85&&p.z>-1.99);
       door.visitor=!s.locked&&near;door.open=!s.locked&&(near||!!s.doors[door.id])
     }
   }
 }
 function lamp(o,s){
   const {pose,actors}=o,up=s?.truck==='listo',dur=o.rules.maniobraS*1000,open=o.rules.portonS*1000;
   const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x);
   const t=up?dur:s?.truck==='entrando'?o.visualMs-s.truckAt:s?.truck==='saliendo'?dur-o.visualMs+s.truckAt:0;
   pose(actors.porton,0,4.4*ease(clamp(t/open)),0);actors.porton.visible=t<open;
   pose(actors.camion,0,0,-16*(1-ease(clamp((t-open)/(dur-open)))));actors.camion.visible=t>=open;
   const yard=QX.patio,offset=actors.camion.tz,visible=actors.camion.visible;
   const elapsed=o.frame-(o.patioFrame??o.frame);o.patioFrame=o.frame;
   const target=up&&(o.preview?.truck??s.doors.furgon)?1:0;
   o.patioOpen=(o.patioOpen||0)+Math.sign(target-(o.patioOpen||0))*Math.min(Math.abs(target-(o.patioOpen||0)),Math.max(0,elapsed)/38);
   for(const d of [-1,1]){
     const v=actors['portacarga'+d];pose(v,yard.x+1.138*d,yard.deck,yard.rear+offset,d*o.patioOpen*2.61);v.visible=visible
   }
   pose(actors.rampaPatio,yard.x,yard.deck,yard.rear);actors.rampaPatio.visible=up;
   for(let n=0;n<3;n++)actors['estiba'+n].copies.length=0;
   if(visible)for(const b of s?.cargo||[]){
     const m=yard.slots[b.k],v={door:{},radius:.65};pose(v,m.x,b.y,m.z+offset,m.rot);actors['estiba'+b.size].copies.push(v)
   }
   const scan=s?.players.some(p=>yard.nearScanner(p.id===s.i?o.simPlayer:p)&&s.boxes.some(b=>b.loc==='mano'+p.id));
   for(const [name,on] of [['verde',!scan],['roja',scan&&Math.floor(o.frame/15)%2===0]]){
     const v=actors['detector'+name];pose(v,yard.scanner,2.30,QX.planta.porche[3]+1.16);v.visible=on
   }
   actors.tablilla.visible=up&&s.boardOwner==null;
   pose(actors.ordenD1,19.17,1.155,5.6);actors.ordenD1.visible=actors.tablilla.visible;
 }
 // El tiempo de atención se congela al vaciar el hall. El reloj de operaciones
 // sigue avanzando para completar la puesta de sol mientras se carga el camión.
 QX.luzTurno=(s,rules)=>{
   if(!s||s.practice||s.phase==='prep')return [0,0,0];
   if(s.shift?.morning)return [0,0,0];
   const e=s.frenzy?Math.min(1,s.t/900000):s.shift?s.t/s.shift.end+Math.max(0,s.clock-s.shift.openAt-s.t)/8000:s.clock/(rules.finAdmisionS*1000);
   const smooth=x=>{const v=clamp(x);return v*v*(3-2*v)};
   const night=smooth((e-.78)/.24);
   return [smooth((e-.46)/.32)*(1-night),night,s.locked?1:0]
 };
 // Las vistas de la jornada llegan cada 85 ms en individual, cada ~50 ms
 // en dividida y a intervalos variables en red. Solo el dibujo avanza entre
 // muestras. No completar operaciones, publicar estados ni mover el reloj real.
 function relojVisual(O){
   let last=0,sample=0,stamp=0,rate=0;
   O.visualMs=0;
   function sync(s,reset){
     const next=(s.phase==='live'||s.phase==='close')?(s.speed??1)*1000/60:0;
     const expected=O.visualMs+(O.frame-last)*rate;
     // Al reanudar o saltar una parte de la jornada ya no hay cuadros que recuperar.
     if(reset||!next||!rate||s.clock<stamp||s.clock-expected>120){
       O.visualMs=s.clock;last=sample=O.frame
     }
     if(s.clock!==stamp||rate!==next)sample=O.frame;
     stamp=s.clock;rate=next
   }
   function update(){
     const frame=O.frame,dt=Math.max(0,frame-last)*rate;last=frame;
     if(!dt)return;
     // Compensar el desfase poco a poco. Frenar tras 250 ms sin noticias,
     // sin retroceder por un paquete tardío o al repintar el mismo cuadro.
     const target=stamp+(frame-sample)*rate;
     const error=target-(O.visualMs+dt);
     const step=dt*(1+clamp(error/400,-.10,.10));
     O.visualMs+=Math.max(0,Math.min(step,stamp+15*rate-O.visualMs))
   }
   return {sync,update}
 }
 QX.proyectar=function(O,sim,rules){
   O.rules=rules;O.simPlayer=sim.player;
   const a=O.actors,pose=O.pose,station=QX.sitios;
   const equipment=QX.equipo21?.(O,sim);
   O.solid(.835,.91,5.35,1.41,.63);
   sim.extra=(x,z,y)=>blockBox(x,z)||QX.patio.blocked(O.estado,x,z)||QX.extra(O.estado?.upgrade==='mesa',x,z,y,O.estado?.facility)||
     (O.estado?.locked&&z<.3);
   function blockBox(x,z){
     if(!O.hand)return false;
     if(QX.patio.crossing(sim.player,x,z)){
       if(O.clock>=warningAt){warningAt=O.clock+90;sim.alertaDetector?.()}
       return true
     }
     if(!QX.pasoConCaja(sim.player,x,z))return false;
     // advance() busca el punto de contacto por bisección. Avisar una sola vez.
     if(O.clock>=warningAt){warningAt=O.clock+165;sim.alertaCaja?.(O.hand.code)}
     return true
   }
   let warningAt=0;
   let prev='',other=null,otherId='',lastTime=-1,track=null,remoteLabel=null;
   const crowd=publico(O,sim),street=barrio(O,sim),packing=QX.meson14?.(O,sim);
   const rig=Object.keys(a).filter(k=>/^(colega|publico|primera)/.test(k));
   const opening=QX.escaparate15?.(O,sim,packing,persona,rig);
   const clock=relojVisual(O),trips=[],tickets=[];
   const gestures=QX.gestos.playback(O);
   O.gesto=gestures.pose;
   // Los tránsitos de campaña solo proyectan poses. O.transitos pertenece
   // al banco libre y resuelve llegadas físicas por su cuenta.
   O.sampleView=()=>{
     clock.update();
     const now=O.visualMs;
     // El corte detiene los equipos. La jornada y los gestos manuales siguen.
     const machineTime=QX.energia?.off(O.estado)?O.estado.clock:now;
     for(const job of trips){
       job.age=clamp(machineTime-job.start,0,job.duration);
       O.animate(job)
     }
     for(const t of tickets){
       if(t.place==='imprimiendo')t.age=54*clamp(1-(t.until-machineTime)/(rules.impresionS*1000));
       if(t.place==='pegando')t.age=17*clamp(1-(t.until-now)/(rules.adhesionS*1000));
       if(t.place==='mano'&&t.source)t.age=clamp(O.frame-t.source.at,0,11);
       if(t.place==='pegando'&&t.previewAt!=null)t.age=Math.max(t.age,clamp(O.frame-t.previewAt,0,17))
     }
   };
   // El lanzamiento local sólo toma prestada la malla. La caja lógica
   // sigue en la mano hasta que el anfitrión acepta la orden.
   let shot=null,empuje=null,tiroAjeno=null;
   // Conservar cada agarre en coordenadas de cámara para poder girar o
   // caminar durante el empuje sin dejar las manos suspendidas en el mundo.
   function agarres([eye,yaw,pitch]){
     return [-1,1].map(d=>{
       const g=O.origin(a['primera'+d]);
       const [x,y,z]=plus(g.point,eye,-1),depth=-x*sin(yaw)-z*cos(yaw);
       return {side:x*cos(yaw)-z*sin(yaw),up:y*cos(pitch)-depth*sin(pitch),
         depth:depth*cos(pitch)+y*sin(pitch),yaw:giro(yaw,g.yaw),pitch:g.pitch-pitch}
     })
   }
   let ultimaVista;
   function release(c){
     const s=O.estado,q=O.hand,p=s.players[s.i];
     const b=q&&s.boxes.find(v=>v.uid===q.uid&&v.id===c.code&&v.loc==='mano'+s.i);
     // Tras confirmar un tiro, su caja ya puede continuar como cualquier
     // otro vuelo. No reservar los guantes hasta que toque el suelo.
     if(!b||O.anticipando||p.life.energy<QX.tiro.costo(c.fuerza)||p.impacto?.hasta>s.clock)return;
     const start={...sim.player,id:s.i};
     const f=QX.tiro.salida(sim,s,b,start,c.fuerza,QX.local.fondo);
     if(!f)return;
     const dx=-sin(start.yaw)*.52/6,dz=-cos(start.yaw)*.52/6;
     for(let n=0;n<6&&!f.hit;n++)QX.tiro.desplazar(sim,s,b,f,dx,0,dz,QX.local.fondo);
     const source=O.origin(a['c'+q.j]);
     const local=shot={q,b,f,source,x:f.x,z:f.z,confirmed:false};
     empuje={at:source.at,gloves:agarres(ultimaVista||[sim.camera(),start.yaw,start.pitch])};
     O.anticipando=q;O.dirty();
     return ()=>{
       if(shot!==local||shot.confirmed)return;
       // Rechazo sin cambiar el inventario, el desgaste o la energía.
       empuje=shot=O.anticipando=null;
       if(O.hand===q){
         const from=O.origin(a['c'+q.j]),cam=sim.camera();
         q.from=hypot(...from.point.map((x,i)=>x-cam[i]))<1.5?from.point:cam;
         q.grab=from;q.holdStart=O.frame
       }
       O.dirty()
     }
   }
   function reconcile(s,reset){
     if(!shot)return;
     const b=s.boxes.find(v=>v.uid===shot.b.uid);
     if(reset||!b||!['live','close'].includes(s.phase)){shot=O.anticipando=null;return}
     if(!shot.confirmed&&b.loc==='mano'+s.i)return; // respuesta anterior al tiro
     O.anticipando=null;
     if(!b.flight||b.flight.caida||b.flight.owner!==s.i){shot=null;return}
     // Recalcular desde la muestra real sin volver al inicio del arco.
     shot.confirmed=true;shot.f={...b.flight};shot.stopped=false;
   }
   function drawShot(s){
     const {q,b,f,source}=shot,v=a['c'+q.j];
     const elapsed=Math.max(0,O.frame-source.at),rate=(s.speed||1)*1000/60;
     // Completar el arco aunque falte la confirmación. El margen se agota
     // al tocar el suelo o al encontrar un jugador. No mover el reloj de sala.
     const goal=Math.min(1500,elapsed*rate);
     const peer=s.players[1-s.i];
     // No inventar la recepción ni atravesar al otro operador. Esperar
     // la decisión del servidor al entrar en su alcance.
     const near=()=>peer&&!f.hit&&!f.bounce&&Math.abs(peer.y-f.base)<=.2&&
       f.y-f.base-q.h/2<=1.78&&hypot(peer.x-f.x,peer.z-f.z)<=Math.max(q.w,q.d)/2+.48;
     while(!shot.stopped&&f.t-f.start+8<=goal&&!near()){
       QX.tiro.impulso(f);
       if(!QX.tiro.desplazar(sim,s,b,f,f.vx*.008,f.vy*.008,f.vz*.008,QX.local.fondo)){
         f.y=f.base+q.h/2;shot.stopped=true
       }
     }
     const turn=f.spin*(f.t-f.start)/1000,u=clamp(elapsed/5),w=u*u*(3-2*u);
     // La malla en primera persona sale algo más adelante que el centro
     // físico. Absorber esa diferencia por distancia, también en tiros suaves.
     const dx=-sin(f.yaw),dz=-cos(f.yaw),travel=hypot(f.x-shot.x,f.z-shot.z);
     const offset=(source.point[0]-shot.x)*dx+(source.point[2]-shot.z)*dz;
     const carry=f.hit?0:Math.max(0,offset)*clamp(1-travel/.62);
     const end=[f.x+dx*carry,f.y-q.h*.5,f.z+dz*carry];
     const pos=mix(source.point,end,w);
     if((carry||w<1)&&QX.tiro.bloqueado(sim,s,b,pos[0],pos[1]+q.h/2,pos[2],f.base,QX.local.fondo)){
       pos[0]=f.x;pos[1]=f.y-q.h/2;pos[2]=f.z
     }
     pose(v,...pos,source.yaw+giro(source.yaw,f.yaw+.29*turn)*w);
     v.pitch=source.pitch*(1-w)+turn*.56*w;v.roll=.32*sin(turn)*w;
     v.hand=elapsed<2&&!f.hit;
   }
   function dibujarEmpuje([eye,yaw,pitch]){
     const phase=gestoTiro((O.frame-empuje.at)/60);
     if(!phase||O.paper||O.hand&&!O.anticipando||O.preview||O.ocultarGesto){
       empuje=null;return
     }
     const {extend,back}=phase;
     const anchor=(side,up,depth)=>{
       const h=depth*cos(pitch)-up*sin(pitch);
       return [eye[0]+side*cos(yaw)-h*sin(yaw),eye[1]+depth*sin(pitch)+up*cos(pitch),
         eye[2]-side*sin(yaw)-h*cos(yaw)]
     };
     // La caja sale desde el agarre real. Los dedos se abren mientras el
     // paquete entra en vuelo, sin condicionar el gesto a que siga volando.
     for(const d of [-1,1]){
       const glove=a['primera'+d],g=empuje.gloves[d<0?0:1];
       const side=g.side*(1-extend)+d*(.30*extend+.11*back);
       const up=g.up*(1-extend)+(-.37+.156)*extend-.41*back;
       const pos=anchor(side,up,g.depth+.21*extend-.13*back);
       const angle=yaw+g.yaw*(1-extend)-d*.10*extend;
       pose(glove,...pos,angle);
       glove.pitch=pitch+g.pitch*(1-extend)+(.12+.82)*extend-.55*back;
       glove.roll=d*(.13+.97)*extend;glove.hand=true;
       glove.agarre21={tipo:'caja',pos,pitch:glove.pitch,yaw:angle,roll:glove.roll,
         apertura:extend,codo:anchor(d*.39,-.48,.30)}
     }
   }
   // El dibujo provisional nunca crea cuerpos ni transfiere el inventario.
   // La próxima vista confirmada conserva la fase de la animación.
   function clearPreview(){
     if(O.preview?.door)delete O.preview.door.preview;
     O.preview=null
   }
   function preview(c){
     const s=O.estado,{op,k,x,code}=c;
     if(!s||O.preview||O.anticipando)return;
     if(op==='emote')return gestures.preview(s,c.kind);
     const i=s.i,me=s.players[i],at=O.frame,p={at},h=O.hand;
     const q=O.boxes.find(v=>v&&v.code===(op==='paperDown'?O.paper?.q?.code:code));
     if(op==='door'){
       const door=sim.scene.puertas.find(d=>d.id===k);
       if(!door||s.locked&&QX.puertaPublica(k))return;
       p.door=door;door.preview=!!x
     }else if(op==='furgon'&&s.truck==='listo')p.truck=!!x;
     else if(op==='atrapar'&&!h&&q?.flight)p.catch=q;
     else if(op==='pack'||op==='reforzar'){
       const drawer=s.drawers?.[k];if(!drawer)return;
       const row=s.list.find(r=>r.code===code&&r.win===k);
       const pack=row?.pack&&{...row.pack,pours:[...row.pack.pours]};
       const players=s.players.slice(),player=players[i]={...me};
       const drawers={...s.drawers,[k]:{...drawer}};
       const copy={...s,players,drawers};
       const check=ok=>{if(!ok)throw Error('Paso no disponible')};
       if(op==='reforzar'){
         if(drawer.open){p.tape=true}
         else drawers[k]={open:true,at:s.clock}
       }else{
         try{
           QX.embalaje.command({s:copy,b:pack&&{id:code,loc:'turno',pack},p:player,w:k,x,
             near:()=>{},free:()=>check(!h&&!O.paper),check,log:()=>{},active:s.list})
         }catch{return}
       }
       p.pack={drawers,players,list:pack?s.list.map(r=>r===row?{...r,pack}:r):s.list};
       p.work={k,x,code,clock:s.clock}
     }else if(op==='attach16'&&q&&me.label16===code)p.label=q;
     else if((op==='take'||op==='handoff'&&k==='box')&&!h&&q&&!q.flight){
       const grab=O.origin(a['c'+q.j]);
       p.q=q;p.take={...q,grab,from:grab.point,holdStart:at}
     }else if(op==='desestibar'&&!h&&s.cargo?.some(b=>b.id===code))p.reach=true;
     else if(h&&['put','drop','estibar'].includes(op)){
       let target=station[k];
       if(op==='drop'){
         const base=s.boxes.find(b=>b.id===code&&b.floor);
         if(base)target={...base.floor,y:base.floor.y+QX.tamanos[base.size][2]};
         else if(QX.tiro.apoyo(sim,s,h,c.px,c.pz,sim.player.y,QX.local.fondo))
           target={x:c.px,y:sim.player.y,z:c.pz}
         else return
       }
       if(op==='estibar'){
         const m=QX.patio.slots[k];if(!m)return;
         target={...m,y:Math.max(m.y,...s.cargo.filter(b=>b.k===k).map(b=>b.y+QX.tamanos[b.size][2]))}
       }
       if(!target||op==='put'&&s.boxes.some(b=>b.loc===k))return;
       const release={...O.origin(a['c'+h.j]),frames:12,local:true};
       p.q=h;p.put={...h,x:target.x,y:target.y,z:target.z,rot:target.rot||0,release};p.release=release
     }else if(q?.ticket&&['stick','peel','paperUp','returnPaper','paperDown'].includes(op)){
       const source=O.origin(a['e'+q.j]);
       const place=op==='stick'?'pegando':op==='returnPaper'?'bandeja':op==='paperDown'?'suelta':'mano';
       p.q=q;p.paper={...q.ticket,source,from:source.point,place,returning:place==='bandeja'||place==='suelta'};
       if(place==='suelta')Object.assign(p.paper,{land:{...station[k],rot:station[k].rot||0},alt:0,start:1})
     }else return;
     O.preview=p;O.dirty();
     return ok=>{
       if(O.preview!==p)return;
       clearPreview();
       if(ok){
         if(p.catch)waitingCatch=p;
         if(p.take&&O.hand===q)Object.assign(q,{grab:p.take.grab,from:p.take.from,holdStart:at});
         if(p.put&&h.release)h.release=p.release;
         if(p.paper&&q.ticket?.place===p.paper.place)
           Object.assign(q.ticket,{source:p.paper.source,from:p.paper.from,previewAt:at});
         if(p.work)workTime={...p.work,until:at+90,drawerAt:O.estado.drawers?.[p.work.k]?.at,
           pours:O.estado.list.find(r=>r.code===p.work.code)?.pack?.pours.length}
       }
       O.dirty()
     }
   }
   let workTime,waitingCatch;
   function packingView(s){
     if(O.preview?.pack){
       const {players,drawers,list}=O.preview.pack,{k,code}=O.preview.work;
       return {...s,players:s.players.map((p,i)=>i===s.i?players[i]:p),drawers:{...s.drawers,[k]:drawers[k]},
         list:s.list.map(r=>r.code===code?list.find(row=>row.code===code)||r:r)}
     }
     if(!workTime||O.frame>workTime.until)return s;
     const {x,k,code,clock}=workTime,d=s.drawers?.[k];
     if(!d)return s;
     const v={...s};
     if(['open','shut','box','foam','tape'].includes(x)&&d.at===workTime.drawerAt&&d.at>=clock)
       v.drawers={...s.drawers,[k]:{...d,at:clock}};
     const key=({place:'placedAt',drop:'dropAt',fold:'foldAt',seal:'tapeAt'})[x];
     if(key||x==='pour')v.list=s.list.map(r=>{
       if(r.code!==code||!r.pack)return r;
       const pack={...r.pack};
       if(key&&pack[key]!=null)pack[key]=clock;
       if(x==='pour'&&pack.pours.length&&pack.pours.length===workTime.pours)pack.pours=[...pack.pours.slice(0,-1),clock];
       return {...r,pack}
     });
     return v
   }
   function sync(s,network=false){
     opening?.stop();
     const old=O.estado,newRound=!old||old.day!==s.day||old.attempt!==s.attempt||
       old.lot!==s.lot||old.practice!==s.practice||s.clock<old.clock;
     const reset=newRound||old.i!==s.i;
     if(reset||O.preview&&(!network||!['live','close','prep'].includes(s.phase)||
        O.preview.door&&s.locked&&QX.puertaPublica(O.preview.door.id))){
       clearPreview();workTime=waitingCatch=null
     }
     if(reset||!['live','close'].includes(s.phase))empuje=tiroAjeno=null;
     reconcile(s,reset);
     gestures.sync(s,reset);
     clock.sync(s,reset||QX.energia?.off(old)!==QX.energia?.off(s));
     trips.length=tickets.length=0;
     sim.scene.turno=QX.luzTurno(s,rules);
     O.estado=s;equipment?.sync(s);const sig=(s.power?.phase||'')+(QX.energia?.boot(s)?Math.floor(s.clock/98):'')+s.day+'_'+s.rev+'_'+s.events.at(-1)?.id+'_'+s.i+'_'+s.boxes.map(b=>b.loc+b.guide?.loc).join();
     const first=!prev,same=prev===sig;prev=sig;
     for(const c of O.canales){c.busy=null;c.box=null}
     const channel=id=>/^t[012]$/.test(id)?{...QX.patio.channel(+id[1]),tipo:'patio'}:O.canales.find(c=>c.id===id);
     for(const q of O.boxes)if(q&&!s.boxes.some(b=>b.uid===q.uid)){
       O.detach(q);a['c'+q.j].visible=a['e'+q.j].visible=false;O.boxes[q.j]=null
     }
     O.hand=O.paper=remoteLabel=null;
     const job=s.trip;
     for(const b of s.boxes){
       let q=O.boxes.find(q=>q?.uid===b.uid);
       if(!q){
         let j=b.kind==='M'?Array.from({length:5},(_,i)=>i+QX.cupos).find(i=>!O.boxes[i]):Array.from({length:QX.cupos},(_,i)=>i).find(i=>O.sizeFor(i)===b.size&&!O.boxes[i]);
         q=O.fresh(j,b.id,b.g,b.center,b.kind);q.uid=b.uid
       }
       const carcasa=a['c'+q.j];
       q.flight=b.flight;q.fragil=carcasa.fragil=!!b.fragil;
       carcasa.refuerzo=!!b.refuerzo;
       carcasa.etapa=Math.min(15,Math.round((b.golpes||0)*(b.fragil?7.5:1)));
       if(!b.flight)carcasa.roll=0;
       q.wrapped=carcasa.wrapped=!!(packing&&b.pack?.done&&!carcasa.etapa&&!b.fragil);
       let pos=QX.sitioCaja(b),ch=channel(b.loc),g=b.guide,who=s.players[1-s.i];
       // Cambiar de cámara cancela el gesto, pero no vuelve a soltar las cajas apoyadas.
       if(reset){q.release=null;q.grab=null}
       if(q.slot!==b.loc||newRound||reset&&b.loc==='mano'+s.i){
         const v=a['c'+q.j],fromHand=!reset&&v.visible&&/^mano[01]$/.test(q.slot);
         if(fromHand&&who&&q.slot==='mano'+who.id&&b.flight?.owner===who.id&&!b.flight.caida){
           tiroAjeno={at:O.frame,width:q.w,pull:other?.tension||0}
         }
         q.release=fromHand&&(pos||b.loc==='transito')?{...O.origin(v),frames:12,local:q.slot==='mano'+s.i}:null;
         O.detach(q);q.slot=b.loc;q.place=b.loc;q.where=null;q.holdStart=O.frame-15;q.grab=null;
         if(ch){
           Object.assign(q,{x:ch.x+Math.sin(ch.rot)*O.front(ch),y:ch.y+.002,z:ch.z+Math.cos(ch.rot)*O.front(ch),rot:ch.rot,place:'boca',where:ch})
         }else if(pos){
           O.put(q,b.floor?'piso':b.loc.startsWith('peso')?'balanza':pos.ignore||b.loc,pos.x,pos.y,pos.z,pos.rot||0,.037)
         }else if(b.loc==='mano'+s.i){
             const cam=sim.camera();
             if(!reset&&v.visible&&hypot(v.tx-cam[0],v.door.y-cam[1],v.tz-cam[2])<2.65){
               q.grab=O.origin(v);q.from=q.grab.point;q.holdStart=O.frame
             }else q.from=cam
           }
       }
       if(ch)ch.box=q;
       if(b.loc==='mano'+s.i){q.from ||= sim.camera();O.hand=q}
       if(b.loc==='transito'){
         const j=job.find(v=>v.code===b.id);
         if(j){
           const y={id:j.id,from:channel(j.from),to:channel(j.to),q,start:j.start,duration:j.until-j.start,age:s.clock-j.start};
           if(q.release)q.release.frames=y.duration*.09*60/1000/(s.speed||1);
           if(y.to)y.to.busy=y;if(y.from)y.from.busy=y;trips.push(y)
         }
       }
       q.rotulo=b.rotulo;q.wrap=b.wrap;
       q.label=g?.loc==='pegada'?g:b.pass?{id:b.pass,g:b.g,center:b.center}:null;
       const prior=q.ticket,paper=a['e'+q.j];
       q.ticket=null;
       if(g&&!q.label){
         const active=g.loc==='papel'+s.i,remote=who&&g.loc==='papel'+who.id;
         // La salida de la impresora o la mano se captura una sola vez.
         // Las siguientes vistas no reinician el vuelo desde la cámara.
         if(!reset&&prior&&prior.id===g.id&&prior.loc===g.loc){
           // La hora de salida de la guía se pospone mientras no hay corriente.
           prior.until=g.until;q.ticket=prior
         }else{
           const source=!reset&&prior&&paper.visible?O.origin(paper):null;
           q.ticket={...g,q,printer:g.printer-1,place:active?'mano':g.loc.startsWith('imp')&&g.loc!=='imprimiendo'?'bandeja':g.loc,
             age:54,source,from:source?.point||sim.camera(),
             returning:!!source&&prior.loc.startsWith('papel')&&(g.loc==='imp'+g.printer||g.loc.startsWith('apoyo'))}
         }
         tickets.push(q.ticket);
         if(active)O.paper=q.ticket;
         if(g.loc.startsWith('apoyo')){
           let p=station[g.loc];Object.assign(q.ticket,{place:'suelta',land:{...p,y:p.y+.006},start:1,alt:0})
         }
         if(remote)remoteLabel=paper
       }else paper.visible=false
     }
     if(!same)O.dirty();
     const w=s.players[1-s.i];
     // El compañero protege el paso de las hojas sin bloquear la marcha del jugador.
     sim.doorPartner=w&&(!network||s.online?.[w.id]!==false)?w:null;
     for(let d of sim.scene.puertas){
       const locked=s.locked&&QX.puertaPublica(d.id);
       if(locked)d.visitor=false;
       d.open=!locked&&(!!s.doors[d.id]||!!d.visitor);
       if(first&&!locked)sim.restoreDoor(d)
     }
     if(!w){other=track=null;otherId='';return}
     const id=s.day+'-'+s.attempt+'-'+w.id;
     if(otherId!==id){otherId=id;other={...w};track=null}
     if(network&&s.online?.[w.id]){
       // La vista de inventario puede repetir el último punto del canal
       // rápido. No insertar una parada artificial ni saltar al final.
       if(track?.matches){
         if(track.matches(w))return;
         track=null
       }
       track??=recorridoRemoto();
       if(track.record(O.frame,w))other={...w}
     }else track=null
   }
   function motion(steps){
     const s=O.estado,w=s.players[1-s.i];
     if(!other||!w||!s.online?.[w.id])return;
     if(!track?.append)track=recorridoDirecto(O.frame,{...other});
     track.append(O.frame,steps)
   }
   function draw(view,seconds){
     const s=O.estado;lamp(O,s);
     ultimaVista=view||[sim.camera(),sim.player.yaw,sim.player.pitch];
     a.primera1.papel20=false;a.primera1.entrega22=false;a.primera1.soltarPapel20=0;
     for(const d of [-1,1]){a['primera'+d].agarre21=null;a['primera'+d].roll=0}
     sim.scene.emote=null;sim.scene.rubor=null;
     for(let j=0;j<3;j++)a['destello'+j].visible=false;
     if(!s){if(seconds!=null)opening?.draw(seconds);else opening?.stop();return}
     pose(a.camara,7.60,.01,10.19,PI);
     pose(a.fichador,station.ficha.x,station.ficha.y,station.ficha.z);
     const sw=QX.sitios.cierre;
     for(const key of ['cierre','llavecierre','llavecerrado','luzCierre']){
       const v=a[key];pose(v,sw.x,sw.y,sw.z);
       v.visible=!s.shift&&(s.one||!s.practice)&&(key==='cierre'||key==='llavecierre'&&!s.locked||
         key==='llavecerrado'&&!!s.locked||key==='luzCierre'&&!s.locked&&s.truck==='salio')
     }
     for(const d of sim.scene.puertas)if(QX.puertaPublica(d.id)){
       const v=a['cierre'+d.id];
       // Centrar el letrero en una hoja para que el montante no tape el texto.
       pose(v,d.x+d.leaves[0].w/2,1.852,d.z+.03);v.visible=!s.shift&&!!s.locked&&d.t<.04
     }
     a.apoyo.visible=false;pose(a.mesa,.835,0,5.35);a.mesa.visible=s.upgrade==='mesa';
     for(const [j,[l,h,f,b]] of [...QX.planta.salidas,...QX.planta.llegadas].entries()){
       pose(a['nums'+j],(l+h)/2,1.996,(f+b)/2,j<QX.local.filas?0:Math.PI/2);a['nums'+j].visible=s.numbers;
       if(j>=QX.local.filas){pose(a['led'+j],(l+h)/2,1.845,(f+b)/2,Math.PI/2);a['led'+j].visible=s.lit.includes('L'+(j-QX.local.filas+1))}
     }
     QX.planta.vanos.forEach(([l,h],j)=>{
       const k=j+1;
       pose(a['vent'+k],(l+h)/2,2.44,4.097);
       pose(a['alarma'+k],(l+h)/2,2.143,4.16);
       a['alarma'+k].visible=s.list.some(o=>o.win===k&&o.red)
     });
     for(let j=0;j<6;j++){
       let k=s.damage[j];a['grieta'+j].visible=!!k;
       if(k){let [l,h]=QX.planta.vanos[k-1];pose(a['grieta'+j],(l+h)/2+[-.25,.26,-.55,.54,0,.14][j],1.71+(j%2)*.17,4.04)}
     }
     const w=s.players[1-s.i];
     const dt=lastTime<0?1/60:clamp((O.frame-lastTime)/60,0,.25);lastTime=O.frame;
     for(const k of rig)a[k].visible=false;
   if(a.guiaDuo)a.guiaDuo.visible=false;
     if(w){
     const target=track?track.read(O.frame):w;
     const dx=target.x-other.x,dz=target.z-other.z;
     const snap=hypot(dx,dz)>2.4,alpha=snap||track?.append?1:1-Math.exp(-dt*(track?38:17));
     for(let k of ['x','y','z','pitch'])other[k]+=(target[k]-other[k])*alpha;
     other.yaw+=giro(other.yaw,target.yaw)*alpha;
     caminar(other,snap?0:dx*alpha,snap?0:dz*alpha,dt);
     const cargo=O.boxes.find(q=>q?.slot==='mano'+w.id);
     const tension=cargo?s.cargaRival||0:0;
     other.tension=cargo?(other.tension||0)+(tension-(other.tension||0))*(1-Math.exp(-dt*19)):0;
     const phase=tiroAjeno&&gestoTiro((O.frame-tiroAjeno.at)/60);
     if(!phase||cargo||w.receipt||w.life?.held||w.life?.offhand||w.bundle||w.label16||s.boardOwner===w.id)tiroAjeno=null;
     other.grip=(other.grip??Number(!!cargo))+(Number(!!cargo)-(other.grip??Number(!!cargo)))*(1-Math.exp(-dt*16));
     const visible=hypot(other.x-sim.player.x,other.y-sim.player.y,other.z-sim.player.z)>.59&&s.online?.[w.id]!==false;
     if(visible){
       const entrega=s.shift?.handOff;
       const hablando=entrega?.i===w.id&&s.clock-entrega.at<1600||w.receipt&&s.clock-w.receipt.at<1200;
       const board=s.boardOwner===w.id&&a.guiaDuo;
       const emote=!cargo&&other.grip<.01&&gestures.pose(w.id);
       const left=[-.319,1.089+.015*Math.cos(other.phase*2)*other.walk,-.318];
       if(board&&(!emote||['apuntar','saludo'].includes(emote.kind))){
         // Anclar el canto a la palma. El brazo sigue la posición con la misma
         // cinemática que el resto de los objetos del compañero.
         if(emote){left[0]=-.307;left[1]=.86;left[2]=-.06}
         const x=left[0]+.126,y=left[1]+.059,z=left[2]-.122;
         pose(board,other.x+x*cos(other.yaw)+z*sin(other.yaw),other.y+y,
              other.z-x*sin(other.yaw)+z*cos(other.yaw),other.yaw);
         board.pitch=-.90
       }
       persona(O,'colega',other,{
         cargaTiro:other.tension,empuje:tiroAjeno&&!emote?{...tiroAjeno,...phase}:null,
         hands:board&&!emote?d=>d<0?{pos:left,pitch:-.52,roll:1.12}:null:null,
         center:board&&cargo?[.17,1.135,-.38]:null,
         ...w.trabajador22,hablando,box:cargo,offhand:w.life?.offhand,held:w.life?.held||remoteLabel||w.receipt||w.label16||w.bundle,
         emote
       },dt);
       const golpe=w.impacto;
       if(golpe&&O.visualMs<golpe.hasta){
         const rig=a.colega.npc22,t=Math.max(0,O.visualMs-golpe.at)/1000;
         const fade=clamp((golpe.hasta-O.visualMs)/360);
         rig.pitch=.83*Math.sin(16*t)*Math.exp(-4*t)-.27*fade;
         rig.look=.24*fade*Math.sin(14*t);rig.mood=[0,fade,0];rig.talk=t<.32?1:0;
         if(golpe.cara)sim.scene.rubor={x:other.x,y:other.y,z:other.z,fade};
         for(let j=0;j<3;j++){
           const v=a['destello'+j],r=2*PI*j/3+t*3;
           const y=other.y+(golpe.cara?1.88:1.44)+.044*sin(2*r);
           pose(v,other.x+.222*cos(r),y,other.z+.222*sin(r),sim.player.yaw);
           v.size=.79*fade*(1+.24*sin(j+t*15));v.roll=.25+t*1.7
         }
       }
     }
     else if(cargo)a['c'+cargo.j].visible=false;
     if(remoteLabel){
       remoteLabel.visible=visible;
       if(visible){
         const hand=a.colegamano1;
         pose(remoteLabel,hand.tx-.065*hand.sin,hand.door.y+.063,hand.tz-.065*hand.cos,other.yaw);
         remoteLabel.pitch=.48
       }
     }
     }
     if(s.shift)street(s,dt,view);else crowd(s,dt);
     for(const q of O.boxes)if(q?.flight&&q!==shot?.q){
       const f=q.flight,v=a['c'+q.j],dt=clamp((O.visualMs-f.t)/1000,0,.085);
       const turn=f.spin*Math.max(0,O.visualMs-f.start)/1000;
       pose(v,f.x+f.vx*dt,Math.max(f.base+.004,f.y+dt*(f.vy-4.905*dt)-q.h*.5),f.z+f.vz*dt,f.yaw+.29*turn);
       v.pitch=turn*.56;v.roll=.32*sin(turn)
     }
     if(shot)drawShot(s);
     if(empuje)dibujarEmpuje(ultimaVista);
     if(waitingCatch){
       const f=waitingCatch.catch.flight;
       if(O.hand||!f||f.hit||f.bounce||f.intento?.id!==s.i||f.intento.hasta<O.visualMs)waitingCatch=null
     }
     const pending=O.preview||waitingCatch;
     const u=O.anticipando?null:pending?.take||(pending?.put?O.releasing:O.hand||O.releasing);
     if(pending?.catch||pending?.reach||pending?.tape){
       const [eye,yaw,pitch]=view||[sim.camera(),sim.player.yaw,sim.player.pitch];
       const reach=clamp((O.frame-pending.at)/8),depth=.42+.27*reach;
       for(const d of pending.tape?[1]:[-1,1]){
         const glove=a['primera'+d],side=d*.26;
         pose(glove,eye[0]+side*cos(yaw)-depth*sin(yaw),eye[1]-.64+.39*reach+.26*sin(pitch),
           eye[2]-side*sin(yaw)-depth*cos(yaw),yaw+d*.12);
         glove.hand=true;glove.pitch=pitch
       }
     }
     if(u&&!s.players[s.i].plan&&!O.paper){
       const v=a['c'+u.j],c=v.cos,h=v.sin,cv=cos(v.pitch),sv=sin(v.pitch);
       const bounce=O.hand ? .008*sin(sim.player.phase*2)*sim.player.gait : 0;
       // Las manos sueltan la caja antes de que entre en la toma. Retirarlas
       // hacia el borde inferior de la vista evita estirar los brazos hasta la repisa.
       const release=u.release,hold=release?1-(O.frame-release.at)/release.frames:(O.frame-u.holdStart)/15;
       const reach=clamp((hold-.18)/.68),back=1-reach*reach*(3-2*reach);
       const [eye,yaw,pitch]=view||[sim.camera(),sim.player.yaw,sim.player.pitch];
       v.door.y+=bounce;
       for(let d of [-1,1]){
         if(d<0&&s.boardOwner===s.i)continue;
         const glove=a['primera'+d],X=d*(u.w*.5+.040),Y=u.h*.43*(1-.45*(v.etapa||0)/15),Z=u.d*.5-.065;
         const z=Y*sv+Z*cv;
         const grip=[v.tx+c*X+h*z,v.door.y+Y*cv-Z*sv,v.tz-h*X+c*z],angle=atan2(h,c);
         if(back>0){
           const side=d*.31,offset=-.68*sin(pitch)-.36*cos(pitch);
           const low=[eye[0]+side*cos(yaw)+offset*sin(yaw),eye[1]-.68*cos(pitch)+.36*sin(pitch),
             eye[2]-side*sin(yaw)+offset*cos(yaw)];
           pose(glove,...mix(grip,low,back),angle+giro(angle,yaw)*back)
         }else pose(glove,...grip,angle);
         glove.pitch=v.pitch+(pitch-v.pitch)*back;glove.hand=v.hand
       }
     }
     packing?.draw(packingView(s),...(view||[sim.camera(),sim.player.yaw,sim.player.pitch]));
     equipment?.draw(s,dt);
     const own=gestures.pose(s.i);
     if(own&&!O.ocultarGesto&&!u&&!O.paper&&!a.primera1.visible&&!a['primera-1'].visible){
       const [eye,yaw,pitch]=view||[sim.camera(),sim.player.yaw,sim.player.pitch];
       sim.scene.emote={...own,eye,yaw,pitch}
     }
   }
   return {sync,draw,motion,release,preview}
 }
})();
