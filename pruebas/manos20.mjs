// Pruebas geométricas en el molde de producción. Las poses usan centímetros.
import assert from 'node:assert/strict';
import {mano20,brazo20} from '../tools/npc22/manosEstudio.js';
import {pinza20,palanca20,libre20,papel20,caja20,juguete20,palito20,embalaje21} from '../tools/npc22/poses20.js';
const {hypot,abs}=Math,rig=mano20({electric:true});
const mesh=rig.root.children[0].geometry;
let frames=0;
function check(p){
 rig.update(p);frames++;
 for(const name of ['position','normal'])assert(mesh.attributes[name].array.every(Number.isFinite),name);
 if(p.upper){
  assert(abs(hypot(...p.arm)-31)<1e-6);
  assert(abs(hypot(...p.upper)-35)<1e-6)
 }
}
function contact(p,ids,sdf,tolerance=.12){
 check(p);
 const pos=mesh.attributes.position.array;
 for(const k of ids){
  const [a,b,c]=p.digits[k][3];let d=Infinity;
  for(let j=0;j<pos.length;j+=3){
   const x=pos[j]*100,y=pos[j+1]*100,z=pos[j+2]*100;
   if((x-a)**2+(y-b)**2+(z-c)**2<1.4**2)d=Math.min(d,sdf(x,y,z));
  }
  assert(abs(d)<tolerance,'Contacto fuera de margen en dedo '+k+': '+d)
 }
}
const all=[0,1,2,3,4];
contact(pinza20(0),[0,4],(x,y,z)=>hypot(x,z)-1.90,.04);
contact(pinza20(0,true),[0,4],(x,y,z)=>Math.max(abs(x)-1.25,abs(y)-.75,abs(z)-3.75),.04);
contact(papel20(),all,(x,y,z)=>abs(z)-.15,.04);
contact(papel20(0,7,1,-2),all,(x,y,z)=>abs(z)-1,.04);
contact(caja20(),all,(x,y,z)=>Math.max(x+4,z-6.5));
contact(juguete20(0,{}),[0,4],(x,y,z)=>Math.max(hypot(x,y)-1.14,abs(z)-.85));
const brazo=[.5,.17,1];
contact(embalaje21({tipo:'pala',brazo}),all,(x,y,z)=>hypot(x,y)-1.95,.05);
contact(embalaje21({tipo:'cinta',brazo}),all,(x,y,z)=>hypot(y,z)-1.95,.05);
contact(embalaje21({tipo:'carton',brazo,normal:[0,1,0]}),all,(x,y,z)=>y,.065);
check(palito20());
const edges=new Map(),index=mesh.index.array;
for(let i=0;i<index.length;i+=3)for(let j=0;j<3;j++){
 const a=index[i+j],b=index[i+(j+1)%3],key=Math.min(a,b)*65536+Math.max(a,b);
 const e=edges.get(key)||[0,0];e[0]++;e[1]+=Math.sign(a-b);edges.set(key,e);
}
for(const pair of edges.values())assert.deepEqual(pair,[2,0]);
assert.equal(mesh.attributes.position.count-edges.size+index.length/3,2);
console.log('OK · Malla cerrada sin bordes libres ·',mesh.attributes.position.count,'vértices');
const lengths=p=>p.digits.flatMap(row=>row.slice(1).map((v,i)=>hypot(...v.map((a,k)=>a-row[i][k]))));
for(let j=0;j<=40;j++){
 const u=j/40,angle=1.91*u;
 for(const fn of [pinza20,palanca20]){
  const p=fn(u),ref=lengths(fn(0));
  lengths(p).forEach((length,k)=>assert(abs(length-ref[k])<1e-7));
  check(brazo20(p,[-30+53*u,11-47*u,14*Math.sin(Math.PI*u)]))
 }
 contact(palanca20(0,angle),all,(x,y,z)=>hypot(y,z)-1.95,.05);
 check(libre20(u,0,.1*(1-u)));check(papel20(u));
 const gel=juguete20(1,{pinch:u});
 contact(gel,all,(x,y,z)=>{
  const a=y/(1+.36*u),c=Math.exp(-((a*.57)**2));
  return hypot(x/(1+u*(.196-.676*c)),a,z/(1+u*(.195-.306*c)))-3.75
 });
 contact(juguete20(2,{spring:[u,u,u,u]}),[0,1,2,3],(x,y,z)=>Math.max(abs(x)-1.15,abs(y)-4.4,z-1.58+.56*u,-z-1.55));
}
console.log('OK · Contactos, normales, flexión, antebrazo y longitudes en',frames,'poses');
