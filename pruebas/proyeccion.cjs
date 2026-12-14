const {sim,QX:q,config}=require('../tools/base.cjs'),assert=require('node:assert/strict');
require('../dist/js/accion.js');require('../dist/js/escena03.js');require('../dist/js/luz.js');require('./flujo.js');
const stage=q.construir();assert.deepEqual(q.empaquetar(stage),require('../dist/luz.json'));
sim.scene.actores=stage.actores;const cam=sim,o=q.operar(cam,undefined,undefined,true),proj=q.proyectar(o,cam,config.reglas);
const g=q.partida(config,{sim,solo:true});
let n=0;
function snap(i){
 const v=g.view(i);Object.assign(cam.player,v.players[i]);proj.sync(v);
 for(let j=0;j<4;j++){o.tick();o.view(cam.camera(),cam.player.yaw,cam.player.pitch);proj.draw()}
 for(let a of stage.actores)if(a.visible)assert([a.tx,a.tz,a.door.y,a.sin,a.cos].every(Number.isFinite),a.key);
 if(v.locked){
   assert(o.actors.llavecerrado.visible&&!o.actors.llavecierre.visible);
   for(const d of cam.scene.puertas)if(q.puertaPublica(d.id)){
     assert(!d.open&&!d.visitor);
     if(d.t===0)assert(o.actors['cierre'+d.id].visible)
   }
 }
 const action=q.accion03(cam,v,()=>{},()=>{});n++;return action
}
let selected=0;
const f=q.flujo(g,sim,{caminar:true,trace(i){snap(1-i);snap(i)},before(i,c){
 const chosen=snap(i);
 if(c.op==='lock')assert.equal(chosen?.kind,'cierre');
 if(c.op==='read'){assert.match(chosen?.label||'',/Leer boleta/i);selected++}
 if(['channel','take','put','validate','stick','peel','serve','punch','print'].includes(c.op)){
   assert(chosen,'Falta '+c.op);let labels={take:'Tomar',channel:'·',put:c.k==='peso'?'Pesar':'Guardar',stick:'Pegar',peel:'Retirar',validate:'Validar',punch:'Fichar',serve:c.k===1?'Entregar':'Recibir',print:'Usar PC'};
   assert(chosen.label.includes(labels[c.op]),[c.op,chosen.label,JSON.stringify(c)]);selected++
 }
}});
f.open().intake(0).intake(1).intake(2).docs().at(30).retire(0).at(65).ship('Q201').cargo('Q201').at(89).relay().at(95).retire(1).at(165).retire(2).at(180).relay().at(230).ship('Q202').cargo('Q202').finish().buy('ahorro');
f.open().intake(0).intake(1).intake(2).docs().at(30).retire(0).at(45).retire(1).at(87).relay().at(95).ship('Q301').cargo('Q301').at(165).retire(2).at(180).relay().at(230).ship('Q302').cargo('Q302').finish();
console.log('OK · '+n+' vistas de cámara en ambas jornadas · '+selected+' acciones apuntadas · malla y luz verificadas');
