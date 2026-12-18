/* El equipamiento comparte las coordenadas con los puntos de acción y las superficies. */
QX.tamanos=[[.30,.22,.16],[.45,.32,.27],[.60,.40,.36]];
QX.cupos=QX.local.i>=3?78:40;
QX.centros=['Valparaíso','Santiago','Concepción'];
QX.puestos=QX.planta.vanos.map(([a,b],i)=>{
 const x=(a+b)/2+(i?.695:.921);
 return {x,y:1.274,z:4.347,w:.433,i,printer:x-.552,button:x+.339}
});
QX.escritorio={x:11.48,y:3.963,z:10.307,w:.626,i:4};
QX.canales=[];
for(const i of QX.local.A){
 const p=QX.planta;
 QX.canales.push({id:'a'+i,k:i,tipo:'subir',name:'A'+(i+1),x:p.A.centros[i],y:1.05,z:(i===3?QX.local.a4[1]:p.A.z)-.407,rot:Math.PI},
 {id:'u'+i,k:i,tipo:'bajar',name:'A'+(i+1),x:(i===3?p.A.arriba[0]:15.75+i*.655)+.328,y:p.alto+.233,z:10.787,rot:0});
 if(i<3)QX.canales.push({id:'b'+i,k:i,tipo:'camión',name:'B'+(i+1),x:18.47,y:p.alto+1.05,z:p.B.centros[i],rot:-Math.PI/2});
}
// Agrupar las superficies que cambian en un solo atlas de información.
QX.regiones={tv:[4,1012,563,310],guia:[573,1012,490,276],inventario:[1070,1012,490,276],peso:[1566,1012,474,178],
 banco:[4,1332,520,178],llamar:[530,1332,320,106],estadoHuella:[858,1332,275,86],papel:[1140,1332,320,422],
 entrada:[1470,1332,540,138],salida:[1470,1480,540,138],comun:[1470,1627,540,138],serie:[4,1534,503,100]};
for(let j=0;j<QX.cupos;j++)for(let i=0;i<2;i++)QX.regiones[(i?'e':'g')+j]=QX.cupos>40?[146*(j%14)+3,Math.floor(j/14)*84+3+i*504,140,78]:[204*(j%10)+3,Math.floor(j/10)*126+3+i*504,198,120];
for(let j=0;j<9;j++)QX.regiones['l'+j]=[4+222*j,1792,214,74];
if(QX.local.i>=2)QX.regiones.guia6=QX.regiones.banco;
QX.regiones.l9=[534,1612,204,32];QX.regiones.l10=[740,1612,204,32];QX.regiones.peso6=[855,1425,272,92];
QX.partes.push(o=>{
 const {p,PI,N,E,S,W,P,A,I,G,K,AL,ST,WH,at,tilt,group,box,block,sign,pole,actor}=o;
 group('equipo',()=>{
  for(let {x,printer:t,button:u} of QX.puestos){
   at(t,.95,4.515,0,()=>{
    box(0,.097,0,.336,.19,.284,K,'metal',.014);
    box(0,.178,-.02,.349,.152,.278,'#e7ebe8','metal',.024);
    box(0,.13,.124,.32,.048,.043,G,'metal',.007);
    box(0,.127,.147,.257,.023,.016,'#101920');
    // Serigrafía del atlas original, dentro de la cara plana de la tapa.
    sign('logo',0,.2105,.1205,.148,0,.148*91/470,'graphic');
    box(.136,.196,.122,.014,.014,.004,'#63ddb9','light');
    box(0,.071,.238,.283,.015,.245,ST,'satin',.004);
    box(0,.082,.355,.286,.028,.012,G,'metal');
    for(let s of [-1,1])box(.139*s,.083,.239,.01,.026,.238,G);
   });
   // La malla del antiguo pulsador solo se usa para conservar las
   // coordenadas del atlas de luz precalculado de la sucursal.
   group('pulsador-antiguo',()=>{
   box(u,.98,4.695,.193,.056,.185,G,'metal',.01);
   pole(u,.998,4.669,.022,.064,ST);pole(u,1.017,4.669,.029,.052,A,'satin',22);
   tilt(u,1.009,4.751,-PI/2,()=>sign('@llamar',0,0,0,.151,0,.045));
   })
  }
  // Dispensador y zona de salida junto a la báscula.
  if(!QX.local.i){box(16.665,.979,4.59,.976,.054,.641,G,'metal',.012);
  box(16.665,1.009,4.59,.912,.012,.583,ST,'metal');
  for(let x of [16.228,17.102])box(x,1.024,4.59,.026,.021,.552,A);
  box(16.665,1.327,4.218,1.001,.753,.29,P,'metal',.022);
  box(16.665,1.243,4.367,.796,.449,.028,K,'metal',.007);
  box(16.665,1.456,4.389,.781,.012,.044,'#89f9d8','light');
  sign('@banco',16.665,1.578,4.367,.669,0,.201);}
  if(!QX.local.i)for(let j=0;j<5;j++)box(16.665,1.088+.071*j,4.383,.759,.004,.003,'#22343d');
  // Bandejas que sobresalen lo suficiente para recibir una caja grande.
  for(let [j,t] of QX.canales.entries()){
   at(t.x,t.y,t.z,t.rot,()=>{
    box(0,-.023,.012,t.tipo==='bajar'?.622:.793,.044,.49,AL,'metal',.007);
    box(0,-.014,.263,.59,.033,.02,G,'metal');
    box(0,-.012,.274,.545,.013,.004,'#64d3b7','light');
    const high=t.tipo==='bajar';
    sign('@l'+j,0,high?-.1:.615,high?.277:(t.tipo==='subir'?-.131:-.155),.365,0,.099,'screen');
    if(high)box(0,-.1,.255,.412,.12,.041,G,'metal',.008)
   })
  }
  // Soporte de la tablilla junto a Documentos.
  box(18.863,1.022,5.604,.401,.046,.772,ST,'metal',.012);
  box(18.865,1.049,5.604,.323,.011,.438,'#34484f');
 });
 // Seis persianas de lamas y tres compuertas del distribuidor superior.
 for(let t of QX.canales){
   let high=t.tipo==='bajar',w=high?.545:.699,h=high?.331:.524;
   actor('f'+t.id,()=>{
     for(let i=0;i<7;i++)box(0,(i+.5)*h/7-h,0,w,h/7-.003,.013,i%2?'#354852':'#344650','metal',.003);
     box(0,.019-h,.01,w,.028,.016,ST,'metal');
     box(0,.02-h,.020,.136,.012,.005,A,'satin');
   })
 }
 if(QX.tablilla3d){
  actor('tablilla',()=>tilt(0,0,0,-PI/2,()=>QX.tablilla3d(o)));
  actor('guiaMano',()=>QX.tablilla3d(o,true));
  actor('guiaDuo',()=>QX.tablilla3d(o))
 }else actor('tablilla',()=>{
  box(0,0,0,.297,.018,.394,'#b57747','wood',.012);
  tilt(0,.01,0,-PI/2,()=>sign('@papel',0,0,0,.266,0,.354));
  box(0,.021,-.171,.125,.022,.05,'#a2b3b9','metal',.006);
  box(0,.033,-.178,.074,.014,.012,G,'metal');
  box(.13,.025,.032,.022,.025,.145,'#f7eb3f','satin',.006)
 });
 for(let j=0;j<QX.cupos;j++){
   const size=j<o.muestraLista.length?o.muestraLista[j].size:(j+1)%3;
   const [w,d,h]=QX.tamanos[size],key='@g'+j;
   actor('c'+j,()=>{
    box(0,h/2,0,w,h,d,WH,'kraft',.004);
    box(0,h+.001,0,w-.003,.0015,.048,P,'satin');
    tilt(0,h+.0022,0,-PI/2,()=>sign('cinta',0,0,0,w-.004,0,.047,'tape',[0,0,Math.min(1,w/.52),1]));
    for(let s of [-1,1]){
     at(s*(w/2+.001),h-.04,0,s*E,()=>box(0,0,0,.05,.08,.0016,P,'satin'));
     at(0,h*.5,s*(d/2+.001),s>0?0:PI,()=>{
      sign('logo_tinta',-w*.184,0,0,w*.5,0,w*.097);
      sign(key,w*.263,.003,0,w*.358,0,w*.231,'label')
     });
     box(.0,h+.00035,s*d*.25,w-.007,.0005,d*.47,WH,'kraft');
    }
    tilt(-w*.14,h+.002,d*.288,-PI/2,()=>sign(key,0,0,0,w*.39,0,w*.244,'label'));
    // El tramo rojo toma la misma impresión de la guía, incluso en las sedes grandes.
    group('fragil',()=>{
      tilt(0,h+.004,-d*.29,-PI/2,()=>sign(key,0,0,0,w*.94,0,d*.21,'label',[.016,.70,.968,.28]));
      for(const lado of [-1,1])at(0,h*.86,lado*(d/2+.002),lado>0?0:PI,()=>
        sign(key,0,0,0,w*.86,0,h*.21,'label',[.016,.70,.968,.28]))
    });
    group('refuerzo',()=>{
      // Precinto del cajón en pasadas cruzadas. Dejar libre el código de la guía.
      for(const lado of [-1,1]){
        at(w*.33*lado,h+.005,d*.014,lado*.19+E,()=>tilt(0,0,0,-E,()=>sign('cinta',0,0,0,d*.96,0,.046,'tape')));
        at(0,0,lado*(d/2+.003),lado>0?0:PI,()=>{
          for(const [x,caida] of [[-.34,.18],[-.06,-.21],[.414,.076]]){
            const a=w*x,b=w*(x+caida);
            o.face([[a-.021,.003,0],[a+.021,.003,0],[b+.021,h,0],[b-.021,h,0]],WH,'tape','cinta')
          }
          sign('cinta',0,h*.19,.001,w*.986,0,.042,'tape')
        })
      }
      tilt(0,h+.006,0,-E,()=>sign('cinta',0,0,0,w*.985,0,.055,'tape'))
    })
   }).carton=[w,d,h];
   actor('e'+j,()=>{
    box(0,0,0,.22,.0016,.144,'#faf8ee','satin');
    tilt(0,.0011,0,-PI/2,()=>sign('@e'+j,0,0,0,.218,0,.141,'label'))
   });
   actor('s'+j,()=>{
    box(0,0,0,w*.96,.0005,d*.94,'#736457','mat')
   })
 }
});
