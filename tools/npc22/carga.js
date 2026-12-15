import * as T from 'three';
import {v,group,form,cord,lock,ring,ball,box,shell,flex,mesh,sample,tint,TAU,PI,cos,sin,abs,clamp,max,min,mix,smooth} from './forma.js';
import {teal,cream,sun,ink,rust} from './vestuario.js';
const petrol='#103b46',kraft='#d99c5b',paper='#fff9e9';
function insignia(parent,x,y,z,w,fg=petrol){
  const q=group(parent,'Sello',x,y,z);q.scale.setScalar(w/96);
  const s=new T.Shape();s.moveTo(-43,-12);s.lineTo(-43,23);s.quadraticCurveTo(-43,42,-24,42);s.lineTo(14,42);s.quadraticCurveTo(33,42,33,23);s.lineTo(33,-12);s.quadraticCurveTo(33,-32,14,-32);s.lineTo(-24,-32);s.quadraticCurveTo(-43,-32,-43,-12);
  const hole=new T.Path();hole.moveTo(-26,-9);hole.quadraticCurveTo(-26,-16,-19,-16);hole.lineTo(8,-16);hole.quadraticCurveTo(16,-16,16,-9);hole.lineTo(16,18);hole.quadraticCurveTo(16,25,9,25);hole.lineTo(2,25);hole.lineTo(2,8);hole.lineTo(-5,12);hole.lineTo(-12,8);hole.lineTo(-12,25);hole.lineTo(-19,25);hole.quadraticCurveTo(-26,25,-26,18);hole.closePath();s.holes.push(hole);
  mesh(q,new T.ShapeGeometry(s,5),fg);
  const tail=new T.Shape();tail.moveTo(-8,-1);tail.lineTo(15,-1);tail.lineTo(44,-36);tail.lineTo(21,-36);tail.closePath();
  mesh(q,new T.ShapeGeometry(tail),sun,0,0,.35)
}
function etiqueta(g,x,y,z,s){
  const label=group(g,'Guía',x,y,z);label.scale.setScalar(s);
  box(label,paper,0,0,0,.156,.099,.002,.001);
  box(label,petrol,-.043,.032,.0014,.048,.012,.0004);
  for(let i=0;i<3;i++)box(label,'#716b58',-.022-i*.007,.014-.009*i,.0014,.09-.014*i,.003,.0004);
  for(let i=0;i<30;i++)box(label,petrol,-.066+.00445*i,-.024,.0014,.0012+.0011*(i%3),.024+.003*(i%2),.0005);
  insignia(label,.048,.016,.0016,.04);return label
}
export function paquete(parent){
  const g=group(parent,'Encomienda');
  box(g,kraft,0,0,0,.49,.305,.333,.007);
  box(g,'#c48b52',0,.119,0,.491,.009,.334,.003);
  box(g,'#e2ab69',0,.139,0,.493,.033,.337,.004);
  for(const d of [-1,1]){
    const side=group(g,'Frente'+d);side.rotation.y=d>0?0:PI;
    box(side,petrol,0,.005,.17,.072,.303,.003,.001);
    box(side,sun,.026,.005,.172,.006,.302,.001);
    insignia(side,-.139,-.003,.168,.123);
    etiqueta(side,.14,.033,.17,1).rotation.z=-.05;
    for(let j=0;j<2;j++){
      const x=.163+j*.026;
      box(side,petrol,x,-.088,.168,.005,.04,.001);
      cord(side,petrol,[[x-.009,-.078,.168],[x,-.067,.168],[x+.009,-.078,.168]],.003,5,1)
    }
    box(side,petrol,.176,-.111,.168,.042,.004,.001);
    for(let i=0;i<3;i++)insignia(side,-.004,.103-.098*i,.172,.037,paper);
    const end=group(g,'Costado'+d,d*.247,0,0);end.rotation.y=d*PI/2;
    box(end,'#966034',0,-.126,0,.27,.002,.001);insignia(end,.082,.077,.001,.053);
    box(end,petrol,-.105,.079,0,.05,.012,.001);
  }
  box(g,petrol,0,.157,0,.072,.003,.34,.001);box(g,sun,.026,.159,0,.006,.001,.336);
  etiqueta(g,-.14,.159,.01,1.08).rotation.x=-PI/2;
  return g
}
export function plant(parent){
  const g=group(parent,'Macetero');
  form(g,'#c55633',[[-.129,.002],[-.129,.101],[-.12,.11],[.065,.145],[.092,.14],[.098,.137]],32,2);
  form(g,'#ee7449',[[.045,.14],[.047,.157],[.055,.16],[.098,.16],[.106,.154],[.106,.132],[.086,.13]],38,2);
  form(g,'#ffe2ab',[[.024,.138],[.034,.14]],32,1);
  ball(g,'#4f3028',0,.09,0,.136,.013,.136,22);
  const top=group(g,'Hojas',0,.095,0);
  for(let i=0;i<10;i++){
    const a=i*2.4,h=.074+(i%4)*.021,r=.134+.032*sin(i*4.5);
    const leaf=group(top,'Brote'+i);leaf.rotation.y=a;
    lock(leaf,['#207057','#4a9f52','#68b249','#368843'][i%4],[[0,0,.024,.006],[0,h*.53,r*.52,.039,.009],[0,h*.92,r*.83,.046,.014],[0,h,r*1.26,.003,.002]],[0,1,0],10,4);
    cord(leaf,'#99c555',[[0,.01,.024],[0,h*.63,r*.52],[0,h*1.016,r*.83],[0,h*1.04,r*1.14]],.0018,5,2)
  }
  for(let i=0;i<3;i++){
    const x=[-.08,.012,.088][i],y=[.183,.25,.152][i];
    cord(top,'#41883e',[[0,-.008,0],[.65*x,.095,0],[x,y,.024]],.005);
    const f=group(top,'Flor'+i,x,y,.024);f.rotation.set(-.3+.15*i,x*6,-x*6);
    if(i!==1)f.scale.setScalar(.76);
    for(let j=0;j<9;j++){
      let a=j*TAU/9;
      ball(f,paper,.035*sin(a),.035*cos(a),0,.014,.029,.012,10).rotation.z=-a
    }
    ball(f,'#ffab18',0,0,.01,.027,.027,.017)
  }
  return g
}
export function books(parent){
  const g=group(parent,'Libros');
  for(let i=0;i<3;i++){
    const book=group(g,'Tomo'+i,i===1?.015:0,.029+.057*i,0);
    book.rotation.y=[0,.082,-.033][i];
    const col=[teal,'#ca4931','#ffd155'][i],w=[.31,.27,.295][i];
    box(book,'#fff0c7',0,0,.006,w-.012,.044,.195,.004);
    for(const d of [-1,1])box(book,col,0,d*.025,.003,w,.009,.216,.004);
    box(book,col,0,0,.102,w,.056,.022,.01);
    for(const d of [-1,1])box(book,cream,d*(w/2-.026),0,.114,.006,.052,.002);
    box(book,i===2?petrol:cream,0,.005,.115,.111,.009,.002);
    box(book,i===2?petrol:cream,0,-.009,.115,.059,.005,.002);
    if(i===2)box(book,'#d44534',-.04,-.017,-.133,.024,.003,.085)
  }
  return g
}
export function mano(parent,d,c,glove=false){
  const wrist=group(parent,'Mano'+d);
  ball(wrist,c,0,0,-.012,.044,.044,.059,16);
  ball(wrist,c,0,0,.035,.038,.057,.064,18);
  const digits=[],tips=[];
  for(let j=0;j<4;j++){
    const finger=group(wrist,'Dedo'+d+'_'+j,0,.038-j*.025,.062);
    const len=[.084,.091,.084,.066][j],r=.0148-j*.0007;
    if(glove){
      // La falange distal se pliega hacia la palma sin acortar el dedo.
      const tip=group(finger,'Punta'+d+'_'+j,0,0,len*.49);
      lock(finger,c,[[0,0,-.013,r*.8],[.002*d,0,.002,r*1.08],[.002*d,0,len*.38,r],[0,0,len*.52,r*.9]],[0,1,0],10,2);
      lock(tip,c,[[0,0,-.007,r*.92],[0,0,.004,r],[0,0,len*.3,r*.96],[-.005*d,0,len*.46,r*.78],[-.009*d,0,len*.51,.0001]],[0,1,0],10,2);
      tips.push(tip)
    }else{
      lock(finger,c,[[0,0,-.013,r*.8],[.002*d,0,.002,r*1.08],[.004*d,0,.033,r],[0,0,len*.72,r*.96],[-.009*d,0,len-.007,r*.8],[-.013*d,0,len,.0001]],[0,1,0],10,2);
    }
    digits.push(finger)
  }
  const thumb=group(wrist,'Pulgar'+d,-d*.009,.026,.008);
  lock(thumb,c,[[0,-.013,-.017,.016],[-.009*d,.012,.003,.024],[-.013*d,.038,.025,.02],[-.016*d,.052,.051,.017],[-.016*d,.056,.067,.00005]],[1,0,0],12,3);
  return {wrist,grip(rest,cradle,pose,w=0){
    const point=pose?.point||0,spread=pose?.spread||0;
    digits.forEach((dig,i)=>{
      const bend=.067+.72*rest+i*.043*rest-.027*cradle;
      const close=i&&point?1.16:pose?.curl||.035;
      dig.rotation.y=-d*(bend+(close-bend)*w);
      dig.rotation.x=(i-1.5)*spread*w;
      if(tips[i])tips[i].rotation.y=-d*(i&&point?1.32:pose?.curl||.035)*w
    });
    thumb.rotation.z=d*((.4*rest-.22*cradle-.16)*(1-w)+(.62*point-.36)*w);
    thumb.rotation.y=-d*.59*point*w
  }}
}
