'use strict';
// Campaña, reanudación, ventanillas y dibujo de las dos tandas del estudio.
const assert=require('node:assert/strict');
const {QX:q,sim,config}=require('../tools/base.cjs');
const especiales=q.catalogo22.especiales,C=q.clientes22,ids=Object.keys(especiales);
const nivel=q.nivel10(config.reglas,'normal');
const primera=new Set(),vistas=new Set();
assert.equal(ids.length,17);
const copia=valor=>JSON.parse(JSON.stringify(valor));
const modelos=[false,true].map(casos=>q.planes.map((_,i)=>q.semana16.crear(config,i,nivel,casos)));
let total=0;
for(let seed=0;seed<256;seed++){
 const pasados=[],variantes={};
 let anterior=false;
 for(const [i,modelo] of modelos[seed%2].entries()){
   const plan=copia(modelo);
   C.programarEspecial(plan,i,seed);
   const lista=plan.solicitudes.filter(d=>d.especial22);
   assert(lista.length<=1);
   assert(i===0||anterior||lista.length,'Dos días sin visita, día '+(i+1));
   anterior=!!lista.length;
   if(!lista.length)continue;
   const d=lista[0],e=d.especial22;
   assert.equal(d.tipo,'envio');
   assert(!d.perfil&&d.codigo!==plan.casos.G?.code);
   const index=plan.solicitudes.filter(d=>d.tipo==='envio').indexOf(d);
   if(i===1){assert(!plan.pack[index]);primera.add(e.id)}
   else{
     const pack=plan.pack[index];
     assert.deepEqual(pack.especial22,e);
     assert.equal(pack.items.length,1);
     assert.deepEqual(pack.items,modelo.pack[index].items);
     assert.equal(q.embalaje.nombre(q.embalaje.create(pack),0),C.nombreEspecial(e))
   }
   const turno=copia(plan);C.programarEspecial(turno,i,seed);
   assert.deepEqual(turno,plan);
   assert(!pasados.slice(-5).includes(e.id));pasados.push(e.id);
   assert.notEqual(variantes[e.id],e.slot);
   variantes[e.id]=e.slot;
   const frase=C.dialogoEspecial(d);
   assert.equal(frase.nombre,especiales[e.id].name);
   assert(frase.entrada&&frase.despedida&&frase.resena);
   vistas.add(e.id+'/'+e.slot+'/'+e.line);total++
 }
 assert.equal(new Set(pasados.slice(0,17)).size,17);
 assert(pasados.length>=21&&pasados.length<=40)
}
assert.equal(primera.size,17);
assert.equal(vistas.size,204);
console.log('OK · 256 campañas de 42 jornadas ·',total,'visitas · 17 primeros posibles y 204 frases');
require('./flujo.js');
const montar=require('./embalar14.cjs');
for(const script of ['escena03','meson14','vitrina15','figuras22'])require('../dist/js/'+script+'.js');
const scene=q.construir();scene.caras.length=0;sim.scene.actores=scene.actores;
const O=q.operar(sim,undefined,undefined,true),proj=q.proyectar(O,sim,config.reglas);
const fr={intersectsSphere:()=>true};
function comprobar(frame){
 assert(frame.streams.length);
 for(const m of frame.streams){
   assert(m.count>0&&m.count<65536&&m.used>0);
   assert(m.i.subarray(0,m.used).every(i=>i<m.count));
   assert(m.v.subarray(0,m.count*14).every(Number.isFinite))
 }
}
// En la sala de dos jugadores usar el plan real del cuarto día. Abrir
// en el turno elegido para no tener que despachar los pedidos previos.
for(const day of [1,3]){
 const one=day===1;
 const g=q.partida(config,{sim,solo:one,one,arranque:{day,history:[],money:0}}),s=g.state;
 const plan=s.plan16.solicitudes,index=plan.findIndex(d=>d.especial22);
 assert(index>=0);
 const {codigo:code,especial22:e}=plan[index],w=4;
 assert(g.restart());
 assert.deepEqual(s.plan16.solicitudes[index].especial22,e);
 // Aislar al cliente sin desfasar el índice de los envíos ya emitidos.
 const previos=plan.slice(0,index);
 s.orders=previos.map(d=>({type:d.tipo,code:d.codigo,out:0,state:'atendido'}));
 Object.assign(s,{phase:'live',truck:'listo',openAt:0,issued:index,nextArrival:0});
 g.advance(50);
 const o=s.orders.at(-1),npc=s.people[0];
 assert.deepEqual(npc.especial22,e);
 assert.equal(o.code,code);
 s.nextArrival=1e6;
 const f=q.flujo(g,sim);f.go(0,14.04,5.78);f.doIt(0,'call',w);
 for(let i=0;i<350&&npc.step!=='atencion';i++)g.advance(s.clock+50);
 assert.equal(npc.step,'atencion');
 assert(Number.isFinite(npc.presentado22));
 g.advance(s.clock+1200);
 const vista=g.view(0),r=q.partida(config,{state:copia(s),sim});
 for(const p of s.players){
   const v=r.view(p.id),persona=v.list[0].person;
   assert.deepEqual(v.shift.people,vista.shift.people);
   assert.deepEqual(persona,vista.list[0].person);
   assert.equal(persona.name,especiales[e.id].name);
   assert(persona.text.includes(C.dialogoEspecial(o).entrada))
 }
 const pasos=[];
 function stage(k){
   const v=g.view(0);
   Object.assign(sim.player,v.players[0]);proj.sync(v);O.tick();O.view(sim.camera(),sim.player.yaw,sim.player.pitch);proj.draw();
   const a=O.actors['publico'+npc.style];
   assert.deepEqual(a.npc22.especial22,e);
   const sueltos=Object.values(O.actors).flatMap(x=>x.copies||[]).filter(b=>b.especial22);
   assert.equal(Number(a.npc22.prop22)+sueltos.length,['sellado','recibido'].includes(k)?0:1,k);
   if(k==='drop')assert(sueltos[0]?.hand);
   if(k==='partial')assert(!sueltos[0].hand);
   const frame=q.figuras22.prepare(scene,sim.camera(),fr);
   for(const obj of sueltos)assert(frame.hidden.has(obj));
   assert(frame.hidden.has(a));pasos.push(k)
 }
 stage('llegada');
 if(day===3){
   assert.deepEqual(s.box[code].pack.especial22,e);
   montar({s,g,f,i:0,code,w,stage:k=>{if(['drop','partial','sealed'].includes(k))stage(k==='sealed'?'sellado':k)}});
   assert.equal(pasos.length,4)
 }else{
   f.doIt(0,'receive',w,null,code);stage('recibido')
 }
 assert.equal(s.box[code].loc,'mano0')
}
console.log('OK · Atención en solitario y dúo, reintento, carga, poses, caja, sellado y entrega');
for(const [id,info] of Object.entries(especiales)){
 assert.equal(info.visits.length,4);
 for(const [slot,visita] of info.visits.entries()){
   assert.equal(visita.lines.length,3);
   const e={id,slot,line:0};
   const p={base:info.base,especial22:e,prop22:true,elapsed22:1.43,x:0,y:0,z:0,r:Math.PI,time:1.9,cycle:.13,walk:0,talk:.5};
   const actor={key:'publico1',visible:true,npc22:p},mundo={actores:[actor]};
   for(const z of [2.25,4,7.5]){
     p.walk=Number(z>6);p.sit=Number(z===4);
     comprobar(q.figuras22.prepare(mundo,[0,1.36,z],fr))
   }
   const obj={especial22:e,dim22:visita,tx:.3,tz:-.6,door:{y:1},cos:1,sin:0,pitch:0,roll:0,hand:true};
   const frame=q.figuras22.prepare({actores:[{key:'m14muestra',copies:[obj]}]},[0,1,0],fr);
   comprobar(frame);assert(frame.hidden.has(obj)&&frame.streams.every(m=>m.hand));
   if(id==='link')assert(q.figuras22.notas(e).length>=12)
 }
}
console.log('OK · 68 encargos en mano y en tres distancias, animaciones y fanfarria');
