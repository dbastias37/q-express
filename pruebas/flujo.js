// Ruta determinista. El reloj avanza al instante especificado. Con caminar=true,
// las coordenadas son destinos y se recorren a pie a 60 Hz con el controlador del juego.
QX.flujo=function(g,sim,{caminar=false,onTime=()=>{},step=()=>{},before=()=>{},trace=()=>{}}={}){
 let s=g.state, moves=0,calls=0;
 const at=(t,relative=false)=>{onTime(Math.round(t*1000),relative?s.clock:null);g.advance(Math.round(t*1000));return f};
 const get=code=>s.box[code];
 const D=()=>s.one?0:s.players.find(p=>p.role==='D').id,A=()=>s.one?0:1-D();
 function go(i,x,z){
   const p=s.players[i],a=sim.player;Object.assign(a,p,{bob:0,side:0,phase:0,distance:0});
   for(const d of sim.scene.puertas)d.open=!!s.doors[d.id];
   sim.extra=(x,z,y)=>QX.extra(s.upgrade==='mesa',x,z,y);
   if(caminar){
    for(let j=0;Math.hypot(a.x-x,a.z-z)>.036;j++){
      if(j>410)throw Error('Ruta bloqueada '+JSON.stringify([i,a.x,a.y,a.z,x,z]));
      a.yaw=Math.atan2(a.x-x,a.z-z);a.pitch=0;sim.tick(1,0,true);moves++;step(i,a)
    }
   }else Object.assign(a,{x,z,y:sim.floor(x,z,x>=9.7&&z>9.8?2.88:0)});
   Object.assign(p,{x:a.x,y:a.y,z:a.z,yaw:a.yaw,pitch:a.pitch});return f
 }
 function aim(i,k){
   let p=s.players[i],t=QX.sitios[k]||QX.sitioCaja(s.box[k]);
   p.yaw=Math.atan2(p.x-t.x,p.z-t.z);p.pitch=Math.atan2(t.y+(t.ignore?.length===2?.21:0)-p.y-1.62,Math.hypot(p.x-t.x,p.z-t.z));
   return f
 }
 function doIt(i,op,k,x,code,expected=true,t=s.clock){
   let c={op,k,x,code,day:s.day};
   if(op==='print'&&s.box[code]?.scale)c.weight=s.box[code].scale.g===s.box[code].declared?'same':'adjust';
   before(i,c,t);let result=g.command(i,c,t,'F'+ ++calls);
   trace(i,c,result);
   if(result.ok!==expected)throw Error(JSON.stringify({i,c,t,result,pos:s.players[i]}));
   return f
 }
 function open(){
   if(!s.players[0].role)doIt(0,'role',null,'A');
   for(let i of [0,1]){if(!s.players[i].role)doIt(i,'role',null,'D');doIt(i,'punch');doIt(i,'ready')}
   go(D(),8.87,5.8);up(D());go(A(),17.86,5.61);at(6);doIt(A(),'order');return f
 }
 function up(i,t=s.clock){
   go(i,8.85,14.29);aim(i,'lector');doIt(i,'validate',null,null,null,true,t);
   for(let l=0;l<54;l++)sim.tick();
   go(i,11.04,14.27);go(i,12.32,13.21);return f
 }
 function relay(exact){
   const d=D(),a=A();go(d,12.32,13.21);go(d,11.12,14.27);go(d,8.85,14.26);go(d,8.85,8.66);
   doIt(d,'meet');go(a,8.85,5.8);go(a,8.85,8.72);doIt(a,'meet');
   up(a,exact);go(d,8.85,5.8);return f
 }
 const B=n=>go(D(),17.18,QX.sitios['b'+n].z).aim(D(),'b'+n);
 const U=n=>go(D(),QX.sitios['u'+n].x,12.02).aim(D(),'u'+n);
 const L=n=>go(A(),QX.sitios['a'+n].x,5.78).go(A(),QX.sitios['a'+n].x,7.82).aim(A(),'a'+n);
 const out=n=>go(A(),QX.sitios['a'+n].x,5.78);
 const R=n=>'R'+(100*(s.day+1)+n+1);
 const next=n=>at(s.clock/1000+n,true);
 function intake(n){
   const code=R(n);
   B(n);doIt(D(),'channel','b'+n);next(2.2);doIt(D(),'take',null,null,code);
   U(n);doIt(D(),'channel','u'+n);next(1.8);
   L(n);doIt(A(),'take',null,null,code);
   aim(A(),'L'+(n+1)+'.5');doIt(A(),'put','L'+(n+1)+'.5');doIt(A(),'mark',null,'Conforme',code);out(n);
   return f
 }
 function desk(){return go(D(),12.32,13.21).go(D(),12.125,11.933).aim(D(),'pc')}
 function docs(error=false){
   go(A(),17.86,5.61);doIt(A(),'present');desk();
   for(let i of [0,1,2])doIt(D(),'draft',null,'L'+(i+1),R(i));
   doIt(D(),'save');if(error){doIt(D(),'draft',null,'L2',R(0));doIt(D(),'record');doIt(D(),'record');doIt(D(),'draft',null,'L1',R(0))}
   doIt(D(),'record');return f
 }
 function call(n){
   const code=R(n),a=A();
   go(a,1.5,5.99);aim(a,'v1');
   const turn=s.orders.find(o=>o.code===code);
   if(!turn?.win)doIt(a,'call',1);
   // En rojo el cliente ya está en la 01. Su boleta sigue siendo obligatoria.
   if(!turn?.read)doIt(a,'read',1,null,code);
   return f
 }
 function pickup(n){
   L(n);aim(A(),'L'+(n+1)+'.5');doIt(A(),'take',null,null,R(n));out(n);go(A(),1.5,5.99);aim(A(),'v1');return f
 }
 function deliver(n,t=s.clock){doIt(A(),'serve',1,null,R(n),true,t);return f}
 function retire(n){return call(n).pickup(n).deliver(n)}
 function ship(code,flag=''){
   const a=A(),q=get(code);
   go(a,14.04,5.76);aim(a,'pc4');if(!s.orders.find(o=>o.code===code).win)doIt(a,'call',4);
   doIt(a,'receive',4,null,code);go(a,15.50,5.81);aim(a,'peso');doIt(a,'put','peso');
   go(a,14.08,5.78);aim(a,'pc4');doIt(a,'print',4,q.center,code,false);
   next(.85);doIt(a,'print',4,(q.center+1)%3,code,false);doIt(a,'print',4,q.center,code);
   next(1);aim(a,'imp4');doIt(a,'peel',4,null,code);go(a,15.48,5.78);aim(a,'peso');doIt(a,'stick',null,null,code);next(.31);
   doIt(a,'take',null,null,code);go(a,14.15,5.78);aim(a,'v4');if(flag==='last')doIt(a,'serve',4,null,code,true,300000);else doIt(a,'serve',4,null,code);
   return f
 }
 function cargo(code){
   const q=get(code),n=q.center;
   L(n);doIt(A(),'channel','a'+n);out(n);next(1.8);U(n);doIt(D(),'take',null,null,code);
   B((n+1)%3);doIt(D(),'channel','b'+(n+1)%3,null,null,false);
   B(n);doIt(D(),'channel','b'+n);next(2.2);return f
 }
 function finish(){
   go(A(),17.86,5.61);aim(A(),'D1');doIt(A(),'release');next(6.1);
   if(!s.practice){go(A(),4.49,5.83);aim(A(),'cierre');doIt(A(),'lock')}
   go(A(),4.04,5.83);
   go(D(),12.32,13.21);go(D(),11.12,14.27);go(D(),8.85,14.26);go(D(),8.85,5.83);go(D(),4.96,5.83);
   for(let i of [0,1]){aim(i,'ficha');doIt(i,'close')}
   return f
 }
 function buy(v){doIt(0,'buy',null,v);doIt(1,'buy',null,v);return f}
 const f={go,aim,doIt,at,next,open,relay,B,U,L,out,D,A,R,intake,desk,docs,call,pickup,deliver,retire,ship,cargo,finish,buy,s,stats:()=>({moves,calls})};return f
};
