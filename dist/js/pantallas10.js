// Programas de misión de Q-Express. Usan la vista compartida y los comandos
// de la jornada. El monitor no modifica inventarios, pedidos ni guías por su cuenta.
(()=>{
 'use strict';
 const pad=QX.numero;
 const paths={
   scale:'M3 19v-4h18v4H3ZM7 15l1-8h8l1 8M10 4h4M12 4v3M8 19v1M16 19v1',
   disk:'M4 3h13l4 4v14H3V3h1ZM7 3v6h9V3M7 21v-8h10v8M13 6h.1',
   lock:'M6 10h12v11H6zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
   bell:'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 21h4M12 1v2',
   pen:'M4 17 17 4l3 3L7 20l-4 1zM14 7l3 3',
   page:'M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h6'
 };
 const symbol=k=>'<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg></i>';
 // Code 39 para identificadores de guía G-000-Q201. La zona muda queda en el SVG.
 const glyphs={'0':'nnnwwnwnn','1':'wnnwnnnnw','2':'nnwwnnnnw','3':'wnwwnnnnn','4':'nnnwwnnnw','5':'wnnwwnnnn','6':'nnwwwnnnn','7':'nnnwnnwnw','8':'wnnwnnwnn','9':'nnwwnnwnn',A:'wnnnnwnnw',C:'wnwnnwnnn',L:'nnwnnnnww',P:'nnwnwnnwn',S:'nnwnnnwwn',V:'nwwnnnnnw',R:'wnnnnnwwn',G:'nnnnnwwnw',Q:'nnnnnnwww','-':'nwnnnnwnw','*':'nwnnwnwnn'};
 function barcode(id){
   let x=10,rects='';
   for(const char of '*'+id+'*'){
     const bits=glyphs[char];if(!bits)return '';
     for(let j=0;j<9;j++){
       const w=bits[j]==='w'?3:1;
       if(!(j%2))rects+='<rect x="'+x+'" width="'+w+'" height="24"/>';
       x+=w
     }
     x++
   }
   return '<svg class="t10bars" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 '+(x+9)+' 24">'+rects+'</svg>'
 }
 const quote=(o,esc)=>o.person?'<blockquote class="client12"><b>'+esc(o.person.name)+'</b>«'+esc(o.person.text)+'»</blockquote>':'';
 QX.ingreso12=({s,code,btn,esc,arrived})=>{
   const o=s.list.find(o=>o.code===code&&o.waiting);
   if(!o)return '';
   const busy=s.players[s.i].bundle||s.players[s.i].receipt||s.boxes.some(b=>b.loc==='mano'+s.i||b.guide?.loc==='papel'+s.i)||s.players[s.i].life?.held;
   return '<article class="slip11" role="dialog" aria-labelledby="in12">'+
     '<header><span class="inlineLogo"></span>Q-Express <small>VENTANILLA '+pad(o.win)+'</small></header>'+
     '<div class="paper11"><h2 id="in12">'+(o.pack?'Envío con embalaje':'Solicitud de envío')+'</h2>'+
     '<div class="ticket11"><div><small>Turno</small><b>'+esc(o.no)+'</b></div><div><small>Encomienda</small><b>'+esc(o.code)+'</b></div></div>'+
     '<div class="meta11"><b>'+esc(QX.centros[o.center])+'</b><span>Declara '+QX.kg(o.declared)+'</span></div></div>'+
     (s.cases?.G?.code===code?'<div class="goods14"><b>Referencia · '+esc(s.cases.G.original)+'</b></div>':'')+
     (o.pack?'<div class="goods14"><span>'+o.pack.items.length+' '+(o.pack.items.length>1?'objetos':'objeto')+'</span><b>'+esc(QX.embalaje.contents(o.pack))+'</b></div>':'')+
     (arrived?quote(o,esc):'<p role="status">El cliente se acerca al mesón…</p>')+
     '<p>'+(busy?'Deja lo que llevas en la mano para continuar.':o.pack?'Tras aceptar, mira bajo el PC '+pad(o.win)+' y abre el cajón con E. Coloca una caja de cartón en el tapete de la izquierda.':s.practice?'Pesa en la '+QX.numero(4)+' y pega la guía. Después emite el recibo en el PC de este mesón.':'Pesa en la '+QX.numero(o.win===6?6:4)+', valida la declaración y pega la guía. Vuelve a este PC para emitir el recibo.')+'</p>'+
     '<footer>'+btn('close','Volver','quiet')+btn('receive:'+esc(o.code),o.pack?'Sí, lo embalamos':'Recibir caja','gold',!!busy||!arrived)+'</footer></article>'
 };
 // Un trámite cuenta al entregar el retiro o al llegar el envío al camión.
 QX.cierre12=({s,btn,esc,config,local,split})=>{
   const h=s.history.at(-1),v=h.stats,a=h.audit||s.audit,won=s.phase==='end';
   const last=s.reviews.filter(r=>r.day===s.day+1&&r.code).at(-1);
   const score=s.rating==null?'—':s.rating.toFixed(1).replace('.',',');
   const line=(left,right)=>'<div class="pair12"><span>'+left+'</span><b>'+right+'</b></div>';
   const receipt='<section class="tally12">'+
     line('Retiros entregados',v.delivered)+line('Envíos recibidos en mesón',v.accepted)+line('Envíos cargados al camión',v.loaded)+
     (a.packed?.length?line('De los cargados, embalados aquí',a.packed.filter(q=>q.status==='Cargada').length):'')+
     line('Devoluciones',v.returned)+line('Reclamos',h.claims)+
     '<div class="total12">'+line('Pedidos completados',v.delivered+v.loaded)+'</div></section>';
   const card='<section class="rating12"><div><strong>'+score+' <span>★</span></strong><b>Nota de la sucursal</b>'+btn('reviews','Ver reseñas','quiet')+'</div>'+
     (last?'<blockquote>«'+esc(last.text)+'»<cite>'+esc(last.name)+' · '+esc(last.code)+' · '+last.stars+' de 5 ★</cite></blockquote>':'')+'</section>';
   const wage=h.wages[s.i];
   const details='<details><summary>Ver movimientos y jornadas anteriores</summary>'+
     line('Prestigio por trámites','+'+h.income+' pts')+h.costs.map(c=>line(esc(c.code)+' · '+esc(c.cause),'−'+c.cost+' pts')).join('')+
     (s.test?line('Prueba sin progreso','0 pts'):line('Prestigio del día','+'+h.net+' pts'))+line(s.one?'Tu sueldo y bonos':'Tu mitad del sueldo y bonos',QX.clp(wage.earned))+line('Gastaste',QX.clp(wage.spent))+line('Tu saldo',QX.clp(wage.balance))+
     line('Llegadas del camión',v.received)+line('Errores de registro',h.errors)+line('Rescates en rojo',esc(h.rescued.join(', ')||'Ninguno'))+
     (a.packed||[]).map(q=>line(esc(q.code)+' · '+esc(q.items),QX.kg(q.g)+' · '+q.channel)).join('')+
     a.adjusted.map(q=>line(esc(q.code)+' · Peso corregido',QX.kg(q.declared)+' → '+QX.kg(q.g))).join('')+
     s.history.slice(-8).reverse().map(day=>line(esc(day.day)+' · '+(day.average??0)+' s de espera media',day.points+' / '+day.max+' pts')).join('')+'</details>';
   const fin=s.completed17,week=!!s.camp&&s.camp.dia===7,prox=QX.planes[s.migrarA??(s.day+1)];
   const next=s.camp?s.camp.dia+1:s.day+2,other=s.votes[1-s.i],upgrade=id=>config.mejoras.find(u=>u.id===id)?.nombre;
   const opts=config.mejoras.filter(u=>!u.automaticaTras).map(u=>btn('buy:'+u.id,esc(u.nombre)+' · '+u.precio+' pts'+(s.votes[s.i]===u.id?' ✓':''),'',s.money<u.precio)).join('');
   const shop=won||fin||s.test?'':('<div class="upgrades12">'+
     '<strong>Prestigio de la sucursal · '+s.prestige+' pts</strong><small>La empresa aprueba mejoras según los puntos de prestigio que acumula la sucursal. '+(s.day===0?'Instalamos los números de repisa gratis. ':'')+
     (s.one?'Elige una mejora para mañana o guarda los puntos.':'Elijan la misma opción. '+(other?'J'+(2-s.i)+' eligió '+esc(upgrade(other)||'guardar los puntos')+'.':'Falta el voto de J'+(2-s.i)+'.'))+'</small>'+
     '<div>'+opts+'</div></div>');
   return '<article class="closing12" aria-labelledby="closingTitle12" role="dialog"><header><span class="inlineLogo"></span>'+
     '<div><b>Q-Express</b><small>'+esc(s.name.toUpperCase())+'</small></div><div><b>Día '+(s.camp?s.camp.dia+' de 7':s.day+1)+'</b><small>LOTE '+esc(h.lot)+'</small></div></header>'+
     '<div class="content03"><section class="heading12"><h2 id="closingTitle12">'+(s.test?'Prueba · Sin progreso':fin?'El último despacho':week?'Cierre semanal':won?'¡Cinco estrellas!':'Boleta de cierre')+'</h2>'+
     '<span>'+esc(h.day)+' · '+esc(h.medal)+(h.mejor?' · Mejor medalla '+esc(h.mejor):'')+' · Rendimiento '+h.points+' / '+h.max+' pts</span></section>'+
     (week&&!s.test?QX.ruta16.semana(s,btn):'')+
     (s.cases?.G?.status==='reclamo'&&!week?'<div class="warning16">Reclamo · '+QX.ruta16.gInfo(s.cases.G)+'<br>Responde mañana en D1.</div>':'')+
     (s.shift&&!s.test&&prox?'<div class="forecast13">'+(s.rating===5?'★ ¡Cinco estrellas! · ':'')+'Mañana · '+QX.fecha(prox.i)+'<br>'+prox.C+' cajas y '+prox.E+' envíos · '+prox.titulo+'</div>':'')+
     receipt+'<div class="total12">'+line('Prestigio de hoy','+'+(s.test?0:h.net)+' pts')+line(s.one?'Sueldo y bonos':'Sueldo y bonos · 50 %',QX.clp(wage.earned))+'</div><div class="audit12"><b>✓ Auditoría '+a.ok+'/'+a.total+'</b><span>Pesos corregidos '+a.adjusted.length+' · Bloqueos de cámara '+a.stops+'</span></div>'+
     card+details+(s.camp&&!s.test&&s.one&&(h.mejor||h.medal)!=='Oro'?btn('medal16','Repetir para mejorar la medalla · Sin cobros ni premios','quiet'):'')+shop+(won?'<p>¡Misión cumplida! Las últimas ocho reseñas son de cinco estrellas.</p>':'')+'</div>'+
     '<footer>'+(s.test?btn('exit','Volver al menú')+btn('repeat16','Repetir el mismo plan','gold'):fin?btn('mapExit',split?'Volver al menú':'Volver al mapa')+btn('final17','Volver a ver el final','gold'):won?btn('exit','Volver al menú','gold'):(week&&s.one?btn('mapSave','Guardar y salir al mapa'):'')+btn('buy:ahorro',(week?'Ir a '+QX.sedes[s.camp.sede+1].nombre:s.migrarA!=null?'Pasar a '+QX.fecha(s.migrarA):'Guardar puntos y pasar al día '+next)+(s.votes[s.i]==='ahorro'?' ✓':' →'),'gold'))+'</footer></article>'
 };
 // Boleta de la persona que se presentó en retiros. Solo el servidor valida la lectura.
 QX.boleta11=({s,code,btn,esc})=>{
   const o=s.list.find(v=>QX.retiro(v.win)&&v.type==='retiro'&&v.code===code);
   if(!o)return '<article class="slip11"><h2>Turno finalizado</h2>'+btn('close','Volver','gold')+'</article>';
   const row=s.rows.find(v=>v.codigo===code),b=s.boxes.find(v=>v.id===code);
   const weight=row?.gramos??b?.g;
   const place=row?.first?'Primera repisa · '+QX.sector(s.scene,row.first):b?.loc==='mano'+s.i?'En tus manos':/^a[0-3]$/.test(b?.loc)?'Llegadas · A'+(+b.loc[1]+1):'Ventanilla '+pad(o.win);
   const help=s.practice&&!s.shift?'Busca la caja con este código y entrégala en la '+QX.numero(1)+'. Si ya llegó, puedes llevarla directo desde A. Las repisas sirven para esperar.':'Comprueba que el código coincida con la caja antes de entregarla.';
   return '<article class="slip11" role="dialog" aria-labelledby="slipTitle11">'+
     '<header><span class="inlineLogo"></span>Q-Express <small>VENTANILLA '+pad(o.win)+'</small></header>'+
     '<div class="paper11"><h2 id="slipTitle11">Boleta de retiro</h2>'+
     '<div class="ticket11"><div><small>Turno</small><b>'+esc(o.no)+'</b></div><div><small>Código de caja</small><b>'+esc(code)+'</b></div></div>'+
     barcode(code)+'<div class="meta11"><b>'+esc(place)+'</b><span>'+(weight?QX.kg(weight):'')+'</span></div></div>'+
     (s.shift&&!o.arrived?'<p role="status">El cliente se acerca a la ventanilla…</p>':quote(o,esc))+'<p>'+help+'</p><footer>'+(!o.read?btn('close','Leer después','quiet')+btn('read:'+esc(code),'Boleta leída','gold',s.shift&&!o.arrived):btn('close','Volver al puesto','gold'))+'</footer></article>'
 };
 function counter({s,win,dest,weight,btn,esc,icon,sim}){
   const at=loc=>s.boxes.find(b=>b.loc===loc),hand=at('mano'+s.i);
   const paper=s.boxes.find(b=>b.guide?.loc==='papel'+s.i);
   const plat=at(QX.balanza(win)),q=!plat?.window||plat.window===win?plat:null,guide=q?.guide,stable=q?.scale&&s.clock>=q.scale.at;
   const busy=s.boxes.find(b=>b.guide?.printer===win&&['imprimiendo','imp'+win,'papel0','papel1'].includes(b.guide.loc));
   const active=s.list.filter(o=>o.win===win);
   const pending=s.list.filter(o=>!o.win&&(o.type==='retiro')===(QX.retiro(win)));
   const task=QX.retiro(win)?'Retiro':'Envío';
   const turns=active.length?active.map(o=>{
     const b=s.boxes.find(v=>v.id===o.code),hit=b?.guide?.loc==='pegada';
     if(QX.retiro(win)){
       const action=!o.read||hand?.id!==o.code?'receipt':'serve';
       const label=!o.read?'Leer boleta':action==='serve'?'Entregar':'Ver boleta';
       return '<div class="t10pair"><div><small>Retiro'+(o.read?' · '+esc(o.code):'')+'</small><strong>'+esc(o.no)+'</strong></div>'+
         btn(action+':'+esc(o.code),(action==='receipt'?symbol('page'):icon('box'))+label,'t10main')+'</div>'
     }
     if(s.shift&&hit&&!b.accepted){
       const holder=s.players.find(p=>p.receipt?.code===o.code);
       if(holder)return '<div class="t10pair"><div><small>Recibo · '+esc(o.code)+'</small><strong>En manos de J'+(holder.id+1)+'</strong></div>'+btn('close','Volver al mesón','t10main')+'</div>';
       return '<div class="t10pair"><div><small>Guía pegada · '+esc(o.code)+'</small><strong>'+esc(o.no)+'</strong></div>'+
         btn('emit:'+esc(o.code),symbol('page')+'Emitir recibo','t10main',!!(hand||paper||s.players[s.i].receipt||s.players[s.i].life?.held))+'</div>'
     }
     if(o.pack&&!o.waiting)return '<div class="t10pair"><div><small>Embalaje · '+esc(o.code)+'</small><strong>'+esc(o.no)+'</strong></div>'+btn('close',icon('box')+'Volver al mesón','t10main')+'</div>';
     const ready=o.waiting?!s.players[s.i].bundle&&!hand&&!paper&&!s.players[s.i].life?.held:hit&&(b===hand||sim&&QX.aMano(sim,sim.player,QX.sitioCaja(b)));
     const verb=o.waiting?(o.pack?'Ver embalaje':'Recibir caja'):hit?'Recibir envío':'Falta pegar guía';
     return '<div class="t10pair"><div><small>'+task+' · '+esc(o.code)+'</small><strong>'+esc(o.no)+'</strong></div>'+
       btn((o.waiting?'shipment':'serve')+':'+esc(o.code),icon('box')+verb,'t10main',!ready)+'</div>'
   }).join(''):'<div class="t10pair"><div><small>'+task+' · En fila</small><strong>'+pending.length+'</strong></div>'+
      btn('call',symbol('bell')+'Llamar siguiente','t10main',!pending.length)+'</div>';
   const requested=q?QX.centros[q.center]:'',chosen=guide?guide.center:q&&Number.isInteger(dest)&&QX.centros[dest]?dest:-1;
   const wrong=q&&chosen>=0&&chosen!==q.center;
   const id=q?(guide?.id||'G-'+q.uid):'';
   const issue=guide?'Guía emitida':busy?'Impresora ocupada':'Imprimir guía';
   const line=busy?busy.guide.loc==='imprimiendo'?'Imprimiendo '+busy.id:busy.guide.loc==='papel'+s.i?'Pega la guía de '+busy.id:busy.guide.loc.startsWith('papel')?'Guía en manos de J'+(2-s.i):'Retira la guía de '+busy.id:guide?'Emitida en el PC '+pad(guide.printer):'Disponible';
   const route='<div class="t10targets" role="group" aria-label="Centro de destino">'+
     QX.centros.map((n,j)=>btn('dest:'+j,'<b>B'+(j+1)+'</b>'+esc(n),chosen===j?wrong?'t10wrong':'t10pick':'',!q||!!guide)).join('')+'</div>';
   const G=s.cases?.G,qRef=G&&q&&q.id===G.code?'<div class="ref16"><b>'+(G.status==='resuelta'?'✓ Conforme':'⚠ Por revisar')+'</b><br>Comprobante · '+esc(G.original)+'<br>Guía · '+esc(G.status==='resuelta'?G.original:G.previa)+(!guide&&G.status==='pendiente'?btn('fix16:'+q.id,'Corregir referencia','t10main'):'')+'</div>':'';
   const label='<div class="t10paper"><div class="t10courier"><div><span class="t10brand"></span>Q-express</div><b>ENVÍO</b></div>'+
      '<div class="t10parcel"><strong>'+esc(q?.id||'—')+'</strong><b>'+(stable?QX.kg(q.scale.g):'— kg')+'</b></div>'+
      '<div class="t10city"><b>'+(chosen>=0?'B'+(chosen+1):'—')+'</b><span>'+esc(chosen>=0?QX.centros[chosen]:'Sin destino')+'</span></div>'+
      (qRef|| (id?barcode(id)+'<div class="t10serial">'+esc(id)+'</div>':'<div class="t10waiting">Sin caja en la balanza</div>'))+'</div>';
   const verify=q&&!s.practice&&q.declared!=null&&!guide;
   const weighing=verify?'<div class="match12" role="group" aria-label="Validar peso"><span>Declarado <b>'+QX.kg(q.declared)+'</b></span>'+
     btn('weight:same','Coincide',weight==='same'?'t10pick':'',!stable)+
     btn('weight:adjust','Corregir',weight==='adjust'?'t10pick':'',!stable)+'</div>':'';
   const html='<div class="t10columns"><div class="t10work">'+turns+
     '<div class="t10weigh"><div class="t10pair"><div><small>'+symbol('scale')+'Balanza '+QX.numero(win===6?6:4)+'</small><strong>'+(stable?QX.kg(q.scale.g):'— kg')+'</strong></div>'+
     '<div><small>'+(q?esc(q.id)+' · '+(stable?'Estable':'Midiendo…'):'Plataforma libre')+'</small><strong>'+esc(requested||'—')+'</strong></div></div>'+
     weighing+'<div class="t10destination">Centro de destino'+(wrong?'<em>Revisa el destino</em>':'')+'</div>'+route+'</div></div>'+
     '<div class="t10preview"><div class="t10caption">'+icon('tag')+'Vista previa de etiqueta</div>'+label+'</div></div>';
   const footer='<span>'+icon('printer')+'<span>Impresora '+pad(win)+' · '+esc(line)+'</span></span>'+
       btn('print',icon('printer')+issue,'t10main',!stable||!!guide||!!busy||chosen<0||wrong||verify&&!weight);
   return {html,footer}
 }
 function inventory({s,btn,esc,icon,closeReport}){
   const n=s.rows.length,filled=s.rows.filter(r=>r.entry).length;
   const enabled=s.order&&s.delivered&&s.canAudit!==false&&n&&filled===n;
   const same=s.sent&&s.rows.every(r=>r.entry===r.sent);
   const bad=s.differences.length;
   const pick=s.rows.findIndex(r=>s.differences.some(x=>x.startsWith(r.codigo))||!r.entry);
   const idx=pick<0?0:pick;
   const caption=!s.order?'Esperando orden':bad?'Revisar diferencias':same?'Conciliado':s.saved?'Borrador guardado':filled?'Cambios sin guardar':'Sin registrar';
   const formula='<div class="t10fx"><output data-cell-name>D'+(idx+2)+'</output><i>fx</i><output data-cell-value>'+esc(s.rows[idx]?.entry||'')+'</output><span>'+symbol('lock')+'Solo se edita la columna D</span></div>';
   const row=(r,j)=>{
     const k=esc(r.codigo),opts=[...QX.planta.llegadas.map((_,j)=>'L'+(j+1)),'Falta'];
     if(r.direct)opts.push('Directo');
     if(r.emptyReturn)opts.push('Devuelta sin guardar');
     if(r.incident)opts.push('Incidencia');
     const label=r.direct?'Entrega directa':r.first?'Primera repisa '+QX.sector(s.scene,r.first):r.missing?'Faltante de origen':r.received?(r.codigo===s.cases?.R?.code?(s.cases.R.status==='resuelta'?'✓ Rótulo conforme':'⚠ Por revisar'):'Recibida en B'):'Pendiente';
     const conflict=s.differences.some(x=>x.startsWith(r.codigo));
     const result=conflict?'Revisar':!r.sent?'—':r.sent!==r.entry?'Cambio pendiente':r.sent;
     return '<tr data-row="'+k+'" class="'+(j===idx?'t10active ':'')+(conflict?'t10error':'')+'">'+
       '<th scope="row">'+(j+2)+'</th><td><b>'+k+'</b></td><td>'+esc(r.canal)+'</td><td>'+QX.kg(r.gramos)+'</td>'+
       '<td class="t10edit"><select aria-label="Registro de '+k+'" title="Elige el número de repisa. Usa Tab para pasar de fila." data-cell="D'+(j+2)+'">'+
       '<option value="" disabled '+(!r.entry?'selected':'')+'>Elegir…</option>'+
       opts.map(v=>'<option value="'+v+'" '+(r.entry===v?'selected':'')+'>'+QX.sector(s.scene,v)+'</option>').join('')+'</select>'+
       opts.map(v=>'<button data-c="draft:'+k+':'+v+'" hidden type="button">'+v+'</button>').join('')+'</td>'+
       '<td>'+esc(label)+(r.pass?'<small>'+esc(r.pass)+'</small>':'')+(r.where?'<small>'+esc(r.where)+'</small>':'')+
       (r.loss?btn('loss:'+k,'Informar extravío','t10lost'):'')+'</td><td>'+esc(result)+'</td></tr>'
   };
   const table='<div class="t10table"><table aria-label="Plantilla de llegadas">'+
      '<colgroup><col style="width:5%"><col style="width:12%"><col style="width:10%"><col style="width:14%"><col style="width:20%"><col style="width:23%"><col style="width:16%"></colgroup>'+
      '<thead><tr aria-hidden="true"><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>'+
      '<tr><th>1</th><th>Código</th><th>Canal</th><th>Peso</th><th>'+symbol('pen')+'Registro</th><th>Recepción</th><th>Central</th></tr></thead>'+
      '<tbody>'+(s.order?s.rows.map(row).join(''):'<tr><td colspan="7">Primero recibe la orden del camión en D1.</td></tr>')+'</tbody></table></div>';
   const html='<div class="t10tools"><span>'+symbol('page')+'Lote '+esc(s.lot)+'</span>'+
      '<span class="t10file">Revisadas '+filled+' de '+n+'</span>'+btn('pend16','Pendientes','jump16',pick<0)+'<span class="t10state">'+esc(caption)+'</span>'+
      btn('save',symbol('disk')+'Guardar','',!s.order||s.saved)+'</div>'+formula+table+
      (bad?'<div class="t10warn">'+s.differences.map(esc).join(' · ')+'</div>':'')+
      (s.phase==='close'&&closeReport?'<div class="t10report">'+closeReport()+'</div>':'');
   const footer='<span><b>'+filled+' / '+n+' filas</b><span>'+ (s.delivered?'Lista firmada en D1':'Falta acuse de D1')+'</span></span>'+
      btn('record',icon('go')+(s.sent?'Reenviar inventario':'Enviar inventario'),'t10main',!enabled);
   return {html,footer}
 }
 QX.terminal10=function(o){
   const {mode,win,btn,icon,coachHTML}=o,pc=mode==='pc';
   const title=pc?'Inventario de Despacho':'Atención y guías';
   const {html,footer}=pc?inventory(o):counter(o);
   return '<section class="term10 '+(pc?'t10sheet':'t10win')+'" role="dialog" aria-label="'+title+'"><div class="t10app">'+
     '<header class="t10title"><span>'+icon(pc?'sheet':'tag')+title+'</span>'+
     '<span class="t10station">'+(pc?'Q-Express · Planta superior':'Ventanilla '+pad(win))+'</span>'+
     btn('close','Salir '+icon('close'),'t10exit')+'</header>'+
     '<div class="content03">'+html+'</div>'+(coachHTML||'')+'<footer class="t10foot">'+footer+'</footer></div></section>'
 };
 // Las celdas usan un select nativo también en pantalla táctil. Cada cambio
 // sigue exactamente la ruta de los botones de misión y se valida en la sala.
 QX.enlazarTerminal10=function(desk){
   if(!desk?.addEventListener||desk._term10)return;
   desk._term10=true;
   let lastCell='';
   const cell=e=>e.target.closest?.('.term10 select[data-cell]');
   function highlight(sel){
     const app=sel.closest('.term10');
     app.querySelector('[data-cell-name]').textContent=sel.dataset.cell;
     app.querySelector('[data-cell-value]').textContent=sel.value;
     app.querySelectorAll('tr[data-row]').forEach(r=>r.classList.toggle('t10active',r.contains(sel)))
   }
   desk.addEventListener('focusin',e=>{const sel=cell(e);if(sel)highlight(sel)});
   desk.addEventListener('change',e=>{
     const sel=cell(e);if(!sel||!sel.value||sel.selectedOptions[0]?.defaultSelected)return;
     highlight(sel);lastCell=sel.dataset.cell;
     const action=Array.from(sel.parentNode.querySelectorAll('button[data-c]')).find(b=>b.textContent===sel.value);
     action?.click();
     // Si el turno sigue esperando la respuesta de la sala, se conserva el
     // último valor confirmado. El nuevo llegará en la próxima vista.
     if(sel.isConnected){
       sel.selectedIndex=Array.from(sel.options).findIndex(o=>o.defaultSelected);
       highlight(sel)
     }
   });
   desk.addEventListener('keydown',e=>{
     const sel=cell(e);if(!sel||e.altKey||e.ctrlKey||e.metaKey)return;
     if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
       const cells=[...desk.querySelectorAll('.term10 select[data-cell]')];
       const k=cells.indexOf(sel)+(e.key==='ArrowLeft'?-1:1);
       if(cells[k]){e.preventDefault();cells[k].focus()}
     }else if(/^[1-6]$/.test(e.key)&&+e.key<sel.options.length){
       e.preventDefault();sel.selectedIndex=+e.key;sel.dispatchEvent(new Event('change',{bubbles:true}))
     }
   });
   if(typeof MutationObserver==='function')new MutationObserver(()=>{
     if(!lastCell)return;
     const sel=desk.querySelector('.term10 select[data-cell="'+lastCell+'"]');lastCell='';
     if(sel&&!globalThis.QXLocal19?.i&&document.activeElement===document.body)sel.focus({preventScroll:true})
   }).observe(desk,{childList:true})
 }
})();

/* Ficha de sucursal en el teléfono. El promedio y el historial vienen de la partida. */
QX.resenas10=function({s,btn,esc,final}){
 const all=s.reviews||[],recent=all.slice(-8),won=s.phase==='end'||!!s.shift&&s.rating===5;
 const score=s.rating==null?'—':s.rating.toFixed(1).replace('.',',');
 const star='<path d="M12 1.8 15 8l6.9 1-5 4.9 1.2 6.9-6.1-3.3-6.1 3.3 1.2-6.9L2.1 9 9 8Z"/>';
 const row='<svg viewBox="0 0 120 24" aria-hidden="true">'+[0,1,2,3,4].map(i=>'<g transform="translate('+i*24+')">'+star+'</g>').join('')+'</svg>';
 const stars=n=>`<span class="r10stars" role="img" aria-label="${n==null?'Sin calificación':String(n).replace('.',',')+' de 5 estrellas'}">${row}<i style="clip-path:inset(0 ${100-20*(n||0)}% 0 0)">${row}</i></span>`;
 const map=`<div class="r10map" aria-hidden="true">
   <svg class="r10city" viewBox="0 0 480 170" preserveAspectRatio="xMidYMid slice">
    <defs>
     <pattern id="r10blocks" width="79" height="62" x="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
      <rect width="79" height="62" fill="#fbf9f2"/>
      <rect width="73" height="24" x="3" y="3" rx="3" fill="#e3e6e6"/><rect width="42" height="29" x="3" y="30" rx="2" fill="#e5e8e8"/>
      <rect width="27" height="29" x="49" y="30" rx="2" fill="#e9e6df"/>
      <path d="M8 8h34v11H8zM45 8h26v6H45zM10 35h18v16H10zM52 34h16v20H52z" fill="#d7dcde"/>
     </pattern>
    </defs>
    <rect width="480" height="170" fill="url(#r10blocks)"/>
    <g fill="#b3deb8">
      <path d="M74 28 149 9l14 55-75 19zM-4 127l54-13 18 59H-4ZM337 110l39-11 13 50-40 11z"/>
      <path d="M365-5h115v51L450 30l-43 12z"/>
    </g>
    <path d="M353-10q48 42 53 67t38 54q25 19 24 72" fill="none" stroke="#a6d5ee" stroke-width="24"/>
    <g fill="none" stroke-linecap="round">
     <path d="M-8 71 204 19 266 5 377 5M161 175 122 -5M280 -5l48 180M398 175l-25-99 92-58" stroke="#fff" stroke-width="8"/>
     <path d="M-12 171 490 48M174 188 263 83 327 -15" stroke="white" stroke-width="17"/>
     <path d="M-12 171 490 48M174 188 263 83 327 -15" stroke="#f7d889" stroke-width="10"/>
     <path d="M115 77l8-25 36-9M362 151l-7-28 22-5" stroke="#f2f6da" stroke-width="3"/>
    </g>
    <g fill="white" stroke-width="3">
     <circle cx="92" cy="51" r="5" stroke="#43a078"/><circle cx="326" cy="56" r="5" stroke="#8f71bc"/>
     <circle cx="385" cy="120" r="5" stroke="#458cc5"/>
    </g>
    <ellipse cx="240" cy="100" rx="18" ry="5" fill="#173749" opacity=".2"/>
   </svg>
   <span class="r10pin"><i></i></span>
   <div class="r10status"><b>Día ${s.day+1}</b><i></i>
    <svg viewBox="0 0 65 16" fill="currentColor"><path d="M1 14V11h3v3zm5 0V8h3v6zm5 0V5h3v9zm5 0V2h3v12zM24 5q8-8 16 0l-2 2q-6-6-12 0zm3 3q5-5 10 0l-2 2q-3-3-6 0zm3 3q2-2 4 0l-2 3z"/><rect x="45" y="3" width="17" height="10" rx="2" stroke="currentColor" stroke-width="1.6" fill="none"/><rect x="47" y="5" width="12" height="6" rx="1"/><path d="M63 6h2v4h-2z"/></svg>
   </div>
  </div>`;
 const hist=[5,4,3,2,1].map(k=>{
   const count=recent.filter(r=>+r.stars===k).length;
   return `<div aria-label="${k} estrellas, ${count} opiniones"><span>${k}</span><i><b style="width:${100*count/(recent.length||1)}%"></b></i></div>`
 }).join('');
 const comments=all.slice().reverse().map(r=>{
   const name=String(r.name||'Cliente'),initials=name.trim().split(/\s+/).slice(0,2).map(t=>t[0]).join('').toUpperCase();
   const tone=[...name].reduce((n,v)=>n+v.codePointAt(0),0)%7;
   return `<article>
    <div class="r10who"><span class="r10avatar tone${tone}" aria-hidden="true">${esc(initials)}</span>
      <div><b>${esc(name)}</b><small>${r.day?'Día '+esc(r.day):'Antes del primer turno'}${r.code?' · '+esc(r.code):r.day?' · Desde la calle':''}</small></div>
      ${stars(r.stars)}
    </div><p>${esc(r.text)}</p>
   </article>`
 }).join('');
 const note=!recent.length?'Aún no hay opiniones':recent.length===1?'1 reseña':recent.length<8?'Promedio de '+recent.length+' reseñas':'Últimas 8 reseñas';
 return `<section class="phone10${won?' r10won':''}" aria-label="Reseñas de la sucursal">
   ${map}
   <div class="r10summary">
     <div class="r10business"><i></i><div><h2>Q-Express</h2><span>Servicio de encomiendas</span></div></div>
     <div class="r10rating"><div class="r10score"><strong>${score}</strong>${stars(s.rating)}<small>${note}</small></div>
       <div class="r10hist" aria-label="Distribución de las calificaciones recientes">${hist}</div>
     </div>
     ${won?'<div class="r10goal">¡Tu sucursal llegó a 5 estrellas!</div>':''}
   </div>
   <div class="r10feed">
    <header><h3>Reseñas <span>(${all.length})</span></h3><span>Más recientes</span></header>
    <div class="r10list" tabindex="0" aria-label="Opiniones de clientes">${comments||'<p class="r10empty">Aquí aparecerán los comentarios de tus clientes.</p>'}</div>
   </div>
   <footer>${final?btn('summary','Volver a la boleta'):btn('close','Volver al turno')}<i></i></footer>
 </section>`
};
