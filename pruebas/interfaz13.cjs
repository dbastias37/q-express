'use strict';
// Ejecuta el código de los paneles y el teclado con un DOM mínimo y la
// misma autoridad local que usa el HTML. No necesita un navegador instalado.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {QX:q,sim,config}=require('../tools/base.cjs'),run=require('./turno13.cjs');
const words=require('../dist/datos/dialogos_es_CL.json'),noop=()=>{},shots={};
run({checkpoint(k,s){if(!shots[k])shots[k]=structuredClone(s)}});
const nodes={},node=k=>nodes[k]??={innerHTML:'',classList:{add:noop,toggle:noop,remove:noop},
 firstElementChild:{},lastElementChild:{},querySelector:()=>null,querySelectorAll:()=>[],
 insertAdjacentHTML:noop,replaceChildren:noop,style:{setProperty:noop}};
let game,onView,t=1000;
const ctx={document:{getElementById:node,body:node('body')},window:{innerWidth:1360,innerHeight:768,PACK:true},
 performance:{now:()=>t},queueMicrotask,QX:{...q,proyectar:()=>({sync:noop,draw:noop}),conexion(opt){
   onView=opt.onView;
   return {id:0,solo:true,step:noop,command(c){
     const r=game.command(0,c);assert(r.ok,r.msg);onView(game.view(0));return r
   }}
 }}};
vm.runInNewContext(fs.readFileSync('dist/js/mision.js','utf8'),ctx);
const ui=ctx.QX.misionUI({sim,O:{},avisar:noop,clear:noop,draw:noop,basic:{icon:()=>''},config,words,foley:noop});
function load(k){
 game=q.partida(config,{state:shots[k],sim});
 Object.assign(sim.player,game.state.players[0]);
 onView(game.view(0));ui.close()
}
const click=code=>nodes.desk03.onclick({target:{closest:()=>({dataset:{c:code}})}});
async function play(){
 load('sign');assert.match(nodes.ui03.innerHTML,/07:00/);
 await ui.action().run();assert.equal(game.state.openAt,game.state.clock);
 load('queue');assert.match(nodes.ui03.innerHTML,/●/);
 load('client');
 const o=game.view(0).list.find(o=>o.win===4);
 ui.open('shipment',4,o.code);
 assert.match(nodes.desk03.innerHTML,/id="client13"/);
 t+=180;ui.update(.18);const typed=nodes.client13.firstElementChild.textContent;
 assert(typed.length>1&&typed.length<o.person.text.length);
 load('emit');ui.open('win',4);
 assert(nodes.desk03.innerHTML.includes('data-c="emit:'+o.code+'"'));
 click('emit:'+o.code);await new Promise(resolve=>setImmediate(resolve));
 assert.equal(ui.mode,'');assert.equal(game.state.players[0].receipt.code,o.code);
 assert(nodes.ui03.innerHTML.includes('Recibo '+o.code));
 Object.assign(sim.player,shots.paper.players[0]);
 assert.match(ui.action().label,/Entregar recibo/);await ui.action().run();
 t+=960;ui.update(.96);
 assert.match(nodes.ui03.innerHTML,/id="thanks13"/);
 assert.match(nodes.thanks13.firstElementChild.textContent,/gracias/i);
 assert.equal(game.state.box[o.code].loc,'peso');
 assert(!game.state.players[0].receipt);
 load('endSign');await ui.action().run();assert(game.state.locked);
 for(const el of [nodes.desk03,nodes.ui03,nodes.critical])assert.doesNotMatch(el.innerHTML,/undefined|NaN/);
 console.log('OK · Cartel, turnos sentados, texto progresivo, botón Emitir recibo, entrega con E y despedida')
}
play().catch(e=>{console.error(e);process.exitCode=1});
