// Relojes controlados, sin esperar al camión ni utilizar partidas del usuario.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {QX:q,config,sim}=require('../tools/base.cjs');
const load=(name,ctx)=>vm.runInNewContext(fs.readFileSync('dist/js/'+name+'.js','utf8'),ctx);
const store=new Map(),storage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
function ajustes(){
 const ctx={QX:{},localStorage:storage};load('ajustes',ctx);return ctx.QX.ajustes
}
{
 const a=ajustes();
 assert.equal(a.ui.hideHints,false);
 assert.equal(Object.keys(a.ui.hud).length,8);
 assert(Object.values(a.ui.hud).every(n=>n===100));
 Object.assign(a.ui.hud,{player:150,shift:80,clock:125,reward:500,coach:102,notice:'110',fake:95});
 a.ui.hideHints=true;
 a.levels.mouse=175;a.levels.stick=65;a.levels.music=0;
 assert.equal(a.assign('solo','KeyE','KeyT').swapped,'KeyT');
 assert.equal(a.code('solo','KeyE'),'KeyT');
 assert(a.assign('left','KeyE','Enter').error);
 assert(a.assign('pad','KeyE',9).error);
 assert(a.assign('solo','KeyE','Escape').error);
 a.assign('pad','KeyQ',2);assert(a.save());
 const b=ajustes();
 assert.equal(b.ui.hideHints,true);
 assert.deepEqual({...b.ui.hud},{player:150,shift:80,clock:125,target:100,action:100,coach:100,notice:100,reward:100});
 assert.equal(b.code('pad',2),'KeyQ');assert.equal(b.code('pad',4),'KeyT');
 assert.equal(b.code('solo','KeyT'),'KeyE');
 assert.equal(b.levels.music,0);assert.equal(b.levels.mouse,175);assert.equal(b.levels.stick,65);
 b.restore('solo');assert.equal(b.code('solo','KeyE'),'KeyE');
 assert.equal(b.ui.hideHints,true);
 b.ui.hideHints=false;assert(b.save());assert.equal(ajustes().ui.hideHints,false);
 console.log('OK · Teclas y botones persistentes, intercambio, conflictos de dúo y controles reservados')
}
{
 for(const opt of [{one:true,solo:true},{},{solo:true,one:true,practice:true},{duoPractice:true},
   {solo:true,one:true,test:{day:0,power:true}},{solo:true,one:true,test:{day:3,tour:true}}]){
   const game=q.partida(config,{sim,apagones:true,...opt});
   const s=game.state,orig=structuredClone(s);
   if(s.phase==='prep')for(const p of s.players)assert(game.command(p.id,{op:'punch'}).ok);
   game.advance(7000);
   s.money=9001;s.players[0].life.balance=0;s.players[0].life.stress=95;
   if(s.facility)s.facility.sessions=[{i:0}];
   if(s.samples)s.samples.ocho=2;
   assert(game.restart());assert(game.restart());
   assert.equal(s.phase,orig.phase);assert.equal(s.clock,0);assert.equal(s.attempt,orig.attempt+2);
   assert.deepEqual(s.players,orig.players);assert.deepEqual(s.samples,orig.samples);
   assert.equal(s.money,orig.money);assert.deepEqual(s.plan16,orig.plan16);
   assert.deepEqual(s.box,orig.box);assert.deepEqual(s.history,orig.history);
   assert.deepEqual(s.facility,orig.facility);assert.equal(game.view(0).attempt,s.attempt);
   assert.equal(game.command(0,{op:'punch',attempt:orig.attempt}).ok,false);
   s.phase='balance';assert.equal(game.restart(),false)
 }
 console.log('OK · Inicio del mismo día sin cobros, sueldos ni entregas duplicados. Práctica, corte, tour y campaña')
}
async function local(){
 let tick,t=1000,view;
 const ctx={QX:{...q},localStorage:storage,sessionStorage:storage,Date:{now:()=>t},
   setInterval:fn=>{tick=fn},clearInterval(){},addEventListener(){},removeEventListener(){}};
 load('conexion',ctx);
 const c=ctx.QX.conexion({sim,config,onView:v=>view=v});
 await c.local(.5);assert((await c.command({op:'punch'})).ok);
 t+=4000;tick();c.pause(true);assert.equal(view.clock,2000);
 t+=82000;tick();assert.equal(view.clock,2000);
 assert.equal((await c.command({op:'order'})).ok,false);
 c.pause(false);t+=1000;tick();assert.equal(view.clock,2500);
 c.pause(true);assert(c.restart());assert.equal(view.phase,'prep');assert.equal(view.clock,0);
 const saved=JSON.parse(store.get('qx17:individual')).s;
 assert.equal(saved.clock,0);assert.equal(saved.attempt,2);assert.equal(saved.players[0].punched,false);
 console.log('OK · Se congela el reloj individual al 50 %, se reanuda sin saltos y se guarda el nuevo intento')
}
function online(){
 const {motor}=require('../tools/autoridad.cjs');
 let t=1000,serial=0;
 const {init,api,advance}=motor({sim,config,secret:()=>String(++serial),now:()=>t,save(){},mundo:()=>({QX:q,sim})});
 const room=init('ABCDEF'),s=room.game.state;
 const auth=['create','join'].map(type=>api(room,{type}));
 const sync=(i,fields={})=>api(room,{type:'sync',session:auth[i].session,token:auth[i].token,
   day:s.day,attempt:s.attempt,steps:[],...fields});
 for(const i of [0,1])assert(sync(i,{action:{op:'punch',day:0,attempt:1},id:'in'}).result.ok);
 t+=300;sync(0,{pause:true});t+=300;sync(1);assert.equal(s.clock,600);
 assert(sync(1,{pause:true}).view.pausedTogether);
 t+=1200;advance(room,t);assert.equal(s.clock,600);
 sync(0);t+=100;sync(1);assert.equal(s.clock,700);
 const request={pause:true,restart:true};
 sync(0,request);assert(sync(1).view.restartRequested);assert.equal(s.attempt,1);
 sync(0);assert(!sync(1).view.restartRequested);
 sync(0,request);sync(1,{pause:true});t+=6200;advance(room,t);
 assert.equal(s.clock,1900);sync(1,request);assert.equal(s.attempt,1);
 sync(0,request);assert.equal(s.attempt,2);assert.equal(s.phase,'prep');assert.equal(s.clock,0);
 assert(s.players.every(p=>!p.punched));assert(sync(1,{...request,attempt:1}).correct);
 assert.equal(s.attempt,2);assert.equal(sync(0,{action:{op:'restart',day:0,attempt:2},id:'direct'}).result.ok,false);
 console.log('OK · Sala online, voto cancelado, desconexión, pausa de ambos y reinicio por consenso una sola vez')
}
local().then(online).catch(e=>{console.error(e);process.exitCode=1});
