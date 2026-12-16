// Contacto geométrico en coordenadas locales, en metros.
import assert from 'node:assert/strict';
import {agregarManos} from './manosEstudio.js';
import {guante} from './guantes.js';
import {papel20,pinza20,palanca20} from './poses20.js';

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
function verificar(copia,pose,distancia,contactos){
 const manos=mano(copia);
 assert.equal(manos.length,1);
 const [root]=manos;
 assert(root.getObjectByName('Rayo'));
 assert(root.getObjectByName('Insignia'));
 const guante=root.getObjectByName('Guante continuo');
 assert.equal(guante.userData.kind,'rubber');
 const pos=guante.geometry.attributes.position;
 // Una sola malla conecta la palma y los cinco dedos. Medir cada
 // yema por separado evita atribuirle el contacto de la vecina.
 for(const [i,nombre] of nombres.entries()){
  const [a,b,c]=pose.digits[i][3].map(cm=>cm*.01);
  let d=Infinity;
  for(let j=0;j<pos.count;j++){
   const x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j);
   if((x-a)**2+(y-b)**2+(z-c)**2<.014**2)d=Math.min(d,distancia(x,y,z))
  }
  assert(Number.isFinite(d),nombre+' sin yema');
  assert(d>-.0006,nombre+' atraviesa el objeto '+d);
  if(contactos.includes(nombre))assert(d<.0006,nombre+' sin contacto '+d);
  else assert(d>.002,nombre+' sin separación al abrir '+d)
 }
}
for(const [group,deep,open] of [[0,.018,false],[0,.018,true],[1,.026,true],[2,.007,true]]){
 const p={readable:true,group,deep};
 const copia={hand:true,pitch:0,sin:0,cos:1,manoEstudio:{p,open,handPos:[0,0,0]}};
 const z=deep/2+(open?0:.001),x=open?0:.0015;
 verificar(copia,papel20(0,0,z*100,0),(a,b,c)=>Math.max(a+x,Math.abs(c)-z),nombres);
 assert.equal(mano({...copia,hand:false}).length,0,'Otro jugador no proyecta una segunda mano');
}
for(const palanca of [false,true]){
 const distancia=palanca?(x,y,z)=>Math.hypot(y,z)-.0195:
   (x,y,z)=>Math.max(Math.hypot(x,z)-.019,Math.abs(y)-.062);
 for(const apertura of [0,1,0]){
  const copia={tx:0,tz:0,door:{y:0},sin:0,cos:1,agarreTablero:{palanca,apertura}};
  verificar(copia,palanca?palanca20(apertura):pinza20(apertura),distancia,apertura?[]:palanca?nombres:['Índice','Pulgar'])
 }
}
for(const d of [-1,1])assert(!guante(d).getObjectByName('Rayo'));
console.log('OK · Cinco dedos, tres grosores, envoltorio, apertura y cierre de la pinza y la palanca.');
