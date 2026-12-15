'use strict';
// Intercalar acciones en el mismo instante, incluso al volver a abrir la partida.
const assert=require('node:assert/strict'),run=require('./turno13.cjs');
const {QX:q,config,sim}=require('../tools/base.cjs');
const states={};
run({one:false,days:3,walk:false,checkpoint(name,s){
  if(['sheet','client','partial','balance'].includes(name)&&!states[name])states[name]=structuredClone(s)
}});
const load=state=>q.partida(config,{sim,state:structuredClone(state)});
let g=load(states.client);
const code=g.state.orders.find(o=>o.win===4&&o.out==null).code;
const box=()=>g.state.box[code],player=i=>g.state.players[i];
const go=(i,x,z=5.78,y=0)=>Object.assign(player(i),{x,z,y});
const next=ms=>g.advance(g.state.clock+ms);
function act(i,op,fields={},ok=true){
 const result=g.command(i,{op,k:4,code,...fields});
 assert.equal(result.ok,ok,'J'+(i+1)+' '+op+' · '+result.msg)
}
function aim(i,key){
 q.flujo(g,sim).aim(i,key);Object.assign(sim.player,player(i));
 const action=q.accion03(sim,g.view(i),c=>g.command(i,c));
 assert.equal(action?.kind,key,action?.label);
 assert.equal(action.run().ok,true,action.label)
}
go(1,14.59);
act(1,'receive');act(0,'receive',{},false);
assert.equal(box().loc,'mano1');
go(0,4);act(0,'handoff',{k:'box'},false);
go(0,14.04);Object.assign(sim.player,player(0),{yaw:-Math.PI/2,pitch:Math.atan2(-.4,.55)});
const take=q.accion03(sim,g.view(0),c=>g.command(0,c));
assert.match(take.label,/Recibir caja/);assert(take.run().ok);assert(!take.run().ok);
assert.equal(box().loc,'mano0');
go(0,15.5);act(0,'put',{k:'peso'});next(1000);go(0,14.04);
const at=box().scale.at,x=box().center,weight=box().g===box().declared?'same':'adjust';
act(1,'guideField',{field:'dest',at,x,previous:null});
act(0,'guideField',{field:'dest',at,x:(x+1)%3,previous:null},false);
act(0,'guideField',{field:'weight',at,x:weight,previous:null});
g=load(g.state);
for(const i of [0,1]){
 const scale=g.view(i).boxes.find(b=>b.id===code).scale;
 assert.equal(scale.dest,x);assert.equal(scale.weight,weight)
}
act(0,'print',{x,weight,at});act(1,'print',{x,weight,at},false);next(1200);
go(1,14.08);aim(1,'imp4');act(0,'peel',{},false);
assert.equal(box().guide.loc,'papel1');
go(1,15.48);act(1,'stick');act(0,'stick',{},false);next(500);
go(1,14.54);act(0,'receipt');act(1,'receipt',{},false);
act(1,'handoff',{k:'receipt'});act(0,'serve',{},false);act(1,'serve');act(1,'serve',{},false);
assert(box().receipt&&box().accepted);assert(player(0).receipt===null&&player(1).receipt===null);
go(0,15.48);go(1,15.59);act(0,'take');act(1,'take',{},false);
assert.equal(box().loc,'mano0');
assert.equal(g.state.bill.filter(o=>o.code===code).length,0);
console.log('OK · Caja, datos del pesaje, reconexión, impresión por J1, guía pegada por J2 y recibo único');
g=load(states.partial);
const p=player(0),bundle=p.bundle,pack=g.state.box[bundle.code].pack;
go(1,p.x+.14,p.z);
const action={k:bundle.win,code:bundle.code,x:'pour'};
act(1,'pack',action,false);act(1,'handoff',{k:'bundle',code:bundle.code});
act(0,'pack',action,false);next(800);act(1,'pack',action);act(1,'pack',action,false);
assert.equal(pack.pours.length,6);assert.equal(player(0).bundle,null);
console.log('OK · J2 continúa con la sexta porción de plumavit y J1 no puede duplicarla');
g=load(states.sheet);
const row=g.view(1).rows[0];
go(0,12.125,11.933,2.88);
for(const [op,field,x] of [['draft','entry','Falta'],['mark','mark','Revisar']]){
 const edit={code:row.codigo,previous:row[field],x};
 act(0,op,edit);act(1,op,{...edit,x:row[field]},false);
 assert.equal(g.view(1).rows[0][field],x);act(1,op,{...edit,previous:x,x:row[field]})
}
act(0,'record');assert(g.view(1).shift.ready);
console.log('OK · La tablilla y el PC admiten correcciones compartidas y rechazan ediciones desactualizadas');
g=load(states.balance);
const day=g.state.history[0];
assert.deepEqual(day.wages.map(w=>w.earned),[4750,4750]);
assert.equal(g.view(0).prestige,100);assert.equal(g.view(1).prestige,100);
act(1,'buy',{x:'luz'});assert.equal(g.view(0).prestige,100);
act(0,'buy',{x:'luz'});assert.equal(g.view(1).prestige,40);
assert.equal(g.state.upgrade,'luz');assert.equal(g.state.day,1);
for(const p of g.state.players){assert.equal(p.life.balance,7000);assert.equal(p.life.earned,2250)}
go(0,12);act(0,'punch',{},false);go(0,4.04);act(0,'punch');act(0,'punch',{},false);
assert.equal(g.state.phase,'prep');act(1,'punch');assert.equal(g.state.phase,'live');
act(0,'close',{},false);
console.log('OK · Dos mitades del mismo sueldo, Prestigio común, una mejora y una entrada por persona');
