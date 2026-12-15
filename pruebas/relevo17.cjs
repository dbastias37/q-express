'use strict';
// Comprobar que ambos pueden cambiar de planta durante la atención en las seis sedes.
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
   f.go(0,9.19,5.73).go(0,9.19,14.27).go(0,11.12,14.27).go(0,12.32,13.21);f.go(1,8.47,5.78);
   f.next(106);
   assert(s.players.every(p=>!p.role));assert(!s.expired);
   assert.equal(s.players[0].y,2.88);assert.equal(s.players[1].y,0);
   f.go(0,12.125,11.933).doIt(0,'save');
   assert.deepEqual(g.view(0).rows,g.view(1).rows);
   const segundos=+(frames/60).toFixed(2);
   results.push({sede:m.local.nombre,segundos,frames});console.log('OK · Acceso a ambos pisos en',m.local.nombre,segundos,'s',s.clock-start,'ms del simulador')
 }
 fs.writeFileSync(dir+'/pisos.json',JSON.stringify(results))
}
module.exports=run;if(require.main===module)run(process.env.QX_EVIDENCIA||'evidencia')
