/* Lectura a mano. Las páginas se componen sobre la escena y conservan el reloj del turno.
   El juego normal vuelve a capturar el ratón al cerrar el ejemplar. */
(()=>{
const chapters=[
 [
  ['Antes de empezar','Cuando me senté por primera vez a meditar, el vecino encendió el taladro. Me levanté indignada y esperé a que acabara. El vecino, que estaba instalando una biblioteca, se tomó toda la tarde.','Esa tarde aprendí algo útil. Si espero a que el mundo se calle para sentarme un rato, voy a pasar mucho tiempo de pie.'],
  ['Un lugar cualquiera','Busca una silla donde puedas apoyar los pies. Deja las manos sobre las piernas. Mira un punto en la pared, una sombra o el borde de una taza.','No necesitas una habitación especial. Mi lugar favorito es la banca frente al almacén. A las seis le llega un poquito de sol.'],
  ['Tres vueltas','Deja que el aire entre y salga a su propio ritmo. Al terminar la primera vuelta, piensa en el número uno. Sigue hasta tres y vuelve a empezar.','Si ya vas en diecisiete porque estabas pensando en otra cosa, sonríe y vuelve al uno. Ese regreso también es parte del ejercicio.'],
  ['La lista del súper','A veces, en mitad de la pausa, recuerdo que se acabó el pan. Después aparecen el detergente, los tomates y ese correo que todavía debo.','Les doy un nombre corto, como «compras» o «trabajo». Al ponerles nombre puedo dejarlos pasar. Al terminar, si todavía me acuerdo, anoto el pan.'],
  ['Escuchar la calle','Elige un sonido cercano. Quizá sea el roce de la tela o el ventilador del computador. Después busca el más lejano que alcances a distinguir.','Prueba ir de uno al otro. Entre el ruido de la impresora y el de la micro hay un barrio entero que casi nunca escuchamos.'],
  ['Volver al mesón','Mueve las manos y vuelve a mirar alrededor. Elige una sola cosa para hacer a continuación. Puede ser tan pequeña como ordenar los lápices.','Yo guardo estas páginas con una hoja de plátano oriental. Cuando asoma por el lomo, me recuerda que la banca sigue ahí.']
 ],
 [
  ['Mi primer encargo','Partí haciendo letreros para los negocios de mi cuadra. La señora del quiosco quería uno que se leyera desde la micro. Yo llegué con un catálogo de cuarenta colores.','Me pidió que cruzara la calle. Desde allá se entendía el problema. Volví con letras grandes y una sola pregunta para el próximo cliente. ¿Desde dónde lo van a mirar?'],
  ['La prueba de la esquina','Antes de gastar en el taller, hice tres carteles de cartón. Los dejé una semana en la verdulería. Cada tarde anoté qué preguntaba la gente.','Todos querían saber el precio del kilo de tomates. Nadie preguntó por el logo. Así nació mi primer producto, un pizarrón con números intercambiables.'],
  ['Las horas invisibles','Yo decía que demoraba una hora por letrero. Un martes medí también los mensajes, el viaje a comprar pintura y la vuelta para entregar. Habían pasado tres horas.','Desde entonces anoto el tiempo desde el primer mensaje hasta el último recibo. Por fin entendí dónde se me iban los viernes.'],
  ['Dos libretas','En una libreta puse los pedidos que me habían prometido y en otra los que ya estaban listos para empezar. La primera se llenó enseguida. La segunda tenía dos líneas.','Preparé esas dos entregas con calma. El lunes, una de las clientas volvió con el dueño del almacén vecino.'],
  ['La letra chica','«Un cambio rápido» era mi frase favorita hasta que tuve que repintar un muro completo de azul. El cliente había pedido celeste.','Ahora entrego una muestra pequeña, incluso cuando creo que entendí a la primera. Las dos personas la miramos con luz de día.'],
  ['El cartel de salida','Mi jefe tenía la costumbre de mandarme mensajes a medianoche. Lo difícil era que mi jefe era yo. Una tarde hice el letrero que más me ha servido.','Dice «Cerrado hasta mañana». Está colgado por dentro de la puerta, justo donde lo veo cuando vuelvo a buscar el celular.']
 ],
 [
  ['Italia · Bruschetta','Para dos, corta dos tomates maduros en cubitos. Mézclalos con albahaca, una pizca de sal y una cucharada de aceite de oliva. Deja reposar cinco minutos.','Tuesta cuatro rebanadas de pan y frótalas con medio diente de ajo. Reparte el tomate justo antes de servir. El pan todavía tiene que sonar al morderlo.'],
  ['México · Guacamole','Parte dos paltas maduras y muele la pulpa con un tenedor. Agrega el jugo de medio limón, un cuarto de cebolla picada fina y una pizca de sal.','Añade cilantro y, si te gusta, un poco de ají. Conserva algunos trozos enteros. Sirve de inmediato con tortillas de maíz.'],
  ['Japón · Sunomono','Corta un pepino en láminas finas. Espolvorea una pizca de sal y deja reposar diez minutos. Escurre con las manos sin romper las rodajas.','Disuelve una cucharadita de azúcar en dos cucharadas de vinagre de arroz. Mezcla con el pepino y termina con semillas de sésamo tostadas.'],
  ['Grecia · Tzatziki','Ralla medio pepino y estrújalo dentro de un paño limpio. Mézclalo con una taza de yogur natural espeso y medio diente de ajo rallado.','Aliña con limón, eneldo, sal y un hilo de aceite de oliva. Deja enfriar unos minutos y acompaña con pan pita tostado.'],
  ['Perú · Salsa criolla','Corta una cebolla morada en pluma muy fina. Déjala cinco minutos en agua fría. Escurre y agrega un ají amarillo sin semillas cortado en tiras.','Añade cilantro picado, el jugo de dos limones y una pizca de sal. Revuelve apenas y sirve sobre papas cocidas o en un sánguche.'],
  ['Chile · Pequeño pebre','Pica dos tomates y un cebollín. En un bol mezcla un puñado de cilantro, medio ají verde picado y un diente de ajo pequeño.','Agrega los tomates y el cebollín. Aliña con sal, una cucharada de aceite y otra de vinagre. Déjalo reposar mientras calientas las marraquetas.']
 ]
];
QX.lector18=function({game,life,state,sim,clear,dirty,foley,avisar,inhibited,send}){
 const lib=QX.libreria,T=QX.tienda;
 game.insertAdjacentHTML('beforeend',`<section id="read18" hidden aria-label="Lectura en mano">
   <header><div><small>PARA EL QUE LEE</small><strong></strong></div><button data-act="zoom">Una página</button><button data-act="close">Cerrar <kbd>Esc</kbd></button></header>
   <div id="area18"><div id="spread18"></div></div>
   <div id="keys18" hidden></div><span id="tip18" aria-hidden="true" hidden></span>
   <footer><button data-act="prev" aria-label="Página anterior">‹</button><div><strong id="state18" aria-live="polite"></strong><span id="hint18"></span></div><button data-act="next" aria-label="Página siguiente">›</button></footer>
 </section>`);
 const root=document.getElementById('read18'),$=s=>root.querySelector(s),spread=$('#spread18'),holder=$('#area18'),keys=$('#keys18');
 const scope=k=>$('[data-act="'+k+'"]');
 const pencil='<svg xmlns="http://www.w3.org/2000/svg" width="34" height="36" viewBox="0 0 34 36"><g transform="translate(2 33) rotate(39)" stroke-linejoin="round"><path d="M0 0L-4 -9V-34H4V-9Z" fill="#ffd061" stroke="#473827"/><path fill="#e79227" d="M0 -9H3V-31H0Z"/><path fill="#f3cfab" d="M0 0L-4 -9H4Z"/><path d="M0 0L-1.8 -4H1.8Z" fill="#1d3542"/><rect x="-3.8" y="-35" width="7.6" height="5" fill="#eb736f" rx="1.5"/><path d="M-4 -29H4" stroke="#718793" stroke-width="3"/></g></svg>';
 root.style.setProperty('--pencil18','url("data:image/svg+xml,'+encodeURIComponent(pencil)+'") 2 33, crosshair');
 const tip=$('#tip18');
 tip.innerHTML=pencil;
 let trace;
 function point(x,y,writing=false){
   if(sim.reducirMovimiento)return;
   trace?.cancel();tip.hidden=false;
   tip.style.left=x+'px';tip.style.top=y+'px';
   if(writing){
     trace=tip.animate([{transform:'translate(-3px,-5px)'},{transform:'translate(1px,3px)'},{transform:'translate(5px,-5px)'},{transform:'translate(6px,2px)',opacity:1},{transform:'translate(8px,-6px)',opacity:0}],{duration:265});
     trace.onfinish=()=>tip.hidden=true
   }
 }
 const physical=matchMedia('(any-pointer:coarse)').matches;
 let session=null,activeCell=null,stroke=null,focusPoint=null,queue=Promise.resolve(),delayed=null;
 const fmt=i=>String(i).padStart(2,'0');
 function post(k,fields={}){
   const ref=session,g=ref.g;
   queue=queue.then(async()=>{
     if(life()?.held?.key!==g.key)return;
     const result=await send(k,g,undefined,fields);
     if(!result?.ok&&ref===session){
       const held=life()?.held;
       if(held?.key===g.key&&k==='ink'){
         const page=fields.page;
         ref.marks[page]=held.marks[page];ref.solved=[...held.solved];paint();
         announce(result?.msg||'No se pudo guardar. Inténtalo otra vez.')
       }
     }
   }).catch(()=>avisar('No se pudo registrar la lectura.'));
   return queue
 }
 function announce(text){
   if(!session)return;
   $('#hint18').textContent=text;session.note=performance.now()+2600
 }
 const pageEl=i=>$('.page18[data-page="'+i+'"]');
 function canvasPage(i){
   const v=session.p.variant,can=document.createElement('canvas');
   const image=i<2?lib.manga:lib.series;
   const y=i<2?[549,1049,1534]:[2,537,982,1409,1771];
   const x=i<2?[5,346,690,1021]:[3,300,595,886],j=i<2?i:i-2;
   const w=x[v+1]-x[v]-6,h=y[j+1]-y[j]-5;
   can.width=w;can.height=h;can.className='vi18';
   can.getContext('2d').drawImage(image,x[v],y[j],w,h,0,0,w,h);
   can.setAttribute('aria-label',session.p.name+' · Viñetas '+(i+1));return can
 }
 function inkPath(a,b,temporary=false){
   const x=i=>(i%9)*10+5,y=i=>Math.floor(i/9)*10+5;
   if(temporary)return '<line x1="'+x(a)+'" x2="'+x(b)+'" y1="'+y(a)+'" y2="'+y(b)+'" class="temp18"/>';
   const dx=x(b)-x(a),dy=y(b)-y(a),len=Math.hypot(dx,dy),angle=180/Math.PI*Math.atan2(dy,dx);
   return '<g transform="translate('+x(a)+' '+y(a)+') rotate('+angle+')"><path d="M-1 -4.1 Q'+len*.6+' -4.62 '+len+' -4.15 C'+(len+5.7)+' -4 '+(len+5.5)+' 4.2 '+len+' 4.2 L0 4.01 C-5.5 4.15 -5.48 -4.12 .8 -4.3 L4 -4.34" class="pencil18"/></g>'
 }
 function drawLines(i,a,b){
   const q=session.games[i],paper=pageEl(i);
   if(!paper)return;
   const set=session.marks[i]||[];
   paper.querySelector('svg').innerHTML=set.map(j=>inkPath(...q.lines[j])).join('')+(a!=null?inkPath(a,b,true):'');
   for(const el of paper.querySelectorAll('[data-word]'))el.classList.toggle('marked18',set.includes(+el.dataset.word))
 }
 const solved=i=>session.solved.includes(i);
 function status(){
   if(!session)return;
   const s=session,l=life(),mag=s.p.group===2;
   const turn=state(),clock=$('header small');
   const live=turn?.phase==='live'&&turn.shift&&!turn.shift.morning&&!turn.practice&&!turn.test?.tour;
   const left=live?Math.max(0,Math.ceil((turn.shift.end-turn.t)/1000)):0;
   const title='PARA EL QUE LEE'+(live?'   ·   TURNO '+fmt(Math.floor(left/60))+':'+fmt(left%60):'');
   if(clock.textContent!==title)clock.textContent=title;
   const pages=fmt(s.left+1)+(s.two?' – '+fmt(s.left+2):'')+' / '+fmt(s.p.pages);
   let text=pages+'   ·   '+(mag?s.solved.length+' de 4 juegos':s.p.author);
   if(mag&&s.streak>1)text+='   ·   Racha ×'+s.streak;
   const status=$('#state18'),hint=$('#hint18');
   if(status.textContent!==text)status.textContent=text;
   if(s.note>performance.now())return;
   const label=mag?(s.solved.length===4?'Revista completa · Conserva todas tus marcas':s.two?'Traza una palabra o toca una pista y escribe.':s.left%2?'Toca una pista y escribe sin tildes.':'Arrastra o toca la primera y la última letra.'):
     l?.effect?.id===s.p.id?'Estrés '+Math.round(l.stress)+' · Alivio activo por '+Math.ceil(l.effect.left)+' s':
     l?.held?.used?'Pausa utilizada · Puedes seguir leyendo':l?.rest>0?'Nueva pausa disponible en '+Math.ceil(l.rest)+' s':'Cierra y vuelve a leer para activar la pausa';
   if(hint.textContent!==label)hint.textContent=label
 }
 function completed(i){
   const s=session;
   if(solved(i))return;
   s.solved.push(i);s.streak=Math.abs(i-s.lastPage)===1?s.streak+1:1;s.lastPage=i;
   pageEl(i)?.classList.add('won18');activeCell=null;keys.hidden=true;fit();
   announce((s.streak%2===0?'¡Dos seguidas!  −11':'¡Muy bien!  −8')+' de estrés · +2 de energía');
   foley('tomar');status()
 }
 function soup(i,q,sheet){
   const html='<div class="soup18">'+Array.from(q.grid,(c,n)=>'<span data-tile="'+n+'">'+c+'</span>').join('')+
     '<svg viewBox="0 0 90 90" aria-hidden="true"></svg></div><div class="words18">'+q.words.map((w,j)=>'<b data-word="'+j+'">'+w+'</b>').join('')+'</div>';
   sheet.insertAdjacentHTML('beforeend',html);
   const board=sheet.querySelector('.soup18');
   drawLines(i);
   const tile=e=>{
     const r=board.getBoundingClientRect(),x=Math.floor(9*(e.clientX-r.left)/r.width),y=Math.floor(9*(e.clientY-r.top)/r.height);
     return x>=0&&x<9&&y>=0&&y<9?x+9*y:null
   };
   board.onpointerdown=e=>{
     if(solved(i)||e.button!==0||!e.isPrimary)return;
     e.preventDefault();const b=tile(e);if(b==null)return;
     if(activeCell){activeCell=null;keys.hidden=true;fit();updateCross(i+1)}
     const a=focusPoint?.i===i?focusPoint.a:b;
     if(e.pointerType==='touch')point(e.clientX,e.clientY);
     board.setPointerCapture(e.pointerId);
     stroke={id:e.pointerId,i,a,b};drawLines(i,a,b)
   };
   board.onpointermove=e=>{
     if(!stroke||stroke.id!==e.pointerId)return;
     if(e.pointerType==='touch')point(e.clientX,e.clientY);
     const b=tile(e);if(b===null||b===stroke.b)return;
     stroke.b=b;drawLines(i,stroke.a,b)
   };
   board.onpointercancel=()=>{tip.hidden=true;stroke=focusPoint=null;drawLines(i)};
   board.onpointerup=e=>{
     if(stroke?.id!==e.pointerId)return;
     const a=stroke.a,b=tile(e)??stroke.b;stroke=null;tip.hidden=true;
     if(a===b){focusPoint={a,i};drawLines(i,a,b);return}
     focusPoint=null;
     const j=q.lines.findIndex(([l,r])=>a===l&&b===r||a===r&&b===l),set=session.marks[i]??=[];
     if(j<0||set.includes(j)){
       announce(j<0?'Busca una palabra completa, en línea recta.':'Ya encontraste esa palabra.');drawLines(i);return
     }
     set.push(j);foley('lapiz');drawLines(i);post('ink',{page:i,a,b});
     if(set.length===q.words.length)completed(i);else announce('¡'+q.words[j]+'!  ·  '+set.length+' de '+q.words.length)
   }
 }
 function updateCross(i){
   const paper=pageEl(i);if(!paper)return;
   const q=session.games[i],written=session.marks[i],sel=activeCell?.i===i?activeCell:null;
   if(!q?.clues)return;
   const check=!written.includes('.')&&!solved(i);
   for(const cell of paper.querySelectorAll('[data-letter]')){
     const j=+cell.dataset.letter,on=sel&&q.clues[sel.clue].path.includes(j);
     cell.querySelector('i').textContent=written[j]==='.'?'':written[j];
     cell.classList.toggle('path18',!!on);cell.classList.toggle('hot18',sel?.j===j);
     cell.classList.toggle('wrong18',check&&written[j]!==q.solution[j])
   }
   for(const c of paper.querySelectorAll('[data-clue]')){
     const n=+c.dataset.clue;
     c.classList.toggle('focus18',sel?.clue===n);
     c.classList.toggle('ready18',q.clues[n].path.every(j=>written[j]===q.solution[j]))
   }
 }
 function setCell(i,j,clue,touch){
   if(solved(i))return;
   const q=session.games[i];focusPoint=null;
   if(session.two)drawLines(i-1);
   const choices=q.clues.map((e,n)=>e.path.includes(j)?n:-1).filter(v=>v>=0);
   if(clue==null){
     const old=activeCell?.clue;
     clue=choices.includes(old)?choices[(choices.indexOf(old)+(j===activeCell.j?1:0))%choices.length]:choices[0]
   }
   activeCell={i,j,clue};updateCross(i);
   if(touch&&!physical&&innerWidth>=950)return;
   if(touch||physical){keys.hidden=false;fit()}
 }
 function flush(){
   if(!delayed)return;
   clearTimeout(delayed.timer);
   const {i,letters}=delayed;delayed=null;post('ink',{page:i,letters})
 }
 function type(char){
   if(!activeCell)return;
   const {i,j,clue}=activeCell,s=session,q=s.games[i],path=q.clues[clue].path;
   if(solved(i))return;
   const values=s.marks[i].split('');
   let idx=path.indexOf(j);
   if(char==='Backspace'||char==='Delete'){
     if(char==='Backspace'&&values[j]==='.')idx=Math.max(0,idx-1);
     values[path[idx]]='.'
   }else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(char)){
     const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[char];
     const to=q.cells.findIndex(c=>c.k===q.cells[j].k+step);
     if(to>=0&&Math.abs(q.cells[to].k%7-q.cells[j].k%7)<=1)setCell(i,to,null,false);
     return
   }else if(/^[A-ZÑ]$/.test(char)){
     const box=pageEl(i).querySelector('[data-letter="'+j+'"]').getBoundingClientRect();
     point(box.x+box.width*.54,box.y+box.height*.62,true);
     values[j]=char;idx=Math.min(path.length-1,idx+1)
   }else return;
   foley('lapiz');activeCell.j=path[idx];s.marks[i]=values.join('');
   clearTimeout(delayed?.timer);delayed={i,letters:s.marks[i],timer:setTimeout(flush,180)};
   if(s.marks[i]===q.solution){flush();completed(i)}
   else if(!s.marks[i].includes('.'))announce('Revisa las letras en rojo.');
   updateCross(i)
 }
 function crossword(i,q,sheet){
   session.marks[i]??='.'.repeat(q.cells.length);
   const grid=Array.from({length:49},(_,n)=>{
     const j=q.cells.findIndex(cell=>cell.k===n);
     return j<0?'<span></span>':'<button data-letter="'+j+'" aria-label="Casilla '+(n+1)+'"><b>'+(q.cells[j].number||'')+'</b><i></i></button>'
   }).join('');
   const clues=q.clues.map(({tip,n,h},j)=>'<button data-clue="'+j+'"><b>'+n+(h?' →':' ↓')+'</b>'+tip+'</button>').join('');
   sheet.insertAdjacentHTML('beforeend','<div class="cross18">'+grid+'</div><div class="clues18">'+clues+'</div>');
   sheet.onclick=e=>{
     const b=e.target.closest('button');if(!b||solved(i))return;
     const touch=e.pointerType==='touch'||innerWidth<720;
     if(b.dataset.letter!=null)setCell(i,+b.dataset.letter,null,touch);
     if(b.dataset.clue!=null){
       const n=+b.dataset.clue,path=q.clues[n].path;
       setCell(i,path[0],n,touch)
     }
   };updateCross(i)
 }
 function page(i){
   const s=session,p=s.p,el=document.createElement('article'),q=s.games?.[i];
   el.className='page18 '+p.type+'18'+(solved(i)?' won18':'');el.dataset.page=i;
   spread.appendChild(el);
   const section=q?(q.words?'SOPA DE LETRAS':'CRUCIGRAMA'):p.group===1?p.author.toUpperCase():p.name;
   el.innerHTML='<div class="head18"><b>'+section+'</b><span>'+fmt(i+1)+'</span></div>';
   if(p.group===0)el.appendChild(canvasPage(i));
   else if(p.group===1){
     const [title,a,b]=chapters[p.variant][i];
     el.insertAdjacentHTML('beforeend','<div class="chapter18"><small>'+(p.variant===2?'RECETA':'CAPÍTULO')+' '+fmt(i+1)+'</small><h2>'+title+'</h2><p>'+a+'</p><p>'+b+'</p><i>✦</i></div>')
   }else{
     el.insertAdjacentHTML('beforeend','<h2>'+q.title+'</h2>');
     if(q.words)soup(i,q,el);else crossword(i,q,el)
   }
   el.insertAdjacentHTML('beforeend','<div class="foot18"><span>'+(q?'EDICIÓN '+p.name.toUpperCase():p.type==='manga'?'TOMO 01':p.name)+'</span><b>'+(q?'✓ RESUELTO':'✦')+'</b></div>')
 }
 function fit(){
   if(!session)return;
   const pad=innerHeight<500?8:16,available=holder.clientHeight-pad;
   const w=Math.max(210,Math.min(528,(holder.clientWidth-pad*2)/(session.two?2:1),available/1.385));
   spread.style.setProperty('--leaf',w+'px');
   holder.classList.toggle('scroll18',w*1.385>available+1)
 }
 function paint(dir=0){
   const s=session;if(!s)return;
   s.two=innerWidth>=700&&!s.focus;
   s.left=s.two?s.page-s.page%2:s.page;
   scope('zoom').hidden=innerWidth<700;
   scope('zoom').textContent=s.two?'Una página':'Doble página';
   scope('prev').disabled=s.left===0;scope('next').disabled=s.left+(s.two?2:1)>=s.p.pages;
   tip.hidden=true;spread.replaceChildren();spread.classList.toggle('double18',s.two);
   spread.classList.toggle('single18',!s.two);
   page(s.left);if(s.two)page(s.left+1);
   fit();status();
   if(dir&&!sim.reducirMovimiento){
     const sheet=dir>0?spread.lastElementChild:spread.firstElementChild;
     sheet.animate([{transform:'perspective(1250px) rotateY('+(-dir*76)+'deg)',filter:'brightness(.68)'},{transform:'perspective(1250px) rotateY(0deg)',filter:'brightness(1)'}],{duration:300,easing:'ease-out'})
   }
 }
 function turn(dir){
   const s=session,next=s.left+dir*(s.two?2:1);if(next<0||next>=s.p.pages)return;
   flush();activeCell=stroke=focusPoint=null;keys.hidden=true;s.page=next;s.note=0;
   foley('hoja');post('page',{page:next});paint(dir)
 }
 function close(forced=false){
   if(!session)return;
   if(forced){clearTimeout(delayed?.timer);delayed=null}else flush();
   const {lock}=session;session=activeCell=stroke=focusPoint=null;
   tip.hidden=keys.hidden=root.hidden=true;document.body.classList.remove('reading18');
   spread.replaceChildren();clear();dirty();
   if(lock&&!forced&&!inhibited())sim.centrarRaton?.()
 }
 function open(g,lock=!!document.pointerLockElement){
   const p=T.catalogo[g.id];
   if(!g.open||!p.readable)return;
   clear();sim.liberarRaton?.();document.activeElement?.blur?.();
   session={lock,g,p,page:g.page||0,streak:g.streak||0,lastPage:g.lastPage,marks:JSON.parse(JSON.stringify(g.marks)),solved:[...g.solved],
     games:p.group===2?QX.retos18[p.variant]:null};
   root.style.setProperty('--print',p.color);$('header strong').textContent=p.name;
   root.hidden=false;document.body.classList.add('reading18');paint();foley('hoja');
   if(!g.used&&p.group!==2)post('read');dirty()
 }
 keys.innerHTML=['QWERTYUIOP','ASDFGHJKLÑ','ZXCVBNM'].map((row,i)=>'<div>'+[...row].map(a=>'<button data-type="'+a+'">'+a+'</button>').join('')+
   (i===2?'<button data-type="Backspace">⌫</button><button data-type="OK">Listo</button>':'')+'</div>').join('');
 root.onclick=e=>{
   const button=e.target.closest('button');if(!button||!session)return;
   const {act,type:letter}=button.dataset;
   if(act==='close')close();
   if(act==='prev'||act==='next')turn(act==='next'?1:-1);
   if(act==='zoom'){flush();session.focus=!session.focus;activeCell=stroke=focusPoint=null;keys.hidden=true;paint()}
   if(letter==='OK'){keys.hidden=true;fit()}else if(letter)type(letter)
 };
 function key(e){
   if(!session)return false;
   e.preventDefault();
   const v=e.key?.toUpperCase().replace(/[ÁÉÍÓÚÜ]/g,k=>k.normalize('NFD')[0]);
   if(e.code==='Escape'){if(!e.repeat)close();return true}
   if(activeCell&&(/^[A-ZÑ]$/.test(v)||['Backspace','Delete','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))){
     type(v.length===1?v:e.key);return true
   }
   if(!e.repeat){
     if(e.code==='PageDown'||e.code==='ArrowRight')turn(1);
     if(e.code==='PageUp'||e.code==='ArrowLeft')turn(-1);
     if(e.code==='KeyI')close()
   }
   return true
 }
 globalThis.addEventListener?.('resize',()=>{if(session){flush();paint()}});
 return {open,close,key,get active(){return !!session},update(){
   if(!session)return;
   if(inhibited()||life()?.held?.key!==session.g.key)close(true);
   else status()
 }}
};
})();
