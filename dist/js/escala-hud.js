// La escala se aplica dentro de cada cámara, fuera de los menús y de la escena 3D.
(()=>{
 'use strict';
 const {hud,ui}=QX.ajustes,keys=Object.keys(hud.labels);
 function apply(game,sizes){
   for(const key of keys)game.style.setProperty('--hud-'+key,sizes[key]/100);
   game.classList.toggle('qx-wide-top',sizes.shift>100||sizes.clock>100);
   game.classList.toggle('qx-wide-bottom',sizes.player>100||sizes.coach>100||sizes.action>100)
 }
 QX.aplicarHUD=()=>apply(document.getElementById('game'),ui.hud);
 QX.aplicarHUD();

 // Una vista sin scripts ni eventos. Aísla los identificadores y conserva las
 // medidas de la cámara real, incluso en pantalla dividida y en el HTML autónomo.
 QX.vistaHUD=(panel,source,draft,turn)=>{
   const box=panel.querySelector('.qp-view'),frame=document.createElement('iframe');
   frame.title='Muestra de la interfaz';frame.tabIndex=-1;frame.inert=true;
   box.replaceChildren(frame);
   const doc=frame.contentDocument;
   for(const sheet of source.head.querySelectorAll('style,link[href="interfaz.css"],link[href="hud-turno.css"]'))
     doc.head.append(sheet.cloneNode(true));
   doc.documentElement.className='qx-sample';
   doc.body.className='mission'+(source.body.classList.contains('touch03')?' touch03':'');
   doc.body.innerHTML=`<div id="game">
     <section id="vitals05"></section>
     <nav id="jornadaHUD"></nav>
     <div id="hud"><button id="use"><kbd></kbd><span>Recoger caja<small>Recepción · D1</small></span></button></div>
     <div id="ui03"><button id="tip03"><span class="foto"></span><span><b>Vero · Recepción</b><br>Lleva la caja a la cinta.</span></button></div>
     <div id="beacon04"><div><span id="point04">Recepción · 4 m</span><svg viewBox="0 0 40 34"><path d="M3 11 14 11 14 2 26 2 26 11 37 11 20 30Z" stroke-linejoin="round"/></svg></div></div>
     <div id="toast" class="ok">Entrada registrada</div>
   </div>`;
   const find=sel=>doc.querySelector(sel),game=find('#game');
   if(source.querySelector('#hud.tactile'))find('#hud').className='tactile';
   find('#use kbd').textContent=source.querySelector('#use kbd')?.textContent||'E';
   const staff=source.getElementById('staff');
   if(staff?.querySelector('strong')?.textContent)find('#jornadaHUD').append(staff.cloneNode(true));
   else find('#jornadaHUD').innerHTML=`<button id="staff"><i class="inlineLogo"></i>
     <span class="qx-sede"><small>Cordillera · Día 1 de 7</small><strong>1.er piso</strong></span>
     <span class="qx-estado"><small>Normal</small><strong>Atención</strong></span><i class="qx-bajar"></i></button>`;
   const player=turn?.players?.[turn.i]?.trabajador22?turn:{i:0,players:[{
     trabajador22:{base:Object.keys(QX.catalogo22.bases)[0]},life:{energy:85,stress:25,balance:4500}
   }]};
   QX.hudPersonal(find('#vitals05'))(player,'');
   QX.marcadorHUD(game);
   find('#marcadorHUD').hidden=false;
   find('.qx-reloj').dataset.luz='sol';
   find('.qx-hora b').textContent='07:00';
   find('.qx-reloj span').textContent='DÍA 01';
   find('.qx-premio span').textContent='Entregado';
   find('.qx-premio b').textContent='+20';
   find('.qx-premio small').textContent='Q-104 · '+(turn?.one?'+$1.000':'+$500')+' CLP';
   const samples={player:find('#vitals05'),shift:find('#jornadaHUD'),clock:find('.qx-reloj'),
     target:find('#beacon04>div'),action:find('#use'),coach:find('#tip03'),notice:find('#toast'),reward:find('.qx-premio')};
   let current;
   // Reservar espacio para el tamaño máximo. El encuadre no cambia al arrastrar.
   function fit(){
     if(!current||!frame.isConnected)return;
     const view=source.documentElement;
     frame.width=view.clientWidth;frame.height=view.clientHeight;
     const sample=samples[current];
     apply(game,{...draft,[current]:hud.max});
     const w=sample.offsetWidth,h=sample.offsetHeight;
     const factor=Math.min(1,(box.clientWidth-28)/(w||1),(box.clientHeight-24)/(h||1));
     frame.style.setProperty('--fit',Math.max(.1,factor));
     apply(game,draft)
   }
   function show(key=current){
     if(current!==key){
       current=key;
       for(const k of keys)samples[k].hidden=k!==key;
       if(key==='coach')QX.vero.mini(find('.foto'),'atenta');
       panel.querySelector('strong').textContent=hud.labels[key];
       panel.querySelector('header b').textContent=String(keys.indexOf(key)+1).padStart(2,'0')+' / '+String(keys.length).padStart(2,'0');
       fit()
     }else apply(game,draft);
     panel.querySelector('output').textContent=draft[key]+'%'
   }
   const observer=new ResizeObserver(fit);
   observer.observe(box);observer.observe(source.documentElement);
   for(const link of doc.querySelectorAll('link'))link.addEventListener('load',fit);
   doc.fonts.addEventListener('loadingdone',fit);
   return {show,destroy(){observer.disconnect();frame.remove()}}
 }
})();
