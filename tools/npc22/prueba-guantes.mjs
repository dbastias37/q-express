// Contacto geométrico en coordenadas locales, en metros.
import assert from 'node:assert/strict';
import {agregarManos} from './manosEstudio.js';
import {guante} from './guantes.js';
import {T} from './forma.js';

const nombres=['Índice','Medio','Anular','Meñique','Pulgar'];
const cache=new Map();
function mano(copia){
 const soporte={key:copia.agarreTablero?'pw_glove':'o5book18',copies:[copia]};
 const dibujados=[];
 agregarManos({actores:[soporte]},(root,frente,emergencia)=>{
  assert.equal(frente,!!copia.hand);
  assert.equal(!!emergencia,!!copia.agarreTablero);
  dibujados.push(root)
 },(id,crear)=>{
  if(!cache.has(id))cache.set(id,crear());
  return cache.get(id)
 });
 return dibujados
}
function verificar(copia,distancia,contactos){
 const manos=mano(copia);
 assert.equal(manos.length,1);
 const [root]=manos;
 assert(root.getObjectByName('Rayo'));
 assert(root.getObjectByName('Insignia'));
 const palma=root.getObjectByName('Palma reforzada');
 root.updateMatrixWorld(true);
 // El centro de la base de cada dedo debe estar dentro de la palma.
 const m=palma.material,side=m.side;
 try{
  m.side=T.DoubleSide;
  for(const nombre of nombres){
   const dedo=root.getObjectByName(nombre);
   assert.equal(dedo.userData.kind,'rubber');
   const pos=dedo.geometry.attributes.position;
   const centro=new T.Vector3(),v=new T.Vector3();
   let d=Infinity;
   for(let j=0;j<pos.count;j++){
    v.fromBufferAttribute(pos,j);
    if(j<24)centro.add(v);
    d=Math.min(d,distancia(v.x,v.y,v.z))
   }
   const ray=new T.Raycaster(centro.divideScalar(24),new T.Vector3(0,.7,1).normalize());
   assert.equal(ray.intersectObject(palma).length%2,1,nombre+' fuera de la palma');
   assert(d>-.0006,nombre+' atraviesa el objeto');
   if(contactos.includes(nombre))assert(d<.0006,nombre+' sin contacto');
   else assert(d>.002,nombre+' sin separación al abrir')
  }
 }finally{m.side=side}
}
for(const [group,deep,open] of [[0,.018,false],[0,.018,true],[1,.026,true],[2,.007,true]]){
 const p={readable:true,group,deep};
 const copia={hand:true,pitch:0,sin:0,cos:1,manoEstudio:{p,open,handPos:[0,0,0]}};
 const z=deep/2+(open?0:.001),x=open?0:.0015;
 verificar(copia,(a,b,c)=>Math.max(a+x,Math.abs(c)-z),nombres);
 assert.equal(mano({...copia,hand:false}).length,0,'Otro jugador no proyecta una segunda mano');
}
for(const palanca of [false,true]){
 const distancia=palanca?(x,y,z)=>Math.hypot(y,z)-.0195:
   (x,y,z)=>Math.max(Math.hypot(x,z)-.022,Math.abs(y)-.062);
 for(const apertura of [0,1,0]){
  const copia={tx:0,tz:0,door:{y:0},sin:0,cos:1,agarreTablero:{palanca,apertura}};
  verificar(copia,distancia,apertura?[]:palanca?nombres:['Índice','Pulgar'])
 }
}
for(const d of [-1,1])assert(!guante(d).getObjectByName('Rayo'));
console.log('OK · Cinco dedos, tres grosores, envoltorio, apertura y cierre de la pinza y la palanca.');
