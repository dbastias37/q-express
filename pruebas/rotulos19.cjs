'use strict';
// Cargar los módulos gráficos sobre cada mapa sin exigir un DOM al servidor.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {mundo}=require('../tools/sedes.cjs');
const modulos=['letrero','luz','escena03'].map(nombre=>new Function('QX',
  fs.readFileSync(path.join(__dirname,'../dist/js',nombre+'.js'),'utf8')));
for(let i=0;i<6;i++){
 const {QX:q,config,sim}=mundo(i);
 for(const cargar of modulos)cargar(q);
 const escena=q.construir(),caras=escena.caras;
 const meta=require('../dist/luz'+(i||'')+'.json');
 assert.deepEqual(q.empaquetar(escena,meta.density),meta,'Se alteró el atlas de luz de '+q.local.nombre);
 const panel=caras.filter(f=>f.key==='fachada');
 assert.deepEqual(panel.map(f=>f.m),['halo','graphic']);
 // Proyectar el letrero durante una vuelta completa de la cámara de portada.
 const vertices=panel.flatMap(f=>f.v);
 assert.notDeepEqual(q.vistaLetrero(0,16/9)[0],q.vistaLetrero(6.5,16/9)[0]);
 for(const aspect of [390/844,4/3,16/9,21/9,32/9])for(let t=0;t<=26;t+=.5){
   const [[ox,oy,oz],yaw,pitch,zoom]=q.vistaLetrero(t,aspect);
   const f=.728*zoom*Math.min(1,aspect/1.13),cos=Math.cos(yaw),sin=Math.sin(yaw);
   const xs=[],ys=[];
   for(const [x,y,z] of vertices){
     const d=-sin*(x-ox)-cos*(z-oz),depth=Math.cos(pitch)*d+Math.sin(pitch)*(y-oy);
     assert(depth>0);
     xs.push(.5+f*(cos*(x-ox)-sin*(z-oz))/(aspect*depth));
     ys.push(.5-f*(Math.cos(pitch)*(y-oy)-Math.sin(pitch)*d)/depth)
   }
   for(const coords of [xs,ys]){
     const min=Math.min(...coords),max=Math.max(...coords);
     assert(min>.04&&max<.96,'Se recortó el letrero');
     assert(Math.abs((min+max)/2-.5)<.025,'Se descentró el letrero')
   }
 }
 const frentes=caras.filter(f=>f.m==='frenteLogo');
 assert.deepEqual(new Set(frentes.map(f=>f.c)),new Set(['#ffffff','#ffba39']));
 assert(frentes.every(f=>f.n[2]<-.99 && f.v.every(v=>v[2]<panel[0].v[0][2]-.11)));
 assert(caras.some(f=>f.m==='canto'));
 const logos=caras.filter(f=>f.tag==='equipo'&&f.key==='logo');
 assert.equal(logos.length,q.puestos.length);
 for(const {printer} of q.puestos){
   assert(logos.some(f=>f.v.every(([x,y,z])=>Math.abs(x-printer)<.15 &&
     y>.95+.192 && y<.95+.230 && z>4.634 && z<4.637)),'Logo fuera de la tapa');
 }
 assert(caras.some(f=>f.key==='@huella')&&caras.some(f=>f.key==='@estadoHuella'));
 assert(!caras.some(f=>f.key==='@termica'||f.key==='@astro0'));
 const g=q.partida(config,{solo:true,one:true,sim,test:{day:i*7,tour:false}});
 function pantalla(v,esperado){
   const r={};
   q.carteles((key,sig)=>r[key]=sig,v);
   assert.equal(r.estadoHuella,esperado);assert.equal(r.huella,esperado)
 }
 pantalla(g.view(0),'ENTRADA');
 assert(g.command(0,{op:'punch'}).ok);pantalla(g.view(0),'EN TURNO');
 assert(!g.command(0,{op:'ready'}).ok);
 const cierre={...g.view(0),phase:'close',truck:'salio',locked:true,closed:[false]};
 pantalla({...cierre,locked:false},'EN TURNO');
 pantalla(cierre,'SALIDA');
 pantalla({...cierre,closed:[true]},'REGISTRADA');
 console.log('OK · '+q.local.nombre+' · Relieve, luz, impresoras y lector de huella');
}
