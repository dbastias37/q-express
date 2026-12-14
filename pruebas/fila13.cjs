'use strict';
// Cuatro ventanillas concurrentes, llamadas durante la entrada y cruces de salida.
const assert=require('node:assert/strict'),q=require('../tools/base.cjs').QX,F=q.fila13;
for(let seed=1;seed<=36;seed++){
 let a=seed;const rnd=()=>(a=a*16807%2147483647)/2147483647;
 let s={clock:0,lastStep:0,visitas:{},people:[],day:seed};
 let j=0,last=0,block=0,total=36,done=0;
 while((j<total||s.people.length)&&s.clock-last<48000){
   if(j<total&&s.clock>=block&&F.available(s)){
     F.enter(s,{no:'A0'+(24+j),type:j%3===0?'envio':'retiro'});j++;block=s.clock+600+Math.floor(rnd()*1800)
   }
   if(s.clock>21000){
    for(let w=1;w<=4;w++){
       const member=s.people.find(p=>p.win===w&&!p.done);
       if(member){
         if(member.step==='atencion'){
           if(!member.finish)member.finish=s.clock+Math.floor(rnd()*1100);
           if(s.clock>=member.finish){
             F.finish(s,{no:member.no,type:w===1?'retiro':'envio'});member.done=true;done++;last=s.clock
           }
         }
       }else{
         const p=s.people.find(p=>!p.win&&p.box===(w!==1));if(p)F.call(p,w)
       }
    }
   }
   s.clock+=50;F.tick(s);
   for(const p of s.people)for(const v of s.people)if(p.no<v.no){
     assert((p.x-v.x)**2+(p.z-v.z)**2>=.829**2,'Solapamiento en el hall')
   }
 }
 assert.equal(done,total,JSON.stringify(s.people));assert.equal(s.people.length,0)
}
console.log('OK · 36 filas completas · 1.296 clientes con llamadas simultáneas y sin cruces de cuerpos')
