'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {mundo}=require('../tools/sedes.cjs');
const btn=(k,t,cl,off)=>'<button data-c="'+k+'"'+(off?' disabled':'')+'>'+t+'</button>';
for(let i=0;i<6;i++){
 const {QX:q,sim,config}=mundo(i);
 for(const mod of ['accion','escritorio','pantallas10']){
   Function('QX',fs.readFileSync('dist/js/'+mod+'.js','utf8'))(q)
 }
 const g=q.partida(config,{solo:true,one:true,sim,test:{day:i*7,tour:true}});
 const p=g.state.players[0],at=(x,z,y=0)=>Object.assign(p,{x,z,y});
 const send=(op,k,ok=true,extra={})=>{
   const r=g.command(0,{op,k,...extra});
   assert.equal(r.ok,ok,q.local.nombre+' · '+op+' · '+k+' · '+r.msg)
 };
 function openPC(k){
   const id='pc'+(k||''),target=q.sitios[id];
   const x=k?Math.min(target.x,18.38):12.125,y=k?0:2.88,z=k?5.61:11.933;
   at(x,z,y);
   p.yaw=Math.atan2(x-target.x,z-target.z);
   p.pitch=Math.atan2(target.y-y-1.62,Math.hypot(x-target.x,z-target.z));
   Object.assign(sim.player,p);
   let desktop;
   const action=q.accion03(sim,g.view(0),assert.fail,(mode,n=0)=>{
     assert.equal(mode,k?'win':'pc');assert.equal(n,k);desktop=q.sesionPC(n)
   });
   assert.equal(action?.kind,id);action.run();
   return desktop
 }
 function screen(desktop,win){
   const out=q.terminal10({s:g.view(0),desktop,config,win,dest:-1,weight:'',btn,esc:String,icon:()=>''});
   assert.match(out,/class="xpStart"/);
   assert.doesNotMatch(out,/undefined|NaN/);
   return out
 }
 at(q.sitios.pc1.x,5.61);
 send('save',1,false);
 at(17.86,5.61);send('order');
 const code=g.view(0).rows[0].codigo;
 const up=openPC(0);
 for(let k=1;k<=q.local.ventanas;k++){
   const d=openPC(k),show=()=>screen(d,k);
   assert.equal(d.active,'win');
   assert(show().includes('Ventanilla '+q.numero(k)));
   assert.match(show(),/Imprimir etiqueta/);
   assert.match(show(),/Balanza /);
   d.command('xp:menu');
   for(const id of ['win','pc','intranet'])assert(show().includes('data-c="xp:abrir:'+id+'"'));
   d.command('xp:abrir:pc');assert(!d.menu);
   assert.match(show(),/Inventario de Despacho/);
   assert(show().includes('Registro de '+code));
   const entry=k%2?'L1':'L2';
   send('draft',k,true,{code,x:entry});
   send('save',k);send('record',k,false); // Aún no se entrega la lista en D1.
   assert(screen(up,0).includes('value="'+entry+'" selected'));
   assert.equal(up.active,'pc');
   const before=structuredClone(g.state);
   d.command('xp:abrir:intranet');
   const net=show();
   assert(net.includes(q.local.nombre)&&net.includes(g.view(0).prestige+' pts'));
   for(const m of config.mejoras)assert(net.includes(m.nombre));
   assert.doesNotMatch(net,/data-c="buy:|data-c="print"/);
   assert.deepEqual(g.state,before);
   d.command('xp:tam');assert.match(show(),/xpSmall/);
   d.command('xp:min');assert.equal(d.active,'pc');
   d.command('xp:barra:pc');assert.equal(d.active,'win');
   d.command('xp:min');assert.match(show(),/xpShortcuts/);
   d.command('xp:barra:intranet');assert.equal(d.active,'intranet');
   d.command('xp:cerrar');assert.doesNotMatch(show(),/xp:barra:intranet/);
   d.command('xp:abrir:pc');assert.match(show(),/Borrador guardado/);
   d.command('xp:barra:win');assert(show().includes('Ventanilla '+q.numero(k)));
   assert.equal(d.command('xp:salir'),'exit')
 }
 send('save',0,false);send('save',q.local.ventanas+1,false);
 send('save',1,false); // Desde el último equipo no se puede usar el primero.
 at(12.125,11.933,2.88);
 up.command('xp:menu');
 assert.doesNotMatch(screen(up,0),/Atención y guías|xp:abrir:win/);
 up.command('xp:abrir:win');up.command('xp:barra:win');assert.equal(up.active,'pc');
 up.command('xp:abrir:intranet');assert.match(screen(up,0),/Prestigio/);
 up.command('xp:cerrar');up.command('xp:min');assert.doesNotMatch(screen(up,0),/xp:abrir:win/);
 up.command('xp:barra:pc');assert.equal(up.command('xp:cerrar'),'exit');
 send('draft',0,true,{code,x:'L1'});send('save',null);
 for(const op of ['call','print','guideField','receipt'])send(op,1,false,{code});
 at(2,2);
 send('save',0,false);send('save',1,false);
 console.log('OK · '+q.local.nombre+' · '+q.local.ventanas+' PC de atención y 1 de Despacho · accesos, planilla e Intranet')
}
