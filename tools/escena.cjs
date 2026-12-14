const scene = require('./modelo.cjs');
require('../dist/js/luz.js');
let info=QX.empaquetar(scene,Number(process.argv[2])||32);
console.error(info);
const fs=require('fs');
if(info.h>4096)throw Error('Atlas demasiado alto');
fs.writeFileSync('dist/luz'+(QX.local.i||'')+'.json',JSON.stringify(info));
console.log(scene.caras.length,scene.luces.length,info.h);
for(const l of scene.luces)console.log(...l);
for(const c of scene.caras){
 let shadow = c.hoja<0 && !c.key && !['film','glass','skyroof','light'].includes(c.m);
 console.log(+shadow,...(c.lm||[0,0,0,0]),...c.v.flat(),...c.n)
}
