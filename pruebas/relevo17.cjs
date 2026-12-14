'use strict';
// Ensayo acotado del relevo por turnos. Dos personajes parten en sus puestos
// respectivos al abrir. Camina primero Despacho y luego Atención.
const assert=require('node:assert/strict'),fs=require('node:fs');
const {mundo}=require('../tools/sedes.cjs');
function run(dir){
 const results=[];
 for(const d of [6,13,20,27,34,41]){
   const {QX:m,sim,config}=mundo(Math.floor(d/7));
   const s=JSON.parse(fs.readFileSync(dir+'/'+d+'-open.json','utf8'));
   const sign=s.players[0];
   s.seen={};s.one=false;s.solo=true;s.met=[false,false];s.votes=[null,null];s.closed=[false,false];s.deadline=s.t+105000;
   s.players=[{...sign,role:'A',x:m.sitios.pc4.x,z:5.73,y:0},{...structuredClone(sign),id:1,role:'D',x:12.23,z:11.17,y:2.88}];
   const g=m.partida(config,{state:s,sim}),start=s.clock;
   let frames=0;
   const flujo=Function('QX',fs.readFileSync(require.resolve('./flujo.js'),'utf8')+';return QX.flujo')(m);
   const f=flujo(g,sim,{caminar:true,step(){frames++;g.advance(s.clock+1000/60)}});
   f.go(1,12.32,13.21).go(1,11.12,14.27).go(1,8.85,14.26).go(1,8.47,8.7);
   f.doIt(1,'meet').next(.63);
   f.go(0,9.19,5.73).go(0,9.19,8.7);f.doIt(0,'meet').next(.63);
   f.go(0,9.19,14.27).aim(0,'lector');f.doIt(0,'validate').next(.63);
   f.go(0,11.12,14.27).go(0,12.32,13.21);f.go(1,8.47,5.78);
   assert.equal(s.swaps,1);assert.equal(s.players[0].role,'D');assert.equal(s.players[1].role,'A');
   const segundos=+(frames/60+1.89).toFixed(2);
   results.push({sede:m.local.nombre,segundos,frames});console.log('OK · Relevo a pie en',m.local.nombre,segundos,'s',s.clock-start,'ms del simulador')
 }
 fs.writeFileSync(dir+'/relevos.json',JSON.stringify(results))
}
module.exports=run;if(require.main===module)run(process.env.QX_EVIDENCIA||'evidencia')
