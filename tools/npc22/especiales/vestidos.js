import * as T from 'three';
import { group, form, lock, ball, cord, ring, box, mesh, shell, flex, sample, tint, PI, TAU, sin, cos, smooth, mix, max, abs} from '../forma.js';

const sides=[-1,1], ash='#161523', shine='#52485e', ink='#141019', silver='#cfd1e1';
const emerald='#066244', piping='#083c32', fold='#108358', amber='#d68521';
const mulberry='#211b2b', velvet='#161320', rouge='#b60f32';

function hair(g,p,long){
  const primary=p.pelo, shade=long?'#100f1c':'#60271e', light=long?'#2d293a':'#a74829';
  const crest=long?'#423949':'#bd623e';
  const q=group(g,'Melena');
  // Cabellera cerrada en la nuca con un pequeño abanico en las puntas.
  const rear=form(q,shade,long?
    [[-.731,.006,.009,-.189],[-.70,.178,.05,-.19],[-.642,.234,.075,-.188],[-.51,.243,.077,-.175],[-.276,.249,.105,-.15],[-.091,.241,.14,-.113],[.039,.237,.163,-.085],[.151,.2,.149,-.079],[.24,.092,.076,-.047],[.246,.001,.002,-.052]]:
    [[-.344,.006,.009,-.147],[-.325,.195,.061,-.143],[-.296,.246,.093,-.143],[-.186,.232,.114,-.132],[-.011,.246,.156,-.092],[.117,.235,.146,-.082],[.219,.165,.1,-.062],[.251,.089,.061,-.046],[.256,.001,.001,-.042]],60,3,1,
    (x,y,z,a,t)=>[x+.004*sin(21*a+y*8),y+.011*cos(7*a)*(1-t),z+.004*cos(15*a+y*6)]);
  tint(rear,(c,x,y,z,i)=>c.multiplyScalar(1.12+.22*cos(i*TAU/60*15+y*6)));
  const cap=shell(80,28,(u,t)=>{
    const a=u*TAU, front=max(0,cos(a)), part=long?.131*Math.exp(-(sin(a)**2)/.022)*front:0;
    const theta=(1-t)*(1.95-.80*front-.18*front**3+part)+.001;
    const wave=sin(theta)*(1+.009*cos(a*17+t));
    return [wave*sin(a)*(long?.238:.258),.014+(long?.254:.27)*cos(theta),-.018+.236*wave*cos(a)];
  });
  mesh(q,cap,primary);
  // Reflejos estrechos con la dirección del peinado, sin tocar la cara del cliente.
  for(const d of sides){
    const s=(col,pts,ref=[0,0,1],n=13)=>lock(q,col,pts.map(([x,...a])=>[x*d,...a]),ref,n,4);
    if(long){
      s(primary,[[.003,.209,.118,.026,.043],[.084,.195,.131,.051,.043],[.171,.118,.103,.053,.052],[.205,-.022,.074,.055,.066],[.183,-.169,.06,.05,.075],[.163,-.273,.117,.04,.068],[.165,-.39,.144,.037,.041],[.153,-.527,.157,.027,.032],[.124,-.617,.131,.001]],undefined,19);
      s(light,[[.025,.239,.138,.001],[.132,.177,.163,.011,.006],[.191,.073,.146,.009,.006],[.19,-.094,.133,.005],[.17,-.148,.131,.001]]);
      s(primary,[[.219,-.036,.061,.011],[.199,-.192,.12,.031],[.186,-.319,.156,.035,.027],[.171,-.456,.155,.026],[.189,-.526,.132,.001]]);
      s(light,[[.191,-.183,.139,.001],[.179,-.291,.18,.006,.004],[.163,-.385,.184,.005,.003],[.144,-.504,.184,.001]]);
      s(crest,[[.054,.242,.133,.001],[.117,.211,.144,.004,.003],[.162,.159,.135,.001]]);
    } else {
      s(primary,[[.149,.151,.074,.029],[.2,.08,.063,.062,.068],[.218,-.04,.028,.064,.091],[.206,-.147,.012,.057,.102],[.21,-.246,.003,.058,.097],[.237,-.315,.009,.046,.068],[.252,-.352,.038,.002]]);
      s(light,[[.218,.062,.12,.001],[.236,-.051,.115,.008,.005],[.225,-.176,.104,.009,.005],[.23,-.24,.097,.002]]);
    }
    // Cintas de pelo de la espalda.
    for(let i=0;i<4;i++){
      const a=(i+.47)*.38, x=sin(a), z=cos(a), w=long?.02:.027;
      const y=(long?-.70:-.33)+.014*sin(i*4+d);
      s(i%2?primary:light,[
        [.1*x,.222,-.073-.081*z,.003],
        [.209*x,.133,-.088-.148*z,w,.011],
        [.242*x,-.032,-.105-.151*z,w*1.25,.01],
        [.24*x,y*.74,-(long?.179:.136)-(long?.078:.102)*z,w,.012],
        [.225*x,y,-(long?.19:.146)-.059*z,.001]
      ],[d*x,0,-z],9);
    }
  }
  if(!long){
    // Flequillo barrido de izquierda a derecha.
    lock(q,primary,[[.113,.182,.08,.016],[.057,.215,.117,.064,.051],[-.045,.18,.151,.086,.065],[-.156,.108,.121,.067,.059],[-.201,.021,.097,.021],[-.199,-.033,.082,.001]],[.1,.31,1],18,5);
    lock(q,primary,[[.108,.224,.109,.032],[.088,.16,.159,.062,.057],[.026,.113,.19,.044,.033],[-.067,.074,.194,.002]],[0,0,1],18,5);
    lock(q,primary,[[.099,.225,.063,.015],[.141,.188,.124,.058,.054],[.185,.131,.107,.051,.043],[.197,.034,.083,.015],[.19,.01,.075,.001]],[0,.1,1],16,5);
    lock(q,light,[[.08,.233,.151,.001],[.019,.228,.187,.014,.008],[-.073,.181,.216,.017,.008],[-.136,.131,.192,.007],[-.169,.086,.164,.001]]);
    lock(q,crest,[[.111,.178,.205,.001],[.077,.14,.217,.005],[.002,.095,.218,.001]]);
    for(const d of sides){
      const frame=group(g,'Gafas redondas',d*.083,-.01,.182);
      frame.rotation.y=.243*d;
      ring(frame,ink,0,0,0,.0715,.0081,50);
      cord(g,ink,[[d*.151,.002,.166],[d*.169,.004,.152],[d*.197,.002,.088],[d*.203,-.014,.029]],.0055,8,4);
      box(frame,ink,.071*d,.002,0,.017,.019,.013,.004);
      ball(frame,'#a0978a',.073*d,.003,.007,.0029);
    }
    cord(g,ink,[[-.016,.002,.199],[0,.007,.203],[.016,.002,.199]],.006,9,3);
  }
  return ph=>{q.rotation.z=.006*sin(4*ph);q.rotation.x=.008*sin(6*ph+.4)};
}

function collar(g,p){
  form(g,p.colores.skin,[[.407,.108,.11],[.462,.1,.09],[.509,.081,.077],[.58,.072,.07],[.658,.067,.061]],26,3);
}
// El borde conserva su altura sobre el suelo al girar el torso, mientras la
// tela se abre sobre el paso más adelantado. El volumen superior sigue la cintura.
function hem(g,long){
  const rows=long?
    [[-.778,.315,.394,-.063],[-.766,.305,.373,-.059],[-.748,.282,.329,-.051],[-.697,.24,.259,-.041],[-.607,.204,.197,-.021],[-.44,.186,.151,0],[-.332,.182,.151],[ -.181,.204,.158],[-.067,.222,.17],[.005,.215,.166],[.081,.179,.14]]:
    [[-.308,.258,.214],[-.296,.258,.214],[-.25,.244,.201],[-.179,.231,.188],[-.065,.22,.168],[.025,.204,.146],[.089,.156,.125]];
  const N=long?108:96,M=(rows.length-1)*3;
  const rr=Array.from({length:M+1},(_,j)=>sample(rows.map(([y,w,z,o=0])=>[y,w,z,o]),j/M));
  const geo=shell(N,M,(u,t)=>[sin(u*TAU),t,cos(u*TAU)]);
  const cache=Array.from({length:N},(_,k)=>{
    const a=k/N*TAU;
    const fl=long?sin(13*a)+.38*sin(7*a):[.95,1,.998,.992][k%4]-1;
    return [sin(a),cos(a),fl,sin(5*a)];
  });
  const mesh=flex(g,geo,(x,y,z,i)=>{
    const [,,f]=cache[i%N],j=Math.floor(i/N);
    const k=long?1+.19*f:1+7*f;
    return new T.Color(long?(j<2?'#32283b':'#1b1827'):(j===2?'#484051':'#252235')).multiplyScalar(k*(.74+.26*(1-y)));
  },long?'Cola de terciopelo':'Falda plisada');
  const pos=geo.attributes.position, fromTorso=new T.Matrix4();
  mesh.updatePleats=({torso,sides,walk,phi,time})=>{
    fromTorso.copy(torso.matrix).invert();
    const [left,right]=sides.map(o=>o.ankle.position.clone().applyMatrix4(fromTorso));
    const spread=Math.abs(left.z-right.z), step=(left.z+right.z)*.5;
    const knees=sides.map(({d})=>{
      const leg=g.parent.getObjectByName('Pantalón'+d).geometry.attributes.position;
      const center=new T.Vector3(),v=new T.Vector3(),row=long?3:5;
      for(let j=0;j<20;j++)center.add(v.fromBufferAttribute(leg,row*20+j));
      return center.multiplyScalar(.05).applyMatrix4(fromTorso);
    });
    const m=torso.matrix.elements;
    for(let j=0,index=0;j<=M;j++){
      const [Y,W,H,O]=rr[j], fall=smooth((-Y-.02)/(long?.69:.29));
      const back=long?smooth((-Y-.33)/.36):0, twist=(right.z-left.z)*fall;
      const bounce=walk*.012*sin(2*phi+.32)*fall;
      for(let k=0;k<N;k++,index++){
        const [s,c,f,ruffle]=cache[k];
        const ripple=long?1+(.01+.049*fall)*f:1+(.42+.72*fall)*f;
        const knee=knees[s>0?1:0], reach=smooth((-Y-.003)/(long?.225:.19))*(1-smooth((-Y-.34)/.31));
        const width=max(0,abs(knee.x)+.097-W)*reach;
        const x=s*(W+width)*ripple+fall*.006*sin(time*2.4);
        const len=long?(.016+.60*spread+.051*walk)*fall:walk*.044*fall;
        const kneeLift=max(0,knee.z-.061)*reach*smooth(abs(s)*2.1)*smooth((c+.6)*1.08);
        const z=O+(H+len)*c*ripple+step*fall*.84+s*twist*.16+walk*fall*.045*(1-back)+kneeLift*(long?.88:.64);
        let y=Y+fall*(.005*ruffle+bounce);
        if(back){
          const level=(.01+.004*ruffle+.047*max(0,c)**3-m[13]-x*m[1]-z*m[9])/m[5];
          y=mix(y,level+Y+.778,smooth((-Y-.57)/.197));
        }
        pos.setXYZ(index,x,y,z);
      }
    }
    pos.needsUpdate=true;geo.computeVertexNormals();
  };
}
function animate(state){
  const hem=state.torso.children.find(x=>x.updatePleats);
  hem?.updatePleats(state);
}

// Solapa de tres pliegues. Se dibujan ambos lados del doblez.
function lapel(g,d,points,col){
  const arr=points.map(([x,y,z])=>[x*d,y,z]);
  const geom=new T.BufferGeometry();
  geom.setAttribute('position',new T.Float32BufferAttribute(arr.flat(),3));
  geom.setIndex([0,1,2,2,3,4,2,4,0].map((i,k,idx)=>d>0?i:idx[3*Math.floor(k/3)+2-k%3]));
  mesh(g,geom,col);
  for(let i=1;i<arr.length;i++)cord(g,piping,[arr[i],arr[(i+1)%arr.length]],.0034,8,1);
}
function coat(g,p){
  collar(g,p);
  hem(g,false);
  const shape=[[-.059,.19,.139],[-.048,.224,.176],[.031,.221,.179],[.204,.205,.158],[.303,.215,.175],[.404,.223,.154],[.447,.218,.142],[.491,.155,.105],[.5,.09,.08]];
  form(g,emerald,shape,44,3,.89);
  form(g,piping,[[-.059,.209,.158],[-.053,.226,.179],[-.04,.226,.18],[-.036,.224,.177]],40,2,.89);
  // Cuello y polera mostaza, visibles entre ambas solapas.
  form(g,amber,[[.402,.127,.133],[.456,.138,.12],[.49,.114,.1],[.5,.084,.085]],28,2);
  const shirt=[[.228,.001,.166],[.31,.048,.178],[.404,.105,.159],[.444,.111,.148],[.477,.106,.122],[.5,.067,.078]];
  const chest=(u,t)=>{
    const [y,w,z]=sample(shirt,t), x=(u*2-1)*w;
    return [x,y,z+.004-.023*(x/.12)**2];
  };
  mesh(g,shell(18,22,chest,false),amber);
  cord(g,'#ac5919',[[.092,.483,.094],[.054,.453,.14],[0,.445,.153],[-.054,.453,.14],[-.092,.483,.094]],.006);
  for(const d of sides){
    lapel(g,d,[[.005,.206,.175],[.125,.341,.167],[.099,.376,.173],[.174,.406,.13],[.113,.51,.113]],fold);
    cord(g,piping,[[.113*d,.51,.114],[.092*d,.436,.155],[.061*d,.342,.181],[.005*d,.209,.173]],.005);
    cord(g,'#0b4e39',[[.097*d,.135,.149],[.142*d,.083,.138],[.175*d,.018,.124]],.011);
    cord(g,fold,[[.097*d,.134,.158],[.142*d,.082,.148],[.175*d,.017,.132]],.0045);
    cord(g,piping,[[.004*d,.219,.165],[.005*d,.126,.17],[.005*d,.035,.181],[.005*d,-.048,.181]],.0045);
  }
  cord(g,'#137354',[[-.174,.413,-.102],[0,.395,-.157],[.174,.413,-.102]],.0046,7,5);
  for(let i=0;i<26;i++){
    const y=.203-i*.0095;
    box(g,'#739691',.0015*(i%2?1:-1),y,.17+smooth((.18-y)/.16)*.012,.007,.004,.004);
  }
  box(g,silver,0,.202,.175,.021,.023,.012,.004);
  const zip=ring(g,'#b8b7bf',0,.179,.184,.007,.0028,16);zip.scale.y=1.78;
}
function boots(g,d){
  const leather='#211e2c';
  const profile=(color,rows)=>form(g,color,rows,32,2,.74,(x,y,z)=>[x,y+max(0,z-.128)**2*3,z]);
  profile('#14111b',[[-.096,.001,.001,.05],[-.096,.076,.14,.05],[-.09,.087,.153,.05],[-.059,.088,.154,.05],[-.052,.083,.152,.05]]);
  profile('#604738',[[-.058,.089,.155,.05],[-.05,.09,.155,.05],[-.045,.087,.153,.05]]);
  profile(leather,[[-.048,.085,.153,.05],[-.026,.084,.151,.05],[.007,.075,.125,.032],[.034,.07,.089],[.109,.07,.081],[.134,.072,.082],[.142,.06,.07]]);
  profile('#16141d',[[.122,.072,.081],[.134,.075,.085],[.145,.073,.083],[.151,.04,.048]]);
  box(g,'#3a3030',0,.144,-.077,.03,.048,.012,.004);
  for(let i=0;i<6;i++)box(g,'#171221',0,-.094,-.062+i*.043,.144,.005,.019,.001);
  for(let i=0;i<5;i++){
    const y=.116-i*.024,z=.083+.017*(i/4)**3;
    for(const s of sides){
      ball(g,'#786e72',s*.032,y,z-.005,.007,.007,.004,9);
      cord(g,'#c2b8b2',[[s*.031,y,z],[-s*.002,y-.012,z+.009],[-s*.032,y-.024,z+.006]],.0033,6,2);
    }
  }
  cord(g,'#494050',[[-.081,-.024,.109],[-.052,.002,.129],[0,.013,.134],[.052,.002,.129],[.081,-.024,.109]],.0029,6,4);
}

function gown(g,p){
  collar(g,p);
  hem(g,true);
  const bodice=[[.011,.205,.157],[.052,.202,.152],[.118,.174,.14],[.201,.161,.129],[.306,.19,.15],[.392,.208,.155],[.434,.218,.132],[.475,.187,.108],[.5,.113,.09],[.5,.066,.075]];
  const top=form(g,mulberry,bodice,52,3,.93,(x,y,z,a,t)=>[x,y,z+.002*sin(12*a)*sin(t*PI)]);
  tint(top,(c,x,y,z)=>c.multiplyScalar(.65+.39*smooth((y-.1)/.3)));
  // Escote y puntilla ondulada sobre el canesú.
  const insert=[[.31,.001,.156],[.358,.041,.165],[.4,.062,.159],[.459,.093,.124],[.488,.094,.109],[.511,.073,.078],[.524,.064,.06]];
  const vneck=(u,t)=>{
    const [y,w,z]=sample(insert,t),x=(u*2-1)*w;
    return [x,y,z-.017*(x/.09)**2];
  };
  mesh(g,shell(18,24,vneck,false),p.colores.skin);
  for(const d of sides){
    const line=Array.from({length:28},(_,i)=>vneck(d<0?0:1,i/27));
    cord(g,velvet,line,.013,9,1);
    for(let i=0;i<18;i++){
      const t=i/19,[x,y,z]=vneck(d<0?0:1,t);
      const tuft=ball(g,i%3?'#271f32':'#362b3f',x+.012*d,y,z+.006,.009,.017,.009,10);
      tuft.rotation.z=-d*(.45+.27*sin(i*5));
      if(i%2===0)ball(g,'#63556a',x+.012*d,y,z+.016,.0035,.0035,.0035,8);
    }
    // Pinzas del corsé y pespuntes.
    cord(g,'#362c43',[[d*.136,.414,.127],[d*.115,.349,.129],[d*.089,.241,.12],[d*.079,.151,.124],[d*.101,.09,.131]],.004,7,4);
    cord(g,ash,[[d*.09,.31,.138],[d*.061,.239,.129],[d*.045,.152,.134],[d*.054,.091,.146]],.003,7,4);
  }
  form(g,velvet,[[.043,.201,.153],[.052,.209,.158],[.068,.208,.156],[.102,.192,.151],[.109,.184,.147]],44,2,.93);
  // Tres guirnaldas de cuentas por lado, unidas con antiguas rosetas.
  for(const d of sides){
    for(let j=0;j<3;j++){
      const chain=[];
      for(let i=0;i<=16;i++){
        const t=i/16,a=d*PI*(j+t)/3,y=.073-.047*sin(t*PI);
        const x=.219*sin(a),z=.172*cos(a);
        chain.push([x,y,z]);
        if(!(i%2))ball(g,i%4?'#9989a5':'#eee1d8',x,y,z,.005,.005,.005,8);
      }
      cord(g,'#7d6e8d',chain,.002,6,1);
    }
    const rose=group(g,'Roseta',.186*d,.074,.091);rose.rotation.y=d*.87;
    for(let i=0;i<8;i++)ball(rose,'#40304b',.019*sin(i*PI/4),.019*cos(i*PI/4),0,.012,.012,.007,9);
    ring(rose,'#a398aa',0,0,.009,.013,.0028,16);
    ball(rose,'#5e1842',0,0,.01,.012,.012,.008,10);
  }
  for(let i=0;i<5;i++){
    const y=.12+.035*i,z=.143-.01*sin(i*.8);
    ball(g,'#493951',0,y,z,.007,.007,.006,10);
    ball(g,'#b7a8c5',-.001,y+.002,z+.005,.0025,.0025,.002,7);
  }
  // Rubí sobre montura oval y una gota de granate.
  ring(g,'#ac98a7',0,.313,.176,.016,.0035,22).scale.y=1.22;
  ball(g,rouge,0,.313,.176,.014,.017,.009,14);
  ball(g,'#ffd7d1',-.005,.32,.184,.003,.003,.0015,8);
  lock(g,'#741438',[[0,.291,.173,.001],[0,.272,.164,.009],[0,.258,.157,.001]]);
  for(const d of sides){
    const set=group(g.parent,'Flecos'+d);
    const n=7,m=7;
    for(let i=0;i<3;i++){
      const trim=flex(set,shell(n,m,(u,t)=>[sin(u*TAU),t,cos(u*TAU)]),i===1?mulberry:'#32273d','Encaje');
      const attrs=trim.geometry.attributes.position;
      trim.attachTrim=(arm,phi,time,walk)=>{
        const j=(7+i)*20+(d>0?5:15), origin=arm.geometry.attributes.position;
        const startX=origin.getX(j),startY=origin.getY(j),startZ=origin.getZ(j);
        const len=[.15,.233,.181][i];
        for(let h=0;h<=m;h++){
          const t=h/m,w=.009*(1-.98*t*t), curve=walk*.075*cos(phi+.2*i-t*.88)*d+.009*sin(3*time+i-.5*t);
          for(let k=0;k<n;k++){
            const a=k/n*TAU;
            attrs.setXYZ(h*n+k,startX+sin(a)*w+.012*d*t,startY-t*len,startZ-cos(a)*w*.53+t*curve);
          }
        }
        attrs.needsUpdate=true;trim.geometry.computeVertexNormals();
      };
    }
  }
}
function heels(g){
  const rows=[[-.094,.001,.001,.103],[-.093,.054,.087,.109],[-.075,.069,.113,.084],[-.055,.07,.137,.054],[-.032,.069,.125,.04],[.02,.054,.077],[.048,.047,.059],[.049,.018,.025]];
  form(g,'#151221',rows,28,2,.87);
  box(g,'#21182a',0,-.067,-.047,.066,.054,.059,.008);
  form(g,'#481e34',[[-.096,.053,.085,.104],[-.091,.06,.092,.101]],26,2,.84);
}
function manicure(wrist,d){
  for(let j=0;j<4;j++){
    const finger=wrist.getObjectByName('Dedo'+d+'_'+j);
    if(!finger)continue;
    const len=[.084,.091,.084,.066][j];
    lock(finger,'#b00d34',[[.009*d,.001,len-.031,.003,.002],[.009*d,.001,len-.021,.009,.003],[.004*d,.001,len-.005,.007,.003],[-.003*d,.001,len+.007,.001,.0002]],[d,0,0],9,2);
    if(j===2){
      ring(finger,'#dbbfbe',.002*d,0,.021,.015,.0035,16);
      ball(finger,'#581637',.019*d,0,.021,.007,.008,.01,9);
    }
  }
}
function clothes(arm,p,long){
  const rows=[], skin=p.colores.skin;
  function row(t,w,col,ao=1,ratio=1){rows.push({t,w,col,ao,ratio})}
  if(arm){
    const c=long?mulberry:emerald;
    for(const [t,w] of [[-.16,.001],[-.149,.041],[-.115,.067],[-.066,.086],[0,.091],[.082,.087],[.142,.082],[.207,.079],[.264,.076],[.327,.075],[.41,.07],[.45,.071],[.489,.067],[.542,.071],[.623,.074],[.745,.071],[.833,.067]]){
      row(t,w*(long?.87:1),c,1+.047*sin(t*33));
    }
    if(long){
      row(.883,.053,velvet);row(.913,.055,velvet);row(.945,.061,'#31273b');
      row(.961,.063,velvet);row(.987,.066,velvet);row(.999,.064,shine);
      row(1,.052,velvet);row(.98,.035,velvet);
    }else{
      row(.851,.07,emerald);row(.872,.068,emerald,.77);row(.887,.058,piping);
      row(.944,.059,piping);row(.952,.059,fold);row(.961,.051,piping);
      row(.972,.045,skin);row(1,.042,skin);
    }
  }else if(long){
    for(const [t,w] of [[0,.075],[.19,.064],[.42,.055],[.5,.051],[.57,.054],[.7,.052],[.9,.041],[1,.036]])row(t,w*.72,velvet);
  }else{
    for(const [t,w] of [[0,.08],[.21,.077],[.31,.067],[.402,.062],[.46,.061],[.503,.061],[.55,.058],[.61,.061],[.677,.057],[.709,.053]])row(t,w,skin,.65+.35*smooth((t-.25)/.29));
    row(.714,.058,ash);row(.724,.06,ash);row(.73,.064,'#3e3743');row(.747,.064,'#3e3743');row(.765,.057,ash);
    row(.832,.055,ash);row(.94,.05,ash);row(1,.044,ash);
  }
  return rows;
}
export const vestidos={
  daria:{
    reticula:true,base:22,skin:'#ffd2a5',hair:'#803122',height:.95,width:.966,
    head(g,p){return hair(g,p,false)},body:coat,shoe:boots,
    limb(arm,d,p){return clothes(arm,p,false)},animate
  },
  morticia:{
    reticula:true,base:10,skin:'#f6d6ca',hair:'#191725',lip:'#aa1234',height:1.074,width:.938,stride:.62,
    head(g,p){return hair(g,p,true)},body:gown,shoe:heels,hands:manicure,
    limb(arm,d,p){return clothes(arm,p,true)},
    animate(state){
      animate(state);
      for(const d of sides){
        const arm=state.root.getObjectByName('Manga'+d);
        const set=state.root.getObjectByName('Flecos'+d);
        if(arm&&set)for(const o of set.children)o.attachTrim?.(arm,state.phi,state.time,state.walk);
      }
    }
  }
};
