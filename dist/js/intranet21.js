// El escritorio abre esta ventana con xp:abrir:intranet y mantiene la sesión al minimizar.
(()=>{
'use strict';
const {catalog,available}=QX.mejoras;
const icons={
 shop:'M3 8l2-5h14l2 5v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM5 13v8h14v-8M10 21v-6h4v6',
 chart:'M3 3v18h18M7 16v-4m5 4V5m5 11V8',
 docs:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h5',
 truck:'M2 6h12v11H9m-4 0H2V6m12 4h4l4 4v3h-2m-4 0h-2M5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0m11 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0'
};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
// Ilustraciones isométricas del catálogo, con las mismas piezas que los modelos de bodega.
function product(id){
 let shape='';
 if(id==='locker'){
   shape='<path fill="#a7bec3" d="M65 30l26-12 79 8v116l-27 12-78-9z"/><path fill="#fff" d="M65 30l26-12 79 8-27 12z"/><g transform="matrix(1 .1 0 1 65 30)"><rect width="78" height="116" rx="2" fill="#96aeb3"/>';
   for(let j=0;j<4;j++)shape+='<g transform="translate('+(2+j%2*38)+' '+(2+Math.floor(j/2)*57)+')"><rect width="36" height="55" rx="1.2" fill="url(#steel21)"/><path stroke="#688991" stroke-width="2" d="M9 37h17m-17 4h17m-17 4h17"/><rect x="25" width="5" y="16" height="12" rx="1" fill="#254751"/><rect x="6" y="6" width="13" height="5" fill="#fff"/><circle cx="27" cy="24" r="1.4" fill="#ffba39"/></g>';
   shape+='</g><path fill="#44636a" d="M68 146v6l6 1v-6m59 5v6l6 1v-6m22-9v5l6-2v-6"/>'
 }else if(id==='scale'){
   shape='<path d="M150 55v54" stroke="#758e97" stroke-width="7"/><g transform="matrix(1 .12 0 1 118 26)"><rect width="70" height="37" rx="5" fill="#304c56"/><rect x="4" y="4" width="62" height="28" rx="2" fill="#052830"/><text x="34" y="23" fill="#8bf8d4" text-anchor="middle" style="font:bold 14px monospace">0,000</text></g><path d="M31 100l60-22 103 16v23l-59 27-104-22z" fill="#103b46"/><path d="M31 100l104 17v27L31 122z" fill="#285663"/><path d="M32 99l59-26 103 16v9l-59 27-103-18z" fill="#95acb6"/><path fill="url(#steel21)" d="M32 99l59-26 103 16-59 27z"/><path stroke="#ffba39" stroke-width="4" d="M119 132l9 1"/>'
 }else{
   shape='<path stroke="#273e44" stroke-width="3" d="M168 64l6-45"/><circle cx="174" cy="17" r="5" fill="#04b987"/><path fill="#175565" d="M46 91h133v31l-42 21-86-11z"/>';
   for(const [x,y] of [[65,131],[121,138],[147,131],[172,122]])shape+='<ellipse cx="'+x+'" cy="'+y+'" rx="12" ry="16" fill="#172f39"/><ellipse cx="'+(x+4)+'" cy="'+y+'" rx="6" ry="10" fill="#58727a"/>';
   shape+='<path d="M45 54q0-6 9-10l31-10 85 9q12 2 12 14v43q0 8-8 12l-29 14q-6 3-16 2l-72-10q-12-1-12-14z" fill="url(#steel21)"/><path fill="#a7c1c7" d="M139 60l43-12v52q0 8-8 12l-35 16z"/><path fill="#fff" d="M45 50l37-18 88 8 12 8-44 15z"/><path fill="#183842" d="M45 57l94 12 43-15v13l-43 20-94-12z"/><path stroke="#ffba39" stroke-width="3" d="M47 55l92 11 41-14"/><path stroke="#71949a" stroke-width="2" d="M61 88l63 8m-63-2 63 8m-63-2 63 8"/><path stroke="#9effe8" stroke-width="5" stroke-linecap="round" d="M64 67l5 1m39 5 5 1"/><text x="147" y="100" transform="skewY(-22) translate(0 63)" fill="#123c46" style="font:bold 12px Plex">Q-01</text>'
 }
 return '<svg class="qxArt" viewBox="0 0 224 174" aria-hidden="true"><ellipse cx="113" cy="145" rx="78" ry="12" fill="#1d49561a"/>'+shape+'</svg>'
}
QX.intranet21=function({state,desk,send,esc,btn,render,station,config}){
 let generation=0,section='shop',confirm='',message='',error=false,pending=false,serial=0,session=false;
 const clear=()=>{generation++;session=false;confirm=message='';section='shop';error=false};
 // El reloj y la barra del escritorio pueden redibujar el formulario al escribir.
 function remember(){
   if(session||!desk.querySelector('.qxLogin'))return;
   return ['#qxName','#qxPass'].map(id=>{
     const el=desk.querySelector(id);
     return {id,value:el.value,focus:el===document.activeElement,at:el.selectionStart,end:el.selectionEnd}
   })
 }
 function restore(fields,focus){
   for(const v of fields){
     const el=desk.querySelector(v.id);if(!el)continue;
     el.value=v.value;
     if(focus&&v.focus){el.focus({preventScroll:true});el.setSelectionRange(v.at,v.end)}
   }
 }
 const menu=[['shop','Mejoras'],['chart','Balance histórico de la tienda'],['docs','Trámites']];
 function page(){
   const s=state(),f=s.facility,name=f?.names[s.i]||s.players?.[s.i]?.trabajador22?.nombre||'',branch=QX.local.nombre;
   const note=message?'<div role="status" class="qxNote '+(error?'isError':'')+'">'+esc(message)+'</div>':'';
   const start='<section class="qxPortal" aria-label="Intranet Q-Express"><div class="qxPage"><svg class="qxDefs" aria-hidden="true"><defs><linearGradient id="steel21" x1="0%" y1="0%" x2="95%" y2="60%"><stop stop-color="#fff"/><stop offset=".38" stop-color="#f9fbfc"/><stop offset="1" stop-color="#d7e1e4"/></linearGradient></defs></svg>'+
     '<div class="qxBar"><span class="qxBrand"></span><b>Intranet</b><span>'+esc(branch)+'</span></div>';
   const end='</div></section>';
   if(!f||s.practice)return start+'<div class="qxEmpty"><b>Solo en campaña</b>Las compras se habilitan al terminar la inducción.</div>'+end;
   if(!session){
     return start+'<div class="qxLogin"><div class="qxWelcome"><span>Mejoras de la sucursal</span><h2>'+branch+'</h2><p>Administra los equipos de tu sucursal y revisa los pedidos que vienen en camino.</p>'+product('bot')+'</div>'+
       '<div class="qxAccess"><h2>Iniciar sesión</h2><label>Operador<input id="qxName" maxlength="22" spellcheck="false" autocomplete="off" value="'+esc(name)+'" placeholder="Tu nombre"></label>'+
       '<label>Clave<input id="qxPass" type="password" autocomplete="off" maxlength="32" placeholder="Nombre de la sucursal"></label>'+note+btn('intra:login','Ingresar','qxCTA')+'</div></div>'+end
   }
   const left='<aside class="qxLeft"><div class="qxPerson"><span>'+esc(name.split(' ').filter(Boolean).slice(0,2).map(p=>p[0]).join('').toUpperCase())+'</span><b>'+esc(name)+'</b><small>Sucursal '+branch+'</small></div>'+
     menu.map(([id,title])=>btn('intra:'+id,icon(id)+title,section===id?'qxCurrent':'')).join('')+btn('intra:logout','Cerrar sesión','qxLogout')+'</aside>';
   let body='';
   if(section!=='shop')body='<div class="qxEmpty"><strong>404</strong><b>'+menu.find(([id])=>id===section)[1]+'</b>En construcción</div>';
   else{
     const bot=f.bot,blocked=!!(s.mejorando||s.test&&!s.test.tour||s.day>=QX.planes.length-1);
     const heading='<div class="qxHead"><h2>Mejoras</h2><span>Prestigio disponible <b>'+s.money+' pts</b></span></div>';
     const status=blocked?'Sin entregas posteriores en esta jornada.':s.test?.tour?'Recorrido de prueba · Simula la entrega sin gastar tu saldo de campaña.':'El próximo camión entrega tu pedido mañana. Abre la caja en bodega.';
     const perks='<details class="qxPerks"><summary>Beneficios de cierre de jornada</summary>'+
       config.mejoras.map(m=>{
         const used=m.id==='numeracion'?s.numbers:s.upgrade===m.id;
         return '<div class="qxLine"><b>'+esc(m.nombre)+'</b><span>'+(used?'En uso · ':'')+(m.automaticaTras?'Automática':m.precio+' pts')+'</span></div>'
       }).join('')+'<p>Se eligen al cerrar la jornada. En dúo, ambos operadores deben coincidir.</p></details>';
     const items=Object.entries(catalog).map(([id,v])=>{
       const stocked=available(s,id)>0,can=s.money>=v.price;
       const title=!stocked?(id==='scale'?'Sin espacio':f[id]?'Instalado':'En camino'):can?'Pedir':'Faltan '+(v.price-s.money)+' pts';
       return '<article><div class="qxShot"><small>'+v.ref+'</small>'+product(id)+'</div><div class="qxData"><b>'+v.name+'</b><p>'+v.desc+'</p><strong>'+v.price+' pts</strong>'+
         btn('intra:ask:'+id,title,'qxCTA',!stocked||!can||blocked)+'</div></article>'
     }).join('');
     const orders=f.orders.map(o=>{
       const box=s.boxes.find(b=>b.id===o.code);
       return '<div class="qxLine"><b>'+o.code+' · '+catalog[o.sku].name+'</b><span>'+(box?box.loc==='transito'?'En tránsito':box.inStore?'En bodega':'Bajar por A':(o.due<=s.day?'Hoy':'Mañana')+' · '+o.channel)+'</span></div>'
     }).join('');
     const sim=s.test?.tour&&f.orders.some(o=>o.due>s.day)?btn('intra:dispatch','Simular entrega de mañana','qxCTA'):'';
     const control=bot?'<div class="qxRobot"><b>Q-01 · '+Math.ceil(bot.battery)+' %</b><span>'+QX.robot21.status(bot)+'</span>'+btn('intra:control:'+(bot.enabled?'stop':'sort'),bot.enabled?'Detener':'Ordenar')+btn('intra:control:charge','Cargar')+'</div>':'';
     if(confirm){
       const v=catalog[confirm];
       body=heading+'<div class="qxConfirm">'+product(confirm)+'<div><small>Confirmar pedido</small><h2>'+v.name+'</h2><p>Se descontarán <b>'+v.price+' puntos</b> del prestigio de la sucursal. Recibe el pedido mañana por B'+(1+serial%3)+'.</p><p>Instalación · '+v.zone+'</p>'+btn('intra:buy','Confirmar pedido','qxCTA')+btn('intra:shop','Cancelar')+'</div></div>'
     }else body=heading+'<div class="qxDelivery">'+icon('truck')+status+'</div>'+note+control+'<div class="qxCards">'+items+'</div>'+orders+sim+perks
   }
   return start+'<div class="qxMain">'+left+'<div class="qxView">'+body+'</div></div>'+end
 }
 async function click(action,x){
   if(pending)return;
   message='';error=false;
   const windowId=generation;
   if(menu.some(([id])=>id===action)){section=action;confirm='';render();return}
   if(action==='ask'){serial=state().facility.serial;confirm=x;render();return}
   const c={op:'equipment',pc:station(),k:action};
   let lastName='';
   if(action==='login'){lastName=c.name=desk.querySelector('#qxName')?.value;c.password=desk.querySelector('#qxPass')?.value}
   if(action==='buy'){c.k='request';c.x=confirm;c.serial=serial}
   if(action==='control')c.x=x;
   pending=true;
   try{
     const result=await send(c);if(windowId!==generation)return;
     error=!result?.ok;message=result?.msg||'';
     if(!error&&action==='login'){session=true;section='shop'}
     if(!error&&action==='logout')clear();
     confirm='';render();
     if(error&&lastName&&desk.querySelector('#qxName'))desk.querySelector('#qxName').value=lastName;
     if(!session){
       const pass=desk.querySelector('#qxPass');if(pass)pass.value='';
       desk.querySelector(error?'#qxPass':'#qxName')?.focus()
     }
   }finally{pending=false}
 }
 function key(e){
   if(!session&&['Enter','NumpadEnter'].includes(e.code)&&e.target.closest?.('input')){
     e.preventDefault();if(!e.repeat)click('login')
   }
   return true
 }
 return {clear,click,page,key,remember,restore}
};
})();
