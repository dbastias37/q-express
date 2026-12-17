// Guía de turno. Se monta una sola vez por partida, fuera del HUD y de los PC.
(()=>{
 'use strict';
 const iconos={
   book:'M12 6Q7 3 2 5v14Q7 17 12 20q5-3 10-1V5Q17 3 12 6v14',
   play:'M6 3l14 9-14 9z',
   controls:'M7 6h10q3 0 4 6l1 5q0 4-3 3l-4-4H9l-4 4q-3 1-3-3l1-5q1-6 4-6ZM6 11h4m-2-2v4m7-1h.1m2.5-2h.1',
   audio:'M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-10q6 7 0 14',
   eye:'M2 12q10-16 20 0-10 16-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
   size:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6M8 8h8v8H8z',
   restart:'M3 5v6h6m-6 0a9 9 0 1 1 2 7',
   checkpoint:'M14 2 4 14h7l-1 8 10-13h-7z',
   exit:'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
   back:'M20 12H4m7-7-7 7 7 7',
   keys:'M2 5h20v14H2zM6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8',
   check:'M2 13l6 6L22 4'
 };
 const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+iconos[k]+'"/></svg>';
 const two=n=>String(n).padStart(2,'0');
 const names={solo:'Teclado',left:'Teclado J1',right:'Teclado J2',pad:'Control'};
 const settings=QX.ajustes;
 QX.portada=()=>{
   const url=new URL(location.href);url.search='';url.hash='';
   if(url.href===location.href)location.reload();else location.replace(url.href)
 };
 function build(){
   const el=document.createElement('div');
   el.id='pausa';el.hidden=true;el.setAttribute('role','dialog');
   el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','qpTitle');
   el.innerHTML=`
     <div class="qp-board">
       <div class="qp-clip" aria-hidden="true"></div>
       <div class="qp-paper">
         <header class="qp-brand">
           <div role="img" aria-label="Q-Express"></div>
           <div>GUÍA DE TURNO<b id="qpFolio"></b></div>
         </header>
         <div class="qp-caption">
           <h1 id="qpTitle">PAUSA</h1>
           <div><b id="qpSite"></b><span id="qpDay"></span></div>
         </div>
         <div class="qp-sheet"></div>
         <div class="qp-note" role="status"></div>
         <footer>
           <div class="qp-code"><div></div><span></span></div>
           <div class="qp-stamp" aria-hidden="true">
             <svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
               <defs><path id="qpArc" d="M14 50a36 36 0 0 1 72 0"/></defs>
               <circle cx="50" cy="50" r="47" stroke-width="3"/><circle cx="50" cy="50" r="42"/>
               <circle cx="50" cy="50" r="30" stroke-width="1.5"/>
               <text fill="currentColor" stroke="none" text-anchor="middle" font-weight="700" font-size="10" letter-spacing="1.6"><textPath href="#qpArc" startOffset="50%">Q-EXPRESS</textPath></text>
               <path stroke-width="3.2" stroke-linejoin="round" d="M32 40l18-9 18 9v20l-18 9-18-9zm0 0 18 10 18-10M50 50v19M41 35l18 10v8"/>
               <path fill="currentColor" stroke="none" d="M50 81l1.6 3 3.4.6-2.5 2.3.6 3.4-3.1-1.6-3.1 1.6.6-3.4-2.5-2.3 3.4-.6z"/>
               <path d="M18 66q8 15 23 18m18 0q15-3 23-18" stroke-width="2"/>
             </svg>
           </div>
           <div class="qp-legend"></div>
         </footer>
       </div>
     </div>
     <aside class="qp-preview" hidden>
       <header><span>Vista previa</span><b></b></header>
       <div class="qp-view" aria-hidden="true"></div>
       <div class="qp-caption-hud"><strong></strong><output></output></div>
     </aside>`;
   document.body.append(el);return el
 }
 QX.pausa=function({audio,see,freeze,restart,exit,audioChanged,bank=false,split=false,online=()=>false,vote}){
   const el=build(),sheet=el.querySelector('.qp-sheet'),note=el.querySelector('.qp-note'),legend=el.querySelector('.qp-legend');
   const stage=document.getElementById(split?'dividida19':'game');
   const reduced=matchMedia('(prefers-reduced-motion: reduce)');
   const preview=el.querySelector('.qp-preview');
   let configuring=false,draft,demo,waitingFor,checkpoint;
   const available=()=>!document.getElementById('llegada')&&(configuring||bank||['prep','live','close'].includes(see()?.phase));
   let page,profile,part=0,selected,capture,hold=false,usePad=false,attempt,day,previousFocus;
   let temporary='',until=0;
   function help(){
     if(el.hidden)return;
     let text='';
     if(capture)text=profile==='pad'?'Pulsa un botón del control · Start cancela':'Pulsa una tecla · Esc cancela';
     else if(temporary&&performance.now()<until)text=temporary;
     else if(online()&&page==='wait')text='Ambos jugadores deben pulsar OK para reiniciar.';
     else if(online()&&see()?.restartRequested)text=see().restartRequested==='checkpoint'?'Tu compañero solicita reiniciar el tablero':'Tu compañero solicita reiniciar la jornada';
     else if(online())text='En línea · La jornada sigue en curso';
     else if(page==='hud')text=usePad?'← → Ajustar · A Guardar · B Cancelar':
       QX.tactil?'Arrastra cada control para cambiar el tamaño':'← → Ajustar · Enter Guardar · Esc Cancelar';
     else if(page==='interface')text='Elige una opción de interfaz';
     else if(page==='controls'||page==='bindings')text=page==='bindings'&&profile==='pad'?'En menús, A acepta y B vuelve':'Los cambios se guardan automáticamente';
     else if(page==='sound')text='Ajusta con ← → o arrastra la marca';
     else if(page==='main')text=configuring?'Los cambios se guardan en este dispositivo':split?'Dúo local · Ambos jugadores en pausa':bank?'Banco libre':see()?.practice?'Práctica guiada':see()?.one?'1 jugador':'Dúo por turnos';
     if(note.textContent!==text)note.textContent=text;
     const hint=usePad?'Cruceta · Elegir<br>A Aceptar &nbsp; B Volver':'↑ ↓ Elegir &nbsp; ↵ Aceptar<br>Esc Volver';
     if(legend.dataset.pad!==String(usePad)){legend.dataset.pad=usePad;legend.innerHTML=hint}
   }
   function flash(text){temporary=text;until=performance.now()+2300;help()}
   function save(text='Cambios guardados'){
     const ok=settings.save();flash(ok?text:'Sin almacenamiento · Solo esta sesión');
     audio.fx(ok?'save':'error')
   }
   function row(cmd,label,k,tail=''){
     return '<button type="button" data-qp="'+cmd+'">'+(k?icon(k):'')+'<span>'+label+'</span>'+tail+'</button>'
   }
   function line(cmd,label,k){
     return row(cmd,label,k,'<i aria-hidden="true">'+icon('check')+'</i>')
   }
   function level(id,label,range=settings.limits[id],value=settings.levels[id],step=5){
     const [min,max]=range;
     return '<label class="qp-range"><span>'+label+'</span><input aria-label="'+label+'" type="range" data-qp="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"><output>'+value+'%</output></label>'
   }
   const title=text=>'<h2>'+text+'</h2>';
   const backRow=()=>row('back','Volver','back');
   const actions=()=>Object.keys(settings.profiles[profile]),size=6;
   const pages=()=>Math.ceil(actions().length/size);
   function bindingRows(){
     const cells=actions().slice(part*size,(part+1)*size).map(code=>
       row('bind-'+code,settings.labels[code],null,'<b>'+settings.display(settings.profiles[profile][code])+'</b>')).join('');
     return '<div class="qp-pager">'+row('prev','‹')+title(names[profile]+' &nbsp; '+(part+1)+' / '+pages())+row('next','›')+'</div>'+
       '<div class="qp-bind">'+cells+'</div><div class="qp-pair">'+backRow()+row('reset','Restablecer','restart')+'</div>'
   }
   function song(){
     return '<div class="qp-song">'+row('prevSong','‹')+'<div><small>PISTA '+two(audio.index+1)+' / '+two(audio.count)+'</small><strong></strong></div>'+row('nextSong','›')+'</div>'
   }
   function confirm(heading,detail,label){
     return '<div class="qp-question">'+title(heading)+'<p>'+detail+'</p></div>'+row('back','Cancelar','back')+row('accept',label,'check')
   }
   function content(){
     if(configuring&&page==='main')return line('controls','Controles','controls')+line('sound','Sonido','audio')+
       line('interface','Interfaz','eye')+line('back','Volver a los modos','back');
     switch(page){
       case 'main':return line('play','Volver al juego','play')+line('controls','Controles','controls')+line('sound','Sonido','audio')+
         line('interface','Interfaz','eye')+line('manual','Ayuda','book')+
         (checkpoint?line('checkpoint','Reiniciar punto de control (tablero)','checkpoint'):'')+
         line('restart',bank?'Reiniciar banco':'Reiniciar jornada','restart')+line('exit','Volver al menú principal','exit');
       case 'interface':return title('Interfaz')+
         row('hud','Tamaño del HUD<small>Ajusta cada sección con una vista previa.</small>','size')+
         row('hideHints','Esconder ayudas <small>(para jugadores avanzados)</small><small>Oculta el objetivo, la flecha y la distancia.</small>','eye','<b>'+(settings.ui.hideHints?'Sí':'No')+'</b>')+backRow();
       case 'hud':{
         const {labels,min,max,step}=settings.hud;
         return title('Tamaño del HUD')+Object.entries(labels).map(([k,label])=>
           level(k,label,[min,max],draft[k],step)).join('')+
           '<div class="qp-pair">'+row('resetHud','Restablecer','restart')+row('back','Cancelar','back')+'</div>'+
           row('saveHud','Guardar y volver','check')
       }
       case 'controls':return title('Controles')+level('mouse','Sensibilidad del mouse')+level('stick','Sensibilidad del control')+
         (split?'':row('solo',configuring?'Teclado · 1 jugador y online':'Asignar teclas','keys'))+
         (split||configuring?row('left',configuring?'Pantalla dividida · J1':'Asignar teclas · J1','keys')+
           row('right',configuring?'Pantalla dividida · J2':'Asignar teclas · J2','keys'):'')+
         row('pad','Asignar botones del control','controls')+backRow();
       case 'bindings':return bindingRows();
       case 'sound':return title('Sonido')+song()+level('master','General')+level('music','Música')+level('effects','Efectos')+level('alerts','Avisos')+
         '<div class="qp-pair">'+row('musicOn',audio.enabled?'Pausar música':'Activar música')+row('mute',audio.muted?'Activar sonido':'Silenciar todo')+'</div>'+backRow();
       case 'exit':return confirm('¿Volver al menú principal?',online()?'Saldrás de la sala. Tu compañero podrá seguir jugando.':
         see()?.frenzy?'Terminarás Frenesí sin anotar un récord. Tu campaña se conserva.':bank||see()?.practice||see()?.test?'Se cerrará esta práctica sin cambiar tu campaña.':'Se guardará tu avance para continuar después.','Volver al menú principal');
       case 'checkpoint':return confirm('¿Reiniciar el tablero?',
         'Volverás al momento del corte con 2:45 y los dos tableros vacíos. Conservarás el trabajo anterior.'+(online()?' Ambos jugadores deben pulsar OK.':split?' Se reiniciará para ambos.':''),online()?'OK · Reiniciar tablero':'Reiniciar tablero');
       case 'restart':return confirm(bank?'¿Reiniciar el banco?':'¿Reiniciar la jornada?',bank?'Se retirarán todos los objetos del ensayo.':
         (see()?.frenzy?'Volverás a los dos minutos de preparación.':'Se perderá lo hecho hoy. Conservarás los días anteriores.')+(online()?' Ambos jugadores deben pulsar OK.':split?' Se reiniciará para ambos.':''),online()?'OK · Reiniciar jornada':'Reiniciar');
       case 'reset':return confirm('¿Restablecer controles?',profile==='pad'?'El control volverá a sus botones originales.':profile!=='solo'?'Se restablecerán las teclas de ambos jugadores.':'El teclado volverá a su distribución original.','Restablecer');
       case 'wait':return '<div class="qp-question">'+title('1 de 2 · Falta un OK')+'<p>Tu compañero debe abrir Pausa y confirmar '+(waitingFor==='checkpoint'?'Reiniciar punto de control (tablero)':'Reiniciar jornada')+'. La jornada sigue en curso.</p></div>'+row('back','Cancelar solicitud','back')
     }
   }
   const items=()=>[...sheet.querySelectorAll('[data-qp]')];
   const get=cmd=>sheet.querySelector('[data-qp="'+cmd+'"]');
   function mark(item,focus=false,sound=true){
     if(!item)return;
     if(selected!==item){
       selected?.closest('button,label')?.classList.remove('qp-on');
       selected=item;item.closest('button,label').classList.add('qp-on');
       if(page==='hud'&&item.type==='range')demo.show(item.dataset.qp);
       if(sound)audio.fx('select')
     }
     if(focus)item.focus({preventScroll:true})
   }
   function go(next,target,fade=true){
     const previous=page;
     page=next;capture=null;selected=null;temporary='';
     if(previous==='hud')endPreview();
     if(page==='hud'){
       draft={...settings.ui.hud};
       el.classList.add('qp-editing');preview.hidden=false;
       demo=QX.vistaHUD(preview,split?QX.sala19[0].frame.contentDocument:document,draft,see())
     }
     // El papel, el folio y el clip no se mueven. Sólo se disuelve la tinta.
     for(const animation of sheet.getAnimations?.()||[])animation.cancel();
     for(const old of el.querySelectorAll('.qp-old'))old.remove();
     if(fade&&previous&&!reduced.matches&&sheet.animate){
       const old=sheet.cloneNode(true);old.inert=true;old.querySelectorAll('[data-qp]').forEach(n=>n.removeAttribute('data-qp'));old.setAttribute('aria-hidden','true');old.classList.add('qp-old');
       sheet.before(old);
       const out=old.animate([{opacity:1,filter:'blur(0)'},{opacity:0,filter:'blur(3px)'}],{duration:115,fill:'both'});
       out.finished.then(()=>old.remove(),()=>old.remove());
       sheet.animate([{opacity:0,filter:'blur(3px)'},{opacity:1,filter:'blur(0)'}],{duration:155,delay:82,fill:'backwards'})
     }
     sheet.dataset.page=page;sheet.innerHTML=content();
     for(const [cmd,name] of Object.entries({prev:'Página anterior',next:'Página siguiente',prevSong:'Pista anterior',nextSong:'Pista siguiente'}))
       get(cmd)?.setAttribute('aria-label',name);
     if(page==='sound')sheet.querySelector('.qp-song strong').textContent=audio.title;
     if(page==='interface')get('hideHints').setAttribute('aria-pressed',settings.ui.hideHints);
     for(const input of sheet.querySelectorAll('input'))paint(input);
     mark(get(target)||items()[0],true,false);help()
   }
   function endPreview(){
     demo?.destroy();demo=draft=null;preview.hidden=true;
     el.classList.remove('qp-editing')
   }
   function paint(input){
     input.style.setProperty('--val',100*(input.value-input.min)/(input.max-input.min)+'%');
     input.nextElementSibling.textContent=input.value+'%'
   }
   function change(input){
     const key=input.dataset.qp;
     paint(input);
     if(page==='hud'){
       draft[key]=input.valueAsNumber;temporary='';
       if(selected===input)demo.show(key);else mark(input,false,false);
       return
     }
     settings.levels[key]=input.valueAsNumber;audio.mix();
     if(!settings.save())flash('Sin almacenamiento · Solo esta sesión')
   }
   function track(dir){
     audio.next(dir);audio.music(true);
     try{localStorage.setItem('qx3:noMusic','0')}catch{}
     audioChanged();audio.start();go('sound',dir>0?'nextSong':'prevSong',false)
   }
   function bind(value){
     const code=capture,result=settings.assign(profile,code,value);
     if(result.error){
       capture=null;go('bindings','bind-'+code,false);flash(result.error);audio.fx('error');return
     }
     go('bindings','bind-'+code,false);
     save(result.swapped?'Intercambio con «'+settings.labels[result.swapped]+'»':'Asignación guardada')
   }
   function back(){
     if(capture){go('bindings','bind-'+capture,false);return}
     if(page==='main'){close();return}
     if(page==='wait'){vote(false);go('main',waitingFor);return}
     if(page==='hud'){go('interface','hud');return}
     if(page==='bindings'){go('controls',profile);return}
     if(page==='reset'){go('bindings','reset');return}
     go('main',page)
   }
   function choose(cmd){
     if(capture){back();return}
     audio.fx('key');
     switch(cmd){
       case 'play':close();break;
       case 'manual':manual();break;
       case 'back':back();break;
       case 'solo':case 'left':case 'right':case 'pad':profile=cmd;part=0;go('bindings','bind-'+actions()[0]);break;
       case 'prev':case 'next':part=(part+(cmd==='next'?1:-1)+pages())%pages();go('bindings',cmd);break;
       case 'prevSong':case 'nextSong':track(cmd==='nextSong'?1:-1);break;
       case 'hud':go('hud');break;
       case 'resetHud':
         for(const key of Object.keys(draft)){
           draft[key]=100;get(key).value=100;paint(get(key))
         }
         demo.show();flash('Tamaños al 100 % · Guarda para aplicar');break;
       case 'saveHud':
         Object.assign(settings.ui.hud,draft);
         if(split)for(const {frame} of QX.sala19)frame.contentWindow.QX.aplicarHUD();
         else QX.aplicarHUD();
         go('main','interface');save('Tamaños del HUD guardados');break;
       case 'hideHints':
         settings.ui.hideHints=!settings.ui.hideHints;
         go('interface',cmd,false);save();break;
       case 'mute':case 'musicOn':{
         if(cmd==='mute')audio.mute(!audio.muted);else audio.music(!audio.enabled);
         try{localStorage.setItem('qx3:mute',audio.muted?'1':'0');localStorage.setItem('qx3:noMusic',audio.enabled?'0':'1')}catch{}
         audioChanged();audio.start();go('sound',cmd,false);break
       }
       case 'accept':
         if(page==='reset'){settings.restore(profile);go('bindings','reset');save('Controles restablecidos')}
         else if(page==='exit'){exit()}
         else if(page==='restart'||page==='checkpoint'){
           const panel=page==='checkpoint';
           if(online()){waitingFor=page;vote(panel?'checkpoint':true);go('wait')}
           else if(restart(panel?'checkpoint':'day')!==false)close();
           else flash(panel?'El punto de control ya no está disponible':'No se pudo recuperar el inicio del día')
         }
         break;
       case 'restart':
         if(!bank&&!see()?.canRestart){flash('Esta partida antigua no tiene inicio guardado');return}
         go(cmd);break;
       case 'sound':case 'controls':case 'interface':case 'exit':case 'reset':case 'checkpoint':go(cmd);break;
       default:
         if(cmd.startsWith('bind-')){
           capture=cmd.slice(5);selected.querySelector('b').textContent='…';help()
         }
     }
   }
   function navigate(code,shift=false){
     const list=items(),pos=list.indexOf(selected),cmd=selected?.dataset.qp;
     if(code==='Escape'||code==='Backspace'){back();return}
     if(code==='F1'){close();return}
     if(['ArrowDown','ArrowUp','Tab'].includes(code)){
       mark(list[(pos+(code==='ArrowUp'||code==='Tab'&&shift?-1:1)+list.length)%list.length],true);return
     }
     if(['ArrowLeft','ArrowRight'].includes(code)){
       const dir=code==='ArrowLeft'?-1:1;
       if(selected.type==='range'){if(dir>0)selected.stepUp();else selected.stepDown();change(selected);audio.fx('select')}
       else if(page==='bindings')choose(dir<0?'prev':'next');
       else if(page==='sound'&&cmd.endsWith('Song'))track(dir);
       else mark(list[(pos+dir+list.length)%list.length],true);
       return
     }
     if(['Enter','NumpadEnter','Space','KeyE'].includes(code)){
       if(selected.type!=='range')choose(cmd);
       else if(page==='hud')choose('saveHud')
     }
   }
   function key(e){
     if(e.repeat&&(capture||!e.code.startsWith('Arrow')))return;
     usePad=false;
     if(capture){
       if(e.code==='Escape'||e.code==='F1')back();
       else if(profile!=='pad'&&!e.repeat)bind(e.code);
       return
     }
     navigate(e.code,e.shiftKey)
   }
   function pad(button,dir){
     if(button<0&&!dir)return;
     usePad=true;
     if(capture){
       if(button===9)back();
       else if(profile==='pad'&&button>=0)bind(button);
       else if(button===1)back();
       return
     }
     if(button===9)close();
     else if(button===1)back();
     else if(button===0)navigate('Enter');
     else if(dir)navigate(dir)
   }
   sheet.addEventListener('pointermove',e=>{
     const item=e.target.closest('button,label');
     if(!capture&&item&&(e.movementX||e.movementY)){usePad=false;mark(item.matches('button')?item:item.querySelector('input'))}
   });
   sheet.addEventListener('focusin',e=>{if(!capture&&e.target.dataset.qp)mark(e.target,false,false)});
   sheet.oninput=e=>change(e.target);
   sheet.onclick=e=>{
     const item=e.target.closest('button');
     if(!item)return;
     if(!capture)mark(item,false,false);
     choose(item.dataset.qp)
   };
   function open(padMode=false,fromModes=false){
     if(!el.hidden||document.getElementById('llegada'))return;
     configuring=fromModes;
     if(!available())return;
     usePad=padMode===true;previousFocus=document.activeElement;
     hold=true;el.hidden=false;freeze(true);
     if(!available()){close();return}
     const s=see(),site=QX.local.i+1,lot=s?.lot||'000';
     day=s?.day;attempt=s?.attempt;checkpoint=!!s?.canCheckpoint;
     el.classList.toggle('qp-settings',configuring);
     el.querySelector('#qpTitle').textContent=configuring?'CONFIGURACIÓN':'PAUSA';
     el.querySelector('#qpSite').textContent=configuring?'':QX.local.nombre;
     el.querySelector('#qpDay').textContent=configuring?'':bank?'Banco libre':s.practice?'Inducción':'Día '+(s.camp?.dia||s.day+1)+' de 7';
     el.querySelector('#qpFolio').textContent='N° '+two(site)+'–'+lot;
     el.querySelector('.qp-code span').textContent='QX '+two(site)+' '+lot+' '+two(attempt||1);
     stage.inert=true;document.body.classList.toggle('qp-paused',!configuring);
     el.classList.toggle('qp-online',online());
     const proposal=online()&&s?.restartRequested;
     page=null;go(proposal?(proposal==='checkpoint'?'checkpoint':'restart'):'main');audio.start();audio.fx('paper')
   }
   function manual(direct=false,seat=0){
     if(direct)open();
     if(!hold)return;
     QX.manual.open({fx:name=>audio.fx(name),pad:usePad,split,seat,
       online:online()?()=>!!see()?.pausedTogether:null,onClose:direct?close:null})
   }
   function close(){
     if(!hold)return;
     QX.manual?.close(false);
     if(demo)endPreview();
     hold=false;configuring=false;el.hidden=true;stage.inert=false;capture=null;
     document.body.classList.remove('qp-paused');
     for(const old of el.querySelectorAll('.qp-old'))old.remove();
     if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
     freeze(false);audio.fx('paper')
   }
   function update(){
     if(!hold)return;
     if(!available()||see()?.attempt!==attempt||see()?.day!==day){close();return}
     // En línea el corte puede comenzar o terminar con una sola tablilla abierta.
     if(checkpoint!==!!see()?.canCheckpoint){
       checkpoint=!!see()?.canCheckpoint;
       if(page==='main')go('main',selected?.dataset.qp,false);
       else if(page==='checkpoint'||page==='wait'&&waitingFor==='checkpoint'){vote(false);go('main')}
     }
     QX.manual?.update();
     if(page==='sound'&&sheet.querySelector('.qp-song strong').textContent!==audio.title)go('sound',selected.dataset.qp,false);
     help()
   }
   return {open,manual,configure:padMode=>open(padMode,true),update,key,pad,get active(){return hold},get available(){return available()}}
 }
})();
