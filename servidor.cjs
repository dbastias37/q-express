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
function servicio({dir=process.env.QX_DATA||path.join(__dirname,'partidas'),now=Date.now,remote=null,info=()=>({}),allow=()=>true}={}){
 const rooms=new Map();fs.mkdirSync(dir,{recursive:true,mode:0o700});
 const file=code=>path.join(dir,code+'.json');
 function save(o){
   const {code,tokens,epoch,game}=o;
   fs.writeFileSync(file(code)+'.tmp',JSON.stringify({code,tokens,epoch,state:game.state}),{mode:0o600});
   fs.renameSync(file(code)+'.tmp',file(code));o.lastSave=now()
 }
 const {api:dispatch,advance,init}=motor({config,sim,secret,now,save,mundo:require('./tools/sedes.cjs').mundo});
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
   return frame(o,b,dispatch(o,b))
 }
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
     if(url.pathname==='/servicio.json')return send(200,{salas:true,version:VERSION,...remote?.status?.(),...info(req)});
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
 remote?.attach?.(server);
 server.on('close',()=>clearInterval(timer));
 return {server,rooms,api,flush(){for(const room of rooms.values())save(room)}}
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
