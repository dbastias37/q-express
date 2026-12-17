// Los mismos comandos que se envían por la sala. Sin interfaz ni reloj real.
'use strict';
const assert=require('node:assert/strict');
const {QX:q,config,sim}=require('../tools/base.cjs');
require('../dist/js/accion.js');
const T=q.tienda,M=q.mejoras;
const close=(a,b)=>assert(Math.abs(a-b)<1e-5,a+' ≠ '+b);
{
 const l=T.stats();T.tick(l,100);close(l.energy,88);
 const active=T.stats();T.tick(active,600,false);close(active.energy,100);
 for(const item of T.catalogo){
   const effect={id:item.id,left:item.seconds};
   const g={...T.stats(),energy:15,effect},byFrame=structuredClone(g);
   T.tick(g,item.seconds);
   for(let i=0;i<item.seconds*60;i++)T.tick(byFrame,1/60);
   assert(g.energy>15,item.name);close(g.energy,byFrame.energy);
   close(g.energy,15+item.power-.12*item.seconds);
   assert.equal(g.effect,null)
 }
 console.log('OK · Energía de los 27 productos, consumo durante el turno y equivalencia a 60 Hz')
}
for(const one of [true,false]){
 let game=q.partida(config,{sim,solo:true,one,frenzy:true}),s=game.state;
 const player=i=>s.players[i],life=i=>player(i).life;
 const act=(i,c,ok=true,uid)=>{const r=game.command(i,c,s.clock,uid);assert.equal(r.ok,ok,JSON.stringify(c)+' · '+r.msg);return r};
 const step=()=>game.advance(s.clock+420);
 const focus=(i,m,x=6.43,z=13.03)=>{
   const dx=m.x-x,dz=m.z-z,y=m.y>2.88?2.88:0;
   Object.assign(player(i),{x,z,y,yaw:Math.atan2(-dx,-dz),pitch:Math.atan2(m.y-y-1.62,Math.hypot(dx,dz))});
   Object.assign(sim.player,player(i));
   return q.accion03(sim,game.view(i),c=>act(i,c),(...v)=>v)
 };
 const locker=(i,m,re)=>{const a=focus(i,m);assert.match(a?.label||'',re,JSON.stringify([a?.label,m]));a.run()};
 const shelf=(i,id)=>Object.assign(player(i),{x:T.bays[id].x,z:T.wallZ+1.12,y:0,yaw:0,pitch:0});
 const shop=(i,k,info={},ok=true,uid)=>act(i,{op:'shop',k,...info},ok,uid);
 const buy=(i,id,ok=true)=>{shelf(i,id);shop(i,'buy',{id,otherKey:life(i).held?.key},ok)};
 const load=()=>{const state=structuredClone(s);game=q.partida(config,{sim,state});s=game.state};
 const owner=0,guest=one?0:1;
 life(0).balance=60000;
 locker(0,M.door(0),/Registrar/);step();
 let existing=[];
 for(let level=0;level<3;level++){
   for(let col=0;col<4;col+=2){
     buy(0,col);buy(0,col+1);
     const l=life(0),balance=l.balance,keys=[l.held.key,l.offhand.key];buy(0,4,false);
     assert.equal(l.balance,balance);
     const swap={key:keys[0],otherKey:keys[1]};shop(0,'swap',swap);shop(0,'swap',swap,false);
     assert.deepEqual([l.held.key,l.offhand.key],keys.reverse());
     load();assert.equal(life(0).offhand.key,keys[1]);
     for(const j of [0,1]){
       locker(0,M.lockerSpot(0,level,col+j),/Guardar/);
       const idx=M.placeIndex(level,col+j);
       assert.equal(s.facility.locker[0].items[idx].key,keys[j]);existing.push(keys[j])
     }
     assert(!life(0).held&&!life(0).offhand)
   }
 }
 const contents=M.displayed(s.facility);
 assert.equal(contents.length,12);assert.equal(new Set(contents.map(g=>g.y+','+g.z)).size,12);
 buy(0,0);const extra=life(0).held.key;focus(0,M.door(0));
 act(0,{op:'equipment',k:'locker',x:'store',n:0,level:1,key:extra},false);
 assert.equal(life(0).held.key,extra);
 const drop=i=>{Object.assign(player(i),{x:19.86,z:-16.24,y:0,yaw:-Math.PI/2,pitch:-.67});shop(i,'discard',{key:life(i).held.key})};
 drop(0);
 if(!one){
   focus(guest,M.door(0));
   act(guest,{op:'equipment',k:'locker',x:'get',n:0,level:0,col:0,key:existing[0]},false);
   focus(owner,M.door(0));act(owner,{op:'equipment',k:'locker',x:'permit',n:0});
 }
 load();
 for(let level=0;level<3;level++)for(let col=0;col<4;col+=2){
   for(const j of [0,1])locker(guest,M.lockerSpot(0,level,col+j),/Sacar/);
   const keys=[life(guest).held.key,life(guest).offhand.key];
   assert.deepEqual(keys,existing.splice(0,2));
   drop(guest);assert.equal(life(guest).held.key,keys[1]);drop(guest)
 }
 assert.equal(M.displayed(s.facility).length,0);
 const d=s.facility.locker[0];d.items=[{id:0,key:91},null,{id:1,key:92}];load();
 const slots=s.facility.locker[0].items;
 assert.equal(slots.length,12);assert.equal(slots[0].key,91);assert.equal(slots[2].key,92);
 game.advance(124000);
 const box=Object.values(s.box)[0];box.loc='mano0';
 for(const key of ['pc1','pc2','pc3','pc4','pc']){
   const m=q.sitios[key],a=focus(0,m,m.x,m.z+1.22);
   assert.equal(a.kind,key);assert.equal(a.run()[0],key==='pc'?'pc':'win');
   act(0,{op:'equipment',k:'login',pc:key,name:'Agente',password:q.local.nombre});
   assert.equal(box.loc,'mano0')
 }
 console.log('OK · '+(one?'Individual':'Dúo')+' · Dos manos, cambio, 12 espacios, permisos, guardado, migración y cinco PC con caja')
}
