'use strict';
// Regresión del manejador HTTP compilado y del SQL, con el SQLite integrado en Node 22.13+.
const {DatabaseSync}=require('node:sqlite'),db=new DatabaseSync(':memory:'),fs=require('node:fs'),cp=require('node:child_process'),os=require('node:os'),path=require('node:path');
const assert=require('node:assert/strict');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'astra-worker-'));
const env={DB:{prepare(sql){const q=db.prepare(sql);return {bind(...args){return {async first(){return q.get(...args)},async run(){return {meta:q.run(...args)}}}}}}}};
(async()=>{
 cp.execFileSync(process.execPath,['online/build.cjs',dir],{stdio:'inherit'});
 db.exec(fs.readFileSync('online/drizzle/0000_salas.sql','utf8'));
 fs.writeFileSync(path.join(dir,'package.json'),'{"type":"module"}');
 const worker=(await import(require('node:url').pathToFileURL(path.join(dir,'server/index.js')))).default,url='https://ejemplo.invalid/';
 for(let path of ['','luz.webp','datos/publico.json','js/jornada.js']){
   let r=await worker.fetch(new Request(url+path),env);assert.equal(r.status,200);
   assert(Buffer.from(await r.arrayBuffer()).equals(fs.readFileSync('dist/'+(path||'index.html'))))
 }
 const send=async(b,n=200)=>{
   let r=await worker.fetch(new Request(url+'sala',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}),env);
   let v=await r.json();assert.equal(r.status,n,v.error);return v
 };
 const clock=Date.now;let mark=10000;Date.now=()=>mark;
 const p=await send({type:'create'}),code=p.code,d=await send({type:'join',code});
 await send({type:'join',code},409);
 let id=0;
 const run=(player,op,x,cmd='a'+ ++id)=>send({type:'sync',code,token:player.token,session:player.session,action:{op,x,day:0},id:cmd});
 let v=await Promise.all([run(p,'role','A'),run(d,'role','A')]);assert.equal(v.filter(k=>k.result.ok).length,1);
 const user=v[0].result.ok?p:d;
 const alt=user===p?d:p;assert((await run(alt,'role','D')).result.ok);
 for(let u of [p,d])assert((await run(u,'punch')).result.ok);
 await Promise.all([run(p,'ready'),run(d,'ready')]);
 let old=await send({type:'resume',code,token:user.token});assert(old.view.players.every(k=>k.ready));assert.equal(old.view.players[user.i].role,'A');
 console.log('OK · Worker ES y SQLite · cuatro recursos idénticos, carrera por Atención, dos fichajes, confirmaciones concurrentes y reanudación');
 try{await require('./campana-red.cjs')(async (b,time)=>{mark=time;return send(b)})}finally{Date.now=clock}
})().catch(e=>{console.error(e.message,e.stack?.slice(0,480));process.exitCode=1}).finally(()=>{db.close();fs.rmSync(dir,{recursive:true,force:true})});
