// Las piezas se construyen mirando hacia +Z. El visor las normaliza a partir de su volumen.
import * as T from 'three';
import {PI,TAU,sin,cos,group,ball as dot,box as slab,cord,ring,lock,form,mesh,shell} from '../forma.js';
const black=0x191627,jet=0x10111c,coal=0x302c40,navy=0x173755,marine=0x125675,cyan=0x78ddea,
      honey=0xffdb79,gold=0xeaa539,brass=0xad6320,mahogany=0x58322c,wood=0xa95a34,paper=0xffedc9,
      red=0xcc2437,scarlet=0xf34639,wine=0x822038,teal=0x137762,ivory=0xfffcf0,blue=0x408fc5;
const sides=[-1,1];
function at(g,x,y,z,rz=0){const q=group(g,'Detalle',x,y,z);q.rotation.z=rz;return q}
function cyl(g,c,x,y,z,r,h,n=28,top=r){return mesh(g,new T.CylinderGeometry(top,r,h,n),c,x,y,z)}
function disk(g,c,x,y,z,r,h=.02,n=28){return cyl(g,c,x,y,z,r,h,n).rotateX(PI/2)}
function hoop(g,c,y,r,w){return ring(g,c,0,y,0,r,w).rotateX(PI/2)}
function plate(g,c,path,z,d,k=0){return mesh(g,new T.ExtrudeGeometry(path,{depth:d,curveSegments:10,bevelEnabled:k>0,bevelSegments:2,bevelSize:k,bevelThickness:k}),c,0,0,z)}
function star(g,c,x,y,z,r,n=4){
 const p=Array.from({length:n*2},(_,i)=>{const a=i*PI/n,t=r*(i%2?.32:1);return new T.Vector2(x+sin(a)*t,y+cos(a)*t)});
 return plate(g,c,new T.Shape(p),z,.008)
}
function squareBase(g,w,d){
 slab(g,mahogany,0,.07,0,w,.14,d,.034);
 slab(g,gold,0,.108,0,w+.011,.026,d+.011,.01);
 slab(g,navy,0,.162,0,w-.09,.068,d-.09,.022)
}
function gear(g,x,y,z,r){
 const q=at(g,x,y,z);q.scale.setScalar(r);
 ring(q,gold,0,0,0,.757,.146,30);
 for(let j=0;j<12;j++){
  const a=j*TAU/12;
  slab(q,honey,.897*sin(a),.897*cos(a),0,.21,.245,.147).rotation.z=-a;
  if(j%4===0)slab(q,brass,0,0,0,.17,1.44,.075).rotation.z=-a/2
 }
 disk(q,gold,0,0,0,.272,.21,14);disk(q,black,0,0,.12,.116,.08,12)
}
function dial(g,r=1){
 const q=group(g,'Esfera horaria');q.scale.setScalar(r);
 disk(q,paper,0,0,0,1,.112,48);ring(q,gold,0,0,.05,1,.078,48);
 for(let j=0;j<12;j++){
  const a=j*TAU/12;
  slab(q,navy,.811*sin(a),.811*cos(a),.062,j%3?.053:.099,j%3?.152:.211,.03).rotation.z=-a;
 }
 for(const [a,t] of [[.98,.574],[-.76,.738]])slab(q,black,.385*t*sin(a),.385*t*cos(a),.089,.081,t*1.25,.04,.017).rotation.z=-a;
 disk(q,red,0,0,.116,.109,.066,18)
}
function softClock(g){
 // El borde de latón, las marcas horarias y la esfera siguen un mismo pliegue.
 squareBase(g,1.72,1.009);
 slab(g,0x9b5032,0,.799,-.064,1.487,1.239,.775,.077);
 for(const d of sides){
  slab(g,wood,d*.636,.801,-.056,.089,1.163,.784,.021);
  slab(g,gold,d*.636,.801,-.056,.019,1.15,.793);
  dot(g,brass,d*.638,1.238,-.466,.033,.033,.014)
 }
 slab(g,mahogany,0,.794,-.455,1.019,.812,.043,.062);
 gear(g,-.199,.873,-.507,.293);gear(g,.23,.668,-.507,.2);
 function fold(x,y,z=0){
  const u=x*(.64+.046*sin(6*y+.4))+.077*sin(y*4+.08),
   v=y*.793+1.121+.097*sin(x*7-.7)*Math.max(-y,0)**2-.062*x,
   b=.198+z, t=Math.min(PI/2,Math.max(0,(v-1.306)/.19));
  return [u,v<1.306?v:1.306+b*sin(t),.202+b*cos(t)-Math.max(0,v-1.306-.19*PI/2)]
 }
 const p=(a,r,z=0)=>fold(r*sin(a),r*cos(a),z);
 mesh(g,shell(70,27,(u,t)=>p(u*TAU,Math.max(.0001,t),.003)),0x62cfe8);
 mesh(g,shell(70,22,(u,t)=>p(u*TAU,Math.max(.0001,1-t),-.05)),navy);
 for(const [color,r,z,w] of [[brass,.993,-.021,.047],[honey,.977,.021,.032],[marine,.885,.008,.012]]){
  cord(g,color,Array.from({length:81},(_,i)=>p(TAU*i/80,r,z)),w,8,2)
 }
 for(let j=0;j<24;j++){
  const a=j*TAU/24;
  cord(g,navy,Array.from({length:4},(_,k)=>p(a,.845-k*(j%2?.023:.062),.024)),j%2?.008:.02,7,2)
 }
 for(const [a,len,c,w] of [[.995,.553,black,.027],[-1.139,.678,navy,.022],[2.93,.761,red,.01]]){
  cord(g,c,Array.from({length:11},(_,k)=>p(a,k*len/10,.041)),w,8)
 }
 dot(g,gold,...fold(0,0,.06),.062,.062,.031);
 dot(g,navy,...fold(0,0,.089),.03,.03,.016)
}
function palette(g){
 // Paleta de madera apoyada en un caballete con orificio real para el pulgar.
 squareBase(g,1.96,.709);
 const q=at(g,0,.961,.103,-.11);q.rotation.x=-.158;
 for(const d of sides){
  slab(g,mahogany,.39*d,.825,-.156,.111,1.35,.139,.016).rotation.z=d*.146;
  slab(g,brass,.39*d,.764,-.228,.037,1.21,.016).rotation.z=d*.146
 }
 slab(g,wood,0,.243,.137,1.785,.171,.381,.043);
 const outline=new T.Shape();outline.moveTo(-.91,-.21);
 outline.bezierCurveTo(-1.1,.234,-.555,.789,.19,.778);
 outline.bezierCurveTo(.958,.764,1.241,.129,.787,-.248);
 outline.bezierCurveTo(.568,-.42,.226,-.145,.06,-.478);
 outline.bezierCurveTo(-.081,-.765,-.792,-.734,-.91,-.21);
 const hole=new T.Path();hole.absellipse(.458,.043,.164,.124,0,TAU,true,-.39);outline.holes.push(hole);
 plate(q,0xc7793f,outline,-.115,.171,.026);
 const tones=[red,0xff8333,0xffdc2b,0x3aa964,0x236ad1,0x9a4dc4,ivory];
 for(const [j,[x,y]] of [[-.576,-.319],[-.699,-.004],[-.486,.301],[-.164,.471],[.194,.528],[.528,.416],[.778,.193]].entries()){
  const o=at(q,x,y,.1,.29+j*.59);
  dot(o,tones[j],0,0,0,.145,.122,.061);
  dot(o,tones[j],-.069,-.016,0,.118,.079,.042);
  dot(o,paper,-.02,.057,.049,.057,.013,.008,9)
 }
 for(let i=0;i<3;i++){
  slab(q,wood,-.091,-.211+i*.087,-.146,.915+i*.12,.025,.012).rotation.z=.08;
  dot(q,tones[i+3],-.46+i*.159,.148,-.144,.081,.033,.022)
 }
 for(const [j,a] of [.507,.84].entries()){
  const o=at(q,.117-.182*j,.046,.196+.081*j,-a);
  slab(o,brass,0,-.339,-.078-j*.04,.079,.079,.189+j*.08,.012);
  cyl(o,j?0x463159:0x23576c,0,-.22,0,.031,1.41,14,.052);
  cyl(o,honey,0,-.339,0,.055,.066,12);
  cyl(o,honey,0,.469,0,.059,.219,12,.067);
  cyl(o,brass,0,.404,0,.062,.033,12);
  lock(o,j?red:blue,[[0,.56,0,.065],[0,.67,0,.078],[.023,.77,0,.059],[.028,.873,0,.001]]);
 }
}
function phone(g){
 // Teléfono de disco. Los segmentos de la cola y las pinzas forman el auricular.
 slab(g,black,0,.115,0,1.806,.23,1.147,.112);
 slab(g,brass,0,.105,0,1.811,.041,1.147,.019);
 form(g,0x15474e,[[.17,.839,.525],[.31,.859,.516],[.593,.717,.334,-.16],[.691,.745,.308,-.173],[.721,.543,.221,-.16],[.728,.01,.01,-.16]],36,2,.52);
 const q=at(g,0,.398,.346);q.rotation.x=-.66;
 disk(q,black,0,0,.004,.373,.086,36);disk(q,gold,0,0,.059,.34,.038,36);
 disk(q,jet,0,0,.084,.18,.043);disk(q,paper,0,0,.106,.129,.014);
 for(let i=0;i<10;i++)disk(q,black,.255*sin(.32+i*.578),.255*cos(.32+i*.578),.087,.044,.027,12);
 for(const d of sides){
  slab(g,jet,.538*d,.78,-.126,.218,.196,.416,.056);
  slab(g,gold,.538*d,.832,-.126,.238,.047,.438,.02);
 }
 for(let j=0;j<12;j++)ring(g,black,-.85-.133*sin(j*.28),.781-.048*j,.074+j*.012,.078,.019,12).rotation.x=1.25;
 cord(g,jet,[[-.66,1.01,-.107],[-.912,.955,-.023],[-.859,.774,.075]],.04);
 cord(g,jet,[[-.84,.218,.19],[-.798,.237,.016],[-.732,.28,-.03]],.04);
 const l=at(g,0,1.031,-.101);l.name='Auricular';
 dot(l,red,.195,.041,0,.44,.249,.23,24);dot(l,scarlet,.351,.096,0,.295,.193,.205,20);
 for(let i=0;i<5;i++){
  const a=at(l,-.159-i*.123,.039-.011*i,0,.09);
  dot(a,i%2?scarlet:0xe5372b,0,0,0,.163,.212-i*.015,.209-i*.014,16);
 }
 for(let k=-1;k<=1;k++)dot(l,red,-.864,-.036,k*.145,.238,.087,.109).rotation.y=k*.52;
 for(const d of sides){
  const claw=at(l,.825,-.07,.356*d,.165);claw.rotation.y=-.31*d;
  cord(l,red,[[.27,-.043,.095*d],[.393,-.14,.297*d],[.761,-.075,.321*d]],.08);
  dot(claw,scarlet,0,0,0,.238,.144,.147);
  for(const t of sides)lock(claw,t===1?scarlet:red,[[.046,.046*t,0,.087],[.194,.107*t,0,.084],[.326,.088*t,0,.048],[.375,.025*t,0,.004]],[0,0,1],12);
  dot(l,black,.55,.137,d*.157,.051);dot(l,ivory,.575,.157,d*.183,.016);
  cord(l,scarlet,[[.52,.115,.12*d],[.755,.268,.217*d],[1.033,.307,.313*d],[1.17,.249,.426*d]],.017);
  for(let j=0;j<4;j++){
   const x=.223-j*.131;
   cord(l,0xe93421,[[x,0,d*.137],[x-.055,-.092,d*.272],[x-.092,-.224,d*.319],[x-.152,-.226,d*.365]],.026)
  }
 }
 slab(g,black,0,.473,-.501,.683,.225,.073,.029);slab(g,brass,0,.474,-.543,.595,.161,.018);
 for(let j=0;j<5;j++)slab(g,jet,(j-2)*.084,.474,-.557,.029,.091,.014)
}
function egg(g){
 cyl(g,navy,0,.115,0,.743,.228,44,.688);
 hoop(g,honey,.066,.722,.036);hoop(g,gold,.215,.695,.024);
 cyl(g,marine,0,.238,0,.67,.073,44,.566);
 for(let i=0;i<19;i++)dot(g,gold,.721*sin(i*TAU/19),.139,.721*cos(i*TAU/19),.018,.018,.018,8);
 const oval=form(g,gold,[[.503,.009],[.55,.248],[.755,.471],[1.033,.552],[1.355,.503],[1.62,.379],[1.824,.171],[1.855,.009]],44,4);
 const {position:p,color:c}=oval.geometry.attributes;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  const a=Math.atan2(z,x),lum=.76+.21*sin(5*a-y)+.18*cos(9*a+y*3)+.2*sin(9*y-1.24*a);
  c.setXYZ(i,.98*lum,.45*lum*lum,.049*lum**3)
 }
 for(let k=0;k<4;k++){
  const foot=at(g,0,0,0);foot.rotation.y=k*PI*.5+.785;
  lock(foot,brass,[[0,.226,.473,.113],[0,.365,.325,.078],[0,.547,.365,.051],[0,.753,.532,.059],[0,.913,.537,.018]],[1,0,0],14,3);
  dot(foot,gold,0,.73,.535,.107,.164,.066).rotation.x=.23;
  dot(foot,teal,0,.739,.589,.063,.09,.03);
 }
 cyl(g,brass,0,.392,0,.191,.269,26,.104);
 form(g,honey,[[.452,.123],[.48,.257],[.565,.325],[.616,.325],[.626,.28]],36,2);
 const shine=at(g,-.202,1.405,.45);shine.rotation.set(-.387,-.431,0);star(shine,paper,0,0,0,.111);dot(g,paper,-.304,1.272,.43,.029)
}
function raven(g){
 // El cuervo descansa en un busto de mármol de Palas, bajo la luz de la biblioteca.
 const marble=0xe9d7bd,shade=0xc0ac99,glint=0x424264;
 squareBase(g,1.42,.889);
 form(g,marble,[[.167,.426,.294],[.221,.49,.315],[.403,.614,.319],[.52,.553,.293],[.61,.26,.211],[.715,.168,.166],[.933,.196,.185]],32,2);
 dot(g,paper,0,.946,.039,.313,.409,.288,20);
 dot(g,marble,0,.911,.311,.044,.1,.052);
 cord(g,shade,[[-.06,.786,.302],[0,.772,.305],[.06,.786,.302]],.009);
 for(const d of sides){
  cord(g,shade,[[.045*d,.981,.314],[.124*d,.957,.306],[.184*d,.977,.272]],.013);
  dot(g,shade,d*.211,.892,-.071,.176,.337,.201);
  for(let j=0;j<3;j++)dot(g,marble,d*(.34-j*.008),.964-.111*j,.077,.077,.096,.092);
  for(let j=0;j<3;j++){
   const y=.463-j*.061;
   cord(g,shade,[[d*(.252+j*.085),y+.13,-.017],[d*(.243+j*.086),y+.079,.243],[d*.166,y,.302],[0,y-.089,.309]],.013)
  }
  dot(g,gold,d*.306,.473,.249,.061,.063,.03)
 }
 dot(g,marble,0,1.213,0,.389,.269,.369,24);
 lock(g,ivory,[[-.362,1.103,.143,.034],[-.179,1.171,.32,.066],[0,1.212,.353,.085],[.177,1.171,.32,.066],[.362,1.103,.143,.034]],[0,0,1],12);
 star(g,gold,0,1.23,.449,.068,5);
 const q=at(g,0,1.489,0);q.rotation.y=.345;
 dot(q,jet,-.031,.363,0,.479,.272,.261,20).rotation.z=.398;
 dot(q,black,.244,.469,0,.24,.24,.228);
 dot(q,jet,.285,.673,0,.245,.225,.215,22);
 lock(q,coal,[[.43,.683,0,.109,.09],[.582,.687,0,.088,.083],[.724,.641,0,.052,.061],[.788,.562,0,.003,.003]],[0,1,0],14);
 cord(q,jet,[[.437,.628,0],[.636,.633,0],[.731,.598,0]],.015);
 for(let j=-1;j<=1;j++)lock(q,black,[[-.221,.313,0,.099],[-.539,.216,.084*j,.099],[-.718,.11,.129*j,.086],[-.893+.061*j*j,-.007,.151*j,.001]]);
 for(const d of sides){
  dot(q,coal,-.077,.414,d*.181,.347,.161,.105,18).rotation.z=.29;
  for(let j=0;j<4;j++){
   const y=.373+j*.056,z=.218+.009*j;
   lock(q,j%2?coal:0x27253d,[[.115,y,d*z,.066],[-.112,y-.047,d*(z+.027),.065],[-.39,y-.119,d*z,.046],[-.606+j*.038,y-.197,d*.125,.001]],[0,0,d],9,2)
  }
  dot(q,honey,.387,.716,.19*d,.044);dot(q,black,.403,.717,.218*d,.026);
  dot(q,ivory,.406,.726,.235*d,.011,.011,.011,8);
  cord(q,coal,[[-.083,.207,d*.093],[.024,.007,d*.125],[.128,-.045,d*.112]],.031);
  for(let j=-1;j<=1;j++)cord(q,jet,[[.005,.017,d*.119],[.121,-.015,d*(.114+j*.067)],[.155,-.069,d*(.128+j*.065)]],.017,7,2)
 }
}
function manuscript(g){
 // El pliego se apoya boca arriba en la tapa del escritorio portátil.
 const angle=.412;
 slab(g,mahogany,0,.076,0,2.033,.152,1.175,.051);
 const rest=at(g,0,.336,0);rest.rotation.x=angle;
 slab(rest,wine,0,-.025,0,1.891,.138,1.107,.031);
 for(const d of sides){
  slab(g,gold,.774*d,.091,.582,.127,.117,.061,.016);
  dot(g,brass,.774*d,.081,.619,.029,.029,.014);
  slab(g,wood,.845*d,.286,-.429,.094,.426,.13,.019)
 }
 for(let j=0;j<3;j++){
  const page=at(rest,.025*j,.06+.025*j,0);page.rotation.y=.075*(j-1);
  slab(page,j===2?paper:0xe3c99a,0,0,0,1.747,.023,.976,.016)
 }
 for(let j=0;j<6;j++){
  const z=-.361+j*.131;
  for(let k=0;k<3;k++){
   const a=-.277+k*.361;
   cord(rest,navy,Array.from({length:14},(_,i)=>[a+i*.021,.128,z+.024*sin(i*2+j)+.013*sin(i+3*k)]),.008,5,1)
  }
 }
 cyl(rest,wine,.687,.142,.344,.128,.033,19);hoop(at(rest,.687,.171,.344),red,0,.081,.012);
 const vial=at(g,-.511,.366,.131);
 form(vial,0x15264a,[[0,.153],[.02,.25],[.343,.261],[.422,.196],[.46,.138],[.529,.127]],28,2,.64);
 for(const y of [.061,.329])cyl(vial,marine,0,y,0,.283,.034,20);
 slab(vial,honey,0,.221,.263,.225,.152,.031,.025);star(vial,navy,0,.221,.282,.055);
 cyl(vial,brass,0,.524,0,.176,.105,24);hoop(vial,gold,.575,.17,.018);cyl(vial,black,0,.58,0,.116,.011,18);
 const q=at(vial,0,.567,0,-.702);q.rotation.y=-.38;
 const path=[[0,0,0,.017],[.032,.279,0,.022],[.002,.769,0,.021],[.073,1.19,0,.017],[.212,1.52,0,.002]];
 for(const d of sides){
  lock(q,d>0?0xf3e2bb:ivory,[[.018,.252,0,.002],[d*.125,.413,0,.123,.023],[d*.121,.816,0,.145,.025],[d*.083+.072,1.173,0,.093,.021],[.215,1.517,0,.001]], [0,0,1],14,4);
  for(let j=0;j<8;j++){
   const y=.44+j*.103,x=.015+.14*(y-.72)**2;
   const len=.224-.271*(y-.72)**2;
   cord(q,d>0?0xd7b78a:0xe3cfaf,[[x,y,.019],[x+d*.111,y+.054,.025],[x+d*len,y+.138,.012]],.007,5,2)
  }
 }
 lock(q,0xb09156,path,[0,0,1],10);
}
function heart(g){
 squareBase(g,1.67,.819);
 const q=at(g,0,.914,0),path=new T.Shape();q.name='Corazón';
 path.moveTo(0,-.65);
 path.bezierCurveTo(-.18,-.522,-.851,-.163,-.851,.273);
 path.bezierCurveTo(-.851,.763,-.286,.883,0,.467);
 path.bezierCurveTo(.286,.883,.851,.763,.851,.273);
 path.bezierCurveTo(.851,-.163,.18,-.522,0,-.65);
 plate(q,wine,path,-.182,.363,.075);
 const outline=path.getPoints(16).map(p=>[p.x,p.y,.249]);
 cord(q,gold,outline,.025,7,2);
 for(let i=0;i<outline.length;i+=3)dot(q,honey,...outline[i],.029,.029,.022,9);
 const face=at(q,0,.091,.316);
 dial(face,.391);
 for(const d of sides){
  gear(q,.541*d,.314,.298,d===1?.18:.15);
  dot(g,brass,d*.536,.287,0,.142,.108,.175);
  lock(g,gold,[[.536*d,.284,0,.083],[.453*d,.443,0,.087],[.484*d,.618,0,.051],[.667*d,.789,0,.063]], [0,0,1],12);
  dot(q,red,.529*d,.557,.264,.045,.032,.018);
  ring(q,brass,.343*d,.237,-.268,.202,.016,20);
  gear(q,.338*d,.237,-.269,.144)
 }
 star(q,honey,0,-.44,.264,.086,5);gear(q,0,-.117,-.278,.199);
 cyl(q,gold,0,.624,0,.082,.238,14);cyl(q,brass,0,.701,0,.124,.073,16);
 ring(q,gold,0,.856,0,.147,.034,24)
}
function cat(g){
 for(const [i,col] of [wine,marine,0x653549].entries()){
  const q=at(g,0,.123+.238*i,0);q.rotation.y=[.105,-.084,.011][i];q.scale.x=1-.071*i;
  for(const d of sides)slab(q,col,0,d*.098,0,1.858,.047,.994,.019);
  slab(q,paper,0,0,-.013,1.758,.179,.925,.022);
  slab(q,col,0,0,.437,1.841,.227,.17,.073);
  for(const d of sides)for(let j=0;j<2;j++)slab(q,gold,d*(.689+.094*j),0,.474,.043,.226,.124,.016);
  slab(q,honey,0,0,.526,.634,.028,.006);
  for(let j=0;j<3;j++)slab(q,0xc49166,0,j*.039-.039,-.479,1.672,.009,.012)
 }
 const m=at(g,-.095,.711,0);
 form(m,jet,[[0,.177],[.041,.354,.311],[.298,.349,.281],[.624,.256,.235],[.819,.21,.195]],28,2,.9);
 lock(m,black,[[.186,.132,-.15,.106],[.517,.12,-.152,.086],[.749,.231,-.111,.081],[.783,.455,-.08,.069],[.702,.625,-.051,.061],[.644,.679,-.015,.043],[.661,.72,0,.012]],[0,0,1],12,4);
 hoop(m,wine,.67,.234,.048).scale.y=.915;dot(m,gold,0,.608,.247,.072,.081,.057);
 for(const d of sides){
  dot(m,black,.29*d,.241,-.022,.159,.235,.212);
  dot(m,black,.123*d,.202,.206,.082,.206,.088);
  dot(m,coal,.135*d,.071,.25,.119,.067,.114)
 }
 const q=at(m,0,.931,.056,-.094);
 dot(q,black,0,0,0,.452,.344,.316,28);
 for(const d of sides){
  lock(q,black,[[d*.24,.118,-.034,.196,.148],[d*.282,.291,-.045,.142,.109],[d*.366,.501,-.066,.016,.016]],[0,0,1],16,3);
  lock(q,0x9e4a65,[[d*.203,.235,.075,.056,.038],[d*.295,.278,.065,.083,.024],[d*.36,.443,-.023,.002]],[0,0,1],12);
  for(let j=-1;j<=1;j++)cord(q,0x9891a3,[[d*.109,-.108+.025*j,.283],[d*.302,-.103+.048*j,.241],[d*.521,-.099+.089*j,.181]],.007,5,2);
 }
 dot(q,gold,-.177,.031,.286,.099,.103,.039,20);dot(q,honey,-.176,.061,.302,.069,.063,.025,16);
 dot(q,jet,-.171,.034,.326,.028,.081,.015,16);dot(q,ivory,-.204,.085,.331,.019);
 cord(q,0x928498,[[.088,.043,.303],[.165,.011,.306],[.247,.057,.261]],.014);
 dot(q,0xcb6e79,0,-.072,.309,.051,.037,.02)
}

const modelos={salvador:[softClock,palette,phone,egg],edgar:[raven,manuscript,heart,cat]};
export function arte(id,i){
 const make=modelos[id]?.[i];if(!make)return null;
 const g=group(null,'Encargo de '+id+' '+(i+1));
 make(g);return g
}
