'use strict';
// Ejecuta el código de los paneles y el teclado con un DOM mínimo y la
// misma autoridad local que usa el HTML. No necesita un navegador instalado.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {QX:q,sim,config}=require('../tools/base.cjs'),run=require('./turno13.cjs');
require('../dist/js/escena03.js');
const words=require('../dist/datos/dialogos_es_CL.json'),noop=()=>{},shots={};
run({checkpoint(k,s){if(!shots[k])shots[k]=structuredClone(s)}});
const nodes={},node=k=>nodes[k]??={innerHTML:'',classList:{add:noop,toggle:noop,remove:noop},
 firstElementChild:{},lastElementChild:{},querySelector:()=>null,querySelectorAll:()=>[],
 dataset:{},parentNode:{setAttribute:noop},setAttribute:noop,removeAttribute:noop,appendChild:noop,
 insertAdjacentHTML:noop,replaceChildren:noop,style:{setProperty:noop}};
node('jornadaHUD').querySelector=node;
let game,onView,t=1000;
const ctx={document:{getElementById:node,createElement:()=>({querySelector:node}),addEventListener:noop,body:node('body')},window:{innerWidth:1360,innerHeight:768,PACK:true},
 performance:{now:()=>t},queueMicrotask,QX:{...q,proyectar:()=>({sync:noop,draw:noop}),conexion(opt){
   onView=opt.onView;
   return {id:0,solo:true,step:noop,command(c){
     const r=game.command(0,c);assert(r.ok,r.msg);onView(game.view(0));return r
   }}
 }}};
vm.runInNewContext(fs.readFileSync('dist/js/intranet21.js','utf8'),ctx);
vm.runInNewContext(fs.readFileSync('dist/js/hud-turno.js','utf8'),ctx);
vm.runInNewContext(fs.readFileSync('dist/js/mision.js','utf8'),ctx);
const ui=ctx.QX.misionUI({sim,O:{},avisar:noop,clear:noop,draw:noop,basic:{icon:()=>''},config,words,foley:noop});
function load(k){
 game=q.partida(config,{state:shots[k],sim});
 Object.assign(sim.player,game.state.players[0]);
 onView(game.view(0));ui.close()
}
const click=code=>nodes.desk03.onclick({target:{closest:()=>({dataset:{c:code}})}});
async function play(){
 load('sheet');ui.open('pc');click('xp:menu');
 const panel=()=>nodes.desk03.innerHTML;
 assert.doesNotMatch(panel(),/Atención y guías|xp:abrir:win/);
 click('xp:abrir:win');assert.match(panel(),/Registro de /);
 ui.key({code:'F8',target:{},preventDefault:noop});assert.match(panel(),/Mejoras de la sucursal/);
 click('xp:cerrar');assert.match(panel(),/Registro de /);
 ui.close();
 const station=q.flujo(game,sim);
 station.go(0,q.sitios.pc3.x,5.7).aim(0,'pc3');
 Object.assign(sim.player,game.state.players[0]);onView(game.view(0));
 ui.action().run();ui.update(.5);
 assert.equal(ui.mode,'win');assert.match(panel(),/Imprimir etiqueta/);
 const camera=ui.view(),row=game.view(0).rows[0],key='draft:'+row.codigo+':';
 const tick=()=>new Promise(resolve=>setImmediate(resolve));
 const change=row.entry==='L2'?'L1':'L2';
 click('xp:menu');assert.match(panel(),/xp:abrir:pc/);
 click('xp:abrir:pc');assert.match(panel(),/Registro de /);
 click(key+change);await tick();
 assert.equal(game.view(0).rows[0].entry,change);
 click('xp:menu');click('xp:abrir:intranet');
 assert.match(panel(),/Mejoras de la sucursal/);assert.deepEqual(ui.view(),camera);
 click(key+row.entry);click('call');click('print');
 ui.key({code:'KeyE',target:{},preventDefault:noop});await tick();
 assert.equal(game.view(0).rows[0].entry,change);
 click('xp:barra:win');assert.match(panel(),/Ventanilla 02/);
 click('xp:barra:pc');click(key+row.entry);await tick();
 click('save');await tick();assert(game.view(0).saved);
 click('record');await tick();assert(game.view(0).shift.ready);
 assert.deepEqual(ui.view(),camera);
 click('xp:salir');assert.equal(ui.mode,'');
 console.log('OK · Inicio y barra de tareas, cámara fija, edición, guardado y envío de la planilla desde el mesón');
 const abajo=()=>ui.key({code:'ArrowDown',target:{},preventDefault:noop});
 load('sign');assert.equal(nodes['.qx-hora b'].textContent,'07:00');
 assert.equal(nodes['.qx-estado strong'].textContent,'Cerrado');
 await ui.action().run();assert.equal(game.state.openAt,game.state.clock);
 load('queue');assert.equal(nodes['.qx-estado strong'].textContent,'Atención');
 abajo();assert.match(nodes['.qx-datos'].innerHTML,/●/);
 assert.match(nodes['.qx-datos'].innerHTML,/Atendidos/);
 t+=6100;ui.update(.01);assert.equal(ui.jornada.abierto,false);
 const walk=q.flujo(game,sim);
 walk.go(0,2.43,5.69).aim(0,'pc1');
 Object.assign(sim.player,game.state.players[0]);
 click('call');assert(!game.state.orders.some(v=>v.win));
 ui.action().run();
 assert.equal(ui.mode,'win');assert.match(nodes.desk03.innerHTML,/Llamar siguiente/);
 nodes.desk03.querySelector=k=>k==='[data-c="call"]:not(:disabled)'?{}:null;
 ui.key({code:'KeyE',target:{},preventDefault:noop});
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(ui.mode,'receipt');assert.match(nodes.desk03.innerHTML,/se acerca/);
 assert.match(nodes.desk03.innerHTML,/data-c="read:[^"]+" disabled/);
 ui.key({code:'KeyE',target:{},preventDefault:noop});
 assert.equal(ui.mode,'receipt');
 walk.next(14);onView(game.view(0));ui.update(.6);
 assert.match(nodes.desk03.innerHTML,/id="client13"/);
 const face=(w,W,H)=>q.proyectarPista({x:q.sitios['v'+w].x,y:1.47,z:3.2},ui.view(),W,H);
 const desktop=face(1,1360,768);assert(desktop.x>810&&desktop.x<1020&&!desktop.dir);
 const dims=ctx.window;dims.innerWidth=420;dims.innerHeight=900;
 const vertical=face(1,420,900);assert(Math.abs(vertical.x-210)<1&&vertical.y<310&&!vertical.dir);
 dims.innerWidth=1360;dims.innerHeight=768;
 ui.key({code:'KeyE',target:{},preventDefault:noop});
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(ui.mode,'');assert(game.state.orders.some(v=>v.read));
 console.log('OK · Llamada por E desde el PC, diálogo al llegar y encuadre horizontal y vertical');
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
 // El PC debe reflejar una edición hecha por el otro jugador mientras está abierto.
 run({one:false,walk:false,checkpoint(k,s){if(k==='client'&&!shots.duo)shots.duo=structuredClone(s)}});
 load('duo');game.state.seen={}; // Ruta nueva con su propia secuencia de comandos.
 const route=q.flujo(game,sim),box=game.state.box[o.code];
 route.go(1,14.58,5.78).doIt(1,'receive',4,null,o.code).go(1,15.5,5.78).doIt(1,'put','peso');
 route.next(1);route.go(1,14.58,5.78);
 onView(game.view(0));ui.open('win',4);
 const weight=box.g===box.declared?'same':'adjust';
 click('weight:'+weight);await new Promise(resolve=>setImmediate(resolve));
 assert.equal(game.view(1).boxes.find(b=>b.id===o.code).scale.weight,weight);
 const field={op:'guideField',field:'dest',code:o.code,k:4,x:box.center,at:box.scale.at,previous:null};
 assert(game.command(1,field).ok);onView(game.view(0));
 assert.match(nodes.desk03.innerHTML,new RegExp('data-c="dest:'+box.center+'"[^>]*t10pick|t10pick[^>]*data-c="dest:'+box.center+'"'));
 ui.close();ui.open('win',4);click('print');await new Promise(resolve=>setImmediate(resolve));
 assert.equal(ui.mode,'');assert.equal(box.guide.loc,'imprimiendo');
 route.next(1);route.doIt(1,'peel',4,null,o.code);onView(game.view(0));ui.open('win',4);
 assert.match(nodes.desk03.innerHTML,/Guía en manos de J2/);
 ui.close();abajo();assert.equal(nodes['.qx-prestigio'].textContent,game.view(0).prestige+' Prestigio');
 console.log('OK · El PC abierto recibe la edición de J2, conserva la selección y actualiza la bandeja');
 game=q.partida(config,{sim,one:true,solo:true,test:{day:0,tour:true}});
 const desk=nodes.desk03,fields={'#qxName':{value:'Martina',focus:noop},'#qxPass':{value:'cordillera',focus:noop}};
 desk.querySelector=k=>fields[k]||null;
 const keyPC=code=>ui.key({code,preventDefault:noop,target:{closest:k=>k==='input'}});
 const nav=async k=>{
   assert(desk.innerHTML.includes('data-c="intra:'+k+'"'),k);
   click('intra:'+k);await new Promise(resolve=>setImmediate(resolve))
 };
 for(const w of [1,2,3,4,0]){
   const pc=q.sitios[w?'pc'+w:'pc'],p=game.state.players[0];
   Object.assign(p,{x:pc.x,y:w?0:2.88,z:pc.z+.97});
   Object.assign(sim.player,p);onView(game.view(0));ui.open(w?'win':'pc',w);
   if(w===0)keyPC('F8');else{click('xp:menu');click('xp:abrir:intranet')}
   assert.match(desk.innerHTML,/Iniciar sesión/);assert.match(desk.innerHTML,/xp:barra:intranet/);
   fields['#qxPass'].value='cordillera';
   keyPC('KeyE');keyPC('Enter');await new Promise(resolve=>setImmediate(resolve));
   click('xp:min');assert.doesNotMatch(desk.innerHTML,/qxPortal/);
   click('xp:barra:intranet');
   assert.match(desk.innerHTML,/Sucursal Cordillera/);assert.match(desk.innerHTML,/Martina/);
   for(const tab of ['chart','docs']){await nav(tab);assert.match(desk.innerHTML,/404.*En construcción/)}
   await nav('shop');assert.match(desk.innerHTML,/Balanza digital.*Locker metálico.*Robot de bodega/);
   if(w===0){
     await nav('ask:bot');await nav('shop');assert.equal(game.state.money,900);
     await nav('ask:bot');await nav('buy');assert.equal(game.state.money,520);
     await nav('dispatch');assert.equal(game.state.box['M-01'].loc,'camion');
   }
   await nav('logout');assert.match(desk.innerHTML,/Iniciar sesión/);
   click('xp:cerrar');assert.doesNotMatch(desk.innerHTML,/qxPortal/);ui.close()
 }
 console.log('OK · Intranet de Atención y Despacho, perfil, secciones 404, compra y simulación de entrega');
}
play().catch(e=>{console.error(e);process.exitCode=1});
