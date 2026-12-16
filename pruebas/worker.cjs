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
 for(let path of ['','luz.webp','datos/publico.json','js/jornada.js','audio/sol.ogg']){
   let r=await worker.fetch(new Request(url+path),env);assert.equal(r.status,200);
   assert(Buffer.from(await r.arrayBuffer()).equals(fs.readFileSync('dist/'+(path||'index.html'))))
 }
 const song=await worker.fetch(new Request(url+'audio/sol.ogg',{headers:{Range:'bytes=0-3'}}),env);
 assert.equal(song.status,206);assert.equal(song.headers.get('content-type'),'audio/ogg');
 assert.equal(await song.text(),'OggS');
 const send=async(b,n=200)=>{
   let r=await worker.fetch(new Request(url+'sala',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}),env);
   let v=await r.json();assert.equal(r.status,n,v.error);return v
 };
 const clock=Date.now;let mark=10000;Date.now=()=>mark;
 const p=await send({type:'create'}),code=p.code,d=await send({type:'join',code});
 await send({type:'join',code},409);
 let id=0;
 const run=(player,op,x,cmd='a'+ ++id)=>send({type:'sync',code,token:player.token,session:player.session,action:{op,x,day:0},id:cmd});
 const wave=await send({type:'sync',code,token:p.token,session:p.session,action:{op:'emote',kind:'saludo',day:0},id:'saludo'});
 assert(wave.result.ok);mark+=300;
 const other=await send({type:'sync',code,token:d.token,session:d.session});
 assert.equal(other.view.emotes[0].age,.3);assert.equal(other.view.emotes[1],null);
 const v=await Promise.all([run(p,'punch'),run(d,'punch')]);
 assert(v.every(k=>k.result.ok));
 const old=await send({type:'resume',code,token:p.token});
 assert(old.view.players.every(k=>k.punched&&!k.role));assert.equal(old.view.phase,'live');
 const pause=(who,paused,restart=false)=>send({type:'sync',code,token:who.token,session:who.session,
   day:0,attempt:old.view.attempt,pause:paused,restart});
 await pause(old,true);mark+=200;
 const frozen=await pause(d,true);assert(frozen.view.pausedTogether);
 mark+=900;assert.equal((await pause(old,true,true)).view.clock,frozen.view.clock);
 const again=await pause(d,true,true);
 assert.equal(again.view.phase,'prep');assert.equal(again.view.attempt,old.view.attempt+1);
 assert.equal((await pause(old,false)).view.clock,0);
 console.log('OK · Worker y SQLite · recursos idénticos, entradas concurrentes y reanudación');
 try{await require('./campana-red.cjs')(async (b,time)=>{mark=time;return send(b)})}finally{Date.now=clock}
})().catch(e=>{console.error(e.message,e.stack?.slice(0,480));process.exitCode=1}).finally(()=>{db.close();fs.rmSync(dir,{recursive:true,force:true})});
