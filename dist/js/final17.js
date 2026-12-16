// La película se representa con el propio escenario de Cordillera. No crea
// una sala ni una sesión de juego y no escribe en el guardado.
(()=>{
'use strict';
const T=136, operator='Operador 01';
const mensajes=[
 [1.10,5.05,'Hola, hola. ¿Cómo estás? Soy Verónica.'],
 [5.34,10.14,'Hace rato que no te veo por aquí. ¿Qué onda? ¿Todo bien?'],
 [11.26,17.15,'Hola, Vero. Sí, todo bien. Quería contártelo yo, antes de que te llegara el correo.'],
 [17.48,22.75,'Hoy dejé mi carta de renuncia. Ese que acaba de salir fue mi último camión.'],
 [23.12,30.32,'Llevo tanto tiempo acá que conozco cada rincón. Hasta sé cuándo viene el camión por cómo suena al doblar la esquina.'],
 [30.71,36.48,'El otro día mi hijo me preguntó si sabía a qué hora salía del colegio.'],
 [36.94,40.74,'Le dije que sí.\nY me equivoqué.'],
 [41.34,48.22,'Casi siempre llego cuando ya está durmiendo. Y llevo demasiado tiempo diciéndole «después de este turno».'],
 [48.67,56.33,'Necesito un respiro. Quiero estar con mi familia y volver a dibujar. ¿Te acuerdas de los monos que hacía al dorso de las guías?'],
 [56.8,63.86,'Todavía no sé dónde me va a llevar eso. Pero sigo creyendo que nos esperan cosas buenas. A él y a todos en la casa.'],
 [64.26,69.53,'Le dije que mañana iba a ir a buscarlo.\nMe preguntó «¿aunque llueva?».'],
 [70.05,73.42,'Aunque llueva, hijo.'],
 [74.04,79.36,'Gracias, Vero.\nGracias por todo lo que me enseñaron.']
];
// Los créditos se editan por separado de la duración y de la partida.
QX.creditos17=[
 ['Historia y desarrollo','Equipo Q-Express'],
 ['Música original','Mañana, aunque llueva · Sol de cordillera'],
 ['Motor y física','Q-bits · Cannon.js'],
 ['Tipografía','IBM Plex · IBM']
];
const sat=x=>Math.max(0,Math.min(1,x)),smooth=x=>(x=sat(x),x*x*(3-2*x));
const ramp=(t,a,b)=>smooth((t-a)/(b-a));
const range=(t,a,b,f)=>ramp(t,a,a+f)*(1-ramp(t,b-f,b));
const mezcla=(a,b,t)=>a+(b-a)*t;
const reloj=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function camara(t,ratio,quiet){
 const homenaje=t<96;
 let eye,to,lens;
 const mobile=sat((1.46-ratio)/.77);
 if(homenaje){
   const k=ramp(t,80.8,94.2),u=quiet?k*.28:k;
   // Arco alrededor del marco, con apertura hacia las ventanillas.
   const angle=.37-1.09*u,dist=1.76+4.46*u;
   eye=[.18+Math.cos(angle)*dist,1.72+.22*Math.sin(u*2.55),1.91+Math.sin(angle)*dist*.302];
   to=[.16+1.09*u,1.72-.12*u,1.91+.99*u];
   lens=(1.31-.34*u)*(1-.16*mobile)
 }else{
   const k=ramp(t,96,114),u=quiet?.68+.22*k:k;
   // De la ventana iluminada a la vereda de enfrente. Se mantiene el local
   // bajo el horizonte para dejar sitio a las últimas luces de la cordillera.
   eye=[12.72-4.06*u+.95*Math.sin(Math.PI*u),1.57+2.12*u,-3.36-7.49*u];
   to=[11.52-1.65*u,1.74+1.91*u,2.33-2.45*u];
   lens=(1.52-.485*u)*(1-.407*mobile)*Math.max(1,ratio/2.02)
 }
 const x=eye[0]-to[0],z=eye[2]-to[2];
 return [eye,Math.atan2(x,z),Math.atan2(to[1]-eye[1],Math.hypot(x,z)),lens]
}
function piezas(o){
 const {actor,box,sign,pole,at,tilt,N,PI,WH,ST}=o;
 actor('recuerdo17',()=>{
   box(0,0,0,1.307,1.593,.066,'#37271e','wood',.021);
   box(0,0,.039,1.259,1.538,.026,'#c59e55','metal',.012);
   box(0,0,.057,1.228,1.505,.027,'#443226','wood',.009);
   sign('@retrato17',0,0,.074,1.19,0,1.457,'screen');
   for(const d of [-1,1])for(const e of [-1,1])tilt(.624*d,.77*e,.053,PI/2,()=>pole(0,0,0,.01,.005,'#f6c875','metal',10));
   // Lámpara en latón sobre la foto.
   box(0,.918,.081,.62,.074,.205,'#9b753e','metal',.013);
   box(0,.876,.122,.564,.012,.091,'#ffe2a1','light');
   for(const d of [-1,1])box(d*.216,.881,.014,.014,.14,.09,'#b48e54','metal')
 }).radius=1.52;
 actor('cielo17',()=>box(0,0,0,132,86,.06,'#735278','crepusculo')).radius=81
}
function placa(live,team){
 const c=live.sheet.getContext('2d'),[x,y,w,h]=QX.regiones.retrato17;
 c.save();c.translate(x,y);c.scale(w/820,h/1004);
 c.fillStyle='#f8eed5';c.fillRect(0,0,820,1004);
 c.strokeStyle='#af8646';c.lineWidth=3;c.strokeRect(21,21,778,962);c.strokeRect(28,28,764,948);
 const label=(s,y,size,color,font='Plex, Arial',weight=700)=>{
   c.textAlign='center';c.fillStyle=color;c.font=weight+' '+size+'px '+font;c.fillText(s,410,y,720)
 };
 label('Q - E X P R E S S    /    C O R D I L L E R A',98,26,'#193f43');
 const grad=c.createLinearGradient(0,110,0,726);grad.addColorStop(0,'#9bc0bf');grad.addColorStop(1,'#276471');
 c.save();c.beginPath();c.rect(149,140,522,575);c.clip();
 c.fillStyle=grad;c.fillRect(149,140,522,575);
 c.fillStyle='#f1c668';c.beginPath();c.arc(415,402,198,0,Math.PI*2);c.fill();
 c.drawImage(team,0,0,585,793,164,160,493,668);c.restore();
 c.lineWidth=5;c.strokeStyle='#b28d54';c.strokeRect(144,135,532,585);
 label('TRABAJADOR HONORÍFICO',810,49,'#102f36');
 c.fillStyle='#b08440';c.fillRect(253,840,314,3);
 label(operator,918,57,'#4b4636','Georgia, serif',400);
 c.restore()
}
QX.despedida17=async function({canvas,get,img,params}){
 const preview=!!window.FINAL17||params.get('final')!=='historia';
 const $=id=>document.getElementById(id);
 document.title='Q-Express · Mañana, aunque llueva';
 document.body.classList.add('cine17');
 $('message').textContent=preview?'Preparando Cordillera…':'';
 // El retrato es el mismo de la pantalla de selección.
 const sample=document.createElement('div');
 sample.className='team09';document.body.appendChild(sample);
 const teamURL=getComputedStyle(sample).backgroundImage.slice(5,-2);
 sample.remove();
 const [json,im,meta,luz,team,reglas]=await Promise.all([
   get('marca/atlas.json'),img('marca/atlas.png'),get('luz.json'),img('luz.webp'),
   new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('No se pudo cargar el retrato'));im.src=window.PACK?teamURL:'marca/equipo09.png'}),
   get(window.PACK?'datos/jornadas.json':'datos/publico.json').then(v=>v.reglas),document.fonts.load('bold 32px Plex')
 ]);
 QX.mision=true;QX.partes.push(piezas);QX.regiones.retrato17=[4,4,816,999];
 const scene=QX.construir(),sim=QX.simular(scene),O=QX.operar(sim,()=>{},()=>{},true);
 const live=QX.rotulos(O),proyeccion=QX.proyectar(O,sim,reglas);
 placa(live,team);
 const render=QX.pintor(canvas,scene,{json,im:QX.imprenta16(json,im),meta,luz,live,cine:true});
 scene.caras.length=0;
 let quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
 try{quiet||=localStorage.getItem('qx3:movimientoReducido')==='1'}catch{}
 const music=new Audio(window.PACK?PACK['audio/invierno.mp3']:'audio/invierno.mp3');
 music.preload='auto';music.volume=.91*(QX.ajustes?.levels.master??100)*(QX.ajustes?.levels.music??100)/10000;
 try{music.muted=!preview&&(localStorage.getItem('qx3:mute')==='1'||localStorage.getItem('qx3:noMusic')==='1')}catch{}
 const logo='<span class="logo17" aria-label="Q-Express"></span>';
 const chapters=[[0,'Verónica'],[11,'La carta'],[80,'El homenaje'],[96,'Cordillera'],[115,'Créditos']];
 $('message').hidden=true;
 document.body.insertAdjacentHTML('beforeend',`<main id="peli17" aria-label="Final de Q-Express">
 <div class="lente17"></div>
 <div id="intro17">
  <div class="portada17">${logo}<div class="cap17">P U D A H U E L &nbsp; / &nbsp; D Í A &nbsp; 4 2</div>
  <h1>Mañana,<br><em>aunque llueva.</em></h1>
  <button id="iniciar17"><svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M4 2L18 10 4 18Z"/></svg> Ver el final <span>2:16</span></button></div>
  <nav aria-label="Ver una escena">${chapters.map(([a,n])=>`<button data-escena="${a}">${n}</button>`).join('')}</nav>
 </div>
 <section id="carta17">
  <div class="conf17"><div class="foto17"><div></div><span class="foto"></span></div><h2 id="autor17"></h2></div>
  <div class="texto17"><p id="frase17" aria-live="polite"></p></div>
 </section>
 <section id="gracias17"><h2>Gracias por jugar.</h2><i></i></section>
 <section id="creditos17">${logo}<div>${QX.creditos17.map(([a,b])=>`<p><small>${a}</small><b>${b}</b></p>`).join('')}</div></section>
 <section id="fin17">${logo}<h2>Fin</h2><div><button id="repetir17">Volver a ver</button>${window.FINAL17?'<button id="portada17">Ver escenas</button>':'<button id="volver17">'+(preview?'Banco libre':'Ver balance')+'</button><button id="menu17">Menú</button>'}</div></section>
 <div id="mandos17"><button id="play17" aria-keyshortcuts="Space"></button><span id="hora17"></span><input type="range" aria-label="Tiempo de la película" id="linea17" min="0" max="136" step=".05" value="0"><span>2:16</span><button id="audio17"></button><button id="salta17">Saltar</button></div>
 <button id="escuchar17" hidden>Activar sonido</button></main>`);
 let playing=false,started=false,at=0,from=0,lastPage=-1,person=null,lastFrame=-1,lastTime=-1,hide,blocked=false;
 const peli=$('peli17'),text=$('frase17'),line=$('linea17'),bar=$('mandos17'),letter=$('carta17');
 function resize(){
   const ratio=innerWidth/innerHeight;
   const w=innerWidth,h=Math.min(innerHeight,w/(ratio>=1.32?2.02:1.13));
   const pix=Math.min(devicePixelRatio||1,1.55,Math.sqrt((render.gl?2030000:420000)/(w*h)));
   canvas.width=Math.round(w*pix);canvas.height=Math.round(h*pix);
   canvas.style.cssText='width:'+w+'px;height:'+h+'px;inset:50% auto auto 50%;transform:translate(-50%,-50%)';
   lastFrame=-1;if(!playing)paint(at,true)
 }
 function frame(t){
   const view=camara(t,canvas.width/canvas.height,quiet);
   O.clock=(t+17)*60;
   O.view(...view);proyeccion.draw(view,8.5+(t-80)*.87);
   O.pose(O.actors.recuerdo17,.109,1.715,1.907,Math.PI/2);
   O.pose(O.actors.cielo17,10,9,29);
   const night=ramp(t,95.3,114.3);
   scene.turno=t<96?[.48,.16,0]:[.88-.21*night,.44+.434*night,0];
   render.draw(...view,!playing)
 }
 function fade(el,v){el.style.opacity=v.toFixed(4);el.style.visibility=v<=0?'hidden':'visible'}
 function paint(t,forced=false){
   at=t;
   const poster=!started,done=t>=T;
   $('intro17').hidden=!poster;$('fin17').hidden=!done;
   bar.hidden=poster||done;
   $('hora17').textContent=reloj(t);line.value=t;
   const j=mensajes.findIndex(([a,b])=>t>=a&&t<=b);
   const op=t>=10.55;
   if(op!==person){
     $('autor17').textContent=op?operator:'Verónica Soto';
     letter.classList.toggle('operador17',op);person=op
   }
   if(!poster&&!op){
     const [a,b,frase]=mensajes[j]||[0,1,''];
     const n=Math.max(0,Math.ceil((t-a)/(b-a)*frase.length));
     QX.vero.dibujar(letter.querySelector('.foto'),{t,exp:t<5.25?'complice':'atenta',
       gesto:'saludo',edad:t-.94,texto:frase,n,quiet})
   }
   if(j!==lastPage){
     text.textContent=j>=0?mensajes[j][2]:'';lastPage=j
   }
   fade(text,j<0?0:range(t,mensajes[j][0],mensajes[j][1],.44));
   fade(letter,Math.max(range(t,.45,10.51,.88),range(t,10.58,79.9,1.04)));
   fade($('gracias17'),range(t,115,121.3,1.29));
   fade($('creditos17'),range(t,121.45,134.9,1.26));
   const image=poster?1:Math.max(range(t,80.54,94.68,1.75),range(t,96.26,114.27,2.32));
   const filmTime=poster?106.65:t;
   fade(canvas,image);
   if(image>0&&(forced||Math.abs(filmTime-lastTime)>.029)){
      frame(filmTime);lastTime=filmTime
   }
   if(done)music.pause()
 }
 function sync(){
   $('play17').textContent=playing?'Pausa':'Seguir';
   $('audio17').textContent=music.muted?'Activar sonido':'Silenciar';
   $('escuchar17').hidden=!blocked||!started||at>=T||music.muted;
   clearTimeout(hide);peli.classList.add('mostrar17');
   if(playing)hide=setTimeout(()=>peli.classList.remove('mostrar17'),1950)
 }
 const now=()=>Math.min(T,Math.max(0,(performance.now()-from)/1000));
 function loop(){
   if(!playing)return;
   const next=now();
   if(next>=T){playing=false;paint(T);sync();return}
   if(!music.paused&&!music.seeking&&Math.abs(next-music.currentTime)>.39)music.currentTime=next;
   paint(next);lastFrame=requestAnimationFrame(loop)
 }
 function soundtrack(){
   music.currentTime=at;
   if(!playing)return;
   music.play().then(()=>{blocked=false;$('escuchar17').hidden=true}).catch(e=>{
     if(e.name==='AbortError')return;
     blocked=true;sync()
   })
 }
 function seek(pos,run=playing){
   cancelAnimationFrame(lastFrame);
   started=true;at=Math.max(0,Math.min(T,pos));playing=run&&at<T;
   if(!playing)music.pause();
   from=performance.now()-at*1000;
   paint(at,true);soundtrack();sync();
   if(playing)lastFrame=requestAnimationFrame(loop)
 }
 function toggle(){
   if(!started||at===T){seek(0,true);return}
   if(playing){at=now();playing=false;cancelAnimationFrame(lastFrame);music.pause();paint(at);sync()}else seek(at,true)
 }
 function sound(){
   if(blocked){blocked=false;music.muted=false;soundtrack()}
   else {music.muted=!music.muted;if(!music.muted&&music.paused&&playing)soundtrack()}
   sync()
 }
 function exit(params){const u=new URL(location.href);u.search=new URLSearchParams(params);music.pause();location.replace(u.href)}
 $('play17').onclick=toggle;$('iniciar17').onclick=$('repetir17').onclick=()=>seek(0,true);
 $('audio17').onclick=$('escuchar17').onclick=sound;
 $('salta17').onclick=()=>seek(at<80?80:at<96?96:at<115?115:T,true);
 $('salta17').title='Escena siguiente';
 for(const b of document.querySelectorAll('[data-escena]'))b.onclick=()=>seek(+b.dataset.escena,true);
 if($('volver17')){
   $('volver17').onclick=()=>{
     if(preview)return exit({laboratorio:1});
     const regreso=params.get('regreso');
     if(regreso==='dividida')return exit({sede:5,dividida:params.get('divididaFinal')});
     exit({sede:5,volver:regreso==='red'?'red':regreso==='duo'?'duo':'solo',...(regreso==='red'?{sala:params.get('sala')}:{})})
   };
   $('menu17').onclick=()=>exit({inicio:1})
 }else $('portada17').onclick=()=>{started=false;paint(0,true);sync()};
 line.oninput=()=>seek(+line.value,playing);
 peli.addEventListener('pointermove',()=>{if(playing)sync()});
 peli.addEventListener('click',e=>{if(!e.target.closest('button,input,#mandos17')&&started&&at<T)sync()});
 window.addEventListener('keydown',e=>{
   if(e.code==='Space'||e.code==='Enter'){
     if(e.target.closest('button')&&e.code==='Enter')return;
     e.preventDefault();toggle()
   }else if(e.target!==line&&started&&['ArrowRight','ArrowLeft'].includes(e.code)){
     e.preventDefault();seek(at+(e.code==='ArrowRight'?5:-5))
   }else if(e.code==='KeyM')sound();else if(e.code==='Escape'&&playing)toggle()
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)toggle()});
 addEventListener('pagehide',()=>{playing=false;music.pause()});
 addEventListener('resize',resize);
 if(!preview)started=true;
 resize();
 if(preview)sync();else{
  seek(0,true);peli.classList.remove('mostrar17')
 }
};
})();
