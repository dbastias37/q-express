'use strict';
// Recorridos sin teletransporte con la velocidad y las colisiones del controlador real.
const assert=require('node:assert/strict'),{QX:q,sim,config}=require('../tools/base.cjs');
require('./flujo.js');require('../dist/js/accion.js');q.centros=config.rutas.map(v=>v.nombreProvisional);
function individual(practice,{guardar=false,tarde=false,difficulty='normal'}={}){
 const g=q.partida(config,{solo:true,one:true,difficulty,speed:practice?1:.5,practice,sim}),s=g.state;
 let time=0;
 const hint=(key)=>{
   let v=g.view(0),c=q.consejo(v,true);assert(v.one);assert.equal(v.players.length,1);
   assert(!/Tab\b|relevo|compañero|undefined|NaN/.test(c.text),JSON.stringify(c));
   if(key)assert.equal(c.target||c.hot,key,c.step+' · '+c.text);
   if(c.target)assert(q.rumbo(c,s.players[0]))
 };
 const f=q.flujo(g,sim,{caminar:true,trace(i,c,r){if(r.ok&&['live','close','prep'].includes(s.phase))hint()},
   step(){time=Math.max(s.clock,time)+1000*s.speed/60;g.advance(time)}});
 const go=(x,z)=>f.go(0,x,z),cmd=(op,k,x,code)=>f.doIt(0,op,k,x,code);
 function up(){
   go(8.85,5.78);go(8.85,14.29);
   if(s.phase==='prep'){
     f.aim(0,'lector');hint('lector');cmd('validate');
     for(let j=0;j<54;j++)sim.tick();
   }
   go(11.04,14.27);go(12.32,13.21);
   assert.equal(g.view(0).players[0].role,'D')
 }
 function down(){
   go(12.32,13.21);go(11.12,14.27);go(8.85,14.26);go(8.85,5.78);
   assert.equal(g.view(0).players[0].role,'A')
 }
 function load(code){
   const n=s.box[code].center;
   f.L(n);cmd('channel','a'+n);f.out(n);f.next(1.81);if(practice)hint('u'+n);
   up();f.U(n);cmd('take',null,null,code);f.B(n);cmd('channel','b'+n);f.next(2.21);down();
 }
 function tour(toyFirst){
   const p=s.players[0],l=p.life,T=q.tienda,before=l.balance;
   const route=points=>points.forEach(([x,z])=>go(x,z));
   const shop=(k,data,ok=true)=>{
     const result=g.command(0,{op:'shop',k,...data});
     assert.equal(result.ok,ok,k+' · '+result.msg);
     assert.equal(l.balance,before);assert.equal(l.spent,0)
   };
   function door(id){
     cmd('door',id,true);
     // La puerta física tarda unos cuadros en permitir el paso del operario.
     const leaf=sim.scene.puertas.find(d=>d.id===id);leaf.open=true;
     for(let j=0;j<55;j++)sim.tick()
   }
   const aim=(pitch,yaw=0)=>Object.assign(p,{pitch,yaw});
   const road=[[3.6,5.71],[3.6,2.24],[3.6,1.54],[16.85,1.54],[16.85,-1.65],[16.65,-6.1],[16.65,-14.81]];
   function drink(){
     const id=toyFirst?2:0;
     route([[16.65,-17.16],[16.65,-19.87],[T.bays[id].x,-20.615]]);
     aim(-.22);assert.equal(T.aim(sim,p),id);shop('buy',{id});
     assert.equal(g.view(0).samples.ocho,id);
     const key=l.held.key;
     shop('use',{key});assert(l.held.empty);
     route([[16.65,-19.87],[16.65,-17.16],[17.28,-16.83],[19.32,-16.48],[19.86,-16.24]]);
     aim(-.67,-Math.PI/2);shop('discard',{key});assert(!l.held);
     route([[19.32,-16.48],[17.28,-16.83],[16.65,-17.16],[16.65,-19.87],[T.bays[1].x,-20.615]]);
     aim(-.22);assert.equal(T.aim(sim,p),1);shop('buy',{id:1},false);assert(!l.held);
     route([[16.65,-19.87],[16.65,-17.16],[16.65,-14.81]])
   }
   function toy(){
     const id=toyFirst?14:13;
     route([[5.88,-14.81],[5.88,-19.91],[T.catalogo[id].x,-19.91]]);
     aim(-.188);assert.equal(T.aim(sim,p),id);shop('buy',{id});assert.equal(g.view(0).samples.dopamine,id);
     const key=l.held.key;
     shop('use',{key});shop('use',{key});shop('equip',{key:0});assert(!l.held);assert.equal(l.pocket[0].id,id);
     go(T.catalogo[12].x,-19.91);aim(-.188);assert.equal(T.aim(sim,p),12);shop('buy',{id:12},false);assert(!l.held);
     route([[5.88,-19.91],[5.88,-14.81],[16.65,-14.81]])
   }
   assert.deepEqual(g.view(0).samples,{ocho:null,dopamine:null});
   go(...road[0]);door('personal');route(road.slice(1,4));door('entrada');route(road.slice(4));
   if(toyFirst){toy();drink()}else{
     drink();hint('dopamine');assert.equal(s.orders.length,1);
     toy()
   }
   route(road.slice(0,-1).reverse());
   assert.deepEqual(g.view(0).samples,{ocho:toyFirst?2:0,dopamine:toyFirst?14:13});
   assert.equal(s.t,0);assert.equal(s.money,0)
 }
 for(let day=0;day<(practice?1:2);day++){
   time=0;hint('ficha');assert(!g.command(1,{op:'punch'}).ok);
   if(!practice)assert.equal(g.view(0).samples,undefined);
   if(practice&&guardar){tour(true);go(4.04,5.87);hint('ficha')}
   cmd('punch');cmd('ready');hint('lector');
   up();hint('D1');assert(!g.command(0,{op:'meet'}).ok);
   down();go(17.86,5.61);f.at(6.1);cmd('order');hint('b0');
   up();
   const lanes=practice?[0]:[0,1,2];
   for(const n of lanes){
     f.B(n);cmd('channel','b'+n);f.next(2.21);cmd('take',null,null,f.R(n));f.U(n);cmd('channel','u'+n);f.next(1.81)
   }
   if(practice){
     assert.equal(s.orders.length,1);assert.equal(s.orders[0].code,'R101');
     hint('pc1')
   }
   down();
   if(practice){
     go(1.5,5.99);f.aim(0,'pc1');cmd('call',1);hint('v1');f.aim(0,'v1');
     Object.assign(sim.player,s.players[0]);
     let pop;
     q.accion03(sim,g.view(0),c=>cmd(c.op,c.k,c.x,c.code),(...args)=>pop=args).run();
     assert.deepEqual(pop,['receipt',1,'R101']);
     assert.equal(g.view(0).list[0].read,false);
     cmd('read',1,null,'R101');hint('a0');assert(g.view(0).list[0].read)
   }
   for(const n of lanes){
     f.L(n);cmd('take',null,null,f.R(n));
     if(!practice||guardar)cmd('put','L'+(n+1)+'.5');
     f.out(n);
     if(practice){
       if(guardar){hint('L1.5');f.pickup(n)}else go(1.5,5.99);
       hint('v1');f.aim(0,'v1');f.deliver(n);
       if(!guardar){hint('ocho');if(!tarde)tour(false)}
       hint(tarde?'ocho':'list');
       assert.equal(s.orders.length,1);assert.equal(s.box.R101.loc,'cliente');
       const row=g.view(0).rows[0];assert.equal(row.direct,!guardar);assert.equal(row.first,guardar?'L1':undefined);
       if(!guardar)assert.equal(row.entry,'Directo')
     }
     cmd('mark',null,'Conforme',f.R(n))
   }
   go(17.86,5.61);cmd('present');if(practice)hint(tarde?'ocho':'pc');
   up();f.desk();
   for(const n of lanes)cmd('draft',null,practice&&!guardar?'Directo':'L'+(n+1),f.R(n));
   cmd('record');down();
   if(tarde){
     // Con el inventario correcto y el retiro hecho faltan las dos visitas.
     f.next(480);assert.equal(s.orders.length,1);hint('ocho');tour(false)
   }
   if(practice){
     f.next(480);assert.equal(s.t,0);assert.equal(s.orders.length,2);assert.equal(s.orders[1].code,'Q201');
     assert.deepEqual(g.view(0).differences,[]);assert.equal(s.costs.length,0)
   }
   if(practice)hint('pc4');
   const plan=practice?config.jornadas[0].solicitudes.slice(1,2):q.planTurnos(config,day,q.nivel10(config.reglas,difficulty)).solicitudes;
   for(const req of plan){
     if(!practice)f.at(req.enS);
     if(req.tipo==='retiro')f.retire(+req.codigo.at(-1)-1);
     else{f.ship(req.codigo);load(req.codigo)}
   }
   assert.equal(s.phase,'close');hint('D1');assert.equal(s.swaps,0);assert.equal(s.fallCount,0);
   go(17.86,5.61);cmd('release');f.next(6.1);assert.equal(g.view(0).locked,false);
   hint('cierre');assert(!g.command(0,{op:'lock'}).ok);assert(!g.command(0,{op:'close'}).ok);
   go(4.49,5.83);f.aim(0,'cierre');Object.assign(sim.player,s.players[0]);
   const action=q.accion03(sim,g.view(0),c=>cmd(c.op));
   assert.equal(action?.kind,'cierre');action.run();assert.equal(g.view(0).locked,true);
   hint('ficha');f.aim(0,'ficha');cmd('close');
   if(!practice){
     const h=s.history.at(-1);assert.equal(h.wages.length,1);assert.equal(h.stats.loaded,difficulty==='facil'?4:2);assert.equal(h.audit.adjusted.length,difficulty==='facil'?2:1);assert.equal(h.stats.delivered,3);assert.equal(h.claims,0);
     if(!day){assert.equal(s.phase,'balance');cmd('buy',null,'mesa');assert.equal(s.day,1);assert.equal(s.upgrade,'mesa')}
   }else{
     assert.equal(s.history.length,0);assert.equal(s.money,0);assert.equal(s.t,0);
     assert(s.closed[0]);assert.equal(s.orders.length,2);assert(s.orders.every(o=>o.state==='atendido'));
     assert.equal(s.box.Q201.loc,'cargada');assert.equal(g.view(0).reviews.length,0)
   }
 }
 assert.equal(s.phase,'end');
 console.log('OK · '+(practice?'Ronda individual sin reloj, boleta y '+(guardar?'retiro desde repisa':'entrega directa')+' · muestras gratis '+(guardar?'antes de fichar':tarde?'tras el inventario':'tras el retiro'):'Campaña individual '+difficulty+' · Cordillera y Costa')+' · una tarjeta, ambos pisos, cierre y una firma, '+f.stats().moves+' pasos')
}
individual(true);individual(true,{guardar:true});individual(true,{tarde:true});individual(false);individual(false,{difficulty:'facil'});
