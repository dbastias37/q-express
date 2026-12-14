'use strict';
const assert=require('node:assert/strict');
const {QX:q,config,sim}=require('../tools/base.cjs');
require('../dist/js/accion.js');
module.exports=function assemble({s,g,f,i,code,w,stage=()=>{}}){
 const b=s.box[code],p=b.pack,E=q.embalaje;
 const order=()=>g.view(i).list.find(o=>o.code===code);
 const action=(x,ok=true)=>f.doIt(i,'pack',w,x,code,ok);
 const check=x=>{
   const v=g.view(i),next=E.step(p,w,v.players[i].bundle,v.drawers[w],v.clock);
   assert.equal(next.op,x);f.aim(i,next.target);Object.assign(sim.player,s.players[i]);
   const offer=q.accion03(sim,g.view(i),()=>{});
   assert.equal(offer?.pack,x,next.target+' → '+offer?.label);
   if(s.one)assert.equal(q.consejo(g.view(i),true).target,next.target);
   stage(x,i);action(x)
 };
 assert(p&&order().arrived);assert.equal(b.loc,'turno');
 assert.match(order().person.text,/embala|empac|paquete/);
 assert(g.view(i).shift.people.some(person=>person.no===order().no&&!person.box));
 const t=s.clock;
 action('box',false);
 f.doIt(i,'receive',w,null,code);
 f.doIt(i,'receive',w,null,code,false);
 f.doIt(i,'take',null,null,code,false);action('seal',false);
 check('open');action('box',false);f.next(.36);check('box');
 f.doIt(i,'put','peso',null,null,false);
 f.go(i,q.sitios['pack'+w].x+.33,5.62);check('place');f.next(.55);
 for(const item of p.items){
   check('item');f.next(.24);check('drop');f.next(.52)
 }
 action('fold',false);check('open');f.next(.38);check('foam');
 for(let j=0;j<E.portions;j++){
   check('pour');action('pour',false);f.next(.30);
   if(j===4){
     stage('partial',i);f.next(.8);
     assert.equal(p.pours.length,5);
     assert.deepEqual(q.partida(config,{state:JSON.parse(JSON.stringify(s)),sim}).view(i),g.view(i))
   }
 }
 action('fold',false);f.next(.22);check('fold');f.next(.94);
 check('open');f.next(.37);check('tape');f.next(.31);check('seal');stage('sealing',i);
 f.doIt(i,'take',null,null,code,false);
 f.next(1.17);stage('sealed',i);
 assert.equal(b.loc,'pack'+w);assert.equal(p.inside,p.items.length);assert.equal(b.g,p.net+p.tare);
 assert(s.clock>t+7500);assert(!b.accepted);assert(!order().pack);assert(!s.players[i].bundle);
 assert(g.view(i).audit.packed.some(e=>e.code===code&&e.status==='Sellada'));
 f.doIt(i,'take',null,null,code)
};
