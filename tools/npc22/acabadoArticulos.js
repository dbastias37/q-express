// Detalle de las encomiendas. Todas las piezas se hornean en coordenadas del objeto.
// Se agrupan por acabado para conservar una sola llamada de dibujo por material.
import * as T from 'three';
const tau=Math.PI*2, pi=Math.PI, S=Math.sin,C=Math.cos, sides=[-1,1], V=(x,y,z)=>new T.Vector3(x,y,z);
const ink=0x202342, ivory=0xfff2cb, silver=0xb6c6d7, blue=0x1d60bb, lemon=0xffb629, brick=0xf04c40, mint=0x8befcc, gold=0xeeb66d;
const extras=[153,169,45,163,178,24,92,164,150,151,152,165,157];
const classifiers={
 153:(m,p,c)=>m.parent.position.y>.21?'fabric':c===brick||c===0xfffcf1?'fabric':p.y<.196?'rubber':'fabric',
 157:(m,p,c)=>p.y<-.038||c===6304818||c===4597047?'rubber':c===gold?'fabric':'leather',
 169:(m,p,c)=>c===ink||c===0xfffcf1?'glass':c===0x502d27?'leather':c===0xbd7442||c===0xffd499?'knit':'fabric',
 45:(m,p,c)=>c===0x132242||m.parent.position.z>0&&p.z>.467?'glass':c===0x252736?'leather':c===0x171b2c||c===0x282e42?'rubber':c===0xee334c?'plastic':'metal',
 163:(m,p,c)=>c===0x125763?'knit':'fabric',
 165:(m,p,c)=>c===ivory&&m.parent.position.y===0&&Math.abs(p.x)>.4?'leather':c===0x771b40?'knit':'fabric',
 164:(m,p,c)=>c===0xae522d?'leather':c===gold?'fabric':'denim',
 178:(m,p,c)=>c===lemon||c===0xfffcf1?'glass':c===ink?'rubber':c===silver||c===gold?'metal':'plastic',
 24:(m,p,c)=>c===0x663227||c===0xbd602c?'wood':c===0x111424||c===0x31344b?'plastic':c===0xee334c||c===0xffe3af?'paper':c===0x171b2c?'rubber':'metal',
 92:(m,p,c)=>c===0xa15b32?'wood':'ceramic',
 150:(m,p,c)=>c===silver?'metal':c===ink?'rubber':'plastic',
 151:(m,p,c)=>c===ink?'plastic':'rubber',
 152:(m,p,c)=>c===silver?'metal':c===ink?'rubber':'plastic'
};
const power=(n,e)=>Math.sign(n)*Math.pow(Math.abs(n),e);
export function trimArticle(root,id){
 if(!extras.includes(id))return null;
 const shell=root?.getObjectByName('Ajuste')?.children[0]; if(!shell)return null;
 const byTint=classifiers[id],kind=(m,p,c)=>m.userData.kind||byTint(m,p,c.getHex());
 if(shell.userData.trimmed)return kind;
 shell.userData.trimmed=true;
 const buffers=new Map(), transforms=new Map(), unitZ=V(0,0,1),unitY=V(0,1,0);
 function frame(n){
   if(!transforms.has(n)){
    const mat=new T.Matrix4();
    for(let a=n;a&&a!==shell;a=a.parent){a.updateMatrix();mat.premultiply(a.matrix)}
    transforms.set(n,mat);
   }
   return transforms.get(n)
 }
 function add(n,k,c,g,p,rot){
   if(rot)g.rotateX(rot[0]||0).rotateY(rot[1]||0).rotateZ(rot[2]||0);
   if(p)g.translate(...p);if(n!==shell)g.applyMatrix4(frame(n));
   if(!buffers.has(k))buffers.set(k,{p:[],n:[],c:[],i:[]});
   const b=buffers.get(k),off=b.p.length/3,clr=new T.Color(c);
   const {position,normal}=g.attributes;
   for(let ix=0;ix<position.count;ix++){
     b.p.push(position.getX(ix),position.getY(ix),position.getZ(ix));
     b.n.push(normal.getX(ix),normal.getY(ix),normal.getZ(ix));
     b.c.push(clr.r,clr.g,clr.b);
   }
   for(let ix=0;ix<g.index.count;ix++)b.i.push(g.index.getX(ix)+off);
   g.dispose();
 }
 const ring=(n,k,c,p,r,w,axis=[0,0,1],seg=28)=>add(n,k,c,new T.TorusGeometry(r,w,6,seg).applyQuaternion(new T.Quaternion().setFromUnitVectors(unitZ,V(...axis).normalize())),p),
       spot=(n,k,c,p,w,h=w,d=w,seg=10)=>add(n,k,c,new T.SphereGeometry(1,seg,6).scale(w,h,d),p),
       block=(n,k,c,p,size,rot)=>add(n,k,c,new T.BoxGeometry(...size),p,rot),
       rod=(n,k,c,a,b,w,seg=6)=>{let x=V(...a),y=V(...b),d=y.clone().sub(x);if(d.length()<1e-6)return;add(n,k,c,new T.CylinderGeometry(w,w,d.length(),seg,1,true).applyQuaternion(new T.Quaternion().setFromUnitVectors(unitY,d.normalize())),x.lerp(y,.5).toArray())},
       curve=(n,k,c,pts,w,closed=false,seg=20)=>add(n,k,c,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p)),closed),seg,w,5,closed)),
       each=(num,f,step=1)=>{for(let i=0;i<num;i+=step)f(i*tau/num,i)},
       loop=(num,f)=>Array.from({length:num},(_,i)=>f(i*tau/num,i)),
       stitches=(n,c,num,pos,w=.004,ratio=.62,k='fabric')=>{for(let i=0;i<num;i++)rod(n,k,c,pos((i+.5-ratio*.5)/num),pos((i+.5+ratio*.5)/num),w,5)},
       stitchline=(n,c,num,a,b,w=.004,ratio=.62)=>stitches(n,c,num,t=>a.map((v,i)=>v+(b[i]-v)*t),w,ratio),
       screw=(n,p,w,side=1)=>{spot(n,'metal',silver,p,w,w,w*.35);block(n,'metal',ink,[p[0],p[1],p[2]+w*.31*side],[w*1.22,w*.23,w*.16],[0,0,.68])},
       groups=n=>n.children.filter(k=>k.isGroup);
 // Proyección sobre la tela para adaptar cada puntada al panel original.
 function surface(group,axis,tints){
   const geom=group.children.find(m=>m.isMesh).geometry;
   const p=geom.attributes.position.array, col=geom.attributes.color.array, list=[], cr=new T.Color(),u=(axis+1)%3,v=(axis+2)%3;
   for(let i=0,idx=geom.index.array;i<idx.length;i+=3){
    const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3;
    if(tints&&!tints.includes(cr.fromArray(col,a).getHex()))continue;
    const du=p[b+u]-p[a+u],dv=p[b+v]-p[a+v],eu=p[c+u]-p[a+u],ev=p[c+v]-p[a+v],det=du*ev-dv*eu;
    if(Math.abs(det)>1e-9)list.push([p[a+u],p[a+v],ev/det,-eu/det,-dv/det,du/det,p[a+axis],p[b+axis]-p[a+axis],p[c+axis]-p[a+axis]]);
   }
   return (pos,extra=.0015)=>{
    const sign=Math.sign(pos[axis])||1;
    let h=-Infinity;
    for(const q of list){
      let x=pos[u]-q[0],y=pos[v]-q[1],a=q[2]*x+q[3]*y,b=q[4]*x+q[5]*y;
      if(a>=-1e-6&&b>=-1e-6&&a+b<1.000001)h=Math.max(h,sign*(q[6]+a*q[7]+b*q[8]))
    }
    if(h>0)pos[axis]=(h+extra)*sign;
    return pos;
   }
 }
 const o=shell;
 if(id===153||id===157){
  const boot=id===157;
  for(const foot of groups(o)){
   const cross=(angle,y,x,z,off=0)=>[x*power(S(angle),.76),y,off+z*power(C(angle),.76)];
   const edge=(y,x,z,off,col,width,k)=>curve(foot,k,col,loop(20,a=>cross(a,y,x,z,off)),width,true,40);
   edge(boot?-.008:-.027,boot?.262:.269,.609,0,boot?0x744634:0xe2c999,.008,'rubber');
   edge(boot?.039:.028,.248,.578,0,boot?0x824329:0xb73439,.007,boot?'leather':'fabric');
   stitches(foot,boot?0xebbf79:0xffc49c,56,t=>cross(t*tau,boot?.058:.045,.245,.575),.0045);
   for(let h=-5;h<=5;h++){
    let width=.48*Math.sqrt(1-h*h/32);
    block(foot,'rubber',boot?0x392a29:0xe3cc9f,[0,boot?(h>=-1?-.131:-.255):-.151,h*.096],[boot&&h<-1?.36:width,.014,.035])
   }
   const side=surface(foot,0,boot?[0xae522d]:[brick]);
   if(!boot){
    // En esta copia del modelo, se sustituyen los cordones para encajar en los ojetillos.
    const g=foot.children.find(m=>m.isMesh).geometry,col=new T.Color(),idx=g.index.array,keep=[];
    for(let f=0;f<idx.length;f+=3){
     const a=idx[f],color=col.fromBufferAttribute(g.attributes.color,a).getHex();
     if(color===0xfffcf1||color===ink&&g.attributes.position.getY(a)>.04&&g.attributes.position.getZ(a)>0)continue;
     keep.push(a,idx[f+1],idx[f+2])
    }
    g.setIndex(keep);
    const top=surface(foot,1,[brick]);
    for(let i=0;i<4;i++){
     const y=.208+i*.054-.076,z=.289-i*.081;
     const eye=side([.171,y,z],.012);
     for(let s of sides){
      let p=[s*eye[0],y,z];
      ring(foot,'metal',0xe5e0d2,p,.030,.007,[s*.8,.45,.35],14);
      spot(foot,'rubber',ink,p,.022,.024,.022);
     }
     const lace=[[-eye[0],y+.01,z],...[-1,-.66,0,.66,1].map(a=>top([a*.149,y+.075,z],.011)),[eye[0],y+.01,z]];
     curve(foot,'fabric',0xfffcf1,lace,.019,false,16);
    }
   }
   for(let s of sides){
    if(!boot){
     const patch=groups(foot).find(v=>v.position.x*s>0);
     spot(patch,'fabric',0xbc3636,[0,0,-.018],.11,.11,.032);
     ring(patch,'fabric',0xcd8f67,[0,0,.012],.095,.004);
     const seam=[[.03,.286],[.146,.189],[.213,.081],[.291,-.041],[.4,-.109]];
     const ca=new T.CatmullRomCurve3(seam.map(([y,z])=>V(s,y,z)));
     const panel=t=>side(ca.getPointAt(t).toArray());
     curve(foot,'fabric',0xb73439,Array.from({length:17},(_,i)=>panel(i/16)),.006);
     stitches(foot,0xffdbad,16,t=>{let p=panel(t);p[2]-=.025;return side(p)},.005);
     for(let h=0;h<2;h++){
      let x=.243-.001*h, z=.027-.069*h;
      ring(foot,'metal',ivory,[x*s,.092,z],.019,.005,[s,0,0],12);
      spot(foot,'rubber',ink,[(x+.001)*s,.092,z],.004,.016,.016)
     }
    }else{
     let patch=groups(foot).find(v=>v.position.x*s>0);
     stitchline(patch,0xefbc7d,12,[-.109,.201,.025],[-.108,-.155,.025],.005);
     stitchline(patch,0xefbc7d,12,[.108,.201,.025],[.108,-.155,.025],.005);
     for(let j of [-1,1])spot(patch,'metal',0xe4af68,[.112*j,.165,.031],.014,.014,.009);
    }
   }
   if(!boot){
    edge(.424,.21,.269,-.267,0x9e333d,.009,'fabric');
    edge(.433,.175,.218,-.272,0xf99e7b,.008,'fabric');
    curve(foot,'fabric',ivory,[[0,.313,-.562],[0,.455,-.563],[0,.474,-.532],[0,.43,-.488]],.017);
    block(foot,'fabric',ivory,[0,.411,.001],[.107,.034,.012],[-.642,0,0]);
    block(foot,'fabric',blue,[0,.415,.007],[.076,.011,.011],[-.642,0,0]);
   }else{
    edge(.643,.197,.219,-.277,0x73361e,.014,'leather');
    edge(.652,.167,.191,-.277,0xe1a464,.007,'leather');
    stitchline(foot,gold,5,[-.034,.591,-.525],[-.034,.725,-.525]);
    stitchline(foot,gold,5,[.034,.591,-.525],[.034,.725,-.525]);
    const upper=surface(foot,2,[0xae522d]);
    for(let s of sides)stitches(foot,0xe8ae69,9,t=>upper([s*t*.202,.171-t*t*.09,.374]),.0055);
   }
  }
 }
 if(id===169){
  const cocoa=0x8f492a, thread=0xc97846, honey=0xffdc9b;
  const around=(x,y,z,r,h,w,num,col,depth)=>stitches(o,col,num,t=>[x+r*C(t*tau)*w,y+h*S(t*tau)*w,z+depth*Math.sqrt(1-w*w)],.0048,.59);
  around(0,-.213,.245,.253,.296,.92,38,thread,.127);
  for(let s of sides){
   around(.29*s,-.482,.427,.13,.124,.88,19,thread,.051);
   around(.365*s,.646,.091,.119,.115,.88,17,thread,.06);
   for(let j=-1;j<2;j++)spot(o,'knit',0xedb775,[.29*s+.043*j,-.435-.013*j*j,.473-.002*j*j],.015,.021,.007);
   curve(o,'knit',cocoa,[[.153*s,.475,.342],[.187*s,.482,.331],[.218*s,.468,.327]],.007,false,9);
   curve(o,'fabric',0xc73938,[[.039*s,.005,.403],[.091*s,.008,.412],[.125*s,.013,.407]],.006,false,8);
   curve(o,'fabric',0xff8874,[[.055*s,.038,.383],[.16*s,.085,.374],[.217*s,.024,.364]],.004,false,8);
  }
  const face=t=>[0,.344+.406*S(t),.382*C(t)];
  curve(o,'knit',0xa95e34,Array.from({length:33},(_,i)=>face(.18+i*.102)),.0055,false,55);
  for(let i=0;i<28;i++){
   let a=.23+.114*i,[x,y,z]=face(a);rod(o,'fabric',honey,[-.012,y-.004*C(a),z+.004*S(a)],[.012,y+.004*C(a),z-.004*S(a)],.0044)
  }
  curve(o,'fabric',cocoa,[[0,-.475,.285],[0,-.358,.353],[0,-.198,.374],[0,-.11,.363]],.004);
  curve(o,'fabric',0xf8b284,[[-.042,.328,.5],[-.015,.342,.503],[.013,.339,.501]],.0048,false,8)
 }
 if(id===45){
  const lens=groups(o)[0];
  for(let e of [-1,1]){
   ring(lens,'metal',e===1?0x8c9da9:0x454e58,[0,0,.301+e*.067],.526,.012,[0,0,1],40);
   for(let y of [-.418,.442])screw(o,[.902*e,y,.313],.023);
   ring(o,'metal',silver,[1.016*e,.242,0],.073,.015,[0,0,1],16);
   block(o,'metal',0x556378,[.982*e,.242,0],[.074,.097,.093]);
   for(let i=0;i<18;i++){
    let a=tau*i/18;
    block(o,'metal',0x75849a,[.693*e+.139*C(a),.59,.139*S(a)],[.012,.086,.013],[0,-a,0])
   }
   ring(o,'metal',0x2c3647,[.693*e,.649,0],.118,.009,[0,1,0]);
  }
  each(54,(a,i)=>block(lens,'rubber',0x3c4357,[C(a)*.535,S(a)*.535,.301],[.019,.019,.103],[0,0,a]));
  each(36,(a,i)=>block(lens,'metal',i===9?0xee3849:i%3?0x7f899b:0xe6e3db,[C(a)*.432,S(a)*.432,.471],[i%3?.018:.038,i===9?.034:.011,.008],[0,0,a]));
  ring(lens,'metal',0x46566a,[0,0,.491],.324,.008,[0,0,1],40);
  ring(lens,'glass',0x467ca3,[0,0,.492],.275,.005,[0,0,1],40);
  ring(o,'metal',0xe09e28,[.796,.21,.351],.071,.008);
  for(let j=0;j<5;j++)block(o,'rubber',0x292f41,[-.83+j*.051,-.093,.427],[.017,.433,.014]);
  for(let j=-4;j<5;j++)block(o,'glass',0x425875,[.026+j*.035,.685,.349],[.009,.082,.006]);
  for(let j=-2;j<=2;j++)block(o,'metal',0x252b3c,[.693+j*.033,.649,0],[.016,.006,.042]);
  for(let j=0;j<3;j++)block(o,'metal',0xe4edf5,[.853-j*.065,-.24,.337],[.033,.106,.014],[0,0,-.24]);
  for(let y of [.29,-.396]){
   for(let sign of sides) {
    block(o,'rubber',0x313244,[0,y,sign*.33],[1.89,.039,.013]);
    block(o,'rubber',0x313244,[1.016*sign,y,0],[.016,.033,.466]);
    for(let z of sides)curve(o,'rubber',0x313244,[[.91*sign,y,z*.328],[.97*sign,y,z*.297],[1.015*sign,y,z*.222]],.016,false,6)
   }
  }
 }
 if(id===163||id===165){
  const hoodie=id===163, trim=hoodie?0x166374:0x6f183f, edging=hoodie?0x75cfc6:0xf3bc9f,shade=hoodie?0x187571:0x89244b;
  const panel=surface(o,2,hoodie?[0x0d9f96]:[0x972441,ivory]);
  for(let s of sides){
   let cuff=groups(o).find(q=>q.position.x*s>.58);
   for(let j=-4;j<=4;j++)for(let z of sides){
    rod(cuff,'knit',trim,[j*.023,-.053,z*.143],[j*.023,.05,z*.143],.006);
   }
   for(let z of sides){
    stitchline(cuff,edging,9,[-.09,.054,z*.141],[.09,.054,z*.141],.003);
    const fold=[[.268,.49,.119],[.336,.397,.145],[.399,.282,.17],[.417,.138,.135],[.432,.055,.099]].map(([x,y,v])=>V(s*x,y,z*v));
    const seam=new T.CatmullRomCurve3(fold);
    curve(o,'fabric',shade,Array.from({length:20},(_,j)=>panel(seam.getPoint(j/19).toArray())),.007);
    stitches(o,edging,13,t=>panel(seam.getPoint(t).toArray(),.006),.004);
   }
   if(hoodie){
    ring(o,'metal',0xb8d1cd,[.113*s,.416,.192],.027,.006,[s*.04,-.05,1],15);
    stitchline(o,mint,7,[s*.218,-.224,.227],[s*.288,-.391,.227]);
    if(s>0)block(o,'fabric',0x267986,[0,-.609,.206],[.82,.011,.009]);
    stitches(o,0x6bb5ac,17,t=>panel([s*(.525+.123*Math.sqrt(t)),.24-.572*t,.14]),.004);
   }else{
    stitchline(o,0xeeac95,10,[s*.263,-.205,.214],[s*.39,-.476,.214]);
    stitchline(o,edging,29,[s*.028,.456,.206],[s*.028,-.576,.206],.0032);
    stitchline(o,0xc49678,7,[.241+s*.119,.319,.205],[.241+s*.103,.164,.205],.0035);
    stitchline(o,0xc49678,5,[.241+s*.103,.164,.205],[.241,.077,.205],.0035);
   }
  }
  for(let i=-16;i<=16;i++)for(let z of sides)rod(o,'knit',trim,[i*.025,-.65,z*.205],[i*.025,-.583,z*.205],.0055);
  if(hoodie){
   stitchline(o,mint,14,[-.208,-.224,.224],[.208,-.224,.224]);
   stitchline(o,0x91d5c6,19,[-.294,-.476,.224],[.294,-.476,.224]);
   stitchline(o,0x287a7f,30,[-.397,-.557,.205],[.397,-.557,.205]);
   block(o,'fabric',0xffbb3a,[.274,-.411,.23],[.091,.062,.012]);
   block(o,'fabric',ivory,[.274,-.411,.238],[.053,.012,.007]);
   const points=loop(12,(a,j)=>[S(a)*(j%2?.072:.114),.01+C(a)*(j%2?.072:.114),.226]);
   for(let j=0;j<12;j++)stitchline(o,ivory,3,points[j],points[(j+1)%12],.0035);
   stitches(o,0x6bbcc8,21,t=>[0,.507+.34*S(t*2.73+1.56),-.063+.224*C(t*2.73+1.56)],.005);
  }else{
   for(let j=0;j<6;j++){
    ring(o,'metal',0xd6b58c,[0,.394-.191*j,.229],.025,.004,[0,0,1],14);
    for(let s of sides)spot(o,'fabric',0x915847,[s*.008,.394-.191*j,.23],.004,.005,.003,6)
   }
   stitchline(o,0xc49678,10,[.122,.316,.205],[.358,.316,.205],.0035)
  }
 }
 if(id===178){
  for(let s of sides){
   const x=s*.159;
   block(o,'rubber',0x324057,[x,-.648,.066],[.23,.03,.334]);
   for(let j of [-1,0,1])block(o,'rubber',0x525267,[x,-.666,.065+.098*j],[.185,.012,.032]);
   ring(o,'metal',0xf2a349,[.148*s,.371,.247],.066,.007);
   ring(o,'metal',0xb4d4db,[.408*s,.325,.098],.033,.006);
   spot(o,'metal',0xfec580,[.408*s,.325,.103],.021,.021,.008);
   for(let j of sides){
    screw(o,[s*.351,.332+.198*j,.205],.015);
    screw(o,[s*.23,-.14+.15*j,.192],.017)
   }
   for(let j=0;j<4;j++)block(o,'rubber',0x215878,[s*.203,.3+.039*j,-.212],[.088,.014,.012]);
   block(o,'metal',0xffc583,[s*.223,.489,.209],[.084,.009,.009]);
   block(o,'plastic',0xfc9e70,[s*.159,-.59,.262],[.126,.014,.008]);
   for(let j of [0,1])ring(o,'metal',0x6d869e,[s*.373,-.056-.112*j,0],.082,.006,[0,1,0],16)
  }
  for(let j of [-1,0,1])ring(o,'metal',0x916744,[j*.107,-.074,.244],.041,.0045,[0,0,1],15);
  for(let j=0;j<3;j++)ring(o,'metal',0x52889c,[0,.592+.015*j,0],.051-.006*j,.01,[0,1,0],16);
  ring(o,'metal',silver,[0,-.201,-.197],.066,.013);
  block(o,'metal',silver,[0,-.304,-.19],[.226,.02,.021])
 }
 if(id===24){
  const face=groups(o)[0],disk=groups(face)[0];
  for(let j=0;j<14;j++)ring(disk,'plastic',j%3?0x25283f:0x3a4056,[0,0,.0225],.401+j*.043,.0028,[0,0,1],54);
  ring(disk,'paper',0xff9676,[0,0,.028],.316,.007,[0,0,1],32);
  for(let s of sides){
   for(let j=0;j<4;j++)block(disk,'paper',ivory,[s*.19,.068-j*.036,.028],[.103-.014*j,.011,.006]);
   for(let t of sides)screw(face,[s*.949,t*.758,.001],.021);
  }
  each(60,(a,i)=>block(face,'metal',0x677480,[-.165+.758*C(a),.758*S(a),.03],[.018,.011,.028],[0,0,a]));
  for(let j=-5;j<=5;j++){
   let a=j*.36;
   block(face,'metal',ivory,[.758+.166*S(a),-.59+.166*C(a),-.004],[.01,j%5?.028:.054,.018],[0,0,-a])
  }
  ring(face,'metal',silver,[.688,.502,.12],.125,.01);
  ring(face,'metal',silver,[-.876,-.649,.034],.085,.008);
  for(let i=0;i<3;i++)block(o,'metal',0xd1aa7c,[.69+i*.07,-.074,.841],[.026,.112,.018],[0,0,-.31]);
  block(o,'wood',0xe49a58,[0,-.012,.843],[1.87,.019,.013]);
  block(o,'wood',0xba6e43,[0,-.043,.843],[1.87,.011,.013])
 }
 if(id===92){
  const celadon=0xabe8c7, cream=0xffedc3;
  const inlay=(y,r,w,c)=>ring(o,'ceramic',c,[0,y,0],r,w,[0,1,0],32);
  inlay(.161,.744,.009,cream);inlay(.198,.761,.006,celadon);
  inlay(1.17,.555,.01,cream);inlay(1.217,.523,.005,mint);
  inlay(1.327,.173,.021,0xc59754);
  each(24,(a,j)=>{
   spot(o,'ceramic',j%2?cream:celadon,[.606*S(a),1.019,.606*C(a)],.018,.018,.018,7);
   spot(o,'ceramic',celadon,[.776*S(a),.272,.776*C(a)],.014,.014,.014,7);
  });
  for(let s of sides){
   curve(o,'ceramic',0xb4dfaa,[[.125*s,.501,.831],[.291*s,.481,.784],[.408*s,.563,.736],[.473*s,.682,.7]],.01);
   spot(o,'ceramic',cream,[.541*s,.677,.637],.029,.029,.024);
   spot(o,'ceramic',cream,[.517*s,.609,.667],.018,.018,.018);
   curve(o,'ceramic',celadon,[[.161*s,.519,-.829],[.338*s,.499,-.763],[.42*s,.592,-.736]],.011);
  }
  each(7,a=>add(o,'ceramic',cream,new T.SphereGeometry(1,10,6).scale(.056,.096,.027),[.122*S(a),.613+.122*C(a),-.841],[0,0,-a]));
  spot(o,'ceramic',lemon,[0,.613,-.861],.072,.072,.035);
  ring(o,'ceramic',0xffdd81,[1.295,1.139,0],.145,.008,[1,1,0],20)
 }
 if(id===164){
  const fabric=groups(o)[0],pocket=groups(fabric)[0],cream=0xffd28a;
  for(let s of sides){
   stitchline(pocket,cream,14,[s*.276,.287,.031],[s*.243,-.138,.031]);
   stitchline(pocket,cream,8,[s*.243,-.138,.031],[0,-.238,.031]);
   stitchline(fabric,gold,26,[s*.452,.437,.23],[s*.452,-.42,.23]);
   ring(pocket,'metal',0xa96031,[.265*s,.239,.052],.022,.006,[0,0,1],14);
   spot(pocket,'metal',cream,[.265*s,.239,.056],.011,.011,.005);
   stitchline(fabric,cream,9,[.1,.544+.055*s,.284],[.335,.544+.055*s,.284],.003)
  }
  stitchline(pocket,cream,19,[-.293,.254,.031],[.293,.254,.031]);
  stitchline(fabric,gold,34,[-.49,-.545,.193],[.49,-.545,.193]);
  for(let j of [-1,0,1])for(let s of sides)stitchline(fabric,gold,6,[j*.422+.019*s,.456,.288],[j*.422+.019*s,.625,.288],.003);
  for(let s of sides)stitchline(fabric,gold,26,[s*.457,.46,-.23],[s*.457,-.387,-.23],.0045)
 }
 if(id===150){
  for(let wing of groups(o)){
   for(let s of sides){
    const axis=[0,0,1];
    ring(wing,'metal',0x526278,[0,.525,s*.111],.158,.008,axis);
    ring(wing,'metal',0x91a4bb,[0,.525,s*.114],.222,.006,axis);
    ring(wing,'plastic',0xad86df,[0,.525,s*.088],.26,.007,axis,28);
    ring(wing,'metal',0xf9e7cd,[0,.525,s*.126],.094,.005,axis,16);
    each(10,a=>spot(wing,'metal',silver,[.14*C(a),.525+.14*S(a),.107*s],.017,.017,.011,7));
    
   }
  }
  for(let s of sides){
   ring(o,'metal',0xa57834,[0,0,.155*s],.179,.008);
   
  }
 }
 if(id===151){
  for(let s of sides){
   for(let j of [-1,0,1])rod(o,'rubber',0xf35d89,[.337*s+.034*j-.008,-.151,.369-.004*j*j],[.337*s+.034*j+.008,-.125,.369-.004*j*j],.0045);
   curve(o,'rubber',0xffd4a0,[[.143*s,.025,.376],[.174*s,.034,.377],[.201*s,.028,.368]],.006,false,8);
   const arc=t=>[s*(.515+.299*C(t)), -.096+.297*S(t), .026];
   curve(o,'rubber',0xffdcf1,Array.from({length:24},(_,i)=>arc(-1.6+i*.118)),.009,false,30);

  }
  for(let [r,c] of [[.572,0xff9dbc],[.473,0xffd95c],[.374,0xb6f7e0],[.275,0x91d5fd]]){
   const stripe=t=>[C(t)*r,.162+1.03*r*S(t),.002];
   curve(o,'rubber',c,Array.from({length:24},(_,i)=>stripe(.18+i*(pi-.36)/23)),.007,false,32);
  }
  const pts=loop(10,(a,j)=>[-.582+S(a)*(j%2?.045:.097),.122+C(a)*(j%2?.045:.097),.327]);
  for(let j=0;j<10;j++)rod(o,'rubber',ivory,pts[j],pts[(j+1)%10],.0045);
 }
 if(id===152){
  const body=groups(o)[0];
  const pale=[0xffbed5,0xffdf7f,0xc4ffeb,0x99dafe,0xe0caf9,0xfffcf1];
  const square=(t,r,z)=>[power(S(t),.34)*r,power(C(t),.34)*r,z];
  groups(body).forEach((key,j)=>{
   curve(key,'plastic',pale[j],loop(32,t=>square(t,.131,.134)),.005,true,40);
   curve(key,'rubber',0x535671,loop(32,t=>square(t,.183,.001)),.007,true,40);
   for(let v of [-1,0,1])block(key,'plastic',pale[j],[v*.027,-.165,.07],[.01,.007,.052],[-.165,0,0]);
  });
  for(let s of sides){
   for(let t of sides){
    screw(body,[.591*s,.351*t,-.149],.024,-1);
    block(body,'rubber',0x3b265c,[s*.47,t*.347,-.15],[.128,.056,.015]);
   }
   block(body,'plastic',0xb08ce9,[s*.69,0,.083],[.012,.572,.012]);
  }
  curve(body,'metal',0x758c9f,Array.from({length:18},(_,j)=>[.923+.184*C(j*.105),.308+.184*S(j*.105),.05]),.009,false,20);
  ring(body,'metal',silver,[.678,.236,.005],.054,.016,[1,0,0],14)
 }
 for(const [k,b] of buffers){
  const geo=new T.BufferGeometry();
  for(const [a,d] of [['position',b.p],['color',b.c],['normal',b.n]])geo.setAttribute(a,new T.Float32BufferAttribute(d,3));
  geo.setIndex(b.i);
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:k==='metal'?.34:.73,metalness:k==='metal'?.38:0}));
  m.userData.kind=k;m.name='Detalle de '+root.name+' · '+k;shell.add(m)
 }
 return kind;
}
trimArticle.ids=extras;
