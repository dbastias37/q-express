'use strict';
// Un historial independiente por jugador. Después de una pérdida, un cambio
// de sesión o un salto de jornada se vuelve a enviar el estado completo.
const memory=new WeakMap();
function frame(room,request,reply){
 if(request.delta!==1||!reply.view)return reply;
 let users=memory.get(room);
 if(!users){users=new Map();memory.set(room,users)}
 const previous=users.get(reply.i);
 const {view,...result}=reply;
 const snapshot=JSON.parse(JSON.stringify(view));
 const id=require('node:crypto').randomBytes(9).toString('base64url');
 users.set(reply.i,{id,snapshot});
 if(request.type!=='sync'||!previous||request.base!==previous.id||reply.correct||
    previous.snapshot.attempt!==snapshot.attempt||previous.snapshot.day!==snapshot.day)
   return {...reply,frame:id};
 const changed={},removed=[];
 for(const [key,value] of Object.entries(snapshot)){
   const old=previous.snapshot[key];
   if(typeof value==='object'?JSON.stringify(value)!==JSON.stringify(old):value!==old)changed[key]=value
 }
 for(const key of Object.keys(previous.snapshot))if(!Object.hasOwn(snapshot,key))removed.push(key);
 return {...result,frame:id,base:previous.id,changed,removed}
}
module.exports=frame;
