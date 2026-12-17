// El empaquetador antepone la geometría, el cliente y el mismo motor de la LAN.
// Cada actualización del turno utiliza una comparación de versión indivisible.
let service;
function secret(){
 return Array.from(crypto.getRandomValues(new Uint8Array(24)),n=>n.toString(16).padStart(2,'0')).join('')
}
function code(){
 const abc='ABCDEFHJKMNPQRSTUVWXYZ23456789';
 return Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>abc[v%abc.length]).join('')
}
function pack(o){
 const {game,lastSave,...fields}=o;
 return JSON.stringify({...fields,state:game.state,emotes:game.emotes})
}
async function commandDB(db,b){
 const create=b.type==='create';
 check(create||typeof b.code==='string'&&/^[A-Z2-9]{6}$/.test(b.code),'Revisa el código de la sala');
 service??=motor({config,sim:mundo(0).sim,mundo,secret,now:Date.now,save(){}});
 for(let j=0;j<7;j++){
   const id=create?code():b.code;
   const row=create?null:await db.prepare('SELECT version,estado FROM salas WHERE codigo=?').bind(id).first();
   check(row||create,'Sala inexistente',404);
   const o=service.init(id,row?JSON.parse(row.estado):{frenzy:b.frenzy===true,practice:b.practice===true,difficulty:b.difficulty,incidencias:b.incidencias!==false});
   const {seq,phase,players}=o.game.state,last=o.last.slice(),coords=players.map(({x,z,yaw,pitch})=>[x,z,yaw,pitch]);
   const previousBreaks=o.breaks.slice();
   const reply=service.api(o,b),i=reply.i,p=players[i],a=coords[i];
   if(!previousBreaks[i]&&!b.pause&&b.type==='sync'&&!b.action&&seq===o.game.state.seq&&phase===o.game.state.phase&&o.last[i]-last[i]<1000&&
      p.x===a[0]&&p.z===a[1]&&p.yaw===a[2]&&p.pitch===a[3])return reply;
   const q=create?
    db.prepare('INSERT OR IGNORE INTO salas(codigo,estado) VALUES (?,?)').bind(id,pack(o)):
    db.prepare('UPDATE salas SET estado=?,version=version+1 WHERE codigo=? AND version=?').bind(pack(o),id,row.version);
   if((await q.run()).meta.changes===1)return reply
 }
 check(false,'Sala ocupada. Reintentando…',503)
}
const json=(obj,status=200)=>Response.json(obj,{status,headers:{'cache-control':'no-store'}});
export default {
 async fetch(req,env){
  try{
   const url=new URL(req.url),n=url.pathname;
   if(n==='/servicio.json')return json({salas:!!env.DB});
   if(n==='/sala'){
     check(req.method==='POST'&&req.headers.get('content-type')?.startsWith('application/json'),'Usa POST JSON',405);
     let text=await req.text();check(text.length<24001,'Solicitud excesiva',413);
     return json(await commandDB(env.DB,JSON.parse(text)))
   }
   const key=n==='/'?'/index.html':n;
   check(Object.hasOwn(files,key),'Archivo inexistente',404);
   const [mime,encoded]=files[key],bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(encoded):null;
   let data=bytes;
   if(!data){let txt=atob(encoded);data=new Uint8Array(txt.length);for(let j=0;j<data.length;j++)data[j]=txt.charCodeAt(j)}
   if(mime==='audio/ogg'){
     const {status,headers,start,end}=oggResponse(data.length,req.headers.get('Range'));
     return new Response(status===416||req.method==='HEAD'?null:data.subarray(start,end+1),{status,headers})
   }
   return new Response(data,{headers:{'content-type':mime,'cache-control':mime==='text/html'?'no-store':'no-cache','x-content-type-options':'nosniff'}})
  }catch(e){
   if(!e.status)console.error('Error de sala',e.message);
   return json({error:e.status?e.message:'Fallo temporal del servicio de salas'},e.status||503)
  }
 }
};
