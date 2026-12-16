// El gesto afecta al dibujo de cada operador. No es una operación de la sucursal.
'use strict';
const assert=require('node:assert/strict');
const {sim,config,QX:q}=require('../tools/base.cjs');
const {motor}=require('../tools/autoridad.cjs');
for(const name of ['escena03','meson14','figuras22','dividida19'])require('../dist/js/'+name+'.js');
const kinds=Object.keys(q.gestos.duration);
assert.deepEqual(kinds,['saludo','no','apuntar','estres','risa']);
const emote=kind=>({op:'emote',kind});
let t=1200;
const now=()=>t,make=opts=>q.partida(config,{sim,nowMs:now,apagones:true,...opts});
{
 const g=make({solo:true,one:true}),s=g.state,snapshot=structuredClone(s);
 for(const k of [null,0,{},'constructor','otro','__proto__'])assert(!g.command(0,emote(k)).ok);
 assert(!g.command(1,emote('saludo')).ok);
 assert(!g.command(0,{...emote('no'),attempt:88}).ok);
 for(const kind of kinds){
   assert(g.command(0,emote(kind)).ok);
   assert(!g.command(0,emote(kind)).ok);
   const O={frame:0},player=q.gestos.playback(O);
   player.sync(g.view(0),true);assert.equal(player.pose(0).w,0);
   O.frame=39.5;assert.equal(player.pose(0).w,1);
   const sample=player.pose(0).t;
   t+=300;player.sync(g.view(0),false);
   assert.equal(player.pose(0).t,sample);
   O.frame=q.gestos.duration[kind]*60+1;
   assert.equal(player.pose(0),null);
   t+=3000;assert.equal(g.view(0).emotes,undefined)
 }
 assert.deepEqual(s,snapshot);
 const b=Object.values(s.box)[0],p=s.players[0];
 for(const [obj,key,val] of [[p,'plan',true],[p,'label16','P'],[p,'bundle',{what:'tape'}],
   [p,'receipt',{code:'R'}],[p.life,'held',{key:6}],[b,'loc','mano0'],[b,'guide',{loc:'papel0'}],
   [s,'handOff',{i:0,at:0}],[s,'flip',{i:0,at:0}],[s.power.boards[0],'user',0],
   [s,'phase','balance'],[s,'phase','lost']]){
   const old=obj[key];obj[key]=val;
   assert(!g.command(0,emote('saludo')).ok,key);obj[key]=old
 }
 assert(g.command(0,emote('risa')).ok);
 assert(!make({state:structuredClone(s)}).view(0).emotes);
 b.loc='mano0';assert(!g.view(0).emotes);b.loc='camion';assert(!g.view(0).emotes);
 console.log('OK · Cinco gestos, interpolación, manos ocupadas, reanudación y guardado sin cambios')
}
{
 const seats=[0,1].map(i=>({i,sim:i?{player:{}}:sim,receive(v){this.v=v}}));
 const run=q.dividida19.session({qx:q,config,seats,now,onSave(){},onMove(){},difficulty:'normal'});
 assert(run.command(0,emote('saludo')).ok);
 assert(run.command(1,emote('no')).ok);
 t+=520;run.tick();assert.deepEqual(seats[0].v.emotes,seats[1].v.emotes);
 run.pause(true);t+=5300;run.pause(false);run.tick();
 assert.equal(seats[1].v.emotes[0].age,.52);
 assert(run.command(0,{op:'punch'}).ok);assert(run.command(1,{op:'punch'}).ok);
 t+=3000;run.tick();assert(!seats[0].v.emotes);
 console.log('OK · Gestos simultáneos en pantalla dividida y pausa sin perder los movimientos')
}
{
 let id=0;
 const rooms=motor({config,sim,secret:()=>String(++id),now,save(){}}),room=rooms.init('GESTOS');
 const [a,b]=['create','join'].map(type=>rooms.api(room,{type}));
 const send=(who,opts={})=>rooms.api(room,{type:'sync',session:who.session,token:who.token,day:0,attempt:1,...opts});
 const act={action:{...emote('apuntar'),i:1,day:0},id:'test1'};
 assert(send(a,act).result.ok);t+=230;
 assert(send(a,act).result.ok);
 const v=send(b).view;
 assert.equal(v.emotes[0].age,.23);assert.equal(v.emotes[1],null);
 assert.equal(v.emotes[0].kind,'apuntar');
 assert(!send(b,{action:{...emote('trampa'),day:0},id:'test2'}).result.ok);
 t+=2500;assert(!send(b).view.emotes);
 console.log('OK · Sala online, identidad del emisor, duplicados, validación y caducidad')
}
{
 const g=make(),s=g.state;
 sim.scene.actores=q.construir().actores;
 const O=q.operar(sim,undefined,undefined,true),proj=q.proyectar(O,sim,config.reglas);
 const a=O.actors,fr={intersectsSphere:()=>true};
 Object.assign(s.players[0],{x:7,z:8,yaw:0,pitch:-.21});
 Object.assign(s.players[1],{x:7,z:6,yaw:Math.PI,pitch:-.24});
 Object.assign(sim.player,s.players[0]);
 function frame(){
   proj.sync(g.view(0));O.tick();O.view(sim.camera(),sim.player.yaw,sim.player.pitch);proj.draw();
   const frame=q.figuras22.prepare(sim.scene,sim.camera(),fr);
   for(const m of frame.streams)assert(m.v.subarray(0,m.count*14).every(Number.isFinite));
   return frame
 }
 for(const kind of kinds){
   for(const i of [0,1])assert(g.command(i,emote(kind)).ok);
   t+=820;const f=frame();
   assert.equal(a.colega.npc22.emote.kind,kind);
   assert.equal(sim.scene.emote.kind,kind);
   assert(f.streams.some(v=>v.hand&&v.count));
   for(const bone of sim.scene.actores)if(bone.key?.startsWith('publico'))assert(!bone.npc22?.emote);
   t+=3200;frame();assert(!a.colega.npc22.emote&&!sim.scene.emote)
 }
 for(const i of [0,1])assert(g.command(i,emote('estres')).ok);
 t+=550;frame();
 const b=Object.values(s.box)[0];b.loc='mano0';
 frame();assert(!sim.scene.emote&&a.colega.npc22.emote);assert.equal(O.hand.code,b.id);
 b.loc='mano1';frame();assert(!a.colega.npc22.emote);assert(a.colega.npc22.manos[1]&&a.colega.npc22.manos[-1]);
 console.log('OK · Cinco poses en ambas vistas, guantes, clientes sin gestos y prioridad de la caja')
}
{
 // Los gestos de la llamada usan el mismo reloj de pose, sin comandos de jugador.
 require('../dist/js/vero.js');
 const llamada=require('../dist/datos/dialogos_es_CL.json').escenas.find(s=>s.id==='llamada');
 const {paginas,gestos}=llamada;
 assert.equal(paginas.length,gestos.length);
 assert.deepEqual(new Set(gestos.map(([k])=>k)),new Set(kinds));
 for(const [i,text] of paginas.entries()){
   const [kind,clave]=gestos[i],g=q.vero.guion(text,gestos[i]);
   assert(text.includes(clave));assert.equal(g.gesto,kind);
   assert.equal(g.letras(0),1);assert.equal(g.letras(g.duracion),text.length);
   assert(Math.abs(g.letras(g.inicio)-text.indexOf(clave))<6);
   assert(g.inicio+q.gestos.duration[kind]<g.duracion+1.8);
   assert(!q.gestos.samplePose(kind,-.1));assert(!q.gestos.samplePose(kind,q.gestos.duration[kind]));
   assert.equal(q.gestos.samplePose(kind,.87).w,1);
 }
 const guion=q.vero.guion('Hola. Vero');
 assert.equal(guion.letras(.17),guion.letras(.38));
 console.log('OK · Cinco gestos de Vero sincronizados con sus frases y pausa al llegar al punto')
}
{
 // El retrato debe entregar al mismo modelo el tiempo real y el estado de
 // conversación, incluso si se muestra todo el texto en el primer cuadro.
 const vm=require('node:vm'),fs=require('node:fs');
 const src=fs.readFileSync(require.resolve('../dist/js/vero.js'),'utf8');
 function registrar(texto,instantaneo){
   const poses=[],host={replaceChildren(c){this.firstChild=c}};
   const ctx={createImageData:()=>({data:[]}),putImageData(){}};
   const document={createElement:()=>({getContext:k=>k==='2d'?ctx:null})};
   const QX={gestos:q.gestos,figuras22:{prepare({actores}){
     const p=actores[0].npc22;
     assert.equal(p.voz,undefined);
     poses.push([p.time,p.talk,p.look,p.pitch,p.r])
   },raster(){}}};
   vm.runInNewContext(src,{document,QX});
   for(let i=0;i<=90;i++){
     QX.vero.dibujar(host,{t:i/30,hablando:i>=3&&i<78,texto,n:instantaneo?texto.length:i+1})
   }
   return poses
 }
 const poses=registrar('pa, po. '.repeat(15),false);
 assert.deepEqual(poses,registrar('Hola',true));
 assert.equal(poses.length,91);
 assert(poses.every(([time],i)=>Math.abs(time-i/30)<1e-6));
 assert(poses.slice(10,77).every(([,talk])=>talk===1));
 assert.equal(poses.at(-1)[1],0);
 console.log('OK · Conversación de Vero a 1× con escritura progresiva e instantánea')
}
