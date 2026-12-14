globalThis.QX_MAPA=Number(process.env.QX_MAPA||0);
for(let i of ['planta','sedes16','geometria','arquitectura','atencion','bodega','despacho','servicios','calle','barrio16','equipo','tienda','juguetes06','libreria18','retos18','local05','local06','local18'])require('../dist/js/'+i+'.js');
module.exports=QX.construir();
