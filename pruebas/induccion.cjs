'use strict';
const {sim,QX:q,config}=require('../tools/base.cjs'),assert=require('node:assert/strict');
require('./flujo.js');require('../dist/js/accion.js');
q.centros=config.rutas.map(v=>v.nombreProvisional);
const g=q.partida(config,{solo:true,practice:true,sim}),s=g.state;
const trace=[],seen=new Set();
const f=q.flujo(g,sim,{caminar:true,trace(i,c,r){if(!r.ok)return;for(let n of [0,1]){
 const u=g.view(n),p=q.consejo(u,true),pos=q.rumbo(p,s.players[n]);
 assert(!/undefined|NaN/.test(p.text));
 if(p.target)assert(pos&&Number.isFinite(pos.x+pos.y+pos.z));
 trace.push([c.op,n,p.step,p.target||p.hot]);seen.add(p.step)
}}});
function tip(i,k){
 const v=g.view(i),p=q.consejo(v,true);
 if(k)assert.equal(p.target||p.hot,k,p.step+' · '+p.text);
 return p
}
function aimed(i,k,op){
 tip(i,k);const p=s.players[i],t=q.rumbo(q.consejo(g.view(i),true),p);
 assert(!t.via,JSON.stringify({p,t,k}));
 Object.assign(sim.player,p,{yaw:Math.atan2(p.x-t.x,p.z-t.z),pitch:Math.atan2(t.y-p.y-1.62,Math.hypot(t.x-p.x,t.z-p.z))});
 let asked;
 const choice=q.accion03(sim,g.view(i),c=>asked=c.op,(m)=>asked=m);
 assert(choice,k+' sin interacción');choice.run();
 assert.equal(asked,op,JSON.stringify({p,k,t,choice,asked,op}));
}
const panel=(i,m,w,d)=>q.ayudaPanel(g.view(i),m,w,d);
tip(0,'ficha');f.open();assert.equal(s.phase,'live');f.next(390);
assert.equal(s.t,0);assert(!s.expired);assert(!s.orders.length);
assert.equal(panel(0,'list').code,'close');tip(0,'swap');
f.B(0);aimed(1,'b0','channel');f.doIt(1,'channel','b0');tip(1,'b0');
f.next(2.25);aimed(1,'b0','take');f.doIt(1,'take',null,null,'R101');
f.U(0);aimed(1,'u0','channel');f.doIt(1,'channel','u0');f.next(1.81);tip(1,'swap');
f.L(0);aimed(0,'a0','take');f.doIt(0,'take',null,null,'R101');aimed(0,'L1.5','put');
f.doIt(0,'put','L1.5');tip(0,'list');assert.equal(panel(0,'list').code,'mark:R101:Conforme');
f.doIt(0,'mark',null,'Conforme','R101');f.out(0);tip(0,'D1');f.go(0,17.86,5.61);
assert.equal(panel(0,'D1').code,'present');f.doIt(0,'present');tip(0,'swap');f.desk();aimed(1,'pc','pc');
assert.equal(panel(1,'pc').row,'R101');assert(!panel(1,'pc').text.includes('L1'));
f.doIt(1,'draft',null,'L2','R101').doIt(1,'record');assert.equal(s.orders.length,0);
assert.equal(panel(1,'pc').row,'R101');f.doIt(1,'draft',null,'L1','R101');
assert.equal(panel(1,'pc').code,'record');f.doIt(1,'record');
assert.equal(s.orders.length,1);f.next(400);assert.equal(g.view(1).list[0].level,0);
tip(1,'swap');f.go(0,1.5,5.99);aimed(0,'pc1','win');assert.equal(panel(0,'win',1,-1).code,'call');f.doIt(0,'call',1);
aimed(0,'v1','receipt');f.doIt(0,'read',1,null,'R101');assert(g.view(0).list[0].read);tip(0,'L1.5');
f.pickup(0);aimed(0,'v1','serve');f.deliver(0);
assert.equal(s.orders.length,2);f.go(0,14.04,5.76);
aimed(0,'pc4','win');assert.equal(panel(0,'win',4,-1).code,'call');f.doIt(0,'call',4);aimed(0,'v4','shipment');f.doIt(0,'receive',4,null,'Q201');
f.go(0,15.5,5.81);aimed(0,'peso','put');f.doIt(0,'put','peso');f.go(0,14.08,5.78);
f.next(.86);aimed(0,'pc4','win');assert.equal(panel(0,'win',4,-1).code,'');assert.equal(panel(0,'win',4,0).code,'print');
f.doIt(0,'print',4,0,'Q201');tip(0,'imp4');f.next(1);aimed(0,'imp4','peel');f.doIt(0,'peel',4,null,'Q201');
f.go(0,15.48,5.78);aimed(0,'peso','stick');f.doIt(0,'stick',null,null,'Q201');f.next(.31);
aimed(0,'peso','take');f.doIt(0,'take',null,null,'Q201');f.go(0,14.15,5.78);aimed(0,'v4','serve');f.doIt(0,'serve',4,null,'Q201');
f.L(0);aimed(0,'a0','channel');f.doIt(0,'channel','a0');f.out(0);f.next(1.85);
tip(0,'swap');f.U(0);aimed(1,'u0','take');f.doIt(1,'take',null,null,'Q201');f.B(0);
aimed(1,'b0','channel');f.doIt(1,'channel','b0');f.next(2.3);tip(1,'pie');tip(0,'pie');
f.relay();assert.equal(s.phase,'close');assert.equal(s.swaps,1);tip(f.A(),'D1');f.finish();
assert.equal(s.phase,'end');assert.equal(s.money,0);assert.equal(s.history.length,0);
assert.equal(s.box.R101.loc,'cliente');assert.equal(s.box.Q201.loc,'cargada');
console.log('OK · Inducción a pie, sin límite, error de repisa, corrección, retiro, envío, relevo, camión y firmas · '+seen.size+' indicaciones · '+trace.length+' vistas individuales · '+f.stats().moves+' pasos');
const g2=q.partida(config,{sim,practice:true});assert(!g2.view(1).practice);
const f2=q.flujo(g2,sim);f2.open().intake(0).intake(1).intake(2).docs().at(30).call(0);
const before=q.consejo(g2.view(0),false);f2.at(60);assert.deepEqual(q.consejo(g2.view(0),false),before);
assert(!('level' in g2.view(0).list[0]));assert(!('first' in g2.view(1).rows[0]));
console.log('OK · Campaña normal sin inducción ni filtración del aviso naranjo o la primera repisa');
let min=20,max=0;
for(let t=0;t<48;t+=.25){
 for(let [W,H] of [[1440,900],[844,390],[390,844]]){
   const view=q.vitrina(t,W/H),pos=q.proyectarPista({x:9.65,y:1.77,z:-.42},view,W,H);
   assert(Math.abs(pos.sx-W/2)<.001&&Math.abs(pos.sy-H/2)<.001);min=Math.min(min,view[0][0]);max=Math.max(max,view[0][0]);
   assert(view[0][2]<-4.3&&view[0][2]>-12)
 }
}
assert(min<3.1&&max>16);for(let x of [1,-1])assert.equal(q.proyectarPista({x,y:0,z:1},[[0,0,0],0,0],844,390).dir,x<0?'left':'right');
console.log('OK · 576 encuadres del escaparate, pivote centrado, arco sin cruzar vereda y señal izquierda/derecha para objetivos detrás');
for(const a of [{x:4,y:0,z:6},{x:8.86,y:1.3,z:12},{x:11,y:2.88,z:13},{x:13.5,y:0,z:8.7}]){
 for(const key of ['cierre','ficha','pc','b2','L1.5','a2','D1','lector']){
   const dest=q.sitios[key],t=q.rumbo({target:key,label:key},a);
   assert(!t.via);assert.equal(t.x,dest.x);assert.equal(t.z,dest.z);
   assert.equal(t.label,key);assert(Math.abs(t.y-dest.y)<.21);
 }
}
assert.equal(q.rumbo({hot:'confirm'},{y:0}),null);
console.log('OK · La flecha conserva el destino final a ambos lados de la escalera y en los pasillos');
