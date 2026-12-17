'use strict';
const assert=require('node:assert/strict'),run=require('./turno13.cjs'),{mundo}=require('../tools/sedes.cjs');
const {QX:q,config,sim}=mundo(0),M=q.mejoras;
const stages={};
run({one:false,days:1,walk:false,checkpoint(k,s){if(!stages[k])stages[k]=structuredClone(s)}});
const load=state=>q.partida(config,{sim,state:structuredClone(state)});
let g=load(stages.front),s=g.state,f=s.facility;
function reload(){g=load(s);s=g.state;f=s.facility}
const action=(i,c,ok=true)=>{
 const v=g.command(i,c);assert.equal(v.ok,ok,JSON.stringify(c)+' · '+v.msg);return v
};
const equipment=(k,params={},ok=true,i=0)=>action(i,{op:'equipment',k,...params},ok);
const go=(x,z,m,i=0,y=0)=>{
 const v=typeof m==='string'?q.sitios[m]:m,dx=v.x-x,dz=v.z-z;
 Object.assign(s.players[i],{x,y,z,yaw:Math.atan2(-dx,-dz),pitch:Math.atan2(v.y-1.62-y,Math.hypot(dx,dz))})
};
function point(i=0,shift=false){
 Object.assign(sim.player,s.players[i]);
 return q.accion03(sim,g.view(i),c=>g.command(i,c),()=>{},shift)
}
function interact(pattern,i=0,shift=false){
 const tip=q.consejo(g.view(i));if(tip)assert.doesNotMatch(tip.text,/undefined|NaN/);
 const hit=point(i,shift);assert.match(hit?.label||'',pattern,'Acción encontrada · '+hit?.label);
 const res=hit.run();assert(res?.ok,res?.msg||hit.label);
}
const advance=n=>g.advance(s.clock+n);
const pc='pc2',name='Diego';
go(6.7,5.7,pc);
equipment('login',{pc,name,password:'Mall'},false);
equipment('login',{pc,name,password:'cordillera'});
equipment('request',{pc,x:'scale',serial:0},false);
s.money=800;
for(const x of ['locker','bot','scale']){
 const serial=f.serial;
 equipment('request',{pc,x,serial});equipment('request',{pc,x,serial},false);
}
assert.equal(s.money,220);assert.equal(f.orders.length,3);
assert(!s.box['M-01']);equipment('dispatch',{},false);
reload();
const orders=structuredClone(f);
g=load(stages.balance);s=g.state;f=s.facility=orders;
for(const i of [0,1])action(i,{op:'buy',x:'ahorro'});
assert.equal(s.day,1);assert.equal(Object.values(s.box).filter(b=>b.kind==='M').length,3);
for(const i of [0,1]){go(4.53,5.68,'ficha',i);action(i,{op:'punch'})}
advance(14000);go(18,5.75,'D1');action(0,{op:'order'});
assert.equal(g.view(0).rows.length,6);
const positions=[[6.5,13.22,{x:7.74,y:.86,z:13.24}],[7.2,7.91,{x:7.21,y:.25,z:9.31}],[7.83,5.86,{x:7.83,y:1.04,z:4.55}]];
for(const [n,o] of [...f.orders].entries()){
 const k='b'+n,a='a'+n,u='u'+n,box=s.box[o.code];
 go(17.25,q.sitios[k].z,k,0,2.88);
 interact(/Recibir mejora/);advance(5500);assert.equal(box.loc,k);
 interact(/Tomar/);equipment('open',{code:o.code},false);
 go(q.sitios[u].x,12.1,u,0,2.88);interact(/Enviar/);advance(5500);
 assert.equal(box.loc,a);
 go(q.sitios[a].x,7.7,a);interact(/Tomar/);interact(/Abrir/);
 equipment('install',{code:o.code,x:o.sku},false);assert(s.box[o.code]);
 interact(/Cerrar plano/,0,true);interact(/Abrir/);
 go(...positions[n]);interact(/Instalar/);
 assert(!s.box[o.code]);assert(!s.players[0].plan)
}
assert.equal(g.view(0).stats.received,0);assert.equal(f.orders.length,0);
assert(f.locker&&f.bot&&f.scales.length===1);
console.log('OK · Intranet, saldo, entrega del día siguiente, B → A, planos y tres instalaciones');
for(const i of [0,1])go(6.46,13.04,M.door(0),i);
interact(/Registrar/);advance(500);
assert.equal(f.locker[0].owner,0);assert.equal(f.locker[0].name,'Diego');
equipment('locker',{x:'door',n:0,open:false},false,1);
for(let n=0;n<3;n++){
 go(6.46,13.04,M.door(0,n));
 s.players[0].life.held={id:n,key:100+n,open:false,empty:false};
 interact(/Guardar/);assert.equal(f.locker[0].items[n].key,100+n);assert(!s.players[0].life.held)
}
assert.equal(M.displayed(f).length,3);
go(6.48,13.04,{...M.door(0),x:M.door(0).x-.48,z:M.door(0).z-.24});interact(/Cerrar/);advance(500);
go(6.46,13.04,M.door(0));interact(/Abrir/);advance(500);
interact(/Dar acceso/,0,true);assert.equal(f.locker[0].guest,1);
go(6.46,13.04,M.lockerSpot(0,1,0),1);interact(/Sacar/,1);assert.equal(s.players[1].life.held.key,101);
interact(/Quitar acceso/,0,true);
equipment('locker',{x:'store',n:0,key:101},false,1);
go(6.46,13.04,M.door(0,1));interact(/Cerrar/);advance(500);reload();
assert.equal(M.displayed(f).length,0);assert.equal(f.locker[0].items[2].key,102);
interact(/Abrir/);advance(500);go(6.46,13.04,M.lockerSpot(0,2,0));interact(/Sacar/);
console.log('OK · Locker con 4 puertas, repisas, permisos reversibles, persistencia y retiro manual');
const original=structuredClone(f),saved=s;
g=load(stages.client);s=g.state;f=s.facility;f.scales=original.scales;
const w=4,code=s.orders.find(o=>o.win===w&&o.out==null).code;
go(14.59,5.78,'v4');action(0,{op:'receive',k:w,code});
go(7.82,5.76,f.scales[0]);interact(/Pesar/);advance(1600);
const b=s.box[code];assert.equal(b.loc,f.scales[0]);
assert.equal(M.reading(g.view(0),4).id,code);
go(14,5.62,'pc4');
const at=b.scale.at,x=b.center,weight=b.g===b.declared?'same':'adjust';
action(0,{op:'guideField',field:'dest',k:4,code,x,at,previous:null});
action(0,{op:'print',k:4,code,x,at,weight});advance(1700);
assert.equal(b.guide.loc,'imp4');
console.log('OK · Balanza nueva, lectura estable e impresión en el PC de origen');
g=load(saved);s=g.state;f=s.facility;
for(const p of s.players)p.life.held=null;
const v=Object.values(s.box).find(o=>o.kind==='R');
v.received=v.inStore=true;v.loc='a0';
go(6.4,8.21,{x:f.bot.x,z:f.bot.z,y:.54});interact(/Ordenar/);
go(7.21,8.82,'a0',1);advance(2800);assert(f.bot.blocked);assert(s.events.some(e=>e.kind==='bocina21'));
go(5.8,6.04,'pc2',1);
advance(800);go(7.3,7.8,{x:f.bot.x,z:f.bot.z,y:.5});interact(/Detener/);
const idle=f.bot.x;advance(2900);assert.equal(f.bot.x,idle);interact(/Ordenar/);
go(5.82,6.25,'pc2');let lifted=false;
for(let i=0;i<520&&!v.loc.startsWith('L');i++){advance(50);if(f.bot.height>1)lifted=true}
assert(lifted);assert(v.loc.startsWith('L1.'),JSON.stringify(f.bot));assert.equal(v.first,'L1');
const loc=v.loc;
go(10.95,q.sitios[loc].z,q.sitios[loc]);interact(/Llevar/,0,true);go(5.82,6.25,'pc2');
advance(22500);assert.equal(v.loc,'a0');assert(v.return21);
delete v.return21;advance(1800);assert(f.bot.job);f.bot.battery=22;
advance(46000);assert.equal(v.loc,loc);assert(f.bot.phase==='charging'||f.bot.battery===100,JSON.stringify(f.bot));
advance(46000);assert.equal(f.bot.battery,100);assert(!f.bot.low);assert(M.dist(f.bot,M.dock)<.1);
console.log('OK · Q-01 cede el paso, pita, se detiene, eleva, guarda, recupera y vuelve a cargar');
for(let k=0;k<6;k++){
 const {sim,QX}=mundo(k),robot=QX.robot21,nav=robot.navigator(sim);
 const day=QX.partida(config,{sim,one:true,solo:true,test:{day:k*7,tour:true}}).state;
 assert.equal(QX.mejoras.available(day,'scale'),3);
 day.facility.site=-1;day.facility.scales=['pesoM1','pesoM7','pesoM20'];
 QX.mejoras.reset(day);assert.equal(new Set(day.facility.scales).size,3);
 for(const n of QX.local.A){
   const [to]=robot.options('a'+n);
   assert(nav.route(M.dock,to),'Ruta de ida '+k+' A'+(n+1));
   assert(nav.route(to,M.dock),'Ruta de vuelta '+k+' A'+(n+1));
   for(let j=0;j<12;j++)assert(robot.options('L'+(n+1)+'.'+j).some(o=>nav.route(to,o)))
 }
}
console.log('OK · Cada A tiene ruta de ida y vuelta y acceso a L en las seis sucursales');

async function computers(){
 const fs=require('node:fs');
 let total=0;
 for(let i=0;i<6;i++){
   const {QX:q,sim,config}=mundo(i);
   for(const mod of ['escritorio','pantallas10','intranet21'])
     Function('QX',fs.readFileSync('dist/js/'+mod+'.js','utf8'))(q);
   const game=q.partida(config,{sim,solo:true,one:true,test:{day:i*7,tour:true}});
   for(let win=0;win<=q.local.ventanas;win++){
     const pc='pc'+(win||''),m=q.sitios[pc],desktop=q.sesionPC(win);
     Object.assign(game.state.players[0],{x:win?Math.min(18.38,m.x):12.125,y:win?0:2.88,z:win?5.61:11.933});
     const fields={'#qxName':{value:'Paz'},'#qxPass':{value:q.local.nombre}};
     const shared={config,esc:String,btn:(k,t)=>'<button data-c="'+k+'">'+t+'</button>'};
     const portal=q.intranet21({...shared,desk:{querySelector:k=>fields[k]},station:()=>pc,
       state:()=>game.view(0),render:()=>{},send:c=>game.command(0,c)});
     const screen=()=>q.terminal10({...shared,portal,desktop,win,icon:()=>'',s:game.view(0)});
     desktop.command('xp:menu');assert.match(screen(),/xp:abrir:intranet/);
     desktop.command('xp:abrir:intranet');assert.match(screen(),/qxPass/);
     await portal.click('login');
     assert.match(screen(),/Paz.*Robot de bodega/);assert.equal(game.state.facility.sessions[0],pc);
     assert.equal(game.state.money,900);total++
   }
 }
 assert.equal(total,41);
 console.log('OK · Inicio, acceso con la clave local y catálogo en los 41 PC de ambas plantas')
}
computers().catch(e=>{console.error(e);process.exitCode=1});
