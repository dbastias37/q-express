// Registra las órdenes que el cliente real envía a Web Audio. No simula la audición.
'use strict';
const make=require('./inicio.cjs'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const {QX:q,config}=require('../tools/base.cjs');
require('../dist/js/pantallas10.js');
const words=require('../dist/datos/dialogos_es_CL.json'),noop=()=>{};
function client(f,i){
 const played=[],nodes={};
 const node=k=>nodes[k]??={innerHTML:'',classList:{add:noop,toggle:noop},querySelector:()=>null,querySelectorAll:()=>[],insertAdjacentHTML:noop,replaceChildren:noop,style:{setProperty:noop}};
 let receive;
 class Context{
   currentTime=0;
   createOscillator(){return {frequency:{},connect:noop,start(){played.push(this.frequency.value)},stop:noop}}
   createGain(){return {connect:noop,gain:{setValueAtTime:noop,exponentialRampToValueAtTime:noop}}}
   createStereoPanner(){return {connect:noop,pan:{}}}
   close(){return Promise.resolve()}
 }
 const scope={QX:{...q,proyectar:()=>({sync:noop,draw:noop}),conexion(opt){receive=opt.onView;return {id:i,step:noop}}},document:{body:node('body'),getElementById:node},AudioContext:Context,window:{PACK:true},performance};
 vm.runInNewContext(fs.readFileSync('dist/js/mision.js','utf8'),scope);
 const ui=scope.QX.misionUI({sim:f.sim,O:{},avisar:noop,clear:noop,draw:noop,basic:{icon:()=>''},config,words,foley:noop});
 const update=()=>receive(f.g.view(i));
 update();ui.close();if(i===f.D())ui.open('pc');
 return {played,update,ui,alert:()=>nodes.critical.innerHTML,high:()=>played.filter(n=>n===1180).length}
}
let f=make().open().intake(0).intake(1).intake(2).docs().at(30).retire(0).at(65).ship('Q201').cargo('Q201').at(90).relay().at(95).call(1).pickup(1).desk().at(124.999);
const A=client(f,f.A()),D=client(f,f.D());
for(const [t,count] of [[125,1],[125.1,1],[155,3],[155.1,3],[160,3]]){
 f.at(t);A.update();D.update();assert.equal(A.high(),0);assert.equal(D.high(),count);
 assert.equal(D.ui.mode,'pc');assert(D.alert().includes('R102'));
 if(t<155)assert(!A.alert().includes('R102'));else assert(A.alert().includes('R102'))
}
assert(A.played.includes(97)&&D.played.includes(97));
f.at(164).deliver(1);A.update();D.update();assert(!D.alert().includes('R102'));
console.log('OK · Web Audio instrumentado · PC abierto, R102 privado 1 + 2 pitidos, Atención 0, golpe en ambos, alerta retirada');
