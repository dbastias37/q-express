// Invitados de la segunda tanda. Los accesorios usan los anclajes de la cabeza,
// los puños y los dedos de los clientes del estudio.
import * as T from 'three';
import {group,form,shell,mesh,lock,cord,ball,box,ring,tint,sp,PI,TAU,sin,cos,smooth,sample} from '../forma.js';

const both=[-1,1],silver='#cbd0e2',platinum='#f7f6fb',pewter='#858896';
const stage={coat:'#242331',pants:'#2e2b3b',trim:'#43404f',seam:'#171724',shoe:'#2a2431',sole:'#16151e',stitch:'#555160'};
const street={coat:'#eeeae0',pants:'#eee9de',trim:'#fffaf0',seam:'#c0b8ae',shoe:'#faf5e9',sole:'#b2a392',stitch:'#d8cfbc'};

function spectacles(g,black){
  const frame=group(g,black?'Gafas de sol':'Lentes de alambre');
  const color=black?silver:'#a58c6b',bright=black?platinum:'#f6e0b2';
  const r=black?.062:.058;
  for(const d of both){
    const glass=group(frame,'Lente',d*.085,-.012,.194);
    glass.rotation.y=d*.21;
    ring(glass,color,0,0,0,r,black?.005:.0039,40);
    ring(glass,bright,0,0,.002,r+.001,.0012,36,PI*.74).rotation.z=.51;
    if(black){
      // Un destello frío recorre el borde de los cristales oscuros.
      const o=ball(glass,'#080715',0,0,0,r,r,.010,34);
      const cool=new T.Color('#484659');
      tint(o,(c,x,y,z)=>c.lerp(cool,.77*smooth((y+.014)/.066)));
      lock(glass,'#a1adc6',[[-.048,.017,.006,.001],[-.039,.033,.0065,.0023],[-.025,.043,.007,.002],[-.021,.044,.006,.0002]]);
      ball(glass,'#e6eff6',-.016,.046,.007,.0035,.0025,.0018,8);
    }
    box(glass,color,d*(r+.004),.003,0,.014,.012,.01,.002);
    ball(glass,bright,d*(r+.005),.003,.005,.003,.003,.002,7);
    cord(frame,color,[[d*(r+.087),-.01,.18],[.165*d,-.007,.176],[.188*d,.004,.128],[.205*d,.011,.061],[.209*d,-.016,-.011]],.0037,8,3)
  }
  cord(frame,color,[[-.026,-.002,.205],[-.014,.007,.211],[0,.009,.212],[.014,.007,.211],[.026,-.002,.205]],.004,9,3)
}
function mane(g,p,black){
  const h=group(g,'Pelo con raya central');
  const hair=black?['#1c1820','#282127','#372d30','#2f272c','#473532']:['#3f2926','#54362c','#654539','#50352f','#77523e'];
  const back=group(h,'Mechones de la nuca',0,.077,-.071);
  // El contorno de la frente sube suavemente en las sienes, bajo la raya.
  const cap=mesh(h,shell(76,29,(u,t)=>{
    const a=TAU*u,limit=2.25-1.32*smooth((cos(a)-.44)*2.4)+.049*Math.exp(-41*sin(a)**2),angle=(1-t)*limit;
    const x=sin(angle)*sin(a),y=cos(angle),z=sin(angle)*cos(a);
    return [.224*x,.005+.256*y-.008*Math.exp(-x*x*230),-.015+.219*z]
  }),hair[1]);
  tint(cap,(c,x,y,z)=>c.multiplyScalar(1+.12*cos(94*x+21*y)-.36*Math.exp(-x*x*1550)));
  form(back,hair[0],[[-.376,.071,.044,-.097],[-.345,.169,.079,-.087],[-.272,.222,.111,-.061],[-.164,.215,.133,-.028],[-.063,.21,.135,-.023],[.045,.178,.103,-.033],[.112,.115,.063,-.041],[.156,.014,.005,-.018]],38,3,1);
  for(let i=-7;i<=7;i++){
    const a=i*.196,s=sin(a),c=cos(a),w=black?.021:.034;
    const dx=w*cos(3.1*a+i*2),tip=black?-.376-.03*cos(i*1.57):-.335+.035*cos(i*1.4);
    const pts=[
     [.128*s,.127,-.015-.078*c,.029],
     [.187*s,.065,-.011-.14*c,.054],
     [.221*s,-.069,-.006-.15*c,.055],
     [.211*s+dx*.41,-.16,-.024-.147*c,.056],
     [.223*s-dx*.58,-.242,-.036-.122*c,.05],
     [.226*s+dx*.46,-.30,-.056-.106*c,.038],
     [.227*s+dx,tip+.018,-.087-.103*c+.013*sin(i),.026],
     [.208*s+dx*1.42,tip,-.102-.071*c,.0002]
    ];
    lock(back,hair[[2,3,1,3,2][(i+10)%5]],pts,[s,0,-c],11,3);
    if(!(i%2))lock(back,hair[4],pts.map(([x,y,z,r],j)=>[x+s*r*.985,y,z-c*r*.985,r*(j===2?.08:.045)]),[s,0,-c],6,2)
  }
  const waves=[];
  for(const d of both){
    const side=group(h,'Mechón lateral',d*.176,.082,.061);
    waves.push([d,side]);
    // Cabello peinado desde el eje de la frente. Dos ritmos de onda diferentes.
    for(let i=0;i<5;i++){
      const t=i*.25;
      const bend=black?.01:.023;
      const wave=(j)=>bend*sin(2*t+d*.58+j);
      const tip=black?-.384+.021*cos(4*t+d):-.323+.018*sin(i*4);
      const pts=[
       [.006,.21+.042*t,.109-.132*t,.017,.016],
       [.071,.206+.026*t,.143-.154*t,.053,.042],
       [.141,.159+.042*t,.148-.193*t,.055,.042],
       [.18+.034*t,.096+.018*t,.104-.18*t,.052,.044],
       [.202+.035*t,.014,.086-.175*t,.044,.041],
       [.208+.042*t+wave(1),-.084,.095-.168*t,.04,.045],
       [.189+.056*t+wave(3),-.149,.098-.179*t,.041,.046],
       [.177+.07*t+wave(5),-.211,.112-.196*t,.04,.042],
       [(black?.152:.212)+.073*t+wave(6),tip+.072,.145-.24*t,.036,.038],
       [(black?.149:.237)+.076*t+wave(7),tip+.03,.161-.254*t,.026,.022],
       [(black?.164:.27)+.073*t+wave(8),tip,.154-.292*t,.0002,.0002]
      ].map(([x,y,z,w,q])=>[d*(x-.176),y-.082,z-.061,w,q]);
      lock(side,hair[[1,2,3,1,2][i]],pts,[d*.24,.35,1],13,3);
      if(!i){
        lock(side,hair[4],pts.map(([x,y,z,w,q],j)=>[x+.008*d,y,z+q*.965,w*(j<3?.075:.094)]),[0,0,1],7,3)
      }
    }
  }
  spectacles(g,black);
  return ph=>{
    back.rotation.x=.033*sin(4*ph)+.014*cos(9*ph);
    for(const [d,o] of waves){
      o.rotation.z=.038*sin(6*ph+.25*d)+.017*cos(9*ph);
      o.rotation.x=.05*cos(4*ph+.74*d)
    }
  }
}
function foundation(g,p,c){
  form(g,c.pants,[[-.088,.028,.034],[-.074,.132,.099],[-.026,.198,.137],[.052,.209,.151],[.125,.174,.137]],36,3,.9);
  form(g,p.piel,[[.427,.089,.083],[.513,.084,.076],[.59,.077,.072],[.65,.066,.063]]);
}
const shoulder=[[-.054,.182,.14],[-.041,.225,.173],[.014,.226,.174],[.085,.227,.174],[.195,.219,.157],[.291,.225,.169],[.384,.239,.172],[.439,.229,.153],[.475,.207,.135],[.496,.155,.107],[.501,.082,.076]];
function surface(u,t,add=0){
  const [y,w,d]=sample(shoulder,t);
  return [(w+add)*sp(sin(u),.91),y,(d+add)*sp(cos(u),.91)]
}
function crosses(g){
  const j=group(g,'Cadena y cruces de plata');
  // Tres largos de cadena. Enlaces separados sobre la camisa y cierres bajo el pelo.
  for(const [dx,dy,l,i] of [[.067,.363,.148,0],[.033,.325,.185,1],[-.014,.253,.277,2]]){
    const span=.081+i*.012;
    const path=[[-.103,.486,-.018],[-.103,.504,.056],[-.106,.484,.119],[-span,.454,.151],[-span*.9,.42,.163],[(dx-span)*.47,.414-(.414-dy)*.56,.178],[dx,dy,.186],[(dx+span)*.5,.414-(.414-dy)*.56,.18],[span,.42,.164],[span,.454,.151],[.106,.484,.119],[.103,.504,.056],[.103,.486,-.018]];
    const n=30+10*i;
    const points=Array.from({length:n+1},(_,j)=>sample(path,j/n));
    cord(j,pewter,points,.0028,6,1);
    for(let k=1;k<n;k++)ball(j,k%2?platinum:silver,...points[k],.0036,.004,.0034,7);
    if(i===0){
      ring(j,silver,dx,dy-.026,.19,.026,.0041,26);
      ring(j,platinum,dx,dy-.026,.192,.026,.0014,22);
      continue
    }
    const cross=group(j,'Cruz',dx,dy,.19);
    cross.rotation.z=i===1?.095:-.071;
    ring(cross,platinum,0,0,0,.006,.0023,14);
    const len=l*.45,w=l*.057;
    box(cross,silver,0,-.5*len-.005,0,w,len,.008,.002);
    box(cross,silver,0,-.34*len-.005,.0002,len*.65,w,.008,.002);
    box(cross,platinum,-w*.24,-.5*len-.005,.0042,w*.18,len-.005,.0011);
    box(cross,platinum,0,-.34*len-.005+w*.24,.0044,len*.65-.004,w*.18,.001);
    if(i===1)for(let k=0;k<7;k++)ball(cross,platinum,0,-.012-k*.011,.004,.003,.003,.002,7)
  }
}
function blackTop(g,p){
  foundation(g,p,stage);
  const coat=group(g,'Camisa negra de escenario');
  const panel=mesh(coat,shell(68,35,(u,t)=>{
    const theta=TAU*u;
    return surface(theta,t,.0028*(sin(theta*14+t*6)+.44*sin(theta*9))*sin(t*PI))
  }),stage.coat);
  tint(panel,(c,x,y,z)=>c.multiplyScalar(.91+.1*cos(y*24+x*22)-.21*smooth((y-.399)/.095)));
  const collar=ring(coat,stage.seam,0,.499,0,.087,.011,36);
  collar.rotation.x=PI/2-.15;
  form(coat,stage.coat,[[.477,.11,.102],[.503,.095,.088],[.522,.089,.083],[.518,.079,.073]],36,2,1,(x,y,z)=>[x,y-z*.19,z]);
  for(const d of both){
    const piping=Array.from({length:24},(_,i)=>surface(.043*d,i/24,.004));
    cord(coat,stage.seam,piping,.0034,7,1);
    const yoke=Array.from({length:23},(_,i)=>surface(PI+d*i*.055,.67+.028*cos(i/7),.002));
    cord(coat,stage.trim,yoke,.0028,6,1);
    for(let i=0;i<8;i++){
      const [x,y,z]=surface(d*(.15+.075*i),.705+.005*cos(.8*i),.001);
      ball(coat,i%3===2?pewter:stage.stitch,x,y,z,.0045,.0045,.003,8)
    }
  }
  for(const t of [.187,.283,.383,.504,.599,.69,.787,.886]){
    const [x,y,z]=surface(0,t,.006);
    ball(coat,stage.seam,x,y,z,.008,.008,.0036,12);
    ball(coat,stage.stitch,x-.002,y+.003,z+.003,.0027,.002,.0014,7)
  }
  cord(coat,stage.stitch,Array.from({length:64},(_,i)=>surface(TAU*i/63,.126,.001)),.0024,6,1);
  crosses(coat)
}
function silverJewelry(wrist,d){
  const holder=group(wrist,'Pulseras');
  for(const [k,z] of [-.027,-.012].entries()){
    const r=.048+k*.001;
    ring(holder,pewter,0,0,z,r,.006,24);
    for(let i=0;i<18;i++){
      const a=TAU*i/18;
      ball(holder,(i+k)%3?silver:platinum,r*cos(a),r*sin(a),z,.0088,.0088,.0067,7)
    }
  }
  for(const i of d>0?[0,2]:[0,1,3]){
    const finger=wrist.getObjectByName('Dedo'+d+'_'+i);
    const r=.0155-.00066*i;
    ring(finger,silver,0,0,.028,r,.0037,16);
    ring(finger,pewter,0,0,.022,r,.0025,16);
    ball(finger,platinum,d*r,0,.026,.005,.009,.01,9);
    ball(finger,i===1?'#7d1b3c':'#20162b',d*(r+.003),0,.026,.003,.006,.006,9)
  }
}
function suit(g,p){
  foundation(g,p,street);
  const coat=group(g,'Terno de lino blanco');
  const linen='#fcfbf8',shade='#c7c1b8';
  form(coat,linen,shoulder.map(([y,w,d])=>[Math.max(y,.006),w*.956,d*.955]),40,3,.91);
  form(coat,linen,[[.45,.114,.1],[.484,.111,.096],[.509,.093,.086],[.51,.078,.073]],32,2,1,(x,y,z)=>[x,y-z*.18,z]);
  const pt=(u,t,offset=0)=>{
    const angle=.017+.155*smooth((.24-t)*4)+.51*smooth((t-.455)/.527);
    return surface(angle+(TAU-angle*2)*u,t,offset)
  };
  const jacket=mesh(coat,shell(56,34,(u,t)=>pt(u,t),false),street.coat);
  tint(jacket,(c,x,y,z)=>c.multiplyScalar(.956+.037*cos(y*21+x*24)-.118*smooth((y-.397)/.094)));
  for(const d of both){
    const u=d<0?1:0;
    cord(coat,shade,Array.from({length:38},(_,i)=>pt(u,i/37,.001)),.0034,7,1);
    const edges=[[.004,.172,.166,.001],[.041,.271,.179,.025],[.094,.376,.164,.047],[.131,.418,.143,.037],[.119,.426,.146,.014],[.12,.438,.142,.035],[.095,.475,.111,.04],[.08,.497,.065,.017]];
    lock(coat,street.trim,edges.map(([x,y,z,w])=>[x*d,y,z,w,.012]),[.4*d,0,1],12,3);
    cord(coat,shade,[[.011*d,.184,.17],[.065*d,.271,.182],[.134*d,.376,.157],[.161*d,.42,.132],[.123*d,.425,.156]],.0028,8,3);
    lock(coat,linen,[[d*.084,.493,.065,.017,.014],[d*.069,.463,.132,.026,.01],[d*.047,.422,.159,.003,.006]]);
    const patch=group(coat,'Bolsillo de la chaqueta',.127*d,.087,.154);
    patch.rotation.y=.45*d;patch.rotation.z=.046*d;
    box(patch,shade,0,-.004,0,.112,.034,.012,.004);
    box(patch,street.trim,0,.001,.004,.112,.032,.012,.004);
  }
  const pocket=group(coat,'Bolsillo del pecho',.167,.32,.129);
  pocket.rotation.y=.54;pocket.rotation.z=.07;
  box(pocket,shade,0,-.005,0,.082,.009,.01,.002);
  box(pocket,street.trim,0,.002,.001,.082,.012,.014,.002);
  for(const t of [.286,.406,.558,.623,.685,.746]){
    const closed=t<.52;
    const [x,y,z]=surface(0,t,closed?.003:-.004);
    const r=closed?.012:.007;
    ball(coat,closed?'#bba88e':shade,x,y,z,r,r,.004,12);
    ball(coat,closed?'#e1d2b7':linen,x,y,z+.002,r*.85,r*.85,.004,14);
    for(const d of both)ball(coat,shade,x+d*r*.265,y,z+.005,r*.16,r*.16,.0016,7)
  }
  cord(coat,street.stitch,Array.from({length:30},(_,j)=>pt(.5,.127+.749*j/29,.001)),.0027,7,1);
  cord(coat,street.stitch,Array.from({length:45},(_,j)=>pt(j/44,.111,.001)),.002,6,1)
}
function limbs(arm,c){
  const light=c===street,{coat,pants,seam,trim}=c;
  const a=light?1:1.055;
  const sleeve=[
    [-.17,.002,coat],[-.153,.044,coat],[-.117,.065,coat],[-.047,.089,coat],[.008,.09,coat],[.059,.088,coat],
    [.119,.087,coat],[.191,.081,coat],[.29,.075,coat],[.367,.072,coat],[.406,.074,coat],[.437,.071,coat,.88],
    [.499,.073,coat,.93],[.537,.071,coat],[.561,.077,coat],[.615,.076,coat],[.731,.072,coat],[.789,.071,coat],
    [.831,.069,coat],[.841,.067,coat,.87],[.855,.065,light?coat:trim],[.892,.063,light?coat:trim],[.899,.062,seam],
    [.914,.06,light?trim:coat],[.936,.054,light?trim:seam],[.954,.047,seam,.83],[.968,.044,seam,.78]
  ];
  const flared=light?.086:.077;
  const trousers=[
    [-.084,.062,pants,.8],[-.043,.09,pants,.86,1.24],[.008,.102,pants,.94,1.26],[.137,.101,pants,1,1.21],
    [.236,.093,pants,1,1.18],[.352,.088,pants,1,1.15],[.418,.081,pants,1,1.08],[.454,.08,pants],[.485,.079,pants,.9],
    [.508,.079,pants,.91],[.549,.081,pants],[.634,.078,pants],[.732,.078,pants],[.812,flared,pants],
    [.854,flared+.003,pants,.94],[.886,flared+.005,pants],[.915,flared+.004,pants],[.921,flared-.001,c.stitch],
    [.928,flared-.005,seam],[.948,.062,seam],[.997,.052,seam]
  ];
  return (arm?sleeve:trousers).map(([t,w,col,ao=1,ratio=1])=>({t,w:arm?w*a:w,col,ao,ratio}))
}
function footwear(g,d,c){
  const light=c===street;
  const b=group(g,light?'Zapato de cuero blanco':'Botín de escenario');
  const shoe=(col,shape)=>form(b,col,shape,32,2,.78,(x,y,z)=>[x*(.958+.059*sin(16*z)),y+Math.max(0,z-.11)**2*1.8,z]);
  shoe(c.sole,[[-.096,.001,.001,.047],[-.096,.072,.144,.047],[-.094,.081,.153,.047],[-.074,.082,.154,.047],[-.068,.082,.154,.047]]);
  shoe(c.stitch,[[-.069,.083,.155,.047],[-.061,.083,.155,.047],[-.058,.08,.152,.047]]);
  shoe(c.shoe,[[-.06,.08,.151,.047],[-.04,.08,.148,.046],[-.024,.076,.135,.037],[-.004,.072,.11,.015],[.018,.068,.086,-.003],[.063,.064,.075,-.006],[.088,.061,.07,-.005]]);
  shoe(c.seam,[[.067,.063,.07,-.006],[.08,.062,.069,-.006],[.081,.044,.05,-.006]]);
  for(const side of both){
    cord(b,c.stitch,[[side*.077,-.043,.119],[side*.064,-.008,.073],[side*.049,.046,.055],[side*.041,.077,.055]],.0024,7,3);
    if(light)for(let i=0;i<4;i++){
      const x=side*(.037-i*.002),y=-.008+i*.017,z=.121-.013*Math.min(i,2.4);
      ball(b,c.sole,x,y,z-.016,.006,.006,.004,10);
      if(side>0)cord(b,c.trim,[[-x,y-.003,z-.014],[0,y+.001,z-.003],[x,y-.003,z-.014]],.0037,8,2)
    }
  }
  cord(b,c.stitch,[[-.069,-.041,.14],[-.039,-.02,.154],[0,-.017,.159],[.039,-.02,.154],[.069,-.041,.14]],.0022,7,2);
  if(!light){
    lock(b,c.trim,[[-.072,-.034,.05,.015,.005],[-.045,.007,.079,.016,.005],[0,.013,.093,.017,.005],[.045,.007,.079,.016,.005],[.072,-.034,.05,.015,.005]]);
    const buckle=group(b,'Hebilla',d*.036,.008,.091);buckle.rotation.y=.36*d;
    for(const side of both){
      box(buckle,silver,side*.021,0,0,.005,.034,.005,.001);
      box(buckle,pewter,0,side*.017,0,.046,.005,.005,.001)
    }
    box(buckle,platinum,.009,0,.002,.024,.004,.004,.001)
  }
}
export const rock={
  ozzy:{base:9,skin:'#f3b98e',hair:'#282127',width:1.025,height:1.005,head:(g,p)=>mane(g,p,true),body:blackTop,limb:arm=>limbs(arm,stage),shoe:(g,d)=>footwear(g,d,stage),hands:silverJewelry},
  jhon:{base:15,skin:'#f0b991',hair:'#54362c',beard:'larga',width:.96,height:1.045,head:(g,p)=>mane(g,p,false),body:suit,limb:arm=>limbs(arm,street),shoe:(g,d)=>footwear(g,d,street)}
}
