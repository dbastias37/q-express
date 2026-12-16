// Mano articulada de la prueba Q-Express, adaptada al espacio local del juguete.
// Las medidas del molde están en centímetros. El juego y el renderer usan metros.
import * as T from 'three';
import {mesh,material,pack,clamp,smooth,min,max,cos,sin,sqrt,exp,PI,TAU as tau} from './forma.js';

const V=(...a)=>new T.Vector3(...a), unit=v=>V(...v).multiplyScalar(.01);
const group=(parent,name,x=0,y=0,z=0)=>{const g=new T.Group();g.name=name;g.position.set(x*.01,y*.01,z*.01);parent.add(g);return g};

function object(parent,geo,color,kind,name){
 const m=geo.attributes.color?new T.Mesh(geo,material):mesh(parent,geo,color);
 if(!m.parent)parent.add(m);
 m.userData.kind=kind;m.name=name;return m
}
function insignia(parent,x,y,z,w,fg){
  const q=group(parent,'Sello',x,y,z);q.scale.setScalar(w/96);
  const s=new T.Shape();s.moveTo(-43,-12);s.lineTo(-43,23);s.quadraticCurveTo(-43,42,-24,42);s.lineTo(14,42);s.quadraticCurveTo(33,42,33,23);s.lineTo(33,-12);s.quadraticCurveTo(33,-32,14,-32);s.lineTo(-24,-32);s.quadraticCurveTo(-43,-32,-43,-12);
  const hole=new T.Path();hole.moveTo(-26,-9);hole.quadraticCurveTo(-26,-16,-19,-16);hole.lineTo(8,-16);hole.quadraticCurveTo(16,-16,16,-9);hole.lineTo(16,18);hole.quadraticCurveTo(16,25,9,25);hole.lineTo(2,25);hole.lineTo(2,8);hole.lineTo(-5,12);hole.lineTo(-12,8);hole.lineTo(-12,25);hole.lineTo(-19,25);hole.quadraticCurveTo(-26,25,-26,18);hole.closePath();s.holes.push(hole);
  mesh(q,new T.ShapeGeometry(s,5),fg);
  const tail=new T.Shape();tail.moveTo(-8,-1);tail.lineTo(15,-1);tail.lineTo(44,-36);tail.lineTo(21,-36);tail.closePath();
  mesh(q,new T.ShapeGeometry(tail),'#ffba39',0,0,.35)
}
function hoop(parent,v,r,w,col,kind='metal'){
 const obj=object(parent,new T.TorusGeometry(r*.01,w*.01,7,42),col,kind,'Anillo');
 obj.position.copy(unit(v));return obj
}
function cylinder(parent,from,to,r,r2,col,kind,quality=32){
 let aa=unit(from),bb=unit(to),delta=bb.clone().sub(aa);
 let o=object(parent,new T.CylinderGeometry(.01*r2,.01*r,delta.length(),quality),col,kind,'Puño');
 o.position.lerpVectors(aa,bb,.5);o.quaternion.setFromUnitVectors(V(0,1,0),delta.normalize());return o
}
function cylinderY(parent,y,Y,r,R,c,k){return cylinder(parent,[0,y,0],[0,Y,0],r,R,c,k)}
// Superficie continua entre articulaciones. Se transporta el marco de cada
// sección para conservar planas las yemas y evitar torsiones en los nudillos.
function sweep(parent,name,n,m,kind,paint,top=[0,1,0]){
 const len=(n+1)*m,geometry=new T.BufferGeometry(),index=[],colors=[],radii=[],ellipse=[];
 const xyz=new T.BufferAttribute(new Float32Array(3*len),3).setUsage(T.DynamicDrawUsage);
 const pos=Array.from({length:n+1},()=>V()),dir=V(),axis=V(),bi=V(),C=new T.Color();
 for(let j=0;j<=n;j++)for(let i=0;i<m;i++){
  let a=j*m+i,b=j*m+(i+1)%m;
  if(j<n)index.push(a,b,a+m,b,b+m,a+m);
  const ang=tau*i/m;
  const [col,rr,ry=rr,shade=1]=paint(j/n,ang,j,i);
  C.set(col).multiplyScalar(shade);colors.push(C.r,C.g,C.b);
  radii.push(cos(ang)*rr);ellipse.push(sin(ang)*ry)
 }
 geometry.setIndex(index);geometry.setAttribute('position',xyz);
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const obj=object(parent,geometry,0xffffff,kind,name);
 obj.frustumCulled=false;
 const path=new T.CatmullRomCurve3([],false,'catmullrom',.44);
 function setPath(pts,normal=top){
  if(path.points.length!==pts.length)path.points=pts.map(unit);
  else pts.forEach((v,i)=>path.points[i].set(...v).multiplyScalar(.01));
  axis.set(...normal);
  for(let j=0;j<=n;j++)path.getPoint(j/n,pos[j]);
  for(let j=0;j<=n;j++){
   dir.subVectors(pos[min(n,j+1)],pos[max(j-1,0)]).normalize();
   axis.addScaledVector(dir,-axis.dot(dir));
   if(axis.lengthSq()<.000001){axis.set(1,.2,0);axis.addScaledVector(dir,-axis.dot(dir))}
   axis.normalize();bi.crossVectors(dir,axis);
   let p=pos[j];
   for(let i=0;i<m;i++){
    const k=m*j+i,rx=.01*radii[k],ry=.01*ellipse[k];
    xyz.setXYZ(k,p.x+axis.x*rx+bi.x*ry,p.y+axis.y*rx+bi.y*ry,p.z+axis.z*rx+bi.z*ry)
   }
  }
  xyz.needsUpdate=true;geometry.computeVertexNormals();
 }
 return setPath
}
const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const curve=(values,t)=>{t=clamp(t)*(values.length-1);const i=Math.floor(t);return (values[i]+((values[i+1]??values[i])-values[i])*(t-i))};
const glove='#254966',pad='#172f46',seam='#46758c',piping='#102e42';
export function finger(parent,i,axis=[0,1,0]){
 const thumb=i===4,w=[.95,.99,.93,.835,1.16][i];
 const f=sweep(parent,['Índice','Medio','Anular','Meñique','Pulgar'][i],32,24,'fabric',(t,a,j,k)=>{
  const r=w*curve(thumb?[1.37,1.36,1.31,1.25,1.18,1.15,1.11,1.09,1.04,1.03,1.01,.97,.963]:[1.07,1.04,1.01,1,.997,.99,.98,.987,1,.965,.953,.942,.94],t/.75)*sqrt(max(.00001,1-clamp((j-24)/8)**2));
  const ridge=(k===0||k===12)&&j>=2&&j<=29,crease=(j===8||j===16)&&i!==4;
  const grip=(k>0&&k<12&&j>=18)||(k>2&&k<10&&j>=11&&j<15);
  const stitch=ridge&&j%3===1,contrast=grip&&j%3===0&&k%2===1;
  const c=ridge?stitch?seam:piping:grip?contrast?'#254457':pad:crease?'#1e3c54':glove;
  const h=r*(1+(ridge?.022:grip?.012:0)-(crease?.045:0));
  return [c,h,h*(1-.068*smooth((t-.7)/.25)),1]
 },axis);
 const last=new Float32Array(12).fill(NaN);
 return (points,A)=>{
  let changed=false;
  for(let i=0,k=0;i<4;i++)for(let j=0;j<3;j++,k++){
   const v=Math.fround(points[i][j]);
   if(v!==last[k]){changed=true;last[k]=v}
  }
  if(!changed)return;
  const [a,b,c,d]=points,ext=blend(c,d,1+(w*.94)/(Math.hypot(...d.map((v,i)=>v-c[i]))||1));
  f([a,b,c,d,ext],A||axis)
 }
}
export function sleeve(parent,wrist,along,length=31,mirror=false){
 const g=group(parent,'Manga Q-Express',...wrist);
 const Y=V(...along).normalize(),Z=V(0,0,1);Z.addScaledVector(Y,-Z.dot(Y)).normalize();
 const X=V().crossVectors(Y,Z);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z));
 const s=sweep(g,'Tela de uniforme',42,32,'fabric',(t,a,j,k)=>{
  const r=(1-.9999*smooth((t-.93)/.07))*curve([4.02,4.33,4.48,4.62,4.39,4.66,4.78,4.71,4.96,5.13,5.18,5.39],t)+.088*sin(12*a+.3*tau*t)+.075*cos(21*t+3*a);
  const seam=k===25||k===23;
  return [seam?j%3===1?'#34788a':'#0b3041':'#0c4353',r,r*.985,1-.03*cos(2*a+5*t)]
 },[1,0,0]);
 s([[0,-length,0],[0,-length*.7,0],[0,-length*.44,0],[0,-length*.2,0],[0,-2.84,0]].reverse());
 cylinderY(g,-length,-length*.934,3.8,5.3,'#0c4353','fabric');
 cylinderY(g,-3.62,-3.25,4.17,4.31,'#112e43','knit');
 cylinderY(g,-3.25,-.20,4.29,3.74,'#19344d','knit');
 cylinderY(g,-2.97,-2.46,4.32,4.23,'#f9a927','fabric');
 cylinderY(g,-2.33,-2.22,4.16,4.14,'#f4e8bc','fabric');
 cylinderY(g,-.38,-.05,3.86,3.64,'#2b5371','knit');
 for(let y of [-3.15,-.48]){
  const ring=hoop(g,[0,y,0],y<-2?4.29:3.80,.052,'#427083','knit');ring.rotation.x=PI/2
 }
 let logo=group(g,'Insignia',0,-1.36,3.968);
 insignia(logo,0,0,0,.0175,'#ffe5aa');pack(logo);
 logo.traverse(m=>{if(m.isMesh)m.userData.kind='fabric'});logo.rotation.x=-.177;
 if(mirror)logo.scale.x=-1;
 return g
}
export function palm(parent,points,A,rx=1,ry=1){
 const mesh=sweep(parent,'Palma reforzada',32,32,'fabric',(t,a,j,k)=>{
  const r=curve([.1,2.69,3.05,3.42,3.72,3.95,4.08,3.43,.01],t)*rx;
  const d=curve([.1,2.53,2.62,2.42,2.22,2.08,1.85,1.47,.01],t)*ry;
  const edge=(k===1||k===15||k===17||k===31);
  const patch=k>4&&k<12&&j>6&&j<22;
  return [edge?j%3===1?seam:piping:patch?pad:glove,r,d];
 },A);mesh(points)
}
const shoulder=[-.55,1,-.46];
function enhancedGrip(root,p,open){
 const g=group(root,'Guante derecho');
 const fingers=[0,1,2,3,4].map(i=>finger(g,i));
 const [index,middle,ring,little,thumb]=fingers;
 if(!open){
  // Para el blíster fino la pinza cierra sobre el cartón. En la caja de
  // espuma los dedos llegan al dorso y el pulgar alcanza el borde frontal.
  const thick=p.family===1,x=p.wide*50,back=-p.deep*50,front=thick?-back:back+.18;
  const mid=(back+front)*.5;
  palm(g,[[x+5.68,-6.31,mid-.3],[x+4.84,-5.68,mid-.56],[x+3.93,-4.43,mid-.85],
   [x+3.47,-3.92,mid-1.41],[x+3.08,-3.51,mid-1.98],[x+2.29,-3.23,mid-2.31],
   [x+1.99,-3.2,mid-2.42]],[.09,1,.06]);
  sleeve(g,[x+5.03,-5.89,mid-.39],shoulder);
  for(let j=0;j<4;j++){
   const y=-.76-1.86*j;
   fingers[j]([[x+2.45,y,mid-2.17],[x+1.52,y,back-1.02],
    [x-.61,y,back-1.07],[x-2.51+.18*j,y,back-.98]]);
  }
  thumb([[x+3.31,-4.29,mid-1.28],[x+2.42,-3.17,mid+1.48],
   [x+1.47,-2.01,front+.72],[x-.96,-1.66,front+1.1]],[.23,1,.05]);
  return null
 }
 if(p.family===0){
  palm(g,[[6.55,-7.77,-1.98],[5.85,-7.14,-2.6],[4.54,-5.85,-3.27],[3.15,-4.46,-3.55],[1.92,-3.61,-3.78],[.64,-3.01,-3.89],[-.35,-2.74,-3.87]],[.42,.91,.07]);
  sleeve(g,[5.96,-7.29,-2.45],shoulder);
  return s=>{
   const f=s.grip,u=s.twitch,w=s.hit;
   index([[2.95,-1.23,-3.72],[1,.22,-3.43],[-.75,.22,-2.54],[-.08,.07,-1.675]]);
   const angle=4.046-.99*w,R=5.48-.42*s.contact+.24*s.release;
   middle([[1.11,-2.9,-3.88],[-1.78,-2.81+1.32*w,-3.22],[-3.46-.75*w,-3.31+2.28*w,-1.91],[R*cos(angle),R*sin(angle),-.74+.77*s.contact-.14*f-.43*s.release]]);
   for(let i=2;i<4;i++){
    const q=i-2,y=-5.38-1.68*q,dx=f*.29-u*.11*(q+1)+w*.14;
    fingers[i]([[.82+.44*q,y+.98,-3.55],[-1.79+.53*q-dx*.32,y+.38,-3.42+.16*q],[-2.69+.69*q,y,-1.29],[-1.35+.8*q+dx,y-.02,.08+dx*.57]]);
   }
   thumb([[4.51,-4.17,-2.69],[4.6+.15*u,-3.49,.39],[2.36+.15*u,-1.66-.22*f,1.79],[.33,-.19,1.92-.10*f]],[.62,.75,.02])
  }
 }
 if(p.family===2){
  palm(g,[[5.77,-4.07,-2.33],[4.94,-3.34,-2.69],[3.47,-1.93,-3.25],[1.59,-.67,-3.59],[.23,-.34,-3.75],[-1.34,-.02,-3.7],[-2.23,.02,-3.46]],[.07,1,.05],1.11,.95);
  sleeve(g,[5.13,-3.69,-2.63],[-.72,1,-.51]);
  return s=>{
   for(let j=0;j<4;j++){
    const y=3.225-j*2.15,f=s.spring[j],h=s.raise[j],d=s.grip;
    const front=.55*(1-f)+1.9+.09*h-.075*d;
    const x=-2.4-.48*h+.04*j+.07*d;
    fingers[j]([[-.81,y*.878-.02,-3.57],[-2.55-.09*h,y+.13*(1-j*.64),-1.69],[x-.17,y,.78+.25*h],[-1.71+1.16*f-.16*h+.14*d,y,front]]);
   }
   thumb([[3.17,-2.23,-3.22],[3.69,-1.63,-.41],[2.88,-.03,.44],[2.22,.9+.22*s.twitch,.51+.14*s.grip]],[.4,.63,1])
  }
 }
 palm(g,[[6.13,-4.21,-3.8],[5.89,-3.85,-4.09],[4.1,-2.2,-4.83],[1.94,-.78,-5.67],[.24,-.18,-5.79],[-1.66,-.07,-5.02],[-2.48,0,-4.44]],[.1,1,.04],1.05,.94);
 sleeve(g,[5.91,-3.83,-4.11],shoulder);
 const pig=p.variant===0,square=p.variant===1,r=square?3.7:pig?3.72:3.75;
 return s=>{
  const u=s.pinch,d=s.grip;
  for(let j=0;j<4;j++){
   const q=(j-1.5)/1.5,y=2.79-j*1.88+.055*s.twitch-q*.21*u+.08*q*d;
   const v=y/(1+.36*u), c=exp(-((v*.57)**2));
   const radius=square?1:pig?Math.pow(max(.015,1-Math.pow(Math.abs(v+.2)/3.4,2.59)),.386):sqrt(max(.01,1-(v/r)**2));
   const rx=r*radius*(1+u*(.196-.676*c)),rz=(pig?3.4:r)*radius*(1+u*(.195-.306*c));
   const proximal=-rx-.91+.05*d;
   fingers[j]([[-1.15+.26*q,y*.92,-4.71+.42*q*q],[proximal-.06,y+q*.11,-rz*(square?.79:.41)],[proximal-.095,y,rz*(square?.72:.46)],[-(square?rx-.23:rx*.817+.22)+.11*d+(j===3?.18:0),y,(square?rz+.81:rz*.754+.84)-.07*d]]);
  }
  const x=(square?3.38:pig?3.38:2.83)*(1-.37*u),z=(square?4.74:pig?3.05:3.79)-.32*u;
  thumb([[3.96,-2.48,-4.23],[5.43-.35*u,-1.81,-.5],[4.79-.95*u,-.86,2.11],[x-.11*d,(pig?.88:.22)+.22*s.twitch,z-.09*d]],[0,1,0]);
 }
}

// No hay reloj de demostración. Los muelles, la compresión y el impulso
// vienen de la misma instancia que mueve las piezas del juguete en mano.
function controlar(root,p,open){
 const pose=enhancedGrip(root,p,open);
 const state={grip:0,spring:[0,0,0,0],raise:[0,0,0,0]};
 return {root,update(s,broken){
  if(!pose)return;
  const t=s.time;
  state.twitch=.47*sin(s.age*2.1)*exp(-t*3);
  if(p.family===0){
   // Retraer, impulsar hacia abajo en el sentido de giro y soltar la pala.
   state.hit=smooth(t/.054)*(1-smooth((t-.054)/.094));
   state.contact=smooth((t-.035)/.026)*(1-smooth((t-.109)/.034));
   state.release=smooth((t-.11)/.037)*(1-smooth((t-.157)/.11));
  }else if(p.family===1){
   state.pinch=s.pinch;
  }else{
   for(let j=0;j<4;j++){
    // Una tecla rota se hunde seis milímetros más que las otras.
    state.spring[j]=s.spring[j]+(broken&&j===1?.006/.0056:0);
    state.raise[j]=clamp(-s.ds[j]*.017,0,.46);
   }
  }
  pose(state)
 }}
}
// El guante aislante conserva la silueta, la insignia y las articulaciones
// del operador. El caucho se prolonga sobre la manga hasta el segundo ribete.
function aislante(g,wrist,direction,length){
 for(const m of g.children)if(m.isMesh)m.userData.kind='rubber';
 const cuff=sleeve(g,wrist,direction,length);
 const band=(a,b,r,R,c)=>cylinderY(cuff,a,b,r,R,c,'rubber');
 band(-9.3,-3.23,4.88,4.36,glove);
 band(-9.46,-8.94,5.02,4.99,piping);
 band(-8.94,-8.48,4.97,4.89,'#f9a927');
 band(-8.46,-8.33,4.89,4.86,'#f4e8bc');
 band(-3.78,-3.37,4.51,4.46,pad);
 // Pequeño rayo de seguridad sobre la cara exterior del puño.
 const flash=new T.Shape();
 flash.moveTo(-.07,1.55);flash.lineTo(-1.04,-.24);flash.lineTo(-.15,-.24);
 flash.lineTo(-.51,-1.59);flash.lineTo(1.01,.34);flash.lineTo(.09,.34);
 flash.lineTo(.78,1.55);flash.closePath();
 const bolt=object(cuff,new T.ShapeGeometry(flash),'#ffbf38','rubber','Rayo');
 bolt.position.set(0,-.060,.04685);bolt.scale.setScalar(.01);bolt.rotation.x=-.085
}

// Mismo molde de cinco dedos para ambas acciones. El origen coincide con
// el centro del cartucho o el travesaño, según el objeto que se sujeta.
function manoTablero(palanca){
 const root=new T.Group(),g=group(root,'Guante de electricista');
 const fingers=[0,1,2,3,4].map(i=>finger(g,i));
 const index=fingers[0],thumb=fingers[4];
 if(palanca){
  palm(g,[[6.64,-5.24,9.53],[5.64,-4.33,8.95],[4.01,-2.74,7.36],
    [2.55,-1.27,5.88],[1.29,.16,4.69],[.37,1.36,3.96],[0,2.37,3.63]],
    [.87,.45,-.23]);
  aislante(g,[5.82,-4.52,9.13],[-1,.83,-.47],58);
  return {root,update(u){
   for(let j=0;j<4;j++){
    const x=(j-1.5)*1.94,t=[1.064,1.08,1.056,.992][j];
    fingers[j]([[x+.88,1.05-.19*j,4.1],[x,2.87+.44*u,1.51],
     [x,2.72+1.13*u,-1.18*t],[x,1.04+1.83*u,-2.59*t+.47*u]],[1,0,0]);
   }
   thumb([[1.98,-2.31,6.23],[-.51,-2.85,4.06],[-2.1,-2.88-.67*u,2.18],
    [-3.01,-2.85-1.55*u,.99]],[1,0,0])
  }}
 }
 palm(g,[[14.32,-4.57,9.03],[13.34,-3.71,8.41],[11.95,-2.52,7.03],
   [10.68,-1.37,5.94],[9.21,-.18,5.24],[7.98,.8,4.67],[6.83,1.64,4.26]],
   [.52,.84,-.17]);
 aislante(g,[13.52,-3.83,8.47],[-1,.71,-.46],72);
 for(let j=1;j<=3;j++){
  const i=j-1,x=7.93+i*.98,y=1.93-i*1.83;
  fingers[j]([[x,y,4.59],[x-2.41,y+.38,2.98],[x-3.07,y-.41,1.39],[x-1.41,y-.85,1.64]]);
 }
 return {root,update(u){
  // Las bases permanecen en la palma al soltar el fusible. Las yemas
  // se separan en arco y vuelven a tocar los extremos de los casquillos.
  index([[8.44,2.56,5.08],[5.53,5.11+.47*u,3.76],
   [2.96+.56*u,6.84+1.19*u,2.22],[.58+1.15*u,7.14+1.74*u,1.11]]);
  thumb([[10.69,-2.08,5.53],[7.15,-4.26-.39*u,4.78],
   [3.72+.42*u,-6.46-1.07*u,3.28],[.82+1.01*u,-7.47-1.74*u,1.23]],[.3,1,0])
 }}
}
// Los lomos, envases y palitos tienen perfiles constantes. Sólo se modelan
// una vez por forma, y la muñeca sigue la pose que calcula la tienda.
function manoProducto(p,open){
 const root=new T.Group(),g=group(root,'Guante derecho');
 const dedos=[0,1,2,3,4].map(i=>finger(g,i));
 const pulgar=dedos[4];
 if(p.readable){
  // El origen está en el canto derecho. La película del manga añade
  // un milímetro a cada cara. Los cuatro dedos se apoyan en la contratapa.
  const z=p.deep*50+(p.group===0&&!open?.1:0),back=-z-1.32;
  palm(g,[[5.98,-5.16,-.19],[5.18,-4.54,-.58],[4.46,-3.42,-1.11],
   [3.79,-2.32,-1.64],[3.01,-1.32,back+.26],[1.93,-.83,back],[.78,-.48,back]],
   [.32,.94,.06],1,.94);
  aislante(g,[5.43,-4.76,-.51],shoulder,39);
  for(let j=0;j<4;j++){
   const y=2.88-1.88*j,reach=[4.41,5.02,4.73,3.58][j];
   dedos[j]([[2.49+.32*j,y-.91,back],[.46,y-.22,back+.12],
    [-2.04,y,-z-1.05],[-reach,y+.42-.27*j,-z-[.88,.91,.86,.77][j]]]);
  }
  pulgar([[3.98,-2.64,-1.41],[2.67,-1.37,z+.27],[1.13,.47,z+1.32],
   [-1.49,1.88,z+1.11]],[.25,1,.08]);
  return root
 }
 const flat=p.type==='helado';
 if(flat&&open){
  // La cobertura termina 10 mm por encima del anclaje. El índice y
  // el pulgar aprietan la madera y los otros dedos se pliegan debajo.
  palm(g,[[5.03,-6.1,-1.32],[4.55,-5.62,-1.67],[3.45,-4.67,-2.15],
   [2.25,-3.49,-2.59],[1.09,-3.15,-2.71],[.37,-2.84,-2.88],[-.18,-2.73,-2.78]],
   [.24,1,.08],.98,.94);
  sleeve(g,[4.68,-5.74,-1.57],shoulder,37);
  dedos[0]([[1.9,-.37,-2.63],[-.31,-.23,-2.53],[-1.69,-.21,-1.54],[-.26,-.21,-1.1]]);
  for(let j=1;j<4;j++){
   const y=-.19-j*1.84,q=j-1;
   dedos[j]([[.81+.21*q,y,-2.83],[-1.45+.15*q,y,-2.44],
    [-2.05+.31*q,y-.11,-.32],[-.26+.34*q,y-.23,1.1]]);
  }
  pulgar([[3.47,-3.65,-1.99],[3.75,-2.33,.24],[2.56,-1.18,1.37],
   [.33,-.47,1.31]],[.46,1,.14]);
  return root
 }
 // Sección circular para botellas y latas, cuadrada para FIKA y
 // aplanada para el envoltorio de helado. Medidas locales en centímetros.
 const square=p.id===1,round=!flat&&!square,r=p.r*100*(flat?.956:1),z=flat?1.42:r;
 const x=r+2,back=-z-1.86;
 palm(g,[[x+.36,-4.5,back+1.17],[x,-3.91,back+.82],[x-.96,-2.38,back+.36],
  [2.13,-1.19,back+.06],[.37,-.36,back],[-1.15,-.08,back+.27],[-2.27,0,back+.53]],
  [.12,1,.08],1.05,.91);
 sleeve(g,[x,-4.03,back+.89],shoulder,39);
 for(let j=0;j<4;j++){
  const y=2.8-1.87*j,q=(j-1.5)/1.5;
  const side=-r-.98,dx=j===3?.19:0;
  dedos[j]([[-1.57+.21*q,y*.92,back+.75],[side+.05,y+.13*q,-z*(round?.39:.75)],
   [side,y,z*(round?.41:.74)],[round?-.75*r-.68+dx:-r+.42+dx,y,
   round?.66*r+.74:z+(flat?.69:.93)]]);
 }
 pulgar([[r+.05,-2.4,back+1.05],[r+1.62,-1.91,-.39],[r+1.21,-.76,.68*z],
  [round?.73*r+.82:r-.68,.38,round?.68*r+.78:z+(flat?.95:1.07)]],[.31,1,.08]);
 return root
}
const porEscena=new WeakMap();
export function agregarManos(scene,add,remember){
 if(scene.inspection)return;
 let soportes=porEscena.get(scene);
 if(!soportes){
  soportes=scene.actores.filter(a=>a.key==='pw_glove'||/^o5(?:jbox|jpin|jsoft|jkeys|book|pack|open|empty)\d+$/.test(a.key));
  porEscena.set(scene,soportes);
 }
 for(const grupo of soportes)for(const a of grupo.copies||[]){
  if(a.visible===false)continue;
  if(a.agarreTablero){
   const {palanca,apertura}=a.agarreTablero;
   const rig=remember('tablero/'+palanca,()=>manoTablero(palanca));
   rig.update(apertura);
   rig.root.position.set(a.tx,a.door.y,a.tz);
   rig.root.rotation.y=Math.atan2(a.sin,a.cos);
   add(rig.root,false,true);
   continue
  }
  if(!a.hand||!a.manoEstudio)continue;
  const {p,s,broken,open,handPos}=a.manoEstudio;
  if(handPos){
   const clave=p.readable?'libro/'+p.group+'/'+open:p.type==='helado'?'helado/'+open+'/'+p.r:'bebida/'+p.id;
   const mano=remember('guanteTienda/'+clave,()=>manoProducto(p,open));
   mano.position.set(...handPos);
   mano.rotation.set(a.pitch,Math.atan2(a.sin,a.cos),0,'YXZ');
   add(mano,true);
   continue
  }
  const rig=remember('guanteJuguete/'+p.id+'/'+open,()=>controlar(new T.Group(),p,open));
  rig.update(s,broken);
  rig.root.position.set(a.tx,a.door.y,a.tz);
  rig.root.rotation.set(a.pitch,Math.atan2(a.sin,a.cos),a.roll,'YXZ');
  add(rig.root,true);
 }
}
export default agregarManos;
