'use strict';
// Reglas de servidor. Las compras se autorizan contra la geometría de la sala.
const assert=require('node:assert/strict');
const {config,sim,QX:q}=require('../tools/base.cjs'),T=q.tienda,J=q.dopamine;
const fresh=()=>q.partida(config,{sim,solo:true});
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' ≠ '+b);
const cmd=(g,i,k,fields={},receipt)=>g.command(i,{op:'shop',k,...fields},g.state.clock,receipt);
const ok=x=>assert(x.ok,x.msg),deny=x=>assert.equal(x.ok,false,x.msg);
function pose(p,x,z,pitch=0,yaw=0){Object.assign(p,{x,z,y:sim.floor(x,z,0),pitch,yaw})}
function shelf(p,item){pose(p,item.x,-19.918,-.188);assert.equal(T.aim(sim,p),item.id)}
assert.equal(J.items.length,9);
for(const item of J.items){
 const {id,price,uses,family}=item,g=fresh(),s=g.state,[p,b]=s.players,l=p.life;
 deny(cmd(g,0,'buy',{id}));shelf(p,item);
 deny(cmd(g,0,'buy',{id:id+1}));l.balance=price-1;
 deny(cmd(g,0,'buy',{id}));l.balance=T.salary;
 ok(cmd(g,0,'buy',{id},'compra'));ok(cmd(g,0,'buy',{id},'compra'));
 assert.equal(l.balance,T.salary-price);assert.equal(l.spent,price);assert.equal(s.money,0);
 const key=l.held.key;
 ok(cmd(g,0,'equip',{key:0}));assert(!l.pocket[0].open);
 deny(cmd(g,0,'buy',{id}));deny(cmd(g,1,'equip',{key}));assert.equal(s.nextGood,1);
 const box=Object.values(s.box).find(b=>b.loc==='camion');assert(box);
 box.loc='mano0';deny(cmd(g,0,'equip',{key}));box.loc='camion';
 ok(cmd(g,0,'equip',{key}));deny(cmd(g,0,'use',{key:key+1}));
 ok(cmd(g,0,'use',{key}));assert(l.held.open&&!l.effect&&J.left(l.held)===uses);
 if(family===2)deny(cmd(g,0,'use',{key,finger:4}));
 ok(cmd(g,0,'use',{key},'uso'));ok(cmd(g,0,'use',{key},'uso'));
 assert.equal(J.left(l.held),uses-1);assert.equal(l.rest,Math.max(T.cooldown,item.seconds));assert(!b.life.effect);
 if(!family){
   T.peak(s,4);assert(l.effect.shield);T.peak(s,12);near(l.stress,10);near(b.life.stress,16);
   T.peak(s,12);near(l.stress,22);assert(!l.effect.shield)
 }
 l.energy=30;l.stress=60;
 const split=structuredClone(l);
 T.tick(l,item.seconds,false);
 for(let t=0;t<item.seconds*60;t++)T.tick(split,1/60,false);
 near(l.energy,30+item.power);near(l.stress,60-item.relief);near(l.stress,split.stress);near(l.energy,split.energy);
 assert(!l.effect);ok(cmd(g,0,'use',{key}));
 assert.equal(!!l.effect,item.seconds>=T.cooldown);assert(l.rest>0);
 if(family===2)assert.equal(l.held.finger,1);
 ok(cmd(g,0,'equip',{key:0}));assert.equal(l.pocket[0].used,2);T.tick(l,95,false);
 const saved=q.partida(config,{sim,state:JSON.parse(JSON.stringify(s))});
 assert.deepEqual(saved.view(0).players[0].life.pocket,l.pocket);assert.equal(J.left(l.pocket[0]),uses-2);
 ok(cmd(g,0,'equip',{key}));
 pose(p,8.7,-16.38,-.493);ok(cmd(g,0,'place',{key}));assert.equal(s.goods[0].ignore,'caja DOPAMINE MAXXING');
 deny(cmd(g,1,'pick',{key}));pose(b,8.7,-16.38,-.493);ok(cmd(g,1,'pick',{key}));
 const r=b.life;assert.equal(r.balance,T.salary/2);assert.equal(r.held.used,2);deny(cmd(g,0,'pick',{key}));
 for(let k=2;k<uses;k++){
   ok(cmd(g,1,'use',{key}));assert.equal(J.left(r.held),uses-1-k);
   if(family===2)assert.equal(r.held.finger,k%4)
 }
 assert(r.held.broken);deny(cmd(g,1,'use',{key}));deny(cmd(g,1,'equip',{key:0}));
 pose(b,9.19,-16.20,-.68,-Math.PI/2);ok(cmd(g,1,'discard',{key}));assert(!r.held)
}
console.log('OK · 9 juguetes, recibos duplicados, sueldo, protección ante reclamos, curva a 60 Hz, descanso y rotura exacta');
{
 const g=fresh(),s=g.state,p=s.players[0],l=p.life;l.balance=50000;
 for(const item of J.items){
    shelf(p,item);ok(cmd(g,0,'buy',{id:item.id}));
    ok(cmd(g,0,'use',{key:l.held.key}));ok(cmd(g,0,'use',{key:l.held.key}));
    ok(cmd(g,0,'equip',{key:0}))
 }
 assert.equal(l.pocket.length,9);assert.equal(l.effect.id,9);
 deny(cmd(g,0,'buy',{id:17}));assert.equal(l.balance,18500);
 pose(p,T.bays[0].x,-20.615,-.22);ok(cmd(g,0,'buy',{id:0}));
 deny(cmd(g,0,'equip',{key:9}));deny(cmd(g,0,'use',{key:l.held.key}));assert(!l.held.empty);
 pose(p,19.86,-16.24,-.67,-Math.PI/2);ok(cmd(g,0,'discard',{key:l.held.key}));
 ok(cmd(g,0,'equip',{key:9}));ok(cmd(g,0,'equip',{key:1}));assert.equal(l.held.id,9);
 T.reset(s);assert.equal(p.life.pocket.length,9);assert(!p.life.held&&!p.life.effect);
 assert(p.life.pocket.every(o=>o.used===1&&o.open));assert.equal(s.nextGood,9);
 ok(cmd(g,0,'equip',{key:1}));pose(p,5.88,-18.6,-1);
 ok(cmd(g,0,'place',{key:1}));assert(s.goods[0].floor);ok(cmd(g,0,'pick',{key:1}));
}
console.log('OK · 9 ranuras, control de propiedad y mano, cesión, suelo, basura, cambio de turno y límite compartido con OCHO');
