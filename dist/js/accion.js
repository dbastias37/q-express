/* Selección en primera persona. Las distancias se miden desde los ojos del operario. */
QX.accion=function(sim,O,open){
 const a=sim.player,eye=sim.camera(),[X,Y,Z]=eye;
 const s=Math.sin(a.yaw),c=Math.cos(a.yaw),v=Math.cos(a.pitch),h=Math.sin(a.pitch),u=O.hand,t=O.paper;
 let best=null,min=1e4;
 const offer=(score,label,detail,run,kind,point)=>{
   if(score<min){min=score;best={label,detail,run,kind,point}}
 };
 function aim(x,y,z,r,max=2.1,ignore=null){
   const dx=x-X,dy=y-Y,dz=z-Z,d=Math.hypot(dx,dy,dz);
   if(d>max||d<.005)return null;
   const proj=-(dx*s+dz*c)*v+dy*h;
   if(proj<.45*d)return null;
   const off=Math.sqrt(Math.max(0,d*d-proj*proj));
   if(off>r+.085*d||sim.occluded(x,y,z,ignore))return null;
   return off/(r+.085*d)+d*.052
 }
 const door=sim.target();
 if(door){
   const names={entrada:'entrada',salida:'salida',personal:'paso de personal',baño:'baño',despacho:'despacho'};
   const label=(door.open?'Cerrar ':'Abrir ')+names[door.id];
   offer(.8,label,door.blocked?'Deja libre el barrido de la puerta':'',()=>sim.use(),'door')
 }
 if(!u&&!t&&Z<3.64){
   const d=aim(17.12,1.29,3.424,.532,2.08,'tótem');
   if(d!=null)offer(d,'Sacar número','Tótem de atención',()=>O.issue(),'ticket')
 }
 {
  for(let q of O.boxes){
   if(!u&&!t&&q?.ticket?.place==='suelta'){
     const tkt=q.ticket,spot=tkt.land;
     const pick=aim(spot.x,spot.y,spot.z,.235,2.45);
     if(pick!=null)offer(pick-.16,'Recoger guía '+tkt.code,QX.kg(tkt.g)+' · '+QX.centros[tkt.center],()=>O.peel(tkt),'guide')
   }
   if(!q||!q.b.world&&q.place!=='boca'||Math.abs(q.y-a.y)>2.04)continue;
   if(q.ticket&&['pegando','cayendo'].includes(q.ticket.place))continue;
   const d=aim(q.x,q.y+q.h*.62,q.z,Math.max(q.w*.52,.235),2.30,q.place==='boca'?q.where.name:q.place);
   if(d==null)continue;
   const detail=(q.label?QX.kg(q.g)+' · ':'')+QX.centros[q.center]+(q.label?' · B'+(q.center+1):' · Sin guía');
   if(!u)offer(d-(t?.q===q ? .15 : 0),t?'Pegar guía en '+q.code:'Tomar caja '+q.code,t?.q===q?QX.kg(t.g)+' · B'+(q.center+1)+' · '+QX.centros[q.center]:detail,()=>t?O.stick(q):O.lift(q),'box',[q.x,q.y+q.h,q.z]);
   else if(q.b.world&&['piso','mesón'].includes(q.place))offer(d,'Apilar sobre '+q.code,'Apoya la caja sobre la base',()=>O.leave({id:'apilar',x:q.x,z:q.z,y:q.y+q.h,base:q}),'drop')
  }
 }
 if(Z>4.07&&X<19.31){
  if(a.y<.05&&Z>4.98){
   for(let m of O.pc){
     if(!t){
       const d=aim(m.x,m.y,m.z,.29,2.50);
       if(d!=null)offer(d,'Usar PC '+QX.numero((m.i+1)),'Atención y guías · Inventario · Intranet',()=>open('pc',m),'pc')
     }
     const e=aim(m.printer,1.095,4.72,.245,2.53);
     if(e!=null&&t&&t.printer===m.i)offer(e,'Devolver etiqueta','Bandeja '+QX.numero((m.i+1)),()=>O.releasePaper(),'guide');
     if(e!=null&&!t&&(!u||m.job)){
       if(m.job){
        offer(e-.084,m.job.place==='bandeja'?(u?'Pegar guía '+m.job.code:'Retirar guía '+m.job.code):'Imprimiendo…',QX.kg(m.job.g)+' · '+QX.centros[m.job.center],()=>u?O.stick(u,m.job):O.peel(m.job),'guide')
       }else offer(e,'Preparar etiqueta','Abrir PC '+QX.numero((m.i+1)),()=>open('pc',m),'pc')
     }
   }
   const {x,y,z}=O.bascula,d=aim(x,y+.02,z,u ? .618 : .34,2.25);
   if(d!=null&&!t&&(u||!O.peso.items.length))offer(d,u?'Pesar '+u.code:'Consultar balanza',O.peso.items.length?'Ocupada · '+QX.kg(O.peso.g):'Plataforma libre',()=>u?O.leave({id:'balanza',x,y,z}):open('pc',O.pc[3]),'scale');
   const tr=O.trayBox();
   let k=aim(16.665,1.467,4.4,.42,2.33);
   if(k!=null&&!t&&!u)offer(k+(tr ? .52 : .12),tr?'Banco de pruebas':'Generar caja','Dispensador · '+QX.numero(4),()=>open('bank'),'generator');
   const f=aim(18.84,1.10,5.61,.425,2.1);
   if(f!=null)offer(f,O.lista.taken?'Revisar y devolver tablilla':'Tomar tablilla','Documentos · Lote '+O.lista.name,()=>open('D1'),'list');
   if(u){
     for(let r of O.racks){
       for(let n=0;n<3;n++)for(let i=0;i<4;i++){
         let x=r.x+(r.long?0:(i-1.5)*.804),z=r.z+(r.long?(i-1.5)*.776:0),y=.178+.529*n;
         const d=aim(x,y+u.h/2,z,.348,2.28,r.id);
         if(d==null)continue;
         const rot=r.long?Math.PI/2:0,w=r.long?u.d:u.w,deep=r.long?u.w:u.d;
         const used=O.boxes.some(q=>q?.b.world&&Math.abs(y-q.y)<.31&&Math.abs(q.x-x)<(w+q.width)/2+.015&&Math.abs(q.z-z)<(deep+q.depth)/2+.015);
         if(!used)offer(d+.04,'Guardar en '+r.id,'Nivel '+(n+1)+' · Espacio '+(i+1),()=>O.leave({x,y,z,rot,id:r.id}),'shelf',[x,y,z])
       }
     }
     const D=Z-4.64;
     if(c>.38&&D<1.74&&D>0){
       let x=X-s*D/c;
       const k=aim(x,.964,4.64,.39,2.15);
       if(k!=null&&((x>.36&&x<2.65)||(x>4.55&&x<14.95)))offer(k+.56,'Dejar en el mesón',u.code,()=>O.leave({id:'mesón',x,z:4.64,y:.95}),'drop')
     }
   }
  }
  if(!t&&a.y>2.85){
   let m=QX.escritorio;
   let d=aim(m.x,m.y,m.z,.465,2.58);
   if(d!=null)offer(d,'Usar computador','Inventario · Intranet',()=>open('sheet',m),'pc')
  }
  if(!t)for(let ch of O.canales){
   if(ch.box&&!u)continue;
   let d=aim(ch.x,ch.y+(ch.tipo==='bajar'?.23:.29),ch.z,ch.tipo==='bajar'?.31:.393,2.24,ch.name);
   if(d==null)continue;
   let truck=ch.tipo==='camión',sube=ch.tipo==='subir',hint=truck?QX.centros[ch.k]:sube?'Hacia el despacho':'Hacia la bodega';
   if(ch.box||ch.busy)offer(d+.07,ch.name+' ocupado',ch.box?.code||'En tránsito',()=>{},'channel');
   else if(u)offer(d,(truck?'Despachar por ':'Enviar por ')+ch.name,hint,()=>O.transfer(ch),'channel');
   else if(truck)offer(d,O.lista.rows[ch.k].q.place==='reserva'?'Recibir caja en '+ch.name:ch.name+' · '+hint,'Camión · Lote '+O.lista.name,()=>O.transfer(ch,null,true),'channel');
   else offer(d+.27,ch.name+' · Bandeja libre',hint+' · Trae una caja',()=>{},'channel')
  }
 }
 if(u&&!best){
  const l=Math.max(.81,Math.min(1.51,1.31+Math.min(0,a.pitch)*.38));
  let loc={id:'piso',x:X-l*s,y:a.y,z:Z-l*c};
  offer(1.5,'Dejar en el piso',u.code+' · '+QX.centros[u.center],()=>O.leave(loc),'drop')
 }else if(t&&!best){
   let D=Z-4.64,x=X-s*D/c;
   if(a.y===0&&c>.38&&D>0&&D<1.74&&((x>.24&&x<2.75)||(x>4.48&&x<14.95))&&aim(x,.978,4.64,.38,2.35)!=null)
     offer(1.4,'Dejar guía en el mesón',t.code,()=>O.dropPaper(x,.95,4.64,a.yaw),'guide');
   else if(a.pitch<-.36)offer(1.5,'Soltar etiqueta',t.code+' · Recógela con E',()=>O.dropPaper(X-.95*s,a.y,Z-.95*c,a.yaw),'guide');
 }
 return best
};

// Variante de misión. El servidor vuelve a verificar cada punto y objeto.
QX.accion03=function(sim,s,send,open,shift=false){
 if(!s||!['prep','live','close'].includes(s.phase))return null;
 const p=sim.player,i=s.i,me=s.players[i],D=p.y>2.1,spots=QX.sitios;
 const h=s.boxes.find(b=>b.loc==='mano'+i),t=s.boxes.find(b=>b.guide?.loc==='papel'+i);
 let best=null,min=10;
 function offer(spot,label,detail,action,penalty=0,dy=0){
   const m=typeof spot==='string'?spots[spot]:spot;
   if(!m||!QX.aMano(sim,p,m))return;
   const x=m.x-p.x,y=m.y+dy-p.y-1.62,z=m.z-p.z,d=Math.hypot(x,y,z);
   let dot=-(x*Math.sin(p.yaw)+z*Math.cos(p.yaw))*Math.cos(p.pitch)+y*Math.sin(p.pitch);
   if(dot<.37*d)return;
   const err=Math.sqrt(Math.max(0,d*d-dot*dot))/((m.r||.31)+d*.092);
   if(err>1)return;
   const score=err+penalty+d*.043;
   if(score<min){min=score;best={label,detail,run:typeof action==='function'?action:()=>send(action),kind:m.id}}
 }
 const door=sim.target();
 if(door&&!(s.locked&&QX.puertaPublica(door.id))){
   min=.98;best={label:(door.open?'Cerrar ':'Abrir ')+(door.id==='patio'?'puertas Q-Express':door.id),detail:'',run:()=>send({op:'door',k:door.id,x:!door.open})}
 }
 const yard=QX.patio;
 if(s.truck==='listo'&&p.x>19.53&&p.z>7.48){
   const opened=!!s.doors.furgon;
   offer(yard.latch,opened?'Cerrar puertas del camión':'Abrir puertas del camión','Patio lateral · Recepción y carga manual',{op:'furgon',x:!opened},.14);
   if(opened&&yard.onDeck(p)){
     const tops=new Map();
     for(const b of s.cargo||[]){const old=tops.get(b.k);if(!old||old.y<b.y)tops.set(b.k,b)}
     for(const [k,m] of yard.slots.entries()){
       const b=tops.get(k);
       if(b&&!h){
         const name=b.incoming?'Recepción':'Reparto · '+QX.centros[b.center];
         offer({...m,y:b.y+.12},'Tomar '+b.id,name,{op:'desestibar',k,code:b.id},-.27)
       }else if(h&&(!b||k>=yard.shelves)){
         const y=b?b.y+QX.tamanos[b.size][2]:m.y;
         offer({...m,y:y+.09},b?'Apilar sobre '+b.id:k<yard.shelves?'Guardar en repisa':'Apoyar en el piso',
           h.kind==='Q'?QX.centros[h.center]+' · Primero Valparaíso, luego Santiago y Concepción':h.id,{op:'estibar',k},-.25)
       }
     }
   }
   for(let k=0;k<3;k++)if(h)offer('t'+k,'Enviar por B'+(k+1),'Hacia Despacho · '+h.id,{op:'bocaPatio',k},-.2,.16)
 }
 if(QX.energia?.off(s)){
   const k=Number(D),b=s.power.boards[k],m=QX.energia.sites[k];
   if(QX.energia.nearFace(p,k)){
     const label=b.latched?'Palanca asegurada':b.user!=null?'Tablero en uso':'Abrir tablero eléctrico';
     offer(m,label,k?'Despacho · Junto a B3':'Bodega · Junto al locker',
       {op:'power',x:'enter',k,serial:s.power.serial},-.35)
   }
   if(!best&&h&&p.pitch<-.28)best={label:'Dejar en el piso',detail:h.id,run:()=>send({op:'drop',px:p.x-Math.sin(p.yaw),pz:p.z-Math.cos(p.yaw)})};
   return best
 }
 if(s.frenzy&&s.phase==='live'&&s.clock<s.frenzy.prep){
   offer('cartel','Abrir ahora','Terminar las compras y empezar Frenesí',{op:'open'},-.22)
 }
 if(!s.frenzy&&s.phase!=='prep'&&s.shift&&p.z>.3-QX.local.frente&&!s.locked){
   const start=s.shift.morning,can=start?s.shift.ready:s.phase==='close';
   const action=start?'Abrir':'Cerrar';
   offer('cartel',can?'Girar cartel · '+action:'Cartel · '+(start?'Cerrado':'Abierto'),
     can?'La cara hacia la calle indica el estado del local':start?'Guarda las cajas y concilia la lista y el inventario':'Termina los turnos antes de cerrar',
     {op:start?'open':'lock'},-.22)
 }
 if(s.phase==='prep'){
   if(!me.punched)offer('ficha','Marcar entrada','Lector de huella · J'+(i+1),{op:'punch'},-.38);
   return best
 }
 // Al apuntar al monitor con un bulto, dar prioridad al PC sobre
 // la balanza, el mesón y el plano de una compra de Intranet.
 if(h&&!me.plan&&!QX.energia?.boot(s)&&!(s.frenzy&&s.shift.morning)){
   const pc=(k,w)=>offer({...spots[k],r:.155},w?'Usar PC '+QX.numero(w):'Usar PC de Despacho',
     'Conservas '+h.id+' en la mano',()=>open(w?'win':'pc',w),-.29);
   if(D)pc('pc',0);
   else for(let w=1;w<=QX.local.ventanas;w++)pc('pc'+w,w);
   if(best?.kind?.startsWith('pc'))return best
 }
 const focus=QX.mejoras?.focus({p,s,h,t,send,offer,shift});if(focus)return focus;
 if(s.frenzy&&s.shift.morning)return best;
 if(s.shift&&!s.practice&&!QX.energia.off(s)&&QX.tiro.manos(me,s.boardOwner)&&!t){
   if(!h&&!(me.impacto?.hasta>s.clock)){
     const incoming=s.boxes.find(b=>!b.flight?.intento&&QX.tiro.viene(b.flight,{...me,yaw:p.yaw}));
     if(incoming)return {kind:'atrapar',label:'Atrapar '+incoming.id,detail:'Pulsa E al llegar a tus manos',
       run:()=>send({op:'atrapar',code:incoming.id})}
   }
   if(h&&!D&&h.kind!=='M'&&!h.refuerzo&&QX.tiro.estado(h)<=QX.tiro.umbral&&s.drawers){
     for(const k of QX.local.envios){
       const abierto=s.drawers[k]?.open;
       offer((abierto?'tape':'drawer')+k,abierto?'Reforzar con cinta':'Abrir cajón de embalaje',
         h.id+' · '+QX.tiro.estado(h)+' % · Recupera 13 puntos',{op:'reforzar',k,code:h.id},-.4)
     }
   }
 }
 const other=s.players[1-i],item=QX.enMano(other,s.boxes);
 if(item&&!h&&!t&&!me.receipt&&!me.bundle&&!me.label16&&!me.life.held&&Math.abs(p.y-other.y)<.5){
   offer(QX.puntoEntrega(other),'Recibir '+item.name+' · '+item.code,'De J'+(other.id+1)+' · Continuar tarea',
     {op:'handoff',k:item.kind,code:item.code},.08)
 }
 if(other&&s.boardOwner===other.id&&Math.abs(p.y-other.y)<.5){
   const junto=QX.puntoEntrega(other);
   if(!item||shift||h||t||me.receipt||me.life.held||me.bundle||me.label16)
     offer(junto,'Recibir tablilla de J'+(other.id+1),'Guía de despacho · '+s.lot,()=>send({op:'boardPass'}),-.09);
   else if(best?.label.startsWith('Recibir '))best.detail+=' · Mayús + E para la tablilla'
 }
 if(!D&&s.drawers&&s.phase==='live'&&!me.receipt&&!h&&!t&&!me.life.held){
   for(const k of QX.local.envios){
     const drawer=s.drawers[k],o=s.list.find(v=>v.win===k&&v.pack);
     const held=me.bundle;
     if(held&&held.win!==k)continue;
     if(o&&other?.bundle?.code===o.code)continue;
     const next=QX.embalaje.step(o?.pack,k,held,drawer,s.clock);
     const work=x=>send({op:'pack',k,x,code:o?.code});
     if(!held&&(!next||next.op!=='open')){
       const key=drawer.open?'handle':'drawer';
       offer(key+k,drawer.open?'Cerrar cajón':'Abrir cajón de embalaje','Cajas, plumavit y cinta · '+QX.numero(k),()=>work(drawer.open?'shut':'open'),.12)
     }
     if(next){
       const {op,target,title,detail}=next;
       const waiting=op==='wait'||op==='pour'&&QX.embalaje.wait(o.pack,s.clock)>0;
       offer(target,title,detail,waiting?()=>{}:()=>work(op),-.47);
       if(best?.kind===target){best.pack=op;best.hold=op==='pour'&&o.code;best.ready=!waiting}
     }
   }
   if(me.bundle)return best
 }
 if(s.phase==='close'&&s.truck==='salio'){
   if(s.shift&&!s.locked)return best;
   if(!s.shift&&(s.one||!s.practice)&&!s.locked)offer('cierre','Cerrar el local','Bloquear la entrada y la salida',{op:'lock'},-.25);
   else if(QX.salidaDisponible(s)&&!s.closed[i])offer('ficha','Firmar salida','Lector de huella · J'+(i+1),{op:'close'},-.38);
   return best
 }
 const pcOff=QX.energia?.boot(s);
 if(pcOff){
   const keys=D?['pc']:Array.from({length:QX.local.ventanas},(_,i)=>'pc'+(i+1));
   for(const k of keys)offer(k,'Windows XD · '+QX.energia.seconds(s,s.power.ready)+' s','Ver inicio del sistema',()=>open('boot22',+k.slice(2)),-.105)
 }
 if(D&&!pcOff)offer('pc','Usar PC de Despacho','Inventario · Intranet',()=>open('pc'));
 if(!D){
   const lote='Guía de despacho · Lote '+s.lot;
   if(!s.order&&(!s.frenzy||s.truck==='listo'))offer('D1','Recibir orden y tablilla',lote,()=>send({op:'order'},'list'));
   else if(s.truck==='listo'){
     const review=s.cases?.G?.status==='pendiente'&&s.cargadaG;
     if((s.phase==='close'||s.frenzy&&!s.shift.morning)&&!s.tasks.length&&!review)
       offer('D1','Liberar camión',lote,{op:'release'});
     else if(s.boardOwner===i)
       offer('D1','Revisar y devolver tablilla',lote,()=>open('D1'));
     else if(s.boardOwner==null)
       offer('D1',review?'Cotejar referencia':'Tomar tablilla',lote,()=>send({op:'boardTake'},'D1'));
     else offer('D1','Tablilla en manos de J'+(s.boardOwner+1),'Acércate a tu compañero para recibirla',()=>open('list'))
   }
   for(let w=1;w<=QX.local.ventanas;w++){
     const active=s.list.filter(o=>o.win===w),o=active.find(o=>o.code===h?.id)||active[0];
     const show=()=>open(pcOff?'boot22':'win',w);
     const receipt=me.receipt,issued=receipt?.win===w;
     const printing=other?.receipt?.win===w;
     const labeled=s.shift&&!QX.retiro(w)&&o&&s.boxes.some(v=>v.id===o.code&&v.guide?.loc==='pegada');
     if(receipt){
       if(issued){
         const give={op:'serve',k:w,code:receipt.code};
         offer('v'+w,'Entregar recibo · '+receipt.code,'En mano · Ventanilla '+QX.numero(w),give,-.48,.16);
       }
       continue
     }
     const act=()=>{
       if(!o)return;
       if(QX.retiro(w)){
         if(!o.read||!h)return open('receipt',w,o.code);
         return send({op:'serve',k:w,code:o.code})
       }
       if(o.waiting)return open('shipment',w,o.code);
       if(labeled)return show();
       if(h?.guide?.loc==='pegada'&&h?.id===o.code)return send({op:'serve',k:w,code:o.code});
       show()
     };
     const detail='Ventanilla '+QX.numero(w)+(o?' · '+o.no:'');
     if(o&&(!o.pack||o.waiting)){
       const title=QX.retiro(w)?(!o.read?'Leer boleta':!h?'Ver boleta · '+o.code:'Entregar '+o.code):
         o.pack?'Solicitud de embalaje':o.waiting?'Recibir caja '+o.code:printing?'Recibo en manos de J'+(other.id+1):labeled?'Emitir recibo en PC '+QX.numero(w):s.shift?'Tramitar envío · '+o.code:'Recibir envío · '+o.code;
       offer('v'+w,title,detail,act,.03)
     }
     const pending=!o&&s.list.some(t=>!t.win&&(t.type==='retiro')===(QX.retiro(w)));
     if(!pcOff)offer('pc'+w,printing?'Recibo en manos de J'+(other.id+1):labeled?'Emitir recibo · '+o.code:'Usar PC '+QX.numero(w),labeled?'PC '+QX.numero(w)+' · La caja se queda aquí':pending?'Llamar siguiente':'Atención y guías · Inventario · Intranet',show,-.078);
     const b=s.boxes.find(b=>b.guide?.loc==='imp'+w);
     if(b&&!h&&!t)offer('imp'+w,'Retirar guía '+b.id,'Bandeja '+QX.numero(w),{op:'peel',k:w,code:b.id},-.32);
     if(t?.guide.printer===w)offer('imp'+w,'Devolver guía','Bandeja '+QX.numero(w),{op:'returnPaper',k:w,code:t.id},-.25)
   }
   if(me.receipt)return best;
   if(h?.kind==='Q'&&!h.accepted){const k=QX.balanza(h.window);offer(k,'Pesar '+h.id,'Balanza · '+QX.numero(k==='peso6'?6:4),{op:'put',k})}
 }
 for(const b of s.boxes){
   const m=QX.sitioCaja(b);if(!m)continue;
   if(b.kind==='M'){
     if(!t&&!h)offer(m,'Tomar '+QX.mejoras.catalog[b.sku].name,b.id+(D?' · Enviar por A':' · Abrir en bodega'),{op:'take',code:b.id},-.46,.15);
     continue
   }
   if(QX.robot21.locked(s,b.loc)){
     offer(m,'Q-01 · En traslado',b.id,()=>{},0,.16);continue
   }
   if(s.facility?.bot&&!h&&!t&&/^L[1-4]\./.test(b.loc)&&spots['a'+(+b.loc[1]-1)]){
     if(shift){offer(m,'Q-01 · Llevar '+b.id+' a A'+b.loc[1],'Dejar en la toma del canal',{op:'equipment',k:'retrieve',code:b.id},-.43,.14);continue}
   }
   if(!D&&b.rotulo&&b.inStore&&!h&&s.rows.some(r=>r.codigo===b.id&&r.mark==='Revisar')){
     const pegar=me.label16===b.id;
     offer(m,pegar?'Pegar rótulo · '+b.id:'⚠ Ampliar sello de origen','Etiqueta lateral · '+b.rotulo,
       pegar?{op:'attach16',code:b.id}:()=>send({op:'inspect16',code:b.id},'seal16'),-.52,QX.tamanos[b.size][2]*.61);
     continue
   }
   if(s.shift&&b.kind==='Q'&&!b.accepted&&b.guide?.loc==='pegada'){
     const win=s.list.find(o=>o.code===b.id)?.win;
     if(win)offer(m,'Guía pegada · '+b.id,'Ve al PC '+QX.numero(win)+' y emite el recibo',()=>{},.14,QX.tamanos[b.size][2]*.61);
     continue
   }
   const more=b.pass?'No entregada · Devolver por '+b.channel:
     (b.kind==='Q'&&!b.guide&&!b.loc.startsWith('peso')?'Declaró '+QX.kg(b.declared??b.g):b.loc.startsWith('peso')&&s.clock<b.scale?.at?'Pesando…':QX.kg(b.g))+' · '+QX.centros[b.center];
   if(h){if(b.floor)offer(m,'Apilar sobre '+b.id,more,{op:'drop',px:m.x,pz:m.z,code:b.id},0,QX.tamanos[b.size][2]);continue}
   offer({...m,r:Math.max(.31,Math.min(m.r||0,.46))},t?'Pegar guía en '+b.id:b.rotulo?'⚠ Por revisar · '+b.rotulo:'Tomar '+b.id,more+(b.fragil?' · FRÁGIL':'')+(b.golpes?' · '+QX.tiro.estado(b)+' %':'')+(!t&&s.facility?.bot&&/^L[1-4]\./.test(b.loc)&&spots['a'+(+b.loc[1]-1)]?' · Mayús + E para Q-01':''),{op:t?'stick':'take',code:b.id},-.32,QX.tamanos[b.size][2]*.61)
 }
 for(const k of ['apoyo1','apoyo2']){
   const b=s.boxes.find(q=>q.guide?.loc===k);
   if(!s.facility&&t&&!b&&!s.boxes.some(q=>q.loc===k))offer(k,'Dejar guía en el apoyo',t.id,{op:'paperDown',k},-.25);
   if(!D&&b&&!h&&!t)offer(k,'Recoger guía del apoyo',b.id,{op:'paperUp',k,code:b.id},-.25)
 }
 if(!t)for(const ch of QX.canales){
   if(D===(ch.tipo==='subir')||s.boxes.some(b=>b.loc===ch.id))continue;
   const k=ch.id,b=k[0]==='b',busy=s.trip.some(j=>j.from===k||j.to===k);
   if(b&&s.frenzy&&s.truck!=='listo')continue;
   const remaining=b&&s.shift?s.rows.filter(r=>r.canal===ch.name&&!r.received&&!s.trip.some(j=>j.code===r.codigo)).length:0;
   const due=b&&s.facility?.orders.find(o=>o.due<=s.day&&o.channel===ch.name&&!s.boxes.some(v=>v.id===o.code));
   if(b&&s.patioManual&&!h){offer(k,ch.name+' · Recepción manual','Carga las llegadas desde el patio lateral',()=>{},.07,.22);continue}
   const detail=due&&!h?'Mejora · '+QX.mejoras.catalog[due.sku].name:b?QX.centros[ch.k]+(s.shift&&!h?' · '+remaining+' por descargar':''):D?'Hacia bodega':'Hacia Despacho';
   offer(k,ch.name+' · '+(busy?'En tránsito':h?(b?'Despachar ':'Enviar ')+h.id:b?due?'Recibir mejora':'Recibir caja':'Libre'),detail,{op:'channel',k},.03,.22);
 }
 if(h){
   for(const m of Object.values(spots)){
     if(h.kind==='M'&&!m.id.startsWith('base'))continue;
     if(QX.robot21.locked(s,m.id)||m.id.startsWith('base')&&QX.mejoras.scaleNear(s,m.x))continue;
     if((!s.facility&&/^apoyo/.test(m.id)||!D&&(/^[LS]/.test(m.id)||/^base/.test(m.id)||m.id.startsWith('M')&&s.upgrade==='mesa'))&&!s.boxes.some(b=>b.loc===m.id||b.guide?.loc===m.id)){
       const name=m.ignore==='mesa'?m.id:m.ignore==='apoyo'?'apoyo':m.ignore;
       offer(m,'Guardar en '+QX.sector(QX.local.i,name),h.id+(m.id.includes('.')?' · Nivel '+(1+Math.floor(+m.id.split('.')[1]/4)):''),{op:'put',k:m.id},m.ignore==='mesón'?.48:.09,QX.tamanos[h.size][2]*.5)
     }
   }
   if((!best||h.kind==='M'&&shift)&&p.pitch<-.28)best={label:'Dejar en el piso',detail:h.id,run:()=>send({op:'drop',px:p.x-Math.sin(p.yaw),pz:p.z-Math.cos(p.yaw)})}
 }
 return best
};
