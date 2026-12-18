// Autoridad para dos clientes. HTTP estándar y persistencia por reemplazo atómico.
// No se sirven las partidas, los tokens ni las herramientas de pruebas.
'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto'),os=require('node:os');
const {QX,config,sim}=require('./tools/base.cjs');
const root=path.resolve(__dirname,'dist');
const secret=()=>crypto.randomBytes(24).toString('base64url');
const roomId=()=>Array.from({length:6},()=> 'ABCDEFHJKMNPQRSTUVWXYZ23456789'[crypto.randomInt(30)]).join('');
const types={'.ogg':'audio/ogg','.js':'text/javascript','.json':'application/json','.css':'text/css','.html':'text/html','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff':'font/woff','.txt':'text/plain'};
const {motor,check}=require('./tools/autoridad.cjs');
const frame=require('./tools/estado-red.cjs');
const {relay,isMethod,VERSION}=require('./tools/enlace.cjs');
const oggResponse=require('./tools/audio.cjs');
function servicio({dir=process.env.QX_DATA||path.join(__dirname,'partidas'),now=Date.now,remote=null,info=()=>({}),allow=()=>true,publicOrigin=()=>null}={}){
 const instance=crypto.randomUUID();
 const rooms=new Map();fs.mkdirSync(dir,{recursive:true,mode:0o700});
 const file=code=>path.join(dir,code+'.json');
 function save(o){
   const {code,tokens,epoch,game}=o;
   fs.writeFileSync(file(code)+'.tmp',JSON.stringify({code,tokens,epoch,state:game.state}),{mode:0o600});
   fs.renameSync(file(code)+'.tmp',file(code));o.lastSave=now()
 }
 const {api:dispatch,advance,init,move}=motor({config,sim,secret,now,save,mundo:require('./tools/sedes.cjs').mundo});
 // La tabla comparte el directorio privado de las salas. El cliente publica
 // sólo si el jugador confirma un alias. Un intento admite una sola firma.
 const rankingFile=path.join(dir,'frenesi.json'),tickets=new Map();
 const rankings=fs.existsSync(rankingFile)?JSON.parse(fs.readFileSync(rankingFile,'utf8')):{solo:[],duo:[]};
 function scores(b){
   const team=b.mode==='duo'?'duo':'solo',rows=rankings[team];
   if(b.type==='scores')return {rows};
   if(b.type==='startScore'){
     if(tickets.size>=4096)tickets.delete(tickets.keys().next().value);
     const ticket=secret();tickets.set(ticket,{team,at:now()});
     return {ticket}
   }
   const name=typeof b.name==='string'?b.name.trim().replace(/\s+/g,' '):'';
   check(/^[\p{L}\p{N} ._'-]{1,16}$/u.test(name),'Usa hasta 16 letras o números');
   let {time,count,reason}=b,room;
   if(b.code){
     room=rooms.get(b.code);
     check(room&&team==='duo'&&room.tokens[0]===b.token&&room.sessions[0]===b.session,'Solo puede firmar el anfitrión',403);
     const s=room.game.state;
     check(s.phase==='lost'&&s.frenzy&&s.attempt===b.attempt&&!s.frenzy.signed,'Resultado no disponible',409);
     time=s.t;count=s.frenzy.accepted+s.frenzy.delivered;reason=s.reason
   }else{
     const ticket=tickets.get(b.ticket);
     check(ticket&&ticket.team===team,'Partida no disponible',409);
     check(Number.isSafeInteger(time)&&time>=75000&&time<=now()-ticket.at+2500&&
       Number.isSafeInteger(count)&&count>=0&&count<=Math.floor(time/900),'Tiempo o pedidos inválidos');
     const limit=180000+45000*count;
     check(reason==='tiempo'?time===limit:reason==='ventana'&&time<limit,'Resultado inválido')
   }
   const score={name,time,count},sorted=[...rows,score].sort((a,b)=>b.time-a.time||b.count-a.count);
   const rank=sorted.indexOf(score)+1;
   const updated={...rankings,[team]:sorted.slice(0,10)};
   fs.writeFileSync(rankingFile+'.tmp',JSON.stringify(updated),{mode:0o600});
   fs.renameSync(rankingFile+'.tmp',rankingFile);
   rankings[team]=updated[team];
   if(room){room.game.state.frenzy.signed=name;save(room)}
   else tickets.delete(b.ticket);
   return {rank,rows:rankings[team]}
 }
 function api(b){
   check(isMethod(b),'Solicitud de sala inválida.');
   if(remote)return remote.request(b);
   if(['startScore','scores','score'].includes(b.type))return scores(b);
   let code=b.code,o;
   if(b.type==='create'){
     check(rooms.size<64,'El anfitrión alcanzó el límite de salas activas.',429);
     do{code=roomId()}while(rooms.has(code)||fs.existsSync(file(code)));
     o=init(code,{frenzy:b.frenzy===true,practice:b.practice===true,difficulty:b.difficulty,incidencias:b.incidencias!==false});rooms.set(code,o)
   }else{
     check(typeof code==='string'&&/^[A-Z2-9]{6}$/.test(code),'Revisa el código de seis caracteres');
     o=rooms.get(code);
     if(!o&&fs.existsSync(file(code))){o=init(code,JSON.parse(fs.readFileSync(file(code),'utf8')));rooms.set(code,o)}
     check(o,'Sala inexistente',404)
   }
   const reply=dispatch(o,b);
   const result=frame(o,b,reply);
   // Historial breve del emisor. Sólo guardar vuelos que realmente se
   // mostraron a esta sesión, nunca una posición enviada por el cliente.
   const i=reply.i;
   o.frames??=[[],[]];
   if(b.type!=='sync')o.frames[i]=[];
   const list=o.frames[i],v=reply.view;
   while(list.length&&(v.clock-list[0].clock>240||list.length>=8))list.shift();
   if(result.frame){
     const flights=v.boxes.filter(q=>q.flight&&!q.flight.hit&&!q.flight.bounce&&q.flight.owner!==i);
     if(flights.length)list.push({id:result.frame,clock:v.clock,day:v.day,attempt:v.attempt,
       flights:flights.map(q=>({code:q.id,flight:q.flight,live:o.game.state.box[q.id]?.flight}))})
   }
   if(['create','join','resume'].includes(b.type)){
     result.motion=1;result.instance=instance;
     streams.get(o)?.[reply.i]?.terminate()
   }
   return result
 }
 const streams=new WeakMap();
 const timer=setInterval(()=>{
   const t=now();for(const [id,o] of rooms){
     if(['live','close'].includes(o.game.state.phase))advance(o,t-1);
     if(t-Math.max(...o.last)>900000){save(o);rooms.delete(id)}
   }
 },100);timer.unref();
 const server=http.createServer(async(req,res)=>{
   const send=(n,data,mime='application/json')=>{res.writeHead(n,{'content-type':mime,'cache-control':'no-store','x-content-type-options':'nosniff'});res.end(mime==='application/json'&&!Buffer.isBuffer(data)?JSON.stringify(data):data)};
   try{
     check(allow(req),'Acceso no permitido',403);
     const url=new URL(req.url,'http://localhost');
     if(url.pathname==='/sala'){
       check(req.method==='POST'&&req.headers['content-type']?.startsWith('application/json'),'Usa POST JSON',405);
       let length=0;const chunks=[];
       for await(const part of req){length+=part.length;check(length<=24000,'Solicitud excesiva',413);chunks.push(part)}
       return send(200,await api(JSON.parse(Buffer.concat(chunks).toString())))
     }
     if(url.pathname==='/datos/publico.json'){const {jornadas,clientes,...publico}=config;return send(200,publico)}
     if(url.pathname==='/servicio.json')return send(200,{salas:true,version:VERSION,...!remote&&{instance},...remote?.status?.(),...info(req)});
     const name=decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname),target=path.resolve(root,'.'+name),mime=types[path.extname(target)];
     check(mime&&target.startsWith(root+path.sep)&&fs.existsSync(target)&&fs.statSync(target).isFile(),'Archivo inexistente',404);
     if(mime==='audio/ogg'){
       const {status,headers,start,end}=oggResponse(fs.statSync(target).size,req.headers.range);
       res.writeHead(status,headers);
       if(status===416||req.method==='HEAD')return res.end();
       const stream=fs.createReadStream(target,{start,end});
       res.on('close',()=>stream.destroy());
       stream.on('error',()=>res.destroy()).pipe(res);
       return
     }
     const asset=fs.readFileSync(target);
     send(200,asset,mime==='image/webp'&&asset.toString('ascii',4,12)==='ftypavif'?'image/avif':mime)
   }catch(e){send(e.status||400,{error:e.status?e.message:'Solicitud inválida'})}
 });
 if(!remote)attachMotion(server,{allow,publicOrigin,rooms,streams,api,move});
 remote?.attach?.(server);
 server.on('close',()=>clearInterval(timer));
 const fastCount=room=>streams.get(room)?.filter(ws=>ws?.readyState===1).length||0;
 return {server,rooms,api,fastCount,flush(){for(const room of rooms.values())save(room)}}
}
// El launcher de Windows sirve los recursos en loopback. Android y la
// página del host usan el mismo origen que la sala. Nunca se pone la sesión en la URL.
function attachMotion(server,{allow,publicOrigin,rooms,streams,api,move}){
 const {WebSocketServer}=require('ws');
 const wss=new WebSocketServer({noServer:true,maxPayload:24000,perMessageDeflate:false});
 server.on('upgrade',(req,socket,head)=>{
   const origin=req.headers.origin,host=req.headers.host;
   if(req.url!=='/sala-v1'||!allow(req)||!host||wss.clients.size>=160||
      (!origin||!['http://'+host,'https://'+host,'http://127.0.0.1:17724',publicOrigin()].includes(origin)))return socket.destroy();
   wss.handleUpgrade(req,socket,head,ws=>wss.emit('connection',ws))
 });
 wss.on('connection',ws=>{
   let room,slot,session,peers,epoch=0,start=Date.now(),count=0;
   const timeout=()=>ws.terminate();
   const idle=setTimeout(timeout,12000);
   ws.on('error',timeout);
   ws.on('close',()=>{
     clearTimeout(idle);
     if(peers?.[slot]===ws)peers[slot]=null
   });
   function send(socket,data){
     if(socket?.readyState!==1)return;
     if(socket.bufferedAmount>128*1024)return socket.terminate();
     socket.send(JSON.stringify(data))
   }
   ws.on('message',(bytes,binary)=>{
     if(Date.now()-start>=1000){start=Date.now();count=0}
     if(binary||++count>90)return timeout();
     idle.refresh();
     try{
       const b=JSON.parse(bytes);
       if(room&&(rooms.get(room.code)!==room||room.sessions[slot]!==session||peers[slot]!==ws))return timeout();
       if(b.type==='sync'){
         if(room&&(b.code!==room.code||b.session!==session))return timeout();
         // No ejecutar una acción enviada desde una posición ya rechazada.
         const stale=room&&b.epoch!==epoch&&b.action;
         const data=api(stale?{...b,action:null,steps:[]}:b);
         if(stale)data.result={ok:false,msg:'Posición corregida. Acércate de nuevo.'};
         if(!room){
           room=rooms.get(b.code);slot=data.i;session=b.session;
           peers=streams.get(room);
           if(!peers)streams.set(room,peers=[null,null]);
           peers[slot]?.terminate();peers[slot]=ws
         }
         return send(ws,{status:200,data})
       }
       if(!room||b.type!=='move')return timeout();
       // Tras una corrección, descartar lo que ya venía en vuelo.
       if(b.epoch!==epoch)return;
       const s=room.game.state;
       if(!Array.isArray(b.steps)||!b.steps.length||b.steps.length>72)return timeout();
       if(!move(room,slot,b)){
         const {x,y,z,yaw,pitch}=s.players[slot];
         return send(ws,{fix:{x,y,z,yaw,pitch},day:s.day,attempt:s.attempt,epoch:++epoch})
       }
       // Cada punto ya superó las comprobaciones de mover(), incluidas las
       // puertas y el detector. Sólo se comparte la trayectoria, nunca el token.
       send(peers[1-slot],{steps:b.steps,day:s.day,attempt:s.attempt})
     }catch(e){
       if(!e.status)return timeout();
       send(ws,{status:e.status,data:{error:e.message}})
     }
   })
 });
 // server.close() por sí solo no cierra las conexiones actualizadas a WS.
 const close=server.close;
 server.close=function(...args){
   for(const ws of wss.clients)ws.terminate();
   wss.close();
   return close.apply(this,args)
 }
}
if(require.main===module){
 const arg=k=>process.argv.includes(k)?process.argv[process.argv.indexOf(k)+1]:null;
 const port=Number(arg('--port')||process.env.PORT||8080),host=arg('--host')||process.env.HOST||'0.0.0.0';
 const puente=process.env.RENDER==='true'||process.env.QX_RELAY==='1';
 const remote=puente?relay(fs.readFileSync(path.join(__dirname,'tools','anfitrion.public'))):null;
 servicio({remote}).server.listen(port,host,()=>{
   if(puente)console.log('Enlace oficial listo. Esperando al anfitrión de Windows.');
   console.log('Q-express · http://localhost:'+port+'/');
   try{if(host==='0.0.0.0')for(const iface of Object.values(os.networkInterfaces()).flat())if(iface.family==='IPv4'&&!iface.internal)console.log('Red local · http://'+iface.address+':'+port+'/')}catch{console.log('IP local no disponible. Servicio activo en puerto '+port)}
 })
}
module.exports=servicio;
