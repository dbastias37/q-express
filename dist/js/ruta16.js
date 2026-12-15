(()=>{
 'use strict';
 const dibujar=[
  '<path fill="#508590" d="M0 52 33 15 43 24 61 5 97 39 112 28 144 54Z"/><path fill="#fffcf1" d="M44 23 61 5 78 21 65 17 60 23 54 17Z M22 28 33 15 42 23 32 21Z"/><path fill="#103b46" d="M0 48 22 37 52 49 94 29 120 38 144 30V60H0Z"/><path fill="#ffe9b9" d="M48 42H99V55H48z"/><path d="M46 42H101M55 48H68M86 48H95" stroke="#16716b" stroke-width="5"/><path d="M75 55V47H82V55" fill="#337d80"/>',
  '<path d="M0 53Q25 46 49 53T96 53T150 51" stroke-width="8" stroke="#368ea5" fill="none"/><path d="M0 43H144M8 42 28 16 50 42 72 16 94 42 116 16 136 42M28 16H116M30 44V57M116 44V57" fill="none" stroke="#194b53" stroke-width="4"/><path d="M4 37H140" stroke="#c44d35" stroke-width="3"/>',
  '<path fill="#275660" d="M0 29H144V36H121V60H112V36H40V60H31V36H0Z"/><rect x="19" y="9" width="109" height="19" rx="7" fill="#fff7de"/><path d="M20 24H128" stroke="#d46239" stroke-width="5"/><path d="M29 16H118" stroke="#2b5660" stroke-width="6" stroke-dasharray="10 4"/><path d="M54 60V43H95V60M50 42H99" stroke="#2b5660" stroke-width="4" fill="none"/>',
  '<path d="M10 54V26H30V54M44 54V14H67V54M76 54V29H88V54M110 54V6H131V54" fill="#3b7278"/><path d="M0 52H144M28 54 68 34H144" stroke="#143f4b" stroke-width="6" fill="none"/><path d="M14 33H29M49 21H65M114 14H129" stroke="#eee0c2" stroke-width="3" stroke-dasharray="3"/>',
  '<path d="M10 52H126L140 36H23ZM15 39V11H70M15 11 48 38M56 12V25M92 38V9H135M92 9 122 37" stroke="#16474e" stroke-width="4" fill="#407681"/><path d="M35 32H87M51 23H69" stroke="#ca6937" stroke-width="7" stroke-dasharray="15 2"/>',
  '<path d="M4 54V30L30 13V30L56 13V30L82 13V30L108 13V30L138 13V54Z" fill="#2c636b"/><path d="M11 45H134" stroke="#f8ead1" stroke-width="17" stroke-dasharray="13 5"/><path d="M0 54H144" stroke="#153f47" stroke-width="4"/>'
 ];
 function hito(i){return '<svg viewBox="0 0 144 60" aria-hidden="true"><rect width="144" height="60" fill="#d9ece7"/><circle cx="112" cy="16" r="11" fill="#ffbd43"/>'+dibujar[i]+'</svg>'}
 const dos=n=>String(n).padStart(2,'0');
 function posiciones(save){
   const terminado=!!save?.completed17;
   const index=terminado?41:save?.edition>=16?save.day:Math.min(7,save?.history?.filter(h=>h.lot!=='000'&&!h.practice).length||0);
   return {index,terminado,cuenta:terminado?42:index+Number(save?.edition>=16&&save.phase==='balance')}
 }
 function mapa(save,btn){
   const {index,terminado,cuenta}=posiciones(save),d=QX.planes[index],next=QX.planes[Math.min(41,cuenta)];
   const listado=QX.sedes.map((v,j)=>{
     const hecho=cuenta>=(j+1)*7,actual=j===d.sede&&!hecho,clase=hecho?'done':actual?'now':v.abierta?'lock':'future';
     const legend=hecho?'✓ Aprobada':actual?'● Actual':v.abierta?'▣ Bloqueada':'◷ Próximamente';
     const ticks=Array.from({length:7},(_,k)=>{
       const n=j*7+k;
       return '<i class="'+(n<cuenta?'stamped':actual&&n===index?'today':'')+'">'+(n<cuenta?'✓':k+1)+'</i>'
     }).join('');
     return '<section class="stop16 '+clase+'">'+hito(j)+'<div><small>'+dos(j+1)+' &nbsp; '+legend+'</small><h3>'+v.nombre+(j===5?' · Gran Central':'')+'</h3><div class="ticks16">'+ticks+'</div></div><p>'+v.detalle+'</p></section>'
   }).join('');
   return '<article class="sheet16"><header><span class="inlineLogo"></span><div><small>Q-EXPRESS &nbsp; / &nbsp; CAMPAÑA</small><h2>Guía de despacho</h2></div><div class="barcode16"><b>'+dos(cuenta)+' / 42</b><i></i></div>'+btn('toModes','✕','x16')+'</header>'+
    '<div class="routeBody16 content03"><div class="stops16">'+listado+'</div></div><footer><div><strong>'+(terminado?'Seis sucursales aprobadas · 42 de 42':QX.fecha(index))+'</strong><span>'+(terminado?'Carrera finalizada · Ver balance':save?.phase==='balance'?'Boleta lista · Elige la mejora para mañana':d.titulo+' · '+d.C+' cajas · '+d.E+' envíos')+'</span></div>'+
    (save?btn('config16','Nueva campaña','minor16'):'')+btn(save?'resume':'config16','Continuar &nbsp; →','gold')+'</footer></article>'
 }
 function banco(btn,id,j,enabled){
   const d=QX.planes[7*id+j],local=QX.sedes[id];
   return '<article class="sheet16 bank16"><header><span class="inlineLogo"></span><div><small>BANCO LIBRE &nbsp; / &nbsp; SIN PROGRESO</small><h2>Visitar sucursales</h2></div>'+btn('toModes','✕','x16')+'</header>'+
    '<div class="routeBody16 content03"><div class="pick16">'+QX.sedes.map((a,i)=>btn('sede16:'+i,hito(i)+'<b>'+a.nombre+'</b>',i===id?'chosen16':'')).join('')+'</div>'+
    '<div class="days16">'+local.planes.map((a,i)=>btn('dia16:'+i,'Día '+(i+1),i===j?'chosen16':'')).join('')+'</div>'+
    '<div class="brief16"><div><small>'+QX.fecha(d.i)+'</small><h3>'+d.titulo+'</h3><p>'+(enabled||!d.casos?d.detalle:'Comprobantes y rótulos correctos. Misma carga y orden de atención.')+'</p></div><div><b>'+d.C+' cajas · '+d.E+' envíos</b><span>'+d.M+' con embalaje</span>'+btn('cases16',enabled?'✓ Incidencias activadas':'○ Incidencias desactivadas','case16')+'</div></div>'+
    '<p class="fine16">'+local.detalle+'</p><div class="drill22">'+btn('corte22','Probar corte de luz')+btn('corteDuo22','Corte en pantalla dividida')+'</div></div><footer>'+btn('libreria18','Librería','minor16')+btn('sandbox','Objetos','minor16')+btn('verFinal','Ver final','minor16')+btn('visit16:tour','Recorrer sin reloj')+btn('visit16:full','Probar jornada completa','gold')+'</footer></article>'
 }
 const gInfo=g=>'<b>'+g.code+'</b> · Guía «'+g.previa+'» · Comprobante «'+g.original+'»';
 function incidentes(s,dock,btn){
   const {R,G}=s.cases||{};let html='';
   if(s.previous?.status==='reclamo'&&dock&&s.shift.morning)html+='<p>Reclamo de ayer · '+gInfo(s.previous)+'</p>'+btn('answer:'+s.previous.code,'Responder con comprobante','gold');
   if(!s.order)return html;
   if(R&&R.status!=='resuelta'){
     const mark=s.rows.find(r=>r.codigo===R.code)?.mark;
     html+='<div class="warning16"><b>⚠ Por revisar · '+R.code+'</b><p>'+
      (R.status==='impreso'?'Lleva el rótulo a la misma caja y pulsa E para pegarlo.':mark!=='Revisar'?'Marca Revisar en la tablilla. Guarda el bulto y mira su etiqueta con E.':!s.observed16?'Mira el bulto en Llegadas y pulsa E para ampliar el sello de origen.':!dock?'Vuelve a D1 para imprimir la corrección.':'El rótulo lateral difiere del sello. Imprime el código que respalda la orden.')+'</p>'+
      (dock&&s.observed16&&R.status==='pendiente'?'<div class="row">'+[R.falso,R.code].sort().map(c=>btn('label16:'+R.code+':'+c,'Imprimir '+c)).join('')+'</div>':'')+'</div>'
   }
   if(G&&G.status==='pendiente'&&dock&&s.truck==='listo'&&s.cargadaG)html+='<div class="warning16"><p>⚠ Referencia por cotejar · '+gInfo(G)+'</p>'+btn('rectify16:'+G.code,'Rectificar','gold')+'</div>';
   return html
 }
 function semana(s,btn){
   const rows=s.history.slice(-7),n=s.camp.sede,last=s.completed17,claim=s.cases?.G?.status==='reclamo',g=s.cases?.G;
   const suma=f=>rows.reduce((a,h)=>a+(f(h)||0),0);
   const obs=h=>Object.values(h.cases||{}).filter(c=>['resuelta','respondido'].includes(c.status)).length;
   return '<section class="week16"><div class="weekHead16">'+hito(n)+'<div><small>SEMANA '+(n+1)+' &nbsp; / &nbsp; 7 DE 7</small><h3>'+s.name+' aprobada</h3></div></div>'+
    '<div class="stamps16">'+rows.map((h,i)=>'<div><small>Día '+(i+1)+'</small><b>✓</b>'+(h.mejor||h.medal)+'</div>').join('')+'</div>'+
    '<p><b>'+suma(h=>h.stats.delivered)+' retiros · '+suma(h=>h.stats.loaded)+' envíos · '+suma(h=>h.audit?.packed.length||h.packed)+' embalajes</b><br>'+suma(obs)+' observaciones resueltas · '+suma(h=>h.claims)+(suma(h=>h.claims)===1?' reclamo':' reclamos')+'</p>'+
    (claim?'<div class="warning16">'+gInfo(g)+'<br>'+btn('answer:'+g.code,'Responder con comprobante')+'</div>':g?.status==='respondido'?'<p>✓ Respuesta enviada a Central.</p>':'')+
    (last?'<strong>Seis sucursales aprobadas · 42 de 42 jornadas</strong><p>El último camión salió de Pudahuel. La carta de despedida está disponible en este balance.</p>':
      '<p>Traslado aprobado · '+s.name+' 7/7 → '+QX.sedes[n+1].nombre+' 1/7</p>')+'</section>'
 }
 QX.ruta16={mapa,banco,incidentes,semana,posiciones,gInfo};
})();
