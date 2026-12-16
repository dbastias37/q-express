'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {QX:q,sim,config}=require('../tools/base.cjs');
require('../dist/js/apariencia.js');
const ficha=q.apariencia.trabajador({base:5,variante:7,ojos:4,peinado:13,gorro:3,tinte:10},' Inés    Díaz ');
const otra=q.apariencia.trabajador({...ficha.apariencia,gorro:0,tinte:1},'Abel');
assert.equal(ficha.nombre,'Inés Díaz');
assert.equal(q.apariencia.nombre('<img src=x>'),'');
const personal=s=>s.players[0].trabajador22;
function comprobar(s){
  assert.deepEqual(personal(s),ficha);
  if(s.inicio16)assert.deepEqual(personal(s.inicio16),ficha)
}
async function guardado(){
  const local=new Map(),tab=new Map();
  const storage=m=>({getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)});
  vm.runInNewContext(fs.readFileSync(require.resolve('../dist/js/conexion.js'),'utf8'),{
    QX:q,JSON,localStorage:storage(local),sessionStorage:storage(tab),addEventListener(){},removeEventListener(){},setInterval(){},clearInterval(){}
  });
  let vista;
  const conectar=()=>q.conexion({sim,config,onView:v=>{vista=v},onError:assert.fail});
  const c=conectar();
  await c.local(1,false,true,true,'normal',null,null,true,ficha);
  comprobar(vista);assert(vista.practice);assert.equal(local.size,0);
  await c.local(1,false,false,true,'normal',null,null,true,ficha);
  comprobar(vista);assert(!vista.practice);comprobar(c.campaign);
  c.pause(true);assert(c.restart());comprobar(vista);c.stop();
  const original=local.get('qx17:individual'),practica=conectar();
  await practica.local(1,false,true,true,'normal',null,null,true,otra);
  assert.deepEqual(personal(vista),otra);practica.stop();
  assert.equal(local.get('qx17:individual'),original);
  const continuar=conectar();
  await continuar.local(1,true,false,true,'normal',null,null,true,otra);
  comprobar(vista);continuar.stop();
  const duo=conectar();
  await duo.local(1,false,false,false,'normal',null,null,true,ficha);
  assert(vista.players.length===2&&vista.players.every(p=>!p.trabajador22.apariencia));duo.stop();

  const partida=q.partida(config,{sim,state:JSON.parse(original).s}),s=partida.state;
  s.phase='lost';assert(partida.command(0,{op:'retry'}).ok);comprobar(s);
  for(let dia=1;dia<=7;dia++){
    s.phase='balance';s.history.push({});assert(partida.command(0,{op:'buy',x:'ahorro'}).ok);
    assert.equal(s.day,dia);comprobar(s);
  }
  assert.equal(partida.view(0).scene,1);
  comprobar(q.partida(config,{sim,state:structuredClone(s)}).view(0));
  console.log('OK · Perfil de campaña, inducción, guardado, reintento, traslado y aislamiento de dúo.')
}
function retrato(){
  require('../dist/js/figuras22.js');
  require('../dist/js/retrato-hud.js');
  let imagen;
  const ctx={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:f=>{imagen=f.data}};
  const canvas={getContext:()=>ctx};
  const foto=trabajador22=>{
    q.retratoHUD(canvas,{i:0,players:[{trabajador22}]});
    assert(imagen.some((v,i)=>i%4===3&&v===255));
    return imagen
  };
  const inicial=foto(ficha);
  assert.equal(foto(structuredClone(ficha)),inicial);
  assert.notDeepEqual(foto(otra),inicial,'Cambiar solo el gorro o el pelo debe actualizar el retrato');
  console.log('OK · El retrato se reutiliza por apariencia y cambia entre dos perfiles con el mismo modelo y uniforme.')
}
guardado().then(retrato).catch(e=>{console.error(e);process.exitCode=1});
