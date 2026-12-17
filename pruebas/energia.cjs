// El solucionador usado por las pruebas no forma parte de las vistas de juego.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {QX:q,config,sim}=require('../tools/base.cjs'),E=q.energia;
const {mundo}=require('../tools/sedes.cjs');
require('../dist/js/dividida19.js');
const act=(e,k,x,data)=>({op:'power',serial:e.serial,k,x,...data});
const make=opts=>q.partida(config,{sim,apagones:true,test:{day:0,power:true},...opts});
function solution(e,ids=[],value=10){
 const n=e.nums[ids.length];
 if(ids.length===4)return value===e.goal?ids:null;
 for(let i=0;i<4;i++){
   const id=[2*i,2*i+1].find(id=>!ids.includes(id));
   if(id==null)continue;
   const v=[value+n,value-n,value/n,value*n][i];
   if(!Number.isInteger(v)||v<1)continue;
   const res=solution(e,[...ids,id],v);
   if(res)return res
 }
 return null
}
{
 let last,seed=1546;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let n=0;n<1000;n++){
   const e=E.puzzle(last,random),ids=solution(e);
   assert.notEqual(e.goal,last);assert.equal(new Set(e.nums).size,4);
   assert(ids&&new Set(ids).size===4);assert.equal(E.result(e.nums,ids),e.goal);last=e.goal
 }
 for(let prev of [null,28])assert(solution(E.puzzle(prev,()=>0)));
 assert.equal(E.result([4,2,5,7],[0,4,6,2]),28);
 assert.equal(E.result([4,2,5,7],[0,4,6,null]),null);
 assert.equal(E.result([3,2,5,7],[4,0,6,2]),59/3);
 console.log('OK · 1000 retos resolubles y cronología de las cuatro operaciones')
}
{
 const nums=[4,2,5,7],empty=Object.freeze(E.bank().slots);
 for(const [id,expected] of [[0,14],[2,6],[4,2.5],[6,40]]){
   const reading=E.meter(nums,empty,0,id);
   assert.equal(reading.current,10);
   assert.equal(reading.preview,expected)
 }
 const ids=[0,4,6,2],steps=[10,14,7,35,28],b=E.bank(),e={nums,goal:28};
 for(const [at,id] of ids.entries()){
   const before=E.meter(nums,b.slots,at,id);
   assert.equal(before.current,steps[at]);
   assert.equal(before.preview,steps[at+1]);
   assert.equal(E.result(nums,b.slots),null);
   assert(!E.valid(e,b));
   b.slots[at]=id;
   assert.equal(E.meter(nums,b.slots).current,before.preview)
 }
 assert(E.valid(e,b));assert.equal(E.meter(nums,b.slots,0,1).preview,null);
 b.slots[1]=null;
 const bridge=E.meter(nums,b.slots,1,4);
 assert.equal(bridge.current,14);assert.equal(bridge.preview,28);
 assert.deepEqual(b.slots,[0,null,6,2]);assert(!E.valid(e,b));
 for(const [at,id] of [[1,0],[1,undefined],[2,4],[1,8]])assert.equal(E.meter(nums,b.slots,at,id).preview,null);
 b.slots[0]=null;
 assert.equal(E.meter(nums,b.slots,1,4).preview,null);
 assert.equal(E.meter(nums,b.slots,0,0).preview,14);
 const third=E.meter([3,9,4,7],[4,null,null,null],1,6);
 assert.equal(E.display(third.current),'3.33');assert.equal(third.preview,30);
 assert.equal(E.meter([6,4,5,7],[2,null,null,null],1,3).preview,0);
 assert.equal(E.meter([9,8,5,7],[2,null,null,null],1,3).preview,-7);
 console.log('OK · Acumulado, cuatro colores, huecos, piezas agotadas y previa sin redondeo intermedio')
}
{
 const g=make(),s=g.state,e=s.power;
 const send=(k,x,data,pass=true)=>{
   const r=g.command(k,act(e,k,x,data));assert.equal(r.ok,pass,x+' · '+r.msg);return r
 };
 g.advance(1300);assert(!E.off(s));
 const equipo=structuredClone(g.view(0).players.map(p=>p.trabajador22));
 const cliente=s.orders[0].nombre22;
 assert(cliente&&equipo.every(p=>p.nombre));
 g.advance(1810);assert(E.off(s));
 assert.equal(e.deadline-e.cut,165000);assert.equal(s.people.length,1);
 send(0,'enter',null,false);
 g.advance(e.stun);send(0,'enter');
 send(0,'place',{at:0,id:0},false);
 const first=g.view(0).list[0].wait;
 g.advance(s.clock+5000);
 assert.equal(g.view(0).list[0].wait,first+5);
 assert.equal(s.facility.bot.phase,'reserva');
 assert.equal(g.command(1,{op:'call',k:1}).ok,false);
 assert.match(send(0,'pull',null,false).msg,/ranura 1/);
 const ids=solution(e);
 send(0,'place',{at:0,id:ids[0]});send(0,'place',{at:1,id:ids[0]},false);
 send(0,'place',{at:1,id:8},false);send(0,'place',{at:4,id:1},false);
 for(let at=1;at<4;at++)send(0,'place',{at,id:ids[at]});
 assert.match(send(0,'pull',null,false).msg,/operador/);
 send(1,'enter');g.advance(s.clock+950);
 for(let at=0;at<3;at++)send(1,'place',{at,id:ids[at]});
 const bad=[0,1,2,3,4,5,6,7].find(i=>!ids.includes(i)&&E.result(e.nums,[...ids.slice(0,3),i])!==e.goal);
 send(1,'place',{at:3,id:bad});
 send(0,'pull',null,false);send(1,'pull',null,false);
 assert(!e.boards.some(b=>b.pulled!=null));assert(E.off(s));
 send(1,'remove',{at:3,id:bad});send(1,'place',{at:3,id:ids[3]});
 send(0,'pull');g.advance(s.clock+1501);
 assert.equal(e.boards[0].pulled,null);
 send(1,'pull');send(0,'leave');send(0,'pull',null,false);
 send(0,'enter');g.advance(s.clock+1501);
 send(0,'pull');g.advance(s.clock+1500);send(1,'pull');
 assert(E.boot(s));assert(!s.powerCheckpoint&&!g.view(0).canCheckpoint);assert(e.first);assert(e.ready-e.restored>=60000&&e.ready-e.restored<=70000);
 assert.equal(e.robotReady-e.restored,60000);
 assert.equal(g.command(1,{op:'call',k:1}).ok,false);
 const again=q.partida(config,{sim,state:structuredClone(s),apagones:true});
 again.advance(e.robotReady-50);assert(again.state.facility.bot.emergency);
 again.advance(e.robotReady+100);assert(!again.state.facility.bot.emergency);
 again.advance(e.ready+150);assert.equal(again.state.power.phase,'on');
 assert.equal(again.state.phase,'live');
 assert.deepEqual(again.view(1).players.map(p=>p.trabajador22),equipo);
 assert.equal(again.state.orders[0].nombre22,cliente);
 const current=again.state.power;current.next=again.state.t+500;current.limit=2;
 again.advance(again.state.clock+1000);
 assert.equal(current.count,2);assert.equal(current.first,false);assert.notEqual(current.goal,e.goal);
 assert.equal(again.command(1,act(e,1,'enter')).ok,false);
 assert(current.boards.every(b=>b.slots.every(id=>id==null)));
 console.log('OK · Aturdimiento, fila, dos operadores presentes, ranura vacía, corrección y desfase de 1501 ms');
 console.log('OK · Éxito a 1500 ms, Q-01 a la base, reinicio, recuperación y segundo corte distinto')
}
for(const difficulty of ['normal','facil','dificil']){
 const g=make({difficulty}),s=g.state;g.advance(1350);g.advance(2000);
 assert.equal(s.power.deadline-s.power.cut,165000);
 g.advance(s.power.deadline-1);assert.equal(s.phase,'live');g.advance(s.power.deadline);
 assert.equal(s.phase,'lost');assert.equal(s.reason,'apagon');assert.equal(s.people.length,0);
 assert(s.orders.every(o=>o.state==='abandono'));assert(g.command(0,{op:'retry'}).ok);
 assert.equal(s.phase,'live');assert.equal(s.power.count,0);assert.equal(s.clock,0);
 g.advance(1200);g.advance(2700);assert(E.off(s))
}
console.log('OK · Abandono, derrota y reintento en las tres dificultades');
{
 const game=make({one:true,solo:true}),s=game.state;
 assert(!game.restart('checkpoint'));
 game.advance(1300);s.money=219;
 s.trip.push({code:'prueba',start:1200,until:10200});
 game.advance(1800);
 const v=game.view(0),before=structuredClone(s);
 assert(v.canCheckpoint&&!v.powerCheckpoint);
 assert.equal(E.seconds(s,s.power.deadline),165);
 assert(!game.command(0,{op:'checkpoint'}).ok);
 game.advance(s.power.stun);
 assert(game.command(0,act(s.power,0,'enter')).ok);
 game.advance(5000);
 solution(s.power).forEach((id,at)=>assert(game.command(0,act(s.power,0,'place',{at,id})).ok));
 assert(game.command(0,act(s.power,0,'pull')).ok);assert(s.power.boards[0].latched);
 game.advance(s.power.deadline);
 const reopened=make({state:JSON.parse(JSON.stringify(s))}),turn=reopened.state;
 const snap=JSON.stringify(turn.powerCheckpoint);
 assert(reopened.view(0).canCheckpoint);
 assert(reopened.command(0,{op:'checkpoint',attempt:1}).ok);
 for(let attempt=2;attempt<=4;attempt++){
   assert.equal(turn.phase,'live');assert.equal(turn.reason,undefined);
   assert.equal(turn.attempt,attempt);assert.equal(turn.clock,before.clock);
   assert.equal(turn.money,219);assert.equal(turn.power.count,1);
   for(const name of ['orders','people','trip','box','bill','docs','history','plan16','inicio16'])
     assert.deepEqual(turn[name],before[name],name);
   assert.equal(JSON.stringify(turn.powerCheckpoint),snap);
   assert.equal(turn.power.serial,attempt+'-0-1');
   assert.deepEqual(turn.power.nums,before.power.nums);assert.equal(turn.power.goal,before.power.goal);
   assert.deepEqual(turn.power.boards,[E.bank(),E.bank()]);
   assert.equal(E.seconds(turn,turn.power.deadline),165);
   reopened.advance(turn.power.stun);
   assert(!reopened.command(0,act(v.power,0,'enter')).ok);
   assert(reopened.command(0,act(turn.power,0,'enter')).ok);
   if(attempt<4)assert(reopened.restart('checkpoint'))
 }
 assert(reopened.restart());assert(!reopened.view(0).canCheckpoint);
 assert(!turn.powerCheckpoint);assert.equal(turn.money,before.inicio16.money);
 const legacy=structuredClone(s);delete legacy.powerCheckpoint;
 const previous=make({state:legacy});
 assert(previous.command(0,{op:'checkpoint'}).ok);
 assert.equal(legacy.people.length,before.people.length);
 assert(legacy.orders.every(o=>o.out==null));assert.equal(legacy.t,before.t);
 console.log('OK · Reintentos sin acumulación, cola y cajas restauradas, guardado anterior y rechazo de acciones viejas')
}
for(const one of [true,false]){
 const g=make({one,solo:true,speed:.5}),s=g.state;
 g.advance(1200);g.advance(3200);
 const e=s.power,ids=solution(e);
 assert(E.off(s));assert.equal(e.deadline-e.cut,82500);
 for(const k of [0,1]){
   const i=one?0:k;
   Object.assign(s.players[i],E.spawn(k));
   const use=(x,data)=>assert(g.command(i,act(e,k,x,data)).ok,x);
   use('enter');g.advance(s.clock+520);ids.forEach((id,at)=>use('place',{at,id}));use('pull');
   assert(e.boards[k].latched);
   if(!k){g.advance(s.clock+9200);assert(E.off(s))}
 }
 assert(E.boot(s));assert.equal(e.robotReady-e.restored,30000)
}
console.log('OK · Un jugador y dos por turnos mantienen la primera palanca');
{
 const g=make({test:null});
 assert(g.state.power.limit>0&&g.state.power.limit<=2);
 assert.equal(make({incidencias:false,test:null}).state.power.limit,0);
 assert.equal(make({test:null,duoPractice:true}).state.power,undefined);
 const f=make(),s=f.state;s.people=[];s.orders=[];s.issued=0;s.nextArrival=17500;
 f.advance(17500);assert(!E.off(s));f.advance(18800);f.advance(19200);assert(E.off(s));
 console.log('OK · Sin caída en el tutorial ni con la sucursal vacía')
}
{
 let time=0;
 const seats=[0,1].map(i=>({i,sim:i?{player:{}}:sim,receive(v){this.v=v}}));
 const game=q.dividida19.session({qx:q,config,seats,drill:true,apagones:true,now:()=>time,
   onSave:()=>assert.fail('La prueba sobrescribiría el progreso'),onMove:()=>assert.fail('Traslado')});
 time=1200;game.tick();time=2850;game.tick();
 const cut=seats[0].v.power;
 assert(game.command(1,act(cut,1,'enter')).ok);
 game.pause(true);time+=60000;
 assert(game.restart('checkpoint'));game.pause(false);
 const e=seats[0].v.power;
 assert.notEqual(e.serial,cut.serial);assert.deepEqual(e.nums,cut.nums);
 assert.equal(E.seconds(seats[1].v,e.deadline),165);
 time+=850;game.tick();assert.equal(seats[0].v.clock,e.cut+850);
 assert.deepEqual(e,seats[1].v.power);
 const op=(i,x,data)=>assert(game.command(i,act(e,i,x,data)).ok,x);
 op(0,'enter');op(1,'enter');time+=950;game.tick();
 for(let i of [1,0])solution(e).forEach((id,at)=>op(i,'place',{at,id}));
 op(1,'pull');time+=1300;op(0,'pull');game.save();
 for(const seat of seats)assert(E.boot(seat.v));
 console.log('OK · Pantalla dividida, dos entradas, un reloj y sin cambios de progreso')
}
{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-red-energia-'));
 let t=8000,counter=0;const server=require('../servidor.cjs')({dir,now:()=>t});
 try{
   const j=server.api({type:'create'}),code=j.code,users=[j,server.api({type:'join',code})];
   assert(server.rooms.get(code).game.state.power.limit>0);
   // Sólo adelantar la preparación de la tienda. Cada acción pasa por la autoridad normal de sala.
   server.rooms.get(code).game=make();
   function request(i,action){
     const {token,session}=users[i];
     return server.api({type:'sync',code,token,session,id:'evt'+(++counter),action:action&&{day:0,attempt:1,...action}})
   }
   t+=1300;request(0);t+=1600;
   const e=request(1).view.power;
   assert.deepEqual(e,request(0).view.power);
   const send=(i,x,data)=>assert(request(i,act(e,i,x,data)).result.ok,x);
   for(const i of [0,1])send(i,'enter');
   t+=840;
   for(const i of [0,1])solution(e).forEach((id,at)=>send(i,'place',{id,at}));
   server.rooms.delete(code);
   for(let i of [0,1])users[i]=server.api({type:'resume',code,token:users[i].token});
   send(0,'pull');t+=950;send(1,'pull');
   const state=request(0).view;assert(E.boot(state));assert.equal(state.power.ready,request(1).view.power.ready);
   console.log('OK · Sala de red, restauración desde disco y sincronización entre los dos clientes')
 }finally{server.server.emit('close');fs.rmSync(dir,{recursive:true,force:true})}
}
{
 const {motor}=require('../tools/autoridad.cjs');
 let time=1000,id=0;
 const {init,api}=motor({sim,config,secret:()=>String(++id),now:()=>time,save(){},mundo:()=>({QX:q,sim})});
 const room=init('CD23EF'),users=['create','join'].map(type=>api(room,{type}));
 room.game=make();const s=room.game.state;
 function sync(i,extra={}){
   const {token,session}=users[i];
   return api(room,{type:'sync',token,session,day:s.day,attempt:s.attempt,steps:[],...extra})
 }
 time+=1300;sync(0);time+=1700;sync(1);
 const vote={pause:true,restart:'checkpoint'},e=s.power;
 sync(0,vote);assert.equal(sync(1,{pause:true,restart:true}).view.restartRequested,'checkpoint');
 assert.equal(s.attempt,1);time+=250;sync(1,vote);
 assert.equal(s.attempt,2);assert.equal(s.clock,e.cut);
 assert(sync(0,{...vote,attempt:1}).correct);assert.equal(s.attempt,2);
 time+=2500;assert.equal(E.seconds(sync(0).view,s.power.deadline),163);
 time+=164000;assert.equal(sync(1).view.reason,'apagon');
 time+=65000;
 assert(sync(1,{id:'again',action:{op:'checkpoint',attempt:2,day:0}}).result.ok);
 const restored=sync(0).view;
 assert.equal(restored.clock,e.cut);assert.equal(E.seconds(restored,restored.power.deadline),165);
 time+=1200;assert.equal(sync(1).view.clock,e.cut+1200);
 console.log('OK · La sala exige dos votos iguales en pausa y reinicia el reloj de ambos tras la derrota')
}
for(let i=0;i<6;i++){
 const {sim:world,QX}=mundo(i);
 for(const k of [0,1]){
   const m=QX.energia.sites[k],a=QX.energia.spawn(k);
   if(k===1){
     // La placa naranja debe quedar delante del archivo sin bloquear el pasillo de B3.
     assert(m.z+.12<QX.planta.archivo[2]);
     assert(!QX.extra(false,m.x,QX.sitios.b2.z,a.y,{}))
   }
   assert(QX.aMano(world,a,m));assert(!world.scene.obstaculos.some(o=>world.touches(o,a.x,a.z,a.y)));
   assert(!QX.extra(false,a.x,a.z,a.y,{locker:[]}));assert.equal(world.floor(a.x,a.z,a.y),a.y)
 }
}
console.log('OK · Acceso a los doce tableros en las seis sucursales');
{
 // Comprobar las posiciones realmente enviadas al motor, en los dos muros.
 require('../dist/js/tablero.js');
 q.powerArt=true;
 const scene=q.construir(),actors=Object.fromEntries(scene.actores.map(a=>[a.key,a]));
 const pose=(a,x,y,z)=>Object.assign(a,{x,y,z});
 const draw=q.cajaElectrica({actors,pose},{scene,reducirMovimiento:true});
 const nums=[4,2,5,7],power={phase:'off',nums,goal:28,boards:[E.bank(),E.bank()]};
 for(const [index,m] of E.sites.entries()){
   const localX=a=>(a.x-m.x)*Math.cos(m.rot)-(a.z-m.z)*Math.sin(m.rot);
   for(let cursor=0;cursor<4;cursor++){
     draw({index,cursor,active:true,row:1,frame:0,now:0},{power,speed:1},1);
     const digit=actors['pw_d0_'+nums[cursor]].copies[0];
     const lamp=actors.pw_dim.copies.filter(a=>a.y>m.y)[cursor];
     const slot=actors.pw_slot.copies[0];
     assert(digit.y>lamp.y&&localX(lamp)>localX(slot));
     assert(Math.abs(localX(digit)-localX(lamp))<1e-6,'Cifra desalineada con la luz');
     if(cursor<3)assert(localX(lamp)<q.ranurasTablero[cursor+1])
   }
 }
 // La puerta tarda varios fotogramas en cerrarse y ya no hay números en la nueva jornada.
 const animate=q.cajaElectrica({actors,pose},{scene,reducirMovimiento:false});
 animate({index:0,frame:1000,now:1000,row:0,cursor:0},{power,speed:1},1);
 const fresh=make().view(0);
 animate({index:-1,frame:1016,now:0},fresh,1/60);
 assert.equal(actors.pw_slot.copies.length,0);
 console.log('OK · Reinicio con la puerta del tablero abierta, sin animaciones residuales')
 console.log('OK · Cada visor queda encima de la luz que sigue a su ranura en ambos pisos')
}
{
 // Un dedo quieto no envía nuevos pointermove entre dos vistas de la partida.
 // El tablero solo puede cancelar ese gesto al cambiar de contexto.
 const element=()=>({classList:{toggle(){}},insertAdjacentHTML(){},firstElementChild:{},lastElementChild:{}});
 const document={getElementById:element,body:element()};
 const ui={energia:E,cajaElectrica:()=>()=>{}};
 require('node:vm').runInNewContext(fs.readFileSync(path.join(__dirname,'../dist/js/corte.js'),'utf8'),{QX:ui,document});
 for(const practice of [true,false]){
   let clears=0;
   const panel=ui.corteUI({sim,clear:()=>clears++,mode:()=>'',beep(){},fx(){}});
   const v={day:0,attempt:1,i:0,phase:'prep',clock:0,speed:1};
   if(!practice)v.power=E.fresh(v,300000,false);
   const receive=()=>panel.receive(structuredClone(v));
   receive();clears=0;
   for(const phase of ['prep','live','close']){
     v.phase=phase;
     for(let n=0;n<12;n++){v.clock+=85;receive()}
     assert.equal(clears,0,'Movimiento interrumpido en '+phase+' (tutorial '+practice+')')
   }
   v.i=1;receive();assert.equal(clears,1);
   v.attempt++;v.phase='prep';receive();assert.equal(clears,2);
   v.phase='lost';receive();receive();assert.equal(clears,3)
 }
 console.log('OK · Marcha sostenida en preparación, tutorial y jornada. Cambio de operador, reinicio y derrota')
}
