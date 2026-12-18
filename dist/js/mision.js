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
 const portrait=h=>'<span class="foto '+h+'" role="img" aria-label="Retrato de Vero"></span>';
 const getPref=key=>{try{return localStorage.getItem('qx3:'+key)==='1'}catch{return false}};
 const savePref=(k,v)=>{try{localStorage.setItem('qx3:'+k,v?'1':'0')}catch{}};
 let s,me,D=false,i=0,mode='',win=0,zoom=0,camera=null,prev='',pages=[],page=0,revealed=0,after,skip=false;
 // Antes de reanudar en otra sucursal, identificar el destino del cliente instalado.
 if(!seat&&!window.PACK)QX.serverReady=fetch('servicio.json',{signal:AbortSignal.timeout(6500)}).then(r=>r.ok?r.json():{}).then(v=>{
   if(v.desktop)QX.salaKey='qxPC:'+v.invite+':';
   return v
 }).catch(()=>({}));
 let muted=getPref('mute'),instant=getPref('fast'),audio,events=new Set(),acted=false,server=false,invite='',destination='',netError=false,help=true;
 let lastSound=0,prevHelp='',helper='',prevTilt=0,dest=-1,busy=false,lobbyCode='',warning='',tv='';
 // mode y win indican dónde está el jugador. Cambiar de aplicación no mueve su cámara.
 let desktop=null;
 let personal=null;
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
   if(!s?.camp||s.frenzy)return;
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
 const touring=()=>s?.one&&s.practice;
 const selectedBoth=()=>s?.samples?.ocho!=null&&s?.samples?.dopamine!=null;
 const showCoach=()=>help&&s?.practice;
 let difficulty='normal',musicOn=!getPref('noMusic');
 const level=()=>QX.nivel10(r,s?.difficulty||difficulty);
 const fx=name=>{if(!muted&&name)soundscape?.fx(name)};
 const rating=()=>s.rating==null?'—':s.rating.toFixed(1).replace('.',',');
 function playlist(){
   return '<section class="album10"><small>AMBIENT &nbsp; / &nbsp; '+(1+(soundscape?.index||0))+' DE '+(soundscape?.count||1)+'</small><strong>'+esc(soundscape?.title)+'</strong><div class="row">'+btn('music',musicOn?'Pausar música':'Activar música')+btn('track','Siguiente pista ›')+btn('mute',muted?'Activar sonido':'Silenciar todo')+'</div></section>'
 }
 const projections=QX.proyectar(O,sim,r),guia=O.guiaD1;
 const reading=()=>mode==='list'||mode==='D1';
 document.body.classList.add('mission');if(coarse)document.body.classList.add('touch03');
 $('bank').hidden=true;$('right').hidden=true;
 $('game').insertAdjacentHTML('beforeend','<div id="desk03" hidden></div><div id="stamp04" hidden role="status"></div><div id="beacon04" hidden aria-hidden="true"><div><span id="point04"></span><svg viewBox="0 0 40 34"><path d="M3 11 14 11 14 2 26 2 26 11 37 11 20 30Z" stroke-linejoin="round"/></svg></div></div><div id="ui03"></div><div id="critical"></div><div id="offline03" hidden>Se perdió la conexión. Reconectando a la sala…</div>');
 const marcador=QX.marcadorHUD?.($('game'),r);
 const jornada=QX.menuJornada?.({game:$('game'),accion:click,fx,esc,clock,coarse});
 const desk=$('desk03'),ui=$('ui03'),critical=$('critical');
 QX.enlazarTerminal10?.(desk);
 const portal=QX.intranet21?.({state:()=>s,desk,send,esc,btn,render,config,station:()=>win?'pc'+win:'pc'});
 const connection=seat?seat.link(sim,receive):QX.conexion({sim,config,onView:receive,onMotion:projections.motion,onDisconnect(v){netError=v;$('offline03').hidden=!v;clear()},onError(msg){warning=msg;open('offline')}});
 function beep(n=1,hz=900,volume=.035,len=.115,world=null,wave='sine',delay=0){
   if(muted)return;
   try{
    audio=audio||new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{});
    for(let k=0;k<n;k++){
      const v=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+delay+k*(len+.073);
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
 let cinema=0,tip=null,elapsed=0,prevCaption='',lastStage='';
 const front=()=>!s&&['menu','modes','single','solo','coop','duo19','config19','turnos19','tutorial','story','map16','lab16'].includes(mode);
 let frenzy=false;
 let starting=false,trainingRoom=params?.get?.('tutorial')==='2';
 const recorrido=QX.camaraBandas?.();
 let movimientoReducido=quietMotion||getPref('movimientoReducido');
 const bandas=seat?null:QX.selector09?.({
   desk,ejecutar:click,efecto:fx,guardar:savePref,sonido:soundscape,
   quiet:()=>movimientoReducido,
   animar:value=>{movimientoReducido=value;savePref('movimientoReducido',value);draw()},
   estado:()=>({
     rules:r,practice:trainingRoom,frenzy,waiting:!!s?.frenzy?.ready[i],partner:2-i,server,destination,pad:!!sim.hints?.usingPad,site:pick16,day:day16,incidents:inc16,difficulty,
     reverse:reverse19,trained:trained(),get save(){return mode==='map16'||mode==='solo'?connection.campaign:null},
     shared:!frenzy&&mode==='turnos19'&&connection.sharedSave&&connection.sharedSave!=='end',
     code:lobbyCode.toUpperCase(),coop:connection.code,ready:!!s?.online?.[1-i],busy:busy||starting,
     warning,relocating:connection.relocating
   }),
   ajustar(id,delta){
     const cycle=(v,n)=>(v+n+delta)%n;
     switch(id){
       case 'level':difficulty=r.dificultades[cycle(r.dificultades.findIndex(d=>d.id===difficulty),r.dificultades.length)].id;break;
       case 'cases16':inc16=!inc16;break;
       case 'sides19':reverse19=!reverse19;break;
       case 'sede16':pick16=cycle(pick16,QX.sedes.length);break;
       case 'dia16':day16=cycle(day16,QX.sedes[pick16].planes.length);break;
       case 'branch':pick16=delta;day16=0;break;
       case 'audio':audioChanged();break
     }
   }
 });
 async function playIntro(enter=true){
   if(starting||mode!==(enter?'menu':'modes'))return;
   starting=true;fx(enter?'confirm':'key');
   try{
     if(!enter)open('menu');
     desk.classList.add('moving');
     await recorrido.travel(enter,movimientoReducido);
     if(enter&&mode==='menu')open('modes')
   }finally{desk.classList.remove('moving');starting=false}
 }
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
     const vero=id==='speech'||id==='helpText09'||id==='coachText09';
     if(!vero||/[\p{L}\d]/u.test(text[count-1])){
       fx(vero?'vero':'type');lastSound=performance.now()
     }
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
   const t=(performance.now()-job.start)/1000;
   const n=(instant||quietMotion)?job.text.length:t*52+1;
   paintInk(id,job.text,n);job.done=n>=job.text.length;
   if(id==='helpText09'||id==='coachText09'){
     const host=$(id)?.closest('#tip03,.coach04')?.querySelector('.foto');
     QX.vero.mini(host,'atenta',t,!movimientoReducido&&!job.done)
   }
 }
 function radio(){
   return '<article class="rec04">'+portrait('llamada')+
     '<div class="voz04"><h2>'+esc(words.guia.nombre)+'</h2>'+paragraph()+
     '<div class="track04" aria-label="Mensaje '+(page+1)+' de '+pages.length+'">'+
     pages.map((v,j)=>'<i class="'+(j<=page?'read':'')+'"></i>').join('')+'</div></div></article>'+
     '<footer>'+(pages[page].frenzy&&page===pages.length-1?'':btn('skip','Omitir mensaje'))+btn('mute',muted?'Activar sonido':'Silenciar')+'<button id="next03" data-c="next">Siguiente</button></footer>'
 }
 function showPoint(view){
   if(QX.ajustes?.ui.hideHints){beacon.hidden=true;return}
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
     await connection.local(soloSpeed,false,false,true,difficulty,null,null,inc16,personal);
     $('toast').hidden=true;close();curtain();stamp(badge16(),'07:00 · Marca tu entrada en Personal');
   }catch(error){warning=error.message;open('offline')}
   finally{changingDay=false}
 }
 let stampUntil=0;
 // Cubrir el intercambio de estados sin retrasar el reloj ni los votos de la sala.
 function curtain(){
   if(!seat?.i)QX.carga?.durante()
 }
 function stamp(code,text){
   stampUntil=performance.now()+1810;
   const receipt=$('stamp04');
   receipt.innerHTML='<strong>✓ &nbsp; '+esc(code)+'</strong><span>'+esc(text)+'</span>';
   receipt.hidden=!!mode;beep(1,977,.017,.26,null,'triangle')
 }
 function sound(e){
   if(s.frenzy&&e.kind==='bocina')avisar('Camión en D1 · Recibe la guía');
   if(s.frenzy&&e.kind==='golpe')avisar('¡Golpe en la '+QX.numero(e.v)+'! · Vitrina '+(r.resistenciaVentana-s.damage.length)+' / '+r.resistenciaVentana,'aviso');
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
   if(e.kind==='caida')avisar(e.code+' · Estado de la caja '+e.v+' %','aviso');
   if(e.kind==='estropeada')avisar(e.code+' · Caja estropeada · −'+e.v+' de prestigio','aviso');
   if(e.kind==='atrapada')avisar(e.code+' · Recibida en las manos');
   if(e.kind==='impacto')avisar(e.v?'¡En la cara! · Aturdido':'¡Ay! La caja te golpeó','aviso');
   if(e.kind==='resbala')avisar('Se te resbaló la caja · Recupera energía y baja el estrés','aviso');
   if(e.kind==='opinion'){if(!seat?.i)fx('arrival');if(!mode)avisar('Nueva reseña · '+e.v+' ★ · '+rating()+' de 5')}
   if(e.kind==='descarga'){if(!seat?.i)fx('arrival');avisar('Segunda descarga · '+e.code+' en '+e.v)}
   if(e.kind==='llego'&&!seat?.i)fx('arrival');
   if(e.kind==='bocina'&&!seat?.i){beep(2,296,.12,.41,QX.sitios.D1,'square');beep(2,370,.11,.42,QX.sitios.D1)}
   if(e.kind==='recibo'&&!seat?.i)foley('papel');
   if(!muted&&!seat?.i&&(seat||!D||s.one)&&['drawer14','carton14','doblar14','espuma14','cinta14','objeto14'].includes(e.kind))foley(e.kind,e.v);
   if(e.kind==='sellada14'&&!D)avisar(e.code+' · Caja sellada. Pésala en la '+(QX.numero(e.v===6?6:4)+'.'));
   if(e.kind==='apertura'&&s.shift&&!s.frenzy)stamp('ABIERTO','Primer turno en camino');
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
 sim.alertaDetector=()=>{fx('error');avisar('Detector de cajas · Paso bloqueado. Las encomiendas viajan por las bocas B.','aviso')};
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
 // Escuchar la presentación una vez por turno. En pantalla dividida los
 // dos operadores comparten los altavoces y el reloj de la partida.
 let ultimaPresentacion=null;
 function sonidoEspecial(){
   if(seat?.i)return;
   const p=s.shift?.people?.find(h=>h.especial22&&h.step==='atencion');
   if(p?.presentado22==null){ultimaPresentacion=null;return}
   const key=[s.day,s.attempt,p.no,p.presentado22].join('/');
   if(key===ultimaPresentacion)return;
   ultimaPresentacion=key;
   const age=(s.clock-p.presentado22)/1000;
   if(age>1.3)return;
   const pos={x:p.x,y:1.15,z:p.z},speed=s.speed||1;
   for(const [m,at,len,wave,amp] of QX.figuras22?.notas?.(p.especial22)||[]){
     if(at<age-.08)continue;
     beep(1,440*2**((m-69)/12),amp*.60,(len+.10)/speed,pos,wave,Math.max(0,at-age)/speed)
   }
 }
 // Un solo registro por equipo. Fuera del servidor el HTML usa una tabla local.
 let scoreTicket,board,signed,shownName;
 const scoreMode=()=>s.one?'solo':'duo';
 const seatTwo=()=>!!seat?.i||!!(connection.code&&s.i);
 const scoreKey=()=> 'qx:frenesi:'+scoreMode();
 function localScores(){
   try{const rows=JSON.parse(localStorage.getItem(scoreKey()));if(Array.isArray(rows))return rows.slice(0,10)}catch{}
   return []
 }
 const scoresRequest=async data=>{
   const msg={mode:scoreMode(),...data};
   if(window.PACK||location.protocol==='file:')throw Error('Local');
   if(connection.score)return connection.score(msg);
   const response=await fetch('sala',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(msg),signal:AbortSignal.timeout(4800)});
   if(!response.ok)throw Error('Local');
   return response.json()
 };
 function scoring(){
   signed=shownName=board=null;
   if(!seatTwo()&&!connection.code)scoreTicket=scoresRequest({type:'startScore'}).then(r=>r.ticket).catch(()=>null)
 }
 function results(){
   const f=s.frenzy;
   const form=seatTwo()?'<small id="qxSigner">J1 puede anotar el nombre del equipo.</small>':
     '<form id="qxSign"><input aria-label="Nombre para la tabla" placeholder="'+(s.one?'Tu nombre':'Nombre del equipo')+'" autocomplete="off" maxlength="16" required>'+
     '<button type="submit" class="gold">Anotar</button></form>';
   return '<article class="qx-final" style="--fade:160ms"><small>Q-EXPRESS &nbsp; / &nbsp; FRENESÍ &nbsp; / &nbsp; '+(s.one?'1 JUGADOR':'DÚO')+'</small>'+
     '<h1>'+clock(s.t)+'</h1><strong>'+(s.reason==='ventana'?'Vitrina rota':'Tiempo agotado')+'</strong>'+
     '<p>'+f.delivered+' retiros &nbsp;·&nbsp; '+f.accepted+' envíos &nbsp;·&nbsp; '+(f.delivered+f.accepted)+' pedidos</p>'+
     form+'<div id="qxScoreNote" role="status"></div><h2 id="qxRankTitle">Mejores tiempos</h2>'+
     '<div id="qxRanks"></div><footer>'+(!seatTwo()?btn('retry','Otra partida','gold'):'')+btn('exit','Menú principal')+'</footer></article>'
 }
 function showScores(rows,local=false,rank){
   if(!$('qxRanks'))return;
   $('qxRankTitle').textContent='Mejores tiempos · '+(local?'Este dispositivo':'Servidor');
   $('qxRanks').innerHTML=rows.length?rows.map(({name,time,count},n)=>
     '<div'+(rank===n+1?' class="qx-mine"':'')+'><b>'+fmt(n+1)+'</b><span>'+esc(name)+'</span><small>'+esc(count)+' ped.</small><strong>'+clock(time)+'</strong></div>'
   ).join(''):'<div class="qx-empty">Aún no hay marcas.</div>'
 }
 async function readScores(){
   const current=board;
   try{
     const {rows}=await scoresRequest({type:'scores'});
     if(current===board&&!signed)showScores(rows)
   }catch{if(current===board&&!signed)showScores(localScores(),true)}
 }
 function registerScores(){
   board=$('qxRanks');
   readScores();
   const form=$('qxSign');if(!form)return;
   const input=form.querySelector('input'),note=$('qxScoreNote');
   note.textContent=window.PACK?'La marca queda en este dispositivo.':'Al anotar, compartes tu alias y tu marca.';
   input.onkeydown=e=>e.stopPropagation();
   form.onsubmit=async e=>{
     e.preventDefault();if(signed)return;
     const name=input.value.trim().replace(/\s+/g,' ');
     if(!/^[\p{L}\p{N} ._'-]{1,16}$/u.test(name)){note.textContent='Escribe un nombre de hasta 16 letras o números.';input.focus();return}
     signed=true;
     const f=s.frenzy,score={name,time:s.t,count:f.accepted+f.delivered};
     const attempt=s.attempt,reason=s.reason,session=board;
     form.querySelector('button').disabled=true;
     let rank,rows,local=false;
     try{
       const ticket=await scoreTicket;
       if(!connection.code&&!ticket)throw Error('Local');
       ({rank,rows}=await scoresRequest({...score,reason,attempt,ticket,type:'score'}))
     }catch{
       local=true;
       const sorted=[...localScores(),score].sort((a,b)=>b.time-a.time||b.count-a.count);
       rank=sorted.indexOf(score)+1;rows=sorted.slice(0,10);
       try{localStorage.setItem(scoreKey(),JSON.stringify(rows))}catch{
         note.textContent='No se pudo guardar la marca.';signed=false;form.querySelector('button').disabled=false;return
       }
     }
     if(session!==board)return;
     form.hidden=true;
     note.textContent=name+' · '+(rank<=10?'Puesto '+rank:'Fuera del top 10')+(local?' · Solo en este dispositivo':'');
     showScores(rows,local,rank);fx('save');
     if(seat)seat.shareScore(name,rows,local,rank)
   }
 }
 let countText='';
 let countdown;
 function showCountdown(){
   if(!countdown){
     countdown=document.createElement('div');countdown.id='qxCountdown';countdown.hidden=true;
     $('game').appendChild(countdown)
   }
   const f=s.frenzy,remaining=Math.ceil((f.prep+3000-s.clock)/1000);
   const value=s.phase!=='live'||s.clock<f.prep||s.clock>=f.prep+3900?'':remaining>0?String(remaining):'¡YA!';
   if(value===countText)return;
   countText=value;countdown.hidden=!value;countdown.textContent=value;
   if(value){
     if(!seat?.i)beep(1,remaining>0?553:1106,.085,remaining>0?.11:.29);
     if(!movimientoReducido)countdown.animate?.([{opacity:.15,transform:'scale(1.32)'},{opacity:1,transform:'scale(1)'}],{duration:205,easing:'ease-out'})
   }
 }
 function receive(v){
   const oldDay=s?.day,first=!s,change=first||s.day!==v.day||s.attempt!==v.attempt,phase=first||s.phase!==v.phase,swap=!first&&s.i!==v.i;
   s=v;i=s.i;me=s.players[i];D=me.y>2.1;
   if(s.frenzy){
     if(change)scoring();
     showCountdown();
     if(s.frenzy.signed&&seatTwo()&&shownName!==s.frenzy.signed&&$('qxSigner')){
       shownName=s.frenzy.signed;$('qxSigner').textContent='Equipo · '+shownName;readScores()
     }
   }
   sonidoEspecial();
   document.body.classList.toggle('touring11',!!touring());
   projections.sync(s,!connection.solo);electricity?.receive(s);draw();
   if(QX.energia?.off(s)){stampUntil=0;farewell=null}
   if(s.frenzy&&s.phase==='live'&&mode==='room')close();
   if(s.phase==='lost'){
     if(mode!=='lost'){
       if(s.frenzy)sim.resetTurn?.();
       foley('stop');if(audio)audio.close().catch(()=>{});audio=null;beep(1,s.reason==='ventana'?85:532,.23,.62,null,s.reason==='ventana'?'sawtooth':'triangle');
       $('toast').hidden=$('diag').hidden=$('offline03').hidden=true;open('lost');if(s.frenzy)registerScores()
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
     if(phase){beep(3,840);open('result');if(!first)curtain()}
     else if(mode==='result'||mode==='reviews')render();return
   }
   if(change||swap){marcador?.limpiar();jornada?.cerrar()}
   if(change)farewell=null;
   if(change&&!first&&s.day===oldDay){
     sim.resetTurn?.();restShown=false;prevHelp='';lastStage='';events.clear();
     $('toast').hidden=true;camera=null;zoom=0
   }
   if(change&&!first){
     close(s.one&&!sim.paused?.());
     const relato=!s.camp&&!s.one&&s.day!==oldDay;
     if(!relato)curtain();
     if(s.camp)header16();else if(relato)story([s.day===1?'inicio_costa':s.descarga?'inicio_descarga':'inicio_regular'],close,true);
     else stamp('Día '+(s.day+1)+' · '+s.name,s.descarga?'Doble descarga · 2.ª tanda en B3 a los '+s.descarga.enS+' s':'07:00 · Marca tu entrada en Personal')
   }
   if(swap){
     if(['pc','win','list','D1','info','receipt','shipment'].includes(mode))close();
     $('toast').hidden=true;clear();prevHelp='';
   }
   if(reading()&&s.boardOwner!==i)close();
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
   pages=ids.flatMap(id=>scenes[id].paginas.map((text,j)=>({
     text:id==='primer_turno'?text.replace('{nombre}',personal.nombre):text,
     cold:scenes[id].formato==='radio',campana:id==='primer_turno',frenzy:id==='frenesi',marca:scenes[id].gestos?.[j],exp:scenes[id].expresion,mandatory})));
   if(s?.one&&!s.shift&&ids[0]==='inicio_costa')pages[0].text='Hoy llegan dos retiros con quince segundos de diferencia. Tenlos listos en la mesa si la compraste.';
   if(s?.shift&&['inicio_costa','inicio_regular'].includes(ids[0])){
     const plan=QX.volumen13(s.day);
     pages[0].text='Hoy el camión trae '+plan.retiros+' cajas y hay '+plan.envios+' envíos. Llamen a la gente sentada con «Llamar siguiente» en el PC.'
   }
   if(ids[0]==='inicio_descarga')pages[0].text='Hay una segunda descarga a los '+s.descarga.enS+' segundos. Sigue atendiendo y ordena '+s.descarga.codigo+' cuando llegue a '+s.descarga.canal+'. Actualiza la lista y el inventario.';
   // Omitir, pulsar E y el avance automático comparten una sola salida.
   page=0;
   after=()=>{
     after=null;
     return QX.carga.durante(next,true)
   };
   startPage()
 }
 let guion,tiempoVero=0,entrada=0;
 function startPage(){
   const v=pages[page];
   if(!page)tiempoVero=0;
   guion=QX.vero.guion(v.text,v.marca,v.cold?26:u.caracteresPorSegundo);
   entrada=v.cold&&!page&&!movimientoReducido?1.18:0;
   elapsed=0;revealed=instant?v.text.length:1;
   open('story');write(0)
 }
 function write(dt){
   if(mode!=='story'||!after||QX.carga?.activa)return;
   const v=pages[page];
   elapsed+=dt;tiempoVero+=dt;
   const lectura=Math.max(0,elapsed-entrada);
   revealed=Math.max(revealed,guion.letras(lectura));
   const foto=desk.querySelector('.foto');
   if(v.cold&&(elapsed<=entrada+dt||!foto.style.transform)){
     // Un único iris durante toda la llamada, incluso al silenciar o cambiar de página.
     const avance=entrada?Math.min(1,elapsed/entrada):1;
     const fase=Math.max(0,Math.min(1,(avance-.21)/.57));
     const crece=fase*fase*(3-2*fase);
     const copia=Math.max(0,Math.min(1,(avance-.73)/.26));
     foto.style.opacity=String(Math.max(0,Math.min(1,(avance-.08)*14)));
     foto.style.transform='translateY('+(19*(1-crece))+'dvh) scale('+(.015+.985*crece)+')';
     foto.style.setProperty('--retrato',Math.min(1,crece*3));
     desk.style.setProperty('--dialogo',copia)
   }
   const edad=elapsed-entrada-guion.inicio+(guion.gesto==='saludo'?.33:0);
   QX.vero.dibujar(foto,{t:tiempoVero,exp:guion.gesto||v.exp,gesto:guion.gesto,edad,
     hablando:elapsed>=entrada&&lectura<guion.duracion,quiet:movimientoReducido});
   paintInk('speech',v.text,revealed);
   const label=revealed<v.text.length?u.completar:page===pages.length-1&&v.cold?(v.frenzy?'Aceptar  ›':v.campana?'Comenzar  ›':'Volver al tutorial  ›'):u.avanzar+'  ›';
   const boton=$('next03');if(boton.textContent!==label)boton.textContent=label;
   if(v.cold&&(!v.frenzy||page<pages.length-1)&&lectura>guion.duracion+1.8)next()
 }
 function next(){
   if(busy||!after)return;
   if(elapsed<entrada)elapsed=entrada;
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
   if((k==='list'||k==='D1')&&s?.boardOwner!==i){
     avisar(s?.boardOwner!=null?'La tablilla la lleva J'+(s.boardOwner+1)+' · Acércate para recibirla':'Recoge la tablilla en Documentos · D1');return
   }
   if(reading())guia.close();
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
   if(reading()){guia.open(desk,k,click,foley);foley('hoja')}
   if(k==='win'||k==='pc'){camera=k==='pc'?QX.escritorio:QX.puestos[w-1];readScale();desk.style.setProperty('--progress',quietMotion?'1':'0');zoom=quietMotion?1:0;fx('open')}
   else camera=null;
   if(!camera)zoom=0;
   render();if(s)status();draw()
 }
 function close(focus=true){
   if(reading()){guia.close();foley('hoja')}
   bandas?.hide();portal?.clear();desktop=null;talk=null;if(quietMotion){zoom=0;camera=null}mode='';desk.hidden=true;desk.replaceChildren();hud.hidden=false;clear();draw();if(s)status();if(focus)sim.centrarRaton?.()}
 function exitMenu(){
   if(seat)return seat.exit();
   connection.stop();link16({inicio:1})
 }
 function render(){
   if(bandas&&((front()&&mode!=='story')||mode==='room')){bandas.show(mode);return}
   bandas?.hide();
   if(reading()){
     const coach=showCoach()?QX.ayudaPanel(s,mode,win,dest):null;
     if(coach&&sim.hints?.keys)coach.text=sim.hints.keys(coach.text);
     guia.refresh(s,coach);return
   }
   let out='',cl=mode,sub='',heading='',body='',foot='',fixed=false;
   if(mode==='seal16'){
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
   }else if(mode==='lost'&&s.frenzy){
     out=results()
   }else if(mode==='lost'){
     const m=words.derrotas[s.reason];
     const actions=s.reason==='apagon'?
       '<div class="powerRetry">'+(s.canCheckpoint?btn('checkpoint','Reiniciar punto de control (tablero)','gold'):'')+
       btn('retry','Reiniciar jornada',s.canCheckpoint?'':'gold')+btn('exit','Volver al menú principal')+'</div>':
       (s.camp?btn('retry','Reintentar este día','gold'):'')+btn('exit',u.volver);
     out='<article style="--fade:'+u.fundidoDerrotaMs+'ms"><h1>'+m.titulo+'</h1><h2>'+m.causa+'.</h2><p>'+m.texto+'</p><p>'+m.remate+'</p>'+actions+'</article>'
   }else if(mode==='story'){
     const v=pages[page];if(v.cold){cl='radio04';out=radio()}else out='<div class="phone"><div class="credential">'+portrait(v.exp)+'<div class="stripe"></div><b>'+words.guia.nombre+'</b><small>'+words.guia.cargo+'</small></div><div class="speecharea"><header><strong>EN LÍNEA &nbsp; / &nbsp; VERO</strong><span>'+fmt(page+1)+' / '+fmt(pages.length)+'</span></header>'+paragraph()+'<div class="preferences">'+btn('mute',muted?'Sonido desactivado':'Sonido activado','quiet')+btn('instant',instant?'Texto instantáneo ✓':'Texto instantáneo','quiet')+'</div><footer>'+(v.mandatory?'<span></span>':btn('skip',u.omitir,'quiet'))+'<button id="next03" class="gold" data-c="next"></button></footer></div></div>'
   }else if(mode==='offline'){
     heading='Sesión desconectada';body='<p>'+esc(warning)+'</p>';fixed=true;foot=btn('exit',u.volver)
   }else if(mode==='reviews'){
     out=QX.resenas10({s,btn,esc,icon,final:['balance','end'].includes(s.phase)})
   }else if(mode==='result'){
     out=QX.cierre12({s,btn,esc,config,local:connection.solo,split:!!seat})
   }else if(mode==='info'){
     heading='Bitácora · '+floor(me);sub=s.name+' · '+(seat?'Pantalla dividida':connection.code?'Sala '+connection.code:s.one?'1 jugador':'Dúo por turnos');
     body=(s.frenzy?'<h3>Turno de fiestas · '+clock(s.t)+'</h3><p>'+s.frenzy.delivered+' retiros · '+s.frenzy.accepted+' envíos · +45 s por pedido. El camión vuelve cuatro minutos después de salir.</p>':s.camp?'<h3>'+badge16()+' · '+s.camp.titulo+'</h3><p>'+(s.incidencias===false&&s.camp.casos?'Rótulos y referencias cotejados.':s.camp.detalle)+' '+QX.local.detalle+'</p>':'')+auditReport()+'<section class="ask11"><b>Vero · '+esc(tip?.step)+'</b><p>'+esc(helper)+'</p></section>'+'<div class="row">'+btn('manual','Ayuda · Manual del trabajador','gold')+'</div>'+playlist()+(seat||s.one?'':connection.solo?'<p>Tab cambia de trabajador al salir del panel. Cada uno conserva lo que lleva en la mano.</p>':btn('share','Copiar enlace de sala'))+
      (s.phase==='close'?closeReport():'')+'<div class="row">'+btn('hints',help?'Ocultar ayuda':'Mostrar ayuda')+btn('instant',instant?'Texto instantáneo ✓':'Texto progresivo')+'</div>';
     foot=(s.test?btn('repeat16','Repetir el mismo plan'):'')+btn('exit',u.volver,'quiet')+btn('close','Volver al juego','gold')
   }else if(mode!=='pc'&&mode!=='win')return;
   let coach;
   const program=desktop?desktop.active:mode;
   if(showCoach()&&['pc','win'].includes(program)){
     coach=QX.ayudaPanel(s,program,win,dest);
     body='<aside class="coach04">'+portrait('atenta')+'<span><b>Vero</b> '+ink('coachText09',coach.text)+'</span></aside>'+body
   }
   if(desktop)out=QX.terminal10({s,desktop,portal,config,win,dest,weight,btn,esc,icon,coachHTML:body,closeReport,sim});
   if(!out)out='<div class="card03"><header><div><small>'+sub+'</small><h2>'+heading+'</h2></div>'+(!fixed?btn('close',icon('close')+'<span class="sr03">Cerrar</span>','x03'):'')+'</header><div class="content03">'+body+'</div>'+(foot?'<footer>'+foot+'</footer>':'')+'</div>';
   const customer=['shipment','receipt'].includes(mode)&&s?.list.find(o=>o.code===receiptCode)?.person;
   if(customer)out=out.replace('«'+esc(customer.text)+'»',ink('client13','«'+customer.text+'»'));
   if(sim.hints?.keys&&desktop?.active!=='intranet'&&s&&mode!=='lost')out=sim.hints.keys(out);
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
 // La fila táctil puede ocupar dos líneas al recoger la tablilla o cambiar de jugador.
 const measureHelp=window.ResizeObserver&&new ResizeObserver(rows=>{
   for(const {target} of rows){
     if(!target.isConnected||!target.offsetHeight)continue;
     const style=$('game').style;
     const key=target.id==='staff'?'--qx-cabecera':target.id==='quick'?'--qx-atajos':'--helpHeight';
     style.setProperty(key,Math.ceil(target.offsetHeight)+'px');
     if(target.id==='staff')style.setProperty('--qx-ancho',Math.ceil(target.offsetWidth)+'px')
   }
 });
 function status(){
   if(!s)return;
   const playing=['live','close','prep'].includes(s.phase);
   const hide=!playing||['room','story','offline','guide11','rest11'].includes(mode);
   ui.hidden=hide||!!mode;critical.hidden=hide;
   marcador?.actualizar(s,ui.hidden);
   if(hide||mode)beacon.hidden=true;
   if(ui.hidden||netError||electricity?.active||QX.energia?.off(s))jornada?.actualizar(null);
   $('stamp04').hidden=hide||!!mode||stampUntil<performance.now();
   if(hide)return;
   const lvl=level();
   let alarm=netError?'Recuperando la conexión…':'';
   if(s.restartRequested)alarm='Tu compañero quiere reiniciar '+(s.restartRequested==='checkpoint'?'el tablero':'la jornada')+'. Abre Pausa (F1). Ambos deben pulsar OK.';
   if(s.online&&!s.online[1-i])alarm+=(alarm?' · ':'')+'Compañero sin conexión';
   const danger=s.frenzy?s.list.filter(o=>o.red):s.shift?[]:s.list.filter(o=>o.red||o.level===1);
   critical.classList.toggle('compact',!!mode);
   const criticalText=(alarm?'<div class="network03">'+alarm+'</div>':'')+danger.map(o=>'<div class="urgent '+(o.red?'red':'orange')+'">'+(showCoach()?portrait('alerta'):'')+'<b>'+(s.frenzy?'¡Reclamo en la '+QX.numero(o.win)+'! · '+esc(o.code):line(o.red?'rojo':'naranjo',{codigo:o.code,segundos:o.seconds,limite:o.limit}))+'</b></div>').join('');
   if(criticalText!==tv){
     critical.innerHTML=tv=criticalText;
     if(danger.length&&showCoach())critical.querySelectorAll('.foto').forEach(f=>QX.vero.mini(f,'alerta'))
   }
   desk.classList.toggle('withAlerts',!!criticalText);
   if(mode)return;
   tip=QX.consejo(s,connection.solo,coarse);helper=sim.hints?.keys?.(tip.text)??tip.text;
   if(s.practice&&lastStage!==lesson()){if(lastStage)beep(1,820,.02,.1);lastStage=lesson()}
   const packaging=tip.packing&&s.list.find(o=>o.code===tip.packing);
   const h=hand()||paper(),notice=QX.salidaDisponible(s);
   const closingHint=s.shift&&!s.locked?'Girar cartel de entrada':s.truck==='salio'?'Cerrar en Personal':s.truck==='saliendo'?'Camión saliendo…':s.tasks.length?'Revisar cierre · '+s.tasks.length:'Liberar camión en D1';
   if(!netError&&!electricity?.active&&!QX.energia?.off(s)){
     jornada?.actualizar({s,nivel:lvl,piso:floor(me),reducido:movimientoReducido,valoracion:rating(),
       jugadores:s.one?'1 jugador':'J'+(i+1)+(connection.code?' · '+connection.code:''),
       tarea:notice?(s.closed[i]?'Falta J'+(2-i):'Firma en Personal'):closingHint})
   }
   const out=(coarse?'<section id="quick">'+(s.test?btn('exit','Prueba · Sin progreso &nbsp; ✕','test16'):'')+(connection.solo&&!s.one?btn('swap','Cambiar jugador <kbd>Tab</kbd>'):'')+(s.boardOwner===i?btn('list',icon('board')+'<span class="sr03">Tablilla</span><kbd>T</kbd>'):'')+(!s.practice&&!s.frenzy?btn('reviews','<span class="stars10">★</span> '+rating()+'<span class="rText10"> Reseñas</span>','review10'):'')+(seat?'':btn('pause','<span aria-hidden="true">Ⅱ</span> Pausa','pauseQuick'))+btn('manual','Ayuda')+btn('hints',icon(help?'eye':'blind')+'<span class="sr03">Alternar ayuda</span>')+'</section>':'')+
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
     measureHelp?.observe($('staff'));
     if(coarse)measureHelp?.observe($('quick'));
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
   let result;
   const cancel=c.op==='lanzar'&&connection.code?projections.release(c):null;
   const finish=connection.code?projections.preview(c):null;
   try{result=await connection.command(c)}finally{
     finish?.(!!result?.ok);
     if(!result?.ok)cancel?.();
     busy=false
   }
   if(result?.ok&&c.op==='close'){fx('scanner');return}
   if(result?.ok&&(c.op==='retry'||c.op==='checkpoint'))return;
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
   if(result?.msg&&(!result.ok||!['serve','record','order','boardTake'].includes(c.op)||c.op==='record'&&s.differences.length))avisar(result.msg,result.ok?'':'aviso');
   if(!result?.ok)fx('error');
   else fx(({read:'scanner',door:'door',lock:'key',open:'key',receipt:'paper',handoff:'paper',punch:'scanner',guideField:'key',save:'save',record:'save',draft:'key',order:'paper',boardPass:'paper',boardTake:'paper',boardPut:'paper',present:'paper',print:'paper',call:'call',serve:'confirm',release:'confirm',shop:c.k==='buy'?'cash':'',buy:'cash'})[c.op]);
   if(result?.ok&&c.op==='shop'&&!muted){
     const p=QX.tienda.catalogo[c.id];
     if(c.k==='bag')foley('tomar');
     else if(c.k==='unwrap')foley('papel');
     else if(c.k==='ink'||c.k==='page'||c.k==='read'){}
     else if(c.k==='equip'||c.k==='swap')foley('tomar');
     else if(c.k==='use'&&p.toy)foley(me.life.held?.used?p.type:'papel',me.life.held?.finger||0);
     else if(c.k==='use')foley(p.type==='helado'&&!me.life.held?.empty?'papel':p.type);
     else if(c.k==='buy'||c.k==='pick')foley('tomar');
     else foley('apoyo',p.grams*.001)
   }
   if(result?.ok&&c.op==='mark')foley('lapiz');
   if(result?.ok&&then){
     if(then==='close'){
       if(mode||!['present','boardPut'].includes(c.op))close()
     }else open(then)
   }
   return result
 }
 async function click(cmd,ficha){
   if(!cmd||starting)return;
   if(reading()){
     if(guia.command(cmd))return;
     if(cmd==='returnAndRelease'){
       const placed=await send({op:'boardPut'},'close');
       if(placed?.ok)await send({op:'release'});
       return
     }
     if(cmd==='boardPut'){await send({op:'boardPut'},'close');return}
   }
   if(cmd==='manual'){sim.manual();return}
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
   if(k==='portada')return playIntro(false);
   if(k==='single'){frenzy=trainingRoom=false;warning='';open('single');return}
   if(k==='solo'){frenzy=false;warning='';open('map16');return}
   if(k==='rushDuo'){frenzy=true;open('duo19');return}
   if(k==='rush'||frenzy&&['start19','shared','enterRoom'].includes(k)&&x!=='accepted'){
     if(k==='enterRoom'&&s.frenzy.ready[i])return;
     frenzy=true;
     story(['frenesi'],()=>click((k==='rush'?'rushSolo':k)+':accepted'));return
   }
   if(k==='rushSolo'||k==='shared'&&frenzy){
     try{await connection.local(1,false,false,k==='rushSolo','normal',null,null,false,null,true);close()}
     catch(e){warning=e.message;open('offline')}
     return
   }
   if(k==='config16'){open('solo');return}
   if(k==='toModes'){frenzy=trainingRoom=false;warning='';open('modes');return}
   if(k==='corte22'||k==='corteDuo22'){
     const id=Date.now().toString(36);
     link16(k==='corte22'?{visita:0,modo:'corte',sede:0}:{dividida:id,sede:0,corte:1});return
   }
   if(k==='patioCarga'){link16({visita:0,modo:'patio',sede:0});return}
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
   if(k==='retry'||k==='checkpoint'||k==='medal16'){await send({op:k});return}
   if(k==='pend16'){
     const r=s.rows.find(v=>!v.entry||s.differences.some(a=>a.startsWith(v.codigo)));
     const sel=r&&desk.querySelector('[data-row="'+r.codigo+'"] select');if(sel){sel.scrollIntoView({block:'center'});sel.focus({preventScroll:true})}return
   }
   if(['label16','fix16','rectify16','answer'].includes(k)){await send({op:k,k:win,code:x,x:y},k==='label16'?'close':null);return}
   if(k==='begin'){playIntro();return}
   if(k==='bienvenida'&&mode==='solo'&&ficha){
     personal=ficha;
     story(['primer_turno'],()=>click('start:'+x));return
   }
   if(k==='introVero'&&mode==='tutorial'){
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
     if(mode==='duo19'){if(frenzy){frenzy=false;open('duo19');return}open(trainingRoom?'tutorial':'modes');return}
     if(mode==='reviews'&&['balance','end'].includes(s.phase))open('result');else if(['solo','tutorial'].includes(mode))open('modes');else close();return}
   if(k==='mute'||k==='instant'){
     if(k==='mute'){muted=!muted;savePref('mute',muted);soundscape?.mute(muted);seat?.syncAudio();if(!muted)soundscape?.start();if(muted){foley('stop');if(audio)audio.close().catch(()=>{});audio=null}}else{instant=!instant;savePref('fast',instant);if(instant&&mode==='story')revealed=pages[page].text.length;if(instant&&inks.helpText09)tickInk('helpText09')}
     render();write(0);return
   }
   if(k==='next'){next();return}
   if(k==='skip'){if(busy)return;if(pages[page].frenzy){page=pages.length-1;startPage();revealed=pages[page].text.length;write(0);return}if(!pages[page].cold)skip=true;after?.();return}
   if(k==='libreria18'){link16({sede:pick16,banco:1,libreria:1});return}
   if(k==='sandbox'){const url=new URL(location.href);for(const key of ['sala','tutorial','tienda','dopamine','laboratorio','mapa','sede','volver'])url.searchParams.delete(key);url.searchParams.set('banco','');location.href=url.href;return}
   if(k==='duo19'||k==='practice2'){frenzy=false;trainingRoom=k==='practice2';warning='';lobbyCode='';open('duo19');return}
   if(['coop','config19','turnos19'].includes(k)){warning='';open(k);return}
   if(k==='sides19'){reverse19=!reverse19;render();return}
   if(k==='start19'||k==='resume19'){
     if(!QX.dividida19.start({resume:k==='resume19',practice:trainingRoom,frenzy,difficulty,incidencias:inc16,reverse:reverse19})){
       warning='La partida ya no está disponible en esta pestaña.';render()
     }
     return
   }
   if(['solo','tutorial','info','list'].includes(k)){open(k);return}
   if(k==='hints'){help=!help;status();draw();if(mode)render();return}
   if(k==='swap'){if(!seat&&!busy&&!s.one){clear();connection.swap()}return}
   if(k==='share'){
     try{
       const v=await (await fetch('servicio.json',{signal:AbortSignal.timeout(2000)})).json();
       invite=v.invite||''
     }catch{}
     if(!invite&&['127.0.0.1','localhost'].includes(location.hostname)){
       avisar('Comparte el código '+connection.code+' y la dirección de tu servidor.');return
     }
     let url=new URL('/',invite||location.href);url.searchParams.set('sala',connection.code);
     try{await navigator.clipboard.writeText(url.href);avisar('Enlace copiado · '+connection.code)}
     catch{window.prompt('Comparte este enlace',url.href)}return
   }
   if(['start','create','join','resume','practice','shared','sharedResume'].includes(k)){
     if(busy)return;warning='';busy=true;beep(1,590,.018);
     try{
       if(k==='practice'||k==='start'||k==='resume'){
         const practice=k==='practice'||(k==='start'&&!trained());
         replay=!!(k==='practice'&&soloSaved());
         soloSpeed=k==='practice'?.5:r.velocidadesEnsayo[+x]||1;
         await connection.local(practice?1:soloSpeed,k==='resume',practice,true,difficulty,null,null,inc16,k==='start'?personal:null);if(connection.relocating)return;
         if(practice){restShown=false;open('guide11');return}
       }else if(k==='shared'||k==='sharedResume'){
         await connection.local(trainingRoom?1:.5,k==='sharedResume',trainingRoom,false,difficulty,null,null,inc16);if(connection.relocating)return;
       }else{
         lobbyCode=$('joinCode')?.value.trim().toUpperCase()||lobbyCode;await connection.connect(k,k==='join'?lobbyCode:'',trainingRoom,difficulty,inc16,frenzy);if(connection.relocating)return;
         trainingRoom=!!s.practice;frenzy=!!s.frenzy;
         const url=new URL(location.href);url.searchParams.set('sala',connection.code);
         if(trainingRoom)url.searchParams.set('tutorial','2');else url.searchParams.delete('tutorial');
         history.replaceState(null,'',url)
       }
       if(s.phase==='prep'&&!connection.solo)open('room');
       else if(k==='shared')story(['practica'],close);
       else if(['prep','live','close'].includes(s.phase)){close();if(s.camp)header16()}
     }catch(e){warning=e.message;if(k==='start'&&!s)open('solo');if(mode==='modes'||mode==='solo'||mode==='tutorial')avisar('No se pudo iniciar · '+warning,'aviso');render()}finally{busy=false}
     return
   }
   if(k==='enterRoom'){
     if(frenzy&&s.phase==='prep'){
       await send({op:'ready'});
       if(s.phase==='prep'){open('room');return}
     }
     close();return
   }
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
     send({op:k,k:win,code:x,x:y,previous,...(k==='mark'||k==='present'?{boardOwner:i}:{})},['release','receive','serve','present','call'].includes(k)?'close':null)
   }
 }
 desk.onclick=ui.onclick=e=>{if(starting||bandas?.locked||bandas?.pointer(e))return;let el=e.target.closest('[data-c]');if(el&&!el.disabled)click(el.dataset.c);else if(mode==='story'&&!e.target.closest('button'))next()};
 function key(e){
   if(mode==='lost'&&s.frenzy&&e.target.closest?.('input'))return true;
   if(electricity?.active)return electricity.key(e);
   const k=e.code;
   if(starting||bandas?.locked||busy&&bandas?.active){e.preventDefault();return true}
   if(mode==='menu'){
     if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing||['F5','F11','F12'].includes(k))return true;
     e.preventDefault();if(!e.repeat)playIntro();return true
   }
   if(bandas?.key(e))return true;
   if(desktop?.active==='intranet'&&!desktop.menu&&e.target.closest?.('input')&&k!=='Escape'&&k!=='F8')return portal?.key(e);
   if(e.repeat&&(mode||['Tab','KeyH','KeyT','F2','KeyE'].includes(k))){if(k!=='Tab')e.preventDefault();return true}
   if(k==='KeyM'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest?.('input,select,textarea')){
     e.preventDefault();if(!e.repeat)click(e.shiftKey?'track':'music');return true
   }
   if(reading()){e.preventDefault();guia.key(e);return true}
   if(!mode&&jornada?.tecla(e))return true;
   if(k==='KeyR'&&(mode==='reviews'||(!mode&&s&&!s.frenzy&&!s.practice))){e.preventDefault();if(!e.repeat)click(mode==='reviews'?'close':'reviews');return true}
   if(k==='F2'){e.preventDefault();return true}
   if(mode){
     if(desktop&&k==='F8'){e.preventDefault();click('xp:abrir:intranet');return true}
     if(desktop?.key(e,desk))return true;
     if(desktop&&k==='KeyE'&&e.target.closest?.('button[data-c^="xp:"]')){
       e.preventDefault();e.target.click();return true
     }
     if(mode==='shipment'&&['KeyE','Enter','NumpadEnter','Space'].includes(k)&&!e.target.closest?.('button')){
       e.preventDefault();desk.querySelector('[data-c^="receive:"]:not(:disabled)')?.click();return true
     }
     if(['guide11','rest11','receipt'].includes(mode)&&(k==='KeyE'||k==='Enter'||k==='NumpadEnter'||k==='Space')&&!e.target.closest?.('button')){
       const command=mode==='guide11'?'guideGo':mode==='rest11'?'restNext':s.list.find(o=>o.code===receiptCode)?.read?'close':'read:'+receiptCode;
       e.preventDefault();click(command);return
     }
     if(k==='Escape'&&(mode==='guide11'||mode==='rest11')){e.preventDefault();close();return true}
     if(mode==='trained'&&k==='Enter'){e.preventDefault();exitMenu();return true}
     if(mode==='story'&&k==='Escape'&&!pages[page].mandatory){e.preventDefault();click('skip');return true}
     if(mode==='story'&&(k==='KeyE'||k==='Enter'&&!e.target.closest?.('button'))){e.preventDefault();next()}
     else if(k==='Escape'&&['pc','win','info','seal16','solo','coop','duo19','config19','turnos19','tutorial','reviews','receipt','shipment'].includes(mode)){e.preventDefault();click('close')}
     else if(desktop?.active==='win'&&k==='KeyE'){
       e.preventDefault();
       if(!pc()&&desk.querySelector('[data-c="call"]:not(:disabled)'))click('call');
       else click('print')
     }
     return true
   }
   if(k==='Tab'){e.preventDefault();if(connection.solo&&!s.one)click('swap');return true}
   if(k==='KeyT'){e.preventDefault();open('list');return true}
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
   if(bandas?.creador){bandas.creador.actualizar(dt);return}
   jornada?.revisar();
   electricity?.update(dt);leanOver(dt);
   if(talk&&talk.t<1){talk.t=Math.min(1,talk.t+dt/.42);draw()}
   if(front()&&mode!=='story'&&(!movimientoReducido||recorrido?.travelling)){cinema+=dt;draw()}
   if(mode==='story')write(dt);
   if(mode==='guide11'||mode==='rest11'){
     tiempoVero+=dt;
     QX.vero.dibujar(desk.querySelector('.tour11 .foto'),{t:tiempoVero,exp:mode==='rest11'?'complice':'atenta',quiet:movimientoReducido})
   }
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
   if(front())return recorrido.view(cinema,window.innerWidth/window.innerHeight,mode!=='menu',movimientoReducido);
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
 // Las entradas directas pueden seguir esperando la jornada o la sala
 // después de terminar las texturas. La primera imagen debe incluirla.
 let inicio;
 if(seat){
   seat.audioChanged=audioChanged;
   seat.showTeamScore=(name,rows,local,rank)=>{
     if(!$('qxSigner'))return;
     signed=true;
     $('qxSigner').textContent='Equipo · '+name;
     showScores(rows,local,rank)
   }
 }
 else if(params?.has('visita')&&QX.planes[Number(params.get('visita'))]){
   const day=Number(params.get('visita')),tour=params.get('modo')==='tour';
   difficulty=QX.nivel10(r,params.get('nivel')).id;inc16=params.get('casos')!=='0';
   if(QX.mapa(day).i!==QX.local.i)entrar16(day,tour);
   else inicio=connection.local(1,false,false,true,difficulty,null,{day,tour,power:params.get('modo')==='corte',patio:params.get('modo')==='patio'},inc16).then(()=>{if(tour)help=false;close(false);header16()}).catch(e=>{warning=e.message;open('offline')})
 }else if(params?.has('volver')){
   const dest=params.get('volver');lobbyCode=params.get('sala')||'';
   if(dest==='red')open('coop');
   inicio=click(dest==='red'?'join':dest==='duo'?'sharedResume':'resume')
 }else if(params?.has('mapa'))open('map16');
 else if(params?.has('laboratorio'))open('lab16');
 else if(window.PACK?.ensayo14&&!params?.has('inicio')){
   const {state,win,code}=window.PACK.ensayo14;
   inicio=connection.local(1,false,false,true,'normal',state).then(()=>open('shipment',win,code))
 }else if(params?.has('inicio')&&!params.has('sala')){
   const url=new URL(location.href);url.searchParams.delete('inicio');try{history.replaceState(null,'',url)}catch{}open('modes')
 }else open('menu');
 if(!seat&&!window.PACK)QX.serverReady.then(v=>{
   server=!!v.salas;invite=v.invite||'';
   destination=v.desktop?'Servidor · '+new URL(invite).host:v.relay&&!v.hostOnline?'Anfitrión desconectado. Espera a que inicie el servidor.':'';
   if(v.relay&&server){
     const poll=setInterval(async()=>{
       if(connection.code){clearInterval(poll);return}
       if(mode!=='coop'||document.hidden)return;
       try{
         const meta=await (await fetch('servicio.json',{signal:AbortSignal.timeout(4000)})).json();
         const hint=meta.hostOnline?'':'Anfitrión desconectado. Espera a que inicie el servidor.';
         if(mode==='coop'&&hint!==destination&&document.activeElement!==$('joinCode')){destination=hint;render()}
       }catch{}
     },7000)
   }
   if(server&&params.has('sala')&&mode==='menu'&&!starting){lobbyCode=params.get('sala').replace(/[^a-zA-Z2-9]/g,'').slice(0,6);open('coop')}
   else if(mode==='coop')render()
 }).catch(()=>{});
 return {key,update,view,open,close,audioChanged,jornada,inicio,
  get creando(){return !!bandas?.creador},get enBandas(){return !!bandas?.active},
  capturarControl:button=>bandas?.capturePad(button),
  get turn(){return s},get network(){return connection.network},get onlineRoom(){return !!connection.code},
  pause:v=>connection.pause(v),restart:kind=>connection.restart(kind),vote:v=>connection.vote(v),
  exitTitle(){if(s?.canCheckpoint)return exitMenu();connection.stop();QX.portada()},
  shop:send,icon:basic.icon,
  get canEmote(){return !!s&&!busy&&!talk&&!zoom&&!enCierre&&['prep','live','close'].includes(s.phase)},
  async emote(kind){
    const finish=connection.code?projections.preview({op:'emote',kind}):null;
    const result=await connection.command({op:'emote',kind});
    finish?.(!!result?.ok);
    if(!result?.ok&&result?.msg)avisar(result.msg)
  },
  scene:v=>{
    projections.draw(v,front()?cinema:null);electricity?.draw();
    guia?.draw(v,!!mode||!!electricity?.active||!!me?.bundle||!!me?.plan)
  },step:connection.step,
  get powerActive(){return !!electricity?.active},get active(){return !!mode||netError||!!electricity?.active},get mode(){return mode},action:shift=>QX.accion03(sim,s,send,open,shift)}
};
