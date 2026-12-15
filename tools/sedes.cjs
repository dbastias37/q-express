// Cada mundo mantiene su propio QX y su propia simulación de colisiones.
// El servidor no cambia ninguna variable global al alternar entre salas.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const cache=new Map();
const read=name=>fs.readFileSync(path.join(__dirname,'../dist/js',name+'.js'),'utf8');
const physics=read('../qbits/physics-manager').replace('globalThis.QBitsPhysics=', 'QBitsPhysics=');
const logic=['catalogo22','equipo','movimiento','operacion','puestos','tienda','juguetes06','libreria18','retos18','fila13','embalaje14','clientes22','semana16','mejoras21','robot21','energia','gestos','jornada','guia','accion'];
const geom=['geometria','arquitectura','atencion','bodega','despacho','servicios','calle','barrio16'];
function fuente(worker=false){
 const files=worker?logic:[...geom,...logic,'local05','local06','local18'];
 return 'function crearMapa(index,datos){let QBitsPhysics;\n'+physics+'\n'+read('planta').replace('globalThis.QX =','const QX =')+'\nQX.mision=true;\n'+
   read('sedes16').replace('globalThis.QX_MAPA','index')+'\n;'+files.map(read).join('\n;\n')+
   '\n;const scene='+(worker?'{...datos,p:QX.planta,piezas:[]}':'QX.construir()')+';const sim=QX.simular(scene);if(scene.caras)scene.caras.length=0;return {QX,sim}}'
}
function mundo(i){
 const base=require('./base.cjs');
 if(!i)return base;
 if(![1,2,3,4,5].includes(i))throw Error('Sucursal no disponible');
 if(!cache.has(i)){
   const make=Function('return '+fuente())();
   cache.set(i,{...make(i),config:base.config})
 }
 return cache.get(i)
}
module.exports={mundo,fuente};
