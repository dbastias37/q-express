// La guía lee la misma vista compartida que recibe cada operario. No da órdenes a la partida.
(()=>{
'use strict';
const anchors=QX.sitios;
const is=k=>b=>k.test(b.loc),digits=QX.numero;
const codeOf=k=>QX.sector(QX.local.i,anchors[k]?.ignore||k);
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
 const {boxes,list,rows,i,phase,practice,one}=s,me=s.players[i],D=me.y>2.1,closing=phase==='close';
 const turns=!one&&solo,other=s.players[1-i];
 const h=boxes.find(b=>b.loc==='mano'+i),tag=boxes.find(b=>b.guide?.loc==='papel'+i);
 const any=(k)=>boxes.find(b=>b.loc===k),job=code=>list.find(o=>o.code===code),row=b=>rows.find(v=>v.codigo===b.id);
 const choose=(step,text,target,label,hot)=>({step,text,target,label,hot});
 if(QX.energia?.off(s)){
   const panels=s.power.boards;
   let k=Number(D);
   if(panels[k].latched||panels[k].user===1-i)k=1-k;
   else if(!s.power.sequential&&panels[1-k].user==null&&Math.abs(other.y-me.y)<1.5)k=i;
   const label=k?'Tablero · B3':'Tablero · Locker';
   if(turns&&panels[1-k].by===i)return choose('Cambia de operador','Pulsa Tab para ir al otro tablero.',null,null,'swap');
   return choose('Corte de luz',k?'En Despacho, junto a B3.':'En la esquina junto al locker.',QX.energia.sites[k],label)
 }
 const yard=QX.patio;
 const apron=me.x>19.53&&me.z>7.47||yard.nearScanner(me);
 if(s.test?.patio&&!s.patioManual)return choose('Patio lateral','Abre las dos hojas Q-Express junto al baño. Al fondo del pasillo gira a la izquierda y cruza el detector sin caja.',yard.latch,'Puertas del camión');
 if(apron&&s.patioManual&&s.truck==='listo'){
   if(h){
     if(h.accepted||h.pass)return choose('Estibar '+h.id,'Guarda la caja en una repisa lateral o apílala en el piso. Valparaíso sale primero, Santiago después y Concepción al final.',yard.latch,'Camión');
     return choose('Descargar '+h.id,'Introduce el bulto en '+h.channel+' para subirlo a Despacho.','t'+h.center,h.channel+' · Patio')
   }
   const nextBox=boxes.find(b=>/^t[012]$/.test(b.loc));
   if(nextBox)return choose('Recibir un envío',nextBox.id+' espera en la bandeja. Sube por la rampa y elige su lugar.',nextBox.loc,'B'+(1+Number(nextBox.loc[1])));
   if(s.cargo?.some(b=>b.incoming))return choose('Descargar camión','Retira una caja de llegada de las repisas y llévala a su boca B.',yard.latch,'Camión')
 }
 const next=(step,text,hot)=>choose(step,text,null,null,hot);
 const waitForPartner=(step,text)=>next(step,turns?(touch?'Toca Cambiar jugador.':'Pulsa Tab para usar al otro jugador.'):text,turns?'swap':null);
 const peerItem=QX.enMano(other,boxes);
 const handoff=()=>choose('Continuar con '+peerItem.code,'Acércate a J'+(other.id+1)+' y apunta hacia tu compañero. Pulsa E para recibir el objeto.',QX.puntoEntrega(other),'J'+(other.id+1)+' · '+peerItem.code);
 const grab=(step,b,text)=>choose(step,text,b.floor||b.loc,b.id+' · '+(b.floor?'Suelo':codeOf(b.loc)),null);
 const trans=s.trip.find(j=>j.to?.startsWith('a')),cargo=s.trip.find(j=>j.to?.startsWith('u'));
 const tray=boxes.find(is(/^a\d$/)),incoming=boxes.find(is(/^u\d$/)),boca=boxes.find(is(/^b\d$/));
 const scale=any('peso')||any('peso6')||boxes.find(v=>v.loc.startsWith('pesoM'));
 const pending=rows.find(v=>!v.received&&!v.missing&&!s.trip.some(j=>j.code===v.codigo));
 const wrong=s.differences.find(m=>m.includes('tablilla'));
 const pause=(step,text)=>next(step,text);
 const down=(step,text)=>choose(step,text,'D1','D1 · Documentos');
 // La flecha sigue al portador o al soporte. Solo quien ya la lleva puede alzarla con T.
 function receiveBoard(){
   if(!other||s.boardOwner!==other.id)return;
   const who='J'+(other.id+1),action=peerItem?'Mantén Mayús y pulsa E':'Pulsa E';
   const where=s.online?.[other.id]===false?'Ve a la última posición de '+who:'Acércate y apunta a '+who;
   return choose('Recibir la tablilla',where+'. '+action+' para tomar la tablilla.',QX.puntoEntrega(other),who+' · Tablilla')
 }
 function annotate(step,text){
   if(s.boardOwner==null)return down(step,'Recoge la tablilla en D1 con E y '+text);
   return receiveBoard()||next(step,(touch?'Toca el icono de la tablilla':'Pulsa T')+' y '+text,'list')
 }
 function returnBoard(){
   return receiveBoard()||down('Devolver la tablilla','Vuelve a D1, pulsa E y elige «Devolver tablilla». El chofer ya firmó la guía.')
 }
 const desk=(step,text)=>{
   if(D||!s.camp)return choose(step,text,'pc','PC · Despacho');
   const nearest=QX.puestos.reduce((best,m)=>Math.abs(me.x-m.x)<Math.abs(me.x-best.x)?m:best).i+1;
   return choose(step,text,'pc'+nearest,'PC '+QX.numero(nearest)+' · Inventario')
 };
 const window=(step,w,text)=>choose(step,text,'v'+w,'Ventanilla '+digits(w));
 const summon=(w,o)=>choose(QX.retiro(w)?'Llamar para retiro':'Llamar para envío',
   'Abre el PC '+QX.numero(w)+' con E y elige «Llamar siguiente» para atender a '+o.no+'.','pc'+w,'PC '+QX.numero(w)+' · Turnos');
 const direct=rows.some(v=>v.direct);
 const inventory=direct?'Revisa «Directo» para las entregas sin repisa. Completa las demás filas y envía el inventario.':'Anota la primera repisa de cada caja almacenada y envía el inventario.';
 // Si hay dos retiros, «Llamar» siempre convoca al primero de la fila.
 // Un turno que ya reclama en retiros todavía debe mostrar su boleta.
 const pickup=list.find(o=>QX.retiro(o.win))||list.find(o=>o.type==='retiro');
 function retiro(o,b){
   if(!o||!b?.inStore||b.pass||(!o.win&&o!==pickup))return;
   if(b!==h&&!QX.sitioCaja(b))return;
   const vent=QX.numero(o.win||1),baja=(D?'Baja a la ':'Ve a la ')+vent;
   if(!o.win)return summon(1,o);
   if(!o.read)return window('Leer la boleta',o.win,baja+' y pulsa E. Revisa la boleta de '+o.no+' y confirma «Boleta leída».');
   if(b===h)return window('Entregar el retiro',o.win,'La boleta de '+o.no+' indica '+b.id+'. '+baja+' y pulsa E para entregar la caja.');
   const where=b.floor?'el suelo':codeOf(b.loc);
   return grab('Buscar el retiro',b,'Toma '+b.id+' en '+where+' con E. '+(row(b)?.first?'Llévala a la '+vent+'.':'Puedes entregarla directo en la '+vent+'. Las repisas sirven para guardar cajas mientras esperas.'))
 }
 function descanso(){
   const g=me.life?.held,T=QX.tienda;
   if(g){
     if(me.life.offhand)return pause('Dos compras',touch?'Toca Cambiar de mano. Usa o guarda primero la compra de la derecha.':'Pulsa B para cambiar de mano. Usa o guarda primero la compra de la derecha.');
     if(QX.libreria.is(g))return pause('Pausa de lectura','Pulsa E para leer o quitar la funda. Guarda el ejemplar con B o déjalo en un mesón.');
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
   if(D){
     if(tray)return grab('Recoger en Llegadas',tray,'Baja por la escalera y retira '+tray.id+' de '+codeOf(tray.loc)+'.');
     if(trans)return choose('Recoger en Llegadas','Baja y recoge '+trans.code+' en la salida de A.',trans.to,codeOf(trans.to));
     if(!s.order)return down(step,'Baja a D1. Cuando suene la bocina, toma la tablilla con E.');
     if(!s.delivered||wrong)return receiveBoard()||down(step,'Baja a D1 para revisar la guía y entregar la tablilla con la lista.');
     if(closing)return down(step,s.tasks[0]||'Baja a D1 y pulsa E para liberar el camión.');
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
   return desk('Inventario','Abre Inicio → Inventario de Despacho en cualquier PC. '+inventory);
 }
 const leg=(b,up)=>{
   const largo=QX.local.i>=2&&(!up&&rows.findIndex(v=>v.codigo===b.id)%QX.local.filas>=3||up&&me.z>15);
   const n=[...(largo?[3]:[]),b.center,...QX.local.A].find(n=>!s.busyA?.[n]&&!s.trip.some(j=>j.to==='a'+n||j.to==='u'+n)&&!any('a'+n)&&!any('u'+n));
   if(n==null)return pause('Conductos ocupados','Deja la caja en el mesón o en el piso y despeja un canal A en el otro piso.');
   const k=(up?'a':'u')+n;
   return choose(up?'Subir la caja':'Bajar la caja',up?'Envía '+b.id+' por A'+(n+1)+(one?'. Después sube a recogerla.':'. Cualquiera puede recogerla arriba.'):'Con '+b.id+' en mano, apunta a A'+(n+1)+' y pulsa E. Sale por el mismo número abajo.',k,'A'+(n+1)+' · '+b.id)
 };
 if(h?.kind==='M'){
   if(!h.inStore)return D?leg(h,false):choose('Subir a Despacho','Usa un canal A para recibir la mejora en bodega.','u'+h.center,'A'+(h.center+1));
   const sku=QX.mejoras.catalog[h.sku];
   return me.plan?next('Instalar '+sku.name,sku.zone+' · Azul para instalar con E. Rojo si falta espacio. Mayús + E cierra el plano.'):
     next('Pedido '+h.id,'Abre la caja con E en bodega. '+sku.name+' · '+sku.zone+'.')
 }
 if(one&&practice&&s.samples){
   const rest=descanso();if(rest)return rest
 }
 const sign=(start)=>choose(start?'Abrir al público':'Cerrar el local',
   (me.y>2?'Baja a Atención. ':'')+'Pasa por Personal y gira con E el cartel junto a la entrada. '+(start?'ABIERTO debe mirar a la calle.':'CERRADO debe mirar a la calle.'),
   'cartel',start?'Abrir · Entrada':'Cerrar · Entrada');
 if(s.frenzy){
   if(s.shift.morning)return next('Provisiones','Compra antes de abrir. Guarda tus provisiones en el locker junto al baño.');
   if(s.truck==='listo'&&!s.tasks.length)return down('Liberar camión','Despídelo en D1. El próximo llega en cuatro minutos.');
   if(h?.accepted&&s.truck!=='listo')return next('Envío para Central','Guarda la caja en Salidas hasta que vuelva el camión.')
 }
 if(phase==='prep'){
   if(me.punched)return waitForPartner('Entrada registrada','Falta que J'+(other.id+1)+' marque su entrada.');
   return choose('Marcar entrada',(touch?'Desliza para mirar.':'Mira hacia el lector de huella.')+' Pulsa E junto a la puerta de Personal.','ficha','Marcar entrada')
 }
 const duda=boxes.find(b=>b.rotulo&&b.inStore&&QX.sitioCaja(b));
 if(duda&&!D&&!h){
   if(other?.label16===duda.id)return handoff();
   if(me.label16)return grab('Corregir rótulo',duda,'Vuelve al bulto '+duda.id+' y pulsa E para pegar la etiqueta.');
   if(row(duda)?.mark!=='Revisar')return annotate('⚠ Por revisar','marca Revisar en '+duda.id+'.');
   if(!s.observed16)return grab('Cotejar el sello',duda,'Apunta a '+duda.id+' y pulsa E para comparar el rótulo con la orden.');
   return receiveBoard()||down('Imprimir rótulo','Pulsa E en D1 y elige el código que coincide con el sello de origen.')
 }
 if(me.receipt)return window('Entregar el recibo',me.receipt.win,'La caja se queda en la sucursal. Mira al cliente en la '+QX.numero(me.receipt.win)+' y pulsa E para pasarle el recibo de '+me.receipt.code+'.');
 if(s.drawers&&(!D||one&&me.bundle)&&!h&&!tag&&!me.life.held){
   const jobs=list.filter(o=>o.win&&o.pack&&!o.waiting&&other?.bundle?.code!==o.code);
   const job=jobs.find(o=>o.code===me.bundle?.code)||jobs.sort((a,b)=>Math.abs(anchors['work'+a.win].x-me.x)-Math.abs(anchors['work'+b.win].x-me.x))[0];
   if(job){
     const w=job.win,q=QX.embalaje.step(job.pack,w,me.bundle,s.drawers[w],s.clock);
     if(q)return {...choose('Embalaje · '+QX.numero(w),q.title+'. '+q.detail+'.',q.target,q.op==='pour'?'Plumavit':q.title),packing:job.code}
   }
 }
 if(closing&&s.cases?.G?.status==='pendiente'&&s.cargadaG&&s.tasks.length===Number(s.boardOwner!=null))
   return receiveBoard()||down('Cotejar referencia','Pulsa E en D1 y coteja '+s.cases.G.code+' con el comprobante antes de liberar el camión.');
 if(s.delivered&&s.boardOwner!=null&&!wrong&&rows.every(v=>v.mark===v.ack)&&
    (s.shift?.morning||closing&&s.tasks.length===1))return returnBoard();
 if(s.shift?.ready)return sign(true);
 if(s.shift&&closing&&!s.locked&&(!s.tasks.length||s.truck!=='listo')&&!h&&!tag){
   if(s.shift.people.some(p=>p.z>-.6-QX.local.frente))return pause('Último cliente','Espera a que salga la última persona antes de girar el cartel.');
   return sign(false)
 }
 if(closing&&s.truck==='salio'&&(one||!practice)&&!s.locked)return choose('Cerrar el local','El camión se fue. Vuelve a Personal y pulsa E sobre el interruptor que está encima del lector de huella.','cierre','Cerrar el local');
 if(QX.salidaDisponible(s)){
   if(s.closed[i])return waitForPartner('Salida firmada','Falta la firma de J'+(other.id+1)+'.');
   return choose('Firmar salida',(D?'Baja a Personal. ':'')+'Apunta al lector de huella y pulsa E para firmar tu salida.','ficha','Firmar salida')
 }
 if(closing&&s.truck==='saliendo')return pause('Salida','Cuando salga el camión, cierra el local y firma en el lector de Personal.');
 if(!s.order){
   if(D)return cross('Orden de carga');
   return down('Orden de carga',s.truck==='listo'?'¡La bocina! Pulsa E en D1 para tomar la tablilla con la guía de despacho.':'Busca D1 al extremo derecho del mesón. Espera la bocina del camión.')
 }
 if(tag){
   return choose('Pegar la guía','Con la guía en mano, mira la caja '+tag.id+' y pulsa E para pegarla.',tag.floor||tag.loc,'Caja '+tag.id)
 }
 if(h){
   if(h.pass||h.accepted){
     if(!D)return leg(h,true);
     const k='b'+h.center;
     if(any(k))return choose('Despejar '+h.channel,'Deja '+h.id+' en el piso y retira primero la llegada de '+h.channel+'.',k,h.channel);
     return choose(h.pass?'Devolver':'Cargar al camión','Apunta a '+h.channel+' y pulsa E. '+h.id+(h.pass?' regresa al camión con su pase.':' viaja a '+QX.centros[h.center]+'.'),k,h.channel+' · '+h.id)
   }
   if(h.kind==='R'&&!h.inStore&&!D)return choose('Volver al canal A','Sube a Despacho y envía la caja por A para que quede recibida en Atención.','u'+h.center,'A'+(h.center+1));
   if(D&&h.kind==='R'&&!h.inStore)return leg(h,false);
   const o=job(h.id);
   if(h.kind==='R'){
     const action=retiro(o,h);
     if(action)return action;
     const shelf=row(h)?.first||'L'+(1+(s.camp?rows.findIndex(v=>v.codigo===h.id)%QX.local.filas:h.center));
     const k=[shelf,...QX.planta.llegadas.map((_,j)=>'L'+(j+1))].flatMap(l=>[5,6,4,7,9,10,8,11,1,2,0,3].map(j=>l+'.'+j)).find(k=>!any(k));
     return choose('Guardar en Llegadas','Guarda '+h.id+' en '+codeOf(k)+' con E para tener las manos libres.',k,codeOf(k)+' · Hueco libre')
   }
   if(h.guide?.loc==='pegada'&&o)return window('Aceptar el envío',o.win,'Vuelve con '+h.id+' a la '+QX.numero(o.win)+' y pulsa E para confirmar la recepción. Todavía falta cargarla.');
   if(any(QX.balanza(h.window)))return choose('Despejar la balanza','Deja '+h.id+' en el mesón y termina el envío de la balanza.','base0','Mesón');
   if(h.window===6)return choose('Pesar el envío','Pesa '+h.id+' en la plataforma a la derecha del PC '+QX.numero(6)+'.','peso6','Balanza '+QX.numero(6));
   return choose('Pesar el envío','Lleva '+h.id+' a la balanza, a la derecha del PC '+QX.numero(4)+'. Apunta a la plataforma y pulsa E.','peso','Balanza '+QX.numero(4))
 }
 if(D){
   if(pickup&&!incoming&&!boca&&!pending){
     const action=retiro(pickup,boxes.find(b=>b.id===pickup.code));
     if(action)return action
   }
   if(s.shift?.morning&&s.busyA.every(Boolean)&&tray)return cross('Vaciar los canales A');
   if(incoming)return grab('Recibir de Atención',incoming,'Saca '+incoming.id+' de '+codeOf(incoming.loc)+' con E. Mira el canal B de su etiqueta.');
   if(boca)return grab('Tomar la llegada',boca,'Llegó '+boca.id+'. Apunta a la caja dentro de '+boca.channel+' y pulsa E para tomarla.');
   const loose=boxes.find(b=>(b.floor?.y>2||b.loc.startsWith('apoyo'))&&(b.accepted||b.pass||b.kind==='R'&&!b.inStore));
   if(loose)return grab('Recuperar caja',loose,'Recoge '+loose.id+' para terminar su traslado.');
   const j=s.trip.find(j=>j.to?.startsWith('b'));
   if(j)return choose('En tránsito','Espera a que '+j.code+' aparezca. Luego tómala con E.',j.to,codeOf(j.to)+' · '+j.code);
   if(pending)return choose(s.descarga?.codigo===pending.codigo?'Descargar la segunda tanda':'Descargar el camión','Con las manos vacías, pulsa E en '+pending.canal+' para pedir '+pending.codigo+' al camión. Espera a que llegue.','b'+(+pending.canal[1]-1),pending.canal+' · '+pending.codigo);
   if(cargo)return choose('Subiendo','Espera '+cargo.code+' en la salida de A.',cargo.to,codeOf(cargo.to)+' · '+cargo.code);
   if(s.trip.some(j=>!j.to))return pause('En tránsito','Espera que el camión confirme la carga.');
   if(!one&&!wrong&&rows.some(v=>v.first&&!v.entry))return desk('Preparar inventario','Anota la primera repisa que aparece junto a cada código. Puedes guardar el borrador hasta que llegue el acuse de D1.');
   if(!s.delivered||wrong||trans||s.busyA?.some(Boolean)||s.canAudit===false)return cross('Volver a Atención');
   if(s.differences.length||!s.sent)return desk('Auditar inventario',s.differences.length?'Revisa la fila marcada en el PC y corrige el registro.':'Ya hay acuse en D1. '+inventory);
   return cross(closing?'Cierre':'Volver a Atención')
 }
 if(s.shift){
   const ready=boxes.find(b=>b.kind==='Q'&&!b.accepted&&b.guide?.loc==='pegada');
   if(ready){
     if(other?.receipt?.code===ready.id)return handoff();
     const w=job(ready.id)?.win;
     if(w)return choose('Emitir el recibo','Deja la caja etiquetada en la balanza. En el PC '+QX.numero(w)+' pulsa «Emitir recibo» para '+ready.id+'.','pc'+w,'PC '+QX.numero(w)+' · Recibo')
   }
 }
 if(scale){
   const g=scale.guide;
   if(scale.accepted||g?.loc==='pegada')return grab('Retirar la caja',scale,'Guía lista. Toma '+scale.id+' con E para '+(scale.accepted?'enviarla arriba.':'aceptarla en ventanilla.'));
   if(g?.loc==='papel'+(1-i))return handoff();
   if(g?.loc==='pegando')return pause('Adhesión','Espera a que la guía quede pegada.');
   if(g?.loc.startsWith('apoyo'))return choose('Recuperar guía','Retira la guía de '+scale.id+' del apoyo con E.',g.loc,'Guía · '+scale.id);
   if(g)return choose('Retirar la guía',g.loc==='imprimiendo'?'Imprimiendo. Espera la guía en la bandeja.':'Toma la guía con E en la bandeja a la izquierda del PC '+QX.numero(g.printer)+'.','imp'+g.printer,'Impresora '+QX.numero(g.printer));
   if(scale.window&&scale.window!==4)return choose('Emitir la guía','Confirma peso y destino en el PC '+QX.numero(scale.window)+' del turno de '+scale.id+'.','pc'+scale.window,'PC '+QX.numero(scale.window));
   return choose('Emitir la guía',s.clock<scale.scale.at?'La balanza se está estabilizando. Busca el PC '+QX.numero(4)+'.':'Peso estable. Abre el PC '+QX.numero(4)+' con E. '+(practice?'':'Compara la declaración con la balanza y confirma o corrige. ')+'Elige '+QX.centros[scale.center]+' e imprime.','pc4','PC '+QX.numero(4)+' · Guías')
 }
 const unmarked=rows.find(v=>(v.first||v.direct)&&v.mark!=='Conforme');
 const pick=list.find(o=>o.red)||list.find(o=>o.win)||list[0];
 const first=boxes.find(b=>b.kind==='R'&&!b.pass&&b.inStore&&!row(b)?.first&&QX.sitioCaja(b));
 const loose=boxes.find(b=>QX.sitioCaja(b)&&(b.pass||b.accepted||b.kind==='Q')&&!/^[ub]\d/.test(b.loc)&&!(b.floor?.y>2));
 const atWindow=o=>{
   const b=boxes.find(b=>b.id===o.code);
   if(o.type==='envio'){
     const w=o.win||[...QX.local.envios].reverse().find(w=>!list.some(t=>t.win===w));
     if(!w)return null;
     if(!o.win)return summon(w,o);
     if(o.waiting&&o.pack)return window('Embalaje',w,'Pulsa E en la '+QX.numero(w)+' y acepta la solicitud de embalaje de '+o.no+'.');
     if(o.waiting)return window('Recibir la caja',w,'Apunta a quien espera en la '+QX.numero(w)+' y pulsa E. Recibe '+o.code+' con las manos vacías.');
     if(b&&QX.sitioCaja(b))return grab('Continuar envío',b,'Recoge '+o.code+' para terminar su recepción.');
   }else return retiro(o,b)
 };
 const order=pick&&atWindow(pick);
 if(order&&(pick.type==='retiro'||pick.red||pick.win||!unmarked))return order;
 if(!order&&!first&&!unmarked){
   const alt=list.filter(o=>o!==pick).map(atWindow).find(Boolean);if(alt)return alt
 }
 if(unmarked)return annotate('Anotar la llegada','marca Conforme en '+unmarked.codigo+'. '+(unmarked.direct?'Quedó como «Directo» en el PC porque la entregaste sin usar repisa.':'Primera repisa · '+unmarked.codigo+' en '+unmarked.first+'.'));
 if(first)return grab('Recibir de Despacho',first,'Retira '+first.id+' de '+codeOf(first.loc)+' con E. Puedes almacenarla en una repisa hasta que llegue su turno.');
 if(tray)return grab('Vaciar el conducto',tray,'Saca '+tray.id+' de '+codeOf(tray.loc)+' con E.');
 if(loose)return grab('Recuperar caja',loose,'Recoge '+loose.id+' para completar '+(loose.pass?'la devolución.':'el envío.'));
 if(trans)return choose('Bajando','Viene '+trans.code+' por '+codeOf(trans.to)+'. Tómala al llegar.',trans.to,codeOf(trans.to));
 const marked=rows.every(v=>['Conforme','Falta'].includes(v.mark));
 if(!s.downloaded||s.canAudit===false&&rows.some(v=>!v.first&&!v.direct&&!v.pass)){
   if(peerItem&&!pending&&!boca&&!incoming&&!trans)return handoff();
   return cross('Descarga pendiente')
 }
 if(rows.some(v=>v.missing&&v.mark!=='Falta'))return annotate('Revisar faltante','marca Falta en el código que no venía en el camión.');
 if(!marked)return annotate('Resolver la lista','revisa las llegadas antes de firmar.');
 if(!s.delivered||wrong||rows.some(v=>v.ack!==v.mark))return receiveBoard()||down('Presentar la lista',wrong?'Corrige el código en D1 y vuelve a entregar la lista.':'Pulsa E en D1 y elige «Entregar lista». El chofer recibe la tablilla con la guía y firma el acuse.');
 if(cargo||incoming||boca||boxes.some(b=>b.floor?.y>2))return cross('Subir a Despacho');
 if(s.trip.some(j=>!j.to))return pause('Cargar al camión','Espera la confirmación de carga.');
 if(!s.sent||s.differences.length)return cross('Auditoría');
 if(peerItem)return handoff();
 if(closing)return down('Liberar el camión',s.tasks[0]||'Documentos en orden. Pulsa E en D1 para liberar el camión.');
 return pause('Vigilar la fila',QX.distribucion)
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
   if(mode==='D1'&&s.cases?.G?.status==='pendiente'&&s.cargadaG)return at('Compara la referencia de '+s.cases.G.code+' con el comprobante. Rectifícala antes de liberar el camión.','rectify16:'+s.cases.G.code);
   if(s.shift&&mode==='D1'&&s.phase==='close'&&!s.tasks.length)return at('Libera el camión. '+(s.locked?'Después marca tu huella en Personal.':'Gira el cartel de entrada y marca tu huella en Personal.'),'release');
   if(mode==='D1'&&s.phase==='close'&&!s.tasks.length)return at('Ya cuadró todo. Libera el camión.'+(s.one||!s.practice?' Cuando salga, cierra el local y marca tu huella en Personal.':' Cuando salga, marquen su huella en Personal.'),'release');
   if(s.stats?.delivered&&pendingVisit(s,s.players[s.i]))return at('Baja la tablilla y completa las visitas a las tiendas. Hay una muestra gratis en cada una.','close');
   const wrong=diff.find(x=>x.includes('tablilla'))?.split(' ')[0];
   const next=rows.find(v=>(v.first||v.direct)&&v.mark!=='Conforme');
   if(next?.direct)return at('Entregaste '+next.codigo+' directo al cliente. Marca Conforme en la lista. En el PC figura como «Directo».','mark:'+next.codigo+':Conforme',next.codigo);
   if(next)return at(next.codigo+' llegó a '+next.first+'. Marca Conforme. Anota la misma repisa en Inventario de Despacho desde cualquier PC.','mark:'+next.codigo+':Conforme',next.codigo);
   if(wrong&&rows.some(v=>v.codigo===wrong&&v.ack===v.mark))return at('El acuse de '+wrong+' no coincide. Comprueba lo que llegó, corrige la marca y vuelve a presentar en D1.','',wrong);
   if(!s.downloaded||!s.canAudit&&rows.some(v=>!v.first&&!v.direct&&!v.pass&&v.mark!=='Conforme')){
     if(s.one&&s.practice&&s.list.some(o=>o.type==='retiro'))return at('Vuelve a la '+QX.numero(1)+' para revisar la boleta y entregar la caja. Después podrás marcar Conforme.','close');
     return at(rows.some(v=>v.first||v.direct)?'Ya anotaste la llegada. Baja la tablilla con T y vuelve por la siguiente caja.':'Con T subes y bajas la tablilla. Te queda libre la mano derecha. Sube a Despacho, pide cada caja por B y envíala abajo por A.','close')
   }
   if(rows.some(v=>!v.mark||v.mark==='Revisar'))return at('Marca cada llegada. Usa Falta solo para un código ausente del camión.');
   if(s.delivered&&rows.every(v=>v.ack===v.mark)){
     if(s.boardOwner===s.i&&mode==='D1')return at('El chofer ya firmó la guía. Elige «Devolver tablilla» para dejarla en D1.','boardPut');
     return at(s.sent&&!diff.length?'La lista y el inventario ya cuadran.':'El chofer ya firmó. En cualquier PC abre Inicio → Inventario de Despacho y envía la planilla.','close')
   }
   return mode==='D1'?at('Elige «Entregar lista» para devolver la tablilla con la guía. El acuse te permite enviar el inventario desde cualquier PC.','present'):at('Baja la tablilla con T. Vuelve a D1 y pulsa E para entregar la lista al chofer.','close')
 }
 if(mode==='win'&&s.delivered&&(!s.sent||diff.length)&&!s.list.length&&s.canAudit){
   return at('Abre Inicio y elige Inventario de Despacho para completar la planilla.','xp:menu')
 }
 if(mode==='pc'){
   const bad=diff.find(x=>x.includes('casillero'))?.split(' ')[0],entry=rows.find(v=>v.codigo===bad);
   const direct=rows.find(v=>v.direct&&v.entry!=='Directo');
   if(direct)return at('La caja '+direct.codigo+' se entregó sin repisa. Elige «Directo» en esa fila.','draft:'+direct.codigo+':Directo',direct.codigo);
   if(entry&&entry.entry===entry.sent)return at('El registro de '+bad+' no coincide. Revisa la primera repisa que figura junto al código.','',''+bad);
   if(diff.some(x=>x.includes('tablilla')))return at('La diferencia está en la lista de Atención. Deben corregirla y volver a entregarla en D1.');
   const pending=rows.find(v=>!v.entry);
   if(pending?.first)return at('Registraste '+pending.codigo+' en '+pending.first+'. Elige esa primera repisa.','draft:'+pending.codigo+':'+pending.first,pending.codigo);
   if(pending)return at(pending.codigo+' · '+(pending.missing?'Falta de origen confirmada. Selecciona Falta.':pending.emptyReturn?'Elige Devuelta sin guardar.':pending.incident?'Registra la incidencia.':s.one?'Si hay un turno de retiro, lee la boleta y entrega la caja. Puedes guardarla en Llegadas mientras esperas.':'Al guardar la caja aparecerá su primera repisa en la columna Recepción.'),'',pending.codigo);
   if(s.sent&&!bad&&rows.every(v=>v.entry===v.sent))return at('Inventario conciliado. Ya puedes levantarte. Central guarda el registro original.','close');
   if(s.canAudit===false)return at('Aún hay cajas en tránsito o pendientes de entrega o almacenamiento. Puedes guardar el borrador.',s.saved?'close':'save');
   if(!s.delivered)return at('Guarda el borrador y presenta la lista en D1.',s.saved?'close':'save');
   if(rows.some(v=>v.direct))return at('«Directo» indica que entregaste la caja sin usar repisa. Revisa la columna D y envía el inventario.','record');
   return at('Ya hay acuse. Enviar cruza tu inventario con la lista y las cajas. Revisa antes de enviar. Una diferencia resta puntos de prestigio.','record')
 }
 const b=QX.mejoras.reading(s,w),o=s.list.find(o=>o.win===w);
 if(o&&s.players[1-s.i]?.receipt?.code===o.code)return at('Tu compañero tiene el recibo. Puedes recibirlo con E al apuntarle de cerca.','close');
 if(s.shift&&o&&w>1&&s.boxes.some(v=>v.id===o.code&&v.guide?.loc==='pegada'))return at('Emite el recibo. Luego mira al cliente y entrégaselo en mano con E.','emit:'+o.code);
 if(QX.retiro(w)&&o&&!o.read)return at('Abre la boleta de '+o.no+', revisa el código y confirma «Boleta leída».','receipt:'+o.code);
 if(b&&!b.guide){
   if(s.clock<b.scale.at)return at('Espera a que el peso deje de oscilar.');
   if(dest<0)return at('Lee el destino de '+b.id+' junto al peso. Elige el mismo centro para emitir su guía.');
   if(dest!==b.center)return at('Este destino no coincide con la caja. Vuelve a leer el nombre junto al peso antes de imprimir.');
   return at('Peso y destino correctos. Imprime y recoge la guía en la bandeja del PC '+QX.numero(w)+'.','print')
 }
 if(b?.guide)return at('La guía ya existe. Levántate y revisa la bandeja de la '+QX.numero(b.guide.printer)+'.','close');
 if(!o&&!s.list.some(o=>!o.win&&(o.type==='retiro')===(QX.retiro(w))))return at('No hay turnos para esta ventanilla. Levántate y sigue la indicación de la flecha.','close');
 if(!o)return at('Pulsa «Llamar siguiente» para un turno de '+(QX.retiro(w)?'retiro. Lee la boleta para saber qué caja entregar.':'envío. Después recibe la caja y pésala en la '+(QX.numero(w===6?6:4)+'.')),'call');
 if(o.pack)return o.waiting?at('Lee la solicitud del cliente y confirma el embalaje.','shipment:'+o.code):at('Vuelve al tapete y continúa el embalaje.','close');
 if(o.waiting)return at('Recibe la caja '+o.code+' con las manos vacías y llévala a la balanza.','shipment:'+o.code);
 if(!s.boxes.some(b=>b.id===o.code&&b.loc==='mano'+s.i))return at('Levántate y recoge '+o.code+'. '+(QX.retiro(w)?'Puedes entregarla directamente desde el conducto A.':'Asegúrate de pesarla y pegar su guía.'),'close');
 return at('Verifica que llevas '+o.code+(QX.retiro(w)?' antes de entregar.':' con su guía pegada. Confirma antes de enviarla por A.'),'serve:'+o.code)
};
})();
