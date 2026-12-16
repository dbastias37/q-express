// Dos músicos de gira. Piezas sobre la cara, las articulaciones y las manos del cliente.
import * as T from 'three';
import {group,form,shell,mesh,lock,cord,ball,box,ring,tint,sp,PI,TAU,sin,cos,smooth,sample} from '../forma.js';

const sides=[-1,1], red='#e92733', blue='#4a4cdb', pink='#f52b69', berry='#bd1c4c',
  jean='#a1bdde', white='#fffbf1', ink='#1f1d2c', brass='#d9ae6f', steel='#b7b6c6';
const rows=r=>r.map(([t,w,col,ao=1,ratio=1])=>({t,w,col,ao,ratio}));
function start(g,p,pants){
  form(g,pants,[[-.084,.049,.049],[-.065,.14,.105],[-.014,.202,.14],[.06,.207,.142],[.13,.17,.128]],34,3,.85);
  form(g,p.colores.skin,[[.418,.102,.092],[.509,.081,.075],[.59,.075,.07],[.651,.068,.063]]);
}

// Curva de superelipse. El borde rojo envuelve un cristal oscuro de superficie convexa.
// La montura de Charli deja a la vista el movimiento de las pupilas.
function lentes(g,oli){
  const c=oli?red:'#26212a', w=oli?.064:.069, h=oli?.035:.058, r=oli?.0083:.0049;
  const f=group(g,oli?'Gafas de gira':'Anteojos');
  const bend=(x,y)=>.208-1.57*x*x-.22*y*y;
  for(const d of sides){
    const shape=(a,k=1,thick=0)=>{
      const u=sp(sin(a),oli?.55:.78),v=sp(cos(a),oli?.63:.75);
      const x=d*.087+k*(w+thick)*u*(1+v*(oli?.12:.049));
      const y=-.011+k*(h+thick)*v+d*u*(oli?.011:.003);
      return [x,y,bend(x,y)]
    };
    mesh(f,shell(48,10,(u,t)=>{
      const [x,y,z]=shape(-TAU*u,1,r*cos(TAU*t));
      return [x,y,z+r*sin(TAU*t)]
    }),c);
    if(oli){
      const deep=new T.Color('#090d19'),light=new T.Color('#293450');
      mesh(f,shell(48,10,(u,t)=>{
        const [x,y,z]=shape(-TAU*u,1-t);
        return [x,y,z+.004*sin(PI*t*.77)]
      }),(x,y)=>deep.clone().lerp(light,smooth((y+.008)/.043)));
      for(const j of [0,1]) {
        const x=d*.087-.03+j*.011;
        cord(f,j?'#37435d':'#677589',[[x,.008,bend(x,.008)+.004],[x-.01,-.004,bend(x-.01,-.004)+.0044]],j?.0015:.0026,6,2)
      }
    }
    const x=.151*d;
    lock(f,c,[[x,.01,.17,.011,.006],[.17*d,.014,.157,.014,.007],[.199*d,.018,.082,.009,.006],[.21*d,.015,.018,.008,.004],[.209*d,-.016,-.03,.005,.004]],[d,0,0],10,4);
    ball(f,oli?white:brass,.16*d,.012,.171,.005,.004,.004,9)
  }
  cord(f,c,[[-.026,-.001,.207],[-.014,.009,.21],[.004,.011,.211],[.016,.008,.21],[.026,-.001,.207]],oli?.009:.0047,9,4)
}

function oliHead(g,p){
  const cap=group(g,'Corte de tazón');
  form(cap,p.pelo,[[-.093,.071,.045,-.105],[-.052,.164,.096,-.088],[.015,.201,.136,-.069],[.082,.206,.153,-.049],[.134,.166,.145,-.041]],46,2);
  const hair=mesh(cap,shell(114,29,(u,t)=>{
    const a=u*TAU,arc=PI*.5*smooth(Math.max(0,t-.09)/.91),flute=1+.004*cos(34*a+t*2)+.006*sin(18*a-t);
    const lower=.061+.012*cos(a)-.021*smooth(-cos(a)*2)+.003*sin(15*a+.3);
    const rad=(.78+.22*smooth(t*10))*flute*cos(arc);
    return [.24*sin(a)*rad,lower+(.275-lower)*sin(arc)-.012*sin(PI*smooth(t*10)),.226*cos(a)*rad-.012]
  }),p.pelo);
  tint(hair,(c,x,y,z,i)=>{
    const a=(i%114)*TAU/114;
    const shine=Math.exp(-(((y-.149+.01*sin(3*a))/.033)**2));
    return c.multiplyScalar(1+.17*sin(24*a+.5)+.12*sin(49*a+y)).lerp(new T.Color('#65554e'),.29*shine)
  });
  lentes(g,true);
}

function oliJacket(g,p){
  start(g,p,jean);
  // Bolsillo vaquero sobre el muslo, con el cierre siguiendo la curva de la pierna.
  const cargo=group(g.parent,'Bolsillo denim');
  const pocket=(u,t,h=0)=>{
    const th=.73+(u-.5)*1.13;
    return [(.114+h)*sin(th),(t-.5)*.156+(u-.5)*.013,(.137+h)*cos(th)]
  };
  mesh(cargo,shell(16,7,(u,t)=>pocket(u,t),false),'#99b6db');
  const seamAt=(t,h)=>Array.from({length:15},(_,i)=>pocket(i/14,t,h));
  cord(cargo,'#6582b0',seamAt(.84,.001),.007,7,1);
  cord(cargo,'#ffc558',seamAt(.84,.005),.0035,7,1);
  cord(cargo,'#d1d6de',seamAt(.064,.001),.0017,6,1);
  for(const u of [.025,.975])cord(cargo,'#d1d6de',[pocket(u,.07,.001),pocket(u,.96,.001)],.0017,6,1);
  const [x0,y0,z0]=pocket(.11,.84,.012);
  box(cargo,'#3f445a',x0,y0-.012,z0,.011,.029,.006,.003).rotation.y=.44;
  ball(cargo,'#e6d2a5',x0,y0,z0,.007,.007,.006,9);
  const a=group(g,'Cortavientos');
  const contour=[[.001,.19,.14],[.022,.208,.156],[.051,.232,.177],[.083,.247,.19],[.163,.246,.185],[.24,.241,.182],[.31,.245,.18],[.39,.25,.171],[.436,.237,.157],[.473,.206,.132],[.49,.158,.115],[.497,.095,.082]];
  const at=(theta,t,o=0)=>{
    const [y,w,d]=sample(contour,t);
    const fold=.004*sin(theta*14+y*16)*sin(PI*t);
    return [(w+fold+o)*sp(sin(theta),.88),y+.005*sin(3*theta+.4)*sin(PI*t),(d+fold+o)*sp(cos(theta),.88)]
  };
  const seam=.56;
  for(const [lo,hi,c] of [[0,seam,pink],[seam,1,blue]]){
    const panel=mesh(a,shell(58,24,(u,t)=>at(u*TAU,lo+(hi-lo)*t)),c);
    tint(panel,(v,x,y,z)=>v.multiplyScalar(1-.2*smooth((y-.395)/.094)-.23*smooth((.075-y)/.053)));
  }
  const around=(u,r,c)=>cord(a,c,Array.from({length:53},(_,i)=>at(i*TAU/52,u,.001)),r,6,1);
  around(seam,.0022,'#273494');around(.111,.0022,berry);around(.078,.0017,'#ff799c');
  for(const d of sides){
    const path=t=>at(d*(.41+.49*t),.208+.211*t,.003);
    const curve=Array.from({length:10},(_,i)=>path(i/9));
    cord(a,berry,curve,.009);cord(a,'#ff5986',curve.map(([x,y,z])=>[x-.003*d,y+.006,z+.002]),.005);
    const [x,y,z]=path(.89);
    box(a,ink,x,y,z+.003,.009,.027,.008,.003).rotation.z=-d*.28;
    cord(a,'#3335b1',[at(.54*d,.91,.002),at(1*d,.84,.002),at(1.43*d,.77,.002)],.0033)
  }
  // Cuello alto acolchado, forro amarillo y tapeta hasta debajo de la barbilla.
  form(a,blue,[[.449,.152,.122],[.467,.181,.15],[.498,.176,.151],[.518,.182,.154],[.555,.177,.153],[.563,.156,.138]],42,2,.91,(x,y,z)=>[x,y-z*.146,z]);
  form(a,'#ffcf36',[[.55,.176,.151],[.579,.176,.15],[.584,.151,.128],[.573,.138,.111],[.482,.114,.098]],42,2,.91,(x,y,z)=>[x,y-z*.146,z]);
  const placket=[[.006,.165],[.047,.188],[.092,.201],[.198,.193],[.302,.19],[.39,.182],[.433,.171],[.461,.164],[.51,.166],[.541,.165]];
  const point=(u,t)=>{
    const [y,z]=sample(placket,t);
    return [.028*(2*u-1),y,z-.003*(2*u-1)**2]
  };
  mesh(a,shell(8,36,point,false),pink);
  for(const u of [0,1])cord(a,berry,Array.from({length:26},(_,j)=>point(u,j/25)),.0025,6,1);
  for(const t of [.049,.211,.34,.46,.612,.794,.955]){
    const [x,y,z]=point(.48,t);
    ball(a,ink,x,y,z+.002,.0095,.0095,.005,14);
    ball(a,'#6c5c78',x-.003,y+.003,z+.006,.0028,.0024,.0015,7)
  }
  const tag=group(a,'Parche',.121,.371,.164);tag.rotation.y=.419;
  box(tag,ink,0,0,0,.091,.031,.009,.003);
  for(let i=0;i<7;i++)box(tag,white,(i-3)*.008,0,.005,.004,.005+.009*Math.abs(sin(i*2)),.002);
}
function ajustarBolsillo({root,profile}){
  const pocket=root.getObjectByName('Bolsillo denim');
  const coords=root.getObjectByName('Pantalón1')?.geometry.attributes.position;
  if(!coords||!pocket)return;
  if(profile.lejano){pocket.visible=false;return}
  const n=profile.medio?10:20;
  const center=i=>new T.Vector3().fromBufferAttribute(coords,i*n)
    .lerp(new T.Vector3().fromBufferAttribute(coords,i*n+n/2),.5);
  const a=center(3),b=center(5),y=a.clone().sub(b).normalize(),z=new T.Vector3(1,0,0).cross(y).normalize();
  pocket.position.copy(a).lerp(b,.53);
  pocket.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(y.clone().cross(z),y,z));
}
function oliLimb(arm){
  if(arm)return rows([[-.175,.001,blue],[-.164,.034,blue],[-.134,.064,blue],[-.074,.089,blue],[-.01,.098,blue],[.091,.098,blue],[.12,.094,blue],[.122,.094,pink],[.21,.096,pink],[.304,.091,pink],[.376,.086,pink],[.428,.087,pink],[.478,.078,pink,.86],[.506,.084,pink],[.568,.083,pink],[.642,.089,pink],[.729,.085,pink],[.825,.079,pink],[.852,.073,pink,.9],[.864,.069,pink,.83],[.866,.062,berry],[.9,.058,berry],[.908,.058,pink],[.949,.054,pink],[.965,.047,berry]]);
  return rows([[-.085,.069,jean,.69],[-.048,.092,jean,.81,1.2],[.02,.108,jean,.87,1.24],[.119,.11,jean,.96,1.22],[.235,.105,jean,1,1.22],[.347,.105,jean,1,1.21],[.42,.102,jean,1,1.17],[.46,.102,jean,.94,1.14],[.528,.104,jean,1,1.15],[.624,.108,jean,1,1.15],[.706,.109,jean,1,1.16],[.78,.11,jean,1,1.18],[.815,.107,jean,.88,1.19],[.838,.115,jean,1,1.15],[.853,.113,'#7291bf',1,1.14],[.857,.112,'#d2d5db',1,1.14],[.861,.112,jean,.9,1.14],[.873,.111,jean,.83,1.13],[.873,.056,'#86a2c9',.57],[.876,.056,white,.77],[.922,.054,white],[.991,.051,white]])
}
function slides(g,d){
  const s=group(g,'Sandalia'+d);
  const base=(c,profile)=>form(s,c,profile,32,2,.79,(x,y,z)=>[x*(.99+.054*sin(14*z)),y+2.5*Math.max(0,z-.134)**2,z]);
  base('#aa1428',[[-.096,.003,.004,.057],[-.096,.072,.144,.057],[-.091,.083,.153,.057],[-.081,.084,.154,.057]]);
  base(red,[[-.082,.084,.154,.057],[-.066,.085,.155,.057],[-.062,.081,.15,.057],[-.059,.064,.119,.057],[-.061,.01,.012,.057]]);
  base(white,[[-.064,.069,.137,.052],[-.046,.076,.147,.054],[-.031,.075,.141,.052],[-.01,.068,.12,.033],[.009,.058,.078,.004],[.04,.054,.06,-.003],[.062,.053,.054]]);
  const strap=(u,t,h=0)=>{
    const th=PI*u, z=.052+.108*t;
    return [(.083-.016*t*t+h)*cos(th),-.071+(.104-.043*t+h)*sin(th)**.84,z+.008*sin(th)]
  };
  // Correa de goma continua con tres franjas blancas.
  mesh(s,shell(24,13,(u,t)=>strap(u,t),false),red);
  for(const lo of [.135,.405,.675])mesh(s,shell(24,3,(u,t)=>strap(u,lo+.14*t,.0015),false),white);
  for(const t of [0,1])cord(s,'#bd1d2d',Array.from({length:21},(_,k)=>strap(k/20,t)),.0039,7,2)
}

function charliHead(g,p){
  const h=group(g,'Rizos despeinados');
  const tones=['#36292b','#29212a','#443335','#332629','#251f26'];
  const dome=shell(64,20,(u,t)=>{
    const a=u*TAU;
    const b=(1.96-.79*cos(a))*(1-t);
    const q=(.79+.21*smooth(t*8))*(1+.035*cos(10*a+t*7));
    return [.237*sin(a)*sin(b)*q,.02+.236*cos(b)*q,-.022+.22*cos(a)*sin(b)*q]
  });
  mesh(h,dome,p.pelo);
  // Capas concéntricas, remolino asimétrico y mechones que se abren en las sienes.
  for(let j=0;j<3;j++){
    const n=[19,15,9][j];
    for(let i=0;i<n;i++){
      const a=(i+.31*j)*TAU/n, f=cos(a), r=sin(a);
      const b=(1.87-.724*f)*[1,.68,.34][j]+.043*sin(11*a);
      const sway=sin(6.42*i+j*7.1);
      const clr=tones[(i*7+j*3)%5],w=.064+.012*sway;
      const x=.225*r*sin(b),y=.024+.225*cos(b)+.011*sway,z=-.018+.211*f*sin(b);
      const curl=ball(h,clr,x,y,z,w*1.17,.066+.012*sin(i*4),w,14);
      curl.rotation.set(.14*sin(3*i),a,sway*.43);
      const shape=[
        [-.38,.72,.22,.18],[.39,.61,.61,.33],[.69,.16,.78,.28],[.43,-.37,.93,.25],
        [-.2,-.62,.77,.21],[-.63,-.32,.65,.16],[-.51,.03,.68,.09],[-.19,.05,.69,.004]
      ].map(([u,v,t,l])=>{
        const lat=w*u*(i%2===0?1:-1),up=w*v,depth=w*t;
        return [x+lat*f+r*depth*sin(b)+up*r*cos(b),y+depth*cos(b)-up*sin(b),z-lat*r+f*depth*sin(b)+up*f*cos(b),w*l]
      });
      lock(h,tones[(i+3*j+1)%5],shape,[r*sin(b),cos(b),f*sin(b)],7,2)
    }
  }
  for(let i=0;i<8;i++){
    const a=1.96+i*.34, x=.222*sin(a),z=-.018+.212*cos(a),y=.066+.017*cos(4*a);
    ball(h,tones[(i+2)%5],x,y,z,.071,.068,.073,14);
    lock(h,tones[(i+4)%5],Array.from({length:9},(_,k)=>{
      const arc=k*.66+i*.78,outer=.037+.026*sin(k*.39);
      return [x+.052*sin(arc)*cos(a)+outer*sin(a),y+.041*cos(arc),z-.052*sin(arc)*sin(a)+outer*cos(a),.002+.017*sin(k*.39)]
    }),[sin(a),0,cos(a)],8,2);
  }
  ball(h,'#291f25',0,.238,-.018,.11,.056,.105,18);
  for(const d of sides){
    for(let i=0;i<3;i++){
      const z=.059-.062*i;
      lock(h,tones[i],[[.19*d,.113,z,.049],[.229*d,.048,z,.035],[.207*d,.008-.024*i,z,.03],[.223*d,-.027-.03*i,z,.021],[.246*d,-.032-.027*i,z,.013],[.242*d,-.023-.028*i,z,.0002]],[0,0,1],10,3)
    }
  }
  for(let i=0;i<5;i++){
    const x=(i-2)*.059,z=.198-x*x*1.4,shift=.023*sin(4*i+.3);
    lock(h,tones[(i+1)%5],[[x-.04,.17,z-.021,.022],[x+.006,.138,z,.042,.032],[x+.017,.094,z+.009,.026],[x-.01,.08+shift,z+.014,.02],[x-.019,.064+shift,z+.011,.013],[x+.006,.06+shift,z+.008,.0001]],[0,.16,1],10,4)
  }
  lentes(g,false);
  // Mitad cana a la derecha de quien lo lleva, como en la referencia de frente.
  for(const d of sides){
    const c=d<0?'#e8e1d1':'#39282a';
    const moustache=lock(g,c,[[-d*.002,-.081,.18,.009,.009],[d*.011,-.078,.182,.014,.01],[d*.034,-.079,.177,.015,.011],[d*.053,-.081,.17,.012,.011],[d*.069,-.089,.162,.007,.008],[d*.077,-.096,.158,.001]],[0,0,1],13,3);
    tint(moustache,(col,x,y,z)=>col.multiplyScalar(.75+.25*smooth((y+.093)/.02)));
    for(let i=0;i<6;i++){
      const x=.004+i*.0098,z=.193-x*x*3.8;
      lock(g,d<0?'#fff4dd':'#604441',[[x*d,-.067-.007*i/6,z-.005,.0001],[(x+.003)*d,-.075-.004*i/6,z,.0016],[(x+.011)*d,-.085-.005*i/6,z-.006,.0001]],[0,0,1],6,2)
    }
  }
}
const dark='#202030',coat='#292836',lapel='#373746',charcoal='#393c4b';
function charliBody(g,p){
  start(g,p,charcoal);
  const a=group(g,'Chaqueta de escenario');
  const shape=[[-.041,.199,.15],[-.032,.222,.173],[.017,.232,.179],[.104,.228,.179],[.196,.217,.172],[.292,.226,.168],[.389,.239,.162],[.437,.237,.149],[.479,.201,.132],[.5,.151,.108],[.502,.08,.081]];
  form(a,'#17151f',shape.map(([y,w,d])=>[Math.max(y,.016),w*.96,d*.962]),40,3,.92);
  ring(a,'#514852',0,.492,.009,.092,.01,36).rotation.x=PI*.5-.19;
  // Pestaña del teclado en la polera negra, con las teclas negras en grupos de dos y tres.
  const keys=group(a,'Teclado',0,.319,.165);
  keys.rotation.x=-.079;keys.rotation.z=.115;
  for(let i=0;i<7;i++)box(keys,'#f4e8ca',(i-3)*.0135,0,0,.012,.067,.003,.001);
  for(const i of [0,1,3,4,5])box(keys,'#1c1a25',(i-2.5)*.0135,.013,.002,.0079,.04,.004,.001);
  box(keys,'#cd384b',0,.042,.001,.096,.006,.003,.001);
  const pt=(u,t,s=0)=>{
    const [y,w,d]=sample(shape,t);
    const open=.142+.097*smooth((.25-t)*4)+.42*smooth((t-.38)/.58);
    const b=open+(TAU-2*open)*u;
    return [(w+s)*sp(sin(b),.92),y,(d+s)*sp(cos(b),.92)]
  };
  const over=mesh(a,shell(56,34,(u,t)=>pt(u,t),false),coat);
  tint(over,(col,x,y,z)=>col.multiplyScalar(.92+.11*cos(y*19+x*22)-.17*smooth((y-.4)/.13)));
  for(const d of sides){
    const u=d<0?1:0;
    cord(a,dark,Array.from({length:33},(_,j)=>pt(u,j/32,.0006)),.0058,7,1);
    // Solapa con muesca.
    const edge=[[.033,.157,.176,.001],[.074,.277,.169,.018],[.118,.386,.147,.043],[.15,.423,.128,.029],[.148,.425,.125,.01],[.134,.445,.125,.033],[.112,.483,.089,.047],[.084,.495,.036,.017]];
    lock(a,lapel,edge.map(([x,y,z,w])=>[x*d,y,z,w,.011]),[.4*d,0,1],12,3);
    cord(a,'#484756',[[.121*d,.413,.159],[.144*d,.421,.144],[.174*d,.421,.121]],.0025,7,2);
    const patch=group(a,'Vivo de bolsillo',.127*d,.093,.154);
    patch.rotation.y=.42*d;patch.rotation.z=.04*d;
    box(patch,lapel,0,0,0,.114,.031,.012,.004);
    box(patch,'#535161',0,.011,.006,.111,.003,.002);
    for(let i=0;i<6;i++)box(patch,'#75717a',-.048+i*.018,-.008,.006,.008,.0016,.001)
  }
  for(let j=0;j<2;j++){
    const [x,y,z]=pt(0,.247+.109*j);
    ball(a,'#514f55',x+.021,y,z,.012,.012,.006);
    for(let i of sides)ball(a,'#14131a',x+.021+i*.003,y,z+.005,.0018,.0018,.0014,7)
  }
  cord(a,'#3a3947',Array.from({length:23},(_,i)=>pt(.5,.11+.74*i/22,.002)),.0024,7,1);
  cord(a,'#171725',Array.from({length:31},(_,i)=>pt(.315+.37*i/30,.65-.05*sin(PI*i/30),.001)),.0023,7,1);
  const pin=group(a,'Prendedor',.12,.382,.161);pin.rotation.y=.48;
  ball(pin,'#b82f4a',0,0,0,.018,.018,.006,14);
  ring(pin,brass,0,0,.003,.017,.0027);
  ball(pin,white,-.004,-.004,.006,.005,.003,.0022,9);
  box(pin,white,.0002,.002,.006,.0024,.012,.0022,.0007)
}
function charliLimb(arm){
  if(arm)return rows([[-.163,.001,coat],[-.156,.04,coat],[-.123,.061,coat],[-.061,.082,coat],[-.012,.089,coat],[.041,.089,coat],[.075,.087,coat],[.149,.083,coat],[.26,.077,coat],[.37,.072,coat],[.408,.074,coat],[.445,.07,coat,.81],[.507,.073,coat,.95],[.536,.071,coat],[.563,.077,coat],[.609,.077,coat],[.705,.074,coat],[.783,.07,coat],[.834,.068,coat],[.858,.065,coat,.9],[.869,.065,lapel],[.899,.062,lapel],[.902,.062,dark],[.923,.06,dark],[.935,.057,'#ded5c4'],[.953,.056,'#ded5c4'],[.962,.045,dark,.74]]);
  return rows([[-.079,.065,charcoal,.74],[-.034,.09,charcoal,.85,1.24],[.003,.105,charcoal,.89,1.26],[.119,.103,charcoal,1,1.23],[.251,.092,charcoal,1,1.18],[.34,.086,charcoal,1,1.15],[.407,.08,charcoal],[.459,.078,charcoal],[.48,.076,charcoal,.83],[.505,.077,charcoal,.88],[.538,.078,charcoal],[.597,.079,charcoal],[.7,.073,charcoal],[.755,.07,charcoal],[.814,.068,charcoal],[.856,.07,charcoal,.92],[.873,.073,charcoal],[.9,.072,charcoal],[.909,.071,dark],[.932,.052,dark],[.996,.052,dark]])
}
function boots(g,d){
  const b=group(g,'Botín'+d);
  const leather='#302732',sole='#181620';
  const shoe=(c,profile)=>form(b,c,profile,28,2,.77,(x,y,z)=>[x*(.96+.064*sin(17*z)),y+Math.max(0,z-.099)**2*2,z]);
  shoe(sole,[[-.096,.001,.001,.047],[-.096,.071,.143,.047],[-.093,.079,.152,.047],[-.079,.081,.153,.047],[-.067,.081,.154,.047]]);
  shoe('#6e513b',[[-.068,.082,.155,.047],[-.06,.082,.155,.047],[-.058,.079,.152,.047]]);
  shoe(leather,[[-.061,.079,.151,.047],[-.039,.08,.148,.046],[-.023,.076,.135,.037],[-.005,.072,.11,.015],[.019,.068,.084,-.003],[.061,.064,.075,-.006],[.078,.061,.07,-.005]]);
  shoe('#201c26',[[.056,.061,.069,-.006],[.065,.06,.068,-.006],[.066,.048,.054,-.006]]);
  for(const j of sides){
    const seam=[[j*.078,-.045,.123],[j*.064,-.005,.073],[j*.048,.052,.053],[j*.042,.074,.053]];
    cord(b,'#735443',seam,.0022,7,3);
    for(let i=0;i<4;i++){
      const x=j*(.037-i*.002),y=-.007+i*.018,z=.119-.013*Math.min(i,2.4);
      ball(b,steel,x,y,z-.016,.007,.006,.004,10);
      if(j===1)cord(b,'#8b766c',[[-x,y-.004,z-.014],[0,y+.001,z-.003],[x,y-.004,z-.014]],.0036,7,2)
    }
  }
  cord(b,'#604941',[[-.069,-.041,.14],[-.039,-.02,.154],[0,-.017,.159],[.039,-.02,.154],[.069,-.041,.14]],.0023,7,2)
}

export const musicos={
  oli:{base:3,skin:'#ffc493',hair:'#241e24',width:1.01,height:.99,head:oliHead,body:oliJacket,limb:oliLimb,shoe:slides,animate:ajustarBolsillo},
  charli:{base:15,skin:'#efb287',hair:'#2a2023',width:.95,height:1.04,head:charliHead,body:charliBody,limb:charliLimb,shoe:boots}
};
