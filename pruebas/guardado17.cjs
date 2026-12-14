'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {mundo}=require('../tools/sedes.cjs');
const {sim,QX:q,config}=mundo(0);
const use=dir=>{
 const get=k=>JSON.parse(fs.readFileSync(dir+'/'+k+'.json'));
 // Una sesión de la v15 conserva su lote. Los cierres históricos son
 // de personas que nunca jugaron en los recintos nuevos.
 const old={...config,version:15};
 const s=q.partida(old,{sim,solo:true,one:true}).state;
 let local={},tab={'qx9:individual':JSON.stringify({s,player:0})},view;
 const store=object=>({getItem:k=>object[k]||null,setItem:(k,v)=>{object[k]=v}});
 const env={QX:q,sessionStorage:store(tab),localStorage:store(local),addEventListener(){},removeEventListener(){},setInterval(){},clearInterval(){},Date,URL};
 vm.runInNewContext(fs.readFileSync(require.resolve('../dist/js/conexion.js'),'utf8'),env);
 const connect=()=>q.conexion({sim,config,onView:v=>{view=v},onError:msg=>{throw Error(msg)}});
 const load=JSON.parse(tab['qx9:individual']);
 const c=connect();c.local(1,true);
 assert.equal(view.lot,s.plan16?.lote||q.plan15(config,0,config.reglas.dificultades[1]).lote);
 assert.equal(JSON.parse(local['qx17:individual']).s.edition,15);
 assert.deepEqual(JSON.parse(local['qx16:original']),load);c.stop();
 const oldHist=get('0-balance').history[0];
 for(const n of [0,1,4,6,7,9,24]){
    const data=get('0-balance');data.edition=15;delete data.plan16;data.day=Math.max(n-1,0);
    data.history=Array.from({length:n},(_,i)=>({...oldHist,edition:15,lot:String(i+1).padStart(3,'0')}));
    data.history.unshift({...oldHist,lot:'000',practice:true,edition:15});
    const g=q.partida(config,{sim,state:data});
    assert(g.command(0,{op:'buy',x:'ahorro'}).ok);assert.equal(data.day,Math.min(7,n));assert.equal(data.history.length,n+1);
    assert(data.migrated);assert.equal(g.view(0).camp.dia,n>=7?1:n+1);assert.equal(g.view(0).scene,+(n>=7));
    const next=q.partida(config,{sim,state:structuredClone(data)});
    assert.equal(next.view(0).day,data.day)
 }
 // Simular historial persistente, campaña nueva, respaldo y visitas aisladas.
 for(const k of Object.keys(local))delete local[k];
 delete tab['qx9:individual'];
 local['qx3:historial:ensayo']=JSON.stringify([{...oldHist,edition:15},{...oldHist,lot:'000',edition:15},{...oldHist,edition:15,wages:[{},{}]}]);
 const c2=connect();c2.local(1,true);assert.equal(view.day,1);assert.equal(view.shift.arrivals,6);c2.stop();
 const original=local['qx17:individual'],backup=local['qx17:cierre'];assert(backup);
 for(const {day,tour} of [{day:0,tour:true},{day:4,tour:false}]){
   const visit=connect();visit.local(1,false,false,true,'normal',null,{day,tour});visit.stop();
   assert.equal(view.day,day);assert.equal(local['qx17:individual'],original);assert.equal(local['qx17:cierre'],backup)
 }
 const training=connect();training.local(1,false,true,true);assert(view.practice);training.stop();
 assert.equal(local['qx17:individual'],original);
 local['qx17:individual']='{';
 assert.equal(connect().campaign.day,1);
 const v16=get('20-balance');
 v16.edition=16;v16.completed16=true;
 const original16=JSON.stringify({s:v16,version:16,player:0});
 local['qx16:individual']=original16;delete local['qx17:individual'];delete local['qx17:cierre'];
 const sede=mundo(2);
 vm.runInNewContext(fs.readFileSync(require.resolve('../dist/js/conexion.js'),'utf8'),{...env,QX:sede.QX});
 const migrated=sede.QX.conexion({sim:sede.sim,config,onView:v=>{view=v},onError:msg=>{throw Error(msg)}});
 migrated.local(1,true);
 assert.equal(view.day,20);assert(!view.completed17);assert.equal(view.phase,'balance');
 const resumed=sede.QX.partida(config,{sim:sede.sim,state:JSON.parse(local['qx17:individual']).s});
 assert(resumed.command(0,{op:'buy',x:'ahorro'}).ok);
 assert.equal(resumed.view(0).scene,3);assert.equal(resumed.state.day,21);
 assert.equal(local['qx16:individual'],original16);migrated.stop();
 const b=get('0-balance'),test=q.partida(config,{sim,state:b}),h=b.history.at(-1);
 h.medal='Bronce';const before=structuredClone(b);
 assert(test.command(0,{op:'medal16'}).ok);assert(b.mejorando);assert.equal(b.phase,'prep');
 // Punto de control de la misma jornada, inmediatamente anterior a firmar.
 Object.assign(b,get('0-firma'),{mejorando:true});
 assert(test.command(0,{op:'close'}).ok);
 assert.equal(b.history.at(-1).mejor,'Oro');assert.equal(b.history.length,1);
 assert.equal(b.money,before.money);assert.deepEqual(b.reviews,before.reviews);
 assert.deepEqual(b.players,before.players);assert.equal(b.mejorando,undefined);
 console.log('OK · Migración de la v15 y la v16, respaldo, práctica aislada y mejora de medalla sin duplicar pagos')
};
module.exports=use;
if(require.main===module)use(process.env.QX_EVIDENCIA||'evidencia')
