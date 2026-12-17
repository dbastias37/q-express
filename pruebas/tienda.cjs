'use strict';
const assert=require('node:assert/strict'),init=require('./inicio.cjs');
const {config,sim,QX:q}=require('../tools/base.cjs'),T=q.tienda;
const fresh=()=>q.partida(config,{sim,solo:true});
const near=(value,target)=>assert(Math.abs(value-target)<1e-6,value+' ≠ '+target);
function pose(p,x,z,pitch=0,yaw=0){
 Object.assign(p,{x,z,y:sim.floor(x,z,0),pitch,yaw});
}
function shelf(p,i){
 if(i<6)pose(p,T.bays[i].x,-20.615,-.22);
 else pose(p,14.32+(i-7)*.8,-17.14,-.568);
 assert.equal(T.aim(sim,p),i)
}
const shop=(g,p,k,data={},receipt)=>g.command(p,{op:'shop',k,...data},g.state.clock,receipt);
const ok=a=>assert(a.ok,a.msg),denied=a=>assert.equal(a.ok,false,a.msg);
const trash=p=>pose(p,19.86,-16.24,-.67,-Math.PI/2);
const counter=p=>pose(p,19.32,-16.48,-.475);
for(const prod of T.catalogo.slice(0,9)){
 const id=prod.id,g=fresh(),s=g.state,[p,b]=s.players,l=p.life;
 denied(shop(g,0,'buy',{id}));
 shelf(p,id);denied(shop(g,0,'buy',{id:(id+1)%9}));
 ok(shop(g,0,'buy',{id},'venta'));ok(shop(g,0,'buy',{id},'venta'));
 const {key}=l.held;assert.equal(l.balance,T.salary/2-prod.price);
 assert.equal(s.money,0);assert.equal(b.life.balance,T.salary/2);assert.equal(s.nextGood,1);
 denied(shop(g,0,'buy',{id}));denied(g.command(0,{op:'take',code:'R101'}));
 if(T.ice(prod)){ok(shop(g,0,'use',{key}));assert(l.held.open&&!l.effect)}
 counter(p);ok(shop(g,0,'place',{key}));
 assert.equal(g.view(1).goods.length,1);assert.equal(l.held,null);
 denied(shop(g,1,'pick',{key}));counter(b);
 ok(shop(g,1,'pick',{key}));denied(shop(g,0,'pick',{key}));assert.equal(s.goods.length,0);
 assert.equal(b.life.balance,T.salary/2);assert.equal(b.life.held.open,T.ice(prod));
 ok(shop(g,1,'use',{key}));assert(b.life.held.empty);denied(shop(g,1,'use',{key}));
 const u=b.life;const recovery=Math.max(T.cooldown,prod.seconds);assert.equal(u.rest,recovery);
 assert.equal(u.effect.left,prod.seconds);assert(!p.life.effect);
 const restored=q.partida(config,{sim,state:JSON.parse(JSON.stringify(s))});
 assert.deepEqual(restored.view(1).players[1].life,u);
 denied(shop(g,1,'discard',{key}));
 pose(b,16.65,-18.5,-1.0);ok(shop(g,1,'place',{key}));assert(s.goods[0].floor);
 ok(shop(g,1,'pick',{key}));assert(u.held.empty);
 trash(b);ok(shop(g,1,'discard',{key}));assert(!u.held);
 shelf(b,4);ok(shop(g,1,'buy',{id:4}));
 u.stress=54;u.energy=40;
 T.tick(u,prod.seconds,false);
 near(u.stress,54-prod.relief);near(u.energy,40+prod.power);
 assert.equal(u.effect,null);
 const next=u.held.key;
 if(recovery>prod.seconds){denied(shop(g,1,'use',{key:next}));assert(!u.held.empty)}
 T.tick(u,recovery-prod.seconds,false);ok(shop(g,1,'use',{key:next}));
}
console.log('OK · Nueve productos, doble cobro, puestos, recolección cruzada, persistencia, suelo y basurero');
{
 const g=fresh(),p=g.state.players[0];shelf(p,5);p.life.balance=2000;
 denied(shop(g,0,'buy',{id:5}));assert.equal(p.life.balance,2000);assert(!p.life.held);
 p.life.balance=7500;g.state.box.R101.loc='mano0';denied(shop(g,0,'buy',{id:5}));
 assert.equal(g.state.nextGood,0);assert.equal(p.life.balance,7500);
}
for(const family of Object.keys(T.familias)){
 const list=T.catalogo.filter(p=>p.type===family);assert.equal(list.length,3);
 const profiles=list.map(p=>{
   const l=T.stats();Object.assign(l,{energy:30,stress:60,rest:90,effect:{id:p.id,left:p.seconds}});
   const timeline=[];
   for(let i=0;i<90;i++){T.tick(l,1);timeline.push([l.energy,l.stress,l.rest])}
   return timeline
 });
 for(const curve of profiles)assert.deepEqual(curve,profiles[0]);
 for(const stress of [0,40,98]){
   const p=list[0],l={...T.stats(),stress,energy:100,effect:{id:p.id,left:p.seconds},rest:90};
   const other=structuredClone(l);T.tick(l,96);for(let i=0;i<96*60;i++)T.tick(other,1/60);
   near(l.energy,other.energy);near(l.stress,other.stress);near(l.rest,other.rest);
 }
}
console.log('OK · Fondos insuficientes, mano ocupada, 3 variantes por familia, enfriamiento compartido y equivalencia a 60 Hz');
{
 const f=init().open(),[p,b]=f.s.players;
 f.at(59.999);near(p.life.stress,.22*59.999);
 f.at(60);near(p.life.stress,.22*60+4);
 f.at(90);near(p.life.stress,.22*90+4+12);near(b.life.stress,p.life.stress);
 f.at(95);near(p.life.stress,.22*95+4+12+4+3);
 const base=T.pace(p.life,true);T.peak(f.s,110);assert(T.pace(p.life,true)<base);
}
{
 const f=init().open().intake(0).intake(1).intake(2).at(30).retire(0);
 assert.equal(f.s.bill.length,1);
 for(const p of f.s.players)assert.equal(p.life.balance,(T.salary+T.bonus)/2);
 const s=f.s,p=s.players[0];shelf(p,2);ok(shop(f.g,0,'buy',{id:2}));
 const key=p.life.held.key;ok(shop(f.g,0,'use',{key}));
 f.at(43);near(s.players[1].life.stress-p.life.stress,6*(.64+.36*13/72));
 const balance=p.life.balance;T.reset(s);assert.equal(p.life.balance,balance+T.salary/2);
 assert(!p.life.held&&!p.life.effect&&!p.life.rest);assert.equal(s.goods.length,0)
}
console.log('OK · Presión del turno, reclamos, velocidad, sueldo, alivio individual y cambio de jornada');
