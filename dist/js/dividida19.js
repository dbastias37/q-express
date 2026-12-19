// Dos vistas de la misma jornada. Cada documento conserva su propio HUD, sus
// medidas de proyección y su contexto WebGL. Sólo el anfitrión mueve el reloj.
(()=>{
 'use strict';
 const slot='qx19:dividida';
 function saved(){
   try{
     const data=JSON.parse(sessionStorage.getItem(slot));
     if(data?.s?.players?.length===2&&!data.s.one&&!data.s.frenzy&&!data.s.practice&&QX.planes[data.s.day]&&data.id)return data
   }catch{}
 }
 function navigate(params){
   const url=new URL(location.href);
   url.search=new URLSearchParams(params);
   location.replace(url.href)
 }
 function start({resume,practice,frenzy,difficulty,incidencias,reverse}){
   const old=resume&&saved();
   if(resume&&!old)return false;
   const id=old?.id||Date.now().toString(36);
   navigate({dividida:id,sede:old?QX.mapa(old.s.day).i:0,...practice&&{practica:1},...frenzy&&{frenesi:1},
     nivel:difficulty,casos:+incidencias,lados:+!!(old?old.reverse:reverse)});
   return true
 }
 const icon=local=>'<svg viewBox="0 0 32 28" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'+
    (local?'<rect x="1.5" y="2" width="29" height="20" rx="3"/><path d="M16 2v20m-7 4h14M16 22v4M6 10h6m-3-3v6m11-1h3m1-4h3"/>':
    '<circle cx="16" cy="14" r="12"/><ellipse cx="16" cy="14" rx="5.8" ry="12"/><path d="M4 14h24M6 7h20M6 21h20"/>')+'</svg>';
 function options(btn){
   const choice=(code,local,label,description)=>btn(code,icon(local)+'<span><strong>'+label+'</strong><small>'+description+'</small></span><b>›</b>','via19');
   return '<div class="choices">'+choice('coop',false,'Jugar online','Crea una sala o entra con un código.')+
     choice('config19',true,'Pantalla dividida','Dos personas en un mismo computador.')+
     btn('turnos19','Jugar por turnos con Tab','turnos19')+'</div>'
 }
 function setup({btn,practice,reverse}){
   const player=i=>'<section class="p19 p19-'+i+'"><header><b>J'+(i+1)+'</b><strong>'+(i===+reverse?'Izquierda':'Derecha')+'</strong></header>'+
     '<span>'+(i?'Teclado o control':'Teclado y ratón')+'</span><p>'+(i?'Flechas · caminar<br>I J K L · mirar<br>Enter · acción':'W A S D · caminar<br>Ratón · mirar<br>E · acción')+'</p></section>';
   const prior=!practice&&saved();
   return '<div class="seats19">'+player(+reverse)+player(+!reverse)+'</div><div class="choices">'+
     '<div class="layout19">'+btn('sides19','⇄ Invertir lados')+'</div>'+
     '<p class="pad19">Ambos pueden hacer cualquier tarea. Sueldo y bonos a medias. Marquen la entrada en Personal. J2 activa el control con cualquier botón.</p>'+
     (prior?btn('resume19','Continuar · '+QX.fecha(prior.s.day),'gold'):'')+
     btn('start19',practice?'Iniciar práctica':prior?'Nueva partida':'Empezar en dúo',prior?'':'gold')+'</div>'
 }
 // Las cámaras solo envían su pose. La jornada resuelve cada operación una vez.
 function session({frenzy=false,drill=false,apagones=false,qx,config,seats,state,practice,difficulty,incidencias,onSave,onMove,now}){
   let pausedMs=0,pausedAt=0;
   const game=qx.partida(config,{nowMs:()=>now()-pausedMs,sim:seats[0].sim,apagones,frenzy,test:drill?{day:0,power:true}:null,state,duoPractice:practice,difficulty,incidencias,speed:config.reglas.velocidadCooperativo});
   const s=game.state;
   let stamp='',epoch=now(),offset=s.clock,lastSave=0,moving=false,paused=false;
   const running=()=>s.phase==='live'||s.phase==='close';
   const time=()=>running()?offset+Math.round((now()-epoch)*s.speed):s.clock;
   function poses(){
     for(const {sim,i} of seats){
       const {x,y,z,yaw,pitch}=sim.player;
       Object.assign(s.players[i],{x,y,z,yaw,pitch})
     }
   }
   function save(){
     if(!s.frenzy&&!s.practice&&!s.test){lastSave=now();onSave(s)}
   }
   function publish(force){
     const next=s.day+'/'+s.attempt;
     if(stamp!==next){
       stamp=next;offset=s.clock;epoch=now();
       for(const {sim,i} of seats)Object.assign(sim.player,s.players[i],{side:0,bob:0,phase:0,distance:0,gait:0})
     }
     if(force||now()-lastSave>1450||!['live','close','prep'].includes(s.phase))save();
     const views=[game.view(0),game.view(1)];
     if((views[0].scene??0)!==qx.local.i){
       moving=true;onMove(views[0].scene??0);return
     }
     for(const seat of seats){
       const charge=seats[1-seat.i].sim.cargaTiro;
       if(charge)views[seat.i].cargaRival=charge;
       seat.receive(views[seat.i])
     }
   }
   function command(i,c){
     if(moving||paused)return {ok:false,msg:'Partida en pausa'};
     poses();
     const before=running(),result=game.command(i,c,time());
     if(!before&&running()){offset=s.clock;epoch=now()}
     publish(c.op!=='emote');
     return result
   }
   function tick(){
     if(moving||paused||!['prep','live','close'].includes(s.phase))return;
     poses();game.advance(time());publish(false)
   }
   function pause(value){
     if(value===paused||moving)return;
     if(value){tick();save();pausedAt=now()}else pausedMs+=now()-pausedAt
     paused=value;epoch=now();offset=s.clock
   }
   publish(true);
   function restart(kind){
     if(!paused||moving||!game.restart(kind))return false;
     publish(true);return true
   }
   return {tick,command,save,pause,restart,get paused(){return paused}}
 }
 function memo(fn){
   const cache=new Map();
   return path=>{if(!cache.has(path))cache.set(path,fn(path));return cache.get(path)}
 }
 // La plantilla proviene del propio juego. Los datos y las imágenes del HTML
 // autónomo se comparten por referencia, sin duplicar el paquete por vista.
 function template(){
   const head=Array.from(document.head.querySelectorAll('meta,style,link[rel="stylesheet"]'),el=>el.outerHTML).join('');
   const nodes=Array.from(document.body.children).filter(el=>el.tagName!=='SCRIPT').map(el=>el.outerHTML).join('');
   const js=Array.from(document.scripts).filter(el=>el.src||!el.textContent.startsWith('window.PACK=')).map(el=>el.outerHTML).join('\n');
   return i=>'<!doctype html><html lang="es-CL"><head>'+head+'</head><body class="split19 j19-'+i+'">'+nodes+
     '<script>window.QXLocal19=parent.QX.sala19['+i+'];window.PACK=parent.PACK;<\/script>'+js+'</body></html>'
 }
 function host(params,get,img,done){
   const id=params.get('dividida'),practice=params.has('practica'),prior=saved();
   const old=!params.has("frenesi")&&!practice&&prior?.id===id?prior:null;
   const getData=memo(get),getImage=memo(img),audio=QX.ambient10();
   const page=template(),byId=k=>document.getElementById(k);
   const board=document.createElement('main');
   let game,reverse=old?old.reverse:params.get('lados')==='1',leaving=false,failed=false;
   board.id='dividida19';
   board.innerHTML='<header id="head19"><div class="id19 id0"><b>J1</b><strong>'+(QX.tactil?'Táctil':'Teclado y ratón')+'</strong><span id="hintLeft19">WASD · E</span></div>'+
     '<div class="buttons19"><button id="swap19" title="Invertir lados (F6)" aria-label="Invertir lados">⇄ <span>Lados</span></button><button id="pause19">Ⅱ Pausa <kbd>F1</kbd></button></div>'+
     '<div class="id19 id1"><b>J2</b><strong id="device19">Teclado</strong><span id="hint19">Flechas · IJKL · Enter</span></div></header>'+
     '<div id="views19"></div><div id="help19" role="dialog" aria-modal="true" aria-label="Error al iniciar" hidden></div>'+
     '<div id="notice19" role="status" hidden></div>';
   document.body.append(board);
   const views=byId('views19'),modal=byId('help19'),notice=byId('notice19');
   let noticeTimer;
   function tell(msg){
     notice.textContent=msg;notice.hidden=false;clearTimeout(noticeTimer);
     noticeTimer=setTimeout(()=>notice.hidden=true,3900)
   }
   function fail(e){
     if(failed||leaving)return;failed=true;console.error(e);
     QX.carga.retirar();
     modal.hidden=false;
     modal.innerHTML='<section><h2>No se pudo iniciar el dúo</h2><p></p><button>Volver al menú</button></section>';
     modal.querySelector('p').textContent=e.message;
     modal.querySelector('button').onclick=()=>navigate({inicio:1})
   }
   let warned=false;
   function onSave(s){
     try{sessionStorage.setItem(slot,JSON.stringify({s,id,reverse}))}
     catch{if(!warned){warned=true;tell('Sin espacio para guardar el dúo. Mantén esta pestaña abierta.')}}
   }
   function leave(next={inicio:1}){
     if(leaving)return;
     leaving=true;game?.save();audio.stop();navigate(next)
   }
   function relocate(sede){
     if(saved()?.id!==id){fail(Error('No se pudo guardar el traslado a la nueva sucursal.'));return}
     leave({dividida:id,sede})
   }
   const controls=QX.controles19;
   const seats=QX.sala19=[0,1].map(i=>({
     i,sede:QX.local.i,audio,settings:QX.ajustes,pause:()=>menu.open(),manual:()=>menu.manual(true,i),get:getData,img:getImage,fail,
     get paused(){return !!game?.paused||leaving||failed},
     link(sim,receive){
       this.sim=sim;this.receive=receive;
       return {id:i,solo:false,step(){},command:c=>game.command(i,c)}
     },
     syncAudio:()=>seats[1-i].audioChanged?.(),
     shareScore:(...args)=>seats[1-i].showTeamScore?.(...args),
     exit:()=>leave(),final:()=>leave({final:'historia',regreso:'dividida',divididaFinal:id}),
     ready(input){
       this.input=input;
       return new Promise(resolve=>{this.resolve=resolve;if(seats.every(v=>v.input))launch().catch(fail)})
     },
     painted(){
       this.drawn=true;
       if(seats.every(v=>v.drawn))done()
     }
   }));
   const setOrder=()=>board.classList.toggle('reverse19',reverse);
   function swap(){
     reverse=!reverse;setOrder();game?.save()
   }
   const menu=QX.pausa({audio,split:true,see:()=>seats[0].input?.panel.turn,
     freeze(value){
       if(value)for(const seat of seats)seat.input.freeze();
       // La pausa está en el documento padre. Cada cámara tiene su propio HUD.
       for(const {frame} of seats)frame.contentDocument.body.classList.toggle('qp-paused',value);
       game.pause(value);inputs.clear();
       if(!value){inputs.refresh();for(const seat of seats)seat.input.resume()}
     },
     audioChanged:()=>seats.forEach(seat=>seat.audioChanged()),
     restart:kind=>game.restart(kind),
     exit:()=>{if(seats[0].input.panel.turn.canCheckpoint)return leave();leaving=true;game.save();audio.stop();QX.portada()}
   });
   const inputs=controls.router({seats,swap,menu,tell,byId});
   byId('swap19').onclick=swap;byId('pause19').onclick=()=>menu.open();
   addEventListener('pagehide',()=>{game?.save();inputs.clear();audio.stop()});
   document.addEventListener('visibilitychange',()=>{if(document.hidden&&game)menu.open()});
   async function launch(){
     const config=await getData('datos/jornadas.json');
     const qx=seats[0].frame.contentWindow.QX;
     game=session({apagones:true,frenzy:params.has("frenesi"),drill:params.has("corte"),qx,config,seats,state:old?.s,practice,difficulty:params.get('nivel')||'normal',
        incidencias:params.get('casos')!=='0',
        now:()=>performance.now(),onSave,onMove:relocate});
     if(leaving)return;
     for(const seat of seats)seat.resolve();
     let last=0;
     function frame(t){
       if(leaving||failed)return;
       if(!document.hidden){
         menu.update();inputs.update(t);
         if(t-last>=48){last=t;game.tick()}
       }
       requestAnimationFrame(frame)
     }
     requestAnimationFrame(frame)
   }
   setOrder();
   for(const seat of seats){
     const frame=seat.frame=document.createElement('iframe');
     frame.title='Jugador '+(seat.i+1);frame.srcdoc=page(seat.i);
     views.append(frame)
   }
 }
 QX.dividida19={saved,options,setup,start,host,session}
})();
