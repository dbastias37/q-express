// Empaquetado sin dependencias para un Worker ES. El cliente se sirve con
// rutas locales independientes. Sólo se publica dist, nunca las salas del host.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const dir=process.argv[2];
if(!dir||path.resolve(dir)===path.join(root,'dist'))throw Error('Usa una salida distinta de dist');
const types={'.ogg':'audio/ogg','.mp3':'audio/mpeg','.js':'text/javascript','.json':'application/json','.css':'text/css','.html':'text/html','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff':'font/woff','.txt':'text/plain'};
const web=path.join(root,'dist'),files={};
for(const file of fs.readdirSync(web,{recursive:true})){
 const name=path.join(web,file),mime=types[path.extname(file)];
 if(!mime||!fs.statSync(name).isFile()||file==='servicio.json')continue;
 files['/'+file.split(path.sep).join('/')]=[mime,fs.readFileSync(name).toString('base64')]
}
const {sim,config}=require('../tools/base.cjs');
const {fuente,mundo}=require('../tools/sedes.cjs');
const layouts=[0,1,2,3,4,5].map(i=>{
 const {scene}=mundo(i).sim;
 return {obstaculos:scene.obstaculos.map(({id,x,y,z,w,h,d,angle})=>({id,x,y,z,w,h,d,angle})),
   puertas:scene.puertas.map(({id,x,y,z})=>({id,x,y,z}))}
});
const obs=layouts.flatMap(m=>m.obstaculos);
let parts=[
 'const CANNON=(()=>{let module={exports:{}},exports=module.exports;\n'+read('dist/qbits/cannon.min.js')+'\nreturn module.exports})();',
 read('dist/qbits/frame-clock.js'),read('dist/qbits/physics-manager.js'),
 fuente(true),'const mapas='+JSON.stringify(layouts)+',cache=[]; function mundo(i){return cache[i]??=crearMapa(i,mapas[i])} const QX=mundo(0).QX;',
 read('tools/autoridad.cjs').replace('module.exports={motor,check};',''),
 require('../tools/audio.cjs').toString(),
 'const config='+JSON.stringify(config)+';',
 'const files='+JSON.stringify(files)+';',read('online/worker.js')
];
fs.mkdirSync(path.join(dir,'server'),{recursive:true});
fs.writeFileSync(path.join(dir,'server/index.js'),parts.join('\n;\n'));
const manifest=path.resolve('.openai/hosting.json');
if(fs.existsSync(manifest)){
 fs.mkdirSync(path.join(dir,'.openai'),{recursive:true});
 fs.copyFileSync(manifest,path.join(dir,'.openai/hosting.json'))
}
console.log('Worker de Q-Express · '+Object.keys(files).length+' recursos · '+obs.length+' obstáculos.');
