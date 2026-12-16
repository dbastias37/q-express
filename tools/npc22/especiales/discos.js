// Recuerdos de dos músicos. Todo el relieve está en las mallas, incluidas
// las costuras del peluche, el tejido del amplificador y las notas del papel.
import * as T from 'three';
import {PI,TAU,cos,sin,ball as o,box as b,cord as c,ring as r,mesh,group} from '../forma.js';
const both=[-1,1],black=0x151322,dark=0x302b41,steel=0x828496,silver=0xc7d1dd,ivory=0xfff9e8,snow=0xfffefa,gold=0xe6a036,lite=0xffdc7c,bronze=0x99502c,wine=0xa51e46,red=0xe74235;
function cyl(g,C,x,y,z,R,L,axis='y',R2=R,n=24){
 const w=mesh(g,new T.CylinderGeometry(R2,R,L,n),C,x,y,z);
 if(axis==='x')w.rotation.z=-PI/2;if(axis==='z')w.rotation.x=PI/2;return w
}
function cut(g,C,path,x,y,z,depth,edge=.01){
 const p=Array.isArray(path)?new T.Shape(path.map(([x,y])=>new T.Vector2(x,y))):path;
 return mesh(g,new T.ExtrudeGeometry(p,{depth,curveSegments:8,bevelEnabled:!!edge,bevelSize:edge,bevelThickness:edge,bevelSegments:1}),C,x,y,z)
}
function lens(g,C,x,y,z,R){
 cyl(g,C,x,y,z,R,.039,'z',R,36);
 for(let i=0;i<2;i++)b(g,i?0x986ce2:0xb99ded,x-R*(.29+.28*i),y+R*(.4-.19*i),z+.022,R*(.136-.037*i),R*(.84-.39*i),.009).rotation.z=-.73
}
function bat(g){
 const grape=0x482664,plum=0x271b42,lilac=0x9453c0,petal=0xd078b7;
 o(g,grape,0,.443,0,.412,.471,.327,24);
 o(g,lilac,0,.407,.236,.291,.329,.113,22);
 for(let j=-3;j<=3;j++)b(g,plum,0,.384+j*.055,.351-.063*(j/4)**2,.041,.012,.012).rotation.z=.22;
 o(g,grape,0,1.023,.068,.574,.493,.426,32);
 for(const d of both){
  const x=.243*d;
  o(g,plum,x,.143,.132,.209,.156,.216,16);
  o(g,0x77458b,x,.116,.317,.139,.092,.05,14);
  for(let i=-1;i<=1;i++)o(g,petal,x+.071*i,.133+.017*(1-i*i),.36,.021,.031,.012,8);
  const wing=new T.Shape();
  wing.moveTo(.239,.611);wing.bezierCurveTo(.59,.823,.737,1.33,1.164,1.323);
  wing.bezierCurveTo(1.182,1.156,1.467,1.11,1.54,.642);
  wing.quadraticCurveTo(1.249,.841,1.133,.454);
  wing.quadraticCurveTo(.864,.677,.748,.303);wing.quadraticCurveTo(.509,.55,.261,.335);wing.closePath();
  const w=group(g,'Ala '+d);w.rotation.y=d*.134;
  const mem=cut(w,0x74419c,wing,0,0,-.072,.105,.021);
  if(d<0){mem.rotation.y=PI;mem.position.z=.033}
  const seam=(pts,k=.022,col=plum)=>c(w,col,pts.map(([a,b])=>[a*d,b,.046]),k,8,4);
  seam([[.275,.642],[.626,.947],[.796,1.184],[1.149,1.325],[1.25,1.173],[1.437,.91],[1.544,.652]],.042);
  seam([[1.146,1.287],[1.104,1.035],[1.134,.474]]);
  seam([[1.133,1.315],[.899,.938],[.752,.326]]);
  for(let i=0;i<6;i++)b(w,lilac,d*(.772+i*.052),1.093+.047*i-.007*i*i,.084,.031,.014,.011).rotation.z=d*.4;
  const ear=group(g,'Oreja',d*.365,1.32,.03);ear.rotation.z=-d*.4;
  o(ear,plum,0,.064,0,.177,.341,.116,22);
  o(ear,petal,0,.098,.054,.115,.237,.076,20);
  o(g,black,d*.217,1.03,.452,.082,.093,.04,20);
  o(g,snow,d*.217-.021,1.06,.485,.027,.026,.013);
  o(g,petal,d*.333,.925,.407,.072,.037,.024);
  c(g,black,[[0,.957,.5],[d*.093,.916,.489],[d*.161,.949,.476]],.013);
  cyl(g,ivory,d*.116,.866,.482,.004,.11,'y',.04,12);
  o(g,wine,.099*d,.684,.345,.111,.069,.046).rotation.z=d*.25
 }
 o(g,0x20182b,0,.986,.495,.044,.028,.026);
 o(g,red,0,.68,.378,.061,.058,.032);
 o(g,plum,0,.49,-.292,.203,.177,.072)
}
function amp(g){
 b(g,black,0,.78,0,2.04,1.493,.758,.085);
 b(g,silver,0,.695,.373,1.879,1.067,.034,.015);
 b(g,0x252735,0,.69,.391,1.815,1.015,.026,.012);
 for(let i=-17;i<=17;i++)b(g,0x51505b,i*.05,.694,.406,.009,1,.008);
 for(let i=-9;i<=9;i++)b(g,0x43414b,0,.694+i*.053,.411,1.78,.009,.006);
 b(g,silver,0,1.327,.381,1.788,.174,.054,.021);
 for(let i=-3;i<=3;i++){
  const x=.175*i;
  cyl(g,black,x,1.33,.426,.065,.062,'z',.057,14);
  b(g,ivory,x,1.358,.46,.012,.041,.006).rotation.z=i*.42
 }
 cyl(g,wine,.761,1.334,.425,.049,.052,'z');o(g,red,.756,1.338,.454,.032);
 for(let j=0;j<2;j++)cyl(g,dark,-.803+.115*j,1.333,.42,.038,.035,'z');
 b(g,black,0,.844,.427,.592,.415,.029,.014);
 cut(g,lite,[[.011,.18],[-.151,-.023],[-.028,-.023],[-.074,-.168],[.165,.052],[.043,.052],[.119,.18]],0,.84,.448,.009,.004);
 c(g,black,[[-.41,1.513,0],[-.34,1.632,0],[0,1.656,0],[.34,1.632,0],[.41,1.513,0]],.052,10,4);
 for(let j=-2;j<=2;j++)b(g,0x484352,0,.784+.119*j,-.388,1.6,.055,.03,.012);
 b(g,steel,0,.271,-.385,.594,.174,.024);
 for(const d of both){
  b(g,steel,.414*d,1.536,0,.196,.057,.201,.016);
  b(g,dark,.708*d,.04,0,.213,.082,.515,.03);
  cyl(g,black,d*.169,.282,-.409,.054,.037,'z');
  for(const e of both)for(const y of [.13,1.436]){
   b(g,steel,.931*d,y,.296*e,.206,.207,.208,.047);
   cyl(g,silver,.944*d,y,.397*e,.022,.013,'z',.022,12)
  }
 }
}
function train(g){
 const charcoal=0x252339;
 b(g,0x3a2531,0,.054,0,2.833,.108,1.076,.049);
 for(let k=-7;k<=7;k++)b(g,bronze,k*.18,.113,0,.099,.034,.897);
 for(const d of both)b(g,steel,0,.134,.323*d,2.807,.039,.061);
 b(g,wine,0,.63,0,2.541,.214,.674,.022);
 b(g,gold,0,.708,0,2.593,.051,.697,.018);
 cyl(g,black,-.315,1.004,0,.336,1.627,'x');
 for(const x of [-1.14,-.916,-.371,.214,.462])cyl(g,gold,x,1.005,0,.349,.048,'x');
 cyl(g,dark,-1.155,1.005,0,.273,.073,'x');
 cyl(g,gold,-1.212,.974,0,.096,.09,'x');
 cyl(g,lite,-1.268,1.24,0,.109,.13,'x');
 b(g,bronze,-1.223,1.151,0,.095,.071,.107);
 for(const x of [-.415,.064]){
  cyl(g,gold,x,1.36,0,.141,.122);o(g,lite,x,1.423,0,.122,.092,.121);
 }
 cyl(g,black,-.857,1.495,0,.115,.36,'y',.228);
 for(const y of [1.338,1.665])cyl(g,gold,-.857,y,0,y===1.338?.16:.248,.059);
 b(g,charcoal,.843,1.159,0,.8,.905,.774,.03);
 b(g,black,.837,1.65,0,.992,.122,.951,.049);
 b(g,gold,.837,1.59,0,.96,.035,.921);
 b(g,red,1.248,1.108,0,.027,.75,.5);
 for(const d of both){
  b(g,gold,.829,1.259,d*.393,.603,.427,.042,.02);
  for(const x of [.694,.964])b(g,0x427591,x,1.266,d*.422,.22,.335,.036,.018);
  for(const [x,R] of [[-.925,.164],[-.312,.256],[.301,.256],[.913,.256]]){
   const y=.15+R;
   cyl(g,black,x,y,d*.309,R,.155,'z');
   r(g,gold,x,y,d*.388,R*.92,.023,24);
   for(let j=0;j<4;j++)b(g,red,x,y,d*.391,R*1.67,.043,.03).rotation.z=j*PI/4;
   cyl(g,bronze,x,y,d*.411,.06,.05,'z')
  }
  b(g,silver,.303,.406,d*.451,1.324,.052,.035,.011);
  for(let k=0;k<3;k++)cyl(g,gold,-.312+.612*k,.406,d*.479,.044,.041,'z',.044,12)
 }
}
function shades(g){
 const purple=0x522792;
 b(g,black,0,.16,0,2.139,.317,.781,.135);
 b(g,gold,0,.274,0,2.144,.047,.784,.023);
 b(g,wine,0,.286,0,2.047,.118,.709,.051);
 const lid=group(g,'Estuche forrado',0,.261,-.287);lid.rotation.x=-.388;
 b(lid,black,0,.446,0,2.137,.965,.196,.082);
 b(lid,0x772044,0,.45,.078,2.019,.846,.092,.045);
 b(g,lite,0,.204,.399,.274,.119,.026,.011);
 const lenses=group(g,'Montura',0,.707,.143);lenses.rotation.x=-.153;
 for(const d of both){
  const x=d*.464;
  lens(lenses,purple,x,0,0,.352);
  r(lenses,silver,x,0,0,.355,.029,40);
  c(lenses,gold,[[d*.81,.024,.013],[d*.882,.035,-.095],[d*.591,-.095,-.224],[d*.174,-.257,-.234]],.022,8,4);
  b(lenses,lite,.832*d,-.105,.028,.032,.271,.039);
  b(lenses,lite,.832*d,-.051,.026,.141,.031,.04)
 }
 c(lenses,silver,[[-.126,.047,0],[0,.115,.002],[.126,.047,0]],.026,8,5)
}

function piano(g){
 const pearl=0xe8e3d4;
 const shape=new T.Shape();
 shape.moveTo(-.997,-.523);shape.lineTo(-.997,.683);
 shape.bezierCurveTo(-.998,1.481,-.15,1.403,.09,1.111);
 shape.bezierCurveTo(.53,.537,1.005,.989,1.005,.253);
 shape.lineTo(1.005,-.523);shape.closePath();
 const layer=(parent,col,y,t,bevel)=>cut(parent,col,shape,0,y,0,t,bevel).rotateX(-PI/2);
 layer(g,ivory,.81,.28,.025);layer(g,gold,1.081,.033,.01);
 layer(g,bronze,1.102,.028,.01);
 for(let j=0;j<18;j++){
  const x=-.866+.099*j,l=1.557-.033*j-(j===0?.135:0);
  b(g,lite,x,1.141,.41-l/2,.013,.014,l)
 }
 const cover=group(g,'Tapa de concierto',-.997,1.149,0);cover.rotation.z=.42;
 const lid=group(cover,'Laca',.997);
 layer(lid,pearl,0,.043,.02);layer(lid,snow,.042,.064,.019);
 c(g,gold,[[.631,1.1,.294],[.47,1.826,.294]],.022);
 b(g,pearl,0,.881,.701,2.034,.2,.534,.046);
 b(g,gold,0,.953,.957,2.003,.036,.03);
 b(g,black,0,1.014,.704,1.794,.089,.53,.019);
 for(let k=0;k<21;k++){
  const x=(k-10)*.083;
  if([7,9,11,15].includes(k)){
   const key=group(g,'Tecla '+k,x,1.043,.587);
   b(key,snow,0,0,.192,.078,.065,.383);
  }else b(g,snow,x,1.043,.779,.078,.065,.383);
  if(k%7!==2&&k%7!==6)b(g,black,x+.042,1.091,.694,.049,.076,.257,.012)
 }
 for(const d of both)b(g,ivory,.954*d,1.032,.703,.145,.198,.514,.044);
 b(g,ivory,0,1.165,.547,1.837,.168,.074,.021);b(g,gold,0,1.177,.591,.315,.081,.016,.008);
 for(const [x,z] of [[-.799,.689],[.799,.689],[-.53,-.971]]){
  cyl(g,pearl,x,.479,z,.066,.745,'y',.129);
  cyl(g,gold,x,.143,z,.083,.103);
  o(g,bronze,x,.061,z,.076,.065,.077)
 }
 b(g,ivory,0,.532,.409,.145,.581,.125,.03);
 b(g,pearl,0,.261,.409,.382,.093,.138,.031);
 for(let i=-1;i<=1;i++)b(g,gold,i*.115,.228,.535,.082,.024,.241,.01)
}
function submarine(g){
 const yellow=0xffc321,lemon=0xffe966,blue=0x124877,tide=0x2faec7;
 b(g,blue,0,.073,0,2.08,.145,.728,.061);
 b(g,tide,0,.139,0,2.029,.07,.731,.032);
 for(let i=-6;i<=6;i++)o(g,0x75d3df,i*.15,.188,.107,.131,.143+.053*cos(i*2),.212,12);
 o(g,yellow,-.128,.691,0,1.144,.594,.491,34);
 o(g,yellow,.903,.672,0,.397,.272,.237,22);
 b(g,red,1.186,.673,0,.128,.948,.185,.058).rotation.z=-.22;
 cyl(g,gold,1.233,.662,0,.113,.32,'x');
 for(const t of [0,TAU/3,TAU*2/3]){
  const fin=group(g,'Aspa',1.376,.666,0);
  fin.rotation.x=t;o(fin,0xe77420,0,.157,0,.061,.202,.093,14)
 }
 b(g,yellow,-.165,1.186,0,.779,.527,.503,.145);
 b(g,red,-.162,1.421,0,.838,.118,.557,.052);
 c(g,0xe77420,[[-.218,1.463,0],[-.218,1.719,0],[-.269,1.809,0],[-.511,1.809,0]],.082,12,5);
 cyl(g,yellow,-.508,1.813,0,.126,.148,'x');
 cyl(g,blue,-.594,1.813,0,.085,.035,'x');
 for(const d of both){
  for(let i=-1;i<=1;i++){
   const p=group(g,'Escotilla',-.214+.514*i,.723,d*(i===-1?.412:i?.44:.491));
   p.rotation.y=(d<0?PI:0)+d*i*.253;
   cyl(p,red,0,0,0,.219,.088,'z');
   cyl(p,blue,0,0,.046,.158,.029,'z');
   r(p,lemon,0,0,.052,.177,.024);
   o(p,0x85e8ee,-.047,.041,.064,.071,.035,.012).rotation.z=.753
  }
  for(const x of [-.282,-.029])b(g,blue,x,1.323,d*.247,.17,.104,.021,.009);
  for(let j=-2;j<=2;j++)o(g,ivory,.222*j,.14,d*.361,.024,.024,.016,8)
 }
}
function street(g){
 const grass=0x638d44,asphalt=0x484658,road=group(g,'Calle',0,.201,-.092);
 road.rotation.x=.195;
 b(g,black,0,.084,0,2.982,.168,1.647,.072);
 cut(g,bronze,[[-.843,-.018],[.806,-.018],[.806,.32]],-1.463,.161,0,2.926,.005).rotation.y=PI/2;
 b(road,asphalt,0,.17,.094,2.936,.064,1.689,.023);
 for(const d of both){
  b(road,grass,d*1.271,.255,.094,.405,.132,1.694,.035);
  for(let j=-2;j<=2;j++)b(road,0xe2c9a4,d*1.083,.267,j*.339+.094,.209,.11,.33,.016);
  for(let j=0;j<2;j++){
   const x=d*1.313,z=-.541+j*.625,h=.78-j*.21;
   cyl(road,bronze,x,.472,z,.048,.403);
   o(road,0x388355,x,h,z,.193,.294,.181,16);
   o(road,0x68a13f,x+.037,h+.118,z+.013,.163,.224,.151,16)
  }
  b(road,ivory,.931*d,.207,.094,.03,.011,1.483)
 }
 for(let i=-2;i<=2;i++)b(road,ivory,.354*i,.215,.546,.198,.016,.622);
 for(const z of [0,-.586])b(road,ivory,0,.207,z,.063,.011,.309);
 const car=group(road,'Auto antiguo',.49,.211,-.303);
 b(car,ivory,0,.175,0,.472,.228,.833,.109);
 o(car,ivory,0,.205,-.066,.238,.143,.362,24);
 o(car,0x446279,0,.322,-.062,.22,.153,.288,26);
 o(car,ivory,0,.421,-.076,.182,.074,.217);
 for(const d of both){
  b(car,ivory,d*.216,.338,-.051,.02,.134,.041);
  for(const z of [-.236,.221])cyl(car,black,.217*d,.095,z,.093,.079,'x');
  cyl(car,lite,.137*d,.211,.402,.049,.047,'z');
  b(car,silver,0,.119,.41*d,.449,.056,.047,.018)
 }
}
function score(g){
 const ink=0x282237,paper=0xffeec8;
 b(g,0x73412b,0,.053,0,2.224,.104,1.506,.036);
 cut(g,0x8d512d,[[-.702,-.01],[.702,-.01],[.702,.341]],-1.072,.1,0,2.144,.004).rotateY(PI/2);
 const sheet=group(g,'Manuscrito',0,.284,0);sheet.rotation.x=.239;
 for(let j=0;j<3;j++){
  const page=group(sheet,'Página',.008*j,.038*j,0);page.rotation.y=.023*(j-1);
  b(page,j===2?paper:0xe1c69c,0,0,0,2.166,.041,1.418,.018)
 }
 for(let j=-1;j<=1;j++){
  const z=.401*j;
  for(let k=-2;k<=2;k++)b(sheet,0x867275,-.09,.099,z+.047*k,1.794,.006,.01);
  for(let n=0;n<11;n++){
   const x=-.917+.154*n,z0=z+.022*((n*3+5*j+7)%7-3)+.037*sin(n*2+j);
   o(sheet,ink,x,.108,z0,.042,.008,.028,10).rotation.y=.41;
   b(sheet,ink,x+.035,.106,z0-.067,.014,.008,.151);
   if((n+j+2)%3===0)b(sheet,ink,x+.072,.109,z0-.112,.078,.008,.017).rotation.y=-.54
  }
 }
 const glasses=group(sheet,'Lentes redondos',-.137,.163,.019);
 glasses.rotation.set(-1.12,0,.027);
 for(const d of both){
  r(glasses,bronze,.437*d,.385,0,.364,.026,42);
  r(glasses,lite,.437*d,.385,.012,.364,.012,42);
  c(glasses,bronze,[[d*.792,.398,.014],[d*.844,.362,-.14],[d*.713,.069,-.069],[d*.088,.034,-.067]],.019,8,3)
 }
 c(glasses,gold,[[-.086,.418,0],[0,.468,0],[.086,.418,0]],.023);
 const pen=group(sheet,'Pluma',.922,.161,.023);pen.rotation.x=PI/2;pen.rotation.z=.099;
 cyl(pen,black,0,-.06,0,.051,.902);
 cyl(pen,gold,0,.443,0,.061,.188,'y',.004);
 for(const y of [-.487,-.172,.338])cyl(pen,gold,0,y,0,.057,.038);
 b(pen,lite,0,-.368,-.056,.029,.224,.023,.009)
}
const catalog={ozzy:[bat,amp,train,shades],jhon:[piano,submarine,street,score]};
export function discos(id,i){
 const factory=Object.hasOwn(catalog,id)&&Number.isInteger(i)&&catalog[id][i];
 if(!factory)return null;
 const g=group(null,'Recuerdo musical '+id+' '+i);
 factory(g);return g
}
