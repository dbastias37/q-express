'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
require('../dist/js/planta.js');
for(const archivo of ['catalogo22','apariencia','figuras22'])require('../dist/js/'+archivo+'.js');
const {grupos,normalizar,trabajador,nombre}=QX.apariencia;
const campos=grupos.flatMap(g=>g.campos);
assert.equal(new Set(campos.map(c=>c.id)).size,campos.length);
assert.equal(nombre('  José   Muñoz '),'José Muñoz');
for(const invalido of [' ',null,'a'.repeat(23),'<b>Soledad</b>'])assert.equal(nombre(invalido),'');
for(const valor of [-1,NaN,Infinity,'2',.5,9999,null]){
  const datos=Object.fromEntries(campos.map(c=>[c.id,valor]));
  assert.deepEqual(normalizar({...datos,extra:true}),normalizar())
}
const actor={key:'colega',visible:true}, escena={actores:[actor]};
const frustum={intersectsSphere:()=>true};
function dibujar(datos,distancia=1.6,pose={}){
  actor.npc22={...trabajador(datos,'Paz'),oficio:'operador',x:0,y:0,z:0,r:Math.PI,
    time:1.86,cycle:.21,walk:0,talk:0,mood:[.35,0,0],...pose};
  const {streams}=QX.figuras22.prepare(escena,[0,1.4,distancia],frustum);
  assert(streams.length);
  const hash=createHash('sha256');
  for(const malla of streams){
    const vertices=malla.v.subarray(0,malla.count*14);
    assert(vertices.every(Number.isFinite));
    hash.update(vertices)
  }
  return hash.digest('hex')
}
// Cada opción ha de producir su propia malla, incluso al mantener la misma
// base y la misma prenda. Se usa el mismo actor para comprobar la caché.
for(const {id,opciones,colores} of campos){
  if(colores)assert.equal(colores.length,opciones.length);
  const vistas=new Set(opciones.map((_,i)=>dibujar({gorro:0,[id]:i})));
  assert.equal(vistas.size,opciones.length,id)
}
const ficha=normalizar({base:28,variante:9,peinado:16,gorro:4,cejas:3,boca:4});
for(const distancia of [1.4,3.3,8]){
  const quieto=dibujar(ficha,distancia);
  assert.notEqual(quieto,dibujar({...ficha,gorro:0},distancia));
  assert.equal(quieto,dibujar(JSON.parse(JSON.stringify(ficha)),distancia));
  assert.notEqual(quieto,dibujar(ficha,distancia,{talk:1,time:2.13}));
  assert.notEqual(quieto,dibujar(ficha,distancia,{walk:1,time:2.33}))
}
// El moño suelto vuelve a su altura original al quitar cada gorro.
const peinado=normalizar({gorro:0,peinado:0});
function altura(gorro){
  actor.npc22={...actor.npc22,...trabajador({...peinado,gorro}),time:.5,walk:0};
  let alto=0;
  for(const {count,v} of QX.figuras22.prepare(escena,[0,1.4,1.6],frustum).streams){
    for(let i=1;i<count*14;i+=14)alto=Math.max(alto,v[i])
  }
  return alto
}
const libre=altura(0);
for(const gorro of campos.find(c=>c.id==='gorro').opciones.keys()){
  if(!gorro)continue;
  assert(altura(gorro)<libre);
  assert.equal(altura(0),libre)
}
console.log('OK · Personalización, nombres, gorros, uniformes y poses en las tres distancias.');
