// Cada jugador usa su propio escritorio. Los datos de las ventanas pertenecen
// a la partida y el número de ventanilla al monitor físico, nunca a la app.
(()=>{
 'use strict';
 const titles={win:'Atención y guías',pc:'Inventario de Despacho',intranet:'Intranet'};
 const short={...titles,pc:'Inventario'};
 const svg=body=>'<svg viewBox="0 0 32 32" aria-hidden="true">'+body+'</svg>';
 const sheet=svg('<rect x="8" y="3" width="23" height="26" rx="2" fill="#0a633c"/>'+
   '<rect x="15" y="5" width="14" height="22" fill="#f5fffa"/>'+
   '<path d="M18 9h9m-9 5h9m-9 5h9m-9 5h9M23 8v17" fill="none" stroke="#269862" stroke-width="2"/>'+
   '<path d="M1 5 19 1v30L1 27Z" fill="#168551" stroke="#075b3c"/>'+
   '<path d="M5 9h3.5l2.3 4.5L13 9h3.4l-4 7 4 7H13l-2.4-4.7L8 23H4.8l4-7Z" fill="#fff"/>');
 const web=svg('<circle cx="16" cy="16" r="14" fill="#1476c8" stroke="#103f95"/>'+
   '<g fill="none" stroke="#b9f8ff" stroke-width="1.55"><ellipse cx="16" cy="16" rx="6" ry="13"/>'+
   '<path d="M3 16h26M6 8Q16 12 26 8M6 24Q16 20 26 24"/></g>'+
   '<path d="M4 18C-6 38 37 11 29 7l-4 .4" fill="none" stroke="#ffc638" stroke-width="2.8" stroke-linecap="round"/>');
 const flag=svg('<g transform="translate(4 3) skewX(-10)"><path fill="#ff532a" d="M1 3q7-4 13-1v11q-6-3-13 1z"/>'+
   '<path fill="#92db38" d="M16 3q6 3 13-1v11q-7 4-13 1z"/><path fill="#54acff" d="M1 16q7-4 13-1v11q-6-3-13 1z"/>'+
   '<path fill="#ffcf29" d="M16 16q6 3 13-1v11q-7 4-13 1z"/></g>');
 const tray=svg('<rect x="3" y="3" width="26" height="20" rx="2.5" fill="#ebf9ff" stroke="#024b8e" stroke-width="2"/>'+
   '<path d="M6 6h20v14H6Z" fill="#1572af"/><path d="M7 7h18L7 18Z" fill="#55c9fb"/>'+
   '<path d="M13 23v3H8v3h16v-3h-5v-3" fill="#ebf9ff" stroke="#024b8e" stroke-width="1.5"/>');
 const exit=svg('<rect x="2" y="2" width="28" height="28" rx="6" stroke="#fff" stroke-width="2" fill="#df4b26"/>'+
   '<path d="M11 10a8 8 0 1 0 10 0M16 6v9" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/>');
 const glyph={restaurar:'M10 5H27V21H23V27H5V10H10ZM8 16V24H20V16ZM23 11V18H24V11Z',min:'M5 22H18V25H5Z',tam:'M5 6H27V26H5ZM8 12V23H24V12Z',cerrar:'M6 9 9 6 16 13 23 6 26 9 19 16 26 23 23 26 16 19 9 26 6 23 13 16Z'};
 const control=(k,title)=>'<button type="button" data-c="xp:'+k+'" aria-label="'+title+'" title="'+title+'">'+svg('<path fill="currentColor" fill-rule="evenodd" d="'+glyph[k==='tam'&&title==='Restaurar'?'restaurar':k]+'"/>')+'</button>';
 const time=()=>new Date().toTimeString().slice(0,5);

 QX.sesionPC=function(win){
   const apps=Number.isInteger(win)&&win>0&&win<=QX.local.ventanas?['win','pc','intranet']:['pc','intranet'];
   const tabs=[apps[0]],restored=new Set(),minimized=new Set(),positions=new Map();
   let active=tabs[0],menu=false;
   // La lista de permisos también se valida al activar un acceso o una tarea.
   function command(cmd){
     const [,op,id]=cmd.split(':');
     if(op==='menu'){menu=!menu;return}
     menu=false;
     if(op==='salir')return 'exit';
     if(op==='tam'&&active){if(restored.has(active))restored.delete(active);else restored.add(active);return}
     if(op==='abrir'||(op==='barra'&&active!==id)){
       if(!apps.includes(id)||(op==='barra'&&!tabs.includes(id)))return;
       if(!tabs.includes(id))tabs.push(id);
       active=id;minimized.delete(id);return
     }
     if(!active)return;
     if(op==='cerrar'){
       tabs.splice(tabs.indexOf(active),1);restored.delete(active);positions.delete(active);
       if(!tabs.length)return 'exit'
     }else if(op==='min'||(op==='barra'&&active===id))minimized.add(active);
     else return;
     active=tabs.findLast(k=>!minimized.has(k))||''
   }
   function html({body,icon,esc,player,lab=false}){
     const at=apps.includes('win')?'Ventanilla '+QX.numero(win):'Planta superior';
     const branch=esc(QX.local.nombre);
     const ico=k=>k==='win'?icon('tag'):k==='pc'?sheet:web;
     const button=(k,op,label)=>'<button type="button" data-c="xp:'+op+':'+k+'" title="'+titles[k]+'"'+
       (op==='barra'?' aria-pressed="'+(active===k)+'"':'')+'>'+ico(k)+'<span>'+label+'</span></button>';
     const small=restored.has(active);
     const frame=active?'<div class="xpFrame '+(small?'xpSmall':'')+'">'+
       '<header class="xpTitle"><b>'+ico(active)+titles[active]+'</b><span>'+at+'</span><div>'+
       control('min','Minimizar')+control('tam',small?'Maximizar':'Restaurar')+control('cerrar',tabs.length===1?'Cerrar y salir del PC':'Cerrar ventana')+
       '</div></header>'+body+'</div>':
       '<div class="xpShortcuts">'+apps.map(k=>button(k,'abrir',short[k])).join('')+'</div>';
     const launch=menu?'<div class="xpShield" data-c="xp:menu"></div><nav class="xpMenu" aria-label="Inicio">'+
       '<div class="xpUser"><i></i><div><b>Q-Express</b><small>'+branch+(player?' · J'+player:'')+'</small></div></div>'+
       '<div class="xpPrograms">'+apps.map(k=>button(k,'abrir',titles[k])).join('')+'</div>'+
       '<button type="button" class="xpLeave" data-c="xp:salir">'+exit+'Salir del PC</button></nav>':'';
     return '<section class="term10 '+(active==='pc'?'t10sheet':'t10win')+'" role="dialog" aria-label="'+(titles[active]||'Escritorio')+'">'+
       '<div class="xpShell"><div class="xpArea" '+(menu?'inert':'')+'>'+frame+'</div>'+launch+
       '<div class="xpBar"><button type="button" class="xpStart" data-c="xp:menu" aria-expanded="'+menu+'" title="Inicio">'+flag+'Inicio</button>'+
       '<div class="xpTasks">'+tabs.map(k=>button(k,'barra',short[k])).join('')+'</div>'+
       '<div class="xpTray" title="'+(lab?'Banco de pruebas':at)+'">'+tray+'<time>'+time()+'</time></div></div></div></section>'
   }
   // El menú no envía acciones al programa que tiene detrás.
   function key(e,root){
     const k=e.code;
     if((k==='Home'&&!e.target.closest?.('select,input'))||(menu&&k==='Escape')){
       e.preventDefault();root.querySelector('.xpStart')?.click();return true
     }
     if(!menu)return false;
     const choices=[...root.querySelectorAll('.xpMenu button')],p=choices.indexOf(e.target);
     if(['Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){
       const dir=e.shiftKey||k==='ArrowUp'||k==='ArrowLeft'?-1:1;
       e.preventDefault();choices[p<0?(dir>0?0:choices.length-1):(p+dir+choices.length)%choices.length]?.focus()
     }else if(['KeyE','Enter','NumpadEnter','Space'].includes(k)){
       e.preventDefault();choices[Math.max(0,p)]?.click()
     }
     return true
   }
   return {command,html,key,positions,get active(){return active},get menu(){return menu}}
 }
})();

// Vista de consulta. Las decisiones y los cobros siguen en el cierre de jornada.
// La sucursal, el saldo y las mejoras provienen de la misma partida que la boleta.
QX.vistaIntranetPC=function({s,config,esc}){
 const branch=esc(QX.local.nombre);
 const head='<header><div class="xpLogo" role="img" aria-label="Q-Express"></div><b>Intranet</b></header>';
 const intro='<div class="netPlace">Sucursal '+branch+(s?' &nbsp; / &nbsp; Día '+(s.camp?.dia||s.day+1):'')+'</div>';
 if(!s)return '<section class="xpNet">'+head+intro+'<div class="netBody"><h2>Banco de pruebas</h2><p>Las mejoras y el Prestigio se consultan durante la campaña.</p></div></section>';
 const rows=config.mejoras.map(m=>{
   const active=m.id==='numeracion'?s.numbers:s.upgrade===m.id;
   const cost=m.automaticaTras?'Automática':m.precio+' pts';
   return '<tr><td>'+esc(m.nombre)+'</td><td>'+cost+'</td><td>'+(active?'<b>En uso</b>':'—')+'</td></tr>'
 }).join('');
 const info=s.practice||s.test?'Esta práctica no modifica el Prestigio de la campaña.':
   (s.one?'Puedes elegir una mejora al cerrar la jornada.':'Al cerrar la jornada, ambos deben elegir la misma mejora.')+' También puedes guardar los puntos.';
 return '<section class="xpNet">'+head+intro+'<div class="netBody">'+
    '<div class="netHeading"><h2>Mejoras de la sucursal</h2><span>Prestigio <strong>'+s.prestige+' pts</strong></span></div>'+
    '<table aria-label="Mejoras de la sucursal"><thead><tr><th>Mejora</th><th>Prestigio</th><th>Estado</th></tr></thead><tbody>'+rows+'</tbody></table>'+
    '<p>'+info+'</p></div></section>'
};
