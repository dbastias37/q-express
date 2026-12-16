// El manual es una lectura local sobre el menú. No envía comandos de jornada.
(()=>{
 'use strict';
 const src=name=>window.PACK?.[name]||name;
 const dos=n=>String(n).padStart(2,'0');
 const logo=()=>`<img class="qm-logo" alt="Q-Express" src="${src('marca/logo_inverso.svg')}">`;
 const retrato=i=>`<img class="qm-persona qm-p${i}" alt="" src="${src('marca/estudio-'+i+'.webp')}">`;
 const fondo=k=>`<img class="qm-fondo" alt="" src="${src('marca/manual/'+k+'.webp')}">`;
 const perfiles={solo:'Teclado',left:'J1',right:'J2',pad:'Mando'};
 const svg={
   prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',exit:'M6 6l12 12M18 6 6 18',
   indice:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',
   teclado:'M2 5h20v14H2zM6 9h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M6 12h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M9 15h6',
   mando:'M12 7H7q-3 0-4 5l-1 5q0 4 4 1l3-3h6l3 3q4 3 4-1l-1-5q-1-5-4-5zM6 11h4m-2-2v4m7-1h.1m2.9-2h.1'
 };
 const icon=id=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${svg[id]}"/></svg>`;
 let dialog,book,opciones,capitulos,ultimo,perfil,actual,compacto,volteo,origen,observador;
 const boton=(orden,label,body)=>`<button type="button" data-qm="${orden}" aria-label="${label}" title="${label}">${body}</button>`;
 const el=q=>dialog.querySelector(q);
 const tecla=k=>{
   const code=({Shift:'ShiftLeft',Jornada:'ArrowDown'})[k]||(k.length===1?'Key'+k:k);
   const v=QX.ajustes.profiles[perfil][code];
   const name=k==='Jornada'&&perfil==='pad'?'Cruceta ↓':v==null?k:QX.ajustes.display(v);
   return '<kbd>'+name.replace('Mayús izq.','Mayús').replace('Mayús der.','Mayús D')+'</kbd>'
 };
 // El texto solo procede del manual y de las asignaciones validadas en ajustes.js.
 const texto=s=>s.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[(\w+)\]/g,(_,k)=>tecla(k));
 const foto=(nombre,persona,pie)=>`<figure class="qm-foto">${fondo(nombre)}${persona==null?'':retrato(persona)}
    <figcaption>${pie}</figcaption>${boton('ampliar','Ampliar imagen · '+pie,'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>')}</figure>`;
 function ejemplo(tipo){
   const pad=perfil==='pad',p=QX.ajustes.profiles[perfil];
   const mover=pad?'Stick izq.':['W','A','S','D'].map(tecla).join('');
   const mirar=pad?'Stick der.':perfil==='right'?['Up','Left','Down','Right'].map(k=>tecla('Arrow'+k)).join(''):'Mouse';
   const filas=pares=>'<div class="qm-teclas">'+pares.map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('')+'</div>';
   const tabla=(cabecera,fila)=>'<div class="qm-modelo"><div>'+cabecera+'</div><b>'+fila+'</b></div>';
   const campo=(a,b,c)=>'<span>'+a+'</span><span>'+b+'</span><span>'+c+'</span>';
   switch(tipo){
     case 'practica':return foto('retiro',2,'Práctica sin reloj');
     case 'controles':return filas([['Caminar',mover],['Mirar',mirar],['Correr',tecla('Shift')],['Acción',tecla('E')],['Tablilla',tecla('T')],['Volver',pad?tecla('Escape'):'<kbd>'+(perfil==='right'?'Retroceso':'Esc')+'</kbd>']]);
     case 'atajos':return filas([['Bolsillo',tecla('Q')],['Inspección',tecla('I')],['Reseñas',tecla('R')],['Lectura',tecla('B')],['Ayudas',tecla('H')],['Probar juguete',tecla('F')]]);
     case 'hud':return filas([['Jornada',pad?'Cruceta ↓':tecla('Jornada')],['Pausa',pad?'Start':tecla('F1')],['Gestos',pad?'R3':perfil==='right'?'0 numérico':'Rueda'],['HUD','80–150 %'],...(p.KeyM?[['Música',tecla('M')],['Otra pista',tecla('Shift')+' '+tecla('M')]]:[['Confirmar',pad?'A / ✕':'Enter'],['Índice','I']])]);
     case 'ruta':return foto('escalera',null,'Zona vigilada');
     case 'guia':return foto('guia',null,'Ejemplo · R142 · B2');
     case 'excel':return foto('excel',null,'R142 · Elige L2 en D');
     case 'puestos':return '<div class="qm-letrero"><span>'+QX.local.nombre+'</span>'+['retiros','envios'].map((s,i)=>'<b><em>'+(i?'Envíos':'Retiros')+'</em>'+QX.listaPuestos(QX.local[s])+'</b>').join('')+'</div>';
     case 'embalar':return foto('cajon',null,'Cartón · Plumavit · Cinta');
     case 'prestigio':return '<div class="qm-cifra"><b>+20</b><span>Prestigio<small>por retiro entregado<br>o envío cargado</small></span>'+retrato(3)+'</div>';
     case 'medalla':return '<div class="qm-medallas">'+['Oro','Plata','Bronce'].map((s,i)=>'<div><b>★</b>'+s+'<small>'+['90 % o más','70 a 89 %','Menos de 70 %'][i]+'</small></div>').join('')+'</div>';
     case 'equipo':return foto('robot',null,'Robot Q-01 · Bodega');
     case 'referencia':return tabla(campo('Comprobante','Guía','Acción'),campo('A142','A124','Corregir'))+'<small>Ejemplo · Dos cifras intercambiadas</small>';
     case 'fusibles':return '<div class="qm-fusibles">'+QX.energia.symbols.map((s,i)=>'<div><b style="background:'+QX.energia.colors[i]+'">'+s+'</b>'+QX.energia.verbs[i]+'</div>').join('')+'</div>';
   }
 }
 function tapa(final){
   const barra=QX.codigoBarras('Q-001-22');
   if(final)return `<div class="qm-tapa qm-fin">
     <div class="qm-remate">${logo()}<small>Operaciones<br>Uso interno</small></div>
     <h2>Tu pedido en las<br><em>mejores manos.</em></h2>
     <div class="qm-paisaje">${fondo('noche')}</div>
     <div class="qm-dorso"><div><strong>Antes de salir</strong><p>Cartel cerrado · Carga completa<br>Camión liberado · Salida firmada</p></div><div>${barra}<small>Q-001-22</small></div></div>
   </div>`;
   return `<div class="qm-tapa qm-inicio">
     <div class="qm-remate">${logo()}<small>Operaciones<br>Edición 01</small></div>
     <h2>Manual del<br><em>trabajador</em></h2>
     <div class="qm-escena">${fondo('fachada')}${retrato(1)}</div>
     <div class="qm-pie-tapa"><span>Formación de operadores</span><b>${icon('next')}${icon('next')}${icon('next')}</b></div>
     ${boton('next','Abrir el manual','')}
   </div>`
 }
 function indice(n){
   const inicio=n===1?0:Math.ceil(capitulos.length/2);
   const lista=capitulos.slice(inicio,inicio+Math.ceil(capitulos.length/2));
   return `<div class="qm-titindice"><h2>Índice</h2><b>${n===1?'Ingreso y atención':'Envíos, cierre y apoyo'}</b></div>
    <div class="qm-lista">${lista.map(([seccion,titulo,izq,der],j)=>{
      const i=inicio+j,k=3+2*i;
      return boton(k,titulo+', páginas '+k+' y '+(k+1),`<i>${dos(i+1)}</i><span>${titulo}<small>${izq.titulo} · ${der.titulo}</small></span><b>${dos(k)}</b>`)
    }).join('')}</div>`
 }
 function pagina(n){
   const page=document.createElement('article'),fin=n===ultimo,cover=!n||fin;
   page.className='qm-hoja '+(n%2?'qm-izq':'qm-der')+(cover?' qm-cubierta':n<=2?' qm-indice':'');
   page.dataset.folio=n;
   if(cover){
     page.setAttribute('aria-label',fin?'Contraportada':'Q-Express · Manual del trabajador');
     page.innerHTML=tapa(fin);return page
   }
   const i=Math.floor((n-3)/2),cap=capitulos[i],ficha=cap?.[n%2?2:3];
   page.setAttribute('aria-label','Página '+n+' · '+(ficha?.titulo||'Índice'));
   const cab=`<header><b>${cap?dos(i+1):'Q'}</b>${cap?cap[0]:'Manual del trabajador'}<i></i></header>`;
   const pie=`<footer><span>Q-Express &nbsp; / &nbsp; Operaciones</span><b>${dos(n)}</b></footer>`;
   if(!cap){page.innerHTML=cab+indice(n)+pie;return page}
   const {titulo,figura,pasos,nota}=ficha;
   const art=typeof figura==='string'?ejemplo(figura):foto(figura.nombre,figura.persona,figura.pie);
   page.innerHTML=cab+`<h2>${titulo}</h2><div class="qm-arte">${art}</div>
     <ol>${pasos.map(p=>'<li>'+texto(p)+'</li>').join('')}</ol>
     <aside>${texto(nota)}</aside>`+pie;
   return page
 }
 const rango=n=>compacto||!n||n===ultimo?[n]:n%2?[n,n+1]:[n-1,n];
 function terminar(){
   if(!volteo)return;
   volteo.remove();el('.qm-fija')?.remove();volteo=null;book.classList.remove('qm-girando')
 }
 function girar(previo,siguiente,adelante){
   // En una doble página se gira la cara derecha sobre el lomo y aparece el
   // reverso de esa misma hoja. La tapa se desplaza al centro al cerrar el libro.
   const old=adelante?previo.at(-1):previo[0],dest=adelante?siguiente[0]:siguiente.at(-1);
   const doble=!compacto,signo=adelante?1:-1;
   const borde=!doble||adelante?'0%':'100%';
   const offset=(set)=>doble&&set.length===1?(set[0]===0?-50:50):0;
   const x=doble?(adelante?0:-100):-50;
   const cara=pagina(doble||adelante?old:dest);
   const hoja=document.createElement('div');
   hoja.className='qm-vuelta';hoja.inert=true;hoja.setAttribute('aria-hidden','true');
   hoja.style.transformOrigin=borde+' 50%';
   hoja.append(cara);
   if(doble){
     hoja.append(pagina(dest));
     // Mantener visible la página que va a quedar tapada hasta completar el giro.
     if(previo.length===2){
       const fija=pagina(adelante?previo[0]:previo[1]);
       fija.classList.add('qm-fija');fija.inert=true;fija.setAttribute('aria-hidden','true');
       book.append(fija)
     }
   }
   book.append(hoja);volteo=hoja;
   const mover=(giro,d)=>'translateX('+(x+d)+'%) rotateY('+giro+'deg)';
   book.classList.add('qm-girando');
   const anim=hoja.animate(doble?[
     {transform:mover(0,offset(previo))},
     {transform:mover(-90*signo,0),offset:.5},
     {transform:mover(-180*signo,offset(siguiente))}
   ]:[{transform:mover(adelante?0:-93,0)},{transform:mover(adelante?-93:0,0)}],{duration:doble?510:380,easing:'cubic-bezier(.42,0,.18,1)',fill:'both'});
   anim.onfinish=()=>{if(volteo===hoja)terminar()}
 }
 function pintar(n,animar=true){
   terminar();
   const antes=rango(actual),despues=rango(n);
   const avance=n>actual;
   actual=n;
   book.dataset.modo=despues.length===1?'uno':'dos';
   book.replaceChildren(...despues.map(pagina));
   const contador=n===0?'Portada':n===ultimo?'Contraportada':despues.map(dos).join('–')+' / '+dos(ultimo-1);
   el('output').textContent=contador;
   el('.qm-status').textContent=contador+' '+Array.from(book.children,p=>p.getAttribute('aria-label')).join('. ');
   el('[data-qm=prev]').disabled=!n;
   el('nav [data-qm=next]').disabled=n===ultimo;
   el('[data-qm=perfil]').innerHTML=icon(perfil==='pad'?'mando':'teclado')+'<span>'+perfiles[perfil]+'</span>';
   if(animar){
     opciones.fx('paper');
     if(!opciones.quiet&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&book.animate)girar(antes,despues,avance)
   }
   if(!dialog.contains(document.activeElement)||document.activeElement.disabled||document.activeElement.dataset?.qm==='indice')dialog.focus({preventScroll:true});
 }
 function mover(cmd){
   if(el('.qm-ampliada')){reducir();return}
   if(cmd==='exit')return cerrar();
   if(cmd==='perfil'){
     const keys=Object.keys(perfiles);
     perfil=keys[(keys.indexOf(perfil)+1)%keys.length];opciones.fx('key');pintar(actual,false);return
   }
   const pos=rango(actual);
   const n=cmd==='next'?pos.at(-1)+1:cmd==='prev'?pos[0]-1:cmd==='indice'?1:Number(cmd);
   if(Number.isInteger(n)&&n>=0&&n<=ultimo&&!pos.includes(n))pintar(n)
 }
 function ajustar(){
   if(!dialog)return;
   const w=dialog.clientWidth,h=dialog.clientHeight;
   const ancho=w>=580&&h<560&&w>h*1.34;
   compacto=ancho||w<756||h<560;
   dialog.classList.toggle('qm-solo',compacto);
   dialog.classList.toggle('qm-apaisado',ancho);
   pintar(actual,false)
 }
 function ampliar(btn){
   terminar();
   const img=btn.closest('figure').querySelector('.qm-fondo').cloneNode();
   img.alt=btn.closest('figure').querySelector('figcaption').textContent;
   const zoom=document.createElement('button');zoom.className='qm-ampliada';
   zoom.setAttribute('aria-label','Volver al manual');zoom.append(img);
   zoom.insertAdjacentHTML('beforeend','<span>'+img.alt+' &nbsp; ×</span>');
   zoom.onclick=e=>{e.stopPropagation();reducir()};
   dialog.append(zoom);zoom.focus({preventScroll:true})
 }
 function reducir(){
   el('.qm-ampliada')?.remove();dialog.focus({preventScroll:true})
 }
 function teclaLibro(e){
   const k=e.code;
   if(e.repeat&&!k.startsWith('Arrow'))return;
   if(el('.qm-ampliada')){if(['Escape','Backspace','Enter','Space','KeyE','F1'].includes(k))reducir();return}
   if(['Escape','Backspace','F1'].includes(k))return cerrar();
   if(k==='KeyI')return mover('indice');
   if(k==='Home')return mover(0);
   if(k==='End')return mover(ultimo);
   if(['ArrowRight','PageDown','KeyD'].includes(k))return mover('next');
   if(['ArrowLeft','PageUp','KeyA'].includes(k))return mover('prev');
   if(k==='Tab'||k==='ArrowDown'||k==='ArrowUp'){
     const list=[...dialog.querySelectorAll('button:not(:disabled)')].filter(b=>!b.closest('[inert]'));
     const i=list.indexOf(document.activeElement),dir=k==='ArrowUp'||e.shiftKey?-1:1;
     const item=list[i<0?(dir>0?0:list.length-1):(i+list.length+dir)%list.length];
     item?.focus();return
   }
   if(['Enter','KeyE','Space','NumpadEnter'].includes(k)){
     const target=document.activeElement;
     if(target?.matches('#manualQX button'))target.click();
     else mover(actual===ultimo?'indice':'next')
   }
 }
 function mando(b,d){
   const code=b===1||b===9?'Escape':b===0||b===7?'Enter':b===2?'KeyI':b===4?'ArrowLeft':b===5?'ArrowRight':d;
   if(code)teclaLibro({code})
 }
 function cerrar(avisar=true){
   if(!dialog)return;
   const {fx,onClose}=opciones;
   observador.disconnect();terminar();
   dialog.close();dialog.remove();dialog=book=observador=opciones=null;
   if(origen?.isConnected)origen.focus({preventScroll:true});
   origen=null;
   if(avisar){fx('paper');onClose?.()}
 }
 function red(){
   if(!dialog||!opciones.online)return;
   const msg=opciones.online()?'Ambos en pausa':'El reloj sigue hasta que ambos pausen';
   const label=el('.qm-red');if(label.textContent!==msg)label.textContent=msg
 }
 function abrir(opts){
   if(dialog)return;
   opciones=opts;origen=document.activeElement;
   if(opts.quiet==null)try{opts.quiet=localStorage.getItem('qx3:movimientoReducido')==='1'}catch{}
   capitulos=QX.capitulosManual();ultimo=3+2*capitulos.length;actual=0;
   perfil=opts.pad?'pad':opts.split?opts.seat?'right':'left':'solo';
   dialog=document.createElement('dialog');dialog.id='manualQX';dialog.setAttribute('aria-label','Manual del trabajador Q-Express');
   dialog.innerHTML=`<div class="qm-red"></div><div class="qm-libro"></div>
    <nav aria-label="Lectura">
      ${boton('indice','Índice (I)',icon('indice')+'<span>Índice</span>')}
      ${boton('prev','Página anterior (←)',icon('prev'))}
      <output></output>
      ${boton('next','Página siguiente (→)',icon('next'))}
      ${boton('perfil','Cambiar perfil de controles','')}
    </nav>${boton('exit','Cerrar manual (Esc)',icon('exit'))}
    <div class="qm-status" role="status" aria-live="polite"></div>`;
   book=el('.qm-libro');
   dialog.oncancel=e=>{e.preventDefault();mover('exit')};
   let inicio,ignorar=0;
   book.onpointerdown=e=>{if(e.isPrimary&&e.button===0)inicio={x:e.clientX,y:e.clientY}};
   book.onpointercancel=()=>{inicio=null};
   book.onpointerup=e=>{
     if(!inicio||!e.isPrimary)return;
     const dx=e.clientX-inicio.x,dy=e.clientY-inicio.y;inicio=null;
     if(Math.abs(dx)>42&&Math.abs(dx)>1.6*Math.abs(dy)){
       ignorar=performance.now()+360;mover(dx<0?'next':'prev')
     }
   };
   dialog.onclick=e=>{
     if(book.contains(e.target)&&performance.now()<ignorar)return;
     const btn=e.target.closest('[data-qm]');
     if(btn){if(btn.dataset.qm==='ampliar')ampliar(btn);else mover(btn.dataset.qm);return}
     const hoja=e.target.closest('.qm-hoja');
     if(!hoja)return;
     const r=hoja.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
     if(x<.13&&(compacto||hoja.classList.contains('qm-izq')))mover('prev');
     if(x>.87&&(compacto||hoja.classList.contains('qm-der')))mover('next')
   };
   document.body.append(dialog);dialog.showModal();
   ajustar();dialog.focus({preventScroll:true});red();opts.fx('paper');
   observador=new ResizeObserver(ajustar);observador.observe(dialog)
 }
 QX.manual={open:abrir,close:cerrar,key:teclaLibro,pad:mando,update:red,get active(){return !!dialog}};
})();
