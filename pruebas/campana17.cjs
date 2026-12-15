// Ensayo determinista en tiempo de misión. W + Mayús a 60 Hz, sin modificar
// coordenadas, pesos ni fases. Los tiempos de lectura son supuestos explícitos.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {mundo}=require('../tools/sedes.cjs');
const base=mundo(0),q=base.QX;
require('./flujo.js');
require('../dist/js/accion.js');
const dir=process.env.QX_EVIDENCIA;
if(dir)fs.mkdirSync(dir,{recursive:true});
const exportar=(name,state)=>{if(dir)fs.writeFileSync(dir+'/'+name+'.json',JSON.stringify(state))};
for(const nivel of base.config.reglas.dificultades)for(const p of q.planes){
 const a=q.semana16.crear(base.config,p.i,nivel),b=q.semana16.crear(base.config,p.i,nivel,false);
 assert.deepEqual(b.casos,{});assert.deepEqual(a.solicitudes,b.solicitudes);
 assert.equal(a.cargaReal.length,p.C);assert.equal(a.solicitudes.filter(d=>d.tipo==='envio').length,p.E);
 assert.equal(new Set(a.solicitudes.map(d=>d.codigo)).size,p.C+p.E);assert.equal(Object.keys(a.pack).length,p.M);
 for(const [j,pack] of Object.values(a.pack).entries()){
  const items=pack.items.map(x=>q.embalaje.goods[x]);
  assert(items.length===1||items.length===2&&items.every(o=>!o.big));
  assert(items.reduce((a,b)=>a+b.w,0)<.42&&items.every(o=>o.h<=.20));
  assert.notDeepEqual(pack.items,Object.values(a.pack)[j-1]?.items)
 }
}
assert.deepEqual(q.totales16(),{C:1196,E:499,M:324,total:1695});
assert.deepEqual(q.sedes.map(t=>q.totales16(t.planes).total),[104,203,267,322,371,428]);
let state=null;
function correr(d){
 const {QX:m,sim,config}=mundo(d.sede);
 let g=m.partida(config,{solo:true,one:true,state,sim}),s=g.state;
 const restore=()=>m.partida(config,{state:JSON.parse(JSON.stringify(s)),sim});
 const stage=tag=>exportar(d.i+'-'+tag,s);
 assert.equal(s.day,d.i);assert.equal(s.phase,'prep');assert.equal(s.plan16.nombre,m.local.nombre);
 assert.deepEqual(restore().view(0),g.view(0));stage('prep');
 let frames=0,ticks=0,dist=0,far=0,full=0;
 const check=()=>{
   full=Math.max(full,s.people.filter(p=>p.sit===1).length);
   for(const [j,a] of s.people.entries())for(const b of s.people.slice(j+1))assert(Math.hypot(a.x-b.x,a.z-b.z)>=.829)
 };
 const flujo=Function('QX',fs.readFileSync(require.resolve('./flujo.js'),'utf8')+';return QX.flujo')(m);
 const f=flujo(g,sim,{caminar:true,step(i,a){ticks++;frames++;if(ticks>=6){g.advance(s.clock+100);ticks=0;check()}}});
 const walk=(...points)=>{
   for(const [x,z] of points){
    const p=s.players[0];dist+=Math.hypot(x-p.x,z-p.z);
    f.go(0,x,z);if(ticks){g.advance(s.clock+Math.round(ticks*1000/60));ticks=0}
   }
 };
 const next=n=>{f.next(n);check()};
 const cmd=(op,k=null,x=null,code=null,ok=true)=>{
   f.doIt(0,op,k,x,code,ok);if(ok&&!['close','buy','pack'].includes(op))next(['read','print','receipt','present','record','inspect16'].includes(op)?1.9:op==='draft'?.89:.63)
 };
 const front=x=>walk([Math.min(18.46,x),5.75]);
 const up=()=>walk([8.85,5.75],[8.85,14.29],[11.04,14.27],[12.32,13.21]);
 const down=()=>walk([12.32,13.21],[11.12,14.27],[8.85,14.26],[8.85,5.75]);
 const sign=()=>{
  front(3.60);
  if(!s.doors.personal){cmd('door','personal',true);sim.scene.puertas.find(v=>v.id==='personal').open=true;for(let k=0;k<54;k++)sim.tick()}
  walk([3.60,1.68],[m.sitios.cartel.x,1.68],[m.sitios.cartel.x,1.46-m.local.frente]);f.aim(0,'cartel');Object.assign(sim.player,s.players[0]);
  assert.equal(m.accion03(sim,g.view(0),()=>{})?.kind,'cartel')
 };
 const back=()=>walk([m.sitios.cartel.x,1.68],[3.6,1.68],[3.6,5.75]);
 const D1=()=>front(17.95);
 const alto=(k,n)=>walk(k==='u'?[m.sitios['u'+n].x,12.02]:[17.18,m.sitios['b'+n].z]);
 const rutas=[ [5.28,5.75],[5.28,10.37],[6.93,10.37],[6.93,16.98] ];
 function route(n,z){
  if(d.sede>=3&&n>=3){
    // Barrer cada sector por el pasillo central hasta el acceso de esa repisa.
    if(n===99){
      const [x,back]=m.local.a4;
      return [...rutas,[6.93,back-1.12],[x,back-1.12]]
    }
    const [cx,frente]=m.local.pasillos[n-3],x=cx-1.31;
    return [...rutas,[6.93,frente-1.15],[x,frente-1.15],[x,z]]
  }
  const x=[10.65,13.6,16.70, d.sede===1?13.6:15.52,10.65][n];
  return n<3?[[x,5.75],[x,Math.min(8.46,z)]]:[...rutas,[x,16.98],[x,z]]
 }
 const visitar=(n,z,fn)=>{
   const r=route(n,z),t=s.clock;walk(...r);fn();walk(...r.reverse().slice(1));if(n>=3)far+=s.clock-t
 };
 cmd('punch');cmd('ready');next(6.2);D1();cmd('order');
 if(s.previous){cmd('answer',null,null,s.previous.code);assert.equal(s.previous.status,'respondido')}
 const rows=g.view(0).rows;
 assert.equal(rows.length,d.C);
 const slots={},counts=Array(m.local.filas).fill(0),buckets=[5,6,4,7,9,10,8,11,1,2,0,3];
 for(const [j,row] of rows.entries()){
   const code=row.codigo,b=s.box[code],n=b.center,l=j%m.local.filas,a=l===3&&d.sede>=2?3:n;
   const slot=slots[code]='L'+(l+1)+'.'+buckets[counts[l]++];assert(m.sitios[slot]);
   up();alto('b',n);cmd('channel','b'+n);next(2.21);cmd('take',null,null,code);
   alto('u',a);cmd('channel','u'+a);next(1.81);down();
   visitar(a===3&&d.sede>=3?99:a,a===3?21.75:7.82,()=>cmd('take',null,null,code));
   visitar(l,m.sitios[slot].z,()=>{cmd('put',slot);cmd('mark',null,b.rotulo?'Revisar':'Conforme',code);
     if(b.rotulo){cmd('inspect16',null,null,code);assert.deepEqual(restore().view(0),g.view(0))}
   })
 }
 assert.equal(s.t,0);D1();
 if(s.cases.R){
   const {code,falso}=s.cases.R;cmd('present',null,null,null,false);cmd('label16',null,falso,code,false);
   cmd('label16',null,code,code);stage('label');assert.deepEqual(restore().view(0),g.view(0));
   visitar(+slots[code][1]-1,m.sitios[slots[code]].z,()=>cmd('attach16',null,null,code));D1()
 }
 cmd('present');up();f.desk();
 for(const row of rows)cmd('draft',null,slots[row.codigo].split('.')[0],row.codigo);
 stage('pc');cmd('record');assert(g.view(0).shift.ready);assert.equal(s.costs.length,0);
 down();sign();cmd('open');stage('open');
 const prep=s.openAt;back();
 if(d.dia===7){
   const lost=restore(),init=lost.state.inicio16,prev=structuredClone(lost.state.plan16);
   lost.advance(lost.state.clock+1000*(s.plan16.duracion+30));assert.equal(lost.state.phase,'lost');assert(lost.command(0,{op:'retry'}).ok);
   assert.equal(lost.state.phase,'prep');assert.equal(lost.state.money,init.money);
   assert.deepEqual(lost.state.players[0].life,init.players[0].life);
   assert.deepEqual(lost.state.plan16,prev);assert.equal(lost.state.history.length,d.i)
 }
 const times={retiro:[],listo:[],manual:[]};
 let R=0,E=0,M=0;const gref=s.cases.G;
 for(const [j,job] of s.plan16.solicitudes.entries()){
   const code=job.codigo,env=job.tipo==='envio',w=env?(d.sede>=2&&E%2===0?6:[4,3,2][E%3]):m.local.retiros[(R+1)%m.local.retiros.length];
   const ord=()=>s.orders.find(o=>o.code===code),start=s.clock;
   const wait=ok=>{let z=0;while(!ok()&&z++<700&&s.phase==='live')next(.1);assert(ok(),JSON.stringify([d.i,j,s.phase,s.t,code,s.people.map(p=>[p.no,p.step,p.x,p.z])]))};
   const desk=()=>front(m.sitios['pc'+w].x),person=()=>front(m.sitios['v'+w].x);
   wait(ord);desk();cmd('call',w);assert.equal(ord().win,w);
   wait(()=>s.people.find(p=>p.no===ord().no)?.step==='atencion');
   const b=s.box[code];
   if(!env){
     R++;cmd('read',w,null,code);
     const l=+slots[code][1]-1;visitar(l,m.sitios[slots[code]].z,()=>cmd('take',null,null,code));
     person();cmd('serve',w,null,code)
   }else{
     E++;const n=b.center,k=m.balanza(w),x=m.sitios[k].x;
     cmd('receive',w,null,code);
     if(b.pack){
       M++;const pack=b.pack;
       for(let tries=0;!pack.done&&tries<55;tries++){
         const t=m.embalaje.step(pack,w,s.players[0].bundle,s.drawers[w],s.clock);
         if(t.op==='wait'){next(.1);continue}
         const site=m.sitios[t.target];
         if(['place','open','item','seal'].includes(t.op))front(site.x);
         f.aim(0,t.target);Object.assign(sim.player,s.players[0]);
         assert.equal(m.accion03(sim,g.view(0),()=>{})?.pack,t.op,'Mira '+t.target);
         cmd('pack',w,t.op,code);next(t.op==='pour'?.31:.67);
         if(t.op==='pour'&&pack.pours.length===5&&M===1){stage('pack');assert.deepEqual(restore().view(0),g.view(0))}
       }
       assert(pack.done);assert.equal(pack.net+215,b.g);cmd('take',null,null,code)
     }
     front(x);cmd('put',k);next(.87);desk();
     if(code===gref?.code){
       stage('ref');if([5,16,23,25,29,37].includes(d.i))cmd('fix16',w,null,code)
     }
     cmd('print',w,n,code);next(1);cmd('peel',w,null,code);front(x);cmd('stick',null,null,code);next(.4);
     desk();cmd('receipt',w,null,code);person();cmd('serve',w,null,code);assert(b.receipt);
     front(x);cmd('take',null,null,code);visitar(n,7.82,()=>cmd('channel','a'+n));next(1.81);up();
     alto('u',n);cmd('take',null,null,code);alto('b',n);cmd('channel','b'+n);next(2.21);down();
     assert.equal(b.loc,'cargada')
   }
   times[env?(b.pack?'manual':'listo'):'retiro'].push(s.clock-start)
 }
 assert.equal(s.phase,'close');assert.deepEqual(g.tasks(),[]);
 assert.deepEqual([R,E,M],[d.C,d.E,d.M]);assert.equal(s.bill.length,R+E);assert.equal(new Set(s.bill.map(v=>v.code)).size,R+E);
 if(gref&&[10,18,32,34,39,41].includes(d.i)){D1();cmd('rectify16',null,null,gref.code);assert.equal(gref.status,'resuelta')}
 if(d.i%2){D1();cmd('release');next(6.1)}
 for(let i=0;s.people.length&&i<300;i++)next(.1);
 assert(!s.people.length);sign();cmd('lock');
 if(!s.truck.startsWith('sal')){back();D1();cmd('release');next(6.1)}
 assert(!g.command(0,{op:'close'}).ok);
 if(d.i%2)back();
 front(4.49);f.aim(0,'ficha');Object.assign(sim.player,s.players[0]);
 assert.equal(m.accion03(sim,g.view(0),()=>{})?.kind,'ficha');
 if(!d.i||d.dia===7)stage('firma');
 cmd('close');assert.equal(s.phase,'balance');assert.equal(s.history.length,d.i+1);
 assert(!g.command(0,{op:'close'}).ok);assert.deepEqual(restore().view(0),g.view(0));stage('balance');
 const h=s.history.at(-1);
 assert.equal(h.net,(R+E)*20);assert.equal(h.wages[0].balance,(d.i+1)*4500+s.history.reduce((a,j)=>a+j.bill.length*1000,0));
 if([12,20].includes(d.i)){assert.equal(h.claims,1);assert.equal(s.reviews.filter(v=>v.day===d.i+1&&v.code===gref.code&&v.stars===2).length,1)}
 if(d.i===20)cmd('answer',null,null,gref.code);
 if(d.i===41){assert(!g.command(0,{op:'buy',x:'ahorro'}).ok);assert(s.completed17);stage('fin')}
 const T=s.plan16.duracion;
 if(d.i>=3)assert(s.t/T>=745&&s.t/T<=855,'Margen fuera del objetivo');
 const report={i:d.i,sede:m.local.nombre,dia:d.dia,R,E,M,clientes:R+E,tiempo:s.t/1000,prep:prep/1000,total:s.clock/1000,limite:T,margen:Math.round(1000*(1-s.t/1000/T))/10,medalla:h.medal,PA:h.net,casos:d.casos,reclamos:h.claims,metros:Math.round(dist),viajesFondo:far/1000,frames,full,times};
 console.log('OK',m.fecha(d.i),R,E,M,report.tiempo,report.margen,report.medalla,full);
 if(d.i<41){cmd('buy',null,'ahorro');state=structuredClone(s)}
 return report
}
const results=[];
for(const d of q.planes){
 results.push(correr(d));
 if(dir)fs.writeFileSync(dir+'/tabla.json',JSON.stringify(results))
}
