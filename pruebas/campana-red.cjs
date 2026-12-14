// Grabamos la entrada de los dos controladores con el paso físico de 1/60 s.
// Después, dos clientes vuelven a recorrerla por HTTP sin tocar el estado del servidor.
'use strict';
const assert=require('node:assert/strict'),start=require('./inicio.cjs'),service=require('../servidor.cjs');
const path=require('node:path'),fs=require('node:fs'),os=require('node:os');
const {config:{version}}=require('../tools/base.cjs');
const current=version>=13,packing=version>=14;
// Repetir el mismo sorteo de mercancía al reproducir las dos tarjetas.
// Solo la grabación y la apertura del tercer día usan este valor.
const fixed=()=>.78;
function record(practice){
const tape=[];
const opt={caminar:true,
 step(i,p){
   const last=tape.at(-1);
   if(!last?.steps||last.i!==i||last.steps.length>=10)tape.push({i,steps:[]});
   tape.at(-1).steps.push([p.x,p.y,p.z,p.yaw,p.pitch])
 },
 onTime(t,before){tape.push(before===null?{at:t}:{delay:t-before})},
 trace(i,action,{ok}){tape.push({i,action,ok})}
};
if(current){
 const random=Math.random;
 try{
   if(packing)Math.random=fixed;
   require('./turno13.cjs')({one:false,days:practice?1:packing?3:2,practice,capture:opt})
 }finally{Math.random=random}
 return tape
}
if(practice){
 const {sim,QX:q,config}=require('../tools/base.cjs');
 const g=q.partida(config,{sim,solo:true,practice:true});
 const f=q.flujo(g,sim,opt);
 f.open().next(400).intake(0);
 f.go(0,17.86,5.61).doIt(0,'present').desk().doIt(1,'draft',null,'L1','R101').doIt(1,'record');
 f.retire(0).ship('Q201').cargo('Q201').relay().finish()
}else{
const f=start(opt);
f.open().intake(0).intake(1).intake(2).docs().at(30).retire(0).at(65).ship('Q201').cargo('Q201').at(82).relay().at(95).retire(1).at(165).retire(2).at(177).relay().at(230).ship('Q202').cargo('Q202').finish().buy('mesa');
f.open().intake(0).intake(1).intake(2).docs();
for(let n of [0,1])f.pickup(n).doIt(f.A(),'put','M'+(n+1));
for(let n of [0,1]){f.at(n?45:30).call(n);f.doIt(f.A(),'take',null,null,f.R(n));f.deliver(n)}
f.at(83).relay().at(95).ship('Q301').cargo('Q301').at(165).retire(2).at(177).relay().at(230).ship('Q302').cargo('Q302').finish();
}
return tape
}
async function replay(bridge,practice=false){
const tape=record(practice);
let time=500000,epoch,req=0,actions=0,steps=0,checks=0;
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'astra-completa-')),svc=service({dir,now:()=>time});
try{
 if(!bridge)await new Promise(resolve=>svc.server.listen(0,'127.0.0.1',resolve));
 const url=bridge?'':('http://127.0.0.1:'+svc.server.address().port+'/sala');
 async function call(body){
  req++;if(bridge)return bridge(body,time);
  const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  const a=await r.json();assert.equal(r.status,200,a.error);return a
 }
 if(!practice){
   for(const [request,expected] of [['facil','facil'],['dificil','dificil'],['inventado','normal'],[{id:'dificil',permisoS:500},'normal']]){
     const host=await call({type:'create',difficulty:request});
     const code=host.code,guest=await call({type:'join',code,difficulty:'normal'});
     const sync=await call({type:'sync',code,token:guest.token,session:guest.session,difficulty:'facil'});
     if(!bridge)svc.rooms.delete(code); // Forzar la restauración desde el archivo de la sala.
     const resume=await call({type:'resume',code,token:host.token,difficulty:'dificil'});
     for(const a of [host,guest,sync,resume])assert.equal(a.view.difficulty,expected)
   }
   console.log('OK · Dificultad del anfitrión compartida e inmutable al entrar, sincronizar y reanudar · '+(bridge?'Worker y SQLite':'HTTP local'))
 }
 const one=await call({type:'create',practice,difficulty:practice?'dificil':'normal'}),two=await call({type:'join',code:one.code,practice:!practice,difficulty:'facil'});
 assert.equal(one.view.difficulty,'normal');assert.equal(two.view.difficulty,'normal');
 assert.equal(one.view.practice,practice);assert.equal(two.view.practice,practice);assert.equal(two.view.players.length,2);
 const players=[one,two].map(({code,session,token})=>({type:'sync',code,session,token}));let old='prep';
 tape.splice(1,0,{i:1,action:{op:'role',x:'D',day:0},ok:true});
 for(let t of tape){
   if('delay' in t){time+=t.delay;continue}
   if('at' in t){time=Math.max(time,epoch+t.at);continue}
   if(t.steps){time+=current?t.steps.length*17:Math.ceil(t.steps.length*1000/60);steps+=t.steps.length}else{if(!current)time+=120;actions++}
   const random=Math.random;let data;
   try{
     if(packing&&t.action?.op==='buy'&&t.action.day===1)Math.random=fixed;
     data=await call({...players[t.i],action:t.action,steps:t.steps,id:'ac'+req})
   }finally{Math.random=random}
   if(data.correct||t.action&&t.ok!==data.result.ok)throw Error(JSON.stringify({t,req,phase:data.view.phase,elapsed:data.view.t,why:data.result,position:data.view.players[t.i]}));
   assert.equal(data.view.practice,practice);
   assert.equal(data.view.difficulty,'normal');
   const pour=t.action?.op==='pack'&&t.action.x==='pour'&&t.ok&&data.view.list.some(o=>o.pack?.pours.length===5);
   if(current&&(t.action?.op==='receipt'&&t.ok||pour)){
     const prev=data.view;
     if(!bridge)svc.rooms.delete(one.code);
     for(const p of players){
       const res=await call({...p,type:'resume'});p.session=res.session;
       assert.deepEqual(res.view.shift.people,prev.shift.people);
       assert.deepEqual(res.view.players[t.i].receipt,prev.players[t.i].receipt);
       if(pour){
         assert.deepEqual(res.view.players[t.i].bundle,prev.players[t.i].bundle);
         assert.deepEqual(res.view.list.find(o=>o.code===t.action.code).pack,prev.list.find(o=>o.code===t.action.code).pack)
       }
     }
   }
   if(t.action?.op==='read'){
     assert.equal(t.action.k,1);
     assert(data.view.list.find(o=>o.code===t.action.code)?.read);
     checks++
   }
   if(practice&&!current){
     const tip=require('../tools/base.cjs').QX.consejo(data.view,false);
     assert.notEqual(tip.hot,'swap');assert.equal(data.view.t,0)
   }
   if(old==='prep'&&data.view.phase==='live')epoch=time;
   old=data.view.phase
 }
 const [v,w]=await Promise.all(players.map(async p=>(await call(p)).view));
 assert.equal(checks,practice?1:packing?17:current?9:6);
 assert.deepEqual(v.history,w.history);
 if(current){
   assert.equal(v.phase,practice?'end':'balance');
   assert(v.locked&&v.closed.every(Boolean));assert.equal(v.shift.people.length,0);
   if(!practice){
     const totals=[[3,2,0],[6,3,0]];
     if(packing){
       totals.push([8,4,0]);
       assert.equal(v.history[2].audit.packed.length,2);
       assert(v.history[2].audit.packed.every(q=>q.status==='Cargada'))
     }
     assert.deepEqual(v.history.map(d=>[d.stats.delivered,d.stats.loaded,d.claims]),totals)
   }
   console.log('OK · Edición '+version+' · '+(bridge?'Worker y SQLite':'HTTP')+' · '+(practice?'tutorial':packing?'tres días con embalaje':'dos días')+' · fila y recibos al reanudar · '+req+' respuestas · '+steps+' pasos');
   return
 }
 assert.equal(v.phase,'end');
 if(practice){
   assert(v.closed.every(Boolean));assert.equal(v.swaps,1);assert.equal(v.money,0);
   assert.equal(v.history.length,0);assert.equal(v.t,0);assert.equal(v.stats?.loaded??w.stats?.loaded,1);
   console.log('OK · Tutorial cooperativo · '+(bridge?'Worker y SQLite':'HTTP local')+' · dos tarjetas, un relevo, dos firmas, '+req+' respuestas');
   return
 }
 assert.equal(v.history.length,2);
 for(const a of v.history){assert.equal(a.stats.loaded,2);assert.equal(a.stats.delivered,3);assert.equal(a.swaps,2);assert.equal(a.claims,0)}
 assert.equal(v.money,110);console.log('OK · Campaña íntegra · '+(bridge?'Worker y SQLite locales':'HTTP local')+' · '+req+' respuestas · '+actions+' acciones · '+steps+' pasos físicos · tiempos de marcha y tránsitos incluidos · '+v.history.map(v=>v.day+' '+v.points+' pts').join(' · ')+' · mesa y saldo '+v.money)
 }finally{if(svc.server.listening)svc.server.close();fs.rmSync(dir,{recursive:true,force:true})}
}
module.exports=async bridge=>{await replay(bridge);await replay(bridge,true)};
if(require.main===module)module.exports().catch(e=>{console.error(e.message);process.exitCode=1});
