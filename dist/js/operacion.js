/* Inventario físico. Cada paquete tiene un único propietario y conserva su masa y guía. */
QX.kg=n=>(n/1000).toFixed(3).replace('.',',')+' kg';
QX.fases=['Sin marcar','Conforme','Revisar','Falta'];
QX.operar=function(sim,avisar=()=>{},efecto=()=>{},mission=false){
 const C=CANNON,p=sim.scene.p,sc=sim.scene,a=sim.player,world=new C.World(),h=1/60;
 world.gravity.set(0,-9.81,0);world.allowSleep=true;world.broadphase=new C.SAPBroadphase(world);
 world.defaultContactMaterial.friction=.64;world.defaultContactMaterial.restitution=0;
 world.solver.iterations=14;world.defaultContactMaterial.contactEquationStiffness=1e8;
 const actors=Object.fromEntries(sc.actores.map(v=>[v.key,v]));
 const canales=QX.canales.map(t=>({...t,box:null,busy:null})),boxes=[],racks=[],transitos=[],remesas=[];
 const salida={x:16.665,y:1.015,z:4.59},bascula={x:QX.local.balanzas.peso,y:1.0935,z:4.49};
 const pc=QX.puestos.map(k=>({...k,job:null})), lista={id:1,name:'Cordillera',rows:[],taken:false,sent:null};
 const inv={rows:[],sent:null,saved:false,edited:false}, turn={n:23,i:1,issued:23};
 const peso={g:0,quiet:0,stable:false,items:[]};
 const O={world,actors,canales,boxes,racks,pc,transitos,remesas,bascula,salida,lista,inv,turn,peso,
  hand:null,paper:null,seq:200,rev:1,clock:0,fraction:0,get frame(){return this.clock+this.fraction},
  printed:0,sent:0,archives:[],editor:null};
 const dirty=()=>{O.rev++};
 const fail=msg=>{avisar(msg,'aviso');return false};
 function solid(x,top,z,w,d,height=.045){
  let b=new C.Body({mass:0});b.addShape(new C.Box(new C.Vec3(w/2,height/2,d/2)));
  b.position.set(x,top-height/2,z);world.addBody(b);return b
 }
 solid(13,0,6,28,21);solid(14.51,2.88,12.535,9.48,5.33);
 solid(1.5,.95,4.275,3,1.41);solid(11.75,.95,4.275,15.10,1.41);
 if(p.vanos.length>=6)solid(QX.local.balanzas.peso6,1.0935,4.49,.624,.471,.135);
 const platform=solid(bascula.x,bascula.y,bascula.z,.624,.471,.135);
 solid(salida.x,salida.y,salida.z,.94,.61,.062);
 for(const [index,[X,R,F,D]] of [...p.salidas,...p.llegadas].entries()){
  const long=index>=QX.local.filas,x=(X+R)/2,z=(F+D)/2,id=(long?'L':'S')+(1+index%QX.local.filas);
  racks.push({id,long,x,z,X,R,F,D});
  for(let j=0;j<3;j++)solid(x,.178+.529*j,z,R-X,D-F,.03)
 }
 const sizeFor=j=>j>=QX.cupos?1:sc.muestras[j]?.size??((j+1)%3);
 const pose=(v,x,y,z,r=0)=>{v.visible=true;v.tx=x;v.door.y=y;v.tz=z;v.cos=Math.cos(r);v.sin=Math.sin(r)};
 // Conservar la última pose que se vio, incluso al pulsar E de nuevo a mitad del gesto.
 const origin=v=>({at:O.frame,point:[v.tx,v.door.y,v.tz],yaw:Math.atan2(v.sin,v.cos),pitch:v.pitch||0});
 const lerpYaw=(a,b,u)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*u;
 const smooth=t=>t*t*(3-2*t);
 const progress=(start,frames)=>Math.max(0,Math.min(1,(O.frame-start)/frames));
 function placeFromHand(q){
   const start=q.release,v=actors['c'+q.j];
   if(q.b.world)pose(v,q.x,q.y,q.z,q.rot);
   const f=progress(start.at,start.frames);
   if(f>=1){q.release=null;return}
   const u=smooth(f),end=[v.tx,v.door.y,v.tz];
   const pos=end.map((n,i)=>lerp(start.point[i],n,u));
   pos[1]+=.058*Math.sin(Math.PI*f);
   pose(v,...pos,lerpYaw(start.yaw,Math.atan2(v.sin,v.cos),u));
   v.pitch=start.pitch*(1-u);v.hand=f<.23;
   if(start.local)O.releasing=q;
   if(f<.7)actors['s'+q.j].visible=false
 }
 function fresh(j,code,g,center,kind='envío'){
   const size=sizeFor(j),[w,d,H]=QX.tamanos[size];
   let b=new C.Body({mass:g/1000,fixedRotation:true,linearDamping:.4,allowSleep:true,sleepTimeLimit:.33,sleepSpeedLimit:.055});
   b.addShape(new C.Box(new C.Vec3(w/2,H/2,d/2)));b.updateMassProperties();
   const q={j,code,g,center,kind,w,d,h:H,size,b,place:'reserva',rot:0,label:null,ticket:null,where:null};
   b.item=q; boxes[j]=q;dirty();return q
 }
 function detach(q){
   if(q.b.world){world.removeBody(q.b);for(const v of boxes)if(v?.b.world&&Math.abs(v.x-q.x)<.48&&Math.abs(v.z-q.z)<.43&&v.y>q.y+.06)v.b.wakeUp()}
   if(q.where?.box===q)q.where.box=null;
   if(O.hand===q)O.hand=null;
   q.where=null;actors['s'+q.j].visible=false
 }
 function put(q,place,x,y,z,rot=0,drop=.073){
   detach(q);
   const cross=Math.abs(Math.sin(rot))>.7;
   Object.assign(q,{x,y:y+drop,z,rot,place,base:y,age:0,width:cross?q.d:q.w,depth:cross?q.w:q.d});
   const b=q.b;b.position.set(x,y+drop+q.h/2,z);b.velocity.setZero();b.angularVelocity.setZero();
   b.quaternion.setFromAxisAngle(new C.Vec3(0,1,0),rot);b.aabbNeedsUpdate=true;
   world.addBody(b);b.wakeUp();world.broadphase.dirty=true;
   pose(actors['c'+q.j],x,q.y,z,rot);dirty();return true
 }
 const trayBox=()=>boxes.find(v=>v?.place==='banco');
 function spawn(size=1,g=2350,center=0,onScale=false){
   if(onScale?boxes.some(v=>v?.place==='balanza'):trayBox())return fail('Retira primero la caja de '+(onScale?'la balanza':'la bandeja'));
   if(!Number.isInteger(g)||g<20||g>30000||![0,1,2].includes(center)||![0,1,2].includes(size))return fail('Elige un peso entre 20 g y 30 kg');
   let j=Array.from({length:QX.cupos},(_,i)=>i).find(i=>sizeFor(i)===size&&(!boxes[i]||boxes[i].place==='entregada'));
   if(j==null)return fail('Sin cupos de este tamaño. Despacha una caja o cambia de formato');
   const q=fresh(j,'Q'+(++O.seq),g,center),s=onScale?bascula:salida;
   put(q,onScale?'balanza':'banco',s.x,s.y,s.z,0,.082);
   return q
 }
 function newLot(initial=false){
   if(!initial){
     if(!lista.sent)return fail('Presenta la tablilla del lote actual primero');
     if(transitos.length)return fail('Espera a que se liberen los túneles');
   }
   const old=lista.rows.filter(r=>r.q.place==='reserva');
   const free=Array.from({length:QX.cupos},(_,j)=>j).filter(j=>!boxes[j]||boxes[j].place==='entregada'||old.some(r=>r.q===boxes[j]));
   if(free.length<3)return fail('Faltan espacios libres para tres paquetes');
   if(!initial){
     for(const r of old)boxes[r.q.j]=null;
     O.archives.push({lista:lista.sent,inventario:inv.sent});
     lista.id++;lista.taken=false;lista.sent=null;lista.name=['Cordillera','Costa','Valle Central'][(lista.id-1)%3];
     inv.sent=null;inv.rows=[];inv.saved=inv.edited=false
   }
   lista.rows=free.slice(0,3).map((j,i)=>{
      let q=fresh(j,'R'+(100*lista.id+i+1),[1720,4850,3160][i]+(lista.id-1)*10,i,'recepción');
      return {q,mark:0,received:false}
   });
   for(let i=0;i<3;i++)addRow(false);
   dirty();return true
 }
 function addRow(mark=true){
   if(inv.rows.length>=32)return fail('La planilla está completa');
   inv.rows.push({code:'',kg:'',qty:'',check:false});if(mark){inv.saved=false;inv.edited=true;dirty()}return true
 }
 function present(){
   if(lista.sent)return true;
   if(lista.rows.some(r=>!r.mark))return fail('Marca todas las líneas antes de presentar');
   const rows=lista.rows.map(({q,mark,received})=>({code:q.code,g:q.g,mark,received}));
   lista.sent={id:lista.id,name:lista.name,rows,observed:rows.filter(r=>r.mark===1).length,declared:rows.length,received:rows.filter(r=>r.received).length};
   dirty();avisar('Lista entregada al transportista · Lote '+String(lista.id).padStart(3,'0'),'ok');return true
 }
 function record(){
   let rows=inv.rows.filter(r=>r.code.trim()||r.kg.trim()||r.qty.trim()||r.check);
   if(!rows.length)return fail('Escribe al menos un código en la planilla');
   const seen=new Set();
   for(let r of rows){
     let k=r.code.trim().toUpperCase();
     if(!/^[A-Z0-9-]{2,10}$/.test(k))return fail('Revisa los códigos de las cajas');
     if(seen.has(k))return fail('El código '+k+' ya está anotado');seen.add(k);
     if(!/^\d{1,3}$/.test(r.qty)||+r.qty>99)return fail('Indica una cantidad de 0 a 99 por fila');
     if(r.kg&&!/^\d{1,3}([.,]\d{1,3})?$/.test(r.kg))return fail('Usa kilogramos con hasta tres decimales');
   }
   inv.saved=false;inv.edited=false;
   inv.sent={id:lista.id,rows:rows.map(r=>({...r,code:r.code.trim().toUpperCase()})),count:rows.reduce((s,r)=>s+(r.check?+r.qty:0),0)};
   dirty();avisar('Inventario enviado · '+inv.sent.count+' unidades verificadas','ok');return true
 }
 function compare(){
   if(!inv.sent||!lista.sent)return null;
   const s=lista.sent,confirmed=inv.sent.rows.filter(r=>r.check);
   let different=s.rows.filter(r=>{
     let v=confirmed.find(x=>x.code===r.code);
     return r.mark===1?(!v||+v.qty!==1||!!v.kg&&Math.round(1000*Number(v.kg.replace(',','.')))!==r.g):v&&+v.qty>0
   }).length+confirmed.filter(r=>!s.rows.some(x=>x.code===r.code)&&+r.qty>0).length;
   const precision=Math.max(0,Math.round(100*(1-different/s.rows.length)));
   return {different,precision,original:s.declared-s.received,observed:s.observed,count:inv.sent.count}
 }
 function lift(q){
   if(!q||O.hand||O.paper||['pegando','cayendo'].includes(q.ticket?.place)||!q.b.world&&q.place!=='boca')return false;
   if(q.b.world&&Math.abs(q.b.velocity.y)>.36)return fail('Espera a que la caja se apoye');
   efecto('tomar',q.b.mass);detach(q);O.hand=q;q.place='mano';q.holdStart=O.frame;
   q.grab=origin(actors['c'+q.j]);q.from=q.grab.point;q.release=null;dirty();weigh();
   return true
 }
 function occupied(x,y,z,w,d,H,ignore=null){
   return boxes.some(v=>v&&v!==ignore&&v.b.world&&Math.abs(x-v.x)<(w+v.width)/2+.008&&Math.abs(z-v.z)<(d+v.depth)/2+.008&&y<v.y+v.h-.015&&y+H>v.y+.016)
 }
 function leave(loc){
   let q=O.hand;if(!q||!loc)return false;
   let {x,y,z,rot=0,id}=loc;
   if(id==='balanza'){
     let v=boxes.find(v=>v?.place==='balanza');
     if(v)return fail('Pesa una caja por vez. Retira '+v.code);
   }
   const w=Math.abs(Math.sin(rot))>.65?q.d:q.w,d=w===q.d?q.w:q.d;
   if(boxes.some(v=>v?.ticket?.land&&['suelta','cayendo'].includes(v.ticket.place)&&Math.abs(v.ticket.land.y-y)<.03&&Math.abs(v.ticket.land.x-x)<w/2+.12&&Math.abs(v.ticket.land.z-z)<d/2+.12))return fail('Retira primero la guía suelta');
   if(occupied(x,y,z,w,d,q.h,q))return fail('El espacio está ocupado');
   if(id==='piso'){
     if(sim.occluded(x,y+q.h/2,z))return fail('No hay paso libre hasta ese punto');
     if(Math.abs(sim.floor(x,z)-a.y)>.06||a.y>.015&&a.y<2.865||x>7.65&&x<10&&z>9.3)return fail('Deja la escala y el descanso libres');
     if(sc.puertas.some(t=>Math.hypot(t.x-x,t.z-z)<1.45&&Math.abs(a.y-t.y)<.2))return fail('Deja libre el paso de la puerta');
     if(x<.34||x>19||z< -3.55||z>14.89||a.y>2&&(x<10.18||z<10.21))return fail('Acércate a una superficie libre');
     for(let o of sc.obstaculos)if(o.y+o.h/2>y+.005&&o.y-o.h/2<y+q.h&&Math.abs(o.x-x)<o.w/2+w/2+.055&&Math.abs(o.z-z)<o.d/2+d/2+.055)return fail('Busca un sector de piso libre')
   }
   if(id==='apilar'){
    if(!loc.base?.b.world||q.w>loc.base.w+.03||q.d>loc.base.d+.03||y+q.h>a.y+1.86)return fail('Usa una base más ancha y estable');
    id=loc.base.place
   }
   if(id==='mesón'&&(pc.some(m=>Math.abs(m.button-x)<.40||Math.abs(m.x-x)<.5||Math.abs(m.printer-x)<.45)||x>15.07))return fail('Elige un tramo despejado del mesón');
   q.release={...origin(actors['c'+q.j]),frames:12};
   put(q,id,x,y,z,rot,id==='piso'?.34:id==='balanza'?.12:.065);q.landing=true;return true
 }
 function weigh(){
   const prev=peso.g,was=peso.stable,load=[];
   for(let q of boxes){
     if(!q?.b.world)continue;
     const pos=q.b.position;
     if(Math.abs(pos.x-platform.position.x)<.312&&Math.abs(pos.z-platform.position.z)<.2355&&Math.abs(pos.y-q.h/2-bascula.y)<.004)load.push(q)
   }
   for(let q of load)for(let r of boxes)if(r?.b.world&&!load.includes(r)&&Math.abs(q.x-r.x)<(r.w+q.w)*.5&&Math.abs(q.z-r.z)<(r.d+q.d)*.5&&Math.abs(q.y+q.h-r.y)<.004)load.push(r);
   peso.items=load;peso.g=load.reduce((n,q)=>n+Math.round(q.b.mass*1000),0);
   peso.quiet=(peso.g&&prev===peso.g&&load.every(q=>Math.abs(q.b.velocity.y)<.023))?peso.quiet+1:0;
   peso.stable=peso.quiet>=15;
   if(prev!==peso.g||was!==peso.stable)dirty()
 }
 function print(i,center,test=false){
   let m=pc[i],q=peso.items[0];
   if(O.paper?.printer===i)return fail('Pega o devuelve la guía antes de imprimir otra');
   if(!m||m.job)return fail('Retira la etiqueta de la impresora primero');
   if(!peso.stable||peso.items.length!==1)return fail('Apoya una sola caja y espera el peso estable');
   if(q.label||q.ticket)return fail('Esta caja ya tiene una guía emitida');
   if(center!==q.center)return fail('La orden pide '+QX.centros[q.center]+'. Corrige el centro');
   const ticket={q,center,g:peso.g,code:q.code,id:++O.printed,printer:i,place:'imprimiendo',age:0,test};
   q.ticket=ticket;m.job=ticket;efecto('impresora');dirty();avisar('Imprimiendo '+q.code+' en el puesto 0'+(i+1),'ok');return true
 }
 function peel(t){
   if(!t||O.hand||O.paper||!['bandeja','suelta'].includes(t.place))return false;
   if(pc[t.printer].job===t)pc[t.printer].job=null;
   const paper=actors['e'+t.q.j];
   t.source=origin(paper);t.from=t.source.point;efecto('papel');
   t.age=0;t.place='mano';O.paper=t;dirty();return true
 }
 function stick(q,t=O.paper){
   if(!q||!t||!['bandeja','suelta','mano'].includes(t.place))return false;
   if(t.q!==q||q.code!==t.code||q.label||q.ticket!==t||Math.round(q.b.mass*1000)!==t.g)return fail('Guía de '+t.code+' · No corresponde a '+q.code);
   if(pc[t.printer].job===t)pc[t.printer].job=null;
   if(O.paper===t)O.paper=null;
   efecto('pegar');t.place='pegando';t.age=0;t.source=origin(actors['e'+q.j]);t.from=t.source.point;
   avisar('Guía '+t.code+' · '+QX.centros[t.center]+' · '+QX.kg(t.g),'ok');dirty();return true
 }
 // La etiqueta suelta pierde velocidad por arrastre. Solo se apoya sobre un plano despejado.
 function dropPaper(x,y,z,rot){
   const t=O.paper;if(!t)return false;
   if(y<.1||y>2.8){
     if(Math.abs(sim.floor(x,z)-y)>.02||x<.3||z< -3.62||x>19||z>14.88||x>7.6&&x<10.1&&z>9.25||
       y>2&&(x<10.14||z<10.17)||y>.03&&y<2.875||
       sc.puertas.some(v=>Math.hypot(v.x-x,v.z-z)<1.3&&Math.abs(y-v.y)<.25)||
       sc.obstaculos.some(v=>v.y+v.h/2>y+.01&&v.y-v.h/2<y+.48&&Math.abs(v.x-x)<v.w/2+.20&&Math.abs(v.z-z)<v.d/2+.20))return fail('Elige una superficie plana sin obstáculos')
   }else if(y!==.95||pc.some(m=>Math.abs(m.button-x)<.30||Math.abs(m.x-x)<.34||Math.abs(m.printer-x)<.36))return fail('Busca un tramo libre del mesón');
   if(sim.occluded(x,y+.025,z)||occupied(x,y,z,.4,.4,.16)||boxes.some(v=>v?.ticket?.land&&['suelta','cayendo'].includes(v.ticket.place)&&Math.hypot(x-v.ticket.land.x,z-v.ticket.land.z)<.32))return fail('El lugar está ocupado');
   let actor=actors['e'+t.q.j];
   t.place='cayendo';t.age=0;t.from=[actor.tx,actor.door.y,actor.tz];t.land={x,z,y:y+.003,rot};
   t.dy=0;t.start=Math.max(t.from[1]-t.land.y,.19);t.alt=t.start;
   O.paper=null;dirty();return true
 }
 function releasePaper(){
   const t=O.paper;if(!t)return false;
   const m=pc[t.printer];
   if(!m.job){t.place='bandeja';m.job=t;O.paper=null;dirty();avisar('Guía devuelta al puesto 0'+(m.i+1));return true}
   return fail('Apunta a la caja '+t.code+' para pegar la guía')
 }
 function transfer(t,q=O.hand,receive=false){
   if(!t||t.box||t.busy)return fail('El compartimiento está ocupado');
   const b=t.tipo==='camión',to=b?(receive?t:null):canales.find(v=>v.k===t.k&&v.tipo!=='camión'&&v!==t);
   if(receive){
     if(!b)return false;
     q=lista.rows[t.k].q;
     if(q.place!=='reserva')return fail('Ya se recibió esta caja del lote');
   }else{
     if(!q||q!==O.hand)return false;
     if(q.ticket&&!q.label)return fail('Pega la etiqueta pendiente antes de enviar');
     if(b&&(!q.label||q.label.code!==q.code||q.label.g!==q.g))return fail('Falta una guía válida. Pesa y etiqueta la caja abajo');
     if(b&&q.label.center!==t.k)return fail('Usa B'+(q.label.center+1)+' · '+QX.centros[q.label.center]);
   }
   if(to&&(to.box||to.busy))return fail('Retira primero la caja del otro extremo');
   const job={q,from:receive?null:t,to,age:0,duration:b?132:108,id:t.name};
   if(!receive)q.release={...origin(actors['c'+q.j]),frames:job.duration*.09};
   detach(q);q.place='túnel';t.busy=job;if(to)to.busy=job;transitos.push(job);efecto('canal');dirty();
   avisar((receive?'Recibiendo ':'En tránsito · ')+q.code+' · '+t.name);return true
 }
 function arrive(job){
   const {q,from,to}=job;
   if(from)from.busy=null;
   if(to){
     to.busy=null;to.box=q;q.where=to;
     const [x,y,z]=move(to,front(to));
     Object.assign(q,{place:'boca',x,y,z,rot:to.rot});
     if(!from)lista.rows[to.k].received=true;
     avisar(q.code+' disponible en '+to.name+(to.tipo==='subir'?' · Bodega':' · Despacho'),'ok')
   }else{
     q.place='entregada';actors['c'+q.j].visible=false;
     remesas.push({code:q.code,kg:q.g/1000,center:q.center,id:q.label.id});O.sent++;
     avisar(q.code+' en el camión · '+QX.centros[q.center],'ok')
   }
   transitos.splice(transitos.indexOf(job),1);dirty()
 }
 function call(i){turn.i=i;turn.n=turn.n%999+1;turn.issued=Math.max(turn.issued,turn.n);dirty();avisar('Turno A'+String(turn.n).padStart(3,'0')+' · Ventanilla 0'+(i+1),'llamar')}
 function issue(){turn.issued=Math.max(turn.issued,turn.n)%999+1;dirty();avisar('Tu número es A'+String(turn.issued).padStart(3,'0'))}
 const front=t=>t.tipo==='bajar'?.153:.099;
 function move(t,amount){return [t.x+Math.sin(t.rot)*amount,t.y+.002,t.z+Math.cos(t.rot)*amount]}
 const lerp=(a,b,f)=>a+(b-a)*f;
 function animate(job){
   const {from,to,q}=job,step=job.age/job.duration;
   const truck=[21.05,1.55,12.41];
   let u=from?move(from,front(from)):truck,v=to?move(to,front(to)):truck;
   const back=from?move(from,-.82):truck,end=to?move(to,-.82):truck;
   const along=(a,b,x)=>a.map((n,k)=>lerp(n,b[k],x*x*(3-2*x)));
   const vec=step<.34?along(u,back,Math.max(0,(step-.09)/.25)):step>.66?along(end,v,Math.min(1,(step-.66)/.25)):along(back,end,(step-.34)/.32);
   const c=actors['c'+q.j];pose(c,...vec,(step<.5?from:to)?.rot||0);
   c.visible=(step<.34&&!!from)||(step>.66&&!!to);
   [q.x,q.y,q.z]=vec;
 }
 function tick(){
   O.clock++;
   let changed=false;
   if(boxes.some(q=>q?.b.world&&q.b.sleepState!==C.Body.SLEEPING)){
     world.step(h);changed=true
   }
   for(let q of boxes)if(q?.b.world){
     q.x=q.b.position.x;q.y=q.b.position.y-q.h/2;q.z=q.b.position.z;q.age++;
     q.width=Math.abs(Math.sin(q.rot))>.7?q.d:q.w;q.depth=q.width===q.d?q.w:q.d;
     if(q.landing&&q.y-q.base<.003){q.landing=false;efecto('apoyo',q.b.mass)}
     pose(actors['c'+q.j],q.x,q.y,q.z,q.rot);
     const shade=actors['s'+q.j];
     if(q.y>=q.base-.005)pose(shade,q.x,q.base+.0009,q.z,q.rot);else shade.visible=false
   }
   let version=O.rev;weigh();
   for(let job of [...transitos]){
     if(++job.age>=job.duration)arrive(job);else animate(job);
     changed=true
   }
   if(!mission)for(let q of boxes){
     let t=q?.ticket;if(!t)continue;
     if(t.place==='imprimiendo'){
       changed=true;
       if(++t.age>=54){t.place='bandeja';dirty();avisar('Etiqueta lista · Retírala de la impresora con E','ok')}
     }else if(t.place==='mano'){
       if(t.age<12){t.age++;changed=true}
     }else if(t.place==='cayendo'){
       changed=true;t.age++;t.dy=Math.min(1.47,t.dy+7.65*h);
       t.alt=Math.max(0,t.alt-t.dy*h);
       if(t.alt===0){t.place='suelta';dirty()}
     }else if(t.place==='pegando'){
       changed=true;
       if(++t.age>=17){t.place='pegada';q.label={code:q.code,center:t.center,g:t.g,id:t.id};q.ticket=null;actors['e'+q.j].visible=false;dirty()}
     }
   }
   if((O.hand&&O.clock-O.hand.holdStart<20)||(!mission&&boxes.some(q=>q?.release)))changed=true;
   return changed||version!==O.rev
 }
 function view(cam,yaw,pitch){
   let [x,y,z]=cam,s=Math.sin(yaw),c=Math.cos(yaw);
   const preview=O.preview,u=preview?.take||O.hand;
   const h=Math.sin(pitch),v=Math.cos(pitch),anchor=(d,up,side)=>[x-s*(d*v-up*h)+c*side,y+d*h+v*up,z-c*(d*v-up*h)-s*side];
   for(let item of sc.actores){item.hand=false;item.pitch=0}
   O.releasing=null;O.sampleView?.();
   if(u){
     const w=smooth(progress(u.holdStart,15));
     const leftBusy=mission?O.estado?.boardOwner!=null&&O.estado.boardOwner===O.estado.i:lista.taken;
     // La cancha amplía el paquete un 6,8 % y baja su borde al cargar.
     // Acercar la malla real al ojo mantiene los guantes y la guía pegados.
     const pull=u===O.hand&&!O.anticipando?(sim.cargaTiro||0):0;
     const dest=anchor((.672+u.d*.28)/(1+.068*pull),-.244-u.h*.45-.025*pull,leftBusy?.247:.184-.05*pull);
     [u.x,u.y,u.z]=dest.map((a,i)=>lerp(u.from[i],a,w));
     const held=actors['c'+u.j];
     pose(held,u.x,u.y,u.z,lerpYaw(u.grab?.yaw??yaw-.118,yaw-.118,w));
     held.hand=w>.75;held.pitch=lerp(u.grab?.pitch||0,pitch*.75,w)
   }
   for(let q of boxes)if(q){
    if(q.place==='boca')pose(actors['c'+q.j],q.x,q.y,q.z,q.rot);
    if(q.release)placeFromHand(q);
    if(preview?.q===q){
      if(preview.put){
        const v=actors['c'+q.j],p=preview.put;
        pose(v,p.x,p.y,p.z,p.rot);
        if(p.release)placeFromHand(p)
      }
      if(preview.take)actors['s'+q.j].visible=false
    }
    let t=preview?.q===q&&preview.paper||q.ticket,l=actors['e'+q.j];if(!t)continue;
    if(t===preview?.paper)t.age=t.place==='bandeja'?54:Math.min(t.place==='pegando'?17:11,Math.max(0,O.frame-preview.at));
    l.size=1;
    let m=pc[t.printer];
    if(t.place==='bandeja'||t.place==='imprimiendo'){
      const f=Math.min(1,t.age/54);
      pose(l,m.printer,1.073-.038*f,4.592+.192*f)
    }else if(t.place==='mano'){
      let f=Math.min(1,t.age/11),mix=1-(1-f)**3;
      const dest=anchor(.50,-.166,.16);
      pose(l,...dest.map((n,i)=>lerp(t.from[i],n,mix)),lerpYaw(t.source?.yaw??yaw-.13,yaw-.13,mix));
      l.pitch=lerp(t.source?.pitch||0,pitch+1.06,mix);l.hand=mix>.59
    }else if(t.place==='suelta'||t.place==='cayendo'){
      const {x,y,z,rot}=t.land,f=t.alt/t.start,w=1-f**3,u=t.age/4,b=.052*Math.sin(u)*Math.sin(Math.PI*f);
      pose(l,lerp(t.from[0],x,w)+Math.cos(rot)*b,y+t.alt,lerp(t.from[2],z,w)-Math.sin(rot)*b,rot+b*3);
      l.pitch=f*(.5+.41*Math.cos(u))
    }
    else if(t.place==='pegando'){
      const w=smooth(t.age/17),goal=[q.x-.14*q.w*Math.cos(q.rot)+.288*q.d*Math.sin(q.rot),q.y+q.h+.005,q.z+.14*q.w*Math.sin(q.rot)+.288*q.d*Math.cos(q.rot)];
      const loc=goal.map((a,i)=>lerp(t.from[i],a,w));
      loc[1]+=.105*Math.sin(w*Math.PI);pose(l,...loc,lerpYaw(t.source?.yaw??q.rot,q.rot,w));
      l.pitch=(1-w)*(t.source?.pitch??.74);l.hand=w<.11;
      // Al tocar el cartón debe coincidir con el rótulo fijo, también en las cajas chicas.
      l.size=lerp(1,q.w*.39/.218,w)
    }
    if(t.returning){
      const src=t.source,u=smooth(progress(src.at,11));
      const end=[l.tx,l.door.y,l.tz],r=Math.atan2(l.sin,l.cos);
      pose(l,...end.map((n,i)=>lerp(src.point[i],n,u)),lerpYaw(src.yaw,r,u));
      l.pitch=src.pitch*(1-u);l.hand=u<.17;
      if(u===1)t.returning=false
    }
   }
   for(let ch of canales){
     const high=ch.tipo==='bajar',job=ch.busy;
     let f=job?(job.from===ch?job.age:job.duration-job.age)/job.duration:0;
     let slide=Math.max(0,Math.min(1,f/.09,(.38-f)/.09));
     let at=move(ch,high?-.074:(ch.tipo==='subir'?-.137:-.16));
     // Las lamas se pliegan hacia dentro desde la bisagra superior.
     let shutter=actors['f'+ch.id];
     pose(shutter,at[0],at[1]+.005+(high?.331:.524),at[2],ch.rot);
     shutter.pitch=slide*Math.PI*.5
   }
   pose(actors.tablilla,18.865,actors.guiaMano?1.059:1.066,5.604,-Math.PI/2);actors.tablilla.visible=!lista.taken
 }
 if(!mission){
 sc.muestras.forEach((m,j)=>put(fresh(j,'S'+String(j+1).padStart(3,'0'),600+(j*391)%8230,j%3),m.rack,m.x,m.y,m.z,m.angle,0));
 spawn(1,2350,0);newLot(true);
 }else Object.assign(O,{fresh,detach,animate,solid,sizeFor,move,front,mission,origin});
 sim.carga=()=>O.hand?1-Math.min(.31,O.hand.b.mass*.013):1;
 sim.bultos=(x,z,y)=>boxes.some(q=>q?.place==='piso'&&q.y<y+1.74&&q.y+q.h>y+.008&&Math.hypot(Math.max(0,Math.abs(q.x-x)-q.w/2),Math.max(0,Math.abs(q.z-z)-q.d/2))<p.avatar.radio);
 Object.assign(O,{pose,dirty,addRow,present,record,compare,tick,view,print,peel,stick,releasePaper,dropPaper,spawn,lift,leave,put,weigh,transfer,call,issue,newLot,trayBox});
 return O
};
