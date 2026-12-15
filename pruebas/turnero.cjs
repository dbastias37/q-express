'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {mundo}=require('../tools/sedes.cjs');
const rotulos=Function('QX',fs.readFileSync(path.join(__dirname,'../dist/js/rotulos.js'),'utf8'));
for(let i=0;i<6;i++){
 const {QX:q}=mundo(i);
 rotulos(q);
 const n=q.local.ventanas;
 const fila={clock:0,day:0,lastStep:0,visitas:{},people:[]};
 const o={no:'A024',win:0,type:'retiro'};
 q.fila13.enter(fila,o);
 const npc=fila.people[0];
 const pantalla=()=>q.turnero({clock:fila.clock,shift:fila,list:npc.until==null?[{...o,arrived:npc.step==='atencion'}]:[]});
 assert.equal(pantalla().filas[0].estado,'En espera');
 fila.clock=12000;q.fila13.tick(fila);
 assert.equal(npc.step,'sentado');
 o.win=1;q.fila13.call(npc,o.win);
 assert.equal(pantalla().filas[0].estado,'Llamando');
 assert.equal(pantalla().pulso,true);
 fila.clock+=600;q.fila13.tick(fila);
 assert.equal(pantalla().pulso,false);
 assert(q.turnero({list:[o],clock:fila.clock},{reducirMovimiento:true}).pulso);
 assert.equal(q.turnero({list:[o],clock:300,speed:.5}).pulso,false);
 assert.equal(q.turnero({list:[o]},{enMeson:()=>true}).filas[0].estado,'En curso');
 fila.clock+=10000;q.fila13.tick(fila);
 assert.equal(pantalla().filas[0].estado,'En curso');
 assert.equal(pantalla().pulso,false);
 q.fila13.finish(fila,o);
 assert.equal(pantalla().filas[0].estado,'Atendido');
 assert.equal(pantalla().pulso,false);
 const nuevo=q.turnero({list:[{...o,no:'A025',arrived:false}],clock:fila.clock,shift:fila});
 assert.deepEqual(nuevo.filas.map(f=>f.no),['A025']);
 fila.clock+=3000;q.fila13.tick(fila);
 assert.equal(pantalla().filas.length,0);
 // La fila puede preceder a todas las llamadas. El número del letrero
 // y la altura de cada fila activa se mantienen entre páginas.
 const list=Array.from({length:n+7},(_,j)=>({no:'A0'+(24+j),win:Math.max(0,j-6),arrived:j%2===0}));
 const original=structuredClone(list),panel=q.turnero({list,clock:0}),vistos=new Set();
 const numeros=Array.from({length:n},(_,k)=>String(k+1).padStart(2,'0'));
 for(let j=0;j<panel.paginas;j++){
   const v=q.turnero({list,clock:4000*j});
   assert.equal(v.lineas,panel.lineas);
   assert.equal(v.esperando,7);
   assert.deepEqual(v.filas.filter(t=>t.win).map(t=>q.numero(t.win)),numeros);
   for(const t of v.filas)vistos.add(t.no)
 }
 assert.equal(vistos.size,list.length);
 assert.deepEqual(list,original);
 console.log('OK · '+q.local.nombre+' · Turnero, entrega y '+n+' ventanillas simultáneas')
}
