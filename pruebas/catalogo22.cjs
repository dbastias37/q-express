// Los nombres del visor son ejemplos. La partida guarda los suyos en cada orden.
'use strict';
const assert=require('node:assert/strict');
const {QX:q,sim,config}=require('../tools/base.cjs');
const {bases,objetos,perfil}=q.catalogo22,C=q.clientes22,E=q.embalaje;
const muestras=new Set(),frases=new Set(),caras=new Set(),embalados=new Set();
assert.equal(bases.length,30);
assert.equal(objetos.length,200);
assert.equal(new Set(objetos.map(a=>a.nombre)).size,200);
assert.equal(C.ficha(0,0).articulo22,68);
assert.equal(C.ficha(1,0).articulo22,134);
const nombres=new Set(),personal=new Set(),todas=new Set();
const porModelo=bases.map(()=>new Set());
for(const {base,hombre} of bases)for(let v=0;v<10;v++){
 const ficha=C.ficha(base,v);
 assert.equal(hombre,base%2===1);
 assert.equal(perfil(base,v).hombre,hombre);
 assert.equal(ficha.articulo,objetos[ficha.articulo22]);
 assert(ficha.articulo.frases.some(f=>ficha.entrada.includes(f)));
 const p=perfil(base,v);
 assert.equal(ficha.nombre.split(' ')[0],p.nombre);
 assert.equal(ficha.nombrePersonal.split(' ')[0],p.nombrePersonal);
 nombres.add(p.nombre);personal.add(p.nombrePersonal);
 todas.add(ficha.nombre).add(ficha.nombrePersonal);
 porModelo[base].add(p.nombre).add(p.nombrePersonal);
 muestras.add(ficha.articulo22);frases.add(ficha.entrada)
}
assert.deepEqual([nombres.size,personal.size,todas.size,muestras.size,frases.size],[300,300,600,200,300]);
assert(porModelo.every(grupo=>grupo.size===20));
assert.equal(perfil(8,0).nombre,'Antonia');
const rock={npc22:68,articulo22:12,frase22:0,type:'envio'};
assert.equal(C.dialogo(rock).nombre,'Camila Pavez');
assert.equal(C.dialogo({...rock,no:'A101'}).nombre,'Antonia Pavez');
assert.equal(C.dialogo({...rock,no:'A101',nombre22:'Elena Lagos'}).nombre,'Elena Lagos');
console.log('OK · 10 nombres de pila por base y otros 10 para sus uniformes.');
const hombres=new Set('Gabriel Beto Raúl Lucho Simón Patricio Santi Fabián Yuri Lalo Mauro Nico Rodrigo Lautaro Rafael Matías Benja Camilo Ramón Leo Manuel Iván Pedro'.split(' '));
const usados=new Map(),nivel=q.nivel10(config.reglas,'normal');
function partidaConAzar(valor){
 const azar=Math.random;
 try{
   Math.random=()=>valor;
   return q.partida(config,{sim,solo:true,one:true}).state.nombres22
 }finally{Math.random=azar}
}
const partidas=[partidaConAzar(.125),partidaConAzar(.625)];
const historial=new Map(partidas.map(datos=>[datos,bases.map(()=>new Map())]));
const porBase=bases.map(()=>new Set()),porGenero=[new Set(),new Set()];
assert.notDeepEqual(partidas[0].recurrentes,partidas[1].recurrentes);
for(const juego of partidas){
 for(const k of ['Natalia Soto','Gabriel Soto'])assert(juego.recurrentes[k].endsWith(' Soto'));
}
for(const {i,C:retiros,E:envios,M} of q.planes){
 const plan=q.semana16.crear(config,i,nivel),otra=q.semana16.crear(config,i,nivel,false);
 assert.deepEqual(plan.solicitudes,otra.solicitudes);
 assert.deepEqual(plan.pack,otra.pack);
 assert.equal(plan.solicitudes.length,retiros+envios);
 assert.equal(Object.keys(plan.pack).length,M);
 const hoy=new Set(),articulos=new Set(),textos=new Set();
 const sesiones=partidas.map(nombres22=>({nombres22,day:i,orders:[]}));
 let envio=0;
 for(const d of plan.solicitudes){
   const o={...d,type:d.tipo,person:d.persona},p=d.tipo==='envio'&&plan.pack[envio++];
   const {base,variante}=C.apariencia(o),f=C.ficha(base,variante);
   for(const s of sesiones){
     const nombre22=C.nombreVisita(s,o),nombre=nombre22.split(' ')[0];
     assert(!s.orders.some(a=>a.nombre22.split(' ')[0]===nombre));
     if(d.perfil)assert.equal(nombre22,s.nombres22.recurrentes[d.perfil.nombre]);
     if(o.articulo22!=null)assert.equal(C.dialogo({...o,nombre22},p).nombre,nombre22);
     assert.equal(nombre22,C.nombreVisita(s,o));
     const vistos=historial.get(s.nombres22)[base];
     assert(!vistos.has(nombre)||vistos.get(nombre)===variante);
     vistos.set(nombre,variante);
     porBase[base].add(nombre);porGenero[+bases[base].hombre].add(nombre);
     s.orders.push({nombre22})
   }
   assert(!hoy.has(f.nombre));hoy.add(f.nombre);caras.add(d.npc22);
   const cliente=d.articulo22!=null?C.dialogo(o,p):d.perfil||config.clientes[d.tipo][d.persona];
   // Los alias de campañas antiguas se validan por separado de las fichas del visor.
   if(d.articulo22!=null)assert.equal(cliente.nombre,f.nombre);
   assert(!textos.has(cliente.entrada));textos.add(cliente.entrada);
   assert.doesNotMatch(cliente.entrada,/undefined|NaN/);
   if(d.articulo22==null){
     assert.equal(bases[base].hombre,hombres.has(cliente.nombre.split(' ')[0]));
     assert.deepEqual(C.apariencia({...o,npc22:undefined}),{base,variante});
     if(p)for(const id of p.articulos22){assert(!articulos.has(id));articulos.add(id)}
   }else{
     if(p)assert(cliente.entrada.includes(objetos[d.articulo22].frases[p.linea22]));
     if(!usados.has(d.npc22))usados.set(d.npc22,new Set());
     for(const id of p?p.articulos22:[d.articulo22]){
       assert(!articulos.has(id));articulos.add(id);
       assert(!usados.get(d.npc22).has(id));usados.get(d.npc22).add(id)
     }
   }
   if(!p)continue;
   const nuevo=E.create(p),antes=E.create({items:p.items,phrase:p.phrase});
   assert.equal(nuevo.net,antes.net);assert.equal(nuevo.tare,215);
   assert.deepEqual(nuevo.items,antes.items);
   assert.equal(E.articulo(antes),undefined);
   assert.equal(p.articulos22.length,p.items.length);
   assert.equal(new Set(p.articulos22).size,p.items.length);
   if(d.perfil?.nombre==='Paula Rojas')assert.deepEqual(p.articulos22,i===16?[172]:[172,70]);
   embalados.add(p.articulos22[0]);
   for(const [j,id] of p.articulos22.entries()){
     const nombre=objetos[id].nombre;
     assert.equal(E.articulo(nuevo,j),objetos[id]);
     assert(E.contents(nuevo).includes(nombre));
     const estado={...nuevo,inside:j,agreedAt:0,placedAt:100};
     for(const mano of [null,{what:'item'}]){
       const paso=E.step(estado,4,mano,{},1000);
       assert(paso.title.includes(E.minuscula(nombre)))
     }
   }
 }
}
assert.deepEqual([caras.size,embalados.size],[300,200]);
assert(porBase.every(lista=>lista.size>10));
assert(![...porGenero[0]].some(n=>porGenero[1].has(n)));
console.log('OK · Nombres por visita en dos campañas, sin repetir nombres de pila en la jornada y con vecinos recurrentes');
console.log('OK · 300 perfiles, 200 artículos principales en el mesón y 42 jornadas sin repetir identidades en la fila');

// Recuperar en mitad de un embalaje. En una partida previa el texto y la
// representación de la caja deben seguir indicando sus artículos originales.
let checked=false;
require('./turno13.cjs')({days:3,walk:false,checkpoint(name,s){
 if(name==='balance'){
   for(const reseña of s.reviews.filter(r=>r.code&&r.day===s.day+1)){
     const orden=s.orders.find(o=>o.code===reseña.code);
     assert.equal(reseña.name,orden.nombre22)
   }
 }
 if(checked||name!=='partial')return;
 const orden=s.orders.find(o=>o.win===4&&o.out==null);
 if(orden?.articulo22==null)return;
 const clone=JSON.parse(JSON.stringify(s));
 const cargar=state=>q.partida(config,{sim,state}).view(0);
 const ver=v=>v.list.find(r=>r.code===orden.code),persona=v=>v.shift.people.find(p=>p.no===orden.no);
 const actual=cargar(clone),p=persona(actual);
 assert(orden.nombre22);
 assert.equal(ver(actual).person.name,orden.nombre22);
 assert.equal(ver(actual).pack.pours.length,5);
 assert.deepEqual(actual,cargar(JSON.parse(JSON.stringify(clone))));
 const original=clone.orders.find(o=>o.no===orden.no),caja=clone.box[orden.code].pack;
 delete clone.nombres22;
 for(const k of ['npc22','articulo22','frase22','nombre22'])delete original[k];
 delete caja.articulos22;delete caja.linea22;
 for(const h of clone.people){delete h.base;delete h.variante}
 const antiguo=cargar(clone),fila=persona(antiguo);
 assert.equal(ver(antiguo).person.name,config.clientes[original.type][original.person].nombre);
 assert.equal(fila.style,p.style);assert.equal(fila.step,p.step);assert.equal(fila.seat,p.seat);
 assert.deepEqual({base:fila.base,variante:fila.variante},C.apariencia(original));
 assert.deepEqual(ver(antiguo).pack,caja);assert.equal(E.articulo(caja),undefined);
 checked=true
}});
assert(checked);
console.log('OK · Nombre y artículo del mesón al reanudar, clientes antiguos y cinco porciones ya servidas');

let compartidos=0;
require('./turno13.cjs')({one:false,days:1,walk:false,checkpoint(name,s){
 if(name!=='client')return;
 const partida=q.partida(config,{sim,state:structuredClone(s)});
 const orden=s.orders.find(o=>o.type==='envio'&&o.win&&o.out==null);
 assert(orden?.nombre22);
 for(const i of [0,1]){
   const fila=partida.view(i).list.find(o=>o.code===orden.code);
   assert.equal(fila.person.name,orden.nombre22)
 }
 compartidos++
}});
assert(compartidos>0);
console.log('OK · Ambos jugadores ven el mismo nombre después de recuperar la sala');
