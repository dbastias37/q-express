// Piezas del gabinete, expresadas en metros. La puerta tiene su propio pivote.
// Las texturas sólo contienen serigrafía, notas y glifos del instrumento.
(()=>{
'use strict';
const E=QX.energia,PI=Math.PI;
// La mano y el carril usan los mismos centros. Cada operación precede a su cifra.
const startX=-.282,step=.34/E.count;
const xs=QX.ranurasTablero=Object.freeze(Array.from({length:E.count},(_,j)=>-.234+(j+.30)*step));
const pitch=Math.min(.137,.6/E.tray.length);
const rx=id=>(E.tray.indexOf(id)-(E.tray.length-1)/2)*pitch;
const indicador={dx:.39*step,luzY:.209,baseZ:-.0625,visorY:.272,frenteZ:-.0425};
const panel='#dc872d',cream='#e5e1ce',edge='#b0aca0',metal='#b3c1c4',ink='#1e2b30',black='#11181b';
const amber='#ffbb35',green='#64ff9c',red='#ff493e',ivory='#fff8dc';
const tones=[green,red,black,'#e1f7ff',amber];
const gauges={x:.219,actual:.241,previa:.139,meta:.037};
const area=(key,...box)=>QX.regiones['elec'+key]=box;
function paper(c,x,y,w,h,color){
 c.fillStyle=color;c.fillRect(x,y,w,h)
}
function label(c,t,x,y,font,clr,align='left',w=1800){
 c.fillStyle=clr;c.font=font;c.textAlign=align;c.textBaseline='middle';c.fillText(t,x,y,w)
}
function plate(c){
 const bg='#eef0eb',fg='#161e20';
 paper(c,0,0,940,488,bg);
 c.lineWidth=5;c.strokeStyle=fg;c.strokeRect(11,11,918,466);
 paper(c,11,11,918,85,fg);
 label(c,'CÓDIGO DE FUSIBLES',37,57,'bold 52px Arial',bg);
 label(c,'QX  /  F0'+E.count,897,57,'bold 38px Arial',bg,'right');
 const height=380/E.types.length;
 for(const [row,i] of E.types.entries()){
   const y=96+(row+.5)*height;
   if(row)paper(c,12,y-height/2,914,3,fg);
   paper(c,38,y-27,108,56,fg);paper(c,41,y-24,102,50,E.colors[i]);
   label(c,E.names[i].toUpperCase(),178,y+3,'bold 50px Arial',fg);
   label(c,E.symbols[i],516,y,'bold 66px Arial',fg,'center');
   label(c,E.verbs[i].toUpperCase(),599,y+3,'bold 41px Arial',fg,'left',308)
 }
 for(const x of [447,579])paper(c,x,95,4,382,fg);
}
function warning(c){
 paper(c,0,0,580,650,'#f8f8ee');paper(c,10,10,560,630,black);paper(c,18,18,544,614,'#fad03b');
 c.lineJoin='round';c.lineWidth=33;c.strokeStyle=black;
 c.beginPath();c.moveTo(290,62);c.lineTo(520,466);c.lineTo(60,466);c.closePath();c.stroke();
 c.fillStyle=black;c.fill(new Path2D('M294 144 L343 144 L292 252 L368 217 L249 410 L268 339 L220 383 L299 271 L217 310Z'));
 paper(c,11,497,558,141,black);
 label(c,'RIESGO',290,536,'bold 62px Arial',ivory,'center');
 label(c,'ELÉCTRICO',290,604,'bold 64px Arial',ivory,'center')
}
function digit(c,t,color,background){
 paper(c,0,0,64,106,background);
 const lines=[[10,7,54,7],[55,10,55,50],[55,56,55,96],[10,99,54,99],[9,56,9,96],[9,10,9,50],[10,53,54,53]];
 const mask=['012345','12','01643','01623','5612','05623','054326','012','0123456','012356','6',''][t];
 for(const [j,[x,y,a,b]] of lines.entries()){
   c.save();c.translate(x,y);if(y!==b)c.rotate(PI/2);
   const d=Math.abs(x-a)+Math.abs(y-b);
   const on=mask.includes(j);
   c.fillStyle=color;c.globalAlpha=on?1:.068;
   if(on&&background===black){c.shadowColor=color;c.shadowBlur=7}
   c.beginPath();c.moveTo(0,0);c.lineTo(5,-4.6);c.lineTo(d-5,-4.6);c.lineTo(d,0);
   c.lineTo(d-5,4.6);c.lineTo(5,4.6);c.closePath();c.fill();c.restore()
 }
}
QX.rotulosEnergia=img=>{
 const canvas=QX.powerArt=document.createElement('canvas');canvas.width=canvas.height=2048;
 const ctx=canvas.getContext('2d');
 function draw(key,x,y,w,h,fn){
   area(key,x,y,w,h);ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();fn(ctx);ctx.restore()
 }
 draw('nota',0,0,896,896,c=>c.drawImage(img,0,0,896,896));
 draw('tabla',904,0,940,488,plate);
 draw('peligro',904,500,580,650,warning);
 draw('marca',0,910,898,129,c=>{
   paper(c,0,0,898,129,ink);paper(c,0,0,12,129,amber);
   label(c,'Q-Express',41,65,'italic bold 78px Arial','#fff');
   label(c,'T A B L E R O   G E N E R A L',863,49,'bold 26px Arial',ivory,'right');
   label(c,'S E R I E   /   Q X – 0 '+E.count,863,91,'bold 26px monospace',amber,'right')
 });
 // Los dos juegos de dígitos nuevos caben bajo los símbolos en el mismo atlas.
 tones.forEach((col,j)=>{
   for(let i=0;i<12;i++){
     const x=j<3?i*74:1504+i%6*74,y=j<3?1060+j*116:714+(j-3)*224+Math.floor(i/6)*112;
     draw('d'+j+'_'+i,x,y,64,106,c=>digit(c,i,col,j===2?green:black))
   }
 });
 for(const i of E.types){
   draw('op'+i,1504+i*133,501,124,124,c=>{
     paper(c,0,0,124,124,E.colors[i]);
     label(c,E.symbols[i],62,66,'bold 116px Arial',i===2?ink:'#ffffff','center')
   });
 }
 for(let i=0;i<E.count;i++){
   draw('f'+i,1504+i*133,634,124,72,c=>{
     paper(c,0,0,124,72,'#f3eed7');label(c,'F0'+(i+1),62,39,'bold 53px monospace',ink,'center')
   })
 }
 const words=['PREVIA','CIRCUITO','ACTUAL','META','REARME','PASO A PASO','INICIO','FUSIBLES DE REPUESTO','BODEGA    /    01','DESPACHO    /    02','SINCRONÍA','OTRO PISO'];
 words.forEach((word,i)=>draw('w'+i,(i%3)*675,1420+Math.floor(i/3)*107,663,97,c=>{
    const gauge=i===0||i===2||i===3||i===6;
    paper(c,0,0,663,97,ink);
    if(i===6){c.translate(332,0);c.scale(1.7,1);c.translate(-332,0)}
    label(c,word,332,gauge?52:53,gauge?'bold 88px Arial':'bold 65px Arial',i===0?amber:'#f5f1df','center',618)
 }));
 draw('tag',909,1166,973,214,c=>{
   paper(c,0,0,973,214,'#eeeddb');paper(c,6,6,961,8,ink);paper(c,6,200,961,8,ink);
   label(c,'QX – 0'+E.count,24,67,'bold 82px Arial',ink);label(c,'SECUENCIA EN SERIE',939,63,'bold 48px Arial',ink,'right');
   const route=['INICIO  '+E.initial,...xs.map((_,j)=>'F0'+(j+1)),'META'];
   label(c,route.join('  →  '),486,154,'bold 46px monospace',ink,'center',914)
 });
 draw('rayas',0,1862,1950,82,c=>{
   paper(c,0,0,1950,82,'#ffb91c');
   for(let i=0;i<22;i++){c.fillStyle=ink;c.beginPath();c.moveTo(i*98-60,82);c.lineTo(i*98-12,82);c.lineTo(i*98+44,0);c.lineTo(i*98-4,0);c.fill()}
 })
};
QX.partes.push(o=>{
 if(!QX.mision||!QX.powerArt)return;
 const {actor,box,tube,pole,beam,at,sign,tilt}=o;
 const make=(key,f)=>{const a=actor('pw_'+key,f);a.radius=1.18;a.emergencyLight=true;return a};
 const art=(k,x,y,z,w,h,a=0)=>sign('@elec'+k,x,y,z,w,a,h,'vinyl');
 const text=(n,x,y,z,w,h=.023)=>art('w'+n,x,y,z,w,h);
 const stud=(x,y,z,r=.008)=>{
   tube([x,y,z],[x,y,z+.003],r,metal,'alloy',8);
   box(x,y,z+.0034,r*1.27,.002,.001,ink)
 };
 const socket=(x,y,z)=>{
   tube([x,y,z],[x,y,z+.007],.019,black,'metal',16);
   tube([x,y,z+.007],[x,y,z+.012],.016,metal,'alloy',16);
   tube([x,y,z+.011],[x,y,z+.015],.013,'#272820','satin',16)
 };
 const trim=(x,y,z,w,h,t,d,color,m='metal')=>{
   for(const s of [-1,1]){
     box(x+s*(w-t)/2,y,z,t,h,d,color,m,.0015);
     box(x,y+s*(h-t)/2,z,w-t*2,t,d,color,m,.0015)
   }
 };
 // El respaldo ancla la caja al muro, a ras del frente de los muebles vecinos.
 for(const k of [0,1])make('base'+k,()=>{
   const depth=k?.22:.52;
   for(const y of [-.282,.282])box(0,y,-(depth+.15)/2,.63,.077,depth-.15,'#62727a','metal',.006);
   box(0,0,-.137,.745,.908,.041,edge,'metal',.01);
   trim(0,0,-.068,.751,.919,.025,.14,cream);
   trim(0,0,-.001,.731,.898,.01,.012,edge);
   box(0,0,-.113,.694,.862,.014,panel,'metal',.005);
   for(const x of [-.327,.327])for(const y of [-.408,.406,.077])stud(x,y,-.105);
   for(let j=0;j<3;j++)pole(-.379,-.365+j*.318,.004,.091,.011,metal,'alloy',12);
   box(.002,.366,-.091,.605,.068,.028,ink,'metal',.006);
   art('marca',-.122,.366,-.076,.335,.049);text(8+k,.158,.366,-.076,.183,.031);
   socket(.277,.367,-.076);
   // El inicio permanece visible aunque ACTUAL ya haya cambiado.
   box(-.118,.155,-.088,.446,.244,.032,'#845125','metal',.008);
   box(-.118,.15,-.073,.444,.244,.021,'#34434a','metal',.006);
   box(startX,indicador.visorY,-.067,.098,.078,.042,black,'metal',.006);
   trim(startX,indicador.visorY,-.044,.097,.078,.004,.004,amber,'satin');
   text(6,startX,.210,-.051,.092,.026);
   for(const [j,x] of xs.entries()){
     const cx=x+indicador.dx;
     // El cristal y la luz comparten eje y plano frontal, incluso con la cámara lateral.
     box(cx,indicador.visorY,-.067,.068,.078,.042,black,'metal',.006);
     box(cx,indicador.visorY,-.045,.056,.069,.003,black,'mat');
     box(x,.201,-.057,.007,.016,.009,'#c99356','metal');
     box(x+indicador.dx/2,indicador.luzY,-.057,indicador.dx,.007,.009,'#c99356','metal');
     socket(cx,indicador.luzY,indicador.baseZ);
     box(x,.111,-.053,.069,.164,.026,'#11171b','mat',.004);
     trim(x,.111,-.037,.073,.174,.005,.012,metal);
     box(x,.107,-.042,.047,.119,.006,'#343c3f','metal');
     for(const s of [-1,1]){
       box(x,.11+s*.064,-.029,.054,.025,.017,'#bea16d','alloy',.003);
       for(const d of [-1,1])box(x+d*.023,.11+s*.064,-.014,.007,.022,.021,'#efcc91','alloy',.002)
     }
     art('f'+j,x,.0,-.048,.061,.028);
     if(j+1<xs.length)box(x+step/2,.116,-.053,step-.069,.009,.012,'#c99356','metal')
   }
   // Tres lecturas simultáneas fuera del recorrido del guante.
   box(.222,.151,-.072,.201,.325,.057,ink,'metal',.009);
   for(const [y,label] of [[gauges.actual,2],[gauges.previa,0],[gauges.meta,3]]){
     text(label,.222,y+.051,-.041,.155,.030);
     box(gauges.x,y,-.041,.175,.066,.008,label===3?green:black,label===3?'light':'mat',.003)
   }
   for(const x of [.137,.307])for(const y of [.299,-.002])stud(x,y,-.043,.005);
   // Señalización y bornes.
   box(-.12,-.132,-.077,.424,.197,.047,'#333e3e','metal',.008);
   art('tag',-.12,-.081,-.052,.387,.080);
   for(const [x,k] of [[-.286,1],[-.154,11],[-.022,10]]){
     socket(x,-.158,-.055);text(k,x,-.201,-.052,.116,.019)
   }
   for(let j=0;j<4;j++){
     const x=-.312+j*.025;
     tube([x,-.230,-.081],[x,-.311,-.078],.007,['#333937','#8b2725','#607981','#ceaf69'][j],'satin',8);
     box(x,-.233,-.081,.018,.022,.023,metal,'metal')
   }
   box(-.07,-.261,-.078,.317,.04,.034,ink,'metal',.003);
   text(7,-.07,-.26,-.059,.294,.026);
   // Zona de la palanca. El asa y los dos brazos giran alrededor del eje.
   box(.222,-.161,-.075,.192,.277,.06,black,'metal',.008);
   box(.222,-.159,-.046,.171,.243,.013,'#526066','metal',.005);
   for(const x of [.167,.277]){
     box(x,-.156,-.037,.025,.177,.013,black,'metal',.006);
     tube([x-.018,-.158,-.035],[x+.018,-.158,-.035],.023,metal,'alloy',12)
   }
   text(4,.222,-.050,-.037,.139,.022);
   art('rayas',.222,-.272,-.037,.169,.013);
   for(const s of [-1,1])beam([.222+s*.021,-.169,-.035],[.222,-.195,-.035],.006,.006,ivory);
   box(.222,-.153,-.036,.007,.08,.006,ivory);
   // Los huecos y las franjas de color siguen el inventario de esta sede.
   const width=E.tray.length*pitch+.035;
   box(0,-.381,-.083,width,.137,.049,'#414e50','metal',.008);
   for(const j of E.tray){
     const x=rx(j);box(x,-.374,-.051,.07,.128,.024,'#20292a','mat',.004);
     box(x,-.381,-.038,.048,.1,.012,'#0b0e0e','mat',.005);
     for(const d of [-1,1])box(x+d*.031,-.37,-.022,.006,.117,.035,metal,'metal')
   }
   box(0,-.434,-.017,width+.009,.032,.041,cream,'metal',.005);
   for(const type of E.types){
     const ids=E.pieces(type);
     box((rx(ids[0])+rx(ids.at(-1)))/2,-.431,.004,ids.length*pitch-.025,.012,.002,E.colors[type],'satin')
   }
 });
 make('lid',()=>{
   box(.376,0,.008,.749,.916,.026,cream,'metal',.009);
   trim(.376,0,.022,.705,.868,.008,.007,edge);
   art('peligro',.375,.036,.023,.248,.278);
   art('marca',.375,.337,.024,.391,.057);
   for(let i=0;i<4;i++)box(.383,-.243-.029*i,.025,.287,.012,.014,edge,'metal',.004);
   tube([.661,-.071,.014],[.661,-.071,.048],.038,metal,'alloy',20);
   box(.661,-.113,.053,.031,.122,.032,ink,'metal',.007);
   box(.661,-.073,.070,.005,.027,.002,metal);
   at(.376,0,-.007,PI,()=>{
     trim(0,0,.001,.695,.86,.018,.017,'#393836','mat');
     box(0,0,.001,.652,.804,.004,'#cec9b5','metal');
     for(const [x,y,w,h,key] of [[.021,.13,.463,.463,'nota'],[.033,-.253,.478,.246,'tabla']]){
       box(x+.003,y-.004,.005,w+.005,h+.006,.003,'#8c8a7b','mat');
       art(key,x,y,.008,w,h)
     }
     for(const x of [-.143,.179])box(x,.359,.009,.111,.036,.003,'#cbb888','mat',.001);
     tube([-.282,-.071,0],[-.282,-.071,.031],.035,metal,'alloy',16);
     box(-.282,-.026,.034,.025,.106,.02,metal,'metal',.004);
     stud(-.282,-.071,.043,.013)
   })
 });
 make('lever',()=>{
   for(const x of [-.055,.055]){
     beam([x,0,0],[x,.069,.046],.016,.02,'#c4ccd0','alloy');
     tube([x-.012,.069,.046],[x+.012,.069,.046],.023,black,'metal',12)
   }
   tube([-.079,.069,.046],[.079,.069,.046],.019,'#bf3021','lacquer',18);
   for(const x of [-.079,.079])tube([x-.006,.069,.046],[x+.006,.069,.046],.022,'#8a241b','metal',14);
   for(let j=-5;j<=5;j++)tube([j*.007-.001,.069,.046],[j*.007+.001,.069,.046],.0195,'#dd4a31','satin',14)
 });
 for(const i of E.types)make('fuse'+i,()=>{
   pole(0,-.05,0,.1,.019,E.colors[i],'lacquer',20);
   for(const d of [-1,1]){
     pole(0,d*.049-.012,0,.024,.0215,metal,'alloy',18);
     for(const j of [-1,1])pole(0,d*.049+j*.009-.0015,0,.003,.022,ivory,'alloy',18);
     pole(0,d*.059-.003,0,.006,.020,'#788b90','metal',18)
   }
   art('op'+i,0,0,.0195,.028,.028)
 });
 for(const [k,col] of [['green',green],['red',red],['amber',amber],['dim','#403738']]){
   make(k,()=>{
     tube([0,0,0],[0,0,.005],.0129,col,k==='dim'?'satin':'light',16,.0112);
     if(k!=='dim')tube([-.003,.003,.005],[-.003,.003,.006],.0035,ivory,'light',10)
   })
 }
 // El mismo marco de selección o aviso señala la ranura y su visor.
 for(const [tone,col] of [['',ivory],['Warn',red],['Low','#e7c070']]){
   make('slot'+tone,()=>{
     trim(0,.11,-.028,.080,.181,.0045,.005,col,'light');
     trim(indicador.dx,indicador.visorY,indicador.frenteZ,.074,.084,.0045,.005,col,'light')
   });
   for(const [k,w,h] of [['spare',.078,.144],['pull',.207,.292]])
     make(k+tone,()=>trim(0,0,0,w,h,.0045,.005,col,'light'))
 }
 tones.forEach((col,j)=>{
   for(let i=0;i<12;i++)make('d'+j+'_'+i,()=>art('d'+j+'_'+i,0,0,0,.031,.052));
 });
 // La malla articulada comparte el molde del personaje con libros y cajas.
 if(QX.figuras22?.prepare)make('glove',()=>{}).articulado=true;
 else grip(o,make)
});
// Respaldo de baja geometría para visores sin el módulo de personajes.
// El resto de la mano se repliega bajo el índice.
function grip({tube},make){
 const glove='#254966',pad='#172f46',side='#19344d',cuff='#0c4353';
 function joint(p,r,c){
   const [x,y,z]=p;
   for(let i=-3;i<3;i++){
     let a=i*PI/6,b=(i+1)*PI/6;
     tube([x,y+r*Math.sin(a),z],[x,y+r*Math.sin(b),z],r*Math.cos(a),c,'sponge',10,r*Math.cos(b),false)
   }
 }
 function finger(pts,r,c=glove){
   pts.forEach((p,j)=>{
     if(j)tube(pts[j-1],p,r[j-1],c,'sponge',12,r[j],false);
     joint(p,r[j],c)
   })
 }
 make('index',()=>{
   finger([[.123,.027,.072],[.084,.072,.036],[.04,.089,.011],[.003,.078,.002]],[.021,.019,.016,.015]);
   tube([.003,.064,.002],[.004,.070,.004],.012,pad,'sponge',12,.015)
 });
 make('thumb',()=>{
   finger([[.139,-.034,.113],[.082,-.068,.078],[.043,-.082,.034],[.004,-.079,.003]],[.034,.026,.020,.018]);
   tube([.005,-.071,.003],[.004,-.062,.003],.016,pad,'sponge',12,.012)
 });
 make('glove',()=>{
   finger([[.131,.022,.065],[.161,-.004,.091],[.191,-.028,.111]],[.049,.061,.050]);
   for(let j=0;j<3;j++){
     const u=.106+j*.014,y=.025-j*.032,z=.042-j*.012;
     finger([[u+.032,y,z+.03],[u-.016,y+.007,z],[u-.027,y-.021,z-.007],[u+.001,y-.029,z+.006]],[.019,.018,.016,.014],j===2?side:glove)
   }
   tube([.186,-.025,.106],[.239,-.065,.134],.05,side,'sponge',16,.045);
   tube([.203,-.04,.117],[.25,-.072,.142],.06,pad,'sponge',16,.058);
   tube([.233,-.059,.133],[.88,-.515,.33],.069,cuff,'sponge',16,.106);
   tube([.252,-.073,.140],[.271,-.087,.149],.073,amber,'sponge',16,.075)
 })
}
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>{const t=clamp(x);return t*t*(3-2*t)};
const mix=(a,b,u)=>a+(b-a)*u;
const vector=(a,b,u)=>a.map((x,j)=>mix(x,b[j],u));
const shelf=i=>[rx(i),-.363,-.010],slot=j=>[xs[j],.111,-.008];
const raised=p=>[p[0],p[1],.10];
const aperturaMax=.033;
// Se llega primero a la perpendicular del objeto. La apertura de la
// pinza y el movimiento de la muñeca tienen fases independientes.
function retirar(p,f){
 const u=smooth(f),v=smooth((f-.22)/.78);
 return [p[0]+(.327-p[0])*.78*v,p[1]-(p[1]+.685)*v,p[2]+.081*smooth(f/.36)+.14*u]
}
function gesture(ui,now,lever){
 const a=ui.motion;
 let aim=[xs[Math.min(ui.cursor,xs.length-1)],-.091,.135];
 if(ui.slide&&now-ui.slide.at<125)aim=vector(ui.slide.from,aim,smooth((now-ui.slide.at)/125));
 if(!a)return ui.held!=null?{hand:aim,id:ui.held,pos:aim,gap:0}:null;
 const {id,kind,at}=a,t=clamp((now-a.start)/a.length);
 const p=slot(at),v=shelf(id);
 if(kind==='pull'){
   // El centro del asa recorre el mismo arco que la palanca, también en Z.
   const c=Math.cos(lever),h=Math.sin(lever);
   const asa=[.222,-.158+.069*c-.046*h,-.034+.069*h+.046*c];
   const open=1-smooth((t-.106)/.082)+smooth((t-.68)/.089);
   return {hand:retirar(asa,Math.max(1-t/.13,(t-.73)/.27)),palanca:true,gap:aperturaMax*open}
 }
 const pick=kind==='pick',put=kind==='place',cancel=kind==='return',start=pick?v:p;
 const end=put?p:cancel||kind==='remove'?v:aim;
 const from=put||cancel?a.from:raised(start),to=pick?aim:raised(end);
 let pos=start,hand,gap=0;
 if(pick||kind==='remove'){
   gap=aperturaMax*(1-smooth((t-.151)/.10));
   pos=vector(start,from,smooth((t-.253)/.167));
   hand=retirar(pos,1-t/.171);
   if(t<.42)return {hand,id,pos,gap}
 }
 const u=pick||kind==='remove'?(t-.42)/.58:t;
 if(pick){
   pos=vector(from,to,smooth(u));pos[2]+=.044*Math.sin(PI*smooth(u));
   return {hand:pos,id,pos,gap:0}
 }
 pos=vector(from,to,smooth(u/.34));pos[2]+=.034*Math.sin(PI*smooth(u/.34));
 if(u>.34)pos=vector(to,end,smooth((u-.34)/.23));
 const release=(u-.66)/.34;gap=aperturaMax*smooth((u-.578)/.103);
 hand=retirar(pos,release);
 return {hand,id,pos,gap}
}
function powerLight(s,time,reduced){
 if(E.off(s))return 1;
 if(!E.boot(s))return 0;
 const t=(time-s.power.restored)/s.speed;
 if(reduced)return 1-smooth(t/820);
 return t<190?1:t<360?.23:t<620?.94:t<850?.08:t<1100?.64:1-smooth((t-1100)/515)
}
QX.cajaElectrica=(O,sim)=>{
 const all=O.actors,keys=Object.keys(all).filter(n=>n.startsWith('pw_'));
 if(!keys.length)return ()=>{};
 const models=Object.fromEntries(keys.map(k=>[k.slice(3),all[k]]));
 for(const a of Object.values(models))a.copies=[];
 const doors=[0,0],levers=[0,0];
 let serial;
 return function draw(ui,s,dt){
   const sc=sim.scene,now=ui.now;
   sc.failure=powerLight(s,now,sim.reducirMovimiento);
   for(const a of Object.values(models))a.copies.length=0;
   if(!s)return;
   if(ui.active){
     for(const a of Object.values(all))if(a.hand||a.key.startsWith('primera'))a.visible=false;
     if(O.hand)all['c'+O.hand.j].visible=false
   }
   const power=s.power;
   // Un reinicio puede llegar con la puerta abierta a mitad de una animación.
   // El turno nuevo todavía no tiene cifras para los visores del turno anterior.
   if(serial!==power?.serial){
     serial=power?.serial;
     doors.fill(0);levers.fill(0)
   }
   E.sites.forEach((m,k)=>{
     const c=Math.cos(m.rot),h=Math.sin(m.rot);
     const put=(key,x=0,y=0,z=0,rot=0,pitch=0,size=1)=>{
       const a={door:{},pitch,size,radius:1.1};
       O.pose(a,m.x+c*x+h*z,m.y+y,m.z-h*x+c*z,m.rot+rot);models[key].copies.push(a);return a
     };
     const local=ui.index===k,live=E.off(s),pending=local&&ui.pending;
     let b=power?.boards[k];
     const latched=b?.latched;
     if(b&&pending&&pending.kind!=='pull'){
       b={...b,slots:b.slots.slice()};
       b.slots[pending.at]=pending.kind==='place'?pending.id:null
     }
     const whileStarting=E.boot(s)&&now-power.restored<2000*s.speed;
     const viewing=local||b?.user!=null||whileStarting&&doors[k]>.1;
     const delta=sim.reducirMovimiento?1:dt/.59;
     doors[k]=clamp(doors[k]+(viewing?delta:-delta));
     const open=smooth(doors[k]);
     put('base'+k);put('lid',-.376,0,.009,-open*3.04);
     const blink=Math.floor(now/s.speed/350)%2;
     const led=(x,y,z,t)=>put(t,x,y,z+.015);
     led(.277,.367,-.076,live?'red':'green');
     if(!open){
       if(live)put(blink?'red':'dim',0,.226,.033);
       levers[k]=0;return
     }
     if(!power?.nums)return;
     const b2=power.boards[1-k],ok=E.valid(power,b);
     const reading=(local&&live&&ui.meter)||E.meter(power.nums,b.slots);
     const ready=E.valid(power,b2);
     const sync=latched||b.pulled!=null;
     const pulling=local&&ui.motion?.kind==='pull'&&ui.frame-ui.motion.start>100;
     const down=sync||pulling||pending?.kind==='pull';
     levers[k]=clamp(levers[k]+(down?1:-1)*dt/.23);
     const angle=1.91*smooth(levers[k]);
     const gestureNow=local?gesture(ui,ui.frame,angle):null;
     put('lever',.222,-.158,-.034,0,angle);
     led(-.286,-.158,-.055,ok?'green':'red');
     led(-.154,-.158,-.055,ready?'green':'red');
     led(-.022,-.158,-.055,sync?'green':ok&&(ready||power.sequential)?'amber':'dim');
     const number=(str,x,y,z,style,scale=1)=>{
       const w=.034*scale,len=str.length;
       let start=x-len*w*.5;
       for(const d of str){
         put('d'+style+'_'+(d==='-'?10:Number(d)),start+w/2,y,z,0,0,scale);
         start+=w
       }
     };
     number(String(E.initial),startX,indicador.visorY,indicador.frenteZ,4,1.09);
     let conducting=true;
     for(const [j,x] of xs.entries()){
       const cx=x+indicador.dx;
       number(String(power.nums[j]),cx,indicador.visorY,indicador.frenteZ,0,1.09);
       conducting=conducting&&b.slots[j]!=null;
       const warn=local&&ui.warn===j&&ui.frame<ui.until;
       const color=warn?Math.floor(ui.frame/105)%2?'red':'dim':conducting?'green':'dim';
       led(cx,indicador.luzY,indicador.baseZ,color);
       if(warn&&color==='red')put('slotWarn',x)
     }
     const gauge=(value,y,style)=>{
       const str=E.display(value);
       number(str,gauges.x,y,-.035,style)
     };
     gauge(reading.current,gauges.actual,reading.gap>=0?3:ok?0:1);
     gauge(reading.preview,gauges.previa,4);
     gauge(power.goal,gauges.meta,2);
     for(const j of E.tray){
       if(gestureNow?.id===j||local&&ui.held===j)continue;
       const index=b.slots.indexOf(j);
       put('fuse'+(j>>1),...(index<0?shelf(j):slot(index)))
     }
     if(!local||!live||open<.79)return;
     const fade=sim.reducirMovimiento||Math.sin(ui.frame/201)>.06?'':'Low';
     if(ui.row===0){
       for(const j of E.pieces(E.types[ui.pick]))if(!b.slots.includes(j))put('spare'+fade,rx(j),-.365,.015);
       if(reading.preview!=null)put('slotLow',xs[reading.at])
     }else if(ui.cursor===xs.length)put('pull'+fade,.222,-.158,-.011);
     else if(ui.warn!==ui.cursor||ui.frame>=ui.until)put('slot'+fade,xs[ui.cursor]);
     if(gestureNow){
       const {hand,id,pos,gap}=gestureNow;
       if(id!=null)put('fuse'+(id>>1),...pos);
       const glove=put('glove',...hand);
       if(models.glove.articulado)glove.agarreTablero={palanca:!!gestureNow.palanca,apertura:gap/aperturaMax,angle,reach:hand.map(x=>x*100)};
       else for(const side of [-1,1])put(side>0?'index':'thumb',hand[0],hand[1]+(gestureNow.palanca?-.04:gap)*side,hand[2])
     }
   })
 }
};
})();
