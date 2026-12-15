/* Perfiles de marca/logo_inverso.svg en décimas de unidad, con los huecos
   en sentido inverso. Comparten el mismo contorno el frontal, el canto y la luz. */
(()=>{
 const perfiles={
  Q:[[230,30,590,30,637,33,678,42,712,58,740,80,762,108,778,142,787,183,790,230,790,590,787,637,778,678,762,712,740,740,712,762,678,778,637,787,590,790,230,790,183,787,142,778,108,762,80,740,58,712,42,678,33,637,30,590,30,230,33,183,42,142,58,108,80,80,108,58,142,42,183,33],[270,200,239,204,218,218,204,239,200,270,200,550,204,581,218,602,239,616,270,620,550,620,581,616,602,602,616,581,620,550,620,270,616,239,602,218,581,204,550,200,480,200,480,370,410,330,340,370,340,200]],
  cola:[[390,480,620,480,910,820,680,820]],
  guion:[[68,-197,68,-311,363,-311,363,-197]],
  e:[[295,14,259,12,225,6,194,-4,165,-17,138,-35,115,-55,94,-79,77,-106,63,-136,54,-168,48,-203,46,-241,46,-253,48,-291,54,-326,63,-358,77,-388,94,-415,114,-439,137,-459,163,-477,192,-490,224,-500,257,-506,293,-508,328,-506,361,-500,391,-490,419,-476,467,-437,503,-386,516,-356,525,-324,531,-290,533,-253,533,-210,173,-210,176,-186,184,-164,195,-145,211,-127,230,-114,251,-104,274,-98,299,-96,323,-97,345,-101,362,-109,377,-119,398,-143,414,-169,517,-116,500,-89,477,-59,446,-31,406,-7,357,9],[174,-304,405,-304,402,-324,395,-342,385,-359,371,-373,355,-384,336,-392,315,-397,292,-398,268,-397,246,-392,227,-384,211,-373,187,-342]],
  x:[[26,0,205,-249,28,-494,173,-494,286,-330,304,-330,416,-494,562,-494,384,-249,564,0,416,0,304,-166,286,-166,173,0]],
  p:[[70,199,70,-494,193,-494,193,-434,211,-434,233,-462,264,-486,284,-495,308,-502,335,-507,367,-508,396,-506,424,-501,451,-491,477,-479,501,-462,523,-442,542,-419,559,-392,572,-363,582,-330,588,-294,590,-255,590,-239,588,-200,582,-164,572,-131,559,-102,542,-75,523,-52,501,-32,477,-15,451,-3,424,7,396,12,367,14,325,11,291,3,264,-8,243,-23,226,-40,213,-57,195,-57,195,199],[329,-96,357,-98,382,-105,405,-117,426,-133,443,-154,455,-179,462,-208,464,-242,464,-252,462,-286,454,-315,442,-340,425,-361,405,-377,382,-389,356,-396,329,-398,301,-396,276,-389,253,-377,232,-361,215,-340,203,-315,196,-286,193,-252,193,-242,196,-208,203,-179,215,-154,232,-133,253,-117,276,-105,301,-98]],
  r:[[70,0,70,-494,193,-494,193,-438,211,-438,226,-464,248,-482,275,-493,307,-496,367,-496,367,-384,305,-384,261,-378,226,-359,213,-345,203,-327,197,-306,195,-281,195,0]],
  s:[[275,14,229,11,187,3,150,-10,117,-28,89,-51,67,-79,51,-111,42,-147,157,-177,167,-146,181,-123,199,-105,222,-94,247,-88,275,-86,313,-90,340,-101,355,-118,361,-139,356,-160,341,-175,315,-186,277,-195,249,-200,199,-212,154,-228,116,-248,86,-276,74,-292,66,-311,61,-332,60,-356,63,-390,73,-421,90,-447,114,-469,143,-486,176,-498,213,-506,255,-508,295,-506,331,-499,363,-487,392,-471,417,-451,438,-429,453,-403,464,-375,348,-339,336,-371,315,-392,288,-404,255,-408,223,-405,200,-396,186,-381,181,-362,186,-341,201,-326,225,-316,255,-309,283,-304,336,-292,384,-277,425,-257,456,-231,467,-214,475,-195,480,-173,482,-148,479,-112,468,-80,450,-52,426,-28,395,-10,360,3,320,11]],
 };
 const piezas=[['Q',0,0],['cola',0,0],['guion',87.0,71],['e',126.84,71],['x',181.13,71],['p',236.9,71],['r',297.26,71],['e',333.52,71],['s',387.8,71],['s',436.81,71]];
 // Píxeles del atlas original, respecto de la esquina del rótulo de fachada.
 const partes=piezas.map(([id,x,y])=>({
   ambar:id==='cola',
   curvas:perfiles[id].map(datos=>{
     const puntos=[];
     for(let j=0;j<datos.length;j+=2)puntos.push([42+1.36*(x+datos[j]/10),32+1.36*(y+datos[j+1]/10)]);
     return puntos
   })
 }));
 // Reservar un margen a ambos lados del corte para que al alejarse los
 // mipmaps no mezclen el negro de la máscara con el fondo del descriptor.
 const corte=724,margen=8,escala=(corte-3-2*margen)/(corte-3);
 // La zona donde antes estaba el logotipo almacena tres intensidades.
 // R es la sombra de día, G el halo blanco, B el ámbar. Se calcula una vez.
 QX.fondoLogo=(g,[x,y,,h])=>{
   g.save();g.translate(x,y);
   g.beginPath();g.rect(0,0,corte-margen,h);g.clip();
   g.fillStyle='#000';g.fillRect(0,0,corte-margen,h);
   g.translate(3*(1-escala),0);g.scale(escala,1);
   // Con suma aditiva el relleno negro deja intactos los otros canales.
   g.globalCompositeOperation='lighter';
   for(const ambar of [false,true]){
     const silueta=new Path2D();
     for(const parte of partes)if(parte.ambar===ambar)for(const curva of parte.curvas){
       curva.forEach(([u,v],i)=>i?silueta.lineTo(u,v):silueta.moveTo(u,v));
       silueta.closePath()
     }
     function sombra(color,radio,dx=0,dy=0){
       g.shadowColor=color;g.shadowBlur=radio;g.shadowOffsetX=dx;g.shadowOffsetY=dy;
       g.fill(silueta,'evenodd')
     }
     sombra('#ed0000',8,4,7);
     sombra(ambar?'#0000ad':'#00ad00',12);
     sombra(ambar?'#0000ac':'#00ac00',40)
   }
   g.globalCompositeOperation='source-over';g.shadowColor='transparent';
   const borde=g.createLinearGradient(0,0,corte,0);
   for(const [t,c] of [[0,'#000'],[.05,'transparent'],[.97,'transparent'],[1,'#000']])borde.addColorStop(t,c);
   g.fillStyle=borde;g.fillRect(0,0,corte,h);
   g.restore()
 };
 const ancho=6.93,alto=ancho*192/1024,altura=3.51,plano=()=>-.484-QX.local.frente;
 // La cámara sigue el mismo rótulo de acrílico que se ve al jugar. La bisectriz
 // de sus extremos lo mantiene centrado incluso al mirar de lado.
 QX.vistaLetrero=(t,aspecto)=>{
   const fase=t*Math.PI/13,s=Math.sin(fase);
   const x=2.05*s,d=6.45-.65*s*s,y=.58+.19*Math.sin(fase*2);
   const a=Math.atan2(x-ancho/2,d),b=Math.atan2(x+ancho/2,d);
   const centro=(a+b)/2,mitad=(b-a)/2;
   const fraccion=Math.min(.88,.78+.06*s*s+Math.max(0,1.5-aspecto)*.12,1.53/aspecto);
   const escala=fraccion*aspecto/(1.456*Math.tan(mitad)*Math.min(1,aspecto/1.13));
   const ojo=[QX.planta.hall[1]/2+x,altura-y,plano()-.06-d];
   return [ojo,Math.PI-centro,Math.atan2(y,Math.hypot(x,d)),escala]
 };
 QX.partes.push(o=>{
   const {at,N,group,face,sign,A,WH}=o;
   // Misma proyección que el atlas con sus 3 px de margen para mipmaps.
   const X=u=>(u-512)*ancho/1018,Y=v=>(96-v)*alto/186,t=(corte-3)/1018;
   group('acrílico',()=>at(o.p.hall[1]/2,altura,plano(),N,()=>{
     sign('fachada',ancho*(t-1)/2,0,0,ancho*t,0,alto,'halo',[0,0,t*escala,1]);
     sign('fachada',ancho*t/2,0,0,ancho*(1-t),0,alto,'graphic',[t,0,1-t,1]);
     for(const {ambar,curvas} of partes){
       const z=ambar?.129:.117,color=ambar?A:WH,aristas=[],niveles=new Set();
       for(const curva of curvas){
         let [a,b]=curva.at(-1);
         for(const [u,v] of curva){
           const x=X(a),y=Y(b),l=X(u),h=Y(v);
           face([[x,y,0],[x,y,z],[l,h,z],[l,h,0]],color,'canto');
           if(b!==v)aristas.push({a,b,u,v});
           niveles.add(v);a=u;b=v
         }
       }
       // Relleno par-impar por franjas. Los centros de Q, e y p quedan abiertos.
       const filas=[...niveles].sort((a,b)=>a-b);
       for(let i=1;i<filas.length;i++){
         const top=filas[i-1],bottom=filas[i],medio=(top+bottom)/2;
         const cortes=[];
         for(const {a,b,u,v} of aristas)if((b<medio)!==(v<medio)){
           const px=j=>X(a+(u-a)*(j-b)/(v-b));
           cortes.push([px(top),px(bottom)])
         }
         cortes.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
         for(let j=0;j<cortes.length;j+=2){
           const [a,b]=cortes[j],[c,d]=cortes[j+1],y=Y(top),h=Y(bottom);
           const q=[[b,h,z],[d,h,z],[c,y,z],[a,y,z]];
           if(d-b<1e-8)q.push(...q.splice(0,2));
           face(q,color,'frenteLogo')
         }
       }
     }
   }))
 })
})();
