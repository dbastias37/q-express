'use strict';
const assert=require('node:assert/strict'),{QX:q,config,sim}=require('../tools/base.cjs');
require('./flujo.js');

// La misma orden física en las dos vistas, incluso al reanudar desde disco.
for(const one of [true,false]){
 const g=q.partida(config,{sim,solo:true,one,practice:true}),f=q.flujo(g,sim);
 const owner=n=>{
   assert.equal(g.state.boardOwner,n);
   for(const p of g.state.players)assert.equal(g.view(p.id).boardOwner,n)
 };
 function cmd(i,op,ok=true,fields={}){
   const result=g.command(i,{op,...fields});
   assert.equal(result.ok,ok,op+' · J'+(i+1)+' · '+result.msg)
 }
 const D1=i=>f.go(i,17.86,5.61);
 owner(null);cmd(0,'boardTake',false);f.open();owner(0);
 const code=g.view(0).rows[0].codigo;
 const mark={code,x:'Conforme',boardOwner:0,previous:null};
 cmd(0,'present',false,{boardOwner:0});owner(0);
 if(!one){
   cmd(1,'boardPass',false);
   f.go(1,17.06,5.61);
   cmd(1,'order',false);cmd(1,'boardTake',false);cmd(1,'boardPut',false);
   cmd(1,'mark',false,mark);cmd(1,'mark',false,{...mark,boardOwner:1});
   cmd(1,'boardPass');owner(1);cmd(1,'boardPass',false);
   cmd(0,'mark',false,mark);cmd(0,'boardPass');owner(0)
 }
 // La mano libre retira y transporta la caja, y permite marcarla en tránsito.
 f.B(0).doIt(f.D(),'channel','b0').next(2.21).doIt(f.D(),'take',null,null,code);
 f.U(0).doIt(f.D(),'channel','u0').next(1.81);
 f.L(0).doIt(0,'take',null,null,code);
 cmd(0,'mark',true,mark);cmd(0,'mark',false,mark);owner(0);
 assert.equal(g.state.box[code].loc,'mano0');
 cmd(0,'present',false,{boardOwner:0});cmd(0,'boardPut',false);owner(0);
 const saved=structuredClone(g.state),reload=()=>q.partida(config,{sim,state:structuredClone(saved)});
 assert.equal(reload().view(0).boardOwner,0);
 delete saved.boardOwner;
 const old=reload();
 assert.equal(old.view(0).boardOwner,null);
 assert.equal(old.view(0).rows[0].mark,'Conforme');
 f.doIt(0,'put','L1.5').out(0);
 D1(0);cmd(0,'boardPut');owner(null);assert(!g.view(0).delivered);
 cmd(0,'mark',false,{...mark,previous:'Conforme',x:'Falta'});
 const i=f.D();
 D1(i);cmd(i,'boardTake');owner(i);
 assert.equal(g.view(i).rows[0].mark,'Conforme');
 if(!one)cmd(0,'present',false,{boardOwner:0});
 cmd(i,'present',true,{boardOwner:i});owner(null);
 cmd(i,'present',false,{boardOwner:i});assert.equal(g.state.logbook.length,1);
 assert.equal(g.view(i).rows[0].ack,'Conforme');
 f.desk().doIt(i,'draft',null,'L1',code).doIt(i,'record');
 assert(g.view(i).shift.ready);
 D1(i);cmd(i,'boardTake');assert(!g.view(i).shift.ready);
 cmd(i,'boardPut');assert(g.view(i).shift.ready);
 // Simular el cierre con la guía conciliada, pero aún en la mano.
 const closing=q.partida(config,{sim,state:{...structuredClone(g.state),phase:'close'}});
 closing.state.box[code].loc='cliente';
 assert.deepEqual(closing.tasks(),[]);
 assert(closing.command(i,{op:'boardTake'}).ok);
 assert(!closing.command(0,{op:'release'}).ok);
 assert(closing.command(i,{op:'boardPut'}).ok);
 assert(closing.command(0,{op:'release'}).ok);
 assert(!closing.command(i,{op:'boardTake'}).ok);
 assert.equal(closing.view(i).boardOwner,null);
 cmd(i,'boardTake');assert(g.restart());owner(null);assert(!g.view(i).order);
 console.log('OK · Tablilla en '+(one?'individual':'dúo')+' · retiro, mano libre, acuse único, corrección y reinicio')
}
