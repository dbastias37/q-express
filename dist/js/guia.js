// La guía lee la misma vista parcial que recibe cada operario. No da órdenes a la partida.
(()=>{
'use strict';
const anchors=QX.sitios;
const is=k=>b=>k.test(b.loc),digits=v=>'0'+v;
const codeOf=k=>anchors[k]?.ignore||k;
// Estos destinos sólo se proyectan. La selección del producto sigue a cargo
// de cada local, y permite elegir cualquiera de los modelos de su catálogo.
function samplePoint(k){
 if(k==='ocho')return {...QX.tienda.bays[2],y:1.28};
 if(k==='dopamine')return {x:QX.dopamine.X,y:1.26,z:QX.dopamine.Z}
}
function pendingVisit(s,me){
 if(!s.one||!s.practice||!s.samples)return;
 const {ocho,dopamine}=s.samples;
 if(dopamine==null&&(ocho!=null||me.z< -15.42&&me.x<11.32))return 'dopamine';
 if(ocho==null)return 'ocho'
}
function suggest(s,solo=false,touch=false){
 const {boxes,list,rows,i,phase,practice,one}=s,me=s.players[i],D=me.role==='D',closing=phase==='close';
 solo=one||solo;
 const h=boxes.find(b=>b.loc==='mano'+i),tag=boxes.find(b=>b.guide?.loc==='papel'+i);
 const any=(k)=>boxes.find(b=>b.loc===k),job=code=>list.find(o=>o.code===code),row=b=>rows.find(v=>v.codigo===b.id);
 const choose=(step,text,target,label,hot)=>({step,text,target,label,hot});
 const next=(step,text,hot)=>choose(step,text,null,null,hot);
 // En individual, Vero señala una estación real del otro piso.
 const swap=(step,text,coop)=>one?cross(step):solo?next(step,(touch?'Toca Cambiar puesto. ':'Pulsa Tab. ')+text,'swap'):next(step,coop||text);
 const grab=(step,b,text)=>choose(step,text,b.floor||b.loc,b.id+' · '+(b.floor?'Suelo':codeOf(b.loc)),null);
 const trans=s.trip.find(j=>j.to?.startsWith('a')),cargo=s.trip.find(j=>j.to?.startsWith('u'));
 const tray=boxes.find(is(/^a\d$/)),incoming=boxes.find(is(/^u\d$/)),boca=boxes.find(is(/^b\d$/));
 const scale=any('peso');
 const pending=rows.find(v=>!v.received&&!v.missing&&!s.trip.some(j=>j.code===v.codigo));
 const wrong=s.differences.find(m=>m.includes('tablilla'));
 const useList=touch?'Toca la tablilla arriba':'Pulsa T';
 const pause=(step,text)=>next(step,text);
 const down=(step,text)=>choose(step,text,'D1','D1 · Documentos');
 const foot=(step,text)=>choose(step,text,'pie','Punto de relevo');
 const scan=(step,text)=>choose(step,text,'lector','Lector de tarjeta');
 const desk=(step,text)=>choose(step,text,'pc','PC · Despacho');
 const window=(step,w,text)=>choose(step,text,'v'+w,'Ventanilla '+digits(w));
 const summon=(w,o)=>choose(w===1?'Llamar para retiro':'Llamar para envío',
   'Abre el PC 0'+w+' con E y elige «Llamar siguiente» para atender a '+o.no+'.','pc'+w,'PC 0'+w+' · Turnos');
 const direct=rows.some(v=>v.direct);
 const inventory=direct?'Revisa «Directo» para las entregas sin repisa. Completa las demás filas y envía el inventario.':'Anota la primera repisa de cada caja almacenada y envía el inventario.';
 // Si hay dos retiros, «Llamar» siempre convoca al primero de la fila.
 // Un turno que ya reclama en la 01 todavía debe mostrar su boleta.
 const pickup=list.find(o=>o.win===1)||list.find(o=>o.type==='retiro');
 function retiro(o,b){
   if(!o||!b?.inStore||b.pass||(!o.win&&o!==pickup))return;
   if(b!==h&&!QX.sitioCaja(b))return;
   const baja=one&&D?'Baja a la 01':'Ve a la 01';
   if(!o.win)return summon(1,o);
   if(!o.read)return window('Leer la boleta',1,baja+' y pulsa E. Revisa la boleta de '+o.no+' y confirma «Boleta leída».');
   if(b===h)return window('Entregar el retiro',1,'La boleta de '+o.no+' indica '+b.id+'. '+baja+' y pulsa E para entregar la caja.');
   const where=b.floor?'el suelo':codeOf(b.loc);
   return grab('Buscar el retiro',b,'Toma '+b.id+' en '+where+' con E. '+(row(b)?.first?'Llévala a la 01.':'Puedes entregarla directo en la 01. Las repisas sirven para guardar cajas mientras esperas.'))
 }
 function descanso(){
   const g=me.life?.held,T=QX.tienda;
   if(g){
     if(g.broken||g.empty){
       const dist=p=>Math.hypot(me.x-p.x,me.y+1.62-p.y,me.z-p.z);
       const bin=T.bins.reduce((a,b)=>dist(a)<dist(b)?a:b);
       return choose('Dejar la mano libre','Apunta al basurero y pulsa E para botar '+(g.broken?'el juguete roto.':'el envase. También puedes dejarlo en un mesón.'),bin,'Basurero')
     }
     if(QX.dopamine.toy(g)){
       const guardar=touch?'Toca Bolsillo y elige el centro para guardarlo.':'Pulsa Q y elige el centro de la rueda para guardarlo.';
       return pause('Un rato de juego',(g.open?'Pulsa E para jugar. ':'Pulsa E para abrir y otra vez para jugar. ')+guardar)
     }
     if(me.life.rest>0)return pause('Guardar para después','El efecto anterior sigue activo. Apunta a un mesón y pulsa E para dejar el producto y seguir.');
     return pause('Recuperar energía',(T.ice(T.catalogo[g.id])?(g.open?'Pulsa E para comer el helado.':'Pulsa E para abrir el helado y otra vez para comerlo.'):'Pulsa E para beber.')+' También puedes dejarlo en un mesón con E.')
   }
   const local=pendingVisit(s,me);
   if(!local||!s.stats?.delivered&&me.z>=-15.42)return;
   const where=me.z>=0?'Sal por Personal con E y cruza la calle. ':'';
   if(local==='ocho')return choose('Colación en OCHO',where+'En OCHO elige una bebida o un helado gratis con E.',local,'OCHO · Bebidas y helados');
   const inToyShop=me.z< -15.42&&me.x<11.32;
   return choose('Un juguete para relajarte',inToyShop?'Apunta al juguete que quieras. Pulsa E para elegirlo gratis.':where+'DOPAMINE MAXXING queda a la izquierda de OCHO. Elige un juguete gratis con E.',local,'DOPAMINE MAXXING')
 }
 function cross(step){
   if(step==='Abrir')return scan(step,'Sube por la escalera y valida tu tarjeta en el lector junto a la puerta de Despacho.');
   if(D){
     if(tray)return grab('Recoger en Llegadas',tray,'Baja por la escalera y retira '+tray.id+' de '+codeOf(tray.loc)+'.');
     if(trans)return choose('Recoger en Llegadas','Baja y recoge '+trans.code+' en la salida de A.',trans.to,codeOf(trans.to));
     if(!s.order||!s.delivered||wrong||closing)return down(step,!s.order?'Baja a D1 y pide la orden al chofer cuando suene la bocina.':closing&&!s.tasks.length?'Baja a D1 y libera el camión.':'Baja a revisar la tablilla y entrega la lista en D1.');
     const o=list[0];
     return window('Volver a Atención',o?.win||(o?.type==='envio'?4:1),o?'Baja al mesón para atender el turno '+o.no+' · '+o.code+'.':'Baja a Atención y vigila los próximos turnos.');
   }
   if(incoming)return grab('Subir a Despacho',incoming,'Sube por la escalera y recoge '+incoming.id+' en la salida de A.');
   if(boca)return grab('Subir a Despacho',boca,'Sube a recoger '+boca.id+' en '+boca.channel+'.');
   const j=cargo||s.trip.find(j=>j.to?.startsWith('b'));
   if(j)return choose(step,'Sube y espera a que llegue '+j.code+'.',j.to,codeOf(j.to));
   if(pending)return choose(s.descarga?.codigo===pending.codigo?'Descargar la segunda tanda':'Descargar el camión','Sube por la escalera y pide '+pending.codigo+' en '+pending.canal+' con E.','b'+(+pending.canal[1]-1),pending.canal);
   const loose=boxes.find(b=>b.floor?.y>2);
   if(loose)return grab('Recuperar caja',loose,'Sube y recoge '+loose.id+' para completar su traslado.');
   return desk('Inventario','Sube al PC de Despacho. '+inventory);
 }
 const leg=(b,up)=>{
   const n=[b.center,0,1,2].find(n=>!s.busyA?.[n]&&!s.trip.some(j=>j.to==='a'+n||j.to==='u'+n)&&!any('a'+n)&&!any('u'+n));
   if(n==null&&one)return pause('Conductos ocupados','Deja la caja en un apoyo o en el piso y despeja un canal A en el otro piso.');
   if(n==null)return swap('Conductos ocupados','El otro puesto debe despejar un A.','Pide a tu compañero que desocupe un conducto A.');
   const k=(up?'a':'u')+n;
   return choose(up?'Subir la caja':'Bajar la caja',up?'Envía '+b.id+' por A'+(n+1)+(one?'. Después sube a recogerla.':'. Despacho la recibirá arriba.'):'Con '+b.id+' en mano, apunta a A'+(n+1)+' y pulsa E. Sale por el mismo número abajo.',k,'A'+(n+1)+' · '+b.id)
 };
 if(one&&practice&&s.samples){
   const rest=descanso();if(rest)return rest
 }
 const sign=(start)=>choose(start?'Abrir al público':'Cerrar el local',
   (me.y>2?'Baja a Atención. ':'')+'Pasa por Personal y gira con E el cartel junto a la entrada. '+(start?'ABIERTO debe mirar a la calle.':'CERRADO debe mirar a la calle.'),
   'cartel',start?'Abrir · Entrada':'Cerrar · Entrada');
 if(phase==='prep'){
   if(!me.punched)return choose('Fichar',(touch?'Desliza para mirar.':'Mira con el ratón.')+' Apunta al reloj bajo la flecha y pulsa E para pasar tu tarjeta.','ficha','Reloj de Personal');
   if(!me.ready)return choose('Confirmar','Tarjeta registrada. Pulsa E otra vez en el reloj para confirmar que estás listo.','ficha','Confirmar');
   if(s.shift)return swap('Fichar en Personal','Confirma también la otra tarjeta.','Espera que tu compañero fiche en Personal.');
   if(one)return cross('Abrir');
   if(!s.players.every(p=>p.ready))return swap('Segunda tarjeta','Ahora ficha al otro trabajador.','Tu tarjeta está lista. Falta que tu compañero fiche y confirme.');
   if(!D)return solo?swap('Abrir','A Despacho le toca subir y validar su tarjeta.'):down('Esperar la apertura','Acércate a Documentos. Despacho abre arriba y el camión tocará la bocina.');
   return scan('Abrir la sucursal',(touch?'Camina con la palanca. ':'Avanza con WASD. ')+'Sube y pulsa E en el lector que está junto a la puerta.')
 }
 if(me.receipt)return window('Entregar el recibo',me.receipt.win,'La caja se queda en la sucursal. Mira al cliente en la 0'+me.receipt.win+' y pulsa E para pasarle el recibo de '+me.receipt.code+'.');
 if(s.drawers&&(!D||one&&me.bundle)&&!h&&!tag&&!me.life.held){
   const jobs=list.filter(o=>o.win&&o.pack&&!o.waiting);
   const job=jobs.find(o=>o.code===me.bundle?.code)||jobs.sort((a,b)=>Math.abs(anchors['work'+a.win].x-me.x)-Math.abs(anchors['work'+b.win].x-me.x))[0];
   if(job&&(me.bundle||one||!s.expired&&!s.met.some(Boolean)&&s.deadline-s.t>18000)){
     const w=job.win,q=QX.embalaje.step(job.pack,w,me.bundle,s.drawers[w],s.clock);
     if(q)return {...choose('Embalaje · 0'+w,q.title+'. '+q.detail+'.',q.target,q.op==='pour'?'Plumavit':q.title),packing:job.code}
   }
 }
 if(s.shift?.ready)return D&&!one?swap('Abrir al público','Atención gira el cartel.','Pide a Atención que gire el cartel de la entrada.'):sign(true);
 if(s.shift&&closing&&!s.locked&&(!s.tasks.length||s.truck!=='listo')&&!h&&!tag){
   if(s.shift.people.some(p=>p.z>-.6))return pause('Último cliente','Espera a que salga la última persona antes de girar el cartel.');
   return D&&!one?swap('Cerrar al público','Atención puede girar el cartel.','Atención puede cerrar el cartel aunque el camión siga aquí.'):sign(false)
 }
 if(s.reboot)return pause('Recuperar acceso','El sistema reinicia. Quedan '+Math.ceil((s.reboot-s.clock)/1000)+' s.');
 if(s.expired&&closing)return scan('Recuperar acceso','Activa el lector de arriba. En el cierre no hace falta otro relevo.');
 if(closing&&s.truck==='salio'&&(one||!practice)&&!s.locked)return choose('Cerrar el local','El camión se fue. Vuelve a Personal y pulsa E sobre el interruptor que está encima del reloj.','cierre','Cerrar el local');
 if(closing&&s.truck==='salio')return s.closed[i]?swap('Cerrar','Confirma con el segundo trabajador.','Ya firmaste. Falta la segunda firma.'):next('Cerrar','Pulsa Firmar salida para terminar la jornada.','confirm');
 if(s.shift&&closing&&s.truck==='saliendo')return pause('Salida','El camión está saliendo. Cuando cruce el portón, firma la salida.');
 if(closing&&s.truck==='saliendo')return pause('Salida',one||!practice?'Cuando salga el camión, cierra el local en Personal y firma la salida.':'Mira el portón. Cuando salga el camión, ambos deberán firmar.');
 if(s.met.every(Boolean))return D?swap('Validar relevo','Sube con Atención hasta el lector.','Espera a que Atención valide arriba. Después intercambian puestos.'):scan('Validar relevo','Sube tú y pasa la tarjeta arriba. Al validar pasarás a Despacho.');
 const rescue=!D&&list.some(o=>o.red&&o.win&&(h?.id===o.code&&(h.kind==='R'&&h.inStore||h.guide?.loc==='pegada')||
   !s.met.some(Boolean)&&s.deadline-s.t>13000&&(o.type==='envio'||boxes.some(b=>b.id===o.code&&QX.sitioCaja(b)))));
 if(!one&&!closing&&!s.shift?.morning&&(s.expired||s.met.some(Boolean)||(practice?!s.admission:s.deadline-s.t<=30000&&!rescue))){
   if(s.met[i])return swap('Relevo','Deja a este trabajador aquí. Confirma con el otro en la misma marca.','Quédate aquí. Tu compañero debe confirmar en la misma marca.');
   if((tag||h)&&!s.expired){
     const k=['apoyo1','apoyo2'].find(k=>!any(k)&&!boxes.some(b=>b.guide?.loc===k));
     if(k)return choose('Preparar el relevo','Deja '+(tag?'la guía':h.id)+' en el apoyo junto a la escalera antes de cambiar. Usa E.',k,'Apoyo')
   }
   return foot('Relevo',(s.expired?'Se venció el permiso. ':'')+'Ve al pie de la escalera. Mira la marca del piso y pulsa E. Ambos deben estar ahí a la vez.')
 }
 if(!s.order){
   if(D)return swap('Orden de carga','Atención debe recibir la orden en D1.','Avísale a Atención que retire la orden en D1. Después podrás abrir B.');
   return down('Orden de carga',s.truck==='listo'?'¡La bocina! Acércate a la ventanilla D1 y recibe la orden con E.':'Busca D1 al extremo derecho del mesón. Espera la bocina del camión.')
 }
 if(tag){
   if(D&&!one)return choose('Entregar guía','Deja la guía en un apoyo junto a la escalera.','apoyo1','Apoyo');
   return choose('Pegar la guía','Con la guía en mano, mira la caja '+tag.id+' y pulsa E para pegarla.',tag.floor||tag.loc,'Caja '+tag.id)
 }
 if(h){
   if(h.pass||h.accepted){
     if(!D)return leg(h,true);
     const k='b'+h.center;
     if(any(k))return choose('Despejar '+h.channel,'Deja '+h.id+' en el apoyo y retira primero la llegada de '+h.channel+'.','apoyo1','Apoyo');
     return choose(h.pass?'Devolver':'Cargar al camión','Apunta a '+h.channel+' y pulsa E. '+h.id+(h.pass?' regresa al camión con su pase.':' viaja a '+QX.centros[h.center]+'.'),k,h.channel+' · '+h.id)
   }
   if(one&&h.kind==='R'&&!h.inStore&&!D)return choose('Volver al canal A','Sube a Despacho y envía la caja por A para que quede recibida en Atención.','u'+h.center,'A'+(h.center+1));
   if(D&&(!one||h.kind==='R'&&!h.inStore))return h.kind==='R'?leg(h,false):choose('Entregar a Atención','Deja '+h.id+' en el apoyo de abajo para que terminen el envío.','apoyo1','Apoyo');
   const o=job(h.id);
   if(h.kind==='R'){
     const action=retiro(o,h);
     if(action)return action;
     const shelf=row(h)?.first||'L'+(h.center+1);
     const k=[shelf,'L1','L2','L3'].flatMap(l=>[5,6,4,7,9,10,8,11,1,2,0,3].map(j=>l+'.'+j)).find(k=>!any(k));
     return choose('Guardar en Llegadas','Guarda '+h.id+' en '+codeOf(k)+' con E para tener las manos libres.',k,codeOf(k)+' · Hueco libre')
   }
   if(h.guide?.loc==='pegada'&&o)return window('Aceptar el envío',o.win,'Vuelve con '+h.id+' a la 0'+o.win+' y pulsa E para confirmar la recepción. Todavía falta cargarla.');
   if(scale)return choose('Despejar la balanza','Deja '+h.id+' en el mesón y termina el envío de la balanza.','base4','Mesón');
   return choose('Pesar el envío','Lleva '+h.id+' a la balanza, a la derecha del PC 04. Apunta a la plataforma y pulsa E.','peso','Balanza 04')
 }
 if(D){
   if(one&&pickup){
     const action=retiro(pickup,boxes.find(b=>b.id===pickup.code));
     if(action)return action
   }
   if(s.shift?.morning&&one&&s.busyA.every(Boolean))return cross('Vaciar los canales A');
   if(incoming)return grab('Recibir de Atención',incoming,'Saca '+incoming.id+' de '+codeOf(incoming.loc)+' con E. Mira el canal B de su etiqueta.');
   if(boca)return grab('Tomar la llegada',boca,'Llegó '+boca.id+'. Apunta a la caja dentro de '+boca.channel+' y pulsa E para tomarla.');
   const loose=boxes.find(b=>(b.floor?.y>2||b.loc.startsWith('apoyo'))&&(b.accepted||b.pass||b.kind==='R'&&!b.inStore));
   if(loose)return grab('Recuperar caja',loose,'Recoge '+loose.id+' para terminar su traslado.');
   const j=s.trip.find(j=>j.to?.startsWith('b'));
   if(j)return choose('En tránsito','Espera a que '+j.code+' aparezca. Luego tómala con E.',j.to,codeOf(j.to)+' · '+j.code);
   if(pending)return choose(s.descarga?.codigo===pending.codigo?'Descargar la segunda tanda':'Descargar el camión','Con las manos vacías, pulsa E en '+pending.canal+' para pedir '+pending.codigo+' al camión. Espera a que llegue.','b'+(+pending.canal[1]-1),pending.canal+' · '+pending.codigo);
   if(cargo)return choose('Subiendo','Espera '+cargo.code+' en la salida de A.',cargo.to,codeOf(cargo.to)+' · '+cargo.code);
   if(s.trip.some(j=>!j.to))return pause('En tránsito','Espera que el camión confirme la carga.');
   if(one&&(!s.delivered||wrong||trans||s.busyA?.some(Boolean)||s.canAudit===false))return cross('Volver a Atención');
   if(!s.delivered||wrong||trans||s.busyA?.some(Boolean)||s.canAudit===false){
     if(wrong)return swap('Corregir tablilla','Atención tiene que corregir y volver a presentar la lista en D1.','Pide a Atención que compruebe la fila '+wrong.split(' ')[0]+' y la entregue otra vez en D1.');
     if(solo)return swap('Atención','Recoge las cajas de A, revisa la tablilla y entrega la lista en D1.');
     if(rows.some(v=>!v.entry))return desk('Preparar inventario','Pide a Atención la primera repisa de cada caja. Escribe lo que te dicten y guarda el borrador.');
     return pause('Esperar lista','Avisa a Atención que entregue la lista en D1 antes de enviar tu inventario.')
   }
   if(s.differences.length||!s.sent)return desk('Auditar inventario',s.differences.length?one?'Revisa la fila marcada en el PC y corrige el registro.':'Hay una diferencia. Contrasta el código con Atención y corrige la fila del PC.':'Ya hay acuse en D1. '+inventory);
   if(closing)return swap('Cierre','Atención debe completar el cierre en D1.',s.tasks[0]||'Pide a Atención que libere el camión en D1.');
   if(one)return cross('Volver a Atención');
   if(list.length&&solo)return swap('Turno en espera','Atención tiene un cliente. '+list[0].no+' · '+list[0].code+'.');
   if(s.shift)return pause('Supervisar',list.length?'Hay '+list.length+' turnos pendientes. Coordina los envíos por A con Atención.':'Inventario al día. Revisa las salidas de A para cargar el camión.');
   return pause('Supervisar',list.length?'Avisa a Atención del turno '+list[0].no+' y del código '+list[0].code+'. Solo tú ves la espera.':'Inventario al día. Vigila la fila y las bocas A. Un pitido te avisa de la espera.')
 }
 if(s.shift){
   const ready=boxes.find(b=>b.kind==='Q'&&!b.accepted&&b.guide?.loc==='pegada');
   if(ready){
     const w=job(ready.id)?.win;
     if(w)return choose('Emitir el recibo','Deja la caja etiquetada en la balanza. En el PC 0'+w+' pulsa «Emitir recibo» para '+ready.id+'.','pc'+w,'PC 0'+w+' · Recibo')
   }
 }
 if(scale){
   const g=scale.guide;
   if(scale.accepted||g?.loc==='pegada')return grab('Retirar la caja',scale,'Guía lista. Toma '+scale.id+' con E para '+(scale.accepted?'enviarla arriba.':'aceptarla en ventanilla.'));
   if(g?.loc==='pegando')return pause('Adhesión','Espera a que la guía quede pegada.');
   if(g?.loc.startsWith('apoyo'))return choose('Recuperar guía','Retira la guía de '+scale.id+' del apoyo con E.',g.loc,'Guía · '+scale.id);
   if(g)return choose('Retirar la guía',g.loc==='imprimiendo'?'Imprimiendo. Espera la guía en la bandeja.':'Toma la guía con E en la bandeja a la izquierda del PC 0'+g.printer+'.','imp'+g.printer,'Impresora 0'+g.printer);
   return choose('Emitir la guía',s.clock<scale.scale.at?'La balanza se está estabilizando. Busca el PC 04.':'Peso estable. Abre el PC 04 con E. '+(practice?'':'Compara la declaración con la balanza y confirma o corrige. ')+'Elige '+QX.centros[scale.center]+' e imprime.','pc4','PC 04 · Guías')
 }
 const unmarked=rows.find(v=>(v.first||v.direct)&&v.mark!=='Conforme');
 const pick=list.find(o=>o.red)||list.find(o=>o.win)||list[0];
 const first=boxes.find(b=>b.kind==='R'&&!b.pass&&b.inStore&&!row(b)?.first&&QX.sitioCaja(b));
 const loose=boxes.find(b=>QX.sitioCaja(b)&&(b.pass||b.accepted||b.kind==='Q')&&!/^[ub]\d/.test(b.loc)&&!(b.floor?.y>2));
 const atWindow=o=>{
   const b=boxes.find(b=>b.id===o.code);
   if(o.type==='envio'){
     const w=o.win||[4,3,2].find(w=>!list.some(t=>t.win===w));
     if(!w)return null;
     if(!o.win)return summon(w,o);
     if(o.waiting&&o.pack)return window('Embalaje',w,'Pulsa E en la 0'+w+' y acepta la solicitud de embalaje de '+o.no+'.');
     if(o.waiting)return window('Recibir la caja',w,'Apunta a quien espera en la 0'+w+' y pulsa E. Recibe '+o.code+' con las manos vacías.');
     if(b&&QX.sitioCaja(b))return grab('Continuar envío',b,'Recoge '+o.code+' para terminar su recepción.');
   }else return retiro(o,b)
 };
 const order=pick&&atWindow(pick);
 if(order&&(pick.type==='retiro'||pick.red||pick.win||!unmarked))return order;
 if(!order&&!first&&!unmarked){
   const alt=list.filter(o=>o!==pick).map(atWindow).find(Boolean);if(alt)return alt
 }
 if(unmarked)return next('Anotar la llegada',useList+' y marca Conforme en '+unmarked.codigo+'. '+(unmarked.direct?'Quedó como «Directo» en el PC porque la entregaste sin usar repisa.':(solo?'Recuerda ':'Dicta a Despacho ')+unmarked.codigo+' en '+unmarked.first+'.'),'list');
 if(first)return grab('Recibir de Despacho',first,'Retira '+first.id+' de '+codeOf(first.loc)+' con E. Puedes almacenarla en una repisa hasta que llegue su turno.');
 if(tray)return grab('Vaciar el conducto',tray,'Saca '+tray.id+' de '+codeOf(tray.loc)+' con E.');
 if(loose)return grab('Recuperar caja',loose,'Recoge '+loose.id+' para completar '+(loose.pass?'la devolución.':'el envío.'));
 if(trans)return choose('Bajando','Viene '+trans.code+' por '+codeOf(trans.to)+'. Tómala al llegar.',trans.to,codeOf(trans.to));
 const marked=rows.every(v=>['Conforme','Falta'].includes(v.mark));
 if(!s.downloaded||s.canAudit===false&&rows.some(v=>!v.first&&!v.direct&&!v.pass)){
   if(solo)return swap('Descarga pendiente','Despacho tiene que enviar otra caja por A.');
   return pause('Recibir de Despacho','Espera las cajas en los conductos A. Pregunta a Despacho si hay un faltante de origen.')
 }
 if(one&&rows.some(v=>v.missing&&v.mark!=='Falta'))return next('Revisar faltante',useList+' y marca Falta en el código que no venía en el camión.','list');
 if(!marked)return next('Resolver la lista',useList+'. Confirma con Despacho qué llegó y qué falta antes de firmar.','list');
 if(!s.delivered||wrong||rows.some(v=>v.ack!==v.mark))return down('Presentar la lista',wrong?'Corrige el código en D1 y actualiza la lista.':'Lleva la tablilla a Documentos. Pulsa E en D1 y elige Entregar lista para obtener el acuse.');
 if(one&&(cargo||incoming||boca||boxes.some(b=>b.floor?.y>2)))return cross('Subir a Despacho');
 if(one&&s.trip.some(j=>!j.to))return pause('Cargar al camión','Espera la confirmación de carga.');
 if(s.shift&&!solo&&!s.sent)return pause('Inventario','Confirma la primera repisa con Despacho y espera el inventario. Después podrás girar el cartel.');
 if(practice&&!solo&&(!s.sent||s.differences.length))return pause('Esperar inventario','Confirma la primera repisa con Despacho. El primer turno llegará cuando el inventario cuadre.');
 if(solo&&(!s.sent||s.differences.length))return swap('Auditoría','En Despacho abre el PC. '+inventory);
 if(cargo||s.busyA?.some(Boolean)||boxes.some(b=>b.loc==='mano'+(1-i)&&b.accepted))return swap('Cargar al camión','Despacho debe recoger el envío y cargarlo por B.','Avisa que el envío está listo para subir a B.');
 if(closing){
   if(!s.tasks.length)return down('Liberar el camión','Documentos en orden. Pulsa E en D1 y elige Liberar camión.');
   return swap('Cierre','Revisa las tareas de Despacho.',s.tasks[0])
 }
 return pause('Vigilar la fila','Todo al día. El próximo retiro va a la 01, los envíos a la 02, 03 o 04.')
}
QX.consejo=suggest;
// Un único destino en el mundo. El indicador nunca sustituye una estación
// por una escalera, un pasillo o un punto calculado desde el jugador.
QX.rumbo=function(c,a){
 if(!c?.target)return null;
 const k=c.target,t=anchors[k]||samplePoint(k)||k;
 if(!Number.isFinite(t?.x+t?.y+t?.z))return null;
 const lift=(/^[abu]\d|^[SL]\d\./.test(k)||typeof k==='object')?.2:0;
 const piso=t.y>=2.8?(a.y<2.65?'2.º piso':''):(a.y>.24?'1.er piso':'');
 return {x:t.x,y:t.y+lift,z:t.z,label:c.label||t.id||String(k),piso}
};
// La punta toca la estación. Si no está en pantalla, el indicador gira
// en el borde correspondiente y sigue midiendo la distancia hasta ella.
QX.proyectarPista=function(t,[eye,yaw,pitch],W,H){
 const x=t.x-eye[0],y=t.y-eye[1],z=t.z-eye[2],sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
 const d=Math.hypot(x,y,z),u=x*cy-z*sy,w=x*sy+z*cy,depth=-w*cp+y*sp,v=sp*w+cp*y;
 const F=.728*H*Math.min(1,W/H/1.13),sx=W/2+u*F/Math.max(.04,depth),sy2=H/2-v*F/Math.max(.04,depth);
 const edge=Math.min(22,W*.05),top=H<520?25:40,bottom=H-top;
 let X=sx,Y=sy2,dir='';
 if(depth<.04||sx<edge||sx>W-edge){
   dir=u<0?'left':'right';X=u<0?edge:W-edge;Y=depth<.04?H*.49:Math.max(H*.3,Math.min(H*.62,sy2))
 }else if(sy2<top||sy2>bottom){
   dir=sy2<top?'up':'down';Y=sy2<top?top:bottom
 }
 return {x:X,y:Y,dir,d,sx,sy:sy2}
};
QX.vitrina=function(t,ratio){
 const angle=.87*Math.sin(t*.135+.63),r=ratio<.85?8.12:8.76;
 const y=1.54+.35*Math.sin(t*.19);
 const cam=[9.65+r*Math.sin(angle),y,-.42-r*Math.cos(angle)];
 return [cam,Math.PI-angle,Math.atan2(1.77-y,r)]
};
// Cada ayuda del PC se calcula con los datos de ese puesto, sin rellenar las respuestas.
QX.ayudaPanel=function(s,mode,w,dest){
 const at=(text,code='',row='')=>({text,code,row});
 if(!s?.order)return at('Primero retira la orden en D1. Ahí están los códigos declarados por el chofer.');
 const diff=s.differences,rows=s.rows;
 if(mode==='list'||mode==='D1'){
   if(s.shift&&mode==='D1'&&s.phase==='close'&&!s.tasks.length)return at('Libera el camión. '+(s.locked?'Después firma tu salida.':'Gira el cartel de entrada y firma.'),'release');
   if(mode==='D1'&&s.phase==='close'&&!s.tasks.length)return at('Ya cuadró todo. Libera el camión.'+(s.one||!s.practice?' Cuando salga, cierra el local en Personal y firma la salida.':' Esperen a que salga antes de firmar.'),'release');
   if(s.stats?.delivered&&pendingVisit(s,s.players[s.i]))return at('Cierra la tablilla y completa las visitas a las tiendas. Hay una muestra gratis en cada una.','close');
   const wrong=diff.find(x=>x.includes('tablilla'))?.split(' ')[0];
   const next=rows.find(v=>(v.first||v.direct)&&v.mark!=='Conforme');
   if(next?.direct)return at('Entregaste '+next.codigo+' directo al cliente. Marca Conforme en la lista. En el PC figura como «Directo».','mark:'+next.codigo+':Conforme',next.codigo);
   if(s.one&&next)return at(next.codigo+' llegó a '+next.first+'. Marca Conforme. Anota esta misma repisa en el PC de arriba.','mark:'+next.codigo+':Conforme',next.codigo);
   if(next)return at(next.codigo+' entró primero en '+next.first+'. Marca Conforme. Dicta el código y esa repisa aunque después cambies la caja de lugar.','mark:'+next.codigo+':Conforme',next.codigo);
   if(wrong&&rows.some(v=>v.codigo===wrong&&v.ack===v.mark))return at('El acuse de '+wrong+' no coincide. Comprueba lo que llegó, corrige la marca y vuelve a presentar en D1.','',wrong);
   if(!s.downloaded||!s.canAudit&&rows.some(v=>!v.first&&!v.direct&&!v.pass&&v.mark!=='Conforme')){
     if(s.one&&s.practice&&s.list.some(o=>o.type==='retiro'))return at('Vuelve a la 01 para revisar la boleta y entregar la caja. Después podrás marcar Conforme.','close');
     return at(rows.some(v=>v.first||v.direct)?'Ya anotaste la llegada. Guarda y vuelve por la siguiente caja.':s.one?'Cierra la tablilla y sube a Despacho. Pide cada caja por B y envíala abajo por A.':'Esta es la orden del camión. Cierra la tablilla y pide a Despacho la primera caja por B.','close')
   }
   if(rows.some(v=>!v.mark||v.mark==='Revisar'))return at(s.one?'Marca cada llegada. Usa Falta solo para un código ausente del camión.':'Revisar deja la fila pendiente. Espera la caja de A. Usa Falta solo si Despacho confirma que no venía en el camión.');
   if(s.delivered&&rows.every(v=>v.ack===v.mark))return at(s.sent&&!diff.length?'La lista y el inventario ya cuadran.':s.one?'El chofer ya firmó. Sube al PC de Despacho, revisa los registros y envía el inventario.':'El chofer ya firmó. Despacho debe enviar su inventario desde el PC.','close');
   return mode==='D1'?at('Comprueba las marcas y entrega la lista. El acuse del chofer permite enviar el inventario de arriba.','present'):at('Lista marcada. Guarda y vuelve a D1. Ahí debes entregar la lista al chofer.','close')
 }
 if(mode==='pc'){
   const bad=diff.find(x=>x.includes('casillero'))?.split(' ')[0],entry=rows.find(v=>v.codigo===bad);
   const direct=rows.find(v=>v.direct&&v.entry!=='Directo');
   if(direct)return at('La caja '+direct.codigo+' se entregó sin repisa. Elige «Directo» en esa fila.','draft:'+direct.codigo+':Directo',direct.codigo);
   if(s.one&&entry&&entry.entry===entry.sent)return at('El registro de '+bad+' no coincide. Revisa la primera repisa que figura junto al código.','',''+bad);
   if(entry&&entry.entry===entry.sent)return at('El registro de '+bad+' no coincide. Pregunta cuál fue la primera repisa, cámbiala y vuelve a enviar.','',bad);
   if(diff.some(x=>x.includes('tablilla')))return at('La diferencia está en la lista de Atención. Deben corregirla y volver a entregarla en D1.');
   const pending=rows.find(v=>!v.entry);
   if(s.one&&pending?.first)return at('Registraste '+pending.codigo+' en '+pending.first+'. Elige esa primera repisa.','draft:'+pending.codigo+':'+pending.first,pending.codigo);
   if(pending)return at(pending.codigo+' · '+(pending.missing?'Falta de origen confirmada. Selecciona Falta.':pending.emptyReturn?'Elige Devuelta sin guardar.':pending.incident?'Registra la incidencia.':s.one?'Si hay un turno de retiro, lee la boleta y entrega la caja. Puedes guardarla en Llegadas mientras esperas.':'Escoge la primera repisa que te dictó Atención. Las entregas sin repisa se registran como «Directo».'),'',pending.codigo);
   if(s.sent&&!bad&&rows.every(v=>v.entry===v.sent))return at('Inventario conciliado. Ya puedes levantarte. Central guarda el registro original.','close');
   if(s.canAudit===false)return at('Aún hay cajas en tránsito o pendientes de entrega o almacenamiento. Puedes guardar el borrador.',s.saved?'close':'save');
   if(!s.delivered)return at(s.one?'Guarda tu borrador y baja a D1 a presentar la lista.':'Guardar conserva tu borrador. Para enviar necesitas el acuse del chofer. Pide a Atención que entregue la lista en D1.',s.saved?'close':'save');
   if(rows.some(v=>v.direct))return at('«Directo» indica que entregaste la caja sin usar repisa. Revisa la columna D y envía el inventario.','record');
   return at('Ya hay acuse. Enviar cruza tu inventario con la lista y las cajas. Revisa antes de enviar. Una diferencia resta puntos de aprobación.','record')
 }
 const b=s.boxes.find(v=>v.loc==='peso'),o=s.list.find(o=>o.win===w);
 if(s.shift&&o&&w>1&&s.boxes.some(v=>v.id===o.code&&v.guide?.loc==='pegada'))return at('Emite el recibo. Luego mira al cliente y entrégaselo en mano con E.','emit:'+o.code);
 if(w===1&&o&&!o.read)return at('Abre la boleta de '+o.no+', revisa el código y confirma «Boleta leída».','receipt:'+o.code);
 if(b&&!b.guide){
   if(s.clock<b.scale.at)return at('Espera a que el peso deje de oscilar.');
   if(dest<0)return at('Lee el destino de '+b.id+' junto al peso. Elige el mismo centro para emitir su guía.');
   if(dest!==b.center)return at('Este destino no coincide con la caja. Vuelve a leer el nombre junto al peso antes de imprimir.');
   return at('Peso y destino correctos. Imprime y recoge la guía en la bandeja del PC 0'+w+'.','print')
 }
 if(b?.guide)return at('La guía ya existe. Levántate y revisa la bandeja de la 0'+b.guide.printer+'.','close');
 if(!o&&!s.list.some(o=>!o.win&&(o.type==='retiro')===(w===1)))return at('No hay turnos para esta ventanilla. Levántate y sigue la indicación de la flecha.','close');
 if(!o)return at('Pulsa «Llamar siguiente» para un turno de '+(w===1?'retiro. Lee la boleta para saber qué caja entregar.':'envío. Después recibe la caja y pésala en la 04.'),'call');
 if(o.pack)return o.waiting?at('Lee la solicitud del cliente y confirma el embalaje.','shipment:'+o.code):at('Vuelve al tapete y continúa el embalaje.','close');
 if(o.waiting)return at('Recibe la caja '+o.code+' con las manos vacías y llévala a la balanza.','shipment:'+o.code);
 if(!s.boxes.some(b=>b.id===o.code&&b.loc==='mano'+s.i))return at('Levántate y recoge '+o.code+'. '+(w===1?'Puedes entregarla directamente desde el conducto A.':'Asegúrate de pesarla y pegar su guía.'),'close');
 return at('Verifica que llevas '+o.code+(w===1?' antes de entregar.':' con su guía pegada. Confirma antes de enviarla por A.'),'serve:'+o.code)
};
})();
