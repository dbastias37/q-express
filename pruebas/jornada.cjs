'use strict';
const assert=require('node:assert/strict'),run=require('./inicio.cjs'),{config,QX:q}=require('../tools/base.cjs');
require('../dist/js/accion.js');
const test=(name,fn)=>{const res=fn();console.log('OK · '+name+(res?' · '+JSON.stringify(res):''))};
const start=(walking=false)=>run({caminar:walking}).open().intake(0).intake(1).intake(2);
const first=(bad=false)=>start().docs(bad).at(30).retire(0).at(65).ship('Q201').cargo('Q201').at(90).relay().at(95);
const tail=f=>f.at(182).relay().at(190).retire(2).at(230).ship('Q202').cargo('Q202').finish();
const same=(x,y)=>assert.deepEqual(x,y);
const won=(f,val)=>{let t=f.s.history.at(-1);same([t.points,t.medal,t.net],val);return val};
function campaign(f,option){
 f.docs().at(30).retire(0).at(65).ship('Q201').cargo('Q201').at(89).relay().at(95).retire(1).at(165).retire(2).at(180).relay().at(230).ship('Q202').cargo('Q202').finish();
 same(f.s.money,100);f.buy(option);
 same(f.s.day,1);same(f.s.numbers,true);same(f.s.money,option==='mesa'?10:option==='luz'?40:100);
 f.open().intake(0).intake(1).intake(2).docs();
 let a=f.A();
 if(option==='mesa'){
   for(let n of [0,1]){f.pickup(n);f.doIt(a,'put','M'+(n+1))}
   same(f.s.box.R201.loc,'M1');same(f.s.box.R202.loc,'M2');
   for(let n of [0,1]){f.at(n?45:30).call(n);f.doIt(a,'take',null,null,f.R(n));f.deliver(n)}
 }else{
   f.at(30).call(0);same(f.g.view(a).lit,option==='luz'?['L1']:[]);
   if(option==='luz'){
     f.doIt(f.D(),'draft',null,'L3','R201');same(f.g.view(a).lit,['L3']);
     f.doIt(f.D(),'draft',null,'L1','R201')
   }
   f.pickup(0).deliver(0).at(45).retire(1)
 }
 f.at(87).relay().at(95).ship('Q301').cargo('Q301').at(165).retire(2).at(180).relay().at(230).ship('Q302').cargo('Q302').finish();
 same(f.s.phase,'end');same(f.s.history.length,2);same(f.s.history[1].stats.loaded,2);
 return {...f.stats(),saldo:f.s.money}
}
for(const id of ['mesa','luz','ahorro'])test('Dos jornadas a pie · '+id,()=>campaign(start(true),id));
test('Boleta de retiro · llamada, puesto, distancia, lectura, caja correcta y un solo cobro',()=>{
 const f=start().at(30),a=f.A(),d=f.D(),read={op:'read',k:1,code:'R101'};
 f.go(a,1.5,5.99);
 assert(!f.g.command(a,read).ok);f.doIt(a,'call',1);
 f.go(d,1.5,5.99);assert(!f.g.command(d,read).ok);
 assert(!f.g.command(a,{...read,code:'R102'}).ok);
 f.L(0);assert(!f.g.command(a,read).ok);f.out(0).pickup(0);
 const denied=f.g.command(a,{op:'serve',k:1,code:'R101'});
 assert(!denied.ok);assert.match(denied.msg,/boleta/i);
 same(f.g.view(a).list[0].read,false);same(f.s.box.R101.loc,'mano0');same(f.s.bill.length,0);
 for(let n=0;n<2;n++)assert(f.g.command(a,read).ok);
 same(f.s.events.filter(v=>v.kind==='boleta').length,1);
 same(f.g.view(a).list[0].read,true);f.deliver(0);
 assert(!f.g.command(a,read).ok);same(f.s.bill.length,1);same(f.s.box.R101.first,'L1');
 same(f.g.view(a).rows[0].direct,false);
 f.at(95);same(f.g.view(a).list.find(o=>o.code==='R102').read,false)
});
test('Dos reclamos en la 01 · mostrar la boleta de la caja en mano y leer cada una por separado',()=>{
 const f=tail(first().retire(1)).buy('ahorro').open().intake(0).intake(1).intake(2).docs();
 f.at(84).relay().at(105).pickup(1);
 const a=f.A(),view=()=>f.g.view(a);
 same(view().list.filter(o=>o.red&&o.win===1).map(o=>o.code),['R201','R202']);
 Object.assign(f.sim.player,view().players[a]);
 let popup,command;
 const interact=()=>q.accion03(f.sim,view(),c=>command=c,(...args)=>popup=args).run();
 interact();same(popup,['receipt',1,'R202']);same(command,undefined);
 f.doIt(a,'read',1,null,'R202');interact();same(command,{op:'serve',k:1,code:'R202'});
 assert(f.g.command(a,command).ok);same(view().list.find(o=>o.code==='R201').read,false);
 f.pickup(0).doIt(a,'serve',1,null,'R201',false).call(0).deliver(0);
 same(f.s.bill.map(b=>b.code),['R202','R201'])
});
test('Campaña a pie · R101 directa desde A, R102 y R103 almacenadas, lista, inventario y cierre',()=>{
 const f=run({caminar:true}).open().intake(1).intake(2),a=f.A(),d=f.D();
 f.B(0).doIt(d,'channel','b0').next(2.2).doIt(d,'take',null,null,'R101');
 f.U(0).doIt(d,'channel','u0').next(1.8).desk();
 f.doIt(d,'draft',null,'Directo','R101',false);
 f.at(30).call(0).L(0).doIt(a,'take',null,null,'R101').out(0);
 f.go(a,1.5,5.99).aim(a,'v1').deliver(0);
 const b=f.s.box.R101;
 assert(b.direct&&!b.first&&b.inStore&&b.received);assert(!b.trace.some(([,loc])=>loc.startsWith('L')));
 same(b.loc,'cliente');same(f.s.bill.length,1);
 for(let id of [a,d])assert(f.g.view(id).rows[0].direct);
 f.doIt(a,'mark',null,'Conforme','R101').go(a,17.86,5.61).doIt(a,'present').desk();
 f.doIt(d,'draft',null,'Directo','R102',false);
 for(const [n,value] of ['Directo','L2','L3'].entries())f.doIt(d,'draft',null,value,f.R(n));
 f.doIt(d,'save').doIt(d,'record');assert(f.g.compare().every(row=>row.ok));same(f.s.costs,[]);
 f.at(65).ship('Q201').cargo('Q201').at(90).relay().at(95).retire(1).at(165).retire(2).at(180).relay().at(230).ship('Q202').cargo('Q202').finish();
 same(f.s.phase,'balance');same(f.s.history[0].stats.delivered,3);same(f.s.history[0].claims,0);
 return won(f,[500,'Oro',100])
});
test('R101 · bloqueo por alcance, caja errónea, doble acción y hueco antes de los 230 s',()=>{
 const f=start();f.at(30).call(0).pickup(1);f.doIt(f.A(),'serve',1,null,'R101',false);same(f.s.box.R102.loc,'mano0');
 f.doIt(0,'put','base0');f.pickup(0);
 for(let k=0;k<2;k++)assert(f.g.command(0,{op:'serve',code:'R101',k:1},36000,'entrega').ok);
 same(f.s.bill.length,1);same(f.s.phase,'live');f.doIt(0,'order',null,null,null,false)
});
test('Presión privada 124,999 / 125,000 / 155,000 y rescate a 164 s',()=>{
 const f=first().at(124.999),a=f.A(),d=f.D();
 const before=f.g.view(a).list;same(f.g.view(d).list[0].level,0);
 f.at(125);let va=f.g.view(a),vd=f.g.view(d);same(va.list,before);same(vd.list[0].seconds,30);
 same(vd.events.filter(e=>e.kind==='naranjo').length,1);assert(!JSON.stringify(va).includes('naranjo'));same(f.s.orders[2].at,95000);
 f.at(155);same(f.g.view(a).list[0].red,true);same(f.g.view(d).events.find(e=>e.kind==='rojo').v,2);
 f.call(1).pickup(1).deliver(1,164000);same(f.s.orders[2].points,40);f.at(175);same(f.s.damage,[1]);same(f.s.costs.length,0)
});
test('Empate exacto con golpe a 160 y validación en el instante 105',()=>{
 const f=start().at(30).retire(0).at(65).ship('Q201').cargo('Q201').relay(105000);
 same(f.s.fallCount,0);same(f.s.deadline,210000);f.at(155).call(1).pickup(1).deliver(1,160000);same(f.s.damage.length,0)
});
test('Entrega coincidente con el cierre · Q202 no promete segundos extra',()=>{
 const f=first().retire(1).at(165).retire(2).at(180).relay().at(272).relay().at(290);
 same(f.g.view(f.D()).list[0].seconds,10);same(f.g.view(f.D()).list[0].limit,'el cierre');
 f.ship('Q202','last');same(f.s.phase,'close');f.cargo('Q202').finish();same(f.s.phase,'balance')
});
test('Liquidación 4 verdes + naranjo',()=>won(tail(first().at(125).retire(1)),[470,'Oro',100]));
test('Error repetido y rescate · plata',()=>{
 const f=start().docs(true).at(60).retire(0).at(65).ship('Q201').cargo('Q201').at(90).relay().at(164).retire(1);
 same(f.s.costs.length,1);return won(tail(f),[410,'Plata',90])
});
test('Abandono exacto a 175 · pase original por B2, sin cobro',()=>{
 const f=start().docs(true).at(60).retire(0).at(65).ship('Q201').cargo('Q201').at(90).relay().at(155).call(1).pickup(1);
 f.doIt(f.A(),'serve',1,null,'R102',false,175000);
 same(f.s.costs.length,2);same(f.s.box.R102.pass,'DEV-001-R102');f.cargo('R102');same(f.s.box.R102.loc,'devuelta');
 const res=won(tail(f),[370,'Plata',60]);same(f.s.history[0].stats,{received:3,delivered:2,returned:1,accepted:2,loaded:2,lost:[]});return res
});
test('Dos derrotas terminales con una sola transición y cero medallas',()=>{
 const a=run().open().at(300),b=first().retire(1).at(165).retire(2).at(180).relay().at(300);
 same(a.s.damage.length,6);same(a.s.reason,'ventana');same(b.s.reason,'publico');
 for(const f of [a,b]){
   same(f.s.events.length,1);same(f.s.history.length,0);same(f.s.money,0);
   let before=JSON.stringify(f.s);f.doIt(f.A(),'close',null,null,null,false);f.at(900);same(JSON.stringify(f.s),before)
 }
});
test('Falso 100 % bloqueado · sin recepción ni descarga',()=>{
 const f=run().open();for(let n of [0,1,2])f.doIt(0,'mark',null,'Conforme',f.R(n));
 f.doIt(0,'present',null,null,null,false);f.desk();
 for(let n of [0,1,2])f.doIt(1,'draft',null,'L1',f.R(n));
 f.doIt(1,'record',null,null,null,false);same(f.g.compare().filter(e=>e.ok).length,0);same(f.s.costs.length,0)
});
test('Faltante real, revisar y corregir borrador sin sanción',()=>{
 let cfg=structuredClone(config);cfg.jornadas[0].cargaReal.pop();
 const f=run({config:cfg}).open().intake(0).intake(1);
 f.go(0,17.86,5.61).doIt(0,'mark',null,'Revisar','R103').doIt(0,'present',null,null,null,false);
 f.doIt(0,'mark',null,'Falta','R103').doIt(0,'present').desk();
 f.doIt(1,'draft',null,'L3','R101').doIt(1,'draft',null,'L1','R101').doIt(1,'draft',null,'L2','R102').doIt(1,'draft',null,'Falta','R103').doIt(1,'record');
 f.at(30).retire(0).at(65).ship('Q201').cargo('Q201').at(90).relay().at(95).retire(1).at(180).relay().at(230).ship('Q202').cargo('Q202').finish();
 same(f.s.costs,[]);same(f.s.history[0].max,400)
});
test('Relevo en naranjo con borrador y caja reservada · recuperación 10 s',()=>{
 const f=start().at(65).ship('Q201').desk();
 f.doIt(1,'draft',null,'L3','R103');f.L(0).doIt(0,'channel','a0').out(0).relay();
 same(f.g.view(0).list[0].code,'R101');same(f.g.view(0).list[0].level,1);same(f.s.trip.length,1);same(f.s.draft.R103,'L3');
 f.at(125).relay();same(f.g.view(1).list[0].seconds,30);same(f.g.view(0).list[0].seconds,undefined);
 same(f.s.box.Q201.loc,'u0');
 const h=first().retire(1).at(165).retire(2).at(195);same(h.s.expired,true);
 h.relay();same(h.s.reboot,205000);h.at(204.999);assert(h.s.expired);h.at(205);same(h.s.expired,false);same(h.s.swaps,2)
});
test('Envío abandonado con guía en la mano libera papel y balanza',()=>{
 const f=start().at(30).retire(0).at(65).go(0,14.04,5.76).doIt(0,'call',4).doIt(0,'receive',4,null,'Q201');
 f.go(0,15.5,5.81).doIt(0,'put','peso').at(67).go(0,14.04,5.76).doIt(0,'print',4,0,'Q201').at(69).doIt(0,'peel',4,null,'Q201');
 f.at(145);same(f.s.box.Q201.loc,'anulada');same(f.s.box.Q201.guide,null);same(f.s.costs.length,1)
});
test('Pase sin guardar · se completa al camión, se conserva el reclamo',()=>{
 const f=run().open().intake(0).intake(2).at(30).retire(0).at(65).ship('Q201').cargo('Q201').at(90).relay().B(1).doIt(0,'channel','b1').at(175);
 f.doIt(0,'take',null,null,'R102').doIt(0,'channel','b1').next(2.2);
 f.go(1,17.86,5.61).doIt(1,'mark',null,'Conforme','R102').doIt(1,'present').desk();
 for(const [n,x] of ['L1','Devuelta sin guardar','L3'].entries())f.doIt(0,'draft',null,x,f.R(n));
 f.doIt(0,'record');same(f.g.compare().filter(x=>x.ok).length,3);same(f.s.costs.length,1)
});

test('Relevo con papel, apoyo y recuperación de la misma guía',()=>{
 const f=start().at(30).retire(0).at(65).go(0,14.04,5.76).doIt(0,'call',4).doIt(0,'receive',4,null,'Q201');
 f.go(0,15.5,5.81).doIt(0,'put','peso').at(67).go(0,14.04,5.76).doIt(0,'print',4,0,'Q201').at(69).doIt(0,'peel',4,null,'Q201');
 const id=f.s.box.Q201.guide.id;
 f.go(0,7.08,8.16).doIt(0,'paperDown','apoyo1').relay();
 f.go(1,7.08,8.16).doIt(1,'paperUp','apoyo1',null,'Q201').go(1,15.5,5.81).doIt(1,'stick',null,null,'Q201').next(.31);
 same(f.s.box.Q201.guide.id,id);same(f.s.box.Q201.guide.loc,'pegada')
});
test('Caída durante tránsito, PC bloqueado y restablecimiento sin detener la fila',()=>{
 const f=run().open().at(104).B(0).doIt(1,'channel','b0').at(105);
 f.desk().doIt(1,'draft',null,'L1','R101',false).at(106.2);
 same(f.s.box.R101.loc,'b0');same(f.s.expired,true);same(f.s.trip.length,0);
 f.B(1).doIt(1,'channel','b1',null,null,false).relay().at(116.2);
 same(f.s.box.R101.pass,'DEV-001-R101');same(f.s.expired,false)
});
test('Derrota en Costa conserva el primer balance y la compra',()=>{
 const f=tail(first().retire(1)).buy('luz').open().at(300);
 same(f.s.phase,'lost');same(f.s.money,40);same(f.s.history.length,1);same(f.s.history[0].paid,60);
 same(f.g.command(1,{op:'buy',x:'mesa'}).ok,false);same(f.g.command(0,{op:'close'}).ok,false)
});
test('Tres rescates en rojo y dos verdes · bronce',()=>{
 const f=start().docs().at(90).retire(0).relay().at(125).ship('Q201').cargo('Q201').at(155).retire(1);
 const r=won(tail(f),[320,'Bronce',100]);
 same(f.s.history[0].rescued,['R101','Q201','R102']);return r
});
