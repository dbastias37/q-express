'use strict';
const assert=require('node:assert/strict'),{config,QX:q,sim}=require('../tools/base.cjs');
require('./flujo.js');
function partida(difficulty,state){
 const g=q.partida(config,{sim,solo:true,state,difficulty});
 return Object.assign(q.flujo(g,sim),{g})
}
// Ninguna selección cambia el ritmo de ensayo ni deja un reloj en la práctica.
const old=partida('facil').s;delete old.difficulty;
assert.equal(partida('dificil',old).s.difficulty,'normal');
assert.equal(partida('__proto__').s.difficulty,'normal');
const training=q.partida(config,{sim,duoPractice:true,difficulty:'dificil'});
q.flujo(training,sim).open().at(800);
assert.equal(training.state.t,0);assert.equal(training.state.orders.length,0);
for(const [id,n,r,a,permiso,cierre,resistencia] of [
 ['facil',45,75,105,135,340,6],['normal',30,60,80,105,300,6],['dificil',22,42,60,80,285,4]
]){
 const individual=q.partida(config,{solo:true,one:true,speed:.5,difficulty:id});
 assert.equal(individual.view(0).speed,.5);assert.equal(individual.view(0).difficulty,id);
 const f=partida(id).open(),turn=()=>f.g.view(f.D()).list.find(o=>o.code==='R101');
 assert.equal(f.s.deadline,permiso*1000);
 f.at(30);assert.equal(turn().seconds,n);
 f.at(30+n-.001);assert.equal(turn().level,0);
 f.at(30+n);assert.equal(turn().level,1);assert.equal(turn().seconds,r-n);
 f.at(30+r);assert.equal(turn().level,2);assert.equal(turn().seconds,a-r);
 f.at(30+a);assert(!turn());assert.equal(f.s.orders[0].state,'abandono');
 f.at(500);assert.equal(f.s.reason,'ventana');assert.equal(f.s.damage.length,resistencia);
 const initial=partida(id).open().at(permiso-.001);
 assert(!initial.s.expired);
 const resumed=partida(id==='facil'?'dificil':'facil',structuredClone(initial.s));
 resumed.at(permiso);assert(resumed.s.expired);assert.equal(resumed.g.view(0).difficulty,id);
 const final=partida(id).open().intake(0).intake(1).intake(2).docs().at(30).retire(0)
   .at(65).ship('Q201').cargo('Q201').at(73).relay().at(95).retire(1).at(149).relay()
 if(id==='facil')final.at(130).ship('Q203').cargo('Q203');
 final.at(165).retire(2);
 if(id==='facil')final.at(198).ship('Q204').cargo('Q204');
 final.at(220).relay().at(230);
 const last=final.g.view(final.D()).list[0];
 assert.equal(last.limit,230+a<cierre?'que se vaya':'el cierre');
 final.at(Math.min(230+a,cierre)-.001);assert.equal(final.s.phase,'live');
 final.at(Math.min(230+a,cierre));assert.equal(final.s.phase,230+a<cierre?'close':'lost');
 console.log('OK · '+q.nivel10(config.reglas,id).nombre+' · espera, abandono, golpes, reloj, reanudación y relevo')
}

// El último envío de Costa se atiende en naranjo. Hace falta recuperar las
// cinco estrellas y eso permite jugar el ciclo completo de descarga y atención.
const f=partida('normal');
for(let i=0;i<2;i++){
 f.open().intake(0).intake(1).intake(2).docs().at(30).retire(0);
 if(i===0)f.at(65).ship('Q201').cargo('Q201').at(82).relay().at(95).retire(1);
 else f.at(45).retire(1).at(82).relay().at(95).ship('Q301').cargo('Q301');
 const code=i?'Q302':'Q202';
 f.at(165).retire(2).at(177).relay().at(i?260:230).ship(code).cargo(code).finish();
 assert.equal(f.s.phase,'balance');assert(f.g.view(0).rating<5);
 f.buy('ahorro')
}
f.open().intake(0).intake(1);
assert.equal(f.s.day,2);assert.equal(f.g.view(f.D()).lot,'003');
assert.equal(f.g.view(f.A()).rows.length,2);assert.equal(f.g.view(f.A()).descarga.disponible,false);
f.B(2).doIt(f.D(),'channel','b2',null,null,false);
f.go(f.A(),17.86,5.61).doIt(f.A(),'present').desk();
for(const j of [0,1])f.doIt(f.D(),'draft',null,'L'+(j+1),f.R(j));
f.doIt(f.D(),'record').at(30).retire(0).at(65).ship('Q401').cargo('Q401').at(82).relay().at(94.999);
assert.equal(f.g.view(f.D()).sent,true);assert(!f.s.box.R303);
const saved=structuredClone(f.s);
f.at(95);
const v=f.g.view(f.D());
assert.deepEqual(v.descarga,{enS:95,codigo:'R303',canal:'B3',disponible:true,recibida:false});
assert.equal(v.rows.length,3);assert.equal(v.rows[0].entry,'L1');
assert.equal(v.sent,false);assert.equal(v.delivered,false);assert.equal(v.downloaded,false);
assert.equal(v.list[0].code,'R302');assert.equal(q.consejo(v).target,'b2');
assert(v.events.some(e=>e.kind==='descarga'&&e.code==='R303'));
const later=partida('facil',saved).at(105);
assert.equal(later.s.events.filter(e=>e.kind==='descarga').length,1);
assert.equal(later.s.box.R303.uid,'003-R303');
f.go(f.A(),17.86,5.61).doIt(f.A(),'present',null,null,null,false);
f.intake(2);assert(f.g.view(f.D()).descarga.recibida);
f.retire(1).docs();assert(f.g.compare().every(a=>a.ok));
f.at(165).retire(2).at(177).relay().at(230).ship('Q402').cargo('Q402');
assert.equal(f.s.phase,'close');assert.deepEqual(f.g.tasks(),[]);
assert.equal(f.s.box.Q402.guide.id,'G-003-Q402');assert.equal(f.s.orders.length,5);
assert(f.s.orders.every(o=>o.state==='atendido'));
f.finish();assert.equal(f.s.phase,'balance');assert(f.g.view(1).rating<5);
console.log('OK · Valle 3 · dos tandas, nueva caja al segundo 95 con R302 en fila, lista actualizada, inventario y carga final');
f.buy('ahorro').open().intake(0).intake(1).intake(2).docs();
assert.equal(f.g.view(0).descarga,null);
f.at(30).retire(0).at(45).retire(1).at(82).relay().at(95).ship('Q501').cargo('Q501');
f.at(165).retire(2).at(177).relay().at(230).ship('Q502').cargo('Q502').finish();
assert.equal(f.s.phase,'end');assert.equal(f.g.view(0).rating,5);assert.equal(f.s.history.length,4);
console.log('OK · Cuatro jornadas completas con retraso en Costa, descarga en Valle 3 y cinco estrellas al cerrar Puerto 4');
const names=new Set(),lots=new Set();
for(let i=0;i<50;i++){
 const d=q.jornada10(config,i);names.add(d.nombre);lots.add(d.lote);
 assert.equal(!!d.descarga,i>=2&&i%2===0);
 assert.equal(d.solicitudes.length,5);
 assert(d.solicitudes.every((o,j)=>o.enS<=config.reglas.finAdmisionS&&(!j||o.enS>d.solicitudes[j-1].enS)));
 assert.deepEqual(d.solicitudes.filter(o=>o.tipo==='retiro').map(o=>o.codigo),d.cargaReal)
}
assert.equal(names.size,50);assert.equal(lots.size,50);
console.log('OK · 50 planes deterministas, lotes y nombres únicos, turnos ordenados y alternancia de descarga');
{
 const g=partida('normal').open();
 g.at(74.99);
 const before=g.g.view(0).reviews.length;
 g.at(75);g.at(75.2);
 const bad=g.g.view(0);
 assert.equal(bad.reviews.length,before+1);
 assert(bad.reviews.at(-1).stars<4);assert.equal(bad.reviews.at(-1).code,'');
 g.at(110);
 const left=g.g.view(0);
 assert(left.reviews.some(r=>r.code==='R101'&&r.stars===1));
 assert.deepEqual(left.reviews,g.g.view(1).reviews);
 const resume=partida('dificil',structuredClone(g.s)).g.view(0);
 assert.deepEqual(resume.reviews,left.reviews);assert.equal(resume.rating,left.rating);
 const good=partida('normal').open().intake(0).intake(1).intake(2).docs().at(30).retire(0).at(65).ship('Q201').cargo('Q201').at(75);
 assert.equal(good.g.view(1).reviews.at(-1).stars,5);
 assert(!training.view(0).reviews.length);
 console.log('OK · Opiniones por espera y visita, abandonos, persistencia y sincronización')
}
