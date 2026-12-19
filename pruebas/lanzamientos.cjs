// La física y los cobros se prueban contra la autoridad real de la jornada.
'use strict';
const assert=require('node:assert/strict');
const {QX:q,sim,config}=require('../tools/base.cjs');
const run=require('./turno13.cjs');
for(const f of ['render','escena03','meson14','equipo21','manual-contenido'])require('../dist/js/'+f+'.js');
const T=q.tiro,ok=r=>assert(r.ok,r.msg);
function turno(pitch=.15){
 const g=q.partida(config,{sim}),s=g.state,[p,r]=s.players,b=Object.values(s.box)[0];
 s.phase='live';Object.assign(b,{loc:'mano0',g:2000,size:1,fragil:false});
 Object.assign(p,{x:6.4,z:10,y:0,yaw:0,pitch});
 Object.assign(r,{x:6.4,z:6,y:0,yaw:Math.PI,pitch:0});
 const lanzar=(fuerza=.67,key)=>g.command(0,{op:'lanzar',code:b.id,fuerza},s.clock,key);
 const atrapar=t=>g.command(1,{op:'atrapar',code:b.id},t);
 return {g,s,p,r,b,lanzar,atrapar}
}
// Separar el reloj de la escena de las respuestas de red. El primer
// fotograma parte de las manos y una vista anterior no debe rebobinarlo.
function prediccion(stride,owner,delay){
 const {g,s,b,p,r}=turno(.12);
 if(owner){const a={...p};Object.assign(p,r,{id:0});Object.assign(r,a,{id:1});b.loc='mano1'}
 const me=s.players[owner],peer=s.players[1-owner];peer.x=12;
 const scene={...sim.scene,actores:q.construir().actores};
 const local={...sim,player:{...sim.player,...me},scene};
 const O=q.operar(local,undefined,undefined,true),rig=q.proyectar(O,local,config.reglas);
 const view=[[me.x,1.62,me.z],me.yaw,me.pitch];
 const draw=()=>{O.view(...view);rig.draw(view)};
 const sync=v=>{v.online=[true,true];rig.sync(v,true)};
 sync(g.view(owner));draw();
 const held=O.hand,v=O.actors['c'+held.j],old=g.view(owner);
 const c={op:'lanzar',code:b.id,fuerza:.65};
 const initial=v.tz,energy=me.life.energy;
 const cancel=rig.release(c);assert.equal(typeof cancel,'function');
 draw();assert.equal(v.tz,initial);
 assert.equal(b.loc,'mano'+owner);assert.equal(me.life.energy,energy);
 assert(O.anticipando===held);
 let prev=v.tz;
 for(let n=stride;n<=delay;n+=stride){
   O.clock+=stride;
   if(n===stride*2)sync(old);
   draw();
   assert(v.visible&&v.tz<prev,'Discontinuidad antes de confirmar '+n+' '+v.tz+' '+prev);
   if(n<.31*60)assert(O.actors.primera1.visible&&O.actors['primera-1'].visible);
   else assert(!O.actors.primera1.visible&&!O.actors['primera-1'].visible);
   prev=v.tz
 }
 ok(g.command(owner,c,s.clock,'tiro'));
 sync(g.view(owner));draw();
 assert(!O.hand&&!O.anticipando);
 assert(Math.abs(v.tz-prev)<1e-5,'Rebobinado al confirmar');
 assert.equal(b.flight.t,b.flight.start);
 for(let n=stride;n<=12;n+=stride){
   O.clock+=stride;
   if(n%6===0){g.advance(n*1000/60);sync(g.view(owner))}
   draw();
   assert(v.visible&&v.tz<prev,'Vuelo interrumpido después de confirmar');prev=v.tz
 }
 assert(Math.abs(me.life.energy-(energy-T.costo(c.fuerza)))<.1);
 g.advance(1800);sync(g.view(owner));O.tick();draw();
 assert(b.floor&&b.golpes===1&&v.roll===0&&!O.anticipando)
}
for(const stride of [1,2])for(const owner of [0,1])prediccion(stride,owner,owner?16:6);
console.log('OK · Animación a 30/60 FPS, J1 y J2, vistas anteriores, confirmación a 100/267 ms y caída única');
// Vista local con confirmación inmediata. La caja se acerca al ojo, las dos
// manos la acompañan y pueden completar el gesto incluso tras una recepción.
for(const size of [0,1,2]){
 const {g,s,b,p,r}=turno(0);b.size=size;
 const local={...sim,player:{...sim.player,...p},scene:{...sim.scene,actores:q.construir().actores}};
 const O=q.operar(local,undefined,undefined,true),rig=q.proyectar(O,local,config.reglas);
 const view=[[6.4,1.62,10],0,0],draw=ms=>{O.clock=ms*.06;O.view(...view);rig.draw(view)};
 rig.sync(g.view(0));draw(0);
 const v=O.actors['c'+O.hand.j],hands=[O.actors['primera-1'],O.actors.primera1];
 const atRest=[v,...hands].map(a=>a.tz),energy=p.life.energy;
 local.cargaTiro=.5;draw(710);
 const half=[v,...hands].map(a=>a.tz);
 local.cargaTiro=1;draw(1200);
 const loaded=[v,...hands].map(a=>a.tz);
 for(let i=0;i<3;i++)assert(atRest[i]<half[i]&&half[i]<loaded[i]);
 assert.equal(b.loc,'mano0');assert.equal(p.life.energy,energy);
 const command={op:'lanzar',code:b.id,fuerza:1};
 local.cargaTiro=0;
 assert.equal(typeof rig.release(command),'function');
 ok(g.command(0,command,s.clock));rig.sync(g.view(0));draw(1200);
 [v,...hands].forEach((a,i)=>assert(Math.abs(a.tz-loaded[i])<1e-6));
 draw(1250);
 assert(hands.every(h=>h.agarre21.apertura>0&&h.agarre21.apertura<1));
 draw(1200+310*.36);
 assert(hands.every((h,i)=>Math.abs(h.agarre21.apertura-1)<1e-6&&Math.abs(loaded[i+1]-h.tz-.21)<1e-6));
 assert(v.tz<hands[0].tz&&hands[0].roll===-hands[1].roll);
 const high=hands[0].door.y;
 // Un cambio de dueño interrumpe el dibujo del vuelo, no el de los dedos.
 const received=g.view(0),box=received.boxes.find(q=>q.uid===b.uid);
 box.loc='mano'+r.id;delete box.flight;rig.sync(received);
 view[1]=Math.PI/2;draw(1400);
 assert(hands.every(h=>h.visible&&h.tx<view[0][0]-.6&&h.door.y<high));
 draw(1510);assert(hands.every(h=>!h.visible&&!h.agarre21))
}
console.log('OK · Tres tamaños de caja, carga progresiva, giro, empuje de 310 ms y apertura de ambos guantes');
{
 const {g,r,lanzar}=turno();
 const local={...sim,player:{...sim.player,...r},scene:{...sim.scene,actores:q.construir().actores}};
 const O=q.operar(local,undefined,undefined,true),rig=q.proyectar(O,local,config.reglas);
 const view=[[r.x,1.62,r.z],r.yaw,r.pitch];
 const draw=n=>{O.clock=n;O.view(...view);rig.draw(view)};
 rig.sync(g.view(1));draw(0);
 const z=()=>O.actors.colega.npc22.manos[1].pos[2],rest=z();
 rig.sync({...g.view(1),cargaRival:1});draw(12);assert(z()>rest);
 ok(lanzar());rig.sync(g.view(1));draw(19);assert(z()<rest-.1);
 assert(O.actors.colega.npc22.manos[-1].roll<0);
 draw(32);assert(!O.actors.colega.npc22.manos[1]?.roll)
}
console.log('OK · El compañero ve la preparación, la extensión de ambos brazos y el retorno');
{
 const {g,s,b,p,r}=turno(.7);r.x=12;
 const local={...sim,player:{...sim.player,...p},scene:{...sim.scene,actores:q.construir().actores}};
 const O=q.operar(local,undefined,undefined,true),rig=q.proyectar(O,local,config.reglas);
 const view=[[p.x,1.62,p.z],p.yaw,p.pitch];
 const sync=()=>{rig.sync(g.view(0),true);O.clock=s.clock*.06;O.view(...view);rig.draw(view)};
 const next=Object.values(s.box)[1];
 sync();
 for(const item of [b,next]){
   const c={op:'lanzar',code:item.id,fuerza:.65};
   assert.equal(typeof rig.release(c),'function');
   assert.equal(rig.release(c),undefined);
   ok(g.command(0,c,s.clock));sync();
   if(item===b){g.advance(350);next.loc='mano0';sync();g.advance(610);sync()}
 }
 assert(b.flight&&next.flight);assert(O.actors.primera1.agarre21);
 console.log('OK · Segundo empuje con la primera caja todavía en vuelo')
}
{
 const {g,s,b,p}=turno();
 const local={...sim,player:{...sim.player,...p},scene:{...sim.scene,actores:q.construir().actores}};
 const O=q.operar(local,undefined,undefined,true),rig=q.proyectar(O,local,config.reglas);
 const draw=()=>{O.tick();O.view([6.4,1.62,10],0,.15);rig.draw()};
 rig.sync(g.view(0),true);draw();
 const c={op:'lanzar',code:b.id,fuerza:.65},hand=O.hand;
 const cancel=rig.release(c);
 for(let n=0;n<6;n++)draw();
 p.life.energy=0;assert(!g.command(0,c).ok);
 rig.sync(g.view(0),true);cancel();
 for(let n=0;n<20;n++)draw();
 assert.equal(O.hand,hand);assert(!O.anticipando);assert.equal(b.loc,'mano0');
 assert(!b.golpes&&!s.events.some(e=>e.kind==='lanzada'));
 assert.equal(rig.release(c),undefined)
}
{
 // Ante un retraso de segundos el dibujo puede llegar al suelo pero no
 // generar impactos, mover la caja lógica ni atravesar el obstáculo.
 const {g,s,b,p,r}=turno(0);r.x=13;
 const wall={id:'tope',x:6.4,y:1.3,z:8,w:2,h:2.6,d:.15};
 const scene={...sim.scene,actores:q.construir().actores,obstaculos:[...sim.scene.obstaculos,wall]};
 const local={...sim,player:{...sim.player,...p},scene};
 const O=q.operar(local,undefined,undefined,true),rig=q.proyectar(O,local,config.reglas);
 const draw=()=>{O.tick();O.view([6.4,1.62,10],0,0);rig.draw()};
 rig.sync(g.view(0),true);draw();
 const obj=O.hand,v=O.actors['c'+obj.j],initial=p.life.energy;
 const c={op:'lanzar',code:b.id,fuerza:.86};
 const cancel=rig.release(c);
 for(let n=0;n<120;n++){
   draw();assert(v.visible&&v.tz>=wall.z+(wall.d+obj.d)/2-1e-6)
 }
 assert(v.door.y<.01&&O.anticipando===obj&&!b.golpes);
 assert.equal(p.life.energy,initial);assert.equal(b.loc,'mano0');
 const changed=g.view(0);changed.attempt++;
 rig.sync(changed,true);cancel();draw();
 assert(!O.anticipando&&O.hand===obj&&v.roll===0)
}
console.log('OK · Dos segundos sin respuesta, pared, suelo, reinicio y rechazo sin efectos en el inventario');
for(const fuerza of [0,.25,.5,.75,1]){
 const {p,lanzar,g,b}=turno(),e=p.life.energy;
 ok(lanzar(fuerza,'unico'));ok(lanzar(fuerza,'unico'));
 assert(Math.abs(e-p.life.energy-T.costo(fuerza))<1e-6);
 assert.equal(b.loc,'vuelo');assert(!lanzar(fuerza).ok);
 const saved=q.partida(config,{state:JSON.parse(JSON.stringify(g.state)),sim});
 for(let t=17;t<2000;t+=17)saved.advance(t);
 g.advance(2000);saved.advance(2000);
 const copied=saved.state.box[b.id];assert.deepEqual(copied.floor,b.floor);
 assert.equal(b.golpes,1);assert.equal(T.estado(b),93);assert(b.floor)
}
{
 const {b,p,s,lanzar,g}=turno();
 assert(!T.zona(q.patio.scanner+.15,q.planta.porche[3]+.85,0,q.local.fondo));
 s.money=35;s.costs.push({code:'x',cause:'Caja estropeada',cost:12});
 assert.equal(g.view(0).prestige,23);s.costs.pop();
 assert(!lanzar(NaN).ok&&!lanzar(1.2).ok);
 s.boardOwner=0;assert(!lanzar().ok);s.boardOwner=null;
 p.life.offhand={};assert(!lanzar().ok);p.life.offhand=null;
 const x=p.x;p.x=21;assert(!lanzar().ok);p.x=x;
 const antes=p.life.energy;
 ok(g.command(0,{op:'drop',px:6.4,pz:9.3}));
 assert.equal(p.life.energy,antes);assert.equal(T.estado(b),100);
 ok(g.command(0,{op:'take',code:b.id}));
 const light=turno(),heavy=turno();
 light.b.g=160;heavy.b.g=28000;
 ok(light.lanzar());ok(heavy.lanzar());
 assert(Math.abs(heavy.b.flight.vz)<Math.abs(light.b.flight.vz))
}
for(const [stress,at,catchOK] of [[0,96,true],[100,96,false],[100,234,true]]){
 const {s,g,b,r,lanzar,atrapar}=turno();
 r.life.stress=stress;
 ok(lanzar());g.advance(at);
 Object.assign(sim.player,r);
 assert.equal(q.accion03(sim,g.view(1),()=>{}).kind,'atrapar');
 ok(atrapar(at));assert(!atrapar(at).ok);
 g.advance(1400);
 assert.equal(b.loc==='mano1',catchOK);
 assert.equal(T.estado(b),catchOK?100:93);
 assert.equal(s.events.filter(e=>e.kind==='caida').length,catchOK?0:1)
}
for(const cara of [true,false]){
 const {r,lanzar,g,b,atrapar}=turno(cara?.245:.045);
 ok(lanzar());g.advance(410);assert.equal(r.impacto?.cara,cara);
 assert(!atrapar(415).ok);g.advance(2500);
 assert.equal(b.golpes,1);assert(!r.impacto);
 assert(q.aMano(sim,r,b.floor))
}
for(const [stress,energy,cae] of [[90,15,true],[90,80,false],[30,15,false]]){
 const {p,g,b}=turno();Object.assign(p.life,{stress,energy});
 g.advance(7000);assert.equal(b.loc,'mano0');
 for(let n=0;n<45;n++){p.z=10+Math.sin(n*.38);g.advance(g.state.clock+85)}
 g.advance(g.state.clock+1800);assert.equal(!!b.floor,cae)
}
for(const golpes of [2,15]){
 const {b,p,g,lanzar,s}=turno(-.6);
 b.fragil=golpes===2;
 for(let n=1;n<=golpes;n++){
   ok(lanzar(0));g.advance(s.clock+1800);assert.equal(b.golpes,n);
   assert.equal(T.estado(b),100-Math.round(100*n/golpes));
   ok(g.command(0,{op:'take',code:b.id}))
 }
 const k=2,c={op:'reforzar',k,code:b.id};
 assert(!g.command(0,c).ok);
 for(const prefix of ['drawer','tape']){
   const pt=q.sitios[prefix+k];
   Object.assign(p,{x:pt.x,z:5.96,yaw:0,pitch:Math.atan2(pt.y-1.62,5.96-pt.z)});
   Object.assign(sim.player,p);
   let result;const act=q.accion03(sim,g.view(0),a=>result=g.command(0,a));
   assert.equal(act?.kind,prefix+k);act.run();ok(result);g.advance(s.clock+320)
 }
 assert.equal(T.estado(b),13);assert(!g.command(0,c).ok)
}
console.log('OK · Fuerza, gasto único, obstáculos, peso, dos manos, disparidad de reloj, recepción, estrés, 15/2 caídas y cinta');
{
 const scene=q.construir(),act=scene.actores.find(v=>v.carton),leaf=scene.actores.indexOf(act)+100;
 const batches=q.lotes({actores:scene.actores,caras:scene.caras.filter(c=>c.hoja===leaf)},{json:require('../dist/marca/atlas.json')},{});
 const b=batches.find(b=>b.original);
 assert(b&&b.tiras.length>3);
 const original=b.sana.slice();
 let max=Infinity;
 for(let n=1;n<=15;n++){
   act.etapa=n;const m=q.pliegues(b,act);assert(m.every(Number.isFinite));
   let y=0;for(let j=1;j<m.length;j+=14)y=Math.max(y,m[j]);
   assert(y<max);max=y;assert(!q.pliegues(b,act))
 }
 act.fragil=act.refuerzo=true;const m=q.pliegues(b,act);
 for(const t of b.tiras)assert(m.subarray(t.start,t.end).some(Boolean));
 act.fragil=act.refuerzo=false;act.etapa=0;assert.deepEqual(q.pliegues(b,act),original);
 assert(q.capitulosManual().some(c=>c[1]==='Pases y cuidado de cajas'))
}
{
 const {g,lanzar}=turno(.23),scene={...sim.scene,actores:q.construir().actores};
 const prueba={...sim,scene},O=q.operar(prueba,undefined,undefined,true),proj=q.proyectar(O,prueba,config.reglas);
 const frame=at=>{
   g.advance(at);proj.sync(g.view(0),true);
   O.tick();O.view([6.4,1.62,10],0,.1);proj.draw()
 };
 frame(0);const v=O.actors['c'+O.hand.j];ok(lanzar());frame(125);
 assert(v.visible&&v.tz<9.5&&v.tz>6&&!O.hand);
 frame(420);assert(scene.rubor&&O.actors.destello1.visible);
 frame(2600);assert(!scene.rubor&&!O.actors.destello1.visible);assert.equal(v.roll,0)
}
console.log('OK · Malla, 15 deformaciones, restablecimiento, vuelo, rubor y estrellas en la escena del juego');
{
 const afectadas=new Set();
 run({one:true,walk:false,expectedClaims:2,onAction(i,c,result,s){
   if(!result.ok||c.op!=='take')return;
   const b=s.box[c.code];
   if(!b||b.kind==='R'&&!b.inStore||b.kind==='Q'&&!b.accepted)return;
   if([...afectadas].some(id=>s.box[id].kind===b.kind))return;
   b.golpes=15;b.fragil=false;afectadas.add(b.id)
 },checkpoint(nombre,s){
   if(nombre!=='balance')return;
   assert.equal(afectadas.size,2);
   for(const code of afectadas){
     const reviews=s.reviews.filter(v=>v.code===code);
     assert.equal(reviews.length,1);assert.equal(reviews[0].stars,1);assert.match(reviews[0].text,/estropead/);
     assert.equal(s.bill.find(v=>v.code===code).value,0);
     assert.equal(s.costs.filter(v=>v.code===code&&v.cost===12).length,1);
     assert.equal(s.orders.find(o=>o.code===code).points,0)
   }
   assert.equal(s.history.at(-1).claims,2);
   assert.equal(s.history.at(-1).net,s.history.at(-1).income-24)
 }})
}
console.log('OK · Jornada completa con un retiro y un envío dañados. Una sola reseña y multa por pedido');
