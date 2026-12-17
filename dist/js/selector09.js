'use strict';
// Una sola interfaz para ratón, teclado, mando y pantalla táctil.
// El estado de las partidas, las salas y los controles pertenece al juego.
QX.selector09=function({desk,ejecutar,estado,ajustar,efecto,guardar,sonido,quiet,animar}){
const asset=name=>window.PACK?.[name]||name;
const picture=i=>asset('marca/estudio-'+i+'.webp');
const cached=[];
function preload(i){
  const img=new Image();img.src=picture(i);return img
}
const $=id=>desk.querySelector('#'+id);
let serial=0,portrait='',crew;
const icons={
 person:'M15.9 7.2a3.9 3.9 0 1 1-7.8 0 3.9 3.9 0 0 1 7.8 0ZM4.5 20.5v-1a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6v1z',
 duo:'M12.8 7.6a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM2 20v-1a5.5 5.5 0 0 1 5.5-5.5h3.6a5.5 5.5 0 0 1 5.5 5.5v1ZM16 4.2a3.5 3.5 0 0 1 0 6.8m2.5 3a5.6 5.6 0 0 1 3.5 5v1h-2',
 book:'M12 6Q7 3 2 4.6v14Q7 17 12 20q5-3 10-1.4v-14Q17 3 12 6Zm0 0v14M5.5 8.5l3 .5m-3 3 3 .5M18.5 8.5l-3 .5m3 3-3 .5',
 box:'M2.8 7 12 2l9.2 5v10L12 22l-9.2-5zM3 7l9 5 9-5m-9 5v10M7.4 4.5l9.3 5v3.2',
 gear:'M10 2.3h4l.7 2.3L17 5.9l2.4-.6 2 3.4-1.8 1.9v2.8l1.8 1.9-2 3.4-2.4-.6-2.3 1.3-.7 2.3h-4l-.7-2.3L7 18.1l-2.4.6-2-3.4 1.8-1.9v-2.8L2.6 8.7l2-3.4 2.4.6 2.3-1.3Zm5.5 9.7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z',
 scene:'M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm-1 12 5-5 5 5 4-4 6 6M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
 pause:'M6 4h3v16H6zM15 4h3v16h-3z',play:'M6 3l14 9-14 9z',
 check:'M2 13l6 6L22 4',clock:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM12 6v6l4 2',
 pin:'M19.6 10c0 6-7.6 12-7.6 12S4.4 16 4.4 10a7.6 7.6 0 1 1 15.2 0Zm-4.9 0a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 1 1 5.4 0Z',
 back:'M8 4 3 9l5 5M3 9h12a5.5 5.5 0 0 1 0 11H9',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
 restart:'M3 5v6h6m-6 0a9 9 0 1 1 2 7',home:'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
 split:'M2 4h20v14H2zM12 4v14M8 21h8m-4 0v-3M5 11h4m-2-2v4m8-2h4',
 globe:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0Zm-6 0a4 10 0 1 1-8 0 4 10 0 1 1 8 0ZM2 12h20M4 6.5q8 3 16 0M4 17.5q8-3 16 0',
 swap:'M3 7h17l-4-4m5 14H4l4 4',
 plus:'M12 4v16M4 12h16',minus:'M4 12h16',
 calendar:'M4 5h16v16H4zM8 3v5m8-5v5M4 11h16m-12 5h3',
 message:'M3 4h18v13H9l-6 5zM7 9h10M7 13h6',
 speed:'M3 18a10 10 0 1 1 18 0H3Zm9-3 5-6M6 12h1m5-5v1',
 bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
 eye:'M2 12q10-16 20 0-10 16-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 pad:'M7 6h10q3 0 4 6l1 5q0 4-3 3l-4-4H9l-4 4q-3 1-3-3l1-5q1-6 4-6ZM6 11h4m-2-2v4m7-1h.1m2.5-2h.1',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-10q6 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6',
 mouse:'M5.5 9a6.5 6.5 0 0 1 13 0v6a6.5 6.5 0 0 1-13 0zM12 7v3',
 keyboard:'M2 5h20v14H2zM6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8',
 music:'M9 17V6l11-3v11M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm11-3a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM9 10l11-3',
 bell:'M4 18l2-3V9a6 6 0 0 1 12 0v6l2 3ZM10 21h4M12 2v1',
 motion:'M2 8h6m-4 4h3m-5 4h6m14-4a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z'
};
const icon=name=>'<svg viewBox="0 0 24 24" aria-hidden="true" class="ic ic-'+name+'"><path d="'+icons[name]+'"/></svg>';
const esc=s=>String(s).replace(/[&"<>]/g,ch=>({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[ch]));
function revealHero(hero){
  const file=picture(hero)
  if(file===portrait&&crew.childElementCount)return
  portrait=file
  const n=++serial,el=cached[hero].cloneNode()
  el.draggable=false;el.alt=''
  el.className='person p'+hero
  const ready=()=>{
    if(n!==serial||!el.naturalWidth)return
    const previous=crew.lastElementChild
    // Disolver primero la silueta saliente, incluso con cambios rápidos.
    while(crew.childElementCount>1)crew.firstElementChild.remove()
    el.classList.add('qxPose')
    if(!quiet()&&el.animate){
      const visible=previous&&Number(getComputedStyle(previous).opacity)
      if(visible){
        previous.getAnimations().forEach(a=>a.cancel())
        const out=previous.animate([{opacity:visible},{opacity:0}],{duration:93,fill:'forwards',easing:'ease-out'})
        out.onfinish=()=>previous.remove()
      }else previous?.remove()
      crew.append(el)
      el.animate([{opacity:0,transform:'translateX(-46%) scale(.968)'},{opacity:1,transform:'translateX(-50%) scale(1.04)'}],
         {duration:218,delay:visible?75:0,fill:'backwards',easing:'cubic-bezier(.16,.78,.36,1)'})
    }else crew.replaceChildren(el)
  }
  if(el.decode)el.decode().then(ready,()=>{if(el.complete)ready()})
  else el.onload=ready
}

const cycle=(n,total)=>(n+total)%total;
const row=(cmd,label,icon,hint='',value='',change=null)=>({cmd,label,icon,hint,value,change});
const page=(title,hero,rows,more={})=>({title,hero,rows,...more});
const backRow=row('close','Volver','back','Vuelve a la pantalla anterior.');
const profiles={solo:'Teclado',left:'Teclado J1',right:'Teclado J2',pad:'Control'};
const settings=QX.ajustes,body=document.body;
const positions=new Map();
let mode='',sub='',model,index=0,profile='solo',part=0,binding='',newGame='',locked=false,glass=false,pad=false;
let heldCode='',timer,ignorePointer=0,roomStatus='',clockIndex=1;
function slider(name,label,icon){
 const [lo,hi]=settings.limits[name];
 return row(name,label,icon,'Usa izquierda y derecha o toca los signos para ajustar.',settings.levels[name]+'%',d=>{
   settings.levels[name]=Math.max(lo,Math.min(hi,settings.levels[name]+d*5));
   if(!settings.save())say('El navegador no permitió guardar el cambio.');
   sonido.mix()
 })
}
function bind(key){
 const result=settings.assign(profile,binding,key);
 if(result.error){say(result.error+' · Esc para cancelar',0);return}
 binding='';paint(false);
 say(!settings.save()?'No se pudo guardar en este navegador.':result.swapped?'Controles intercambiados':'Asignación guardada');
 efecto('save')
}
function menu(){
 const t=estado(),{practice,save,server,site,day,rules,incidents,difficulty,reverse,coop,shared,ready}=t;
 const branch=QX.sedes[site],plan=branch.planes[day];
 const adjust=(id,name,ic,desc,value)=>row(id,name,ic,desc,value,d=>ajustar(id,d));
 const diff=adjust('level','Dificultad','speed','Ajusta la paciencia de los clientes y el tiempo de atención.',rules.dificultades.find(x=>x.id===difficulty).nombre);
 const cases=adjust('cases16','Incidencias','bolt','Reclamos, errores de etiqueta y cortes de luz.',incidents?'Sí':'No');
 const opts=practice||t.frenzy?[]:[diff,cases];
 const clockValue=rules.velocidadesEnsayo[clockIndex]===1?'Normal':'Medio tiempo';
 const tab=sub||mode;
 switch(tab){
 case 'modes':return page('Menú principal',0,[
   row('single','1 jugador','person','Campaña o Frenesí en solitario.'),
   row('duo19','Dúo','duo','Pantalla dividida, online o por turnos.'),
   row('tutorial','Tutorial','book','Practica con Vero sin reloj, solo o en dúo.'),
   row('bank','Banco libre','box','Visita cualquier sucursal sin guardar progreso.'),
   row('settings','Configuración','gear','Ajusta los controles, el sonido y la interfaz.'),
   row('manual','Ayuda','book','Manual del trabajador · Consulta los procedimientos y los controles.')
 ]);
 case 'single':return page('1 jugador',0,[
   row('solo','Campaña','pin','6 sucursales  ·  42 jornadas'),
   row('rush','Frenesí','bolt','Turno sin cierre. Cada pedido suma 45 segundos.'),backRow
 ]);
 case 'map16':{
   const {index:next,cuenta,terminado}=QX.ruta16.posiciones(save);
   const p=QX.planes[next];
   const rows=QX.sedes.map((s,i)=>{
     if(i===p.sede)return row(save?'resume':'config16',s.nombre,terminado?'check':'pin',
       terminado?'42 jornadas completadas. Ver el balance final.':save?.phase==='balance'?'Continúa al balance para elegir tu mejora.':
       p.titulo+' · '+p.C+' cajas y '+p.E+' envíos.',terminado?'Final':(save?'Seguir · ':'')+'Día '+(next%7+1));
     return row('verSede:'+i,s.nombre,i<p.sede?'check':'lock',
       i<p.sede?'Semana aprobada. Vuelve a recorrerla en Banco libre.':'Completa '+QX.sedes[i-1].nombre+' para abrir esta sucursal.',i<p.sede?'7 de 7':'Semana '+(i+1))
   });
   if(save)rows.push(row('config16','Nueva campaña','restart','Comienza de nuevo en Cordillera.'));
   return page(save?'Campaña · '+cuenta+' / 42':'Campaña',0,rows,{initial:p.sede,id:'campana'})
 }
 case 'branch':{
   const closed=site>QX.planes[QX.ruta16.posiciones(save).index].sede;
   return page(branch.nombre,0,[row('bank','Visita libre','pin','Explora esta sucursal sin cambiar tu campaña.'),backRow],
    {copy:closed?'Completa las siete jornadas de '+QX.sedes[site-1].nombre+' para desbloquear esta sucursal.':branch.detalle})
 }
 case 'solo':return page('Cordillera',0,[
   row('start:'+clockIndex,'Iniciar campaña','play','Crea tu personaje y conoce a Vero en Cordillera.'),
   diff,row('clock','Reloj','clock','Juega a ritmo normal o a la mitad de velocidad.',clockValue,d=>clockIndex=cycle(clockIndex+d,rules.velocidadesEnsayo.length)),
   cases,backRow
 ]);
 case 'duo19':return page(practice?'Práctica en dúo':t.frenzy?'Dúo · Frenesí':'Dúo',1,[
   ...(!practice&&!t.frenzy?[row('rushDuo','Frenesí','bolt','Sobrevivan juntos. Comparten el reloj y el récord.')]:[]),
   row('coop','Jugar online','globe','Crea una sala o entra con un código.'),
   row('config19','Pantalla dividida','split','Dos operadores en el mismo dispositivo.'),
   row('turnos19','Por turnos','swap','Cambia de operador con Tab.'),backRow
 ]);
 case 'config19':{
   const old=!practice&&!t.frenzy&&QX.dividida19.saved();
   return page(t.frenzy?'Frenesí · Pantalla dividida':'Pantalla dividida',1,[
    ...(old?[row('resume19','Continuar','play',QX.fecha(old.s.day))]:[]),
    row('start19',practice?'Iniciar práctica':old?'Nueva partida':'Jugar en dúo','play',QX.tactil?'Cada jugador tiene su joystick. Desliza en tu mitad para mirar.':'J1 usa mouse y teclado. J2 usa teclado o control.'),
    adjust('sides19','Izquierda','swap','Invierte los lados de la pantalla.',reverse?'Jugador 2':'Jugador 1'),
    ...opts,backRow
   ],{old:!!old})
 }
 case 'turnos19':return page(t.frenzy?'Frenesí · Por turnos':'Por turnos',1,[
   ...(!practice&&shared?[row('sharedResume','Continuar','play','Retoma la jornada de esta pestaña.')]:[]),
   row('shared',practice?'Iniciar práctica':'Comenzar','play','Con los paneles cerrados, pulsa Tab para cambiar de operador.'),...opts,backRow
 ]);
 case 'coop':return server?page(t.frenzy?'Frenesí · Online':'Jugar online',1,[
   row('create','Crear sala','plus',t.frenzy?'Compartan un reloj y sumen 45 segundos por pedido.':practice?'Practiquen juntos sin reloj.':'Elige la dificultad antes de crear tu sala.'),
   row('join','Unirme','globe','Escribe los seis caracteres de la invitación.'),...opts,backRow
 ],{code:true,copy:t.destination||undefined,initial:heldCode?1:0}):page('Jugar online',1,[
   row('config19','Pantalla dividida','split','Jueguen juntos en este equipo.'),backRow
 ],{copy:'Para crear o unirte a una sala, abre Q-Express desde el servidor.'});
 case 'room':return page('Sala '+coop,1,[
    row('enterRoom',t.waiting?'Esperando a J'+t.partner:t.frenzy?'Frenesí · Entrar':'Entrar','play',t.frenzy?'La preparación empieza cuando ambos acepten la ficha de Vero.':'El camión llega cuando ambos marcan la entrada en Personal.'),
    row('share','Copiar enlace','globe','Comparte la invitación con tu compañero.'),
    row('exit','Salir de la sala','back','Vuelve al menú principal.')
 ],{copy:ready?'Tu compañero está conectado. Ambos pueden atender y despachar.':'Comparte el código '+coop+' o copia el enlace para invitar al segundo operador.'});
 case 'tutorial':return page('Tutorial',2,[
   row('practice','1 jugador','person','Acompaña a Vero en una ronda sin reloj.'),
   row('practice2','2 jugadores','duo','Aprendan a recibir y entregar pedidos en equipo.'),
   row('introVero','Mensaje de Vero','message','Lee las indicaciones de tu primera jornada.'),backRow
 ]);
 case 'lab16':return page('Banco libre',3,[
   row('visit16:full','Probar jornada','play',plan.titulo+' · '+plan.C+' cajas y '+plan.E+' envíos.'),
   adjust('sede16','Sucursal','pin',branch.titulo,branch.nombre),
   adjust('dia16','Día','calendar',plan.titulo+' · '+plan.C+' cajas y '+plan.E+' envíos.',(day+1)+' de 7'),
   row('visit16:tour','Recorrido libre','eye','Explora la sucursal sin clientes ni reloj.'),
   row('patioCarga','Patio lateral','box','Recorre el pasillo y carga el camión de Cordillera.'),
   row('blackout','Corte de luz','bolt','Ensaya la reposición de energía en Cordillera.'),
   row('extras','Más pruebas','box','Incidencias, librería, objetos y final.')
 ]);
 case 'blackout':return page('Corte de luz',3,[
   row('corte22','1 jugador','person','Repara los tableros de la sucursal.'),
   row('corteDuo22','Pantalla dividida','split','Coordinen las palancas desde ambos pisos.'),backRow
 ]);
 case 'extras':return page('Más pruebas',3,[
   cases,row('libreria18','Librería','book','Visita la librería de '+branch.nombre+'.'),
   row('sandbox','Objetos','box','Prueba las interacciones del banco de objetos.'),
   row('verFinal','Ver final','eye','Reproduce el desenlace sin cambiar tu campaña.'),backRow
 ]);
 case 'settings':return page('Configuración',4,[
   row('controls','Controles','pad','Ajusta la sensibilidad y personaliza las teclas.'),
   row('audio','Sonido','sound','Elige una canción y ajusta los volúmenes.'),
   row('interface','Interfaz','eye','Muestra u oculta el marcador del objetivo.'),
   row('motion','Movimiento','motion','Cambia la intensidad de las animaciones del menú.',quiet()?'Reducido':'Normal',()=>animar(!quiet())),backRow
 ]);
 case 'interface':return page('Interfaz',4,[
   {...row('hideHints','Esconder ayudas','eye','Oculta la flecha, el nombre del objetivo y la distancia.',settings.ui.hideHints?'Sí':'No',()=>{
     settings.ui.hideHints=!settings.ui.hideHints;
     if(!settings.save())say('Sin almacenamiento · Solo esta sesión')
   }),detail:'(para jugadores avanzados)'},backRow
 ]);
 case 'controls':return page('Controles',4,[
   slider('mouse','Mouse','mouse'),slider('stick','Control','pad'),
   row('profiles','Asignar teclas','keyboard','Configura cada teclado o el control.'),backRow
 ]);
 case 'profiles':return page('Asignación',4,[...Object.entries(profiles).map(([id,name])=>
   row('perfil:'+id,name,id==='pad'?'pad':'keyboard',id==='solo'?'1 jugador y online.':id==='pad'?'Asigna los botones del control.':'Pantalla dividida · '+name)),backRow]);
 case 'bindings':{
   const keys=Object.keys(settings.profiles[profile]),total=Math.ceil(keys.length/4);
   const rows=keys.slice(part*4,part*4+4).map(k=>row('bind:'+k,settings.labels[k].split(' / ')[0].split(' (')[0],
      profile==='pad'?'pad':'keyboard','Pulsa para reasignar este control.',binding===k?'…':settings.display(settings.profiles[profile][k])));
   return page(profiles[profile],4,[...rows,
     row('pagina','Página','book','Recorre las asignaciones de este dispositivo.',(part+1)+' / '+total,d=>{part=cycle(part+d,total);index=Math.min(4,keys.length-part*4)}),
     row('reset','Restablecer','restart','Recupera los controles originales.')])
 }
 case 'reset':return page('Restablecer',4,[row('close','Cancelar','back','Conserva los controles.'),row('resetOk','Restablecer','restart','Recupera los controles originales.')],
   {copy:profile==='pad'||profile==='solo'?'¿Volver a la asignación original de este dispositivo?':'¿Restablecer ambos teclados de pantalla dividida?'});
 case 'audio':return page('Sonido',4,[
   row('songs','Cambiar pista','music',sonido.title,(sonido.index+1)+' / '+sonido.count),
   slider('master','General','sound'),slider('music','Música','music'),slider('effects','Efectos','box'),slider('alerts','Avisos','bell'),
   row('mute',sonido.muted?'Activar sonido':'Silenciar todo',sonido.muted?'sound':'mute','Activa o silencia todos los sonidos.')
 ]);
 case 'songs':return page('Música',4,[
   row('musicOn',sonido.enabled&&!sonido.muted?'Pausar música':'Activar música',sonido.enabled&&!sonido.muted?'pause':'play',sonido.title),
   row('nextSong','Siguiente pista','music','Reproduce la siguiente canción.'),
   row('prevSong','Pista anterior','music','Reproduce la canción anterior.'),backRow
 ],{copy:sonido.title});
 case 'confirm':return page('Nueva partida',mode==='solo'?0:1,[
   row('close','Cancelar','back','Conserva tu partida.'),row('replace','Comenzar','restart','Reemplaza la partida guardada en este modo.')
 ],{copy:'Ya hay una partida guardada en este modo. ¿Quieres reemplazarla?'});
 }
}


function say(msg,ms=2200){
 const el=$('avisoBandas');if(!el)return;
 clearTimeout(timer);el.textContent=msg;el.classList.toggle('shown',!!msg);
 if(ms)timer=setTimeout(()=>el.classList.remove('shown'),ms)
}
const id=()=>sub||mode;
const selected=()=>model.rows[index];
function controls(){
 const isHome=id()==='modes',el=$('pieBandas');
 if(!el)return;
 el.innerHTML='<div class="instructions">'+
  '<span class="instruction choose"><kbd>↑</kbd><kbd>↓</kbd><span>Elegir</span></span>'+
  '<span class="instruction accept"><kbd>'+(pad?'A':'Enter')+'</kbd><span>Confirmar</span></span>'+
  '<button id="atrasBandas" class="instruction" data-c="atras" aria-keyshortcuts="Escape"><kbd>'+(pad?'B':'Esc')+'</kbd><span>'+(isHome?'Portada':mode==='room'?'Salir':'Volver')+'</span></button></div>'+
  '<button class="instruction" id="verVitrina" data-c="vitrina" aria-keyshortcuts="F" aria-pressed="'+glass+'">'+icon('scene')+'<span>'+(glass?'Ver menú':'Ver vitrina')+'</span></button>'
}
function select(i,focus=false,force=false){
 if(i<0||i>=model.rows.length||!force&&(binding||locked||glass))return;
 const changed=index!==i;
 index=i;positions.set(id(),i);
 let active;
 desk.querySelectorAll('.rows .line').forEach((el,j)=>{
   const cmd=el.querySelector('.command');
   el.classList.toggle('on',i===j);
   cmd.setAttribute('aria-current',i===j);cmd.tabIndex=i===j?0:-1;
   if(i===j)active=cmd
 });
 if(focus&&active!==document.activeElement)active.focus({preventScroll:true});
 if(!changed&&!force)return;
 if(changed&&!force)efecto('select');
 const help=desk.querySelector('.hint');help.textContent=selected().hint;
 if(!quiet()&&help.animate)help.animate([{opacity:.22,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:155});
 revealHero(id()==='modes'?(selected().cmd==='manual'?1:i):model.hero);
 $('spokenBandas').textContent=[model.title,selected().label,selected().detail,selected().value,selected().hint].filter(Boolean).join('. ')
}
function markup(r,i){
 const label=esc(r.label),cmd=esc(r.cmd),value=r.value?'<span class="val">'+esc(r.value)+'</span>':'';
 const detail=r.detail?'<small>'+esc(r.detail)+'</small>':'';
 const change=(n,k,name)=>'<button type="button" data-delta="'+n+'" tabindex="-1" aria-label="'+name+' '+label+'">'+icon(k)+'</button>';
 const buttons=r.change?'<span class="adjust">'+change(-1,'minus','Disminuir')+value+change(1,'plus','Aumentar')+'</span>':'';
 const long=r.label.length>=15&&id()!=='modes'?' long':'';
 return '<div class="line'+(r.change?' changeable':'')+(r.value?' valued':'')+'" data-item="'+i+'">'+
  '<button type="button" class="command" aria-label="'+label+(r.detail?' '+esc(r.detail):'')+(value?' · '+esc(r.value):'')+'" data-c="'+cmd+'">'+
  icon(r.icon)+'<span class="word'+long+'">'+label+detail+'</span>'+(r.change?'':value)+'</button>'+buttons+'</div>'
}
function paint(fade=true){
 if(!mode||mode==='menu')return;
 const first=!$('stage'),before=$('joinCode');
 if(before)heldCode=before.value;
 model=menu();
 if(!model)return;
 index=Math.min(positions.get(id())??model.initial??0,model.rows.length-1);
 if(first){
   const flecks=Array.from({length:28},(_,i)=>'<i style="left:'+((37*i)%100)+'%;top:'+((61*i)%100)+'%;animation-delay:-'+i*.71+'s;animation-duration:'+(7+i%8)+'s"></i>').join('');
   desk.innerHTML='<div class="shadow"></div><div id="flecks" aria-hidden="true">'+flecks+'</div><div id="crew" aria-hidden="true"></div><div id="shade"></div>'+
    '<main id="stage" aria-label="Q-Express"><section class="bands shell"><img class="logo" src="'+asset('marca/logo_inverso.svg')+'" alt="Q-Express" draggable="false">'+
    '<div class="kicker"><i></i><h1></h1><b></b></div><div class="deck"></div><div class="hint"></div></section></main>'+
    '<footer id="pieBandas"></footer><div role="status" id="avisoBandas"></div><div id="spokenBandas" class="sr" aria-live="polite"></div>';
   crew=$('crew')
 }
 desk.classList.toggle('still',quiet());
 body.classList.toggle('qxQuieto',quiet());
 const code=model.code?'<label class="code">Código de sala<input id="joinCode" type="text" inputmode="text" value="'+esc(heldCode)+'" maxlength="6" placeholder="······" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>':'';
 const text=model.copy?'<div class="copy">'+esc(model.copy)+'</div>':'';
 desk.querySelector('h1').textContent=model.title;
 const deck=desk.querySelector('.deck'),old=deck.querySelector('.rows');
 const keepFocus=old?.contains(document.activeElement)&&!before;
 const pageId=model.id||(id()==='modes'?'home':id());
 deck.innerHTML='<div class="rows" role="group" aria-label="'+esc(model.title)+'" data-page="'+pageId+'" data-size="'+model.rows.length+'">'+text+code+model.rows.map(markup).join('')+'</div>';
 if(old&&fade&&!quiet()&&old.animate){
   const ghost=old;
   ghost.className='outgoing';ghost.inert=true;ghost.setAttribute('aria-hidden','true');
   ghost.querySelectorAll('[data-c],[id]').forEach(el=>{el.removeAttribute('data-c');el.removeAttribute('id')});
   deck.append(ghost);
   const out=ghost.animate([{opacity:1,filter:'blur(0)'},{opacity:0,filter:'blur(3px)'}],{duration:115,fill:'both'});
   out.finished.then(()=>ghost.remove(),()=>ghost.remove());
   deck.firstElementChild.animate([{opacity:0,filter:'blur(3px)'},{opacity:1,filter:'blur(0)'}],{duration:155,delay:82,fill:'backwards'})
 }
 controls();select(index,!!keepFocus,true);
 if(fade)ignorePointer=performance.now()+175;
 if(model.code){
   const input=$('joinCode');
   input.oninput=()=>{input.value=heldCode=input.value.toUpperCase().replace(/[^A-Z2-9]/g,'').slice(0,6);select(1)};
   input.onfocus=()=>select(1)
 }
 const {warning}=estado();if(warning)say(warning,4500)
}
function show(next){
 if(creador&&next===mode)return;
 const t=estado(),changed=next!==mode;
 if(next==='room'&&!changed&&roomStatus===t.ready+'-'+t.waiting)return;
 roomStatus=t.ready+'-'+t.waiting;
 if(changed){
   if(next==='coop'){heldCode=t.code||'';positions.delete('coop')}
   if(next==='modes'&&mode==='menu')pad=t.pad;
   if(next==='map16')positions.delete('map16');
   if(next==='menu')positions.clear();
   mode=next;sub='';binding='';glass=false;say('')
 }
 desk.className='qxBandas '+mode;
 desk.dataset.view=mode==='menu'?'title':'bands';
 body.classList.add('qxFrente');body.classList.toggle('qxVidrio',mode!=='menu'&&!glass);
 body.classList.toggle('qxQuieto',quiet());desk.classList.toggle('still',quiet());
 if(!cached.length)for(let j=0;j<5;j++)cached.push(preload(j));
 if(mode==='menu'){
   serial++;portrait='';crew=null;
   desk.innerHTML='<div class="shadow"></div><div id="shade"></div>'+
    '<button type="button" data-c="begin" class="start" aria-label="Q-Express. Presiona una tecla para comenzar"><span>Presiona una tecla para comenzar</span></button>';
   return
 }
 paint(changed)
}
function hide(){
 if(!mode)return;
 cerrarCreador();
 clearTimeout(timer);serial++;portrait='';crew=null;mode=sub=binding='';glass=false;
 cached.length=0;
 body.classList.remove('qxVidrio','qxFrente','qxQuieto');
 desk.classList.remove('qxBandas','moving','same','still');delete desk.dataset.view;
 desk.replaceChildren()
}
function open(p){
 sub=p;say('');paint()
}
function vitrina(){
 if(binding||locked||mode==='menu')return;
 glass=!glass;
 desk.classList.toggle('same',glass);body.classList.toggle('qxVidrio',!glass);
 $('stage').inert=glass;
 controls();efecto('key');say('');
 if(glass)$('verVitrina').focus({preventScroll:true})
}
function back(){
 if(locked)return;
 if(glass)return vitrina();
 if(binding){binding='';say('');paint(false);return}
 efecto('key');
 if(sub){
   const prev={bindings:'profiles',reset:'bindings',profiles:'controls',controls:'settings',audio:'settings',interface:'settings',songs:'audio'};
   return open(prev[sub]||'')
 }
 ejecutar(({modes:'portada',map16:'single',single:'toModes',lab16:'toModes',solo:'solo',room:'exit'})[mode]||'close')
}
if(sonido)sonido.onAdvance=()=>{
 if(id()==='songs'||id()==='audio')paint(false)
};
function song(dir){
 if(dir)sonido.next(dir);
 const on=!!dir||!sonido.enabled||sonido.muted;
 if(on){sonido.mute(false);guardar('mute',false)}
 sonido.music(on);guardar('noMusic',!on);
 sonido.start();ajustar('audio');paint(false)
}
let creador;
function cerrarCreador(){
 if(!creador)return;
 creador.cerrar();creador=null;
 desk.classList.remove('qxPersonaje');desk.replaceChildren()
}
async function start(cmd,ficha){
 if(locked)return;
 if(cmd.startsWith('start:')){
   // No tocar el progreso ni el reloj de la campaña hasta confirmar el personaje.
   serial++;portrait='';crew=null;
   body.classList.remove('qxVidrio','qxFrente');
   desk.className='qxPersonaje';desk.dataset.view='personaje';
   creador=QX.creador({desk,quiet,efecto,asset,
     volver(){cerrarCreador();show('solo')},
     aceptar:perfil=>start('bienvenida:'+cmd.split(':')[1],perfil)
   });
   return
 }
 locked=true;
 const layer=document.getElementById('curtain12'),fade=!quiet()&&layer?.animate;
 let out,reveal;
 try{
   // Las otras sedes y la pantalla dividida cargan su propio documento.
   if(['resume','practice','shared','sharedResume','enterRoom','create','join'].includes(cmd.split(':')[0]))
     return await QX.carga.durante(()=>ejecutar(cmd,ficha),true);
   layer.textContent='';layer.style.pointerEvents='auto';
   if(fade){
     out=layer.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-in',fill:'forwards'});
     await out.finished.catch(()=>{})
   }else layer.style.opacity='1';
   await ejecutar(cmd,ficha);
   if(estado().relocating)return;
   if(fade){
     reveal=layer.animate([{opacity:1},{opacity:0}],{duration:460,delay:110,easing:'ease-out',fill:'both'});
     await reveal.finished.catch(()=>{})
   }
 }finally{
   out?.cancel();reveal?.cancel();locked=false;
   if(!estado().relocating){layer.style.opacity='';layer.style.pointerEvents=''}
 }
}
function tieneFicha(cmd){
 return estado().frenzy&&['shared','start19','enterRoom'].includes(cmd)
}
function choose(i,dir=0){
 if(locked||binding||glass||!model.rows[i])return;
 select(i);
 const r=selected(),cmd=r.cmd,[action,value]=cmd.split(':');
 efecto(r.change?'key':'select');
 if(r.change){r.change(dir||1);positions.set(id(),index);paint(false);return}
 if(cmd==='manual')return QX.manual.open({fx:efecto,pad,quiet:quiet()});
 if(cmd==='close')return back();
 if(['settings','controls','profiles','reset','songs','audio','interface','extras','blackout'].includes(cmd))return open(cmd);
 if(action==='perfil'){part=0;profile=value;positions.delete('bindings');return open('bindings')}
 if(action==='bind'){
   binding=value;paint(false);
   say(profile==='pad'?'Pulsa un botón · Start para cancelar':'Pulsa una tecla · Esc para cancelar',0);return
 }
 if(cmd==='resetOk'){
   settings.restore(profile);const ok=settings.save();
   back();say(ok?'Controles originales restaurados':'No se pudo guardar el cambio.');return
 }
 if(cmd==='mute'){
   sonido.mute(!sonido.muted);guardar('mute',sonido.muted);
   sonido.start();ajustar('audio');paint(false);return
 }
 if(['musicOn','nextSong','prevSong'].includes(cmd))return song(cmd==='nextSong'?1:cmd==='prevSong'?-1:0);
 if(action==='verSede'){ajustar('branch',+value);return open('branch')}
 if(action==='join'&&!/^[A-Z2-9]{6}$/.test(heldCode)){
   say('Ingresa los seis caracteres del código.');$('joinCode')?.focus();return
 }
 if((action==='start'&&estado().save)||(action==='shared'&&estado().shared&&!estado().practice)||(action==='start19'&&model.old)){
   newGame=cmd;positions.delete('confirm');return open('confirm')
 }
 if(cmd==='replace'){sub='';return start(newGame)}
 if(tieneFicha(cmd))return ejecutar(cmd);
 if(['start','resume','shared','sharedResume','practice','create','join','start19','resume19','visit16','corte22','corteDuo22','patioCarga','sandbox','verFinal','libreria18','enterRoom'].includes(action))return start(cmd);
 ejecutar(cmd)
}
function key(e){
 const k=e.code;
 if(locked){e.preventDefault();return true}
 if(!mode||mode==='menu')return false;
 if(creador){creador.tecla(e);return true}
 if(e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return true;
 const fromPad=!e.isTrusted&&estado().pad;
 if(pad!==fromPad){pad=fromPad;controls()}
 if(e.repeat&&(binding||!k.startsWith('Arrow'))){e.preventDefault();return true}
 if(binding){e.preventDefault();if(k==='Escape')back();else if(profile!=='pad')bind(k);return true}
 if(glass){if(k!=='Tab'){e.preventDefault();vitrina()}return true}
 if(e.target.id==='joinCode'){
   if(k==='Enter'||k==='NumpadEnter'){e.preventDefault();choose(1)}
   if(k==='Escape'||k==='ArrowDown'){e.preventDefault();e.target.blur();select(1,true)}
   return true
 }
 if(k==='Tab'){
   if(id()==='modes'&&!e.shiftKey&&!e.target.closest?.('button')){e.preventDefault();select(4,true)}
   return true
 }
 e.preventDefault();
 if(k==='Escape'||k==='Backspace')back();
 else if(k==='KeyF')vitrina();
 else if(k==='KeyM')song(e.shiftKey?1:0);
 else if(id()==='modes'&&/^Digit[1-6]$/.test(k))choose(+k.slice(-1)-1);
 else if(['ArrowUp','ArrowDown','KeyW','KeyS','ArrowLeft','ArrowRight','KeyA','KeyD'].includes(k)){
   const d=['ArrowUp','ArrowLeft','KeyW','KeyA'].includes(k)?-1:1;
   if(selected().change&&['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(k))choose(index,d);
   else select(cycle(index+d,model.rows.length),true)
 }else if(['Enter','NumpadEnter','KeyE','Space'].includes(k)){
    if(e.target.id==='atrasBandas')back();
    else if(e.target.id==='verVitrina')vitrina();
    else choose(index)
 }
 return true
}
function pointer(e){
 if(!mode||mode==='menu')return false;
 if(locked||estado().busy)return true;
 if(creador){creador.pulsar(e);return true}
 const btn=e.target.closest('button');
 if(!btn||btn.closest('.outgoing'))return true;
 if(binding){back();return true}
 if(btn.id==='atrasBandas')back();
 else if(btn.id==='verVitrina')vitrina();
 else if(btn.closest('.rows'))choose(+btn.closest('.line').dataset.item,+btn.dataset.delta||0);
 return true
}
desk.addEventListener('pointermove',e=>{
 if(creador||!mode||mode==='menu'||e.pointerType!=='mouse'||performance.now()<ignorePointer)return;
 if(pad){pad=false;controls()}
 const line=e.target.closest('.rows .line');
 if(line&&+line.dataset.item!==index)select(+line.dataset.item)
});
desk.addEventListener('focusin',e=>{
 if(!mode||mode==='menu')return;
 const line=e.target.closest('.rows .line');
 if(line&&+line.dataset.item!==index)select(+line.dataset.item)
});
function capturePad(button){
 if(!binding)return false;
 if(button===9||profile!=='pad'&&button===1)back();
 else if(button>=0&&profile==='pad')bind(button);
 return true
}
return {show,hide,key,pointer,capturePad,get creador(){return creador},get active(){return !!mode},get locked(){return locked}};
};
