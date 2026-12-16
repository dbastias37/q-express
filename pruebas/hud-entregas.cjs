'use strict';
const assert=require('node:assert/strict'),run=require('./turno13.cjs');
const {QX:q,config,sim}=require('../tools/base.cjs');

for(const one of [true,false])for(const practice of [false,true]){
 const events=new Map(),bonus=one?1000:500;
 const s=run({one,practice,walk:false,onAction(i,c,result,state){
   // La autoridad conserva solo los últimos 40 eventos y reenvía los recientes.
   for(const e of state.events){
     if(events.has(e.id))continue;
     events.set(e.id,e);
     if(!e.reward)continue;
     const game=q.partida(config,{sim,state:structuredClone(state)});
     for(const player of state.players){
       const view=game.view(player.id);
       assert.deepEqual(view.events.find(v=>v.id===e.id)?.reward,e.reward,'Premio visible para J'+(player.id+1));
     }
   }
   const earned=(4500+(practice?0:state.bill.length*1000))/state.players.length;
   for(const {life} of state.players)assert.equal(life.earned,earned,'Bono de la jornada al ejecutar '+c.op);
 }});
 assert.equal(events.size,s.seq,'Se revisaron todos los eventos de la jornada');
 const all=[...events.values()];
 const paid=all.filter(e=>e.reward!=null);
 assert.equal(paid.length,practice?0:s.orders.length);
 for(const {code,type} of s.orders){
   const delivery=type==='retiro'?'atendido':'cargaCompleta';
   const confirmations=all.filter(e=>e.code===code&&e.kind===delivery);
   assert.equal(confirmations.length,1,code+' · '+delivery);
   if(!practice){
     assert.deepEqual(confirmations[0].reward,{prestige:20,bonus},code);
     assert.deepEqual(s.bill.filter(x=>x.code===code),[{code,value:20}]);
   }
   if(type==='envio')for(const kind of ['recibo','entregaRecibo','atendido']){
     const receipt=all.filter(e=>e.code===code&&e.kind===kind);
     assert.equal(receipt.length,1);
     assert.equal(receipt[0].reward??null,null,'Sin pago al presentar el recibo de '+code);
   }
 }
 assert.equal(s.money,practice?0:100);
 for(const {life} of s.players)assert.equal(life.balance,(practice?4500:9500)/s.players.length);
}
console.log('OK · Un premio por caja, bono personal y prestigio compartido en solitario y dúo. Inducción sin premios.');

require('../dist/js/escena03.js');
require('../dist/js/hud-turno.js');
const turno={phase:'live',clock:60000,shift:{openAt:60000,end:300000},t:0};
function reloj(restan,extra={}){
 const t=turno.shift.end-restan;
 return q.relojHUD({...turno,t,clock:turno.shift.openAt+t,...extra},config.reglas)
}
assert.deepEqual(reloj(300000),{activo:true,valor:'05:00',luz:'sol',pulso:''});
assert.equal(reloj(90001).pulso,'');
assert.deepEqual(reloj(90000),{activo:true,valor:'01:30',luz:'tarde',pulso:'aviso'});
assert.deepEqual(reloj(30000),{activo:true,valor:'00:30',luz:'luna',pulso:'final'});
assert.equal(reloj(1).valor,'00:01');
assert.equal(reloj(-1).valor,'00:00');
assert.equal(reloj(0).pulso,'');
for(const [datos,valor] of [[{phase:'prep'},'07:00'],[{shift:{...turno.shift,morning:true}},'07:00'],
  [{phase:'close'},'Cierre libre'],[{phase:'close',locked:true},'Cerrado'],
  [{practice:true},'Sin reloj'],[{test:{tour:true}},'Sin reloj']]){
 const t=reloj(12000,datos);
 assert.equal(t.activo,false);assert.equal(t.valor,valor);assert.equal(t.pulso,'')
}
console.log('OK · Luz de la escena, tiempo restante, dos pulsos, preparación, práctica y cierre');
