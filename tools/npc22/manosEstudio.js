// Mano articulada de la prueba Q-Express, adaptada al espacio local del juguete.
// Las medidas del molde están en centímetros. El juego y el renderer usan metros.
import * as T from 'three';
import {mesh,material,pack,form} from './forma.js';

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
// Perfil de la manga de primera persona de gestos.js. Se construye aparte
// para que los cambios del taller nunca alteren los emotes ni sus animaciones.
function uniformSleeve(parent,electric){
 const g=group(parent,'Perfil fijo');
 const band=(color,rows)=>form(g,color,rows,20,2);
 band('#103b46',[[-.53,.082],[-.27,.077],[-.173,.072],[-.113,.068],[-.093,.057]]);
 band('#1f3649',[[-.133,.062],[-.125,.066],[-.076,.061],[-.038,.052],[-.012,.045],[.003,.038],[.011,.021]]);
 band('#ffba39',[[-.122,.066],[-.12,.068],[-.107,.067],[-.104,.065]]);
 band('#365368',[[-.077,.061],[-.073,.063],[-.061,.06],[-.058,.055]]);
 pack(g);
 const cloth=g.children[0];parent.add(cloth);g.removeFromParent();
 cloth.name='Tela de uniforme';
 cloth.userData.kind=electric?'rubber':'fabric';
 return cloth
}
// Cuando la acción completa se realiza fuera de alcance se ve solamente
// el guante, rematado con un puño cerrado. La mano conserva la misma escala.
function sleeve(parent,mirror,electric){
 const g=group(parent,'Manga Q-Express');
 const cloth=uniformSleeve(g,electric);
 const end=group(g,'Puño corto');
 const band=(color,rows)=>form(end,color,rows,32,2);
 band('#132939',[[-.033,.00001],[-.034,.016],[-.037,.025],[-.041,.030],[-.042,.032]]);
 band('#365368',[[-.041,.030],[-.044,.031],[-.044,.034],[-.042,.035]]);
 band('#1f3649',[[-.043,.034],[-.045,.036],[-.044,.040],[-.041,.043],[-.035,.044],
   [-.018,.042],[-.003,.038],[.003,.035],[.009,.021]]);
 band('#ffba39',[[-.039,.0435],[-.037,.0448],[-.032,.0449],[-.030,.0441]]);
 band('#365368',[[-.013,.041],[-.011,.0414],[-.008,.0407],[-.006,.0393]]);
 pack(end);const cap=end.children[0];g.add(cap);end.removeFromParent();
 cap.name='Puño';cap.userData.kind='knit';
 let logo=group(g,'Insignia',0,-2.11,4.278);
 insignia(logo,0,0,0,.0148,'#ffedbd');pack(logo);
 logo.traverse(m=>{if(m.isMesh)m.userData.kind='fabric'});logo.rotation.x=-.157;
 if(mirror)logo.scale.x=-1;
 const extras=[cap,logo];
 if(electric){
  const flash=new T.Shape();
  flash.moveTo(-.07,1.55);flash.lineTo(-1.04,-.24);flash.lineTo(-.15,-.24);
  flash.lineTo(-.51,-1.59);flash.lineTo(1.01,.34);flash.lineTo(.09,.34);
  flash.lineTo(.78,1.55);flash.closePath();
  const bolt=object(g,new T.ShapeGeometry(flash),'#ffbf38','rubber','Rayo');
  bolt.position.set(0,-.042,.0545);bolt.scale.setScalar(.01);bolt.rotation.x=-.24;
  g.flash=bolt
 }
 g.corto=compact=>{
  cloth.visible=!compact;
  for(const obj of extras)obj.visible=compact;
  if(g.flash)g.flash.visible=!compact
 };
 g.corto(false);return g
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
   rig.update(apertura,a.agarreTablero.angle,a.agarreTablero.reach);
   rig.root.position.set(a.tx,a.door.y,a.tz);
   rig.root.rotation.y=Math.atan2(a.sin,a.cos);
   add(rig.root,false,true);
   continue
  }
  if(!a.hand||!a.manoEstudio)continue;
  const {p,s,broken,open,handPos,left=false}=a.manoEstudio;
  if(handPos){
   const clave=p.readable?'libro/'+p.group+'/'+open:p.type==='helado'?'helado/'+open+'/'+p.r:'bebida/'+p.id;
   const mano=remember('guanteTienda/'+left+'/'+clave,()=>manoProducto(p,open,left));
   mano.position.set(...handPos);
   mano.rotation.set(a.pitch,Math.atan2(a.sin,a.cos),0,'YXZ');
   add(mano,true);
   continue
  }
  const rig=remember('guanteJuguete/'+left+'/'+p.id+'/'+open,()=>controlar(new T.Group(),p,open,left));
  rig.update(s,broken);
  rig.root.position.set(a.tx,a.door.y,a.tz);
  rig.root.rotation.set(a.pitch,Math.atan2(a.sin,a.cos),a.roll,'YXZ');
  add(rig.root,true);
 }
}
export default agregarManos;
import {skin20} from './molde20.js';
import {pinza20,palanca20,papel20,juguete20,palito20,embalaje21} from './poses20.js';
export function mano20({electric=false,mirror=false,detalle=2}={}){
 const root=new T.Group(),draw=skin20(root,{mirror,detail:detalle,electric});
 const cuff=sleeve(root,mirror,electric);
 const pt=V(),a=V(),b=V(),m=new T.Matrix4();
 const previous=new Float64Array(69).fill(NaN);
 let lastPose;
 return {root,cuff,update(p){
  // La manga apunta hacia el codo, no se hereda el eje del objeto.
  const sign=mirror?-1:1;
  const {arm,wrist}=p;
  cuff.position.set(wrist[0]*sign,wrist[1],wrist[2]).multiplyScalar(.01);
  a.set(-sign*arm[0],-arm[1],-arm[2]).normalize();
  b.set(0,0,1);b.addScaledVector(a,-b.dot(a));
  if(b.lengthSq()<1e-8){b.set(0,1,0);b.addScaledVector(a,-b.dot(a))}
  b.normalize();
  pt.crossVectors(a,b);cuff.quaternion.setFromRotationMatrix(m.makeBasis(pt,a,b));
  let changed=!lastPose,index=0;
  function check(a){
   for(let j=0;j<3;j++,index++){
    if(previous[index]!==a[j])changed=true;
    previous[index]=a[j]
   }
  }
  check(p.wrist);check(p.arm);check(p.plano||[0,0,0]);
  for(const chain of p.digits)for(const node of chain)check(node);
  if(changed)draw(p);
  lastPose=p;
  return p
 }}
}
// Codo de dos tramos. El objetivo se calcula en el marco del tablero.
// Al alcanzar el extremo opuesto se adelanta el hombro virtual.
export function brazo20(p,anchor){
 const w=V(...p.wrist).add(V(...anchor));
 const shoulder=V(20,-28,76),axis=shoulder.clone().sub(w);
 const d=Math.max(17,Math.min(65,axis.length()));axis.normalize();
 const f=31,b=35;
 const along=(d*d+f*f-b*b)/(2*d),lateral=Math.sqrt(Math.max(0,f*f-along*along));
 const pole=V(.66,-1,.16);pole.addScaledVector(axis,-pole.dot(axis)).normalize();
 const elbow=axis.clone().multiplyScalar(along).addScaledVector(pole,lateral);
 // Amortiguar la desviación radial cuando la muñeca llega al extremo.
 elbow.normalize().lerp(V(...p.arm).normalize(),.32).normalize().multiplyScalar(f);
 const end=axis.multiplyScalar(d).sub(elbow).normalize().multiplyScalar(b);
 p.arm=elbow.toArray();p.upper=end.toArray();return p
}
export function manoTablero(palanca){
 const rig=mano20({electric:true});
 return {root:rig.root,update(u,a=0,reach=[0,0,0]){rig.update(brazo20(palanca?palanca20(u,a,reach):pinza20(u,false,reach),reach))}}
}
export function controlar(root,p,open,mirror=false){
 const rig=mano20({mirror});root.add(rig.root);
 if(!open)rig.update(papel20(0,p.wide*50,p.family===1?p.deep*50:.11,-3.39));
 if(!open&&p.family!==1)rig.root.position.z=-p.deep*.5+.001;
 return {root,update(s,broken){if(open)rig.update(juguete20(p.family,s,broken,p))}}
}
export function manoProducto(p,open,mirror=false){
 const rig=mano20({electric:!!p.readable,mirror});
 if(p.readable)rig.update(papel20(0,0,p.deep*50+(p.group===0&&!open?.1:0),0));
 else if(p.type==='helado'&&open)rig.update(palito20());
 else rig.update(juguete20(1,{},false,{square:p.id===1||p.type==='helado',radius:p.r*100,depth:p.type==='helado'?1.42:p.r*100}));
 return rig.root
}

// Sujeción independiente de la distancia de la cámara. Nunca se alarga
// la manga para alcanzar el mesón, ni se modifica la pose al cambiar de vista.
export function apoyar21(rig,a,d,body=null){
 const g=rig.root;
 g.position.set(...a.pos);g.rotation.set(a.pitch,a.yaw,a.roll,'YXZ');
 const dir=a.tipo==='pala'?[1,.015,.41]:a.tipo==='cinta'?[.22,.1,1]:[.19,.25,1];
 const pose=embalaje21({...a,brazo:dir});
 // Apertura de los cuatro dedos de la cancha. Cada muestra parte del
 // molde de la caja, sin acumular desplazamientos ni alterar el pulgar.
 if(a.apertura)for(let d=0;d<4;d++)for(let j=1;j<=3;j++){
   const pt=pose.digits[d][j];
   pt[1]+=(1.5-d)*j*.52*a.apertura;
   pt[0]+=.65*j*a.apertura
 }
 body=a.codo||body;
 const compact=a.tipo!=='caja';
 rig.cuff.corto(compact||!body);
 if(body&&!compact){
  const q=g.quaternion.clone().invert(),arm=V(...body).sub(g.position).applyQuaternion(q);
  arm.sub(V(pose.wrist[0]*d,pose.wrist[1],pose.wrist[2]).multiplyScalar(.01));
  arm.x*=d;arm.normalize();
  pose.arm=arm.lerp(V(...pose.arm).normalize(),.25).normalize().toArray()
 }
 rig.update(pose);
 return pose
}
