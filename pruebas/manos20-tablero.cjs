const {sim,QX:q}=require('../tools/base.cjs'),assert=require('node:assert/strict');
require('../dist/js/figuras22.js');require('../dist/js/tablero.js');q.powerArt=true;
const scene=q.construir(),actors=Object.fromEntries(scene.actores.map(a=>[a.key,a])),E=q.energia;
const pose=(a,x,y,z,angle=0)=>Object.assign(a,{visible:true,tx:x,door:{y},tz:z,sin:Math.sin(angle),cos:Math.cos(angle)});
const draw=q.cajaElectrica({actors,pose},{scene,reducirMovimiento:true});
const power={phase:'off',nums:[4,2],goal:12,boards:[E.bank(),E.bank()]};
const eye=[0,0,0],fr={intersectsSphere:()=>false};
let total=0;
for(const [index,m] of E.sites.entries()){
 for(const [kind,length] of [['pick',485],['place',399],['remove',580],['return',450],['pull',530]]){
 const id=kind==='pull'?null:0,cursor=kind==='pull'?E.count:1,motion={kind,length,start:0,at:1,id,from:[q.ranurasTablero[1],-.091,.135]};
 for(let i=0;i<=30;i++){
  const t=length*i/30;
  draw({index,cursor,active:true,frame:t,now:t,row:1,motion},{power,speed:1},length/30000);
  const glove=actors.pw_glove.copies[0],gr=glove.agarreTablero;
  assert(gr&&gr.apertura>=0&&gr.apertura<=1);
  if(gr.apertura<1e-5){
   if(kind==='pull'){
    const a=actors.pw_lever.copies[0];
    const y=.069*Math.cos(a.pitch)-.046*Math.sin(a.pitch),z=.069*Math.sin(a.pitch)+.046*Math.cos(a.pitch);
    assert(Math.hypot(glove.tx-(a.tx+z*a.sin),glove.tz-(a.tz+z*a.cos),glove.door.y-(a.door.y+y))<1e-7)
   }else{
    const f=actors.pw_fuse0.copies.at(-1);
    assert(Math.hypot(glove.tx-f.tx,glove.tz-f.tz,glove.door.y-f.door.y)<1e-7)
   }
  }
  const rendered=q.figuras22.prepare(scene,eye,fr);
  const stream=rendered.streams.find(s=>s.emergency);
  assert(stream&&stream.count>8818);
  assert(stream.v.subarray(0,stream.count*14).every(Number.isFinite));total++;
 }
 }
}
console.log('OK',total,'cuadros de geometría y anclajes en ambos tableros')
