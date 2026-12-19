(async function(){
 'use strict';
 const $=id=>document.getElementById(id),canvas=$('room'),params=new URLSearchParams(location.search);
 const seat=window.QXLocal19;
 const coarse=QX.tactil=matchMedia('(any-pointer:coarse)').matches||navigator.maxTouchPoints>0||params.has('tactil')||!!(seat&&parent.QX.tactil);
 function retirar(){
   if(!seat)QX.carga.retirar();
   $('game').removeAttribute('inert')
 }
 async function destino(){
   if(!seat)await QX.carga.listo();
   $('game').removeAttribute('inert');
   seat?.painted()
 }
 if(window.LIBRERIA18){params.set('banco','1');params.set('libreria','1')}
 const get=seat?.get|| (async path=>{
   if(window.PACK)return PACK[path];
   const r=await fetch(path);if(!r.ok)throw Error('No se pudo cargar '+path);return r.json()
 });
 const img=seat?.img|| (path=>new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error(path));im.src=window.PACK?PACK[path]:path}));
 if(!seat&&params.has('dividida')){
   QX.dividida19.host(params,get,img,destino);return
 }
 const libros=Promise.all(['manga18','kiosco18','historias18'].map(k=>img('marca/'+k+'.webp')));
 if(window.FINAL17||params.has('final')){
    [QX.libreria.manga,QX.libreria.kiosco,QX.libreria.series]=await libros;
    if(QX.local.i){params.set('sede','0');location.replace('?'+params);return}
    await QX.despedida17({canvas,get,img,params});
    retirar();return
 }
 const lum='luz'+(QX.local.i||'');
 const mission=QX.mision=!params.has('banco');
 // Las texturas y los datos de la sucursal no dependen unos de otros.
 const [json,im,meta,luz,config,words,nota,portadas,acabados]=await Promise.all([
   get('marca/atlas.json'),img('marca/atlas.png'),get(lum+'.json'),img(lum+'.webp').catch(()=>null),
   mission?get(window.PACK?'datos/jornadas.json':'datos/publico.json'):null,
   mission?get('datos/dialogos_es_CL.json'):null,mission&&QX.rotulosEnergia?img('marca/nota-luz.webp'):null,
   libros,QX.superficies21?.cargar(img),document.fonts?.load('700 64px Plex').catch(()=>{})]);
 [QX.libreria.manga,QX.libreria.kiosco,QX.libreria.series]=portadas;
 if(mission)QX.centros=config.rutas.map(t=>t.nombreProvisional);
 const soundscape=seat?.audio||QX.ambient10();
 const muted=()=>soundscape.muted;
 try{soundscape.mute(localStorage.getItem('qx3:mute')==='1')}catch{}
 try{soundscape.music(localStorage.getItem('qx3:noMusic')!=='1')}catch{}
 for(const event of ['pointerdown','pointerup','keydown','click'])document.addEventListener(event,soundscape.start,true);
 addEventListener('pagehide',soundscape.stop);
 let lastStep=0;
 if(nota)QX.rotulosEnergia(nota);
 const scene=QX.construir(),sim=QX.simular(scene,!mission&&params.has('porche')),a=sim.player;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 sim.reducirMovimiento=motion.matches;
 motion.addEventListener?.('change',e=>{sim.reducirMovimiento=e.matches});
 const O=QX.operar(sim,avisar,foley,mission),live=QX.rotulos(O,{sim,im,logo:json.regiones.logo_inverso});
 if(!mission){
 if(!params.has('porche')&&!params.has('calle'))Object.assign(a,{x:15.554,z:5.932,yaw:-.57,pitch:-.257});
 if(params.has('despacho'))Object.assign(a,{x:12.125,z:11.933,y:2.88,yaw:.365,pitch:-.30});
 if(params.has('canales'))Object.assign(a,{x:16.75,z:10.95,y:2.88,yaw:-Math.PI/2,pitch:-.22});
 }else Object.assign(a,{x:2.88,z:1.64,yaw:-1.79,pitch:.015});
 const render=QX.pintor(canvas,scene,{json,im:QX.imprenta16(json,im),meta,luz,live,acabados});
 if(!params.has('dev'))scene.caras.length=0;
 const rate=QBitsFrameClock.frameLimit(+params.get('fps')),due=QBitsFrameClock.createFrameLimiter();
 const key=new Set(),joy={x:0,y:0,id:-1},pad=seat?.pad||{x:0,y:0,h:0,v:0,run:false};
 const help=$('help'),tip=$('use'),diag=$('diag'),touch=$('touch'),dot=$('reticle');
 let pouring=null,aim=null,active=false,dirty=true,drag=false,dev=!mission&&params.has('dev'),measure=!mission&&params.has('medir');
 const dragOnly=typeof canvas.requestPointerLock!=='function';
 // Un panel libera el ratón temporalmente. Una denegación (p. ej. tras Esc)
 // no debe convertir el resto de la partida en modo de arrastre.
 let mouse=!coarse,locking=false,retry=false,wantsLook=false,firstMotion=false;
 document.addEventListener('pointerdown',e=>{mouse=e.pointerType==='mouse'},true);
 sim.liberarRaton=()=>{
   wantsLook=retry=false;
   if(document.pointerLockElement===canvas)document.exitPointerLock()
 };
 function refused(){
   locking=false;retry=wantsLook;show(false)
 }
 sim.centrarRaton=()=>{
   if(seat?.i===1||sim.paused?.()||!mouse||dragOnly||document.hidden||!document.hasFocus())return;
   wantsLook=true;retry=false;
   canvas.focus({preventScroll:true});
   if(locking||document.pointerLockElement===canvas)return;
   locking=true;
   try{canvas.requestPointerLock()?.catch(refused)}catch{refused()}
 };
 const uhd=params.get('escala')==='uhd',scale=+(params.get('escala')||1),maxPixels=seat?1200000:coarse?1140000:2880000;
 function size(){
   const r=uhd?Math.min(3840/Math.max(innerWidth,innerHeight),2160/Math.min(innerWidth,innerHeight)):
     Math.min(1.6,devicePixelRatio,Math.sqrt(maxPixels/(innerWidth*innerHeight)))*Math.max(.4,Math.min(1.5,scale));
   canvas.width=Math.round(innerWidth*r);canvas.height=Math.round(innerHeight*r);dirty=true;
   if(sim.paused?.())paint(true)
 }
 addEventListener('resize',size);size();
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();retirar();$('message').textContent='Se interrumpió la imagen. Recuperando WebGL…';$('message').hidden=false});
 canvas.addEventListener('webglcontextrestored',()=>seat?parent.location.reload():location.reload());
 const hud=$('hud'),tap=$('tap'),carried=$('inhand'),route=$('route');
 let timer,previousRev=-1,previousCargo='',audio,px=0,py=0;
 function avisar(msg,tipo=''){
   let el=$('toast');el.hidden=false;el.textContent=msg;el.className=tipo;
   clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,2750);
   if(tipo==='llamar'||tipo==='ok'||tipo==='aviso')tone(tipo)
 }
 function tone(cl){
   try{
    if(muted())return;
    audio=audio||new AudioContext();
    if(audio.state==='suspended')audio.resume().catch(()=>{});
    let notes=cl==='llamar'?[659,880]:cl==='ok'?[740]:cl==='aviso'?[225]:[380];
    notes.forEach((hz,i)=>{
     let t=audio.currentTime+.155*i,osc=audio.createOscillator(),amp=audio.createGain();
     amp.gain.setValueAtTime(.0001,t);amp.gain.exponentialRampToValueAtTime(.052,t+.009);
     amp.gain.exponentialRampToValueAtTime(.0001,t+(cl==='llamar'?.43:.14));osc.frequency.value=hz;
     osc.connect(amp);amp.connect(soundscape.output(audio,'alerts'));osc.start(t);osc.stop(t+.46)
    })
   }catch{}
 }
 // Eventos breves sintetizados por acción. La masa modifica el golpe de apoyo.
 let noise;
 function foley(id,kg=0){
   if(id==='stop'){if(audio)audio.close().catch(()=>{});audio=null;noise=null;return}
   if(muted())return;
   try{
     audio=audio||new AudioContext();
     if(audio.state==='suspended')audio.resume().catch(()=>{});
     if(!noise){
       noise=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);
       let data=noise.getChannelData(0);
       for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
     }
     const stroke=(delay,len,freq,vol,type='bandpass')=>{
       let source=audio.createBufferSource(),filter=audio.createBiquadFilter(),amp=audio.createGain(),t=audio.currentTime+delay;
       source.buffer=noise;filter.type=type;filter.frequency.value=freq;filter.Q.value=1.25;
       amp.gain.setValueAtTime(.0001,t);amp.gain.exponentialRampToValueAtTime(vol,t+.012);
       amp.gain.exponentialRampToValueAtTime(.0001,t+len);
       source.connect(filter);filter.connect(amp);amp.connect(soundscape.output(audio,'effects'));
       source.start(t,Math.random()*.4);source.stop(t+len+.01)
     };
     if(id==='drawer14'){stroke(0,.22,660,.17);stroke(.18,.135,230,.34,'lowpass')}
     if(id==='carton14'||id==='doblar14'){
       const n=id==='carton14'?1:4;
       for(let j=0;j<n;j++){stroke(j*.19,.15,1370,.105);stroke(j*.19+.04,.177,309,.27,'lowpass')}
     }
     if(id==='objeto14'){
       const soft=kg==='chaleco';
       stroke(.29,.232,soft?693:323,.29,'lowpass');stroke(.311,.13,soft?1540:2150,soft?.04:.115)
     }
     if(id==='espuma14'){
       // Pequeños impactos huecos, cada uno con su propio tono y ataque.
       for(let n=0;n<5;n++){
         const delay=.105+.054*n+Math.random()*.02,t=audio.currentTime+delay;
         const v=audio.createOscillator(),amp=audio.createGain();
         const pitch=320+Math.random()*210+kg*17;
         v.frequency.setValueAtTime(pitch*1.52,t);v.frequency.exponentialRampToValueAtTime(pitch*.51,t+.042);
         amp.gain.setValueAtTime(.0001,t);amp.gain.exponentialRampToValueAtTime(.042+Math.random()*.03,t+.004);
         amp.gain.exponentialRampToValueAtTime(.0001,t+.064);v.connect(amp);amp.connect(soundscape.output(audio,'effects'));
         v.start(t);v.stop(t+.07);stroke(delay,.073,2100+Math.random()*1400,.073)
       }
     }
     if(id==='cinta14'){
       stroke(.02,.17,460,.21);
       for(let j=0;j<17;j++)stroke(.1+j*.044,.132,1980+Math.random()*2100,.105);
       stroke(.862,.104,5130,.224);stroke(.908,.17,438,.22)
     }
     if(id==='impresora'){for(let i=0;i<12;i++)stroke(i*.062,.143,1870+i%2*320,.053);stroke(.77,.13,760,.12)}
     if(id==='apoyo'){stroke(0,.355,217-Math.min(110,kg*9),.38,'lowpass');stroke(.01,.144,750,.12)}
     if(id==='tomar'){stroke(0,.238,790,.07);stroke(.068,.24,1440,.054)}
     if(id==='papel'||id==='pegar'){stroke(0,.19,3660,.066);stroke(.045,.23,id==='pegar'?1200:4960,.066)}
     if(id==='agua'||id==='lata'){
       if(id==='lata'){stroke(0,.07,3900,.31);stroke(.045,.23,5640,.101)}
       else {stroke(0,.074,1550,.14);stroke(.055,.08,1050,.084)}
       for(let i=0;i<3;i++){stroke(.195+i*.164,.13,414-55*i,.154);stroke(.24+i*.164,.108,690-32*i,.081)}
     }
     if(id==='hoja'){stroke(.012,.12,2100,.064,'highpass');stroke(.032,.156,1100,.054)}
     if(id==='lapiz')stroke(0,.062,1570,.058,'highpass');
     if(id==='helado'){stroke(.225,.141,1880,.154);stroke(.25,.258,940,.096);stroke(.295,.111,3620,.067)}
     if(id==='giro'){stroke(0,.098,1580,.116);stroke(.045,1.48,832,.084);stroke(.062,1.39,2140,.034)}
     if(id==='gel'){stroke(0,.21,556,.172);stroke(.07,.19,742,.107);stroke(.289,.217,353,.114)}
     if(id==='clic'){stroke(0,.055,1610+kg*173,.214);stroke(.018,.076,680+kg*56,.167);stroke(.097,.07,2365-kg*161,.119)}
     if(id==='canal'){stroke(0,.27,630,.09);for(let i=0;i<6;i++)stroke(.12+i*.091,.353,310+i*25,.073);stroke(.72,.265,943,.069)}
   }catch{}
 }
 // El menú llama a clear() durante su creación y ya necesita la carga del lanzamiento.
 let gestures;
 let carga=null;
 const medidor=$('fuerzaTiro');
 function cancelarCarga(){
   carga=null;sim.cargaTiro=0;medidor.hidden=true
 }
 const basic=QX.paneles(O,sim,avisar,clear,()=>dirty=true,foley);
 const panel=mission?QX.misionUI({O,sim,avisar,clear,draw:()=>dirty=true,basic,config,words,coarse,params,foley,soundscape}):basic;
 const shop=QX.compras({sim,O,panel,mission,params,avisar,clear,foley,dirty:()=>dirty=true,coarse});
 if(mission)gestures=QX.ruedaGestos({O,seat,panel,shop,avisar});
 const focused=(shift=key.has('ShiftLeft')||key.has('ShiftRight')||!!pad?.run)=>mission&&QX.energia.off(O.estado)?panel.action(shift):shop.select(mission?panel.action(shift):QX.accion(sim,O,panel.open));
 const toggle=()=>{
   const off=hud.classList.toggle('minimal'),el=$('toggle');clear();
   el.innerHTML=panel.icon(off?'blind':'eye');el.title=off?'Mostrar controles (H)':'Ocultar controles (H)';el.setAttribute('aria-label',el.title);dirty=true
 };
 if(!mission)$('toggle').onclick=toggle;
 function pedido(){
   const s=mission&&O.estado;
   if(!s?.shift||s.practice||O.anticipando||!['live','close'].includes(s.phase)||!O.hand||O.hand.kind==='M'||
      s.frenzy&&s.shift.morning||QX.energia.off(s)||!QX.tiro.manos(s.players[s.i],s.boardOwner)||
      !QX.tiro.zona(a.x,a.z,a.y,QX.local.fondo))return null;
   return s.boxes.find(b=>b.loc==='mano'+s.i&&b.kind!=='M')
 }
 const fuerza=ms=>Math.min(1,Math.max(0,(ms-QX.tiro.toque)/(QX.tiro.carga-QX.tiro.toque)));
 function mostrarCarga(){
   if(!carga)return;
   if(panel.active||shop.active||sim.paused()||QX.manual?.active||pedido()?.uid!==carga.uid){
     cancelarCarga();return
   }
   const ms=performance.now()-carga.inicio;
   if(ms<QX.tiro.toque)return;
   // La barra y la caja comparten la fracción real del tiro. Reservar el
   // verde y el 100 % para el instante en que se alcanza la fuerza máxima.
   const f=sim.cargaTiro=fuerza(ms),porcentaje=Math.floor(100*f);
   medidor.hidden=false;
   medidor.querySelector('b').style.transform='scaleX('+f+')';
   if(carga.porcentaje!==porcentaje){
     carga.porcentaje=porcentaje;
     medidor.querySelector('strong').textContent=porcentaje+' %';
     medidor.setAttribute('aria-valuenow',porcentaje)
   }
 }
 function preparar(source,shift){
   if(carga||shift||key.has('ShiftLeft')||key.has('ShiftRight')||panel.active||shop.active)return false;
   const b=pedido();if(!b)return false;
   carga={source,uid:b.uid,inicio:performance.now(),accion:focused()};return true
 }
 function soltar(source,cancelar=false){
   if(carga?.source!==source)return;
   const {inicio,uid,accion}=carga;cancelarCarga();
   if(cancelar||panel.active||shop.active||sim.paused()||QX.manual?.active)return;
   const b=pedido(),ms=performance.now()-inicio;
   if(O.hand?.uid!==uid)return;
   if(ms<QX.tiro.toque){if(accion)accion.run();else use();return}
   if(b?.uid===uid)panel.shop({op:'lanzar',code:b.id,fuerza:fuerza(ms)})
 }
 function display(){
   shop.display();if(panel.active||shop.active)return;
   let action=focused();
   const b=pedido();
   if(b){
     const T=QX.tiro,s=O.estado,p=s.players[s.i];
     const estado=(b.fragil?'FRÁGIL · ':'')+T.estado(b)+' %';
     const aviso=T.cansado(p)?'Agarre débil · Descansa':T.estado(b)<=T.umbral&&!b.refuerzo?'Busca cinta en Envíos':'Mantén E para lanzar';
     if(!medidor.hidden){
       action={label:'Suelta para lanzar',
         detail:'−'+T.costo(sim.cargaTiro).toFixed(1).replace('.',',')+' de energía'}
     }else if(!action)action={label:b.id+' · '+estado,detail:aviso};
   }
   const label=action?.label,signature=label+'|'+action?.detail;
   if(aim!==signature){
     if(label){
       const detail=sim.hints?.keys?.(action.detail)??action.detail;
       tip.querySelector('span').innerHTML=label+(detail?'<small>'+detail+'</small>':'')
     }
     dot.classList.toggle('on',!!action);tap.classList.toggle('on',!!action);
     tip.hidden=!label;aim=signature
   }
   if(mission)return;
   const item=O.hand||O.paper;
   const cargo=item?item.code+(O.hand?.label?'OK':'')+(O.hand?.ticket?.place||'')+(a.y>2):'';
   if(cargo!==previousCargo){
     const b=item;carried.hidden=!b;previousCargo=cargo;
     if(b)carried.innerHTML=panel.icon(O.hand?'box':'tag')+'<div><strong>'+b.code+'</strong> · '+QX.centros[b.center]+'<small>'+(O.paper?QX.kg(b.g)+' · Apunta a la caja para pegar':b.label?(a.y>2?'Despachar por B'+(b.center+1):'Por A1, A2 o A3 al despacho'):b.ticket?(b.ticket.place==='suelta'?'Guía suelta · Recógela con E':'Guía en impresora 0'+(b.ticket.printer+1)):'Sin guía · Llevar a la balanza 04')+'</small></div>'
   }
   const j=O.transitos[0];route.hidden=!j;
   if(j)route.innerHTML=j.id+' · '+j.q.code+' · '+(j.to?j.to.tipo==='subir'?'A bodega':'A despacho':'Al camión')+'<i style="width:'+100*j.age/j.duration+'%"></i>'
 }
 function show(on){active=on;help.hidden=mission||active;dirty=true}
 function releaseStick(){joy.x=joy.y=0;joy.id=-1;$('stick').style.transform=''}
 function clear(){cancelarCarga();pouring=null;key.clear();drag=false;releaseStick()}
 function loseFocus(){gestures?.close();clear()}
 function look(dx,dy){
   if(sim.paused()||gestures?.active||!Number.isFinite(dx+dy)||shop.active||panel.active)return;
   a.yaw-=dx*.002;a.pitch=Math.max(-1.546,Math.min(1.546,a.pitch-dy*.002));dirty=true
 }
 function use(shift){
   if(shop.active||panel.active)return;
   let action=focused(shift===true?true:undefined);
   if(action){if(['pc','ticket','list','door','generator'].includes(action.kind))tone('press');action.run()}else avisar('Acércate y apunta al objeto');
   dirty=true;show(true)
 }
 // Se interrumpe al soltar, perder el foco o apartar la mira. Un toque
 // breve también sirve para echar una sola porción en pantallas táctiles.
 function holdPour(source){
   if(panel.active||shop.active)return false;
   const action=focused();
   if(action?.kind==='atrapar'){action.run();return true}
   if(!action?.hold)return false;
   pouring={source,code:action.hold};action.run();return true
 }
 function updatePour(){
   if(!pouring)return;
   const act=panel.active||shop.active?null:focused();
   if(act?.hold!==pouring.code){pouring=null;return}
   if(act.ready)act.run()
 }
 for(const el of [tap,tip]){
   let held=false;
   el.addEventListener('pointerdown',e=>{
     held=e.button===0&&(holdPour(e.pointerId)||preparar(e.pointerId));
     if(held){el.setPointerCapture?.(e.pointerId);e.preventDefault()}
   });
   el.onclick=e=>{if(!held)use();held=false}
 }
 for(const name of ['pointercancel','pointerup','lostpointercapture'])document.addEventListener(name,e=>{
   soltar(e.pointerId,name!=='pointerup');
   if(pouring?.source===e.pointerId)pouring=null;
   if(drag===e.pointerId)drag=false;
   if(joy.id===e.pointerId)releaseStick()
 },true);
 function paint(still=false){
   if(O.rev!==previousRev){previousRev=O.rev;live.update()}
   // La fila avanza y las llamadas parpadean aunque no haya acciones nuevas.
   else if(mission&&O.estado)live.turnos();
   const view=panel.view();
   O.ocultarGesto=panel.active||shop.active;
   const emote=!O.ocultarGesto&&O.estado&&O.gesto?.(O.estado.i);
   // Bajar la vista es un efecto de cámara. El apuntado y la física no cambian.
   if(emote&&!sim.reducirMovimiento){
     if(emote.kind==='estres')view[2]+=Math.min(0,-.64-view[2])*emote.w;
     if(emote.kind==='risa')view[2]-=.012*emote.w*Math.sin(20*emote.t)
   }
   O.view(...view);if(mission)panel.scene(view);
   else O.guiaD1?.draw(view,panel.active||shop.active);
   // Conservar la caja en la simulación y a la vista del compañero.
   // Ocultar únicamente el bulto y los guantes de la cámara que usa el PC.
   if(O.hand&&['pc','win','sheet','boot22'].includes(panel.mode)){
     for(const id of ['c'+O.hand.j,'e'+O.hand.j,'primera1','primera-1']){
       if(O.actors[id])O.actors[id].visible=false
     }
   }
   const frameView=shop.render(view);render.draw(frameView[0],frameView[1],frameView[2],frameView[3]||1,still);
 }

 canvas.addEventListener('pointerdown',e=>{
   if(QX.carga.activa||sim.paused()||gestures?.active||drag!==false||e.button!==0||panel.active||shop.active)return;
   if(seat?.i===1&&e.pointerType!=='touch')return;
   px=e.clientX;py=e.clientY;
   if(document.pointerLockElement===canvas&&panel.jornada?.confirmar())return;
   show(true);
   if(document.pointerLockElement===canvas)return;
   drag=e.pointerId;canvas.setPointerCapture?.(drag);
   if(e.pointerType==='mouse'){
     // El primer clic también enfoca la vista de J1 antes de pedir el puntero.
     if(seat)canvas.focus({preventScroll:true});
     sim.centrarRaton()
   }
 });
 document.addEventListener('pointerlockchange',()=>{
   locking=false;
   if(document.pointerLockElement===canvas){
     if(!wantsLook){document.exitPointerLock();return}
     retry=false;firstMotion=true;show(true)
   }else{
     const escaped=wantsLook&&active&&!gestures?.active&&!panel.active&&!shop.active;
     loseFocus();show(false);
     // Esc suele quedar en manos del navegador al soltar el bloqueo.
     // Los paneles llaman antes a liberarRaton y no deben abrir la pausa.
     if(escaped){if(panel.jornada?.abierto)panel.jornada.cerrar();else sim.pause()}
   }
 });
 document.addEventListener('pointerlockerror',refused);
 if(dragOnly)help.querySelector('b').textContent='Arrastra para mirar';
 document.addEventListener('mousemove',e=>{
   // Chromium puede actualizar pointerLockElement y reenviar la posición del
   // último clic antes de pointerlockchange. Ese movimiento aún es del menú.
   if(QX.carga.activa||locking||!wantsLook||document.pointerLockElement!==canvas||!(e.movementX||e.movementY))return;
   // Algunos navegadores entregan el desplazamiento desde el último botón
   // al recentrar. Se descarta solo ese salto, antes del primer giro real.
   if(firstMotion){
     firstMotion=false;
     if(Math.hypot(e.movementX,e.movementY)>Math.min(innerWidth,innerHeight)*.18)return
   }
   const k=QX.ajustes.levels.mouse/100;look(e.movementX*k,e.movementY*k)
 });
 canvas.addEventListener('pointermove',e=>{
   if(drag===e.pointerId&&document.pointerLockElement!==canvas){
    if(!active)show(true);
    let k=e.pointerType==='mouse'?1.7*QX.ajustes.levels.mouse/100:2.6;look((e.clientX-px)*k,(e.clientY-py)*k);px=e.clientX;py=e.clientY
   }
 });
 if(coarse){
   hud.classList.add('tactile');tap.hidden=touch.hidden=false;help.innerHTML='<b>Desliza para mirar</b><span>Usa E para actuar</span>';
   let update=e=>{
     if(e.pointerId!==joy.id)return;
     const b=touch.getBoundingClientRect(),x=(e.clientX-b.x-b.width/2)/47,y=(e.clientY-b.y-b.height/2)/47,l=Math.max(1,Math.hypot(x,y));
     joy.x=Math.hypot(x,y)<.13?0:x/l;joy.y=Math.hypot(x,y)<.13?0:y/l;$('stick').style.transform='translate('+joy.x*38+'px,'+joy.y*38+'px)'
   };
   touch.onpointerdown=e=>{
     if(QX.carga.activa||joy.id!==-1||e.button!==0||sim.paused()||panel.active||shop.active)return;
     joy.id=e.pointerId;touch.setPointerCapture?.(joy.id);update(e);show(true)
   };
   touch.onpointermove=update
 }
 document.addEventListener('keydown',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey)return;
   if(gestures?.key(e))return;
   if(panel.powerActive){panel.key(e);return}
   if(panel.jornada?.abierto&&!shop.active&&panel.jornada.tecla(e))return;
   if(shop.key(e))return;
   if(!mission&&e.code==='KeyM'&&!e.repeat&&!e.target.closest('input,select,textarea')){
     let allowed=true;
     try{allowed=e.shiftKey||localStorage.getItem('qx3:noMusic')==='1';localStorage.setItem('qx3:noMusic',allowed?'0':'1')}catch{}
     if(e.shiftKey)soundscape.next();
     soundscape.music(allowed);avisar(allowed?'♫ '+soundscape.title:'Música en pausa');return
   }
   if(panel.active){panel.key(e);return}
   if(mission&&panel.key(e))return
   if(['KeyH','KeyT','F2'].includes(e.code)){
    e.preventDefault();if(e.repeat)return;
    if(e.code==='KeyH')toggle();else panel.open(e.code==='KeyT'?'list':'bank');
    return
   }
   if(e.code==='Escape'){clear();show(false);return}
   if(e.code==='F3'){e.preventDefault();diag.hidden=!diag.hidden;prev=0;delta.length=times.length=0;dirty=true;return}
   if(!/^(Key[WASDE]|Shift(Left|Right)|Arrow(Up|Down|Left|Right))$/.test(e.code))return;
   e.preventDefault();if(e.repeat)return;
   if(retry&&!seat?.i)sim.centrarRaton();
   if(e.code==='KeyE'){if(!holdPour('E')&&!preparar('E',e.shiftKey))use(e.shiftKey)}else{key.add(e.code);show(true)}
 });
 document.addEventListener('keyup',e=>{key.delete(e.code);if(e.code==='KeyE')soltar('E');if(e.code==='KeyE'&&pouring?.source==='E')pouring=null});
 if(!seat)addEventListener('blur',loseFocus);
 sim.analog=()=>key.has('KeyW')||key.has('KeyS')||key.has('KeyA')||key.has('KeyD')?1:
   Math.min(1,Math.max(Math.hypot(pad.x,pad.y),Math.hypot(joy.x,joy.y)*1.64));
 const down=k=>Number(key.has(k));
 let pending=0,acc=0,last=null,delta=[],times=[],prev=0,metrics={},total=0;
 function frame(t){
   let d=last===null?0:Math.min(.25,(t-last)*.001);last=t;
   if(!seat&&!document.hidden){menu.update();inputs.update(t)}
   if(!document.hidden&&sim.paused()&&panel.onlineRoom&&!QX.manual?.active){
     // Dibujar al compañero, la fila y el mundo sin aplicar controles locales.
     acc+=d;
     while(acc+1e-9>=sim.dt){sim.tick(0,0,false);O.tick();acc-=sim.dt}
     O.fraction=Math.max(0,acc/sim.dt);
     if(due(t,rate))paint()
   }else if(!document.hidden&&!sim.paused()&&!QX.manual?.active){
    // El probador ocupa toda la pantalla y todavía no hay una jornada activa.
    if(panel.creando){panel.update(d);requestAnimationFrame(frame);return}
    if(panel.jornada?.abierto&&(shop.active||gestures?.active))panel.jornada.cerrar();
    panel.update(d);shop.update(d);gestures?.poll();updatePour();acc+=d;
    while(acc+1e-9>=sim.dt){
     const analog=pad&&!panel.active&&!shop.active?pad:null;
     const f=down('KeyW')-down('KeyS')-joy.y-(analog?.y||0),s=down('KeyD')-down('KeyA')+joy.x+(analog?.x||0);
     let h=down('ArrowRight')-down('ArrowLeft'),v=down('ArrowDown')-down('ArrowUp');
     const k=QX.ajustes.levels.stick/100;
     if(h||v||analog?.h||analog?.v)look(h*16+(analog?.h||0)*22*k,v*14+(analog?.v||0)*17*k);
     let moved=sim.tick(panel.powerActive?0:f,panel.powerActive?0:s,!!analog?.run||down('ShiftRight')||down('ShiftLeft')||Math.hypot(joy.x,joy.y)>.87);
     if(a.distance<lastStep)lastStep=a.distance;
     if(!panel.active&&!shop.active&&a.distance-lastStep>=.67){lastStep=a.distance;soundscape.fx('step')}
     if(mission)panel.step();
     const changed=O.tick();
     dirty=changed||moved||dirty||previousRev!==O.rev;acc-=sim.dt
    }
    // Un refresco puede caer justo antes del paso fijo de física.
    // El tiempo sobrante sirve para dibujar, nunca para adelantar la simulación.
    O.fraction=Math.max(0,acc/sim.dt);
    const animated=!mission&&O.guiaD1?.moving||mission&&O.estado&&['live','prep','close'].includes(O.estado.phase);
    if((dirty||animated||measure||!diag.hidden)&&due(t,rate)){
     if(prev&&t-prev<1000)delta.push(t-prev);
     prev=t;total++;
     mostrarCarga();paint();display();dirty=false;
     if(!render.gl&&!measure&&diag.hidden){clearTimeout(pending);pending=setTimeout(()=>paint(true),275)}
     times.push(QBitsPhysics.metrics().stepMs||0);
     if(delta.length>180)delta.shift();if(times.length>180)times.shift()
     if(total%8===0&&delta.length){
      const sorted=delta.slice().sort((a,b)=>a-b);
      metrics.fps=1000*delta.length/delta.reduce((a,b)=>a+b,0);
      metrics.p95=sorted[Math.floor(sorted.length*.95)];
      metrics.physics=times.reduce((a,b)=>a+b,0)/times.length;
      if(!diag.hidden)diag.textContent=metrics.fps.toFixed(1)+' FPS   p95 '+metrics.p95.toFixed(1)+' ms\n'+
       (render.gl?'WebGL '+render.stats.version+'  '+canvas.width+' × '+canvas.height:'CPU '+render.stats.resolution.join(' × '))+'   '+render.stats.calls+' envíos\n'+
       'Cannon '+metrics.physics.toFixed(3)+' ms   60 Hz\n'+
       'XYZ '+[a.x,a.y,a.z].map(x=>x.toFixed(2)).join('  ')+' m'+(panel.network?'\n'+panel.network:'')
     }
    }
   }
   requestAnimationFrame(frame)
 }
 document.addEventListener('visibilitychange',()=>{last=null;acc=0;prev=0;loseFocus();dirty=true});
 if(!mission&&(dev||measure))window.inspeccion={shop,sim,render,metrics,scene,O,panel,use,redraw:()=>dirty=true};
 const input={panel,shop,gestures,clear:loseFocus,freeze(){
   panel.jornada?.cerrar();shop.release();loseFocus();sim.liberarRaton();clearTimeout(pending);last=null
 },resume(){
   last=null;dirty=true;aim=null;
   if(!panel.active&&!shop.active)sim.centrarRaton()
 }};
 let menu,inputs;
 sim.resetTurn=()=>{clear();shop.resetTurn();aim=null;dirty=true;lastStep=0;acc=0};
 sim.paused=()=>!!(seat?seat.paused:menu?.active);
 sim.manual=()=>seat?seat.manual():menu.manual(true);
 sim.pause=()=>seat?seat.pause():menu.open();
 sim.configurar=()=>{if(!seat&&!panel.turn&&panel.mode==='modes')menu.configure(sim.hints?.usingPad)};
 if(seat)await seat.ready(input);
 else{
   const single={i:0,sim,input,pad,frame:{contentWindow:window,contentDocument:document},get paused(){return sim.paused()}};
   menu=QX.pausa({audio:soundscape,see:()=>panel.turn,bank:!mission,online:()=>panel.onlineRoom,
     freeze(value){
       if(value)input.freeze();
       if(mission&&panel.turn)panel.pause(value);
       inputs.clear();
       if(!value){inputs.refresh();input.resume()}
     },
     audioChanged:()=>panel.audioChanged?.(),vote:v=>panel.vote(v),
     restart:kind=>mission?panel.restart(kind):location.reload(),
     exit:()=>mission?panel.exitTitle():QX.portada()
   });
   inputs=QX.controles19.router({seats:[single],menu,tell:avisar});
   if(!mission){
     const home=document.createElement('button');home.id='home03';home.innerText='Ⅱ Pausa';
     home.onclick=sim.pause;hud.appendChild(home)
   }
 }
 if(panel.inicio)await panel.inicio;
 $('game').hidden=false;$('message').hidden=true;show(false);
 // La escena se dibuja debajo de la cortina antes de habilitar controles y reloj.
 await new Promise(done=>requestAnimationFrame(done));
 paint();
 await new Promise(done=>requestAnimationFrame(done));
 await destino();
 requestAnimationFrame(frame)
})().catch(e=>{
 if(window.QXLocal19)return window.QXLocal19.fail(e);
 QX.carga.retirar();
 document.getElementById('game').removeAttribute('inert');
 console.error(e);const msg=document.getElementById('message');
 msg.hidden=false;msg.textContent=location.protocol==='file:'&&!window.PACK?'Abre el archivo autónomo Q-Express.html o sirve la carpeta dist por HTTP.':e.message
});
