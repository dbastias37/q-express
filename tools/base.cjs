'use strict';
const path=require('node:path');
require('../dist/js/planta.js');require('../dist/js/sedes16.js');require('../dist/js/catalogo22.js'); QX.mision=true;
global.CANNON=require('../dist/qbits/cannon.min.js');
global.QBitsFrameClock=require('../dist/qbits/frame-clock.js');
for(const f of ['qbits/physics-manager',...['geometria','arquitectura','atencion','bodega','despacho','servicios','calle','barrio16','equipo','tienda','juguetes06','libreria18','retos18','local05','local06','local18','movimiento','operacion','puestos','fila13','embalaje14','clientes22','semana16','mejoras21','robot21','energia','gestos','jornada','guia'].map(x=>'js/'+x)])require('../dist/'+f+'.js');
const config=require('../dist/datos/jornadas.json');
const scene=QX.construir(),sim=QX.simular(scene);scene.caras.length=0;
module.exports={config,sim,QX:global.QX};
