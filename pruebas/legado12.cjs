// Reproducir las rutas grabadas en las ediciones 7 a 12 con la versión
// original del plan. Se ejecuta en un proceso aparte del ensayo de la 13.
if(require.main===module){
 const {execFileSync}=require('node:child_process');
 const cases=["tienda", "consumo", "dopamine", "jugar", "operaciones", "rutas", "jornada", "proyeccion", "prestigio07", "movimiento08", "induccion", "modos09", "niveles10", "jornada12", "sonido", "red", "campana-red"];
 for(const test of cases)execFileSync(process.execPath,['--require',__filename,'pruebas/'+test+'.cjs'],{stdio:'inherit'})
}else{
 const config=require('../dist/datos/jornadas.json');
 config.version=1;
 config.rutas[1].nombreProvisional='Rancagua'
}
