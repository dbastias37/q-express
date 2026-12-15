'use strict';
// Recuperar la partida del disco con dos clientes en cada punto de control.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const assert=require('node:assert/strict');
const start=require('../servidor.cjs');
async function run(dir){
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qx16-'));
 let t=1e8,seq=0;
 const {server,rooms}=start({dir:tmp,now:()=>t});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const post=async(o,expect=200)=>{
   const r=await fetch('http://127.0.0.1:'+server.address().port+'/sala',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o)});
   const j=await r.json();assert.equal(r.status,expect,j.error);return j
 };
 try{
  const a=await post({type:'create'}),code=a.code,b=await post({type:'join',code});
  const auth=[a,b].map(({token,session})=>({code,token,session}));
  const resume=async i=>{const data=await post({...auth[i],type:'resume'});auth[i].session=data.session;return data.view};
  const saved=()=>JSON.parse(fs.readFileSync(path.join(tmp,code+'.json')));
  const seed=async(day,stage)=>{
    const s=JSON.parse(fs.readFileSync(path.join(dir,day+'-'+stage+'.json')));
    s.solo=false;s.one=false;s.seen={};s.closed=[false,false];s.votes=[null,null];
    s.players.push({...structuredClone(s.players[0]),id:1,x:4.96,z:5.87,y:0,label16:null,bundle:null});
    if(stage!=='firma')Object.assign(s.players[1],{x:s.players[0].x+.24,y:s.players[0].y,z:s.players[0].z});
    const data={code,tokens:auth.map(a=>a.token),epoch:t-s.clock/s.speed,state:s};
    fs.writeFileSync(path.join(tmp,code+'.json'),JSON.stringify(data));rooms.clear();
    await resume(0);await resume(1);return s
  };
  const sync=async(i,s,op,x,id='act-'+ ++seq,status=200)=>{
    const {day,attempt}=s;
    return post({...auth[i],type:'sync',steps:[],day,attempt,...op&&{id,action:{op,x,day,attempt}}},status)
  };
  for(const day of [6,13,20,27,34,41]){
    const s=await seed(day,'firma');
    const initial=s.history.length;
    const first=await sync(0,s,'close',null,'primera');assert(first.result.ok);
    assert.equal(first.view.phase,'close');assert.deepEqual(first.view.closed,[true,false]);
    assert((await sync(0,s,'close',null,'primera')).result.ok);
    rooms.clear();assert.deepEqual((await resume(1)).closed,[true,false]);await resume(0);
    const last=await sync(1,s,'close',null,'segunda');assert(last.result.ok);
    assert.equal(last.view.phase,'balance');assert.equal(last.view.history.length,initial+1);
    assert.equal((await sync(1,s,'close',null,'segunda')).view.money,last.view.money);
    rooms.clear();const restored=await resume(1);await resume(0);
    assert.equal(restored.phase,'balance');assert.equal(restored.money,last.view.money);
    if(day===41){
      assert(restored.completed17);assert(!(await sync(1,s,'buy','ahorro')).result.ok);
      assert.equal(saved().state.day,41);console.log('OK · Doble firma y límite de 42 días');continue
    }
    let vote=await sync(0,s,'buy','ahorro');assert.equal(vote.view.phase,'balance');
    rooms.clear();assert.equal((await resume(0)).votes[0],'ahorro');await resume(1);
    let next=await sync(1,s,'buy','ahorro');assert(next.result.ok);assert.equal(next.view.phase,'prep');
    await sync(0,s,'punch',null,'vieja',400);
    rooms.clear();
    for(const i of [0,1]){
      const v=await resume(i);
      assert.equal(v.day,day+1);assert.equal(v.camp.dia,1);assert.equal(v.scene,(day+1)/7);
      assert.equal(v.money,last.view.money);assert.equal(v.shift.arrivals,[17,25,30,35,40][(day+1)/7-1]);
      assert.equal(v.players[i].punched,false)
    }
    console.log('OK · Dos clientes HTTP, firma, voto, traslado y reconexión en',next.view.name)
  }
  for(const [day,phase] of [[3,'label'],[18,'label'],[16,'pack'],[20,'pack'],[22,'label'],[30,'label'],[35,'label'],[41,'pack']]){
    const s=await seed(day,phase);rooms.clear();
    const v=await resume(0),d=await resume(1);assert.equal(d.scene,v.scene);
    if(phase==='pack'){
      const pack=Object.values(s.box).find(b=>b.pack?.pours?.length===5);
      assert(pack);assert.deepEqual(v.list.find(b=>b.code===pack.id).pack,pack.pack);
      assert.deepEqual(v.players[0].bundle,s.players[0].bundle)
    }else{
      assert.equal(v.players[0].label16,s.cases.R.code);
      assert.equal(v.cases.R.status,'impreso');assert.deepEqual(v.cases,d.cases)
    }
    const k=phase==='pack'?'bundle':'label16',item=v.players[0][k];
    const action={op:'handoff',k,code:k==='bundle'?item.code:item,day:s.day,attempt:s.attempt};
    const transfer=id=>post({...auth[1],type:'sync',steps:[],day:s.day,attempt:s.attempt,id,action});
    const first=await transfer('continuar');assert(first.result.ok,first.result.msg);
    assert((await transfer('continuar')).result.ok);
    assert(!(await transfer('duplicado')).result.ok);
    rooms.clear();
    for(const i of [0,1]){
      const after=await resume(i);
      assert.equal(after.players[0][k],null);assert.deepEqual(after.players[1][k],item)
    }
    console.log('OK · Traspaso por HTTP y reconexión de',phase,'en jornada',day+1)
  }
 }finally{server.closeAllConnections();server.close();fs.rmSync(tmp,{recursive:true,force:true})}
}
module.exports=run;
if(require.main===module)run(process.env.QX_EVIDENCIA||'evidencia').catch(e=>{console.error(e);process.exitCode=1})
