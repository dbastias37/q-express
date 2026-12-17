// Las pruebas usan los mismos puestos, comandos y plazos que el turno normal.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {QX:q,config,sim}=require('../tools/base.cjs');
require('./flujo.js');require('../dist/js/accion.js');require('../dist/js/dividida19.js');
const make=(one=true)=>q.partida(config,{sim,solo:true,one,apagones:true,difficulty:'dificil',speed:.5,frenzy:true});
{
 const g=make(),s=g.state;
 assert.equal(s.phase,'live');assert.equal(s.difficulty,'normal');assert.equal(s.speed,1);
 assert(!s.power);assert.equal(s.facility.locker.length,4);
 assert.equal(g.view(0).boxes.filter(b=>b.loc.startsWith('L')).length,9);
 assert.equal(g.view(0).audit.ok,9);assert.equal(s.openAt,null);
 g.advance(119999);assert.equal(s.people.length,0);assert.equal(s.t,0);
 g.advance(120000);assert.equal(s.people.length,7);assert(s.people.every(p=>p.step==='sentado'));
 assert.equal(new Set(s.people.map(p=>p.seat)).size,7);
 g.advance(122999);assert.equal(s.openAt,null);
 g.advance(123000);assert.equal(s.openAt,123000);assert.equal(s.t,0);
 assert.match(g.command(0,{op:'shop',k:'buy',id:0}).msg,/Compras cerradas/);
 assert(!g.command(0,{op:'lock'}).ok);
 g.advance(302999);assert.equal(s.phase,'live');assert.equal(s.damage.length,0);
 g.advance(304000);assert.equal(s.phase,'lost');assert.equal(s.reason,'tiempo');assert.equal(s.t,180000);
 assert(g.command(0,{op:'retry'}).ok);assert.equal(s.clock,0);assert.equal(s.attempt,2);assert.equal(s.frenzy.round,1);
 assert(!s.reason);assert.equal(s.orders.length,0);
 console.log('OK · Provisiones, siete asientos, apertura, fin por tiempo y reintento')
}
{
 const g=make(),s=g.state,p=s.players[0],T=q.tienda;
 const command=c=>{const a=g.command(0,c);assert(a.ok,a.msg)};
 const hit=(x,z,m)=>{
   const dx=m.x-x,dz=m.z-z;
   Object.assign(p,{x,y:0,z,yaw:Math.atan2(-dx,-dz),pitch:Math.atan2(m.y-1.62,Math.hypot(dx,dz))});
   Object.assign(sim.player,p);
   return q.accion03(sim,g.view(0),command,()=>{})
 };
 const {id,x}=T.bays[0];
 Object.assign(p,{x,y:0,z:T.wallZ+1,yaw:0,pitch:0});
 command({op:'shop',k:'buy',id});
 const key=p.life.held.key;
 assert.equal(p.life.balance,T.salary-T.catalogo[id].price);
 const locker=()=>hit(6.46,13.04,q.mejoras.door(0,0));
 assert.match(locker().label,/Registrar/);locker().run();g.advance(500);
 assert.match(locker().label,/Guardar/);locker().run();
 assert.equal(s.facility.locker[0].items[0].key,key);
 const sign=hit(15.30,1.83,q.sitios.cartel);
 assert.match(sign.label,/Abrir ahora/);sign.run();g.advance(3500);
 assert.equal(s.openAt,3500);assert.equal(s.people.length,7);
 locker();command({op:'equipment',k:'locker',x:'get',n:0,level:0,key});
 assert.equal(p.life.held.key,key);
 console.log('OK · Compra en Ocho, locker, apertura anticipada y recuperación de provisiones')
}
for(const one of [true,false]){
 const g=make(one),s=g.state,f=q.flujo(g,sim),D=one?0:1;
 const at=(x,z)=>f.go(0,x,z),doIt=(...args)=>f.doIt(0,...args);
 const wait=w=>{
   for(let j=0;j<160&&!g.view(0).list.find(o=>o.win===w)?.arrived;j++)f.next(.1);
   assert(g.view(0).list.find(o=>o.win===w)?.arrived)
 };
 const take=()=>{
   const {code}=g.view(0).list.find(o=>o.type==='retiro'&&!o.win),b=s.box[code];
   at(1.5,5.78);doIt('call',1);wait(1);doIt('read',1,null,code);
   f.L(b.center);doIt('take',null,null,code);f.out(b.center);at(1.5,5.78);
   const c={op:'serve',k:1,code},old=s.frenzy.limit;
   assert(g.command(0,c,s.clock,code).ok);assert(g.command(0,c,s.clock,code).ok);
   assert.equal(s.frenzy.limit,old+45000);assert(!g.command(0,c).ok)
 };
 f.at(123);take();take();take();
 const code=g.view(0).list.find(o=>o.type==='envio').code,b=s.box[code],n=b.center;
 at(14.04,5.78);doIt('call',4);wait(4);doIt('receive',4,null,code);
 at(15.50,5.81);doIt('put','peso');f.next(.87);at(14.04,5.78);doIt('print',4,n,code);f.next(1);doIt('peel',4,null,code);
 at(15.48,5.78);doIt('stick',null,null,code);f.next(.35);at(14.04,5.78);doIt('receipt',4,null,code);
 assert.equal(s.frenzy.limit,315000);
 doIt('serve',4,null,code);assert.equal(s.frenzy.limit,360000);assert.equal(s.truck,'salio');
 at(15.48,5.78);doIt('take',null,null,code);f.L(n);doIt('channel','a'+n);f.next(1.81);
 f.U(n);f.doIt(D,'take',null,null,code);f.B(n);f.doIt(D,'channel','b'+n,null,null,false);
 f.at(362.999);assert.equal(s.truck,'entrando');f.at(363);assert.equal(s.truck,'listo');
 assert.equal(g.view(0).rows.length,0);assert.equal(s.frenzy.round,2);
 at(17.86,5.61);doIt('release',null,null,null,false);doIt('order');
 if(one){f.B(n);f.doIt(D,'channel','b'+n)}else f.doIt(D,'channel','b'+n);
 f.next(2.21);assert.equal(b.loc,'cargada');assert.equal(s.frenzy.limit,360000);
 const rows=g.view(0).rows;assert.equal(rows.length,3);
 for(const row of rows){
   const id=row.codigo,k=s.box[id].center;
   f.B(k);f.doIt(D,'channel','b'+k);f.next(2.21);f.doIt(D,'take',null,null,id);
   f.U(k);f.doIt(D,'channel','u'+k);f.next(1.81);f.L(k);doIt('take',null,null,id);
   doIt('put','L'+(k+1)+'.5');doIt('mark',null,'Conforme',id)
 }
 at(17.86,5.61);doIt('present');doIt('release',null,null,null,false);
 f.desk();for(const row of rows)f.doIt(D,'draft',null,'L'+(s.box[row.codigo].center+1),row.codigo);
 f.doIt(D,'record');at(17.86,5.61);assert.deepEqual(g.view(0).tasks,[]);
 doIt('release');assert.equal(s.phase,'live');assert.equal(s.truck,'saliendo');
 const restored=q.partida(config,{sim,state:structuredClone(s),apagones:true});
 assert.deepEqual(restored.view(0),g.view(0));
 assert.equal(s.frenzy.returnsAt,s.clock+240000);
 assert.equal(s.money,0);assert.equal(g.view(0).prestige,0);assert(!s.history.length&&!s.bill.length);
 const second=s.frenzy.returnsAt;
 for(let j=0;j<5;j++){f.next(6);take()}
 g.advance(second);assert.equal(s.truck,'listo');assert.equal(s.frenzy.round,3);
 assert(g.restart());assert.equal(s.clock,0);assert.equal(s.frenzy.round,1);assert.equal(s.frenzy.limit,180000);
 assert.equal(g.view(0).boxes.length,9);assert.equal(s.frenzy.loaded,0);
 console.log('OK · '+(one?'Individual':'Dúo')+' · Retiros, recibo, guía D1, carga, dos viajes de 4 minutos e inventario')
}
{
 const g=make(),s=g.state,f=q.flujo(g,sim);
 f.at(123);
 for(const [w,x] of [[1,1.5],[2,6],[3,9.6]]){
   f.go(0,x,5.78);f.doIt(0,'call',w)
 }
 f.next(30);assert(g.view(0).list.filter(o=>o.win).every(o=>o.level===1));
 f.next(30);assert(g.view(0).list.filter(o=>o.win).every(o=>o.red));
 f.next(5);assert.equal(s.damage.length,3);f.next(10);assert.equal(s.reason,'ventana');assert.equal(s.t,75000);
 console.log('OK · Espera normal, reclamos y rotura de vitrina')
}
{
 let ms=500;
 const seats=[0,1].map(i=>({i,sim:{...sim,player:{}},receive(v){this.v=v}}));
 const game=q.dividida19.session({qx:q,config,seats,frenzy:true,now:()=>ms,onSave:()=>assert.fail('Guardado de campaña')});
 ms+=123000;game.tick();game.pause(true);ms+=35000;game.pause(false);game.tick();
 assert(seats.every(a=>a.v.t===0&&a.v.list.length===7));
 ms+=5000;game.tick();assert(seats.every(a=>a.v.t===5000));game.save();
 console.log('OK · Pantalla dividida sin modificar la campaña')
}
{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-frenesi-'));let t=1e6;
 const {api,server}=require('../servidor.cjs')({dir,now:()=>t});
 try{
   const a=api({type:'create',frenzy:true}),code=a.code;
   let k=0;
   const sync=(u,op)=>api({type:'sync',code,token:u.token,session:u.session,day:0,attempt:1,...op&&{action:{op,day:0},id:'t'+ ++k}});
   sync(a,'ready');t+=90000;assert.equal(sync(a).view.clock,0);
   const b=api({type:'join',code});assert(b.view.frenzy);
   sync(b,'ready');t+=125000;assert.equal(sync(a).view.t,2000);assert.equal(sync(b).view.t,2000);
   t+=178000;assert.equal(sync(a).view.reason,'tiempo');
   const score={type:'score',code,mode:'duo',name:'J1 y J2',attempt:1,token:a.token,session:a.session,time:999999,count:99};
   assert.equal(api(score).rows[0].time,180000);assert.throws(()=>api(score));assert.equal(sync(b).view.frenzy.signed,score.name);
   const {ticket}=api({type:'startScore'}),entry={type:'score',ticket,time:180000,count:0,reason:'tiempo',name:'Vero'};
   assert.throws(()=>api(entry));t+=180000;assert.throws(()=>api({...entry,name:'<img>'}));
   assert.equal(api(entry).rank,1);assert.throws(()=>api(entry));assert.equal(api({type:'scores'}).rows[0].name,'Vero');
   assert.equal(api({type:'scores',mode:'duo'}).rows[0].name,'J1 y J2')
 }finally{server.close();fs.rmSync(dir,{recursive:true,force:true})}
 console.log('OK · Sala, confirmación de ambos jugadores, reloj compartido y tablas separadas')
}
