'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const temp=!process.env.QX_EVIDENCIA;
if(temp)process.env.QX_EVIDENCIA=fs.mkdtempSync(path.join(os.tmpdir(),'qx17-evidencia-'));
(async()=>{
 try{
   require('./sucursales17.cjs');
   require('./campana17.cjs');
   require('./guardado17.cjs')(process.env.QX_EVIDENCIA);
   require('./relevo17.cjs')(process.env.QX_EVIDENCIA);
   await require('./reconexion17.cjs')(process.env.QX_EVIDENCIA)
 }finally{if(temp)fs.rmSync(process.env.QX_EVIDENCIA,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
