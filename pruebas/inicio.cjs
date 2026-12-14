const {config,sim,QX:q}=require('../tools/base.cjs');require('./flujo.js');
module.exports=(opt={})=>{
 const g=q.partida(opt.config||config,{solo:true,sim});
 const f=q.flujo(g,sim,opt);return Object.assign(f,{g,sim})
};
