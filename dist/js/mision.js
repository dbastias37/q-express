QX.misionUI=function({O,sim,avisar,clear,draw,basic,config,words,coarse,params,foley,soundscape}){
 const $=id=>document.getElementById(id),hud=$('hud'),a=sim.player,icon=basic.icon,r=config.reglas,u=words.interfaz;
 const seat=window.QXLocal19;
 let reverse19=false;
 const scenes=Object.fromEntries(words.escenas.map(v=>[v.id,v]));
 const fmt=n=>String(n).padStart(2,'0'),clock=v=>fmt(Math.floor(v/60000))+':'+fmt(Math.floor(v/1000)%60);
 const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 const line=(id,p={})=>scenes[id].paginas[0].replace(/\{(\w+)\}/g,(_,k)=>p[k]??'');
 const floor=p=>p.y>2.1?'2.º piso':'1.er piso';
 const btn=(code,text,cl='',off=false)=>'<button type="button" class="'+cl+'" data-c="'+code+'" '+(off?'disabled':'')+'>'+text+'</button>';
 const portrait=h=>'<div class="foto '+h+'" aria-label="Retrato de Vero"></div>';
 const getPref=key=>{try{return localStorage.getItem('qx3:'+key)==='1'}catch{return false}};
 const savePref=(k,v)=>{try{localStorage.setItem('qx3:'+k,v?'1':'0')}catch{}};
 let s,me,D=false,i=0,mode='',win=0,zoom=0,camera=null,prev='',pages=[],page=0,revealed=0,after,skip=false;
 let muted=getPref('mute'),instant=getPref('fast'),audio,events=new Set(),acted=false,server=false,netError=false,help=true;
 let lastSound=0,prevHelp='',helper='',prevTilt=0,dest=-1,busy=false,lobbyCode='',warning='',tv='';
 // mode y win indican dónde está el jugador. Cambiar de aplicación no mueve su cámara.
 let desktop=null;
 let weight='',soloSpeed=.5,replay=false,changingDay=false,receiptCode='',restShown=false;
 const trained=()=>getPref('soloRound11');
 const soloSaved=()=>connection.saved&&connection.saved!=='end';
 let pick16=0,day16=0,inc16=true,fachadaHasta=0;
 const omitirFachada=()=>{fachadaHasta=0};
 window.addEventListener?.('pointerdown',omitirFachada,true);window.addEventListener?.('keydown',omitirFachada,true);
 const link16=params=>{const url=new URL(location.href);url.search=new URLSearchParams(params);if(url.href===location.href)location.reload();else location.href=url.href};
 const entrar16=(day,tour=false,casos=inc16)=>link16({sede:Math.floor(day/7),visita:day,modo:tour?'tour':'full',casos:Number(casos),nivel:difficulty});
 const badge16=()=>s.camp?QX.fecha(s.day):'Día '+(s.day+1)+' · '+s.name;
 const header16=()=>{
   if(!s?.camp)return;
   const p=s.camp,local=QX.local;
   if(s.mejorando)stamp('Repetición · Solo medalla',badge16());
   else if(s.test)stamp('Prueba · Sin progreso',badge16()+' · '+(s.test.tour?'Sin reloj':p.titulo));
   else if(s.phase==='prep'&&!me.punched){
     const once='vero16-'+(p.dia===1?'s'+p.sede:'R');
     let msg=p.titulo+' · '+p.C+' cajas y '+p.E+' envíos';
     if((p.dia===1&&p.sede||p.i===3&&s.cases?.R)&&!getPref(once)){
       msg='Vero · '+(p.i===3?'Marca Revisar, mira el sello de origen y compara en D1.':p.sede===1?'¡Pasaste la semana de prueba! Aquí la '+QX.numero(5)+' también atiende retiros.':p.sede===2?'Norte y Sur se conectan por el pasillo del fondo. Prueba la 02.':p.sede===3?'Aquí bajan todos juntos. Abre retiros en la 02.':p.sede===4?'Hoy nos guiamos por los muelles. Fíjate en el número de cada uno.':'Llegaste a la Gran Central. Sigue las flechas hasta A4.');
       savePref(once,true)
     }
     if(p.dia===1&&p.sede)try{
       if(sessionStorage.getItem('qx16:llegada')===String(s.day)){
         sessionStorage.removeItem('qx16:llegada');
         if(!quietMotion)fachadaHasta=performance.now()+3300
       }
     }catch{}
     stamp(badge16(),msg);stampUntil=performance.now()+4400
   }
 };
 const incButton=()=>btn('cases16',inc16?'✓ Incidencias activadas':'○ Incidencias desactivadas','quiet');
 const touring=()=>s?.one&&s.practice;
 const selectedBoth=()=>s?.samples?.ocho!=null&&s?.samples?.dopamine!=null;
 const showCoach=()=>help&&s?.practice;
 let difficulty='normal',musicOn=!getPref('noMusic');
 const level=()=>QX.nivel10(r,s?.difficulty||difficulty);
 const fx=name=>{if(!muted&&name)soundscape?.fx(name)};
 const rating=()=>s.rating==null?'—':s.rating.toFixed(1).replace('.',',');
 function levels(){
   const d=level();
   return '<fieldset class="choose10"><legend>Dificultad</legend><div>'+r.dificultades.map(t=>'<button type="button" data-c="level:'+t.id+'" aria-pressed="'+(t.id===d.id)+'">'+t.nombre+'</button>').join('')+'</div><small>'+'Día 1 · 3 retiros y 2 envíos · '+clock(d.duracionAtencionS*1000)+' de atención'+'</small></fieldset>'
 }
 function playlist(){
   return '<section class="album10"><small>AMBIENT &nbsp; / &nbsp; '+(1+(soundscape?.index||0))+' DE '+(soundscape?.count||1)+'</small><strong>'+esc(soundscape?.title)+'</strong><div class="row">'+btn('music',musicOn?'Pausar música':'Activar música')+btn('track','Siguiente pista ›')+btn('mute',muted?'Activar sonido':'Silenciar todo')+'</div></section>'
 }
 const projections=QX.proyectar(O,sim,r);
 document.body.classList.add('mission');if(coarse)document.body.classList.add('touch03');
 $('bank').hidden=true;$('right').hidden=true;
 $('game').insertAdjacentHTML('beforeend','<div id="desk03" hidden></div><div id="stamp04" hidden role="status"></div><div id="beacon04" hidden aria-hidden="true"><div><span id="point04"></span><svg viewBox="0 0 40 34"><path d="M3 11 14 11 14 2 26 2 26 11 37 11 20 30Z" stroke-linejoin="round"/></svg></div></div><div id="ui03"></div><div id="critical"></div><div id="offline03" hidden>Se perdió la conexión. Reconectando a la sala…</div>');
 const marcador=QX.marcadorHUD?.($('game'),r);
 const desk=$('desk03'),ui=$('ui03'),critical=$('critical');
 QX.enlazarTerminal10?.(desk);
 const portal=QX.intranet21?.({state:()=>s,desk,send,esc,btn,render,config,station:()=>win?'pc'+win:'pc'});
 const connection=seat?seat.link(sim,receive):QX.conexion({sim,config,onView:receive,onDisconnect(v){netError=v;$('offline03').hidden=!v;clear()},onError(msg){warning=msg;open('offline')}});
 function beep(n=1,hz=900,volume=.035,len=.115,world=null,wave='sine'){
   if(muted)return;
   try{
    audio=audio||new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{});
    for(let k=0;k<n;k++){
      const v=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+k*(len+.073);
      v.type=wave;v.frequency.value=hz;v.connect(gain);let output=gain,amp=volume;
      if(world){
        const dx=world.x-a.x,dz=world.z-a.z,d=Math.hypot(dx,dz,world.y-a.y-1.62)||1;
        const pan=audio.createStereoPanner();pan.pan.value=(dx*Math.cos(a.yaw)-dz*Math.sin(a.yaw))/d;
        gain.connect(pan);output=pan;amp/=1+d*.153
      }
      output.connect(soundscape?.output?.(audio,'alerts')??audio.destination);gain.gain.setValueAtTime(.00001,t);
      gain.gain.exponentialRampToValueAtTime(amp,t+.007);gain.gain.exponentialRampToValueAtTime(.00001,t+len);v.start(t);v.stop(t+len+.01)
    }
   }catch{}
 }
 const electricity=QX.corteUI?.({sim,O,send,clear,beep,fx,hud,seat,close,mode:()=>mode,coarse});
 electricity?.bind(w=>open(w?'win':'pc',w));
 const beacon=$('beacon04'),quietMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
 let cinema=0,selected=0,tip=null,elapsed=0,prevCaption='',lastStage='';
 const front=()=>!s&&['menu','modes','solo','coop','duo19','config19','turnos19','tutorial','story','map16','lab16'].includes(mode);
 let starting=false;
 async function playIntro(){
   if(starting||mode!=='menu')return;
   fx('confirm');
   const fade=$('curtain12');
   if(!fade?.animate){open('modes');return}
   // La tecla que abre el selector no debe confirmar también el primer modo.
   starting=true;fade.textContent='';fade.style.pointerEvents='auto';
   const cover=fade.animate([{opacity:0},{opacity:1}],
     {duration:quietMotion?0:260,easing:'ease-in',fill:'forwards'});
   let reveal;
   try{
     await cover.finished.catch(()=>{});
     if(mode==='menu')open('modes');
     reveal=fade.animate([{opacity:1},{opacity:0}],
       {duration:quietMotion?0:300,delay:quietMotion?60:105,easing:'ease-out',fill:'both'});
     await reveal.finished.catch(()=>{});
   }finally{
     cover.cancel();reveal?.cancel();fade.style.pointerEvents='';starting=false
   }
 }
 const paths=[['solo','1 jugador','Campaña individual'],['duo19','Dúo','Online o pantalla dividida'],['tutorial','Tutorial','1 o 2 jugadores']];
 let trainingRoom=params?.get?.('tutorial')==='2';
 function options(){return QX.selector09(paths,selected,coarse)}
 function select(n){
   if(n===selected)return;
   selected=(n+paths.length)%paths.length;beep(1,560+selected*60,.019,.06);
   desk.querySelectorAll('.route04 button').forEach((b,j)=>{
     b.classList.toggle('selected04',j===selected);
     b.setAttribute('aria-current',j===selected?'true':'false')
   })
 }
 desk.onfocusin=e=>{if(mode==='modes'){const n=paths.findIndex(x=>x[0]===e.target.dataset?.c);if(n>=0)select(n)}};
 desk.onpointerover=e=>{if(mode==='modes'){let k=e.target.closest('button')?.dataset.c,n=paths.findIndex(x=>x[0]===k);if(n>=0)select(n)}};
 // Reservamos las líneas completas antes de revelar la primera letra.
 // El reloj de cada pista sobrevive al redibujado del HUD y sus contadores.
 const inks={};
 function ink(id,text){
   return '<span id="'+id+'" class="ink09" aria-label="'+esc(text)+'"><span aria-hidden="true"></span><span aria-hidden="true" style="visibility:hidden">'+esc(text)+'</span></span>'
 }
 function paragraph(){
   const reserve=pages.map(v=>'<span aria-hidden="true" class="measure09" data-paragraph="'+esc(v.text)+'"></span>').join('');
   return '<p class="page09" data-c="next">'+reserve+ink('speech',pages[page].text)+'</p>'
 }
 function paintInk(id,text,n){
   const el=$(id);if(!el?.firstElementChild)return;
   const count=Math.min(text.length,Math.max(1,Math.floor(n)));
   if(el._shown===count)return;
   if(!instant&&count>1&&count<text.length&&performance.now()-lastSound>44){
     fx('type');lastSound=performance.now()
   }
   el._shown=count;
   el.firstElementChild.textContent=text.slice(0,count);
   el.lastElementChild.textContent=text.slice(count)
 }
 function guideInk(id,text){
   const last=inks[id];
   const start=last?.text===text?last.start:performance.now();
   inks[id]={text,start};tickInk(id)
 }
 function tickInk(id){
   const job=inks[id];if(!job)return;
   const n=(instant||quietMotion)?job.text.length:(performance.now()-job.start)*.052+1;
   paintInk(id,job.text,n);job.done=n>=job.text.length
 }
 function radio(){
   return '<article class="rec04"><header><span class="pulse04"></span> MENSAJE DE VERO <small>06:58</small></header><h2 class="caller07">'+portrait(page===1?'alerta':page===4?'complice':'atenta')+'Verónica Soto</h2><div class="wav04" aria-hidden="true">'+Array.from({length:47},(_,n)=>'<i style="--h:'+Math.round(20+68*Math.abs(Math.sin(n*.39)*Math.cos(n*.16)))+'%;--i:'+n+'"></i>').join('')+'</div>'+paragraph()+'<div class="track04">'+pages.map((v,j)=>'<i class="'+(j<=page?'read':'')+'"></i>').join('')+'</div></article><footer>'+btn('skip','Omitir mensaje')+btn('mute',muted?'Activar sonido':'Silenciar')+'<button id="next03" data-c="next">Siguiente</button></footer>'
 }
 function showPoint(view){
   const box=!mode&&s?.players[s.i]?.plan&&s.boxes.find(b=>b.id===s.players[s.i].plan);
   const zone=box&&QX.mejoras.plan(s,a,box.sku).target;
   const t=QX.energia?.off(s)&&!mode?QX.rumbo(tip,a):zone?{...zone,y:zone.y+.15,label:QX.mejoras.catalog[box.sku].zone}:(!mode&&!netError&&help&&s&&['prep','live','close'].includes(s.phase))?QX.rumbo(tip,a):null;
   // Al apuntar a una muestra válida, la ficha del artículo sustituye la flecha del local.
   const shopping=touring()&&(tip?.target==='ocho'||tip?.target==='dopamine');
   const hasChoice=shopping&&a.z< -15.55&&(a.x<11.32)===(tip.target==='dopamine')&&QX.tienda.aim(sim,a)!=null;
   const handsOn=tip?.packing&&QX.accion03(sim,s,send,open)?.kind===tip.target;
   beacon.hidden=!t||hasChoice||handsOn;if(beacon.hidden)return;
   const {x,y,d,dir}=QX.proyectarPista(t,view,window.innerWidth,window.innerHeight);
   beacon.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';
   beacon.style.setProperty('--shift',Math.max(-x+Math.min(145,window.innerWidth*.43),Math.min(0,window.innerWidth-x-Math.min(145,window.innerWidth*.43)))+'px');
   const caption=t.label+(t.piso?' · '+t.piso:'')+' · '+(d<2.5?d.toFixed(1).replace('.',','):Math.round(d))+' m';
   if(caption!==prevCaption){prevCaption=caption;$('point04').textContent=caption}
   const cls=dir||((y<85||y<window.innerHeight*.21&&x<340)?'below10':'');
   if(beacon.className!==cls)beacon.className=cls
 }
 function lesson(){
   if(!s.practice)return '';
   if(s.one){
     const n=s.phase==='prep'?1:!s.order||!s.stats.delivered&&!s.list.length?2:!s.stats.delivered?3:
       !selectedBoth()?4:!s.sent||s.differences.length?5:s.phase==='close'?7:6;
     return n+'/7 · '
   }
   const n=s.phase==='prep'?0:!s.order?1:!s.delivered?2:!s.sent||s.differences.length?3:s.phase==='close'?7:!s.admission?6:s.list.some(o=>o.type==='retiro')?4:5;
   return (n+1)+'/8 · '
 }
 function tourCards(){
   const card=(id,name,desc)=>'<div class="stop11 '+(id!=null?'checked11':'')+'"><span>'+(id!=null?'✓':'')+'</span><div><strong>'+name+'</strong><small>'+esc(id!=null?QX.tienda.catalogo[id].name:desc)+'</small></div></div>';
   return card(s.samples.ocho,'OCHO','Una bebida o helado')+card(s.samples.dopamine,'DOPAMINE MAXXING','Un juguete')
 }
 function guidePopup(rest){
   const lead=rest?'Tu descanso':'Una ronda de práctica';
   const pending=s.samples.ocho!=null?'DOPAMINE MAXXING':s.samples.dopamine!=null?'OCHO':'';
   const text=rest?(pending?'Ya elegiste una muestra. Cruza por el paso de cebra y visita '+pending+' para elegir la que te falta.':'Cruza por el paso de cebra. Visita OCHO y DOPAMINE MAXXING en el orden que quieras y elige un producto gratis en cada una.'):
      'Yo te acompaño esta vez. Marca tu entrada en Personal. Puedes trabajar en ambos pisos y al terminar vuelves al lector para firmar tu salida.';
   const detail=rest?'Usa E para probar los productos. Deja el envase en el basurero o en un mesón y guarda el juguete con Q. Si quieres, pasa por Para el que lee y elige una lectura gratis. Guárdala con B.':
     (replay?'Al terminar podrás volver al menú. Tu campaña guardada se conserva.':'Al marcar la salida empieza el día 1. Se conserva tu dificultad y el reloj arranca cuando tú abras.');
   return '<article class="tour11"><header>'+portrait(rest?'complice':'atenta')+'<div><small>VERO &nbsp; / &nbsp; '+(rest?'VISITA A LAS TIENDAS':'1 JUGADOR · SIN RELOJ')+'</small><h2>'+lead+'</h2></div></header>'+
     '<p>'+text+'</p>'+(rest?'<section>'+tourCards()+'</section>':'<ul><li>Recibe y entrega una caja con su boleta.</li><li>Visita OCHO y DOPAMINE MAXXING. La librería es opcional.</li><li>Registra el inventario, despacha un envío y cierra.</li></ul>')+
     '<p>'+detail+'</p><footer>'+btn(rest?'restNext':'guideGo',rest?'Ir a las tiendas':'Empezar la práctica','gold')+'</footer></article>'
 }
 // Reiniciar toda la partida evita arrastrar dinero, objetos, pedidos, reloj
 // o eventos de la inducción. El día 1 empieza en Personal, antes de abrir.
 async function dayOne(){
   if(changingDay)return;
   changingDay=true;
   try{
     events.clear();stampUntil=0;lastStage='';prevHelp='';prevCaption='';tip=null;helper='';help=true;
     for(const key of Object.keys(inks))delete inks[key];
     await connection.local(soloSpeed,false,false,true,difficulty,null,null,inc16);
     $('toast').hidden=true;close();curtain(badge16());stamp(badge16(),'07:00 · Marca tu entrada en Personal');
   }catch(error){warning=error.message;open('offline')}
   finally{changingDay=false}
 }
 let stampUntil=0;
 // Cubrir el intercambio de estados sin retrasar el reloj ni los votos de la sala.
 function curtain(label){
   const el=$('curtain12');
   if(!el?.animate)return;
   el.getAnimations().forEach(anim=>anim.cancel());
   el.textContent=label;
   el.animate([{opacity:1,offset:0},{opacity:1,offset:.48},{opacity:0,offset:1}],
     {duration:quietMotion?260:1250,easing:'ease-in-out'})
 }
 function stamp(code,text){
   stampUntil=performance.now()+1810;
   const receipt=$('stamp04');
   receipt.innerHTML='<strong>✓ &nbsp; '+esc(code)+'</strong><span>'+esc(text)+'</span>';
   receipt.hidden=!!mode;beep(1,977,.017,.26,null,'triangle')
 }
 function sound(e){
   if(e.kind==='desfase')avisar('Fuera de tiempo. Bajen las palancas otra vez.','aviso');
   if(e.kind==='retenida')avisar('Primera palanca asegurada','ok');
   if(e.kind==='sesionXD'){avisar('Q-Express · Computadores disponibles','ok');fx('open')}
   if(e.kind==='robotListo')avisar('Q-01 · Operativo','ok');
   if(e.kind==='bocina21'&&s.facility?.bot)beep(2,758,.13,.16,{...s.facility.bot,y:.88},'triangle');
   if(e.kind==='succion21'&&s.facility?.bot)beep(1,310,.064,.36,{...s.facility.bot,y:.52},'sine');
   if((e.kind==='naranjo'||e.kind==='rojo')&&!seat?.i&&s.list.some(o=>o.code===e.code))beep(e.v,1180,.069,.14);
   if((e.kind==='golpe'||e.kind==='protesta')&&!seat?.i){
     let pt=QX.sitios['v'+e.v];beep(e.kind==='golpe'?1:3,e.kind==='golpe'?97:180,.23,.28,pt,'triangle');beep(1,363,.041,.21,pt,'sawtooth')
   }
   if(e.kind==='opinion'){if(!seat?.i)fx('arrival');if(!mode)avisar('Nueva reseña · '+e.v+' ★ · '+rating()+' de 5')}
   if(e.kind==='descarga'){if(!seat?.i)fx('arrival');avisar('Segunda descarga · '+e.code+' en '+e.v)}
   if(e.kind==='llego'&&!seat?.i)fx('arrival');
   if(e.kind==='bocina'&&!seat?.i){beep(2,296,.12,.41,QX.sitios.D1,'square');beep(2,370,.11,.42,QX.sitios.D1)}
   if(e.kind==='recibo'&&!seat?.i)foley('papel');
   if(!muted&&!seat?.i&&(seat||!D||s.one)&&['drawer14','carton14','doblar14','espuma14','cinta14','objeto14'].includes(e.kind))foley(e.kind,e.v);
   if(e.kind==='sellada14'&&!D)avisar(e.code+' · Caja sellada. Pésala en la '+(QX.numero(e.v===6?6:4)+'.'));
   if(e.kind==='apertura'&&s.shift)stamp('ABIERTO','Primer turno en camino');
   if(e.kind==='llamar'&&!seat?.i)beep(2,690,.08,.2,QX.sitios['v'+e.v]);
   if(!seat?.i&&['inicio','orden','acuse','atendido','cierre'].includes(e.kind))beep(1,742);
   if(!muted&&!seat?.i&&['tomar','papel','apoyo','impresora','pegar','canal'].includes(e.kind))foley(e.kind);
   if(['envio_cancelado','devolucion'].includes(e.kind)&&(!D||e.kind==='devolucion'))avisar(line(e.kind,{codigo:e.code,canal:e.v}),'aviso');
   if(e.kind==='llego'&&e.v!=='Camión'&&!mode)avisar(e.code+' · '+e.v);
   const premio=marcador&&e.reward&&!s.practice&&!s.test&&!s.mejorando;
   if(premio){
     marcador.entrega(e);
     beep(1,977,.017,.26,null,'triangle')
   }
   if(e.kind==='atendido'){
     const shipped=!e.reward&&(s.shift?!s.rows.some(row=>row.codigo===e.code):!e.code.startsWith('R'));
     if(!premio)stamp(e.code,shipped?'Envío aceptado':'Retiro entregado');
     if(typeof e.v==='string'&&e.v&&(!D||s.one)){
       if(!s.shift)avisar('«'+e.v+'»');
       else{
         const text=shipped&&!/gracias/i.test(e.v)?'¡Muchas gracias! '+e.v:e.v;
         const name=s.reviews.findLast(v=>v.code===e.code)?.name||(shipped?'Remitente':'Cliente');
         farewell={name,text,until:performance.now()+3900};guideInk('thanks13',text)
       }
     }
   }
   if(e.kind==='traspaso'&&e.v!==i)stamp(e.code,'Lo recibió J'+(e.v+1));
   if(!premio&&(e.kind==='cargaCompleta'||e.kind==='retornoCompleto'))stamp(e.code,e.kind==='cargaCompleta'?'Carga confirmada':'Retorno confirmado');
   if(e.kind==='pesoCorregido')stamp(e.code,'Peso corregido · '+QX.kg(e.v));
   if(e.kind==='inventario'&&!s.differences.length)stamp('Lote '+s.lot,'Inventario conciliado');
 }
 let farewell=null;
 const hand=()=>s?.boxes.find(b=>b.loc==='mano'+i),paper=()=>s?.boxes.find(b=>b.guide?.loc==='papel'+i);
 const pc=()=>QX.mejoras.reading(s,win);
 function readScale(){
   const scale=pc()?.scale;
   dest=scale?.dest??-1;weight=scale?.weight||''
 }
 const arrived=o=>!!o&&(!sim.enMeson||sim.enMeson(o));
 sim.alertaCaja=code=>{
   const b=hand();
   if(!b||b.id!==code)return;
   fx('error');
   avisar('Cámara de escalera · Paso bloqueado. '+(a.y>2?'Usa el canal A para bajar cajas o B para cargar el camión.':b.kind==='Q'&&!b.accepted?'Termina la recepción y usa un canal A.':'Usa un canal A o deja la caja en el mesón.'),'aviso');
   if(!busy&&!netError)queueMicrotask(()=>send({op:'camera'}))
 };
 let enCierre=false;
 function despedir(){
   if(enCierre)return;
   enCierre=true;sim.liberarRaton?.();
   const fade=$('curtain12');
   fade.textContent='';fade.style.cssText='display:flex;z-index:1200;position:fixed;inset:0;background:black;pointer-events:auto;opacity:0;transition:opacity .92s ease';
   requestAnimationFrame(()=>requestAnimationFrame(()=>fade.style.opacity='1'));
   setTimeout(()=>{
     if(seat)return seat.final();
     const volver=s?.one?'mapa':connection.solo?'duo':'red';
     const sala=connection.code;connection.stop();link16({final:'historia',regreso:volver,...(sala?{sala}:{})})
   },1220)
 }
 function receive(v){
   const oldDay=s?.day,first=!s,change=first||s.day!==v.day||s.attempt!==v.attempt,phase=first||s.phase!==v.phase,swap=!first&&s.i!==v.i;
   s=v;i=s.i;me=s.players[i];D=me.y>2.1;
   document.body.classList.toggle('touring11',!!touring());
   projections.sync(s,!connection.solo);electricity?.receive(s);draw();
   if(QX.energia?.off(s)){stampUntil=0;farewell=null}
   if(s.phase==='lost'){
     if(mode!=='lost'){
       foley('stop');if(audio)audio.close().catch(()=>{});audio=null;beep(1,s.reason==='ventana'?85:532,.23,.62,null,s.reason==='ventana'?'sawtooth':'triangle');
       $('toast').hidden=$('diag').hidden=$('offline03').hidden=true;open('lost')
     }
     return
   }
   if(s.phase==='balance'||s.phase==='end'){
     if(s.practice){
       savePref('trained',true);
       if(s.one){
         savePref('soloRound11',true);
         if(!replay){
           if(phase){beep(3,885);queueMicrotask(dayOne)}
           return
         }
       }
       if(mode!=='trained'){beep(3,885);open('trained')}return
     }
     if(phase&&!first&&s.completed17&&!s.test&&!s.mejorando){despedir();return}
     if(enCierre)return;
     if(phase){beep(3,840);open('result');if(!first)curtain(badge16()+' · Local cerrado')}
     else if(mode==='result'||mode==='reviews')render();return
   }
   if(change||swap)marcador?.limpiar();
   if(change)farewell=null;
   if(change&&!first&&s.day===oldDay){
     sim.resetTurn?.();restShown=false;prevHelp='';lastStage='';events.clear();
     $('toast').hidden=true;camera=null;zoom=0
   }
   if(change&&!first){
     close(s.one&&!sim.paused?.());curtain(badge16());
     if(s.camp)header16();else if(!s.one&&s.day!==oldDay)story([s.day===1?'inicio_costa':s.descarga?'inicio_descarga':'inicio_regular'],close,true);
     else stamp('Día '+(s.day+1)+' · '+s.name,s.descarga?'Doble descarga · 2.ª tanda en B3 a los '+s.descarga.enS+' s':'07:00 · Marca tu entrada en Personal')
   }
   if(swap){
     if(['pc','win','list','D1','info','receipt','shipment'].includes(mode))close();
     $('toast').hidden=true;clear();prevHelp='';
   }
   if(mode==='win')readScale();
   if(mode==='shipment'&&!s.list.some(o=>o.win===win&&o.code===receiptCode&&o.waiting))close();
   if(mode==='receipt'&&!s.list.some(o=>o.win===win&&o.code===receiptCode)){close();avisar('La boleta ya no está vigente.','aviso')}
   for(let e of s.events)if(!events.has(e.id)){
     events.add(e.id);if(!swap&&s.clock-e.at<1500)sound(e)
   }
   if(phase&&s.phase==='close'&&!first)avisar(s.shift?'Último turno atendido · Puedes cerrar el local':'Hall vacío · Cierre sin reloj');
   if(mode&&mode!=='story')render();
   status()
 }
 function story(ids,next,mandatory=false){
   pages=ids.flatMap(id=>scenes[id].paginas.map(text=>({text,cold:id==='llamada',exp:scenes[id].expresion,mandatory})));
   if(s?.one&&!s.shift&&ids[0]==='inicio_costa')pages[0].text='Hoy llegan dos retiros con quince segundos de diferencia. Tenlos listos en la mesa si la compraste.';
   if(s?.shift&&['inicio_costa','inicio_regular'].includes(ids[0])){
     const plan=QX.volumen13(s.day);
     pages[0].text='Hoy el camión trae '+plan.retiros+' cajas y hay '+plan.envios+' envíos. Llamen a la gente sentada con «Llamar siguiente» en el PC.'
   }
   if(ids[0]==='inicio_descarga')pages[0].text='Hay una segunda descarga a los '+s.descarga.enS+' segundos. Sigue atendiendo y ordena '+s.descarga.codigo+' cuando llegue a '+s.descarga.canal+'. Actualiza la lista y el inventario.';
   page=0;after=next;startPage()
 }
 function startPage(){elapsed=0;revealed=instant?pages[page].text.length:1;open('story');write(0)}
 function write(dt){
   if(mode!=='story')return;
   const v=pages[page];
   elapsed+=dt;
   revealed=Math.min(v.text.length,revealed+dt*(v.cold?26:u.caracteresPorSegundo));
   paintInk('speech',v.text,revealed);$('next03').textContent=revealed<v.text.length?u.completar:page===pages.length-1&&v.cold?'Volver al tutorial  ›':u.avanzar+'  ›';
   if(v.cold&&elapsed>1.68+v.text.length/20)next();
 }
 function next(){
   if(revealed<pages[page].text.length){revealed=pages[page].text.length;write(0)}
   else{if(page+1<pages.length){page++;startPage()}else after()}
 }
 let talk=null;
 function faceClient(w){
   const m=QX.sitios['v'+w],dx=a.x-m.x,dz=a.z-3.20;
   a.yaw+=Math.atan2(Math.sin(Math.atan2(dx,dz)-a.yaw),Math.cos(Math.atan2(dx,dz)-a.yaw));
   a.pitch=Math.atan2(1.31-a.y-1.62,Math.hypot(dx,dz))
 }
 function open(k,w=0,code=''){
   if(k==='boot22')return electricity.focusPC(w);
   if(s&&QX.energia?.off(s)&&s.phase==='live'&&['pc','win','D1','shipment','receipt'].includes(k))return;
   if(s&&QX.energia?.boot(s)&&['pc','win'].includes(k))return electricity.focusPC(w);
   portal?.clear();
   const talking=k==='receipt'||k==='shipment';
   const start=talking?view():null;
   talk=null;
   if(talking){
     faceClient(w);
     talk={start,w,t:quietMotion?1:0}
   }

   if(k==='receipt'||k==='shipment'){receiptCode=code;fx('paper')}
   sim.liberarRaton?.();
   if(['guide11','rest11','receipt','shipment','trained','result','list','win','pc','D1','story','room'].includes(k))$('toast').hidden=true;
   clear();beacon.hidden=true;mode=k;win=k==='pc'?0:w;
   desktop=k==='win'||k==='pc'?QX.sesionPC(win):null;
   prev='';desk.hidden=false;hud.hidden=true;
   if(k==='win'||k==='pc'){camera=k==='pc'?QX.escritorio:QX.puestos[w-1];readScale();desk.style.setProperty('--progress',quietMotion?'1':'0');zoom=quietMotion?1:0;fx('open')}
   else camera=null;
   if(!camera)zoom=0;
   render();if(s)status();draw()
 }
 function close(focus=true){portal?.clear();desktop=null;talk=null;if(quietMotion){zoom=0;camera=null}mode='';desk.hidden=true;desk.replaceChildren();hud.hidden=false;clear();draw();if(s)status();if(focus)sim.centrarRaton?.()}
 function exitMenu(){
   if(seat)return seat.exit();
   connection.stop();if(params?.has('visita')||params?.has('sede')||params?.has('mapa')||params?.has('laboratorio'))return link16({inicio:1});
   const url=new URL(location.href);url.searchParams.delete('sala');url.searchParams.delete('tutorial');url.searchParams.delete('banco');url.searchParams.delete('tienda');url.searchParams.delete('dopamine');url.searchParams.set('inicio','1');if(location.href===url.href)location.reload();else location.href=url.href
 }
 function render(){
   let out='',cl=mode,sub='',heading='',body='',foot='',fixed=false;
   if(mode==='menu'){
    out='<button type="button" data-c="begin" class="begin04" aria-label="Q-Express. Presiona una tecla para comenzar"><span class="start04">Presiona una tecla para comenzar</span></button>';
   }else if(mode==='modes'){
     out=options()
   }else if(mode==='map16'){
     out=QX.ruta16.mapa(connection.campaign,btn)
   }else if(mode==='lab16'){
     out=QX.ruta16.banco(btn,pick16,day16,inc16)
   }else if(mode==='seal16'){
     const R=s.cases.R;
     sub='ORIGEN / '+s.lot;heading='⚠ Rótulo por revisar';
     body='<div class="warning16"><p>Sello de origen</p><h2>'+R.code+'</h2><p>Etiqueta lateral</p><h2>'+R.falso+'</h2></div><p>Compara con la orden de D1. Imprime un rótulo y vuelve a pegarlo en este bulto.</p>';
     foot=btn('close','Volver a la bodega','gold')
   }else if(mode==='guide11'||mode==='rest11'){
     out=guidePopup(mode==='rest11')
   }else if(mode==='shipment'){
     out=QX.ingreso12({s,code:receiptCode,btn,esc,arrived:arrived(s.list.find(o=>o.code===receiptCode))})
   }else if(mode==='receipt'){
     out=QX.boleta11({s,code:receiptCode,btn,esc})
   }else if(mode==='trained'){
     const final=s.one?'Cerraste el local. Tu campaña guardada sigue disponible en 1 jugador.':'En campaña pueden repartirse todas las tareas. Marquen la entrada en Personal y vuelvan al lector para firmar al terminar.';
     out='<article class="done04"><small>TUTORIAL COMPLETO &nbsp; '+(s.one?'1 JUGADOR':'2 JUGADORES')+'</small><h2>Estás en buenas manos.</h2><p>Un retiro entregado, un envío cargado y un inventario que cuadra. Ya sabes más que el gerente que escribió el manual.</p><p>'+final+'</p>'+btn('exit','Volver a los modos  ›','gold')+'</article>'
   }else if(mode==='lost'){
     const m=words.derrotas[s.reason];
     out='<article style="--fade:'+u.fundidoDerrotaMs+'ms"><h1>'+m.titulo+'</h1><h2>'+m.causa+'.</h2><p>'+m.texto+'</p><p>'+m.remate+'</p>'+(s.camp?btn('retry','Reintentar este día','gold'):'')+btn('exit',u.volver)+'</article>'
   }else if(mode==='story'){
     const v=pages[page];if(v.cold){cl='radio04';out=radio()}else out='<div class="phone"><div class="credential">'+portrait(v.exp)+'<div class="stripe"></div><b>'+words.guia.nombre+'</b><small>'+words.guia.cargo+'</small></div><div class="speecharea"><header><strong>EN LÍNEA &nbsp; / &nbsp; VERO</strong><span>'+fmt(page+1)+' / '+fmt(pages.length)+'</span></header>'+paragraph()+'<div class="preferences">'+btn('mute',muted?'Sonido desactivado':'Sonido activado','quiet')+btn('instant',instant?'Texto instantáneo ✓':'Texto instantáneo','quiet')+'</div><footer>'+(v.mandatory?'<span></span>':btn('skip',u.omitir,'quiet'))+'<button id="next03" class="gold" data-c="next"></button></footer></div></div>'
   }else if(mode==='solo'){
     heading='1 jugador';sub='Cordillera · Semana de prueba';
     body='<p>'+(trained()?'Ficha para recibir al camión de las siete. Prepara el inventario y gira el cartel con E para abrir o cerrar.':'Primero harás una sola ronda sin reloj con Vero. Después empieza el día 1 con la dificultad y el ritmo que elijas.')+'</p>'+levels()+
       '<div class="choices">'+r.velocidadesEnsayo.map((v,j)=>btn('start:'+j,v===1?'Jugar con reloj normal':'Jugar a medio tiempo',j?'':'gold')).join('')+
       incButton()+(soloSaved()?btn('resume','Continuar partida guardada'):'')+'</div><p class="warn">'+esc(warning)+'</p>'
   }else if(mode==='tutorial'){
     heading='Tutorial';sub='Con Vero · Sin reloj';
     body='<p>Practica sin reloj. En solitario, harás una ronda con Vero y visitarás OCHO y DOPAMINE MAXXING. También puedes pasar por la librería.'+(soloSaved()?' La partida guardada se conserva.':' Al terminar empieza el día 1.')+'</p><div class="choices">'+
       btn('practice','1 jugador','gold')+btn('practice2','2 jugadores')+btn('introVero','Ver mensaje de Vero')+'</div>'
   }else if(mode==='duo19'){
     heading=trainingRoom?'Tutorial en dúo':'Dúo';sub=trainingRoom?'2 jugadores · Sin reloj':'Campaña cooperativa';
     body=QX.dividida19.options(btn)
   }else if(mode==='config19'){
     heading='Pantalla dividida';sub=trainingRoom?'Tutorial · Sin reloj':'Dúo · Un computador';
     body=(trainingRoom?'':levels()+incButton())+QX.dividida19.setup({btn,practice:trainingRoom,reverse:reverse19})+'<p class="warn">'+esc(warning)+'</p>'
   }else if(mode==='turnos19'){
     heading='Por turnos';sub='Dúo · Un teclado';
     body=(trainingRoom?'':levels()+incButton())+'<p>Con los paneles cerrados, pulsa Tab para cambiar de operario.</p><div class="choices">'+(!trainingRoom&&connection.sharedSave&&connection.sharedSave!=='end'?btn('sharedResume','Continuar por turnos'):'')+btn('shared','Jugar por turnos','gold')+'</div><p class="warn">'+esc(warning)+'</p>'
   }else if(mode==='coop'){
     heading='Jugar online';sub=trainingRoom?'Tutorial · Sin reloj':'Dúo · Dos dispositivos';
     body=server?'<p>'+(trainingRoom?'Practiquen juntos con Vero. ':'')+'Crea una sala y comparte el código o el enlace. Cada persona juega en su propio dispositivo.</p><div class="choices">'+btn('create',trainingRoom?'Crear sala de tutorial':'Crear sala','gold')+'<div class="row"><input id="joinCode" maxlength="6" placeholder="CÓDIGO" value="'+esc(lobbyCode)+'" aria-label="Código de sala" autocomplete="off" autocapitalize="characters">'+btn('join','Unirme')+'</div></div>':
      '<p>Para crear o unirte a una sala, abre Q-Express desde el servidor. Aquí puedes jugar en pantalla dividida.</p>';
     if(!trainingRoom&&server)body=levels()+body+'<p>En una sala manda la dificultad de quien la creó.</p>';
     body+=(trainingRoom||!server?'':incButton())+'<p class="warn">'+esc(warning)+'</p>'
   }else if(mode==='offline'){
     heading='Sesión desconectada';body='<p>'+esc(warning)+'</p>';fixed=true;foot=btn('exit',u.volver)
   }else if(mode==='room'){
     heading='Sala '+connection.code;sub=s.practice?'Práctica en dúo':level().nombre+' · Dúo online';fixed=true;
     body='<div class="share"><b>'+connection.code+'</b> '+btn('share','Copiar enlace')+'</div><p>'+(s.online?.[1-i]?'Tu compañero está conectado.':'Comparte este código con tu compañero.')+'</p>'+
      '<p>Ambos pueden atender y despachar. Se reparten el sueldo y los bonos por igual. El camión llega cuando los dos marcan la entrada en Personal.</p><div class="choices">'+btn('enterRoom','Entrar a la sucursal','gold')+'</div>';
     foot=btn('exit',u.volver,'quiet')
   }else if(mode==='reviews'){
     out=QX.resenas10({s,btn,esc,icon,final:['balance','end'].includes(s.phase)})
   }else if(mode==='result'){
     out=QX.cierre12({s,btn,esc,config,local:connection.solo,split:!!seat})
   }else if(mode==='info'){
     heading='Bitácora · '+floor(me);sub=s.name+' · '+(seat?'Pantalla dividida':connection.code?'Sala '+connection.code:s.one?'1 jugador':'Dúo por turnos');
     body=(s.camp?'<h3>'+badge16()+' · '+s.camp.titulo+'</h3><p>'+(s.incidencias===false&&s.camp.casos?'Rótulos y referencias cotejados.':s.camp.detalle)+' '+QX.local.detalle+'</p>':'')+auditReport()+'<section class="ask11"><b>Vero · '+esc(tip?.step)+'</b><p>'+esc(helper)+'</p></section>'+playlist()+(seat?'<p>F1 abre la pausa para los dos. F6 invierte los lados. En los paneles, usa las teclas de movimiento o la cruceta para elegir y confirma con '+(seat.i?'Enter o A / ✕':'E')+'.</p>':'<p>Con <b>M</b> pausas la música y con <b>Mayús + M</b> cambias de pista.'+(s.practice?'':' Pulsa <b>R</b> para ver las reseñas.')+'</p><p>WASD para caminar, Mayús para correr. Mira con el ratón, las flechas o deslizando. Apunta y pulsa <b>E</b>. Con <b>T</b> revisas la tablilla desde cualquier piso. <b>H</b> muestra las ayudas y <b>F3</b> el diagnóstico.</p>')+
      '<p><b>Gestos</b> · Con las manos libres, mantén '+(seat?.i?'R3 y mueve el stick derecho, o usa el 0 del teclado numérico y elige con J y L':'el clic de la rueda y mueve el mouse'+(seat?'':' o mantén R3 y mueve el stick derecho'))+'. Suelta para hacer el gesto. Un toque breve deja la rueda abierta.</p>'+
      '<p>La 01 está junto a la entrada. Personal queda antes de la última ventanilla, al lado de la salida. La escalera está al centro. D1 al extremo derecho del mesón. A comunica ambos pisos. B comunica con el camión.</p>'+
      '<p>Si se corta la luz, hay un tablero junto al locker y otro junto a B3. Pulsa E para abrir. Parte de 10 y aplica cada fusible a su número en orden. Usa las flechas para elegir y E para tomar, colocar o retirar. Elige la palanca a la derecha. En dúo, bajen las dos con menos de 1,5 segundos de diferencia. En solitario y por turnos, la primera queda trabada hasta bajar la segunda.</p>'+
      '<p>En cualquier PC abre <b>Inicio</b> para consultar Intranet o completar el Inventario de Despacho. Atención y guías está en los PC de las ventanillas. Pulsa Esc para volver al turno.</p>'+
      (s.shift?'<p>El camión llega a las 07:00. Pide cada caja por B, bájala por A y guárdala en L. Entrega la lista en D1 y envía el inventario de Despacho. Cruza por Personal y gira el cartel con E junto a la entrada. Ahí comienza el tiempo de atención.</p>'+
      '<p>Llama al siguiente turno con «Llamar siguiente» en el PC. '+QX.distribucion+' Pesa en la '+QX.numero(4)+' y pega la guía. '+(s.scene>=2?'La '+QX.numero(6)+' tiene su propia balanza. ':'')+'Emite el recibo en el PC donde llamaste y entrégalo con E. Sube la caja por A y cárgala por B.</p>'+
      '<p>Puedes cerrar el cartel después del último cliente, incluso con el camión en el andén. Carga todos los envíos, libera el camión en D1 y firma la salida en el lector de huella de Personal. Al conseguir cinco estrellas puedes seguir jugando.</p>'+
      (s.one?'':'<p>Ambos pueden terminar cualquier pedido. La tablilla, el inventario y la guía en el PC se guardan en común. Si tu compañero tiene algo en la mano, acércate y apunta hacia él para recibirlo. Cada uno firma en el lector al terminar.</p>'):
      '<p>Para un retiro, llama desde el PC '+QX.numero(1)+' y lee la boleta. Puedes entregar la caja desde A o dejarla en una repisa hasta que la pidan. Si entregas directo, revisa la fila <b>Directo</b> en el PC.</p>'+
      '<p>Sube para usar los canales B. Baja para atender y entregar la lista en D1. Cierra el local en Personal y firma en el lector.</p>'+
      (s.practice?'<p>En este tutorial puedes practicar sin límite de tiempo. Tus puntos y tu saldo de campaña se mantienen intactos.</p>':'<p>La meta es cerrar con cinco estrellas en las últimas ocho opiniones del celular desde el día 2. La medalla de oro del día requiere 90 % de rendimiento. En '+level().nombre+' cada atención vale 100 puntos antes de '+level().naranja+' s, 70 desde '+level().naranja+' s y 40 desde '+level().rojo+' s. Un abandono vale cero. Los reclamos pueden romper la ventana. La jornada termina en derrota si queda gente al cierre.</p>'))+
      (touring()?'<p>En OCHO elige una bebida o un helado y en DOPAMINE MAXXING un juguete. Cada tienda te regala una muestra. Usa E para probarlos y Q para guardar el juguete. En Para el que lee hay una lectura gratis opcional. Las muestras solo duran esta ronda.</p>':'<p>Cruza la calle para encontrar OCHO y DOPAMINE MAXXING. '+(s.one?'Recibes ':'Se reparten el sueldo y los bonos por igual. Cada uno recibe ')+QX.clp(QX.tienda.salary/s.players.length)+' por turno y '+QX.clp(QX.tienda.bonus/s.players.length)+' por trámite pagado. Cada retiro entregado y cada envío cargado suman 20 puntos de prestigio. Con esos puntos la empresa aprueba mejoras para la sucursal. Usa E para comprar, abrir o usar. Con I inspeccionas y con Q eliges o guardas juguetes. Jefatura pide mantener los mesones despejados. Guarda tus compras en el locker con E. Usa Mayús + E para compartirlo. Cada uso los desgasta. El beneficio se activa cada 90 s. El estrés alto y la energía baja reducen tu velocidad.</p>')+(seat||s.one?'':connection.solo?'<p>Tab cambia de trabajador al salir del panel. Cada uno conserva lo que lleva en la mano.</p>':btn('share','Copiar enlace de sala'))+
      (s.phase==='close'?closeReport():'')+'<div class="row">'+btn('hints',help?'Ocultar ayuda':'Mostrar ayuda')+btn('instant',instant?'Texto instantáneo ✓':'Texto progresivo')+'</div>';
     foot=(s.test?btn('repeat16','Repetir el mismo plan'):'')+btn('exit',u.volver,'quiet')+btn('close','Volver al juego','gold')
   }else if(mode==='list'||mode==='D1'){
     const dock=mode==='D1';
     sub=s.name+' / Lote '+s.lot;heading=dock?'Documentos · D1':'Tablilla de Atención';
     body=(s.camp?QX.ruta16.incidentes(s,dock,btn):'')+auditReport()+(!s.order?'<p>Espera la recepción de la orden en D1.</p>':'<div class="audit">'+
       s.rows.map(row=>{
        const k=row.codigo,opts=['Conforme','Revisar','Falta'];
        return '<section data-row="'+k+'"><div><b>'+(s.cases?.R?.code===k&&s.cases.R.status!=='resuelta'?'⚠ Por revisar · ':'')+k+'</b> · '+row.canal+' · '+QX.kg(row.gramos)+'<small> '+(row.direct?'Entrega directa':row.first?'Primera repisa '+QX.sector(s.scene,row.first):'')+(row.pass?' · '+row.pass:'')+'</small></div><div class="row">'+opts.map((v,j)=>btn('mark'+':'+k+':'+v,v,row.mark===v?'selected s'+j:'light')).join('')+'</div>'+
         (row.where?'<small>Ubicación · '+row.where+'</small>':'')+'</section>'
       }).join('')+'</div>')+'<p class="warn">'+s.differences.join(' · ')+'</p>'+
       (s.delivered?'<small>Acuse D1 · '+(s.rows.map(v=>v.codigo+' '+v.ack).join(' · '))+'</small>':'')+
       (s.sent?'<small> · Inventario enviado</small>':'')+(s.phase==='close'?closeReport():'');
     if(dock)foot=btn('present',s.delivered?'Actualizar lista':'Entregar lista','',!s.downloaded||s.rows.some(v=>!['Conforme','Falta'].includes(v.mark)))+
      (s.phase==='close'?btn('release','Liberar camión','gold',s.tasks.length>0||s.truck!=='listo'):'');
     else foot=btn('close','Guardar y volver','gold')
   }else if(mode!=='pc'&&mode!=='win')return;
   let coach;
   const program=desktop?desktop.active:mode;
   if(showCoach()&&['list','D1','pc','win'].includes(program)){
     coach=QX.ayudaPanel(s,program,win,dest);
     body='<aside class="coach04">'+portrait('atenta')+'<span><b>Vero</b> '+ink('coachText09',coach.text)+'</span></aside>'+body
   }
   if(desktop)out=QX.terminal10({s,desktop,portal,config,win,dest,weight,btn,esc,icon,coachHTML:body,closeReport,sim});
   if(!out)out='<div class="card03"><header><div><small>'+sub+'</small><h2>'+heading+'</h2></div>'+(!fixed?btn('close',icon('close')+'<span class="sr03">Cerrar</span>','x03'):'')+'</header><div class="content03">'+body+'</div>'+(foot?'<footer>'+foot+'</footer>':'')+'</div>';
   const customer=['shipment','receipt'].includes(mode)&&s?.list.find(o=>o.code===receiptCode)?.person;
   if(customer)out=out.replace('«'+esc(customer.text)+'»',ink('client13','«'+customer.text+'»'));
   if(sim.hints?.keys&&desktop?.active!=='intranet'&&s)out=sim.hints.keys(out);
   if(prev!==out){
     prev=out;let scroll=desk.querySelector('.qxView,.t10table,.content03,.r10list,.xpNet')?.scrollTop||0,focus=document.activeElement?.dataset?.c;
     const cell=document.activeElement?.dataset?.cell,side=desk.querySelector('.t10table')?.scrollLeft;
     const fields=desktop?.active==='intranet'&&portal?.remember();
     desk.className=cl;desk.innerHTML=out;
     if(fields)portal.restore(fields,!desktop.menu);
     if(coach){
       guideInk('coachText09',coach.text);
       if(coach.row)desk.querySelector('[data-row="'+coach.row+'"]')?.classList.add('focus04');
       if(coach.code&&!desktop?.menu){
         const code=desktop&&coach.code==='close'?'xp:cerrar':coach.code;
         desk.querySelector('[data-c="'+code+'"]')?.classList.add('action04')
       }
     }
     if(customer&&$('client13'))guideInk('client13','«'+customer.text+'»');
     let el=desk.querySelector('.qxView,.t10table,.content03,.r10list,.xpNet');if(el)el.scrollTop=scroll;
     if(side&&desktop?.active==='pc')desk.querySelector('.t10table').scrollLeft=side;
     if(cell&&desktop?.active==='pc'&&!desktop.menu)desk.querySelector('select[data-cell="'+cell+'"]')?.focus({preventScroll:true});
     if(focus)Array.from(desk.querySelectorAll('button')).find(b=>b.dataset.c===focus)?.focus({preventScroll:true});
   }
 }
 function auditReport(){
   if(!s.order||!s.audit)return '';
   const {ok,total,adjusted,stops}=s.audit;
   return '<section class="auditPanel12"><strong>Auditoría · '+ok+' de '+total+' registros conciliados</strong>'+
     '<span>'+(s.delivered?'✓ Lista D1':'Falta lista D1')+' · '+(s.sent?'✓ Inventario enviado':'Falta enviar el inventario')+'</span>'+
     (s.audit.packed||[]).map(q=>'<span>'+esc(q.code)+' · '+esc(q.items)+' · '+q.status+' · '+q.channel+'</span>').join('')+
     '<span>Escalera vigilada · Usa los canales A para mover cajas entre pisos.</span>'+
     (stops?'<span>Cajas bloqueadas por la cámara · '+stops+'</span>':'')+
     adjusted.map(q=>'<span>'+esc(q.code)+' · Peso corregido de '+QX.kg(q.declared)+' a '+QX.kg(q.g)+'</span>').join('')+'</section>'
 }
 function closeReport(){
   const q=s.stats;
   return '<div class="ledger"><b>'+q.received+' recibidas · '+q.delivered+' entregadas · '+q.returned+' devueltas</b><div>'+q.accepted+' envíos aceptados · '+q.loaded+' cargados</div>'+s.tasks.map(v=>'<div>'+v+'</div>').join('')+'</div>'
 }
 // Reservar sitio para la acción E aunque la pista ocupe varias líneas.
 const measureHelp=window.ResizeObserver&&new ResizeObserver(([row])=>{
   if(row?.target?.isConnected)$('game').style.setProperty('--helpHeight',Math.ceil(row.target.offsetHeight)+'px')
 });
 function status(){
   if(!s)return;
   const playing=['live','close','prep'].includes(s.phase),run=s.phase==='live'&&!s.practice&&!s.shift?.morning,prep=s.phase==='prep';
   const hide=!playing||['room','story','offline','guide11','rest11'].includes(mode);
   ui.hidden=hide||!!mode;critical.hidden=hide;
   marcador?.actualizar(s,ui.hidden);
   if(hide||mode)beacon.hidden=true;
   $('stamp04').hidden=hide||!!mode||stampUntil<performance.now();
   if(hide)return;
   const lvl=level();
   let alarm=netError?'Recuperando la conexión…':'';
   if(s.restartRequested)alarm='Tu compañero quiere reiniciar la jornada. Pulsa F1 para decidir.';
   if(s.online&&!s.online[1-i])alarm+=(alarm?' · ':'')+'Compañero sin conexión';
   const danger=s.shift?[]:s.list.filter(o=>o.red||o.level===1);
   critical.classList.toggle('compact',!!mode);
   const criticalText=(alarm?'<div class="network03">'+alarm+'</div>':'')+danger.map(o=>'<div class="urgent '+(o.red?'red':'orange')+'">'+(showCoach()?portrait('alerta'):'')+'<b>'+line(o.red?'rojo':'naranjo',{codigo:o.code,segundos:o.seconds,limite:o.limit})+'</b></div>').join('');
   if(criticalText!==tv){critical.innerHTML=tv=criticalText}desk.classList.toggle('withAlerts',!!criticalText);
   if(mode)return;
   tip=QX.consejo(s,connection.solo,coarse);helper=sim.hints?.keys?.(tip.text)??tip.text;
   if(s.practice&&lastStage!==lesson()){if(lastStage)beep(1,820,.02,.1);lastStage=lesson()}
   const packaging=tip.packing&&s.list.find(o=>o.code===tip.packing);
   const visible=s.shift?s.list.slice().sort((a,b)=>Number(!!b.win)-Number(!!a.win)).slice(0,window.innerHeight<500?3:6):s.list;
   const queue=visible.map(o=>'<div class="fila '+(o.red?'red':['green','orange'][o.level]||'green')+'"><strong>'+o.no+'</strong><b>'+(o.type==='retiro'&&!o.read?'Boleta':o.code)+'</b><span>'+(o.win?QX.numero(o.win):(o.seated?'● ':'')+(o.type==='retiro'?'Retiro':o.pack?'Embalar':'Envío'))+'</span>'+'<strong>'+o.wait+' s</strong>'+'</div>').join('');
   const extra=s.list.length-visible.length;
   const h=hand()||paper(),notice=QX.salidaDisponible(s),message=s.test?.tour?'Sin reloj':s.shift?.morning?(marcador?'Cerrado':'07:00 · Cerrado'):prep?(s.one&&!s.practice?'Día '+(s.camp?s.camp.dia+'/7':s.day+1):'Preparación'):s.practice?(s.phase==='close'?'Cierre':'En curso'):run?(marcador?'Atención':clock((s.shift?.end||lvl.duracionAtencionS*1000)-s.t)):s.locked?'Cerrado':'Cierre libre';
   const audit=s.order&&s.audit?'<div class="count03 status12 '+(s.differences.length?'bad':s.audit.ok===s.audit.total?'ok':'')+'">'+
     'Auditoría <b>'+s.audit.ok+' / '+s.audit.total+'</b> · '+(s.differences.length?'Revisar '+esc(s.differences[0].split(' ')[0]):!s.delivered?'Lista D1':!s.sent?'Enviar inventario':'Conciliada')+'</div>':'';
   const closingHint=s.shift&&!s.locked?'Girar cartel de entrada':s.truck==='salio'?'Cerrar en Personal':s.truck==='saliendo'?'Camión saliendo…':s.tasks.length?'Revisar cierre · '+s.tasks.length:'Liberar camión en D1';
   const out='<section id="staff"><div class="inlineLogo"></div><div><small>'+(s.camp?badge16():s.name)+(s.mejorando?' · Solo medalla':'')+' · '+(s.one?'1 jugador':'J'+(i+1)+(connection.code?' · '+connection.code:''))+'</small><strong>'+floor(me)+'</strong></div><div><small>'+(s.practice?'Sin reloj':lvl.nombre)+'</small><strong>'+message+'</strong></div>'+'</section>'+
     '<section id="quick">'+(s.test?btn('exit','Prueba · Sin progreso &nbsp; ✕','test16'):'')+(connection.solo&&!s.one?btn('swap','Cambiar jugador <kbd>Tab</kbd>'):'')+(s.order?btn('list',icon('board')+'<span class="sr03">Tablilla</span><kbd>T</kbd>'):'')+(!s.practice?btn('reviews','<span class="stars10">★</span> '+rating()+'<span class="rText10"> Reseñas</span>','review10'):'')+(seat?'':btn('pause','<span aria-hidden="true">Ⅱ</span> Pausa','pauseQuick'))+btn('info','Ayuda')+btn('hints',icon(help?'eye':'blind')+'<span class="sr03">Alternar ayuda</span>')+'</section>'+
     '<section id="line03">'+(prep?s.players.map(v=>'<div class="fila"><b>J'+(v.id+1)+'</b><span>'+esc(s.facility?.names?.[v.id]||v.trabajador22?.nombre||'Entrada')+'</span><strong>'+(v.punched?'✓ Marcada':'Pendiente')+'</strong></div>').join(''):
       (!s.practice?'<div class="count03 prestige07">Día '+(s.camp?s.camp.dia+'/7':s.day+1)+' · '+(s.descarga?'Descarga':'Rendimiento')+' <b>'+(s.descarga?(s.descarga.recibida?'✓':s.descarga.disponible?s.descarga.codigo+' · '+s.descarga.canal:clock(s.descarga.enS*1000-s.t)):s.performance==null?'—':s.performance+' %')+'</b></div>':'')+(!marcador&&!s.practice?'<div class="count03 prestige07">Prestigio <b>'+s.prestige+' pts</b></div>':'')+(s.shift?'<div class="count03 status13">'+(s.shift.morning?(s.shift.ready?'Listo · Gira el cartel':'Camión · '+s.shift.arrivals+' cajas'):(s.shift.total-s.shift.left-s.list.length)+' / '+s.shift.total+' atendidos'+(extra?' · +'+extra+' en fila':''))+'</div>':'<div class="glass03">Vidrio <span>'+Array.from({length:lvl.resistenciaVentana},(_,j)=>'<i class="'+(j<s.damage.length?'cracked':'')+'"></i>').join('')+'</span></div>')+queue+
       '<div class="count03">Entradas '+s.stats.received+' / '+(s.rows.length||'—')+' &nbsp; · &nbsp; Cargas '+s.stats.loaded+'</div>'+audit)+'</section>'+
     (packaging?packStatus(packaging):'')+
     (me.label16?'<div id="carrying">Rótulo '+me.label16+' · Pegar con '+(sim.hints?.keyName?.('E')||'E')+'</div>':'')+(me.receipt?'<div id="carrying">'+icon('tag')+'<span><b>Recibo '+esc(me.receipt.code)+'</b><small>'+(sim.hints?.keyName?.('E')||'E')+' · Entregar en la '+QX.numero(me.receipt.win)+'</small></span></div>':'')+
     (farewell?'<div class="thanks13"><b>'+esc(farewell.name)+'</b>'+ink('thanks13',farewell.text)+'</div>':'')+
     (h?'<div id="carrying">'+icon(hand()?'box':'tag')+'<span><b>'+h.id+'</b> · '+(h.kind==='M'?QX.mejoras.catalog[h.sku].name:hand()&&h.kind==='Q'&&!h.guide?'Declara '+QX.kg(h.declared??h.g):QX.kg(h.g))+'<small>'+(h.kind==='M'?(a.y>2?'Baja por un canal A':me.plan?'Instalar con E · Mayús + E para cerrar':'E para abrir en bodega'):h.pass?'Devolver · '+h.channel:paper()?'Guía · '+QX.centros[h.center]:h.kind==='Q'?QX.centros[h.center]+' · '+h.channel:'Retiro · '+(s.list.find(o=>o.code===h.id)?.win?'0'+s.list.find(o=>o.code===h.id).win:'Llegadas'))+'</small></span></div>':'')+
     (touring()&&s.stats.delivered&&(!selectedBoth()||me.life.held)?'<section id="tourStops11">'+tourCards()+'</section>':'')+
     (showCoach()?'<button data-c="info" id="tip03">'+portrait(scenes.fichaje.expresion)+'<span><b>Vero &nbsp;·&nbsp; '+lesson()+esc(tip.step)+'</b><br>'+ink('helpText09',helper)+'</span></button>':'')+
     (notice?'<div id="finish03"><span>'+(s.closed[i]?'Salida firmada · Falta J'+(2-i):'Firma en el lector de Personal')+'</span></div>':'')+
     (s.phase==='close'&&!notice?'<div id="finish03">'+btn('info',closingHint)+'</div>':'');
   if(out!==prevHelp){
     measureHelp?.disconnect();ui.innerHTML=prevHelp=out;
     if(farewell)tickInk('thanks13');
     if(showCoach()){guideInk('helpText09',helper);measureHelp?.observe($('tip03'))}
     else $('game').style?.removeProperty?.('--helpHeight');
     if(help&&tip.hot)ui.querySelector('[data-c="'+tip.hot+'"]')?.classList.add('action04')
   }
 }
 function packStatus(o){
   const p=o.pack,E=QX.embalaje,fill=E.progress(p);
   const doing=me.bundle?.what;
   const title=doing==='item'?E.nombre(p,p.inside):doing?E.tools[doing]:'Embalaje';
   return '<section id="carrying" class="pack14">'+icon('box')+'<div><b>'+esc(title)+'</b> · '+QX.numero(o.win)+' · '+esc(o.code)+
     '<small>'+p.items.map((k,j)=>(j<p.inside?'✓ ':'')+esc(E.nombre(p,j))).join('  ·  ')+'</small>'+
     (doing==='foam'||fill?'<div class="level14" role="progressbar" aria-label="Plumavit" aria-valuenow="'+Math.round(fill*100)+'"><i style="width:'+fill*100+'%"></i></div>':'')+'</div></section>'
 }
 async function send(c,then){
   if(busy||netError)return;busy=true;
   const result=await connection.command(c);busy=false;
   if(result?.ok&&c.op==='close'){fx('scanner');return}
   if(result?.ok&&c.op==='retry')return;
   if(result?.ok&&c.op==='call'&&!QX.retiro(c.k)){
     const current=s.list.find(o=>o.type==='envio'&&o.win===c.k&&o.waiting);
     if(current){fx('call');open('shipment',c.k,current.code);return}
   }
   if(result?.ok&&c.op==='call'&&QX.retiro(c.k)){
     const current=s.list.find(o=>o.type==='retiro'&&o.win===c.k&&!o.read);
     if(current){fx('call');open('receipt',c.k,current.code);return}
   }
   if(result?.ok&&c.op==='serve'&&c.k===1&&touring()&&!restShown){
     restShown=true;
     if(!selectedBoth()){stampUntil=0;fx('confirm');open('rest11');return}
   }
   if(['lost','end','balance'].includes(s?.phase))return;
   if(c.op==='power'&&result?.ok)return result;
   if(result?.msg&&(!result.ok||!['serve','record'].includes(c.op)||c.op==='record'&&s.differences.length))avisar(result.msg,result.ok?'':'aviso');
   if(!result?.ok)fx('error');
   else fx(({read:'scanner',door:'door',lock:'key',open:'key',receipt:'paper',handoff:'paper',punch:'scanner',guideField:'key',save:'save',record:'save',draft:'key',mark:'key',order:'paper',present:'paper',print:'paper',call:'call',serve:'confirm',release:'confirm',shop:c.k==='buy'?'cash':'',buy:'cash'})[c.op]);
   if(result?.ok&&c.op==='shop'&&!muted){
     const p=QX.tienda.catalogo[c.id];
     if(c.k==='bag')foley('tomar');
     else if(c.k==='unwrap')foley('papel');
     else if(c.k==='ink'||c.k==='page'||c.k==='read'){}
     else if(c.k==='equip')foley('tomar');
     else if(c.k==='use'&&p.toy)foley(me.life.held?.used?p.type:'papel',me.life.held?.finger||0);
     else if(c.k==='use')foley(p.type==='helado'&&!me.life.held?.empty?'papel':p.type);
     else if(c.k==='buy'||c.k==='pick')foley('tomar');
     else foley('apoyo',p.grams*.001)
   }
   if(result?.ok&&then){if(then==='close')close();else open(then)}
   return result
 }
 async function click(cmd){
   if(!cmd||starting)return;
   if(cmd==='pause'){sim.pause?.();return}
   let [k,x,y]=cmd.split(':');
   if(k==='xp'){
     if(!desktop)return;
     const scroller=desk.querySelector('.xpFrame .qxView,.xpFrame .content03,.xpFrame .xpNet');
     if(scroller&&desktop.active)desktop.positions.set(desktop.active,[scroller.scrollTop,desk.querySelector('.t10table')?.scrollLeft||0]);
     fx('select');
     const old=desktop.active;
     if(old==='intranet'&&x==='cerrar')portal?.clear();
     if(desktop.command(cmd)==='exit'){close();return}
     if(desktop.active==='win')readScale();
     render();
     const [top,left]=desktop.positions.get(desktop.active)||[0,0];
     const next=desk.querySelector('.xpFrame .qxView,.xpFrame .content03,.xpFrame .xpNet'),table=desk.querySelector('.t10table');
     if(next)next.scrollTop=top;
     if(table)table.scrollLeft=left;
     if(old!=='intranet'&&desktop.active==='intranet'&&!desktop.menu)desk.querySelector('#qxName')?.focus();
     if(desktop.menu&&!seat)desk.querySelector('.xpPrograms button')?.focus({preventScroll:true});
     return
   }
   if(desktop?.menu)return;
   if(k==='intra'){
     if(desktop?.active==='intranet')return portal?.click(x,y);
     return
   }
   if(['draft','save','record','loss','pend16'].includes(k)&&desktop?.active!=='pc')return;
   if(['call','emit','weight','dest','print','fix16','shipment','receipt'].includes(k)&&desktop?.active!=='win')return;
   if(k==='exit'||seat&&k==='mapExit'){exitMenu();return}
   if(k==='solo'){open('map16');return}
   if(k==='config16'){open('solo');return}
   if(k==='toModes'){open('modes');return}
   if(k==='settings'&&mode==='modes'){
     sim.configurar();return
   }
   if(k==='corte22'||k==='corteDuo22'){
     const id=Date.now().toString(36);
     link16(k==='corte22'?{visita:0,modo:'corte',sede:0}:{dividida:id,sede:0,corte:1});return
   }
   if(k==='bank'){open('lab16');return}
   if(k==='verFinal'){link16({final:'prueba'});return}
   if(k==='final17'){despedir();return}
   if(k==='sede16'||k==='dia16'||k==='cases16'){
     if(k==='sede16')pick16=+x;else if(k==='dia16')day16=+x;else inc16=!inc16;
     render();return
   }
   if(k==='visit16'){entrar16(pick16*7+day16,x==='tour');return}
   if(k==='repeat16'){if(s.test?.power){location.reload();return}difficulty=s.difficulty;connection.stop();entrar16(s.day,!!s.test?.tour,s.incidencias!==false);return}
   if(k==='mapExit'||k==='labReturn'||k==='mapSave'){
     if(k==='mapSave'){
       connection.mapExit();await send({op:'buy',x:'ahorro'});if(connection.relocating||s.phase==='balance')return
     }
     connection.stop();link16(k==='labReturn'?{laboratorio:1}:{mapa:1});return
   }
   if(k==='retry'||k==='medal16'){await send({op:k});return}
   if(k==='pend16'){
     const r=s.rows.find(v=>!v.entry||s.differences.some(a=>a.startsWith(v.codigo)));
     const sel=r&&desk.querySelector('[data-row="'+r.codigo+'"] select');if(sel){sel.scrollIntoView({block:'center'});sel.focus({preventScroll:true})}return
   }
   if(['label16','fix16','rectify16','answer'].includes(k)){await send({op:k,k:win,code:x,x:y},k==='label16'?'close':null);return}
   if(k==='begin'){playIntro();return}
   if(k==='introVero'&&mode==='tutorial'){
     beep(2,640,.038,.13);beep(2,805,.019,.13);
     story(['llamada'],()=>open('tutorial'));return
   }
   if(k==='guideGo'||k==='restNext'){fx('select');close();return}
   if(k==='emit'&&mode==='win'){await send({op:'receipt',k:win,code:x},'close');if(me.receipt)faceClient(win);return}
   if(k==='shipment'){open('shipment',win,x);return}
   if(k==='receive'&&(mode!=='shipment'||x!==receiptCode||!arrived(s.list.find(o=>o.code===x))))return;
   if(k==='receipt'){open('receipt',win,x);return}
   if(k==='read'&&mode==='receipt'&&x===receiptCode){
     if(s.shift&&!s.list.find(o=>o.code===x)?.arrived)return;
     await send({op:'read',k:win,code:x},'close');return}
   if(['solo','coop','tutorial','start','practice','practice2','room','level','shared','track','music','dest','close','next'].includes(k))fx('select');
   if(k==='level'){
     difficulty=QX.nivel10(r,x).id;lobbyCode=$('joinCode')?.value||'';render();return
   }
   if(k==='reviews'){fx('open');open('reviews');return}
   if(k==='summary'){open('result');return}
   if(k==='music'||k==='track'){
     if(k==='track'){soundscape?.next();musicOn=true}else musicOn=!musicOn;
     soundscape?.music(musicOn);savePref('noMusic',!musicOn);seat?.syncAudio();
     if(musicOn&&!muted)soundscape?.start();
     if(mode)render();else avisar(musicOn?'♫ '+soundscape?.title:'Música en pausa');return
   }
   if(mode==='lost')return;
   if(k==='close'){
     if(['coop','config19','turnos19'].includes(mode)){warning='';open('duo19');return}
     if(mode==='duo19'){open(trainingRoom?'tutorial':'modes');return}
     if(mode==='reviews'&&['balance','end'].includes(s.phase))open('result');else if(['solo','tutorial'].includes(mode))open('modes');else close();return}
   if(k==='mute'||k==='instant'){
     if(k==='mute'){muted=!muted;savePref('mute',muted);soundscape?.mute(muted);seat?.syncAudio();if(!muted)soundscape?.start();if(muted){foley('stop');if(audio)audio.close().catch(()=>{});audio=null}}else{instant=!instant;savePref('fast',instant);if(instant&&mode==='story')revealed=pages[page].text.length;if(instant&&inks.helpText09)tickInk('helpText09')}
     render();write(0);return
   }
   if(k==='next'){next();return}
   if(k==='skip'){if(!pages[page].cold)skip=true;after();return}
   if(k==='libreria18'){link16({sede:pick16,banco:1,libreria:1});return}
   if(k==='sandbox'){const url=new URL(location.href);for(const key of ['sala','tutorial','tienda','dopamine','laboratorio','mapa','sede','volver'])url.searchParams.delete(key);url.searchParams.set('banco','');location.href=url.href;return}
   if(k==='duo19'||k==='practice2'){trainingRoom=k==='practice2';warning='';lobbyCode='';open('duo19');return}
   if(['coop','config19','turnos19'].includes(k)){warning='';open(k);return}
   if(k==='sides19'){reverse19=!reverse19;render();return}
   if(k==='start19'||k==='resume19'){
     if(k==='start19'&&!trainingRoom&&QX.dividida19.saved()&&!window.confirm('¿Reemplazar la partida en pantalla dividida de esta pestaña?'))return;
     if(!QX.dividida19.start({resume:k==='resume19',practice:trainingRoom,difficulty,incidencias:inc16,reverse:reverse19})){
       warning='La partida ya no está disponible en esta pestaña.';render()
     }
     return
   }
   if(['solo','tutorial','info','list'].includes(k)){open(k);return}
   if(k==='hints'){help=!help;status();draw();if(mode)render();return}
   if(k==='swap'){if(!seat&&!busy&&!s.one){clear();connection.swap()}return}
   if(k==='share'){
     let url=new URL(location.href);url.searchParams.set('sala',connection.code);
     try{await navigator.clipboard.writeText(url.href);avisar('Enlace copiado · '+connection.code)}
     catch{window.prompt('Comparte este enlace',url.href)}return
   }
   if(['start','create','join','resume','practice','shared','sharedResume'].includes(k)){
     if(busy)return;busy=true;beep(1,590,.018);
     try{
       if(k==='practice'||k==='start'||k==='resume'){
         const practice=k==='practice'||(k==='start'&&!trained());
         replay=!!(k==='practice'&&soloSaved());
         soloSpeed=k==='practice'?.5:r.velocidadesEnsayo[+x]||1;
         await connection.local(practice?1:soloSpeed,k==='resume',practice,true,difficulty,null,null,inc16);if(connection.relocating)return;
         if(practice){restShown=false;open('guide11');return}
       }else if(k==='shared'||k==='sharedResume'){
         await connection.local(trainingRoom?1:.5,k==='sharedResume',trainingRoom,false,difficulty,null,null,inc16);if(connection.relocating)return;
       }else{
         lobbyCode=$('joinCode')?.value.trim().toUpperCase()||lobbyCode;await connection.connect(k,k==='join'?lobbyCode:'',trainingRoom,difficulty,inc16);if(connection.relocating)return;
         trainingRoom=!!s.practice;
         const url=new URL(location.href);url.searchParams.set('sala',connection.code);
         if(trainingRoom)url.searchParams.set('tutorial','2');else url.searchParams.delete('tutorial');
         history.replaceState(null,'',url)
       }
       if(s.phase==='prep'&&!connection.solo)open('room');
       else if(k==='shared')story(['practica'],close);
       else if(['prep','live','close'].includes(s.phase)){close();if(s.camp)header16()}
     }catch(e){warning=e.message;if(mode==='modes'||mode==='solo'||mode==='tutorial')avisar('No se pudo iniciar · '+warning,'aviso');render()}finally{busy=false}
     return
   }
   if(k==='enterRoom'){close();return}
   if(k==='buy'){if(busy)return;await send({op:'buy',x});if(connection.solo&&!s.one&&s.phase==='balance'){connection.swap();await send({op:'buy',x})}return}
   if(k==='weight'||k==='dest'){
     const q=pc();if(!q?.scale||mode!=='win')return;
     await send({op:'guideField',k:win,code:q.id,field:k,x:k==='weight'?x:+x,at:q.scale.at,previous:q.scale[k]??null});return
   }
   if(k==='loss'&&!window.confirm('¿Registrar '+x+' como extraviada? Se conserva el reclamo y se retira del circuito.'))return;
   if(k==='print'){if(desk.querySelector('[data-c="print"]')?.disabled||!pc()){fx('error');return}if(dest<0||dest!==pc()?.center){avisar('Selecciona el destino de la caja','aviso');return}send({op:k,k:win,code:pc()?.id,x:dest,weight,at:pc()?.scale?.at},'close');return}
   if(['mark','draft','save','record','present','release','call','receive','serve','loss'].includes(k)){
     const field=k==='mark'?'mark':k==='draft'?'entry':null;
     const previous=field?s.rows.find(row=>row.codigo===x)?.[field]??null:undefined;
     send({op:k,k:win,code:x,x:y,previous},['release','receive','serve','present','call'].includes(k)?'close':null)
   }
 }
 desk.onclick=ui.onclick=e=>{let el=e.target.closest('[data-c]');if(el&&!el.disabled)click(el.dataset.c);else if(mode==='story'&&!e.target.closest('button'))next()};
 function key(e){
   if(electricity?.active)return electricity.key(e);
   const k=e.code;
   if(starting){e.preventDefault();return true}
   if(mode==='menu'){
     if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing||['F5','F11','F12'].includes(k))return true;
     e.preventDefault();if(!e.repeat)playIntro();return true
   }
   if(desktop?.active==='intranet'&&!desktop.menu&&e.target.closest?.('input')&&k!=='Escape'&&k!=='F8')return portal?.key(e);
   if(e.repeat&&(mode||['Tab','KeyH','KeyT','F2','KeyE'].includes(k))){if(k!=='Tab')e.preventDefault();return true}
   if(k==='KeyM'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest?.('input,select,textarea')){
     e.preventDefault();if(!e.repeat)click(e.shiftKey?'track':'music');return true
   }
   if(k==='KeyR'&&(mode==='reviews'||(!mode&&s&&!s.practice))){e.preventDefault();if(!e.repeat)click(mode==='reviews'?'close':'reviews');return true}
   if(k==='F2'){e.preventDefault();return true}
   if(mode){
     if(desktop&&k==='F8'){e.preventDefault();click('xp:abrir:intranet');return true}
     if(desktop?.key(e,desk))return true;
     if(desktop&&k==='KeyE'&&e.target.closest?.('button[data-c^="xp:"]')){
       e.preventDefault();e.target.click();return true
     }
     if(['map16','lab16'].includes(mode)&&k==='Escape'){e.preventDefault();open('modes');return true}
     if(mode==='modes'){
       if(k==='Escape'){e.preventDefault();open('menu')}
       if(k==='Tab'&&!e.shiftKey&&!e.target.closest?.('button')){
         e.preventDefault();desk.querySelector('[data-c="settings"]')?.focus();return true
       }
       if(/^Digit[123]$/.test(k)){e.preventDefault();select(+k.slice(-1)-1);click(paths[selected][0]);return true}
       if(['ArrowLeft','KeyA','ArrowRight','KeyD','ArrowUp','KeyW','ArrowDown','KeyS'].includes(k)){e.preventDefault();select(selected+(['ArrowLeft','KeyA','ArrowUp','KeyW'].includes(k)?-1:1));desk.querySelectorAll('.route04 button')[selected]?.focus()}
       if(['Enter','NumpadEnter','Space','KeyE'].includes(k)){
         e.preventDefault();
         const target=e.target.closest?.('button')?.dataset.c;
         click(['settings','bank'].includes(target)?target:paths[selected][0])
       }
       return true
     }
     if(mode==='shipment'&&['KeyE','Enter','NumpadEnter','Space'].includes(k)&&!e.target.closest?.('button')){
       e.preventDefault();desk.querySelector('[data-c^="receive:"]:not(:disabled)')?.click();return true
     }
     if(['guide11','rest11','receipt'].includes(mode)&&(k==='KeyE'||k==='Enter'||k==='NumpadEnter'||k==='Space')&&!e.target.closest?.('button')){
       const command=mode==='guide11'?'guideGo':mode==='rest11'?'restNext':s.list.find(o=>o.code===receiptCode)?.read?'close':'read:'+receiptCode;
       e.preventDefault();click(command);return
     }
     if(k==='Escape'&&(mode==='guide11'||mode==='rest11')){e.preventDefault();close();return true}
     if(['lab16','map16'].includes(mode)&&k==='Escape'){e.preventDefault();click('toModes');return true}
     if(mode==='map16'&&k==='Enter'&&!e.target.closest?.('button')){e.preventDefault();click(soloSaved()?'resume':'config16');return true}
     if(mode==='trained'&&k==='Enter'){e.preventDefault();exitMenu();return true}
     if(mode==='story'&&k==='Escape'&&!pages[page].mandatory){e.preventDefault();click('skip');return true}
     if(mode==='story'&&(k==='KeyE'||k==='Enter'&&!e.target.closest?.('button'))){e.preventDefault();next()}
     else if(k==='Escape'&&['list','D1','pc','win','info','seal16','solo','coop','duo19','config19','turnos19','tutorial','reviews','receipt','shipment'].includes(mode)){e.preventDefault();click('close')}
     else if(mode==='list'&&k==='KeyT')close();
     else if(desktop?.active==='win'&&k==='KeyE'){
       e.preventDefault();
       if(!pc()&&desk.querySelector('[data-c="call"]:not(:disabled)'))click('call');
       else click('print')
     }
     else if(mode==='coop'&&k==='Enter'&&e.target===$('joinCode')){e.preventDefault();click('join')}
     else if(['solo','coop','duo19','config19','turnos19','tutorial','room'].includes(mode)){
       let picks=[...desk.querySelectorAll('.choices button:not([disabled])')];
       if(['ArrowUp','ArrowDown'].includes(k)&&picks.length){e.preventDefault();let n=picks.indexOf(document.activeElement);picks[n<0?0:(n+(k==='ArrowUp'?-1:1)+picks.length)%picks.length].focus()}
       if(k==='Enter'&&!e.target.closest?.('button,input')&&picks.length){
         e.preventDefault();click(mode==='config19'?picks.find(el=>el.classList.contains('gold')).dataset.c:picks[0].dataset.c)
       }
     }
     return true
   }
   if(k==='Tab'){e.preventDefault();if(connection.solo&&!s.one)click('swap');return true}
   if(k==='KeyT'){e.preventDefault();if(s.order)open('list');else avisar('Recibe la orden en D1');return true}
   if(k==='KeyH'){e.preventDefault();help=!help;status();draw();return true}
   if(k==='Escape'&&!document.pointerLockElement){open('info');return true}
   return false
 }
 // Al mirar dentro de la caja, inclinarse sobre el mesón sin mover el
 // cuerpo ni cambiar la puntería que valida el servidor.
 let lean=0,mat;
 function leanOver(dt){
   if(!s?.drawers||mode||D||quietMotion){lean=0;return}
   let target=0;
   for(const job of s.list){
     if(job.pack?.placedAt==null||!job.win||me.bundle&&me.bundle.win!==job.win)continue;
     const m=QX.sitios['work'+job.win],x=a.x-m.x,z=a.z-m.z,d=Math.hypot(x,z);
     if(z<.3||d>1.74)continue;
     const aim=Math.atan2(x,z),turn=Math.atan2(Math.sin(a.yaw-aim),Math.cos(a.yaw-aim));
     const off=Math.hypot(turn*d,(a.pitch-Math.atan2(m.y-1.62,d))*d);
     if(off<.32){
       mat=m;target=Math.min(1,(.32-off)/.19);break
     }
   }
   lean+=Math.sign(target-lean)*Math.min(Math.abs(lean-target),dt*4.6)
 }
 function benchView(eye){
   if(!lean)return [eye,a.yaw,a.pitch];
   const u=lean*lean*(3-2*lean),dx=a.x-mat.x,dz=a.z-mat.z,d=Math.max(.01,Math.hypot(dx,dz));
   const focus=[mat.x+.392*dx/d,2.035,mat.z+.392*dz/d];
   const pitch=a.pitch+u*(Math.atan2(1.14-focus[1],.392)-Math.atan2(mat.y-1.62,d));
   return [eye.map((v,j)=>v+u*(focus[j]-v)),a.yaw,pitch]
 }
 function update(dt){
   electricity?.update(dt);leanOver(dt);
   if(talk&&talk.t<1){talk.t=Math.min(1,talk.t+dt/.42);draw()}
   if(front()&&mode!=='modes'&&!quietMotion){cinema+=dt;draw()}
   if(mode==='story')write(dt);
   if(mode==='info'&&soundscape&&desk.querySelector('.album10 strong')?.textContent!==soundscape.title)render();
   const id=mode?'coachText09':'helpText09';
   if(inks[id]&&!inks[id].done)tickInk(id);
   if(inks.client13&&!inks.client13.done&&$('client13'))tickInk('client13');
   if(farewell){
     if(performance.now()>farewell.until){farewell=null;status()}
     else if(!mode&&!inks.thanks13.done)tickInk('thanks13')
   }
   if(stampUntil&&performance.now()>stampUntil){stampUntil=0;$('stamp04').hidden=true}
   if(camera&&(!mode||zoom<1)){
     zoom=Math.min(1,Math.max(0,zoom+(mode?1:-1)*dt/.36));if(!zoom)camera=null;
     desk.style.setProperty('--progress',String(Math.max(0,(zoom-.94)/.06)));draw()
   }
   if(!mode&&s&&Math.abs(prevTilt-a.yaw)>.09){prevTilt=a.yaw;status()}
 }
 // El PC queda detrás al volver al mesón. El encuadre deja sitio a
 // la boleta a un lado, o abajo en un teléfono en posición vertical.
 function conversationView(){
   const {start,w,t}=talk,m=QX.sitios['v'+w],u=t*t*(3-2*t);
   const W=window.innerWidth,H=window.innerHeight,wide=W>H;
   const dst=[m.x,wide?1.59:1.5,wide?5.14:5.68],base=Math.atan2(1.342-dst[1],dst[2]-3.2);
   const yaw=wide?Math.atan(Math.min(.54,.175*W/H/.728)):0;
   const pitch=wide?base:base-Math.atan(.29*H/(.728*Math.min(H,W/1.13)));
   const lerp=(a,b)=>a+(b-a)*u;
   return [start[0].map((v,j)=>lerp(v,dst[j])),start[1]+u*Math.atan2(Math.sin(yaw-start[1]),Math.cos(yaw-start[1])),lerp(start[2],pitch)]
 }
 function view(){
   const board=electricity?.view();
   if(board){beacon.hidden=true;return board}
   if(!mode&&performance.now()<fachadaHasta){
     const x=14.1+(fachadaHasta-performance.now())*.00045;
     return [[x,1.51,-10],Math.atan2(x-9,-10),.061]
   }
   if(talk)return conversationView();
   if(mode==='menu')return QX.vistaLetrero(cinema,window.innerWidth/window.innerHeight);
   if(front())return (QX.arco15||QX.vitrina)(cinema,window.innerWidth/window.innerHeight);
   const eye=sim.camera();if(!camera||!zoom){const v=benchView(eye);showPoint(v);return v}
   // El mismo plano de imagen que usa el motor para WebGL y CPU.
   const W=window.innerWidth,H=window.innerHeight,F=.728*H*Math.min(1,W/H/1.13);
   const m=camera,e=zoom*zoom*(3-2*zoom),fit=Math.min(W*.89,H*.82*16/9),dst=[m.x,m.y,m.z+m.w*F/fit];
   desk.style.setProperty('--monW',fit+1+'px');desk.style.setProperty('--monH',fit*9/16+1+'px');
   return [eye.map((v,j)=>v+(dst[j]-v)*e),a.yaw+Math.atan2(Math.sin(-a.yaw),Math.cos(-a.yaw))*e,a.pitch*(1-e)]
 }
 function audioChanged(){
   musicOn=soundscape.enabled;muted=soundscape.muted;
   if(muted){foley('stop');if(audio)audio.close().catch(()=>{});audio=null}
   if(mode==='info')render()
 }
 if(seat)seat.audioChanged=audioChanged;
 else if(params?.has('visita')&&QX.planes[Number(params.get('visita'))]){
   const day=Number(params.get('visita')),tour=params.get('modo')==='tour';
   difficulty=QX.nivel10(r,params.get('nivel')).id;inc16=params.get('casos')!=='0';
   if(QX.mapa(day).i!==QX.local.i)entrar16(day,tour);
   else connection.local(1,false,false,true,difficulty,null,{day,tour,power:params.get('modo')==='corte'},inc16).then(()=>{if(tour)help=false;close(false);header16()}).catch(e=>{warning=e.message;open('offline')})
 }else if(params?.has('volver')){
   const dest=params.get('volver');lobbyCode=params.get('sala')||'';
   if(dest==='red')open('coop');
   click(dest==='red'?'join':dest==='duo'?'sharedResume':'resume')
 }else if(params?.has('mapa'))open('map16');
 else if(params?.has('laboratorio'))open('lab16');
 else if(window.PACK?.ensayo14&&!params?.has('inicio')){
   const {state,win,code}=window.PACK.ensayo14;
   connection.local(1,false,false,true,'normal',state).then(()=>open('shipment',win,code))
 }else if(params?.has('inicio')&&!params.has('sala')){
   const url=new URL(location.href);url.searchParams.delete('inicio');try{history.replaceState(null,'',url)}catch{}open('modes')
 }else open('menu');
 if(!seat&&!window.PACK)fetch('servicio.json').then(r=>r.ok?r.json():{}).then(v=>{
   server=!!v.salas;
   if(server&&params.has('sala')&&mode==='menu'){lobbyCode=params.get('sala').replace(/[^a-zA-Z2-9]/g,'').slice(0,6);open('coop')}
   else if(mode==='coop')render()
 }).catch(()=>{});
 return {key,update,view,open,close,audioChanged,
  get turn(){return s},get onlineRoom(){return !!connection.code},
  pause:v=>connection.pause(v),restart:()=>connection.restart(),vote:v=>connection.vote(v),
  exitTitle(){connection.stop();QX.portada()},
  shop:send,icon:basic.icon,
  get canEmote(){return !!s&&!busy&&!talk&&!zoom&&!enCierre&&['prep','live','close'].includes(s.phase)},
  async emote(kind){
    const result=await connection.command({op:'emote',kind});
    if(!result?.ok&&result?.msg)avisar(result.msg)
  },
  scene:v=>{projections.draw(v,front()?cinema:null);electricity?.draw()},step:connection.step,
  get powerActive(){return !!electricity?.active},get active(){return !!mode||netError||!!electricity?.active},get mode(){return mode},action:shift=>QX.accion03(sim,s,send,open,shift)}
};
