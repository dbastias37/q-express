// Ensayo de extremo a extremo del mismo controlador, selección y simulación que usa el juego.
'use strict';
const assert=require('node:assert/strict'),sc=require('../tools/modelo.cjs');
global.CANNON=require('../dist/qbits/cannon.min.js');
global.QBitsFrameClock=require('../dist/qbits/frame-clock.js');
for(let f of ['qbits/physics-manager','js/movimiento','js/operacion','js/accion','js/luz'])require('../dist/'+f+'.js');
assert.deepEqual(QX.empaquetar(sc),require('../dist/luz.json'));
const sim=QX.simular(sc),a=sim.player,msg=[],O=QX.operar(sim,(m,k)=>msg.push(m));
const dest=id=>O.canales.find(t=>t.id===id),log=[],stats={};
let calls=0;
function tick(n=1,walk=0,run=false){
 while(n-->0){
   sim.tick(walk,0,run);O.tick();
   if(!walk||O.clock%8===0)O.view(sim.camera(),a.yaw,a.pitch);
   if(O.clock%8===0)for(let b of sim.world.bodies)assert(!sim.touches(b.qx,a.x,a.z,a.y),'Contacto '+b.qx.id);
 }
}
function go(x,z){
 for(let i=0;Math.hypot(a.x-x,a.z-z)>.039;i++){
   if(i>440)throw Error('Traba en '+[a.x,a.y,a.z]+' camino a '+[x,z]);
   a.yaw=Math.atan2(a.x-x,a.z-z);a.pitch=0;tick(1,1,true)
 }
 tick(4)
}
function action(t,tag,h=0){
 a.yaw=Math.atan2(a.x-t.x,a.z-t.z);
 a.pitch=Math.atan2(t.y+h-sim.camera()[1],Math.hypot(a.x-t.x,a.z-t.z));
 O.view(sim.camera(),a.yaw,a.pitch);
 const pick=QX.accion(sim,O,(kind,pc)=>({kind,pc}));
 assert(pick&&pick.label.includes(tag),[tag,pick?.label,a.x,a.y,a.z,t.x,t.y,t.z].join(' / '));
 log.push(pick.label);calls++;return pick.run()
}
function door(){action(sc.puertas.find(t=>t.id==='despacho'),'despacho',1.35);tick(56)}
Object.assign(a,{x:15.554,z:5.932,yaw:-.57,pitch:-.257});tick(78);
let q=O.trayBox();assert.equal(q.code,'Q201');
assert.equal(QX.accion(sim,O).kind,'box');
assert.equal(O.print(0,0),false);assert.equal(O.spawn(),false);
assert(action(q,'Tomar caja',.16));tick(25);assert.equal(O.hand,q);
assert(action(O.bascula,'Pesar',.12));assert(!O.peso.g);tick(5);assert(!O.peso.stable);tick(65);
assert.equal(O.peso.g,2350);assert(O.peso.stable);
for(const m of O.pc.slice().reverse()){
 go(m.x,5.82);
 assert.equal(action(m,'Usar PC').pc.i,m.i);
 action({x:m.button,y:1.04,z:4.682},'Llamar siguiente')
}
assert.equal(O.turn.n,27);go(14.09,5.85);
assert(!O.print(3,1));assert(O.print(3,0));assert(!O.print(0,0));
tick(20);assert.equal(q.ticket.place,'imprimiendo');assert(!O.peel(q.ticket));tick(46);
assert(action({x:O.pc[3].printer,y:1.09,z:4.765},'Retirar guía'));tick(15);
assert(!O.stick(O.boxes[0]));assert(O.paper);
go(13.1,5.77);
assert(action({x:13.1,y:0,z:6.72},'Soltar etiqueta'));tick(10);assert.equal(q.ticket.place,'cayendo');tick(110);assert.equal(q.ticket.place,'suelta');
assert(action(q.ticket.land,'Recoger guía'));tick(15);
go(15.54,5.83);assert(action(q,'Pegar guía',.165));tick(20);
assert.equal(q.label.g,2350);assert(!O.print(3,0));assert(action(q,'Tomar caja',.16));tick(30);
assert(!O.peso.g);assert.equal(O.hand,q);
go(10.65,5.76);go(10.65,7.9);
assert(action(dest('a0'),'Enviar por A1',.26));assert(!O.hand);assert(dest('u0').busy);
tick(13);assert(O.actors.fa0.pitch>1);tick(48);assert(!O.actors['c'+q.j].visible);tick(51);
assert.equal(dest('u0').box,q);
go(10.65,5.77);go(8.85,5.77);go(8.85,14.26);assert.equal(a.y,2.88);door();go(11.125,14.26);go(12.22,13.305);go(12.125,11.933);
assert.equal(action(QX.escritorio,'Usar computador').kind,'sheet');
go(16.078,12.02);assert(action(q,'Tomar caja',q.h/2));tick(17);
go(17.19,12.51);assert.equal(action(dest('b1'),'Despachar por B2',.29),false);
assert.equal(O.hand,q);go(17.19,10.95);
assert(action(dest('b0'),'Despachar por B1',.29));tick(136);assert.equal(O.remesas.length,1);
assert.deepEqual(O.remesas[0],{code:'Q201',kg:2.35,center:0,id:1});
for(let k=0;k<3;k++){
 let b=dest('b'+k);go(17.22,b.z);
 assert(action(b,'Recibir caja',.29));assert(!O.transfer(b,null,true));tick(140);
 const r=O.lista.rows[k].q;assert.equal(b.box,r);
 assert(action(r,'Tomar caja',r.h*.53));tick(15);assert(!O.transfer(b));
 let c=dest('u'+k);go(c.x,12.04);assert(action(c,'Enviar por A'+(k+1),.2));tick(121);assert.equal(dest('a'+k).box,r)
}
assert(O.lista.rows.every(r=>r.received));assert(!O.present());
assert(!O.inv.rows.some(v=>v.code));O.lista.rows.forEach((r,i)=>r.mark=i+1);assert(O.present());
assert(!O.record());Object.assign(O.inv.rows[0],{code:'R101',qty:'1',kg:'1,720',check:true});
assert(O.record());assert.equal(O.compare().different,0);O.inv.rows[0].kg='2.45';assert(O.record());assert.equal(O.compare().different,1);
stats.cotejo=O.compare();
go(12.3,13.4);go(11.13,14.27);go(8.85,14.25);go(8.85,5.76);assert.equal(a.y,0);
for(let k=0;k<3;k++){
 const ch=dest('a'+k),r=ch.box;go(ch.x,5.76);go(ch.x,7.84);
 assert(action(r,'Tomar caja',r.h/2));tick(15);assert(action(ch,'Enviar por A',.25));tick(116);
 assert.equal(dest('u'+k).box,r);go(ch.x,5.76)
}
go(17.86,5.61);assert.equal(action({x:18.84,y:1.10,z:5.61},'Tomar tablilla').kind,'list');
stats.recorrido={metros:+a.distance.toFixed(2),acciones:calls,registro:log.slice(),cajasEnCamion:O.remesas.slice(),pasos:O.clock};
assert(O.newLot());assert.equal(O.lista.id,2);assert(!O.inv.sent);assert.equal(O.archives.length,1);
go(15.7,5.71);
for(let i=0;i<3;i++){
 let g=[20,12345,30000][i],c=O.spawn(i,g,i,true);assert(c);
 tick(110);assert.equal(O.peso.g,g);assert(O.peso.stable);assert(O.print(i,i));tick(60);
 assert(O.peel(c.ticket));assert(O.stick(c));tick(19);assert.equal(c.label.g,g);
 assert(O.lift(c));assert(!O.peso.g);assert(O.transfer(dest('b'+i)));tick(140)
}
stats.balanza=O.remesas.map(r=>[r.code,r.kg]);
go(6.11,6.42);let base=O.spawn(2,600,1);tick(70);assert(O.lift(base));
assert(O.leave({id:'piso',x:6.11,z:7.4,y:0}));tick(90);assert(Math.abs(base.y)<.001);
let top=O.spawn(0,510,0);tick(60);assert(O.lift(top));assert(action(base,'Apilar',.18));tick(78);
assert(Math.abs(top.y-base.h)<.003);assert(sim.bultos(6.11,7.4,0));assert(O.lift(base));tick(85);assert(Math.abs(top.y)<.002);
assert(O.leave({id:'piso',x:6.1,y:0,z:5.56}));tick(77);assert(action(top,'Tomar caja',.08));tick(25);
assert(!O.leave({id:'piso',x:6.1,y:0,z:5.56}));assert.equal(O.hand,top);
stats.apilado='Gravedad, bloqueo y retirada de la base correctos';
assert.equal(new Set(O.boxes.filter(Boolean).map(b=>b.code)).size,O.boxes.filter(Boolean).length);
console.log(JSON.stringify(stats,null,2))
