'use strict';
const assert=require('node:assert/strict'),{mundo}=require('../tools/sedes.cjs');
const same=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' frente a '+b);
const ok=r=>assert(r.ok,r.msg),no=r=>assert.equal(r.ok,false,r.msg);
function look(p,t){
 Object.assign(p,{x:t.x,y:0,z:t.z+1.38,pitch:Math.atan2(t.y-1.62,1.38),yaw:0});
}
for(let i=0;i<6;i++){
 const {QX:q,sim,config}=mundo(i),T=q.tienda,L=q.libreria;
 const game=q.partida(config,{solo:true,one:true,sim,test:{day:i*7,tour:true}});
 const pp=game.state.players[0],p=sim.player;
 Object.assign(p,pp);
 const go=(x,z)=>{
   for(let k=0;Math.hypot(x-p.x,z-p.z)>.038;k++){
     if(k>600)throw Error(q.local.nombre+' sin acceso a '+[x,z]+' desde '+[p.x,p.z]);
     p.yaw=Math.atan2(p.x-x,p.z-z);p.pitch=0;sim.tick(1,0,true)
   }
 };
 const cross=q.local.cebra;
 go(16.85,-2.19);go(cross,-2.19);go(cross,-14.32);
 go(L.door,-14.32);go(L.door,-19.62);
 assert(L.inside(p));
 for(const t of L.items){
   go(t.x,t.z+1.38);p.pitch=Math.atan2(t.y-p.y-1.62,p.z-t.z);p.yaw=0;
   assert.equal(T.aim(sim,p),t.id,q.local.nombre+' · '+t.name);
   Object.assign(pp,{x:p.x,y:p.y,z:p.z,pitch:p.pitch,yaw:p.yaw})
 }
 ok(game.command(0,{op:'shop',k:'buy',id:26}));assert.equal(pp.life.held.id,26);
 ok(game.command(0,{op:'shop',k:'bag'}));assert.equal(pp.life.book.id,26);
 go(L.door,-19.62);go(L.door,-14.32);go(cross,-14.32);
 console.log('OK ·',q.local.nombre,'· entrada y salida a pie, nueve productos al alcance y compra')
}
const {QX:q,sim,config}=mundo(0),T=q.tienda,L=q.libreria;
assert.equal(L.items.length,9);
for(const product of L.items){
 const {id,price,group}=product,game=q.partida(config,{solo:true,sim}),s=game.state,[p,guest]=s.players,l=p.life;
 const shop=(k,data={},ticket)=>game.command(0,{op:'shop',k,...data},s.clock,ticket);
 no(shop('buy',{id}));look(p,product);
 l.balance=price-1;no(shop('buy',{id}));assert.equal(l.balance,price-1);l.balance=4500;
 ok(shop('buy',{id},'pago'));ok(shop('buy',{id},'pago'));no(shop('buy',{id}));
 assert.equal(l.balance,T.salary-price);assert.equal(l.spent,price);assert.equal(s.nextGood,1);
 const key=l.held.key,act=(k,data)=>shop(k,{key,...data});
 assert.equal(l.held.open,group!==0);
 if(group===0){no(act('read'));no(act('page',{page:1}));ok(act('unwrap'))}
 no(act('unwrap'));no(act('page',{page:-1}));no(act('page',{page:product.pages}));
 ok(act('page',{page:2}));ok(act('bag'));assert(!l.held&&l.book.page===2);ok(act('bag'));
 assert.equal(l.held.page,2);l.stress=80;l.energy=45;
 if(group<2){
   ok(act('read'));assert.equal(l.effect.left,product.seconds);assert.equal(l.held.used,1);
   const byFrame=structuredClone(l);for(let k=0;k<product.seconds*60;k++)T.tick(byFrame,1/60,false);
   T.tick(l,product.seconds,false);same(l.stress,byFrame.stress);same(l.energy,byFrame.energy);
   same(l.stress,80-product.relief);same(l.energy,45+product.power);
   ok(act('read'));assert(!l.effect);no(act('ink',{page:1,letters:'ABC'}))
 }else{
   const pages=q.retos18[product.variant];assert.equal(pages.length,4);
   ok(act('read'));assert(!l.effect);no(act('ink',{page:4,a:0,b:1}));
   for(const [page,grid] of pages.entries()){
     const ink=fields=>act('ink',{page,...fields});
     if(page%2===0){
       assert.equal(grid.grid.length,81);assert.equal(grid.words.length,6);no(ink({a:0,b:1}));
       for(const [i,[a,b]] of grid.lines.entries()){
         const word=grid.words[i],step=(b-a)/(word.length-1);
         assert([1,8,9,10].includes(Math.abs(step)));
         assert.equal(Array.from(word,(_,k)=>grid.grid[a+k*step]).join(''),word);
         ok(ink({a:b,b:a}));no(ink({a,b}))
       }
     }else{
       assert.equal(grid.clues.length,5);
       for(const [i,c] of grid.clues.entries()){
         assert(c.tip);assert.equal(c.path.map(j=>grid.solution[j]).join(''),grid.slots[i][3]);
         assert(c.path.every(j=>grid.cells[j].k>=0&&grid.cells[j].k<49))
       }
       no(ink({letters:'!'}));ok(ink({letters:'.'.repeat(grid.solution.length)}));
       assert.equal(l.held.solved.length,page);
       ok(ink({letters:grid.solution}));no(ink({letters:grid.solution}))
     }
     assert.equal(l.held.solved.length,page+1);assert.equal(l.bursts.length,page+1);
     assert.equal(l.bursts.at(-1).relief,page%2?11:8)
   }
   const quick=structuredClone(l),slow=structuredClone(l);
   for(const u of [quick,slow]){u.stress=100;u.energy=0;u.effect={id:21,left:108}}
   T.tick(quick,7,true);for(let j=0;j<420;j++)T.tick(slow,1/60,true);
   same(quick.stress,slow.stress);same(quick.energy,slow.energy);
   T.tick(l,5,false);same(l.stress,42);same(l.energy,45+4*product.power)
 }
 const edition=structuredClone(l.held);
 Object.assign(p,{x:L.X,z:-19.25,y:0,yaw:0,pitch:-1.15});
 ok(act('place'));assert(s.goods[0].floor);ok(act('pick'));assert.deepEqual(l.held,edition);
 Object.assign(p,{x:L.desk,z:-16.08,y:0,yaw:0,pitch:-.47});
 ok(act('place'));assert.equal(s.goods[0].ignore,'caja librería');
 Object.assign(guest,{x:p.x,z:p.z,y:p.y,yaw:p.yaw,pitch:p.pitch});
 ok(game.command(1,{op:'shop',k:'pick',key}));assert.equal(guest.life.balance,T.salary/2);
 assert.deepEqual(guest.life.held,edition);
 const restored=q.partida(config,{sim,state:JSON.parse(JSON.stringify(s))});
 assert.deepEqual(restored.view(1).players[1].life.held,edition);
 T.reset(s);assert.deepEqual(guest.life.book,edition);assert(s.nextGood>=key);
 console.log('OK ·',product.name,'· pago único, uso, guardado, suelo, mesón, entrega y recuperación')
}
console.log('OK · Seis sopas de letras y seis crucigramas, sin premios duplicados');
{
 const g=q.partida(config,{solo:true,one:true,practice:true,sim}),p=g.state.players[0],balance=p.life.balance;
 const send=(k,opts={})=>g.command(0,{op:'shop',k,...opts});
 look(p,L.items[0]);ok(send('buy',{id:18}));assert.equal(p.life.balance,balance);
 assert.equal(g.view(0).samples.libreria,18);
 ok(send('bag'));look(p,L.items[7]);no(send('buy',{id:25}));
 assert(!p.life.held&&p.life.book.id===18);assert.equal(p.life.spent,0);
 assert.equal(g.view(0).samples.ocho,null);assert.equal(g.view(0).samples.dopamine,null);
 console.log('OK · Una muestra de lectura por práctica, independiente de las dos visitas guiadas')
}
