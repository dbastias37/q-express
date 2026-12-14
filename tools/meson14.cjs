// El ejemplo parte de una campaña real. Conserva tiempos, fila, dinero e
// inventario. Solo se fijan los objetos de la primera solicitud y la vista.
'use strict';
const run=require('../pruebas/turno13.cjs'),{QX:q}=require('./base.cjs');
let sample;
run({days:3,checkpoint(name,s){
 if(sample||s.day!==2||name!=='client')return;
 const state=structuredClone(s),o=state.orders.find(o=>o.win===4&&o.out==null);
 const b=state.box[o.code];
 state.packPlan[0]={items:['figura','estuche'],phrase:0};
 b.pack=q.embalaje.create(state.packPlan[0]);
 b.g=b.declared=b.pack.tare+b.pack.net;
 Object.assign(state.players[0],{x:13.28,z:5.64,yaw:.053,pitch:-.205});
 state.seen={};state.speed=1;
 sample={state,win:o.win,code:o.code}
}});
if(!sample)throw Error('Falta la primera solicitud de embalaje');
process.stdout.write('\n'+JSON.stringify(sample)+'\n');
