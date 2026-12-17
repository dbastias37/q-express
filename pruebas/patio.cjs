'use strict';
const assert=require('node:assert/strict');
const {QX:q,sim,config}=require('../tools/base.cjs');
require('../dist/js/accion.js');
const yard=q.patio,game=q.partida(config,{sim,solo:true,one:true,test:{day:0,patio:true}});
const state=game.state,p=state.players[0];
function approach(x,y,z,m){
 Object.assign(p,{x,y,z,yaw:Math.atan2(x-m.x,z-m.z),pitch:Math.atan2(m.y-y-1.62,Math.hypot(m.x-x,m.z-z))});
 Object.assign(sim.player,p)
}
const command=(op,data={},ok=true)=>{
 const r=game.command(0,{op,...data});assert.equal(r.ok,ok,op+' · '+r.msg);return r
};
const slot=(k,height=yard.slots[k].y)=>{
 const m=yard.slots[k];approach(yard.x,yard.deck,m.z+.23,{...m,y:height+.12})
};
approach(yard.x,.61,13.20,yard.latch);
const open=q.accion03(sim,game.view(0),c=>command(c.op,c),()=>{});
assert.match(open.label,/Abrir puertas del camión/);open.run();
const cargo=game.view(0).cargo;assert(cargo.length>=3);
const v=cargo[0];slot(v.k);command('desestibar',{k:v.k,code:v.id});assert.equal(state.box[v.id].loc,'mano0');
slot(48);command('estibar',{k:48});
const w=cargo.find(a=>a.id!==v.id&&a.size<=v.size);slot(w.k);command('desestibar',{k:w.k,code:w.id});slot(48);command('estibar',{k:48});
assert.equal(state.box[w.id].alturaEstiba,yard.deck+q.tamanos[v.size][2]);
command('desestibar',{k:48,code:v.id},false);
command('desestibar',{k:48,code:w.id});
const b=state.box[w.id],idx=+b.channel[1]-1,m=yard.channel(idx);
approach(21.49,0,m.z,m);const waiting=Object.values(state.box).find(o=>o.loc==='t'+idx);
command('bocaPatio',{k:idx},false);assert.equal(b.loc,'mano0');
slot(49);command('estibar',{k:49});
approach(21.45,0,m.z,m);command('take',{code:waiting.id});slot(8);command('estibar',{k:8});
assert.equal(waiting.loc,'cargada');const payment=state.bill.length;
command('desestibar',{k:8,code:waiting.id});slot(12);command('estibar',{k:12});assert.equal(state.bill.length,payment);
slot(49);command('desestibar',{k:49,code:b.id});approach(21.45,0,m.z,m);command('bocaPatio',{k:idx});
game.advance(state.trip[0].until);assert.equal(b.loc,'b'+idx);assert(b.received);
const saved=JSON.parse(JSON.stringify(state));
const resumed=q.partida(config,{sim,state:saved});assert.deepEqual(resumed.view(0).cargo,game.view(0).cargo);
const D=q.planta.porche[3],X=yard.scanner;
for(const side of [-1,1]){
 const prev={x:X+side*.34,z:D+1.16};
 assert(yard.crossing(prev,X+side*.28,prev.z));
 assert(!yard.crossing(prev,X+side*.40,prev.z));
}
approach(20.30,0,5.60,q.sitios.D1);assert(!q.aMano(sim,p,q.sitios.D1));
assert.equal(yard.support(yard.x,11.5),yard.deck);
console.log('OK · Acceso desde bodega, D1 separado, carga manual, repisas, apilado estable, canal B y guardado.');
