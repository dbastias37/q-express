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
     if(!u&&!t){
       const d=aim(m.x,m.y,m.z,.29,2.50);
       if(d!=null)offer(d,'Usar PC '+QX.numero((m.i+1)),'Guías de envío',()=>open('pc',m),'pc')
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
   if(!u&&!t){
     let f=aim(18.84,1.10,5.61,.425,2.1);
     if(f!=null)offer(f,O.lista.taken?'Ver tablilla':'Tomar tablilla','Documentos · Lote '+O.lista.name,()=>open('list'),'list')
   }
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
  if(!u&&!t&&a.y>2.85){
   let m=QX.escritorio;
   let d=aim(m.x,m.y,m.z,.465,2.58);
   if(d!=null)offer(d,'Usar computador','Inventario de despacho',()=>open('sheet',m),'pc')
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

// Variante de misión. El servidor vuelve a verificar cada punto, rol y objeto.
QX.accion03=function(sim,s,send,open){
 if(!s||!['prep','live','close'].includes(s.phase))return null;
 const p=sim.player,i=s.i,me=s.players[i],D=me.role==='D',spots=QX.sitios;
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
 if(door&&!(s.locked&&QX.puertaPublica(door.id))&&!(door.id==='despacho'&&p.x<9.7&&s.phase!=='close'&&(s.phase==='prep'||!D||s.expired))){
   min=.98;best={label:(door.open?'Cerrar ':'Abrir ')+door.id,detail:'',run:()=>send({op:'door',k:door.id,x:!door.open})}
 }
 if(s.shift&&p.z>.3-QX.local.frente&&!s.locked){
   const start=s.shift.morning,can=start?s.shift.ready:s.phase==='close';
   const action=start?'Abrir':'Cerrar';
   offer('cartel',can?'Girar cartel · '+action:'Cartel · '+(start?'Cerrado':'Abierto'),
     can?'La cara hacia la calle indica el estado del local':start?'Guarda las cajas y concilia la lista y el inventario':'Termina los turnos antes de cerrar',
     {op:start?'open':'lock'},-.22)
 }
 if(s.phase==='prep'){
   if(!me.ready)offer('ficha',me.punched?'Confirmar disponibilidad':'Fichar tarjeta','Personal · Operario '+(i+1),{op:me.punched?'ready':'punch'},-.38);
   if(D&&!s.shift)offer('lector','Validar y abrir la sucursal',s.one?'Tu tarjeta habilita ambos pisos':'Requiere a los dos listos',{op:'validate'},-.25);return best
 }
 if(!D&&s.drawers&&s.phase==='live'&&!me.receipt&&!h&&!t&&!me.life.held){
   for(const k of QX.local.envios){
     const drawer=s.drawers[k],o=s.list.find(v=>v.win===k&&v.pack);
     const held=me.bundle;
     if(held&&held.win!==k)continue;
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
 if(!s.one&&!s.shift?.morning&&s.phase==='live'&&(!s.practice||!s.admission))offer('pie',s.met[i]?'Relevo confirmado':'Confirmar relevo',s.met.every(Boolean)?'Atención sube al lector':'Encuentro al pie de la escalera',{op:'meet'},-.1);
 if((s.phase==='close'&&s.expired)||!D&&s.met.every(Boolean))offer('lector',s.expired?'Reiniciar sistema':'Validar nuevo permiso','Lector de Despacho',{op:'validate'},-.26);
 if(s.phase==='close'&&s.truck==='salio'){
   if(s.shift&&!s.locked)return best;
   if(!s.shift&&(s.one||!s.practice)&&!s.locked)offer('cierre','Cerrar el local','Bloquear la entrada y la salida',{op:'lock'},-.25);
   else if(!s.closed[i])return {kind:'confirm',label:'Firmar salida',detail:s.practice&&!s.one?'Confirmación personal':'Local cerrado',run:()=>send({op:'close'})};
   return best
 }
 if(D&&!s.expired)offer('pc','Auditar inventario','PC de Despacho',()=>open('pc'));
 if(!D){
   offer('D1',!s.order?'Recibir orden':s.phase==='close'&&!s.tasks.length?'Liberar camión':'Documentos · D1','Lote '+s.lot,()=>!s.order?send({op:'order'},'list'):open('D1'));
   for(let w=1;w<=QX.local.ventanas;w++){
     const active=s.list.filter(o=>o.win===w),o=active.find(o=>o.code===h?.id)||active[0];
     const show=()=>open('win',w);
     const receipt=me.receipt,issued=receipt?.win===w;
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
         o.pack?'Solicitud de embalaje':o.waiting?'Recibir caja '+o.code:labeled?'Emitir recibo en PC '+QX.numero(w):s.shift?'Tramitar envío · '+o.code:'Recibir envío · '+o.code;
       offer('v'+w,title,detail,act,.03)
     }
     const pending=!o&&s.list.some(t=>!t.win&&(t.type==='retiro')===(QX.retiro(w)));
     offer('pc'+w,labeled?'Emitir recibo · '+o.code:'Usar PC '+QX.numero(w),labeled?'PC '+QX.numero(w)+' · La caja se queda aquí':pending?'Llamar siguiente':'Turnos · Guías · Recibos',show,-.078);
     const b=s.boxes.find(b=>b.guide?.loc==='imp'+w);
     if(b&&!h&&!t)offer('imp'+w,'Retirar guía '+b.id,'Bandeja '+QX.numero(w),{op:'peel',k:w,code:b.id},-.32);
     if(t?.guide.printer===w)offer('imp'+w,'Devolver guía','Bandeja '+QX.numero(w),{op:'returnPaper',k:w,code:t.id},-.25)
   }
   if(me.receipt)return best;
   if(h){const k=QX.balanza(h.window);offer(k,'Pesar '+h.id,'Balanza · '+QX.numero(k==='peso6'?6:4),{op:'put',k})}
 }
 for(const b of s.boxes){
   const m=QX.sitioCaja(b);if(!m)continue;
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
   offer({...m,r:Math.max(.31,Math.min(m.r||0,.46))},t?'Pegar guía en '+b.id:b.rotulo?'⚠ Por revisar · '+b.rotulo:'Tomar '+b.id,more,{op:t?'stick':'take',code:b.id},-.32,QX.tamanos[b.size][2]*.61)
 }
 for(const k of ['apoyo1','apoyo2']){
   const b=s.boxes.find(q=>q.guide?.loc===k);
   if(t&&!b&&!s.boxes.some(q=>q.loc===k))offer(k,'Dejar guía en el apoyo',t.id,{op:'paperDown',k},-.25);
   if(!D&&b&&!h&&!t)offer(k,'Recoger guía del apoyo',b.id,{op:'paperUp',k,code:b.id},-.25)
 }
 if(!t)for(const ch of QX.canales){
   if(D===(ch.tipo==='subir')||s.boxes.some(b=>b.loc===ch.id))continue;
   const k=ch.id,b=k[0]==='b',busy=s.trip.some(j=>j.from===k||j.to===k);
   const remaining=b&&s.shift?s.rows.filter(r=>r.canal===ch.name&&!r.received&&!s.trip.some(j=>j.code===r.codigo)).length:0;
   const detail=b?QX.centros[ch.k]+(s.shift&&!h?' · '+remaining+' por descargar':''):D?'Hacia bodega':'Hacia Despacho';
   offer(k,ch.name+' · '+(busy?'En tránsito':h?(b?'Despachar ':'Enviar ')+h.id:b?'Recibir caja':'Libre'),detail,{op:'channel',k},.03,.22);
 }
 if(h){
   for(const m of Object.values(spots)){
     if((/^apoyo/.test(m.id)||!D&&(/^[LS]/.test(m.id)||/^base/.test(m.id)||m.id.startsWith('M')&&s.upgrade==='mesa'))&&!s.boxes.some(b=>b.loc===m.id||b.guide?.loc===m.id)){
       const name=m.ignore==='mesa'?m.id:m.ignore==='apoyo'?'apoyo':m.ignore;
       offer(m,'Guardar en '+QX.sector(QX.local.i,name),h.id+(m.id.includes('.')?' · Nivel '+(1+Math.floor(+m.id.split('.')[1]/4)):''),{op:'put',k:m.id},m.ignore==='mesón'?.48:.09,QX.tamanos[h.size][2]*.5)
     }
   }
   if(!best&&p.pitch<-.28)best={label:'Dejar en el piso',detail:h.id,run:()=>send({op:'drop',px:p.x-Math.sin(p.yaw),pz:p.z-Math.cos(p.yaw)})}
 }
 return best
};
