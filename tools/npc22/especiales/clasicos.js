// Dos retratos de época. Los ojos, la mandíbula y la boca pertenecen al molde de cliente.
import {form,mesh,shell,lock,cord,ball,ring,box,tint,sample,sp,group,smooth,PI,TAU,sin,cos} from '../forma.js';
const sides=[-1,1], cream='#fff2d9', snow='#ece6dd', bone='#ffebbf', gold='#dc9e44', shadow='#181520';
const velvet={outer:'#78273e',edge:'#401c2a',silk:'#3b1e2a',pants:'#453342',waist:'#b77833',shoe:'#3c2126',seam:'#a45452',trim:gold};
const wool={outer:'#242431',edge:'#10101b',silk:'#33323f',pants:'#33323e',waist:'#4a4552',shoe:'#25212f',seam:'#474654',trim:'#a29481'};
const mirror=(points,d)=>points.map(([x,...p])=>[x*d,...p]);
function cap(g,col,poe){
 // Frente despejada, entradas y mechones que nacen en la misma línea del cabello.
 const fn=(u,t)=>{
  const a=TAU*u,k=cos(a),s=sin(a);
  const edge=1.96-1.23*k+.105*sin(a*4+.26)*Math.max(0,k)+(poe?.039:.016)*cos(9*a);
  const b=Math.min(2.23,edge)*(1-t),r=(.55+.45*smooth(6*t))*(1+.009*cos(19*a-1.4*t));
  return [(.219+(poe?.007:0))*r*s*sin(b),.015+(.245+(poe?0:.014))*cos(b),-.022+.208*r*k*sin(b)];
 };
 const hair=mesh(g,shell(82,36,fn),col);
 tint(hair,(c,x,y,z,i)=>c.multiplyScalar(1+.23*cos(34*(i%82)*TAU/82+y*37)+.13*sin(15*(i%82)*TAU/82)));
}
function salvadorHead(g,p){
 const jet=p.pelo,shine='#3d2b2b',h=group(g,'Pelo peinado hacia atrás');
 cap(h,jet,false);
 // Las mechas de la coronilla se elevan sobre la frente y se afinan en la nuca.
 for(let j=-6;j<=6;j++){
  const x=j*.0242,u=j/6,r=u*u,drop=.096*r,offset=.02*u;
  const pts=[[x*.86,.15-.034*r,.118-.024*r,.015],[x*.98,.176-.046*r,.151-.058*r,.026],
   [x+.001,.239-drop,.118-.041*r,.027],[x+.003,.281-drop,.049-.025*r,.024],
   [x+offset*.2,.281-drop,-.04,.025],[x+offset*.33,.239-drop,-.132+.019*r,.029],
   [x+offset*.42,.167-drop,-.189+.054*r,.024],[x+offset*.55,.07-drop,-.217+.07*r,.012],
   [x+offset*.37,.005-drop,-.207+.07*r,.0003]];
  const crest=lock(h,j%3===0?'#281f23':jet,pts,[0,1,0],10,3);
  tint(crest,(c,x,y)=>c.multiplyScalar(.93+.18*sin(y*35)));
 }
 for(const d of sides){
  for(let i=0;i<5;i++){
   const a=i*.018;
   const pts=[[.109,.147-a*.46,.118,.006],[.16,.166-a,.089,.033],
    [.189,.16-a,.021,.036],[.198,.139-a,-.063,.036],[.168,.091-a,-.13,.036],
    [.141,.033-a,-.154,.017],[.116,.008-a,-.158,.002]];
   lock(h,i%2?jet:'#302325',mirror(pts,d),[d,1,0],11,3)
  }
  lock(h,jet,mirror([[.172,.127,.071,.029],[.195,.076,.049,.021],[.195,.017,.029,.018],[.18,-.032,.037,.009],[.177,-.053,.04,.0005]],d),[d,0,0],10,3);
  for(let i=0;i<4;i++){
   const y=.14-.025*i;
   lock(h,shine,mirror([[.147,y,.113,.001],[.198,y+.026,.060,.0036],[.224,y-.006,-.018,.003],[.218,y-.039,-.067,.0002]],d),[d,0,0],7,3)
  }
 }
 const whiskers=group(g,'Bigote encerado');
 for(const d of sides){
  // El arco sale del labio hacia delante y se separa de las mejillas en las puntas.
  lock(whiskers,'#19131a',mirror([[0,-.081,.182,.0048],[.015,-.078,.18,.011,.008],[.038,-.08,.177,.009,.007],[.067,-.085,.17,.007,.006],
   [.10,-.083,.17,.006],[.13,-.073,.177,.0058],[.16,-.053,.182,.0052],[.185,-.021,.184,.0046],
   [.205,.022,.181,.004],[.22,.054,.169,.0033],[.239,.081,.142,.0021],[.253,.094,.126,.0002]],d),[0,0,1],14,4);
  lock(whiskers,'#674438',mirror([[.008,-.077,.188,.0001],[.031,-.075,.184,.0015],[.06,-.08,.177,.001],[.09,-.083,.177,.0001]],d),[0,0,1],6,3)
 }
}
function edgarHead(g,p){
 const h=group(g,'Pelo con ondas'),base=p.pelo,tone=['#24202a','#302631','#211b25','#312a34'];
 cap(h,base,true);
 // Raya lateral, curva sobre la sien y un rizo suelto.
 for(const d of sides){
  for(let i=0;i<6;i++){
   const shift=i*.034,dip=i*(i-1.6)*.0019;
   const pts=[[-.039,.225,.061-shift,.008],
    [.035*d-.045,.236+.012*d-dip,.084-shift,.033],
    [.11*d,.215-.016*d-dip,.107-shift,.046],[.171*d,.162-.014*d-dip,.085-shift,.049],
    [.2*d,.118-.011*d-dip,.037-shift*.7,.042],[.203*d,.064,.01-shift*.64,.009]];
   lock(h,tone[(i+(d+1))%4],pts,[0,1,0],13,4)
  }
  for(let j=0;j<7;j++){
   const a=1.39+.24*j,x=.212*sin(a)*d,z=.203*cos(a)-.021,u=sin(a)*d,v=cos(a);
   const bias=.012*cos(j*3.34+d);
   const seq=[[.155,-.054,.001],[.127,-.014,.031],[.08,.014,.046],[.042,.012,.038],[.012,.025,.039],[-.027,.041,.041],[-.062,.039,.037],[-.096,.018,.035],[-.114,.026,.021],[-.116,.047,.009],[-.105,.061,.0003]];
   const curl=seq.map(([y,o,r],i)=>[x+u*o+.015*v*cos(i*1.29+j),y+bias,z+v*o-.015*u*cos(i*1.29+j),r,r*.93]);
   lock(h,tone[(j+(d+1))%4],curl,[u,.1,v],12,3);
   if(j%2===0)lock(h,'#493841',curl.map(([x,y,z,r])=>[x+u*r,y+.002,z+v*r,r*.082]),[u,.1,v],6,3)
  }
  lock(h,'#211b23',mirror([[.192,.113,.051,.021],[.2,.074,.064,.023],[.194,.035,.056,.023],[.196,-.008,.04,.011],[.194,-.034,.035,.0001]],d),[d,0,0]);
 }
 lock(h,'#2d2530',[[-.083,.218,.071,.015],[-.014,.178,.145,.021],[.05,.132,.161,.018],[.084,.126,.153,.012],[.093,.148,.138,.009],[.075,.159,.13,.0001]],[0,0,1],13,4);
 const m=group(g,'Bigote corto',0,.005,.001);
 for(const d of sides){
  lock(m,'#29212a',mirror([[-.001,-.079,.182,.007],[.017,-.077,.181,.014,.009],[.037,-.078,.175,.016,.011],[.058,-.08,.167,.013,.009],[.074,-.088,.16,.007],[.081,-.092,.154,.001]],d),[0,0,1],14,3);
  for(let i=0;i<5;i++){
   const x=.01+.012*i,z=.193-3.7*x*x;
   lock(m,'#48343a',mirror([[x,-.069,z-.005,.0001],[x+.003,-.075,z,.0017],[x+.013,-.088,z-.008,.0001]],d),[0,0,1],6,2)
  }
 }
}
function coat(g,p,c){
 const poe=c===wool,shirt=poe?snow:cream;
 form(g,c.pants,[[-.079,.034,.03],[-.062,.145,.108],[-.016,.198,.145],[.068,.2,.147],[.125,.17,.127]],32,3,.88);
 form(g,p.piel,[[.404,.105,.101],[.499,.084,.076],[.595,.078,.069],[.65,.069,.063]],26,3);
 const cut=[[-.063,.227,.167],[-.027,.232,.177],[.021,.233,.18],[.12,.225,.177],[.207,.215,.167],[.295,.225,.169],[.389,.244,.161],[.428,.239,.15],[.476,.201,.133],[.498,.152,.108],[.503,.076,.079]];
 const jacket=group(g,poe?'Levita':'Americana de terciopelo');
 const shape=(u,t,off=0)=>{
  let [y,w,b]=sample(cut,t);
  const angle=.044+.39*smooth((.29-t)/.29)+.48*smooth((t-.38)/.55);
  const a=angle+(TAU-2*angle)*u;
  if(poe)y-=(.14+.008*sin(6*a))*(1-smooth(t*3.5))*smooth((.32-cos(a))/.98);
  return [(w+off)*sp(sin(a),.92),y,(b+off)*sp(cos(a),.92)]
 };
 const out=mesh(jacket,shell(72,44,(u,t)=>shape(u,t),false),c.outer);
 tint(out,(col,x,y,z)=>col.multiplyScalar(.95+.045*cos(y*11+x*23)-.13*smooth((y-.419)/.092)));
 mesh(jacket,shell(42,18,(u,t)=>shape(1-u,t,-.004),false),c.edge);
 const seam=(color,pts,r=.002)=>cord(jacket,color,pts,r,7,1);
 const arc=(f,n=28)=>Array.from({length:n+1},(_,i)=>f(i/n));
 seam(c.edge,arc(u=>shape(u,0,.001),56),.004);
 seam(c.seam,arc(u=>shape(u,.02,.001),56),.0014);
 seam(c.edge,arc(t=>shape(.5,t,.001)),.0027);
 seam(c.seam,arc(u=>shape(.31+.38*u,.704-.04*sin(PI*u),.001)),.0022);
 form(jacket,c.waist,cut.slice(2).map(([y,x,z])=>[y,x*.935,z*.96]),42,3,.91);
 // Cuello almidonado y pechera de lino.
 const bib=group(jacket,'Pechera');
 lock(bib,shirt,[[0,.248,.158,.002,.006],[0,.312,.159,.046,.012],[0,.397,.148,.102,.011],[0,.472,.119,.116,.012],[0,.506,.083,.085,.011],[0,.519,.066,.064,.006]],[0,0,1],12,3);
 form(bib,shirt,[[.452,.106,.105],[.478,.114,.11],[.505,.108,.097],[.54,.088,.082],[.536,.072,.07]],38,2,.94);
 for(const d of sides){
  lock(bib,shirt,mirror([[.039,.384,.165,.001,.001],[.051,.433,.152,.031,.009],[.067,.481,.119,.04,.014],[.048,.516,.085,.034,.013],[.046,.527,.068,.014,.01]],d),[0,0,1],10,3);
  seam(c.edge,arc(t=>shape(d>0?0:1,.384*t,.001)),.004);
  // Muesca y contrasolapa, en satén o lana.
  const path=[[.011,.131,.181,.001],[.04,.231,.174,.013],[.085,.329,.163,.034],[.133,.404,.143,.046],[.143,.43,.137,.03],[.129,.433,.131,.009],[.13,.455,.119,.036],[.107,.477,.096,.044],[.074,.501,.048,.021],[.066,.5,.025,.001]];
  lock(jacket,c.silk,mirror(path.map(([x,y,z,r])=>[x,y,z,r,.009]),d),[.51*d,0,1],14,3);
  seam(c.seam,mirror([[.021,.166,.189],[.046,.239,.181],[.087,.327,.172],[.129,.4,.156],[.145,.425,.146]],d),.0018);
  seam(c.edge,mirror([[.109,.422,.147],[.143,.432,.146],[.167,.434,.131]],d),.0026);
  const pocket=group(jacket,'Bolsillo',.121*d,.073,.157);
  pocket.rotation.y=d*.43;pocket.rotation.z=d*.078;
  box(pocket,c.outer,0,.005,0,.12,.035,.013,.005);
  box(pocket,c.edge,0,.019,.004,.126,.008,.009,.002);
  box(pocket,c.seam,0,.013,.007,.112,.002,.003);
  // Pinzas traseras bajo el canesú.
  seam(c.edge,arc(t=>shape(.5+.123*d,.062+.58*t,.002)),.002);
 }
 for(const y of [.096,.158,.219]){
  const button=group(jacket,'Botón',.026,y,y<.188?.18:.171);
  ball(button,c.trim,0,0,0,.012,.012,.006,14);
  ring(button,c.edge,0,0,.001,.012,.0019,14);
  for(const d of sides)ball(button,c.edge,.003*d,0,.006,.0019,.0019,.001,6)
 }
 if(poe)cravat(jacket);
 else finery(jacket);
}
function cravat(g){
 const q=group(g,'Corbatón');
 for(const d of sides){
  lock(q,'#181723',mirror([[0,.417,.166,.021,.009],[.033,.426,.166,.037,.016],[.067,.436,.157,.046,.017],[.101,.443,.148,.037,.015],[.108,.445,.142,.007,.007]],d),[0,0,1],14,3);
  cord(q,'#393443',mirror([[0,.41,.18],[.054,.437,.176],[.093,.445,.165]],d),.0022)
 }
 lock(q,'#22202e',[[.021,.414,.165,.018,.011],[-.011,.38,.17,.046,.013],[-.012,.353,.17,.034,.012],[.013,.338,.169,.002]], [0,0,1],12,3);
 box(q,'#292732',0,.421,.179,.071,.066,.035,.015).rotation.z=-.15;
 ball(q,'#827a73',0,.414,.201,.011,.011,.006);
 ball(q,'#d6cab7',-.003,.417,.206,.003)
}
function finery(g){
 const q=group(g,'Pajarita y reloj de bolsillo');
 for(const d of sides){
  lock(q,'#25212d',mirror([[0,.438,.158,.01],[.038,.44,.158,.025,.013],[.076,.446,.158,.04,.019],[.09,.447,.15,.035,.015],[.095,.447,.14,.002]],d),[0,0,1],12,3);
  cord(q,'#534149',mirror([[.012,.434,.173],[.043,.442,.174],[.081,.444,.178]],d),.0021)
 }
 box(q,'#382738',0,.44,.168,.053,.055,.038,.012);
 const rose=group(q,'Clavel',.139,.369,.155);rose.rotation.y=.45;
 for(let k=0;k<8;k++){
  const a=k*TAU/8;
  ball(rose,k%2?bone:cream,.017*sin(a),.017*cos(a),.002,.015,.014,.014,10)
 }
 ball(rose,'#efcda6',0,0,.012,.016,.016,.012);
 const watch=group(q,'Reloj',-.117,.114,.17);watch.rotation.y=-.395;
 ball(watch,gold,0,0,0,.035,.036,.012);
 ball(watch,bone,0,0,.009,.03,.03,.006);
 ring(watch,gold,0,0,.014,.03,.004);
 for(let i=0;i<12;i++){
  const a=i*TAU/12;
  box(watch,'#402820',.023*sin(a),.023*cos(a),.0154,.0023,.005,.001).rotation.z=-a
 }
 for(const [a,len] of [[-.84,.016],[1.1,.022]])cord(watch,shadow,[[0,0,.016],[len*sin(a),len*cos(a),.016]],.0019,6,1);
 ring(watch,gold,0,.041,0,.0069,.0028);
 const chain=Array.from({length:18},(_,i)=>{const t=i/17;return [.026-.143*t,.218-.061*t-.072*sin(PI*t),.183+.014*sin(PI*t)-.011*t]});
 cord(q,gold,chain,.0026,6,1);
 for(const [x,y,z] of chain)ball(q,'#f0c376',x,y,z,.0037,.0036,.0034,6);
}
function limb(arm,c){
 const f=arm?c.outer:c.pants;
 const rows=arm?[
  [-.179,.001],[-.16,.039],[-.112,.069],[-.045,.084],[-.006,.088],[.055,.088],[.154,.082],[.259,.077],[.367,.074],[.397,.073],[.426,.071,.86],[.47,.068,.78],[.508,.073],[.548,.071],[.591,.076],[.619,.075],[.698,.074],[.794,.071],[.867,.066],[.88,.066,.84],[.911,.063,1,1,c.silk],[.919,.063,1,1,c.edge],[.922,.058,.95,1,snow],[.963,.054,1,1,snow],[.978,.044,.61,1,snow]
 ]:[
  [-.078,.071,.71],[-.031,.093,.83,1.21],[.016,.104,.86,1.25],[.127,.102,1,1.22],[.224,.098,1,1.17],[.363,.086,1,1.14],[.403,.083],[.454,.081,.95],[.474,.079,.83],[.506,.077,.95],[.551,.08],[.638,.077],[.716,.075],[.785,.069],[.813,.068,.9],[.861,.072],[.89,.073,.94],[.921,.075],[.926,.076,.75],[.932,.064,.69,1,c.edge],[.99,.052,.85,1,c.edge]
 ];
 return rows.map(([t,w,ao=1,ratio=1,col=f])=>({t,w,ao,ratio,col}));
}
function shoes(g,d,c){
 const b=group(g,'Zapato de vestir');
 const leather=(color,prof)=>form(b,color,prof,32,2,.8,(x,y,z)=>[x*(.973+.045*sin(z*17)),y+2.15*Math.max(0,z-.11)**2,z]);
 leather(shadow,[[-.096,.001,.001,.042],[-.096,.077,.148,.042],[-.092,.08,.151,.042],[-.074,.08,.151,.042]]);
 leather(c===wool?'#544647':'#845238',[[-.075,.081,.152,.042],[-.068,.081,.152,.042],[-.066,.078,.148,.042]]);
 leather(c.shoe,[[-.068,.077,.147,.042],[-.048,.081,.145,.042],[-.03,.078,.136,.032],[-.009,.071,.11,.016],[.023,.065,.087,-.002],[.062,.065,.071,-.006],[.074,.061,.068,-.004],[.077,.054,.063,-.001]]);
 const welt=c===wool?'#4d454e':'#865649';
 for(const j of sides){
  cord(b,welt,mirror([[.074,-.051,.113],[.061,-.03,.091],[.055,-.002,.071],[.038,.037,.068],[.032,.075,.059]],j),.0021,6,3);
 }
 if(c===wool){
  for(let i=0;i<4;i++){
   const y=-.016+.015*i,z=.136-i*.016;
   cord(b,welt,[[-.031,y,z-.015],[0,y+.003,z-.005],[.031,y,z-.015]],.0036,7,2)
  }
 }else{
  const strap=group(b,'Hebilla',.022*d,-.016,.123);strap.rotation.x=-.61;
  box(strap,c.silk,0,0,0,.086,.036,.012,.003);
  for(const j of sides){
   box(strap,c.trim,.03*j,0,.009,.005,.033,.005,.002);
   box(strap,c.trim,0,.015*j,.009,.062,.005,.005,.002)
  }
  box(strap,c.trim,0,0,.011,.005,.022,.004)
 }
 cord(b,welt,[[-.061,-.044,.131],[-.05,-.028,.137],[0,-.016,.147],[.05,-.028,.137],[.061,-.044,.131]],.0022,7,3)
}
function classic(c,base,skin,hair,width,height,head){
 return {base,skin,hair,width,height,head,
  body:(g,p)=>coat(g,p,c),limb:arm=>limb(arm,c),shoe:(g,d)=>shoes(g,d,c)}
}
export const clasicos={
 salvador:classic(velvet,19,'#efac79','#20191e',.968,1.045,salvadorHead),
 edgar:classic(wool,7,'#f2c199','#211c28',1,1.012,edgarHead)
};
