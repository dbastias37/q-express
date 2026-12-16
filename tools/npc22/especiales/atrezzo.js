// Accesorios de la segunda visita. La ilustración de portada, la costura de
// los pliegues y el esmalte de los herrajes son piezas de la malla.
import * as T from 'three';
import {group,box as b,ball as bead,ring,mesh,form,cord,lock,shell,PI,TAU,cos,sin,sample} from '../forma.js';
const ink=0x191927,night=0x302132,red=0xdd172e,tomato=0xff4844,garnet=0x871334,shadow=0x531128,
 creme=0xffedce,gold=0xe8a844,light=0xffdf8f,white=0xfffdf5,peach=0xf7bea0,
 sky=0x56bfe5,blue=0x006cb3,silver=0xb4c7d4,yellow=0xffbc13,green=0x296942;
const sides=[-1,1];
const part=(g,x,y,z)=>group(g,'Detalle',x,y,z);
function disc(g,c,x,y,z,r,d=.024,n=22){
 const o=mesh(g,new T.CylinderGeometry(r,r,d,n),c,x,y,z);
 o.rotation.x=PI/2;return o
}
function patch(g,c,z,pts,d=.014){
 const shape=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)));
 mesh(g,new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),c,0,0,z)
}
function strip(g,c,x,y,z,w,h=.014,a=0){
 const m=b(g,c,x,y,z,w,h,.01);m.rotation.z=a;return m
}
function stitch(g,x,y,z,width,n,c=light){
 for(let j=0;j<n;j++)strip(g,c,x+width*((j+.5)/n-.5),y,z,width*.53/n,.008)
}
function handbag(g){
 form(g,garnet,[[0,.016,.02],[.001,1.009,.336],[.058,1.063,.37],[.3,1.034,.352],[.98,.941,.274],[1.215,.891,.239],[1.23,.805,.214],[1.24,.008,.005]],48,2,.25);
 for(const d of sides){
  const p=part(g,0,0,0);if(d<0)p.rotation.y=PI;
  // Fuelle, ribete, asa y protector bajo el bolso.
  cord(p,shadow,[[.849,1.182,.216],[.92,.781,.244],[.995,.11,.29],[.815,.052,.351],[0,.052,.37],[-.815,.052,.351],[-.995,.11,.29],[-.92,.781,.244],[-.849,1.182,.216]],.018);
  cord(p,shadow,[[.882,1.226,0],[.95,.656,0],[1.066,.074,0]],.016);
  b(p,shadow,0,1.035,.249,1.785,.386,.093,.044).rotation.x=-.143;
  b(p,0x981937,0,1.057,.258,1.768,.358,.102,.048).rotation.x=-.143;
  stitch(p,0,.917,.336,1.68,25,0xe58564);
  for(const side of sides){
   b(p,shadow,.744*side,.615,.301,.124,1.108,.054,.021).rotation.x=-.144;
   b(p,gold,.744*side,.754,.325,.136,.052,.044,.009);
   b(p,shadow,.518*side,1.093,.313,.132,.224,.06,.02);
   b(p,gold,.518*side,1.121,.346,.101,.096,.037,.012);
   ring(p,light,.518*side,1.239,.31,.068,.018,16);
   bead(p,light,.518*side,1.101,.371,.019);
  }
  const path=[[-.518,1.292,.313],[-.503,1.585,.285],[-.336,1.832,.26],[0,1.917,.248],[.336,1.832,.26],[.503,1.585,.285],[.518,1.292,.313]];
  cord(p,shadow,path,.058,12,5);
  cord(p,0xcd4351,path.map(([x,y,z])=>[x,y,z+.052]),.011,8,5);
  if(d>0){
   b(p,shadow,0,.821,.337,.312,.316,.069,.039);
   b(p,gold,0,.801,.38,.265,.208,.042,.024);
   b(p,night,0,.801,.405,.159,.067,.014);
   b(p,light,0,.801,.419,.115,.035,.022,.011);
   for(const h of sides)disc(p,light,h*.102,.802,.402,.014,.018);
  }else{
   b(p,shadow,0,.604,.33,1.133,.044,.021);
   stitch(p,0,.604,.349,1.119,24);b(p,gold,-.469,.537,.365,.052,.149,.024,.01).rotation.z=-.32
  }
 }
}
function sweater(g){
 b(g,0xc2a486,0,.042,0,2.194,.084,1.55,.035);
 b(g,creme,0,.106,0,2.21,.115,1.568,.043);
 b(g,light,0,.11,0,2.211,.026,1.569);
 b(g,0x034879,0,.288,0,2.084,.265,1.415,.12);
 b(g,blue,0,.48,0,2.107,.312,1.422,.136);
 b(g,0x087bbf,0,.647,.547,1.959,.193,.355,.087);
 for(let j=-19;j<=19;j++)b(g,0x07639b,.048*j,.671,.546,.016,.161,.361,.008);
 // Cuello de punto doble, etiqueta interior y mangas dobladas en cruz.
 bead(g,0x083759,0,.635,-.305,.414,.067,.238,30);
 const collar=ring(g,0x058bd2,0,.672,-.309,.409,.065,40);collar.rotation.x=PI/2;collar.scale.y=.626;
 b(g,white,0,.705,-.431,.178,.009,.086);b(g,gold,0,.711,-.433,.124,.005,.022);
 for(const d of sides){
  const sleeve=part(g,.458*d,d>0?.726:.821,.135);sleeve.rotation.y=d*.622;
  b(sleeve,blue,0,0,0,1.215,.205,.421,.1);
  b(sleeve,0x055d9d,-d*.508,0,0,.246,.21,.425,.055);
  for(let j=0;j<7;j++)b(sleeve,0x0784c5,-d*(.406+.033*j),.009,0,.012,.206,.431,.005);
  cord(sleeve,0x1499d6,[[d*.521,.074,.174],[0,.09,.18],[-d*.38,.09,.18]],.009);
  for(let j=0;j<6;j++)b(g,0x1387cd,d*.824,.474-.022*j,-.714,.225,.01,.01)
 }
 b(g,creme,.534,.465,.714,.342,.121,.018,.007);
 strip(g,0x775329,.537,.471,.727,.206,.019);
}
function magazine(g){
 for(let i=0;i<4;i++){
  const c=[0x253351,0xfc8e79,0x25788c,0xffc585][i];
  const a=part(g,(i-1.5)*.087,.96,.116*(i-1.5));a.name='Revista '+i;a.rotation.y=(i-1.5)*.069;
  b(a,creme,0,0,0,1.471,1.896,.101,.015);
  b(a,c,-.729,0,0,.044,1.917,.122,.019);
  for(const d of sides)b(a,c,0,0,d*.055,1.492,1.917,.017);
  for(let j=0;j<3;j++)b(a,white,-.756,.727-.05*j,0,.009,.022,.091);
  if(!i){
   disc(a,0x507098,0,.166,-.069,.469);
   for(let l=0;l<6;l++)strip(a,creme,.056,-.419-l*.055,-.07,.999-l*.058);
   b(a,white,-.53,-.801,-.069,.268,.163,.013);
   for(let j=0;j<10;j++)strip(a,ink,-.623+j*.021,-.802,-.08,.006+.008*(j%2),.117)
  }
  if(i!==3)continue;
  disc(a,0xffedcc,.116,-.014,.071,.546);
  patch(a,ink,.097,[[-.52,-.948],[-.136,-.376],[-.312,-.126],[-.077,-.061],[.181,-.067],[.308,-.171],[.111,-.374],[.562,-.948]]);
  patch(a,0x343442,.11,[[-.378,-.941],[-.105,-.408],[-.174,-.946]]);
  bead(a,ink,.051,.188,.096,.238,.275,.054);
  bead(a,peach,.096,.174,.118,.146,.217,.048);
  b(a,peach,.074,-.041,.132,.146,.217,.037);
  strip(a,red,.169,.079,.169,.067,.019);
  bead(a,red,.005,.336,.159,.26,.151,.047).rotation.z=.149;
  bead(a,tomato,.011,.291,.169,.474,.046,.043).rotation.z=.149;
  disc(a,white,-.095,.117,.147,.036,.014);
  patch(a,red,.163,[[-.16,-.029],[.136,.006],[.238,-.089],[-.143,-.148],[-.555,-.523],[-.442,-.149]]);
  for(const d of sides)strip(a,red,.493*d,-.656,.129,.293,.023);
  // Cabecera geométrica MODA.
  const title=part(a,0,.714,.098);
  for(const x of [-.578,-.369,.079])strip(title,ink,x,0,0,.04,.265);
  for(const d of sides){
   strip(title,ink,-.474+d*.05,.039,0,.04,.183,d*.573);
   strip(title,ink,.459+d*.059,0,0,.042,.281,d*.399)
  }
  ring(title,ink,-.149,0,0,.109,.021,20).scale.y=1.098;
  cord(title,ink,[[.077,.117,0],[.196,.101,0],[.256,0,0],[.196,-.101,0],[.077,-.117,0]],.021);
  strip(title,ink,.459,-.031,0,.143,.032);
  for(let j=0;j<3;j++)strip(a,ink,-.519,.243-j*.064,.099,.275-.059*j,.027)
 }
}
function heels(g){
 b(g,night,0,.068,0,2.373,.136,1.198,.047);
 b(g,creme,0,.144,0,2.328,.079,1.133,.038);
 for(const d of sides){
  b(g,night,d*1.162,.17,0,.051,.321,1.163,.016);
  b(g,night,0,.17,d*.578,2.35,.321,.053,.021);
  strip(g,gold,0,.284,d*.606,2.311,.022);
  b(g,light,.797*d,.154,d*.606,.446,.147,.018);
  strip(g,shadow,.798*d,.172,d*.621,.266,.026);
  const p=part(g,.074*d,.171,.246*d);
  // Una pieza continua desde la puntera hasta el talón.
  const profile=[[-1,.144,.012,.044],[-.844,.093,.162,.191],[-.511,.063,.226,.246],[-.292,.08,.199,.176],[.064,.261,.133,.094],[.481,.681,.153,.103],[.678,.753,.179,.26],[.856,.741,.116,.284],[.895,.734,.008,.272]];
  const geo=shell(24,40,(u,t)=>{
   const [x,y,w,h]=sample(profile,t),a=TAU*u;
   return [x,y+.5*h*(1-cos(a)),-w*sin(a)]
  });
  mesh(p,geo,red);
  lock(p,shadow,profile.map(([x,y,w])=>[x,y,.0,.026,w+.005]),[0,0,1],16,4);
  lock(p,peach,profile.slice(3).map(([x,y,w,h])=>[x,y+h-.004,0,.013,w*.78]),[0,0,1],12,4);
  lock(p,red,[[.719,.01,0,.035],[.719,.446,0,.048],[.703,.65,0,.093],[.653,.74,0,.16]],[0,0,1],14,4);
  b(p,ink,.719,.025,0,.075,.055,.091,.019);
  for(const side of sides)cord(p,tomato,profile.slice(1,-1).map(([x,y,w,h])=>[x,y+h*.72,w*.924*side]),.009)
 }
}

function helmet(g){
 const line=[[0,.14,.114,0],[.002,.796,.946,.084],[.13,.89,1.014,.089],[.366,.979,1.068,.065],[.797,1.016,1.064,.009],[1.249,.951,.984,-.031],[1.587,.739,.802,-.061],[1.799,.422,.451,-.05],[1.893,.002,.002,-.028]];
 form(g,yellow,line,56,5,.9);
 form(g,ink,[[-.015,.01,.01],[-.015,.838,.966,.09],[.026,.867,.987,.09],[.078,.879,1,.09]],48,2,.9);
 // Pintura continua desde la frente hasta el borde posterior.
 for(const d of sides){
  const stripe=part(g,0,0,0);if(d<0)stripe.rotation.y=PI;
  mesh(stripe,shell(12,42,(u,t)=>{
   const [y,w,r,z]=sample(line,.13+.87*t),x=(u-.5)*Math.min(.273,w*1.82);
   return [x,y+.007,z*d+r*(1-(Math.abs(x)/w)**(2/.9))**(.9/2)+.007]
  },false),ink)
 }
 bead(g,ink,0,1.89,-.036,.123,.014,.101);
 for(const d of sides){
  strip(g,ink,.366*d,.238,1.092,.247,.052,d*.21).rotation.y=.349*d;
  strip(g,ink,.381*d,.326,1.098,.246,.044,d*.21).rotation.y=.349*d;
 }
 function viz(c,w,start,end,push){
  mesh(g,shell(56,9,(u,t)=>{
   const a=(u-.5)*w,h=sin(a)**2;
   const [y,x,r,z]=sample(line,start+(end-start)*t+.065*h*(1-t)-.036*h*t);
   return [(x+push)*Math.sign(a)*Math.pow(Math.abs(sin(a)),.9),y,z+(r+push)*Math.pow(cos(a),.9)]
  },false),c)
 }
 viz(ink,2.96,.378,.689,.03);viz(0x273548,2.84,.4,.664,.042);
 viz(0x638698,2.79,.616,.649,.049);viz(silver,2.735,.642,.65,.052);
 for(const d of sides){
  const side=part(g,d*1.016,.953,.139);side.rotation.y=d*PI/2;
  disc(side,ink,0,0,0,.211,.072);disc(side,silver,0,0,.051,.133,.039);
  disc(side,night,0,0,.083,.079,.033,6);strip(side,gold,0,0,.102,.098,.026,.563);
  for(let j=0;j<3;j++)strip(side,ink,.278*d,.179+.067*j,-.057,.186,.023,.28*d)
 }
 b(g,ink,0,.404,-.984,.581,.181,.056,.023);
 for(let j=-2;j<=2;j++)strip(g,silver,.093*j,.404,-1.017,.034,.095,.359);
 bead(g,white,-.355,1.628,.611,.121,.034,.026).rotation.z=.43
}
function bouquet(g){
 form(g,0xcaa878,[[0,.01],[0,.366],[.083,.389],[.113,.284],[.158,.201],[.702,.224],[.839,.483],[.932,.507]],28,2);
 form(g,creme,[[.117,.284],[.191,.247],[.708,.27],[.788,.375],[.833,.474]],28);
 for(let j=0;j<4;j++)ring(g,gold,0,.244+j*.121,0,.249+.006*j,.013).rotation.x=PI/2;
 for(let j=0;j<13;j++){
  const v=part(g,0,.753,0);v.rotation.y=TAU*j/13;
  bead(v,j%2?0x518848:green,0,.204,.526,.135,.094,.554,12).rotation.x=.021+.12*sin(j*2);
 }
 for(let j=0;j<11;j++){
  const a=TAU*j/7,inner=j>=7,theta=inner?TAU*j/4:a;
  const rad=inner?.291:.678;
  const rose=part(g,rad*sin(theta),inner?1.426:1.194,rad*cos(theta));
  rose.rotation.y=theta;rose.rotation.x=inner?.409:1.125;
  bead(rose,green,0,-.203,0,.189,.135,.179,10);
  for(let i=0;i<9;i++){
   const q=part(rose,0,0,0);q.rotation.y=i*2.4;
   const r=i/9;
   bead(q,i%3?white:creme,0,.005+r*.109,.236-.211*r,.183-r*.066,.204-r*.068,.081,10).rotation.x=.566-r*.798
  }
  bead(rose,light,0,.231,0,.055,.032,.055,9)
 }
 for(const d of sides){
  bead(g,peach,.171*d,.685,.335,.187,.095,.061,13).rotation.z=.318*d;
  b(g,peach,.162*d,.478,.341,.103,.426,.041,.017).rotation.z=.498*d;
 }
 bead(g,gold,0,.663,.397,.089,.073,.043)
}
function convertible(g){
 // Carrocería roja, aletas curvas, banda azul y parabrisas enmarcado.
 const car=part(g,0,0,0);car.name='Auto';car.rotation.y=.22;
 b(car,ink,0,.26,0,2.56,.157,.937,.074);
 b(car,red,0,.488,0,2.642,.487,1.057,.179);
 b(car,night,.127,.711,0,1.289,.088,.802,.043);
 b(car,red,-.858,.689,0,.914,.253,.933,.113);
 b(car,red,1.019,.663,0,.624,.226,.891,.09);
 for(const d of sides){
  b(car,white,-.859,.814,.076*d,.821,.01,.037);
  b(car,white,1.023,.778,.076*d,.516,.01,.037);
  b(car,silver,1.293*d,.31,0,.164,.117,1.081,.034);
  b(car,creme,.314,.827,.195*d,.396,.136,.357,.054);
  b(car,creme,.566,.925,.195*d,.154,.409,.344,.065).rotation.z=-.164;
  b(car,red,.151,.656,.458*d,1.252,.257,.109,.051);
  b(car,silver,.012,.528,.527*d,2.117,.036,.02);
  b(car,silver,.41,.68,.533*d,.173,.041,.032,.012);
  for(const e of sides){
   const wheel=part(car,.846*e,.277,.482*d);
   if(d<0)wheel.rotation.y=PI;
   bead(wheel,red,0,.267,-.092,.445,.259,.193);
   const hub=part(wheel,0,0,0);hub.name='Rueda '+d+' '+e;
   disc(hub,ink,0,0,.044,.279,.189,28);
   disc(hub,creme,0,0,.142,.196,.02);disc(hub,silver,0,0,.166,.134,.048);
   disc(hub,blue,0,0,.195,.073,.023,14);
   for(let j=0;j<5;j++)disc(hub,0x647684,.108*sin(TAU*j/5),.108*cos(TAU*j/5),.192,.016,.012,8)
  }
  const head=part(car,-1.285,.597,.344*d);head.rotation.y=-PI/2;
  disc(head,silver,0,0,0,.152,.108);disc(head,light,0,0,.062,.113,.029);
  const rear=part(car,1.304,.56,.341*d);rear.rotation.y=PI/2;
  disc(rear,silver,0,0,0,.11,.041);disc(rear,tomato,0,0,.039,.083,.053)
 }
 b(car,blue,-.86,.817,0,.813,.011,.119);b(car,blue,1.021,.779,0,.512,.008,.122);
 b(car,ink,-1.325,.509,0,.061,.236,.375,.028);
 for(let i=-1;i<=1;i++)b(car,silver,-1.361,.512+i*.065,0,.021,.022,.374);
 b(car,creme,1.33,.504,0,.029,.134,.373);b(car,blue,1.352,.509,0,.016,.041,.289);
 const wind=part(car,-.345,.907,0);wind.rotation.z=-.391;
 b(wind,silver,0,0,0,.068,.405,.943,.027);
 b(wind,sky,0,.001,0,.074,.335,.869,.031);
 for(const d of sides)b(wind,white,.041*d,.021,.191,.015,.279,.044).rotation.x=.46;
 ring(car,ink,-.134,.902,.214,.123,.019).rotation.y=-PI/2
}
function travel(g){
 b(g,shadow,0,.545,0,2.208,1.082,.208,.085);
 b(g,garnet,0,.601,.068,2.137,1.139,.116,.052);
 for(let j=0;j<2;j++){
  const ticket=part(g,.106-.211*j,1.046+j*.261,.167-.052*j);
  ticket.rotation.z=j?.091:-.075;
  b(ticket,creme,0,0,0,1.654,.726,.046,.022);
  for(const d of sides){
   const face=part(ticket,0,0,.028*d);if(d<0)face.rotation.y=PI;
   strip(face,j?red:blue,0,.28,0,1.654,.124);
   for(let k=0;k<3;k++)strip(face,ink,-.248,.112-k*.081,0,.52-.087*k,.021);
   for(let k=0;k<11;k++)strip(face,ink,.494+.023*k,-.018,0,k%3?.009:.017,.311-k%2*.041);
   for(let k=-2;k<3;k++)strip(face,gold,.39,k*.089,0,.015,.056);
   disc(face,white,-.648,.046,.004,.139);disc(face,red,-.648,.046,.019,.079);
   patch(face,night,.022,[[.044,.012],[.15,.036],[.123,.17],[.151,.169],[.223,.045],[.341,.045],[.35,.017],[.227,-.006],[.175,-.147],[.142,-.147],[.155,-.011],[.057,-.024]])
  }
 }
 const pass=part(g,-.434,.812,.242);pass.rotation.z=-.092;
 b(pass,0x11384b,0,0,0,1,1.337,.143,.039);b(pass,0x0c2335,-.46,0,0,.055,1.334,.147,.026);
 ring(pass,light,0,.156,.076,.238,.016,28);
 ring(pass,light,0,.156,.078,.237,.011).scale.x=.487;
 for(let i=-1;i<=1;i++)strip(pass,light,0,.158+i*.103,.084,.456-.041*Math.abs(i),.017);
 strip(pass,light,0,.52,.077,.632,.061);
 b(g,shadow,0,.264,.285,2.201,.501,.128,.065);
 stitch(g,0,.452,.356,2.009,31);stitch(g,0,.074,.356,2.009,31);
 b(g,garnet,.862,.506,.186,.414,.256,.378,.055);
 disc(g,gold,.826,.51,.387,.081);disc(g,light,.826,.51,.402,.044);
 for(const y of [.084,.99])stitch(g,0,y,-.112,2.044,34);
 b(g,gold,0,.526,-.117,.411,.162,.027,.009);strip(g,shadow,0,.526,-.136,.286,.043)
}
const parcels={miranda:[handbag,sweater,magazine,heels],beatrix:[helmet,bouquet,convertible,travel]};
export function atrezzo(id,i){
 const make=parcels[id]?.[i];
 if(!make)return null;
 const g=group(null,'Encomienda '+id+' '+(i+1));make(g);return g
}
