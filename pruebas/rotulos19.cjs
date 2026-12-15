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
 assert(g.command(0,{op:'punch'}).ok);pantalla(g.view(0),'CONFIRMAR');
 assert(g.command(0,{op:'ready'}).ok);pantalla(g.view(0),'EN TURNO');
 const cierre={...g.view(0),phase:'close',truck:'salio',locked:true,closed:[false]};
 pantalla({...cierre,locked:false},'EN TURNO');
 pantalla(cierre,'SALIDA');
 pantalla({...cierre,closed:[true]},'REGISTRADA');
 console.log('OK · '+q.local.nombre+' · Relieve, luz, impresoras y lector de huella');
}
