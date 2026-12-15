'use strict';
// Campaña actual. Usar el controlador 3D, las estaciones y el reloj del juego.
const assert=require('node:assert/strict'),{QX:q,config,sim}=require('../tools/base.cjs');
require('./flujo.js');require('../dist/js/accion.js');require('../dist/js/pantallas10.js');
function checkPeople(people){
 assert.equal(new Set(people.map(p=>p.style)).size,people.length);
 const seats=people.filter(p=>p.seat!=null).map(p=>p.seat);
 assert.equal(new Set(seats).size,seats.length);
 for(const p of people)for(const b of people)if(p!==b){
   assert(Math.hypot(p.x-b.x,p.z-b.z)>=.829,'Dos personas ocuparon el mismo espacio')
 }
}
function run({one=true,practice=false,days=1,walk=true,checkpoint=()=>{},onAction=()=>{},capture={},difficulty='normal'}={}){
 const g=q.partida(config,{solo:true,sim,one,practice,difficulty}),s=g.state;
 const A=()=>one?0:s.players.find(v=>v.role==='A').id,D=()=>one?0:1-A();
 const f=q.flujo(g,sim,{caminar:walk,onTime:capture.onTime,step(i,p){capture.step?.(i,p);g.advance(s.clock+17);checkPeople(s.people)},trace(i,c,result){
   onAction(i,c,result,s);capture.trace?.(i,c,result);
   const view=g.view(i),hint=q.consejo(view,one);
   assert(!/undefined|NaN/.test(hint.text),hint.text)
 }});
 const go=(i,...points)=>points.forEach(([x,z])=>f.go(i,x,z));
 const cmd=(i,...args)=>f.doIt(i,...args);
 const stage=(name,i=A())=>checkpoint(name,s,i);
 const up=()=>{
   go(D(),[8.85,5.78],[8.85,14.29],[11.04,14.27],[12.32,13.21]);
   assert.equal(g.view(D()).players[D()].role,'D')
 };
 const down=()=>go(D(),[12.32,13.21],[11.12,14.27],[8.85,14.26],[8.85,5.78]);
 function viaSign(){
   go(A(),[3.6,5.78]);
   if(!s.doors.personal){cmd(A(),'door','personal',true);sim.scene.puertas.find(d=>d.id==='personal').open=true;for(let j=0;j<54;j++)sim.tick()}
   go(A(),[3.60,1.83],[15.30,1.83]);f.aim(A(),'cartel');
   Object.assign(sim.player,s.players[A()]);const act=q.accion03(sim,g.view(A()),()=>{});
   assert.equal(act?.kind,'cartel')
 }
 const back=()=>go(A(),[3.60,1.83],[3.6,5.78]);
 function waitFor(test,sec=20){
   for(let i=0;!test()&&i<sec*10;i++){f.next(.1);checkPeople(s.people)}
   assert(test(),JSON.stringify({t:s.t,phase:s.phase,people:s.people}))
 }
 const restore=()=>q.partida(config,{state:structuredClone(s),sim});
 for(let day=0;day<days;day++){
   if(!one&&!s.players[0].role)cmd(0,'role',null,'A');
   for(const p of s.players){cmd(p.id,'punch');cmd(p.id,'ready')}
   assert.equal(s.truck,'entrando');f.next(6.01);
   go(A(),[17.86,5.61]);cmd(A(),'order');
   viaSign();cmd(A(),'open',null,null,null,false);back();
   const rows=g.view(A()).rows;
   assert.equal(rows.length,practice?1:q.volumen13(day).retiros);
   const shelves={};
   if(!one)up();
   for(const [j,row] of rows.entries()){
     if(one)up();
     const code=row.codigo,n=s.box[code].center;
     f.B(n);cmd(D(),'channel','b'+n);f.next(2.21);cmd(D(),'take',null,null,code);
     f.U(n);cmd(D(),'channel','u'+n);f.next(1.81);
     if(one)down();
     f.L(n);cmd(A(),'take',null,null,code);
     const slot='L'+(n+1)+'.'+[5,6,4,7,9,10,8,11][Math.floor(j/3)];
     shelves[code]=slot;cmd(A(),'put',slot);cmd(A(),'mark',null,'Conforme',code);f.out(n)
   }
   f.next(360);assert.equal(s.t,0);assert.equal(s.orders.length,0);assert(!s.expired);
   go(A(),[17.86,5.61]);cmd(A(),'present');if(one)up();f.desk();
   for(const row of rows)cmd(D(),'draft',null,shelves[row.codigo].split('.')[0],row.codigo);
   stage('sheet',D());cmd(D(),'record');assert(g.view(A()).shift.ready);
   if(one)down();
   viaSign();stage('sign');cmd(A(),'open');stage('open');assert.equal(s.orders.length,1);
   assert(!g.command(A(),{op:'lock'}).ok);f.next(1.3);stage('front');back();
   if(!practice&&day===0&&one){
     f.next(108);assert.equal(s.damage.length,0);assert(s.orders.every(o=>o.state==='fila'));
     assert(s.people.every(p=>p.step==='sentado'));stage('queue');
     assert.deepEqual(restore().view(0),g.view(0))
   }
   const plan=q.plan13(config,day,q.nivel10(config.reglas,difficulty),practice);
   for(const [j,job] of plan.solicitudes.entries()){
     const code=job.codigo,shipment=job.tipo==='envio',w=shipment?4:1;
     const order=()=>s.orders.find(o=>o.code===code);
     waitFor(order,25);
     if(!one&&!practice&&s.t+32000>s.deadline){f.relay();assert(!s.expired)}
     go(A(),[w===1?1.5:14.04,5.78]);f.aim(A(),'bot'+w);
     Object.assign(sim.player,s.players[A()]);
     assert.doesNotMatch(q.accion03(sim,g.view(A()),()=>{})?.label||'',/Llamar/);
     f.aim(A(),'pc'+w);Object.assign(sim.player,s.players[A()]);
     let screen=null;
     const pc=q.accion03(sim,g.view(A()),()=>assert.fail('Llamada fuera del PC'),(k,i)=>{screen=[k,i]});
     assert.equal(pc?.kind,'pc'+w);pc.run();assert.deepEqual(screen,['win',w]);assert(!order().win);
     cmd(A(),'call',w);cmd(A(),'call',w);
     assert.equal(order().win,w);assert.equal(s.orders.filter(o=>o.win===w&&o.out==null).length,1);
     if(!shipment)cmd(A(),'read',1,null,code);
     waitFor(()=>g.view(A()).list.find(o=>o.code===code)?.arrived);
     if(!shipment){
       const n=s.box[code].center;
       f.L(n);cmd(A(),'take',null,null,code);f.out(n);
       go(A(),[1.50,5.78]);cmd(A(),'serve',1,null,code);
       if(practice&&one){
         // Las muestras reales de ambas tiendas se cubren en modos09.
         assert.equal(s.orders.length,1);s.samples.ocho=0;s.samples.dopamine=9;f.next(1)
       }
     }else{
       const b=s.box[code],n=b.center;
       stage('client');cmd(A(),'receipt',w,null,code,false);
       if(b.pack)require('./embalar14.cjs')({s,g,f,i:A(),code,w,stage});
       else cmd(A(),'receive',w,null,code);
       go(A(),[15.5,5.81]);cmd(A(),'put','peso');f.next(.87);
       go(A(),[14.04,5.78]);cmd(A(),'print',4,n,code);f.next(1);cmd(A(),'peel',4,null,code);
       go(A(),[15.48,5.78]);cmd(A(),'stick',null,null,code);f.next(.35);cmd(A(),'take',null,null,code,false);
       go(A(),[14.04,5.78]);f.aim(A(),'pc4');stage('emit');cmd(A(),'serve',w,null,code,false);
       cmd(A(),'receipt',w,null,code);cmd(A(),'receipt',w,null,code,false);f.aim(A(),'v4');stage('paper');
       assert.deepEqual(restore().view(A()).players[A()].receipt,s.players[A()].receipt);
       assert(!b.accepted);assert.equal(b.loc,'peso');
       Object.assign(sim.player,s.players[A()]);assert.match(q.accion03(sim,g.view(A()),()=>{})?.label||'',/Entregar recibo/);
       cmd(A(),'serve',w,null,code);assert(b.accepted&&b.receipt&&!s.players[A()].receipt);stage('gave');
       assert.equal(b.loc,'peso');assert(!s.bill.some(v=>v.code===code));
       f.next(1.2);go(A(),[15.48,5.78]);cmd(A(),'take',null,null,code);
       f.L(n);cmd(A(),'channel','a'+n);f.out(n);f.next(1.81);if(one)up();
       f.U(n);cmd(D(),'take',null,null,code);f.B(n);cmd(D(),'channel','b'+n);f.next(2.21);
       if(one)down();assert.equal(b.loc,'cargada');
       if(b.pack)assert(g.view(A()).audit.packed.some(x=>x.code===code&&x.status==='Cargada'))
     }
     checkPeople(s.people)
   }
   if(!one&&practice)f.relay();
   assert.equal(s.phase,'close');assert.deepEqual(g.tasks(),[]);assert.equal(s.truck,'listo');
   if(day%2===1){go(A(),[17.86,5.61]);cmd(A(),'release');f.next(6.1)}
   waitFor(()=>!s.people.length);viaSign();stage('endSign');cmd(A(),'lock');assert(s.locked);
   if(day%2===0){
     assert.equal(s.truck,'listo');cmd(A(),'close',null,null,null,false);
     back();go(A(),[17.86,5.61]);cmd(A(),'release');f.next(6.1)
   }
   // Ni el cartel ni D1 sirven para marcar la salida.
   assert.equal(q.consejo(g.view(A()),one).target,'ficha');
   cmd(A(),'close',null,null,null,false);
   if(day%2)back();
   go(A(),[4.04,5.78]);
   if(!one){down();go(D(),[4.96,5.78])}
   stage('huella');
   for(const p of s.players){
     f.aim(p.id,'ficha');Object.assign(sim.player,p);
     const action=q.accion03(sim,g.view(p.id),c=>cmd(p.id,c.op));
     assert.equal(action?.kind,'ficha');assert.equal(action.label,'Marcar salida');
     action.run();
     if(s.phase==='close'){
       assert.notEqual(q.accion03(sim,g.view(p.id),()=>{})?.kind,'ficha');
       cmd(p.id,'close',null,null,null,false)
     }
   }
   if(practice){assert.equal(s.phase,'end');assert.equal(s.t,0);assert.equal(s.money,0);continue}
   assert.equal(s.phase,'balance');assert.equal(s.history[day].bill.length,plan.solicitudes.length);stage('balance');
   assert.equal(s.history[day].stats.loaded,q.volumen13(day).envios);assert.equal(s.history[day].claims,0);
   console.log('OK · Día',day+1,one?'individual':'dúo',s.history[day].stats,'Atención',s.t/1000,'s',f.stats());
   if(day+1<days)for(const p of s.players)cmd(p.id,'buy',null,'ahorro')
 }
 return s
}
module.exports=run;
if(require.main===module){
 for(let day=0;day<60;day++)for(const level of config.reglas.dificultades){
   const plan=q.planTurnos(config,day,level),{retiros,total}=q.volumen13(day);
   assert.equal(plan.cargaReal.length,retiros);assert(day===0||total>q.volumen13(day-1).total);assert.equal(new Set(plan.solicitudes.map(d=>d.codigo)).size,total);
   assert(plan.solicitudes.every((d,j,l)=>/^(VAP|SCL|CCP)-\d{2,}$/.test(d.codigo)&&(!j||d.enS>l[j-1].enS)));
   assert(plan.solicitudes.at(-1).enS<plan.duracion)
 }
 run({days:3});run({one:false,days:2});run({practice:true});run({one:false,practice:true});
 console.log('OK · 180 planes y prácticas de 1 y 2 jugadores')
}
