'use strict';
// El anfitrión solo ejecuta solicitudes del protocolo de salas. No hay un
// proxy de archivos, una consola remota ni un puerto de gestión entrante.
const crypto=require('node:crypto');
const VERSION='qx-host-1';
const OFFICIAL='https://q-express-sz03.onrender.com';
const PATH='/host-v1';
const fail=(status,message)=>Object.assign(new Error(message),{status});
const proof=nonce=>Buffer.from(VERSION+'\n'+nonce);
const json=data=>{try{return JSON.parse(data.toString())}catch{return null}};
const isMethod=b=>b&&typeof b==='object'&&!Array.isArray(b)&&
 ['create','join','resume','sync','scores','score','startScore'].includes(b.type);

function relay(publicKey,{timeout=8500}={}){
 const {WebSocketServer}=require('ws');
 const wss=new WebSocketServer({noServer:true,maxPayload:1024*1024,perMessageDeflate:false});
 const key=crypto.createPublicKey(publicKey);
 let active=null,sequence=0,closed=false;
 const waiting=new Map();
 function clear(socket){
   if(socket!==active)return;
   active=null;
   for(const pending of waiting.values()){
     clearTimeout(pending.timer);
     pending.reject(fail(503,'El anfitrión perdió la conexión. Reintentando…'));
   }
   waiting.clear()
 }
 wss.on('connection',socket=>{
   const nonce=crypto.randomBytes(32).toString('hex');
   let verified=false;
   const timer=setTimeout(()=>socket.terminate(),6000);
   socket.on('error',()=>socket.terminate());
   socket.on('close',()=>{clearTimeout(timer);clear(socket)});
   socket.on('pong',()=>socket.alive=true);
   socket.on('message',bytes=>{
     const msg=json(bytes);
     if(!msg)return socket.close(1008,'Formato');
     if(!verified){
       if(msg.v!==VERSION||typeof msg.proof!=='string'||msg.proof.length!==88||
          !crypto.verify(null,proof(nonce),key,Buffer.from(msg.proof,'base64')))
         return socket.close(1008,'Firma o versión no válida');
       if(active&&active!==socket)return socket.close(1008,'Ya hay un anfitrión conectado');
       clearTimeout(timer);active=socket;socket.alive=true;verified=true;
       return socket.send(JSON.stringify({v:VERSION,ready:true}))
     }
     if(socket!==active)return;
     const pending=waiting.get(msg.id);
     if(!pending)return;
     waiting.delete(msg.id);clearTimeout(pending.timer);
     if(msg.status===200&&msg.data)pending.resolve(msg.data);
     else pending.reject(fail([400,403,404,409,410,429,503].includes(msg.status)?msg.status:502,
       typeof msg.error==='string'?msg.error:'Respuesta del anfitrión inválida.'))
   });
   socket.send(JSON.stringify({nonce,v:VERSION}))
 });
 const monitor=setInterval(()=>{
   if(!active)return;
   if(!active.alive){active.terminate();return}
   active.alive=false;active.ping()
 },25000);
 monitor.unref();
 function attach(server){
   server.on('upgrade',(req,socket,head)=>{
     if(closed||req.url!==PATH||req.headers.origin||wss.clients.size>=12)return socket.destroy();
     wss.handleUpgrade(req,socket,head,ws=>wss.emit('connection',ws))
   });
   server.once('close',stop)
 }
 function stop(){
   if(closed)return;
   closed=true;clearInterval(monitor);
   for(const ws of wss.clients){clear(ws);ws.terminate()}
   wss.close()
 }
 async function request(data){
   if(!isMethod(data))throw fail(400,'Solicitud de sala inválida.');
   if(!active||active.readyState!==1)throw fail(503,'El anfitrión está desconectado. Inténtalo cuando encienda su PC.');
   if(waiting.size>=160||active.bufferedAmount>512*1024)throw fail(503,'Servidor ocupado. Vuelve a intentar.');
   const id=++sequence;
   return new Promise((resolve,reject)=>{
     const timer=setTimeout(()=>{waiting.delete(id);reject(fail(503,'Esperando al anfitrión…'))},timeout);
     waiting.set(id,{resolve,reject,timer});
     active.send(JSON.stringify({id,data}),err=>{
       if(err&&waiting.delete(id)){clearTimeout(timer);reject(fail(503,'Conexión interrumpida.'))}
     })
   })
 }
 return {attach,request,stop,status:()=>({salas:true,relay:true,hostOnline:active?.readyState===1,version:VERSION})}
}

function dial({url=OFFICIAL,privateKey,api,report=()=>{},retry=2000}){
 const to=new URL(PATH,url);
 if(to.protocol!=='https:'&&!(to.protocol==='http:'&&to.hostname==='127.0.0.1'))throw Error('Se necesita HTTPS.');
 to.protocol=to.protocol==='https:'?'wss:':'ws:';
 const key=crypto.createPrivateKey(privateKey);
 const {WebSocket}=require('ws');
 let current=null,closed=false,wake,repeat=retry,online=false;
 function connect(){
   if(closed)return;
   const ws=current=new WebSocket(to,{handshakeTimeout:60000,maxPayload:64*1024,perMessageDeflate:false});
   let signed=false,reason='',watch;
   const heartbeat=()=>{clearTimeout(watch);watch=setTimeout(()=>ws.terminate(),60000);watch.unref()};
   ws.on('open',heartbeat);ws.on('ping',heartbeat);
   ws.on('message',bytes=>{
     if(closed||ws!==current)return;
     heartbeat();
     const msg=json(bytes);
     if(!msg)return ws.terminate();
     if(!signed){
       if(msg.v!==VERSION||typeof msg.nonce!=='string'||!/^[0-9a-f]{64}$/.test(msg.nonce))return ws.terminate();
       const signature=crypto.sign(null,proof(msg.nonce),key).toString('base64');
       signed=true;return ws.send(JSON.stringify({v:VERSION,proof:signature}))
     }
     if(!online){
       if(msg.v!==VERSION||!msg.ready)return ws.terminate();
       repeat=retry;online=true;report(true,'Web oficial conectada');return
     }
     if(!Number.isSafeInteger(msg.id)||!isMethod(msg.data))return ws.terminate();
     if(ws.bufferedAmount>2*1024*1024)return ws.terminate();
     let reply;
     try{reply={id:msg.id,status:200,data:api(msg.data)}}
     catch(e){reply={id:msg.id,status:e.status||400,error:e.status?e.message:'Solicitud inválida'}}
     ws.send(JSON.stringify(reply))
   });
   ws.on('error',err=>{reason=err.message.includes('503')?'Render no disponible (503)':'Sin conexión con el enlace oficial'});
   ws.on('close',(code,detail)=>{
     clearTimeout(watch);
     if(closed||ws!==current)return;
     online=false;
     report(false,code===1008?detail.toString():reason||'Web oficial desconectada');
     wake=setTimeout(connect,repeat+Math.floor(Math.random()*retry*.25));
     repeat=Math.min(60000,repeat*2)
   })
 }
 connect();
 return {get online(){return online},stop(){closed=true;online=false;clearTimeout(wake);current?.terminate()}}
}
module.exports={relay,dial,VERSION,OFFICIAL,isMethod};
