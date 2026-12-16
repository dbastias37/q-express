// Envíos de Ramona. El mismo aplique bordado en las cuatro piezas.
import * as T from 'three';
import {PI,TAU,cos,sin,ball as o,box as b,cord as c,ring as r,mesh,group,form,lock} from '../forma.js';
const both=[-1,1],ink=0x1c1735,navy=0x232151,blue=0x194bdd,sky=0x39dcf0,
  aqua=0x17afd5,pink=0xff268c,pale=0xff99c2,cream=0xfff6d6,gold=0xffbe32,
  lilac=0xab83fb,silver=0xc7d2e0,iron=0x6a708f;
function cyl(g,C,x,y,z,R,H,axis='y',R2=R,n=22){
 const p=mesh(g,new T.CylinderGeometry(R2,R,H,n),C,x,y,z);
 if(axis==='z')p.rotateX(PI/2);if(axis==='x')p.rotateZ(-PI/2);return p
}
function star(g,C,x,y,z,R,t=.015){
 const pts=Array.from({length:10},(_,i)=>{
   const a=TAU*i/10,k=R*(i%2?.49:1);
   return new T.Vector2(sin(a)*k,cos(a)*k)
 });
 return mesh(g,new T.ExtrudeGeometry(new T.Shape(pts),{depth:t,bevelSegments:1,bevelThickness:R*.026,bevelSize:R*.033}),C,x,y,z)
}
function skates(g){
 for(const side of both){
  const shoe=group(g,'Patín',side*.617,0,-.073*side);
  shoe.rotation.y=side*.461;
  b(shoe,ink,0,.343,-.013,.313,.128,.972,.046);
  b(shoe,cream,0,.422,.039,.572,.133,1.395,.065);
  b(shoe,pink,0,.467,.038,.579,.055,1.373,.026);
  form(shoe,aqua,[[.47,.271,.67,.04],[.535,.289,.672,.035],[.672,.276,.633,.008],[.733,.261,.518,-.086],[.855,.254,.376,-.214],[1.037,.25,.306,-.289],[1.326,.252,.29,-.302],[1.361,.234,.257,-.302],[1.361,0,0,-.302]],24,2,.75);
  o(shoe,sky,0,.584,.502,.254,.151,.235,20);
  form(shoe,sky,[[1.218,.251,.284,-.304],[1.26,.274,.313,-.302],[1.358,.263,.297,-.302],[1.377,.221,.256,-.302],[1.355,.182,.214,-.302]],22,2,.81);
  o(shoe,ink,0,1.359,-.302,.215,.019,.253);
  b(shoe,pink,0,1.177,-.051,.22,.474,.123,.058).rotation.x=-.188;
  const lace=[[.732,.412],[.793,.269],[.873,.14],[.968,.061],[1.08,.03],[1.196,.014],[1.302,-.003]];
  for(const d of both){
   const sign=group(shoe,'Parche lateral',.252*d,1.006,-.316);
   sign.rotation.y=PI*d/2;
   star(sign,cream,0,0,0,.181);star(sign,pink,0,0,.016,.142);
   for(let j=0;j<lace.length;j++){
    const [y,z]=lace[j];
    o(shoe,navy,d*.141,y,z-.032,.041,.043,.034,8);
    if(j===0)continue;
    const [y0,z0]=lace[j-1];
    c(shoe,cream,[[d*.138,y,z-.008],[0,(y0+y)*.5,(z0+z)*.5+.022+.013*d],[-d*.138,y0,z0-.008]],.017,6,2)
   }
  }
  for(const z of [-.388,.37]){
   cyl(shoe,iron,0,.178,z,.056,.516,'x');
   for(const d of both){
    cyl(shoe,pink,d*.235,.178,z,.177,.153,'x');
    cyl(shoe,navy,d*.313,.178,z,.107,.017,'x');
    cyl(shoe,gold,d*.329,.178,z,.057,.034,'x',.057,12)
   }
  }
  const stop=group(shoe,'Taco',0,.357,.519);stop.rotation.x=-.548;
  cyl(stop,silver,0,-.064,0,.06,.209);
  cyl(stop,navy,0,-.186,0,.109,.123,'y',.093);
  cyl(stop,pink,0,-.244,0,.109,.053);
  b(shoe,pink,0,1.28,-.613,.12,.285,.053,.026)
 }
}
function parcel(g){
 const kraft=0xc88b59,fold=0x92532c,board=0xebb978;
 b(g,kraft,0,.461,0,2.012,.92,1.091,.041);
 b(g,fold,0,.883,0,2.026,.031,1.103,.014);
 b(g,board,0,.926,.171,2.031,.086,.758,.021);
 b(g,board,0,.926,-.451,2.031,.086,.187,.021);
 b(g,fold,0,.923,-.277,2.019,.038,.155);
 for(const d of both){
  const side=group(g,'Cinta de embalaje',0,.254,.543*d);if(d<0)side.rotateY(PI);
  b(side,navy,0,0,0,2.024,.254,.019);
  for(let k=-4;k<=4;k++)star(side,k%2?pink:cream,.221*k,0,.01,.09,.007);
  const end=group(g,'Dobleces',1.002*d,.254,0);end.rotation.y=d*PI/2;
  b(end,navy,0,0,0,1.099,.254,.022);
  for(let k=-1;k<=1;k++)star(end,cream,.287*k,0,.011,.083,.008);
  b(end,board,0,.38,0,.151,.475,.019)
 }
 const label=group(g,'Guía de envío',-.312,.637,.551);label.rotateZ(.072);
 b(label,cream,0,0,0,1.093,.399,.023,.011);
 for(let i=0;i<18;i++)b(label,ink,-.464+.026*i,.019,.014,.011+(i%3===0?.01:0),.198,.009);
 for(let i=0;i<3;i++)b(label,i===0?blue:iron,.295,.109-.102*i,.014,i===2?.222:.341,.036,.009);
 const stamp=group(g,'Franqueo',.622,.658,.555);stamp.rotation.z=-.131;
 b(stamp,cream,0,0,0,.428,.36,.024,.011);
 b(stamp,pink,0,0,.017,.382,.312,.017);
 star(stamp,cream,0,0,.031,.132);
 for(let j=0;j<3;j++)b(g,navy,.42,.62+.063*j,.611,.405,.019,.011).rotation.z=.211;
 const dvd=group(g,'DVD',.172,.675,-.284);dvd.rotation.z=-.126;
 b(dvd,ink,0,.501,0,1.227,1.329,.128,.054);
 b(dvd,blue,0,.501,.067,1.147,1.228,.013);
 b(dvd,navy,0,.55,-.065,1.139,1.154,.027);
 b(dvd,pink,0,.98,-.083,.936,.134,.014);
 for(let j=0;j<4;j++)b(dvd,cream,0,.798-.089*j,-.083,.862-j*.083,.036,.015);
 cyl(dvd,silver,-.103,.694,.084,.416,.025,'z',.416,36);
 for(const [i,C] of [pink,lilac,sky,gold].entries()){
  const stripe=r(dvd,C,-.103,.694,.1,.328,.024,10,1.2);
  stripe.rotateZ(i*PI/2)
 }
 cyl(dvd,navy,-.103,.694,.108,.126,.017,'z');
 cyl(dvd,cream,-.103,.694,.121,.065,.018,'z');
 star(dvd,pink,.357,.818,.136,.193);
 star(dvd,cream,.435,1.02,.136,.064)
}
function dyes(g){
 b(g,navy,0,.111,0,2.375,.222,.935,.08);
 b(g,lilac,0,.158,0,2.38,.049,.938,.023);
 b(g,navy,0,.522,-.347,2.369,.875,.167,.073);
 b(g,blue,0,.926,-.346,2.269,.283,.149,.071);
 for(let k=-3;k<=3;k++)star(g,k%2?sky:pink,.295*k,.651,-.441,.117).rotation.y=PI;
 for(const [i,C] of [pink,0x2969ff,0x26d478].entries()){
  const x=(i-1)*.747,tube=group(g,'Tinte',x,.202,.042);
  cyl(tube,ink,0,.051,0,.349,.103);
  form(tube,C,[[.061,.278],[.081,.308],[.19,.323],[.787,.323],[.862,.295],[.929,.195],[.944,.171]],24);
  cyl(tube,ink,0,.98,0,.189,.157);
  for(let k=0;k<16;k++)cyl(tube,0x504066,.186*sin(k*PI/8),.999,.186*cos(k*PI/8),.014,.115,'y',.014,6);
  cyl(tube,cream,0,1.132,0,.152,.154,'y',.08);
  cyl(tube,cream,0,1.307,0,.08,.211,'y',.047);
  cyl(tube,C,0,1.425,0,.052,.089);
  cyl(tube,cream,0,.486,0,.332,.45,'y',.332,24);
  cyl(tube,navy,0,.486,0,.335,.379,'y',.335,24);
  star(tube,C,0,.489,.337,.159,.016);
  for(let j=0;j<3;j++)b(tube,cream,0,.423+.06*j,-.337,.205-j*.023,.024,.013);
  for(let j=0;j<3;j++)o(g,i===j?C:0x524879,x+.113*(j-1),.071,.469,.034,.034,.015,8)
 }
}
function bag(g){
 const body=group(g,'Bolso',0,.938,0);
 cyl(body,navy,0,0,0,.935,.508,'z',.935,48);
 cyl(body,blue,0,0,0,.922,.587,'z',.922,48);
 r(body,ink,0,0,0,.914,.031,48,PI);
 for(let k=0;k<=34;k++){
  const a=PI*k/34;
  b(body,silver,.943*cos(a),.943*sin(a),0,.029,.035,.064).rotateZ(a)
 }
 for(const d of both){
  const panel=group(body,'Ribete',0,0,.284*d);
  if(d<0)panel.rotateY(PI);
  r(panel,navy,0,0,0,.865,.061,48);
  r(panel,0x4c77ff,0,0,.047,.839,.018,48);
  r(panel,sky,0,0,.044,.782,.012,48);
  const eye=group(body,'Argolla',d*.871,.358,0);
  eye.rotateZ(-d*1.176);
  b(eye,navy,0,.008,0,.124,.219,.21,.045);
  r(eye,silver,0,.095,0,.112,.031,18).rotateY(PI/2)
 }
 star(body,navy,0,-.024,.291,.726,.021);
 star(body,pale,0,.014,.317,.684,.016);
 star(body,pink,0,.014,.339,.603,.017);
 b(body,navy,0,.095,-.302,1.369,.115,.052,.024);
 b(body,silver,0,.099,-.331,1.248,.026,.027);
 b(body,lilac,.535,.022,-.363,.069,.195,.045,.019).rotateZ(-.193);
 b(body,ink,0,-.255,-.307,.462,.201,.05,.018);
 star(body,pink,0,-.258,-.334,.087).rotateY(PI);
 const strap=[[-.995,.409,0],[-1.102,.638,-.013],[-1.065,.899,-.071],[-.745,1.206,-.127],[-.131,1.322,-.158],[.533,1.275,-.083],[.969,1.026,-.025],[1.111,.678,0],[1.002,.413,0]];
 lock(body,navy,strap.map(p=>[...p,.046,.107]),[0,0,1],10,4);
 c(body,0x4954b6,strap.map(([x,y,z])=>[x,y,z+.096]),.02,6,4);
 b(body,iron,.64,.699,.017,.158,.107,.143,.04).rotateZ(-.755);
 b(body,cream,.741,.627,.085,.069,.237,.064,.029).rotateZ(.643);
 b(g,navy,0,.048,0,.689,.096,.472,.046)
}
const deliveries=[skates,parcel,dyes,bag];
export function indie(id,i){
 if(id!=='ramona'||!Number.isInteger(i)||!deliveries[i])return null;
 const g=group(null,'Envío de Ramona '+i);deliveries[i](g);return g
}
