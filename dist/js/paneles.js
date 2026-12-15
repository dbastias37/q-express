/* Controles diegéticos y banco de prueba, sin dependencias de interfaz. */
QX.paneles=function(O,sim,avisar,clear,draw){
 const $=s=>document.getElementById(s),win=$('window'),modal=$('modal'),L=O.lista,V=O.inv;
 const paths={
  board:'M8 5H5v16h14V5h-3 M8 3h8v4H8z M8 12h8 M8 16h5',
  eye:'M2 12Q12 -3 22 12Q12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  blind:'M3 3l18 18 M6 6Q4 7 2 12q5 7 12 6 M10 5q7-1 12 7l-3 4 M10 10a3 3 0 0 0 4 4',
  close:'M6 6l12 12 M18 6L6 18',
  box:'M3 7l9-5 9 5v10l-9 5-9-5Z M3 7l9 5 9-5 M12 12v10 M8 5l9 5v4',
  tag:'M3 3h10l9 9-10 10-9-9Z M9 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
  sheet:'M3 4h18v16H3Z M3 10h18 M3 15h18 M9 10v10 M15 10v10',
  plus:'M12 4v16 M4 12h16',check:'M4 12l5 5L20 6',
  printer:'M6 8V3h12v5 M6 17H3V8h18v9h-3 M6 13h12v8H6Z M17 11h1 M9 17h6',
  save:'M4 3h13l4 4v14H4Z M8 3v6h8V3 M8 21v-8h9v8 M13 5v2',
  lock:'M5 10h14v11H5Z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',
  down:'M12 3v13m-5-5 5 5 5-5 M4 16v5h16v-5',
  go:'M4 11l6 2 3 7 8-17Z M10 13 21 3',
  truck:'M2 6h12v12H8M4 18H2V6 M14 10h4l4 4v4h-2 M14 18h2 M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0'
 };
 const icon=k=>`<i><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[k]}"/></svg></i>`;
 document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
 const closeBtn=`<button class="close" aria-label="Cerrar" title="Cerrar (Esc)" data-do="close">${icon('close')}</button>`;
 const bar=(k,title,detail)=>`<header class="bar"><div class="brand">${icon(k)}<h1>${title}</h1></div><small>${detail}</small>${closeBtn}</header>`;
 const opt=(items,k)=>items.map((s,i)=>`<option value="${i}" ${i===k?'selected':''}>${s}</option>`).join('');
 const btn=(cmd,label,k='',cl='primary',off=false)=>`<button data-do="${cmd}" class="${cl}" ${off?'disabled':''}>${k?icon(k):''}${label}</button>`;
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const lot=()=>L.name+'  /  '+String(L.id).padStart(3,'0');
 const tabs=['Mostrador','Camión','Registro'];
 let session=null;
 let mode='',m=null,zoom=0,shown=false,idx=0,tab=0,select=0,prior='',testSize=1,grams=2350,center=0,history=0;
 const app={open,close,key,update,view,icon,get active(){return !!mode},get mode(){return mode}};
 function open(kind,pc){
   sim.liberarRaton?.();
   clear();mode=kind;m=pc||null;shown=false;prior='';modal.hidden=true;$('hud').hidden=true;
   if(mode==='list'){L.taken=true;O.dirty()}
   session=m?QX.sesionPC(kind==='pc'?m.i+1:0):null;
   if(mode==='pc')select=O.peso.items[0]?.center??0;
   if(!m)render();
   draw()
 }
 function close(){
   mode='';session=null;shown=false;modal.hidden=true;win.replaceChildren();clear();draw();sim.centrarRaton?.();
   if(!zoom)$('hud').hidden=false
 }
 function view(){
   const a=sim.player,cam=sim.camera();
   if(!zoom||!m)return [cam,a.yaw,a.pitch];
   const aspect=innerWidth/innerHeight;
   const f=1.456*Math.min(1,aspect/1.13);
   // El monitor se mira de frente. Proyectar el ancho físico con el mismo F del render.
   const fit=Math.min(innerWidth*(aspect<1.18 ? .958 : .915),innerHeight*.878*16/9,1520);
   win.style.setProperty('--mw',fit+'px');win.style.setProperty('--mh',fit*9/16+'px');
   const e=zoom*zoom*(3-2*zoom),z=m.z+m.w*innerHeight*f/(2*fit);
   const diff=Math.atan2(Math.sin(-a.yaw),Math.cos(-a.yaw));
   return [cam.map((v,j)=>v+([m.x,m.y,z][j]-v)*e),a.yaw+diff*e,a.pitch*(1-e)]
 }
 function update(dt){
   if(m&&(zoom<1&&mode||zoom>0&&!mode)){
    zoom=Math.min(1,Math.max(0,zoom+(mode?1:-1)*dt/.465));
    if(zoom===1&&!shown)render();
    if(!zoom&&!mode){m=null;$('hud').hidden=false}
    draw()
   }
   if(shown&&session?.active==='win'){
    const stamp=guideState();
    if(prior!==stamp){if(!prior.startsWith(O.peso.g+'-'))select=O.peso.items[0]?.center??0;render()}
   }
   if(shown&&mode==='bank'&&history!==O.rev){
    if(tab===0){history=O.rev;$('liveWeight').textContent='Balanza 01 · '+(O.peso.g?QX.kg(O.peso.g):'Vacía')}
    else render()
   }
 }
 function guideState(){
   const w=O.peso,q=w.items[0];
   return [w.g,w.stable,w.items.length,q?.code,q?.ticket?.id,q?.label?.id,m.job?.place,O.paper?.printer].join('-')
 }
 function desktop(body){
   return '<div class="b10">'+body+'</div>'
 }
 function guide(){
   const w=O.peso,q=w.items.length===1?w.items[0]:null,n=QX.numero(m.i+1);
   const busy=m.job||O.paper?.printer===m.i,ready=q&&w.stable&&!q.label&&!q.ticket&&!busy;
   const mismatch=ready&&q.center!==select;
   const status=m.job?(m.job.place==='imprimiendo'?'Imprimiendo '+m.job.code+'…':'Retira la guía '+m.job.code+' de la bandeja.'):
     busy?'Pega o devuelve la guía.':q?.label?'Esta caja ya tiene etiqueta.':q?.ticket?'Guía emitida en el mesón '+QX.numero(q.ticket.printer+1)+'.':
     !w.items.length?'Pon una caja en la balanza 01.':!q?'Deja una sola caja en la balanza.':
     !w.stable?'Espera a que se estabilice el peso.':mismatch?'Elige '+QX.centros[q.center]+' para imprimir.':'Impresora '+n+' lista';
   prior=guideState();
   return desktop(`<section class="b10work">
     <div class="b10card">
       <div class="b10heading">${icon('box')} Balanza 01 <small>${w.stable?'Estable':w.g?'Midiendo':'Libre'}</small></div>
       <div class="b10read"><span>${q?'Caja '+q.code:'Sin caja'}</span><strong>${QX.kg(w.g)}</strong></div>
       <label for="dest">Centro de destino</label>
       <select id="dest" ${!ready?'disabled':''} aria-invalid="${!!mismatch}">${q?opt(QX.centros,select):'<option>Sin destino</option>'}</select>
       <div class="b10note">${q?'Solicitud · '+QX.centros[q.center]:'Usa la plataforma del mesón 01.'}</div>
     </div>
     <div class="b10preview"><div class="b10caption">${icon('eye')} Vista previa</div>
       <article class="b10tag" aria-label="Vista previa de la etiqueta" aria-live="polite">
         <div><strong><i></i>Q-Express</strong><span>${q?'B'+(select+1):'—'}</span></div>
         <b>${q?QX.centros[select]:'Sin destino'}</b>
         <div><span>${q?.code||'—'}</span><span>${QX.kg(w.g)}</span></div>
         <div class="b10bars"></div><code>${q?'QX '+q.code+' 0'+(select+1)+' '+String(w.g).padStart(5,'0'):'—'}</code>
       </article>
     </div></section>
     <footer><span role="status">${icon('printer')}${status}</span>${btn('call','Llamar siguiente','','b10out')}${btn('close','Salir','','b10out')}${btn('print','Imprimir etiqueta','printer','b10ok',!ready||mismatch)}</footer>`)
 }
 function bank(){
   let q=O.trayBox(),w=O.peso;
   history=O.rev;
   const top=bar('box','Banco de pruebas','Q-express')+btn('visitar','Visitar sucursales')+'<nav class="tabs">'+tabs.map((x,i)=>btn('tab'+i,x,'',tab===i?'sel':'')).join('')+'</nav>';
   let s='';
   if(tab===0)s=`<h2>Generar una encomienda</h2><p>La caja sale junto a la balanza del mesón 01. Usa E para tomarla, gira a la izquierda y pulsa E sobre la plataforma metálica.</p>
   <div class="fields"><label class="field">Formato<select id="size">${opt(['Pequeña','Mediana','Grande'],testSize)}</select></label>
   <label class="field">Peso en gramos<input id="grams" inputmode="numeric" type="number" min="20" max="30000" step="1" value="${grams}"></label>
   <label class="field">Destino<select id="center">${opt(QX.centros,center)}</select></label></div>
   <div class="buttons">${btn('make',q?'Bandeja ocupada':'Generar caja','box','primary',!!q)}${btn('sample','Probar impresora 01','printer','secondary')}</div>
   <div class="strip"><b>${q?'En bandeja · '+q.code+' / '+QX.centros[q.center]:'Bandeja libre'}</b><br><span id="liveWeight">Balanza 01 · ${w.g?QX.kg(w.g):'Vacía'}</span><br>La prueba de impresión usa el peso real de la caja apoyada y emite una guía válida.</div>
   <h3>Recorrido de envío</h3><p>Usa un PC del mesón, retira la guía de la impresora que está a su izquierda y pégala en la caja. Envíala por A1, A2 o A3. Sube al despacho, retírala del mismo canal A y deposítala en el B que indique la guía.</p>`;
   if(tab===1)s=`<h2>Lote ${lot()}</h2><p>Recibe cada caja en el despacho, por su compartimiento B. También puedes iniciar la descarga desde este panel.</p>
   ${L.rows.map(({q,received},i)=>{
     let b=O.canales[i*3+2],busy=b.busy||b.box;
     return `<div class="line entry"><b>B${i+1} · ${q.code}</b><small>${QX.centros[i]} · ${QX.kg(q.g)}</small>${btn('recv'+i,received?'Recibida':busy?'Ocupado':'Recibir','','secondary',received||!!busy)}</div>`
   }).join('')}
   <div class="strip">Las bandejas A conectan los dos pisos. Los envíos de salida requieren una etiqueta antes de entrar al camión.</div>
   <div class="buttons" style="margin-top:16px">${btn('all','Recibir pendientes','truck','primary',L.rows.every(r=>r.received))}${btn('lot','Nuevo lote','plus','secondary',!L.sent)}</div>`;
   if(tab===2)s=`<h2>Registro de la prueba</h2><p>Sesión local · Lote ${lot()}</p>
   <div class="line entry"><b>Cajas recibidas</b><strong>${L.rows.filter(r=>r.received).length} / 3</strong></div>
   <div class="line entry"><b>Guías emitidas en la sesión</b><strong>${O.printed}</strong></div>
   <div class="line entry"><b>Despachos de la sesión</b><strong>${O.sent}</strong></div>
   <div class="line entry"><b>Tablilla del camionero</b>${L.sent?'Presentada':'Pendiente'}</div>
   <div class="line entry"><b>Planilla de despacho</b>${V.sent?V.sent.count+' unidades':'Pendiente'}</div>
   <div class="strip">${comparison()}</div>
   ${O.remesas.slice().reverse().map(r=>`<div class="line entry"><b>${r.code}</b>${QX.centros[r.center]}<small>${QX.kg(r.kg)}</small></div>`).join('')}
   <h3>Controles</h3><p>E para actuar, T para la tablilla, H para ocultar controles y F2 para este banco. En el celular, desliza para mirar y lleva el control de movimiento al borde para correr.</p>`;
   return top+'<section class="body">'+s+'</section><footer class="foot">'+btn('list','Tablilla','board','secondary')+btn('close','Volver al juego','','dark')+'</footer>'
 }
 function comparison(){
  let s=O.compare();
  return s?'Declaradas '+L.rows.length+' · Recibidas '+L.sent.received+' · Faltantes al presentar '+s.original+' · Conformes '+s.observed+' · Digitadas '+s.count+' · Diferencias de registro '+s.different+' · Coincidencia entre tablilla y PC '+s.precision+' %':(L.sent?'Recepción al presentar · '+L.sent.received+' de '+L.sent.declared+' cajas. Envía el inventario desde cualquier PC para cotejar los registros.':'Presenta la tablilla y envía el inventario desde cualquier PC para cotejar los registros.')
 }
 function list(){
   let complete=L.rows.every(r=>r.mark);
   return `<div class="clip"></div><div class="paper"><div class="line"><b>Q-express</b>${closeBtn}</div><div class="paperhead">Documento de transporte</div>
   <h2>Control de recepción</h2>
   <div class="line lot"><b>Lote ${lot()}</b><span>${L.rows.length} cajas</span></div>
   <div class="labels"><span>Código</span><span>Centro</span><span>Peso</span><span style="text-align:right">Control</span></div>
   ${L.rows.map(({q,mark},i)=>`<button class="checkrow mark${mark} ${idx===i?'active':''}" data-do="row${i}"><b>${q.code}</b><span>${QX.centros[q.center]}</span><span>${QX.kg(q.g)}</span><strong>${QX.fases[mark]}</strong></button>`).join('')}
   ${!L.sent?`<div class="pens">${[1,2,3,0].map(k=>btn('pen'+k,k?QX.fases[k]:'Borrar','','mark'+k)).join('')}</div>
   <div class="sub">Elige una fila y un color. Usa ↑ ↓ para recorrer, E para marcar y ← → para cambiar el estado.</div>`:`<div class="strip"><b>Lista presentada al camionero</b><br>${comparison()}</div>`}
   <div class="buttons">${(!L.sent?btn('close','Guardar tablilla','','secondary'):'')}${!L.sent?btn('send','Presentar lista','go','primary',!complete):btn('close','Listo','check')}</div></div>`
 }
 function spreadsheet(){
   // La tablilla define el lote. Solo se editan las unidades y la revisión.
   V.rows=L.rows.map(({q},i)=>{
     const r=V.rows[i];
     return {code:q.code,kg:QX.kg(q.g).replace(' kg',''),qty:r?.qty==='0'?'0':'1',check:!!r?.check}
   });
   const cells=(r,i)=>`<tr class="${r.check?'checked':''}"><th>${i+2}</th>${['code','kg','qty','check'].map((k,j)=>{
     const props=`data-idx="${i}" data-col="${j}" data-key="${k}" aria-label="${['Código','Peso','Unidades','Revisada'][j]} fila ${i+2}"`;
     const field=j<2?`<input ${props} readonly value="${esc(r[k])}">`:j===2?`<select ${props}>${opt(['0','1'],+r.qty)}</select>`:`<label><input ${props} type="checkbox" ${r.check?'checked':''}></label>`;
     return '<td>'+field+'</td>'
   }).join('')}</tr>`;
   return desktop(`
     <div class="b10tools">${btn('draft','Guardar','save','')}${btn('csv','CSV','down','')}<span>${icon('lock')}<span>Códigos y pesos fijos · </span>Lote ${String(L.id).padStart(3,'0')}</span></div>
     <div class="b10fx"><b id="cell">A2</b><em>fx</em><output id="formula">${esc(V.rows[0]?.code||'')}</output></div>
     <div class="b10grid"><table aria-label="Plantilla del lote"><colgroup><col style="width:7%"><col style="width:26%"><col style="width:24%"><col style="width:20%"><col style="width:23%"></colgroup>
       <thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr>
       <tr><th>1</th><th>Código</th><th>Peso (kg)</th><th>Unid.</th><th>Revisada</th></tr></thead>
       <tbody>${V.rows.map(cells).join('')}</tbody></table></div>
     <div class="b10tab"><b>Recepción</b> Marca las cajas revisadas. Usa 0 si falta una.</div>
     <footer><span id="totals" role="status">${total()}</span>${btn('close','Salir','','b10out')}${btn('record','Enviar inventario','go','b10ok')}</footer>`)
 }
 function total(){
   if(V.saved)return 'Borrador guardado en esta sesión';
   if(V.sent&&!V.edited)return 'Enviado · '+V.sent.count+' un.'+(L.sent?' · '+O.compare().different+' diferencias':'');
   return 'Revisadas '+V.rows.filter(r=>r.check).length+'/'+V.rows.length+' · '+V.rows.reduce((n,r)=>n+(r.check?+r.qty:0),0)+' un.'
 }
 function render(){
   const y=win.querySelector('.body,.paper,.grid')?.scrollTop||0;
   if(session){
     const body=session.active==='pc'?spreadsheet():session.active==='win'?guide():session.active==='intranet'?QX.vistaIntranetPC({esc}):'';
     win.innerHTML=session.html({body,icon,esc,lab:true})
   }else win.innerHTML=mode==='list'?list():bank();
   modal.className=mode;modal.hidden=false;shown=true;
   let scroll=win.querySelector('.body,.paper,.grid');if(scroll)scroll.scrollTop=y
 }
 function mark(k){if(!L.sent){L.rows[idx].mark=k;render();win.querySelector('.active')?.scrollIntoView({block:'nearest'})}}
 function focus(row,col){
   let el=win.querySelector(`[data-idx="${row}"][data-col="${col}"]`);if(el){el.focus();el.select?.()}
 }
 function exportCSV(){
   const csv=['Código;Peso (kg);Unidades;Revisada',...V.rows.map(r=>[r.code,r.kg,r.qty,r.check?'Sí':'No'].map(t=>'"'+String(t).replace(/^[+\-=@\s]+/,'').replaceAll('"','""')+'"').join(';'))].join('\r\n');
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
   a.download='Q-express_Lote_'+L.id+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
 }
 function execute(cmd){
   if(cmd.startsWith('xp:')&&session){
     if(session.command(cmd)==='exit'){close();return}
     mode=session.active==='pc'?'sheet':'pc';
     render();
     if(session.menu)win.querySelector('.xpPrograms button')?.focus({preventScroll:true});
     return
   }
   if(session?.menu)return;
   if((cmd==='call'||cmd==='print')&&session?.active!=='win')return;
   if(['draft','csv','record'].includes(cmd)&&session?.active!=='pc')return;
   if(cmd==='visitar'){const url=new URL(location.href);url.search='?laboratorio=1';location.href=url.href;return}
   if(cmd==='close')close();
   else if(cmd==='call'&&mode==='pc'){O.call(m.i);close()}
   else if(cmd==='print'){if(O.print(m.i,select))close()}
   else if(cmd==='make'){if(O.spawn(testSize,grams,center)){avisar('Caja disponible junto a la balanza 01','ok');close()}}
   else if(cmd==='sample'){let q=O.peso.items[0];if(O.print(3,q?.center,true))close()}
   else if(cmd==='list')open('list');
   else if(cmd==='csv')exportCSV();
   else if(cmd==='draft'){V.saved=true;$('totals').textContent=total();avisar('Borrador guardado. Usa Enviar inventario para presentar la planilla.','ok')}
   else if(cmd==='record'){if(O.record())$('totals').textContent=total()}
   else if(cmd==='lot'){if(O.newLot()){idx=0;render()}}
   else if(cmd==='send'){if(O.present())render()}
   else if(cmd==='all'){for(let t of O.canales)if(t.tipo==='camión'&&!t.busy&&!t.box&&!L.rows[t.k].received)O.transfer(t,null,true);render()}
   else if(cmd.startsWith('recv')){O.transfer(O.canales[+cmd.at(-1)*3+2],null,true);render()}
   else if(cmd.startsWith('tab')){tab=+cmd.at(-1);render();win.querySelector('.body').scrollTop=0}
   else if(cmd.startsWith('row')){idx=+cmd.at(-1);render()}
   else if(cmd.startsWith('pen'))mark(+cmd.at(-1));
   draw()
 }
 win.onclick=e=>{const b=e.target.closest('[data-do],[data-c]');if(b&&!b.disabled)execute(b.dataset.do||b.dataset.c)};
 win.oninput=e=>{
   const el=e.target;
   if(el.id==='grams')grams=+el.value;if(el.id==='size')testSize=+el.value;if(el.id==='center')center=+el.value;
   if(el.id==='dest'){select=+el.value;render();$('dest').focus({preventScroll:true});return}
   if(mode==='sheet'&&el.dataset.key){
    const {key,idx}=el.dataset,r=V.rows[idx];
    if(key==='check'){r.check=el.checked;el.closest('tr').classList.toggle('checked',r.check)}
    else if(key==='qty')r.qty=el.value==='1'?'1':'0';
    else return;
    V.saved=false;V.edited=true;$('totals').textContent=total();formula(el)
   }
 };
 function formula(el){
   if(mode!=='sheet'||!el.dataset.key)return;
   $('cell').textContent='ABCD'[+el.dataset.col]+(+el.dataset.idx+2);$('formula').textContent=el.type==='checkbox'?(el.checked?'Sí':'No'):el.value
 }
 win.onfocusin=e=>formula(e.target);
 function key(e){
   if(session&&e.code==='F8'){e.preventDefault();execute('xp:abrir:intranet');return}
   if(session?.key(e,win))return;
   if(e.code==='Escape'){e.preventDefault();close();return}
   if(!shown)return;
   const el=e.target;
   if(mode==='sheet'&&el.dataset.key){
     let row=+el.dataset.idx,col=+el.dataset.col;
     if(col===2&&['ArrowUp','ArrowDown','Enter'].includes(e.key))return;
     if(e.key==='Enter'||e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();focus(Math.max(0,Math.min(V.rows.length-1,row+(e.key==='ArrowUp'?-1:1))),col)}
     if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();focus(row,Math.max(0,Math.min(3,col+(e.key==='ArrowRight'?1:-1))))}
     if(e.code==='KeyE'&&col===3&&!e.repeat){e.preventDefault();el.click()}
     return
   }
   if(mode==='list'){
     const row=L.rows[idx];
     if(['ArrowDown','ArrowUp'].includes(e.key)){idx=(idx+(e.key==='ArrowDown'?1:2))%3;render();win.querySelector('.active')?.scrollIntoView({block:'nearest'})}
     else if(['KeyE','ArrowLeft','ArrowRight'].includes(e.code)&&!e.repeat)mark((row.mark+(e.code==='ArrowLeft'?3:1))%4);
     else if(e.code==='KeyT')close();else if(e.code==='Enter'&&!e.repeat)execute('send');else return;
     e.preventDefault();return
   }
   if(mode==='bank'&&e.key==='F2'){close();e.preventDefault();return}
   if(el.tagName==='INPUT'||el.tagName==='SELECT')return;
   if(e.code==='KeyE'&&!e.repeat){e.preventDefault();if(mode==='pc')win.querySelector('[data-do=print]')?.click();else if(mode==='bank')execute(tab===0?'make':tab===1?'all':'close');else if(mode==='sheet')focus(0,0)}
 }
 $('board').onclick=()=>open('list');$('bank').onclick=()=>open('bank');
 return app
};
