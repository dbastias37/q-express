'use strict';
// El navegador puede pedir el final del OGG para determinar su duración.
// Node y el Worker comparten la misma interpretación de un único rango.
function oggResponse(size,range){
 const headers={'content-type':'audio/ogg','accept-ranges':'bytes','cache-control':'no-cache','x-content-type-options':'nosniff'};
 const match=/^bytes=(\d*)-(\d*)$/i.exec(range||'');
 let status=200,start=0,end=size-1;
 if(match&&(match[1]||match[2])){
   start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
   if(match[1]&&match[2])end=Math.min(end,Number(match[2]));
   if(start>end){
     headers['content-range']='bytes */'+size;
     return {status:416,headers}
   }
   status=206;
   headers['content-range']='bytes '+start+'-'+end+'/'+size
 }
 headers['content-length']=String(end-start+1);
 return {status,headers,start,end}
}
module.exports=oggResponse;
