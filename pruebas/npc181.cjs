// Verifica el mismo reparto de piezas y la misma pose en visita libre y campaña.
'use strict';
const assert=require('node:assert/strict');
if(!process.argv[2]){
  for(let n=0;n<6;n++)require('node:child_process').execFileSync(process.execPath,[__filename,String(n)],{stdio:'inherit'});
  return;
}
global.QX_MAPA=Number(process.argv[2]);
const {QX:q,sim}=require('../tools/base.cjs');
require('../dist/js/escena03.js');
assert.equal(q.local.i,global.QX_MAPA);
const {desk,door,counter}=q.libreria,hand=door<desk?-1:1;
const near=(x,y)=>assert(Math.abs(x-y)<1e-6,x+' frente a '+y);
const geometry=(scene,key)=>{
  const idx=scene.actores.findIndex(a=>a.key===key);
  assert(idx>=0,key);
  return scene.caras.filter(c=>c.hoja===100+idx).map(c=>c.v)
};
function mode(mission){
  q.mision=mission;
  const scene=q.construir(),list=scene.actores;
  assert.equal(new Set(list.map(a=>a.key)).size,list.length);
  assert(!list.some(a=>a.key==='lia18'));
  const parts=list.filter(a=>a.key.startsWith('publicoLia'));
  assert.equal(parts.length,16);
  assert(!parts.some(a=>/ticket|bulto|enojo/.test(a.key)));
  if(mission){
    // El rostro, las extremidades y el peinado salen de la misma geometría.
    const head=geometry(scene,'publico22cabeza');
    assert.deepEqual(geometry(scene,'publicoLiacabeza').slice(0,head.length),head);
    for(const part of ['mano1','brazo-1','pierna1','sombra'])
      assert.deepEqual(geometry(scene,'publicoLia'+part),geometry(scene,'publico22'+part))
  }else assert(!list.some(a=>a.key==='publico22'));
  sim.scene.actores=list;scene.caras.length=0;
  const O=q.operar(sim,undefined,undefined,mission),a=O.actors,show=q.libreraNPC(O,sim);
  const point=(x,z)=>Object.assign(sim.player,{x,z});
  const frame=t=>{O.clock++;show(1/60,t)};
  const pos=v=>[v.tx,v.door.y,v.tz],wrist=a['publicoLiamano'+hand];
  const client=a.publico22;
  if(mission)O.pose(client,3,1,5);
  sim.reducirMovimiento=false;
  point(door,-15.88);frame(0);
  const rest=pos(wrist);
  for(let j=0;j<=150;j++){
    frame(j/60);
    assert(parts.every(v=>v.visible&&[...pos(v),v.cos,v.sin,v.pitch,v.roll,v.size].every(Number.isFinite)));
    if(j===48)assert(wrist.door.y>1.49&&a['publicoLiamano'+(-hand)].door.y<1.1);
    near(a.publicoLia.tx,desk);near(a.publicoLiasombra.door.y,.013);
    assert(wrist.door.y>counter[4]);
    if(mission)assert.deepEqual(pos(client),[3,1,5]);
  }
  const pose=[];
  for(const direction of [-1,1]){
    point(desk+direction*1.15,-16.89);
    for(let j=0;j<60;j++)frame(0);
    assert(a.publicoLiacabeza.sin*direction<-.45);
    pos(wrist).forEach((v,i)=>near(v,rest[i]));
    pose.push(parts.map(v=>[...pos(v),v.cos,v.sin,v.pitch,v.roll]))
  }
  sim.reducirMovimiento=true;frame(.72);near(wrist.door.y,rest[1]);
  point(desk,11);frame(0);assert(parts.every(v=>!v.visible));
  point(door,-16);frame(0);assert(parts.every(v=>v.visible));
  return pose
}
assert.deepEqual(mode(false),mode(true));
console.log('OK ·',q.local.nombre,'· Lía como NPC en Banco libre y campaña, saludo, manos y mirada');

