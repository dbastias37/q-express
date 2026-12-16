// npm ci && node construir.mjs   (desde tools/npc22)
import {build} from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import {articulos} from './articulos.js';
import {listaA} from './objetos-a.js';
import {listaB} from './objetos-b.js';
import {listaC} from './objetos-c.js';
import {elenco} from './especiales/catalogo.js';
import {specs} from './especiales/trajes.js';
import {crearArticulo} from './especiales/visita.js';
import {bases} from './perfiles.js';
import {strict as assert} from 'node:assert';
const root=path.resolve(process.argv[2]||'../..','dist/js');
const read=p=>fs.readFileSync(p,'utf8');
assert.deepEqual([bases.length,listaA.length,listaB.length,listaC.length],[30,68,66,66]);
assert.equal(new Set(articulos.map(x=>x.nombre)).size,200);
assert.equal(new Set(articulos.flatMap(x=>x.frases)).size,400);
// Publicar solo los datos del turno en la simulación. Los modelos y el
// sonido se empaquetan aparte para los clientes que dibujan la sucursal.
assert.equal(elenco.length,17);
const especiales=Object.fromEntries(elenco.map(({id,name,visits})=>{
  const base=specs[id].base;
  assert.ok(bases[base]);
  assert.equal(visits.length,4);
  return [id,{name,base,visits:visits.map(({item,lines},slot)=>{
    assert.equal(lines.length,3);
    const {size}=crearArticulo({id,slot});
    return {item,lines,w:+size.x.toFixed(4),h:+size.y.toFixed(4),big:true}
  })}]
}));
assert.equal(Object.keys(especiales).length,elenco.length);
const aviso='// Generado con tools/npc22/construir.mjs. Editar los módulos fuente.\n';
const catalogo=aviso+'(()=>{\n'+read('perfiles.js').replace(/export /g,'')+'\nQX.catalogo22={perfil,bases,nombresPorBase,objetos:'+JSON.stringify(articulos,null,1)+',especiales:'+JSON.stringify(especiales,null,1)+'};\n})();\n';
const licence='/*\n'+read('node_modules/three/LICENSE')+'\n*/';
const cfg={entryPoints:['integracion.js'],bundle:true,format:'iife',target:'es2020',minify:true,legalComments:'none',write:false,banner:{js:aviso+licence}};
const output=await build(cfg);
fs.writeFileSync(path.join(root,'figuras22.js'),output.outputFiles[0].contents);
fs.writeFileSync(path.join(root,'catalogo22.js'),catalogo);
console.log('30 × 10 modelos, 200 artículos y 400 parlamentos. Además 17 invitados, 68 envíos y 204 parlamentos.');
