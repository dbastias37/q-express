// El tablero existe en el mundo. Cada cámara conserva su propia selección y
// sólo envía la colocación al confirmar, nunca al recorrer la bandeja.
(()=>{
'use strict';
const E=QX.energia;
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const pad=n=>String(n).padStart(2,'0');
const counter=n=>pad(Math.floor(n/60))+':'+pad(n%60);
const camera=(start,end,t)=>{
 const mix=(x,y)=>x+(y-x)*t,d=end[1]-start[1];
 return [start[0].map((v,k)=>mix(v,end[0][k])),start[1]+t*Math.atan2(Math.sin(d),Math.cos(d)),mix(start[2],end[2]),mix(start[3]||1,end[3]||1)]
};
const lens=()=>.728*Math.min(1,innerWidth/innerHeight/1.13);
function center(k){
 const m=E.sites[k],aspect=innerWidth/innerHeight;
 // Dejar una franja para el contador y otra para los controles.
 const dist=1.10,scale=(dist-.07)*Math.min(.795/.924,.94*aspect/1.54)/lens();
 const x=-.369,z=dist,c=Math.cos(m.rot),h=Math.sin(m.rot);
 return [[m.x+c*x+h*z,m.y,m.z-h*x+c*z],m.rot,0,scale]
}
function pcView(m){
 const aspect=innerWidth/innerHeight,fit=Math.min(.79*16/9,.90*aspect);
 return [[m.x,m.y,m.z+m.w*lens()/fit],0,0,1]
}
function system(c,w,h,t){
 c.save();c.scale(w/490,h/276);
 const b=(x,y,u,v,k)=>{c.fillStyle=k;c.fillRect(x,y,u,v)};
 const text=(s,x,y,font,col='#fff',align='left')=>{c.font=font;c.textAlign=align;c.fillStyle=col;c.fillText(s,x,y)};
 function flag(x,y,size){
   c.save();c.translate(x,y);c.transform(size,-.09*size,-.21*size,size,0,0);
   for(let j=0;j<4;j++){
     c.save();c.translate(j%2*36,Math.floor(j/2)*32);
     const a=j%2?-1:1;
     c.beginPath();c.moveTo(0,0);c.bezierCurveTo(12,-6*a,22,-6*a,33,0);
     c.lineTo(33,29);c.bezierCurveTo(22,23*a+29*(1-a),12,23*a+29*(1-a),0,29);
     c.closePath();c.fillStyle=['#ed5626','#85bd30','#4299f4','#ffc324'][j];c.fill();c.restore()
   }
   c.restore()
 }
 const x=t;
 b(0,0,490,276,'#030508');
 if(x<.018){c.restore();return}
 if(x<.63){
   flag(222,44,.91);
   text('Q-Express',138,116,'bold 13px Arial');
   text('Windows',137,150,'bold 43px Arial');
   text('XD',331,128,'bold 22px Arial','#ff7f24');
   text('Professional',140,169,'19px Arial');
   b(168,197,154,16,'#b7bcc2');b(170,199,150,12,'#040707');
   const i=Math.floor(x*630)%19;
   for(let k=0;k<3;k++)if(i-k<16&&i-k>=0){
     b(173+(i-k)*9,201,8,8,'#1262ef');b(173+(i-k)*9,202,8,3,'#71aaff')
   }
   text('Q-Express  /  Estación de trabajo',16,257,'11px Arial','#b8c5d2');
   text('XD',469,256,'bold italic 15px Arial','#c3d4fc','right')
 }else if(x<.84){
   const grad=c.createRadialGradient(97,59,2,97,59,372);
   grad.addColorStop(0,'#97b4ff');grad.addColorStop(1,'#456cd0');
   b(0,0,490,276,grad);b(0,0,490,31,'#00389d');b(0,30,490,2,'#dae7f9');
   b(0,237,490,39,'#00389d');b(0,236,490,2,'#f7a147');
   if(x<.77){
     flag(153,84,.63);text('Windows',99,154,'bold 26px Arial');text('XD',217,142,'bold 14px Arial','#ff912d');
     b(245,62,1,154,'#c2d2ff');b(261,108,212,60,'#2e56bc');b(270,114,48,48,'#fff');b(272,116,44,44,'#103b46');
     text('Q',279,150,'bold italic 36px Arial','#ffc044');text('Operador',326,135,'bold 18px Arial');
     text('Iniciando sesión…',326,151,'12px Arial');text('Sucursal  ·  '+QX.local.nombre,22,260,'bold 13px Arial')
   }else text('Bienvenido',338,150,'italic bold 32px Arial','#fff','right')
 }else{
   const sky=c.createLinearGradient(0,0,0,175);sky.addColorStop(0,'#0767c7');sky.addColorStop(1,'#9accff');
   b(0,0,490,276,sky);
   for(const [y,k] of [[206,'#56871a'],[238,'#79b72a']]){
     c.fillStyle=k;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(174,y-105,354,y-57,490,y-13);c.lineTo(490,276);c.lineTo(0,276);c.fill()
   }
   b(0,252,490,24,'#1d5adc');b(0,251,490,2,'#74a4ff');b(0,252,85,24,'#338b28');flag(8,257,.22);
   text('Inicio',29,269,'italic bold 15px Arial');
   for(const [i,n] of ['Intranet','Inventario'].entries()){
     b(21,16+i*62,32,30,'#fff');b(23,18+i*62,28,26,i?'#187148':'#125494');text(i?'X':'Q',28,39+i*62,'bold 22px Arial');
     text(n,37,58+i*62,'bold 11px Arial','#fff','center')
   }
   if(x<.973){
     b(107,85,280,99,'#103b46');b(107,85,280,4,'#ffbb35');
     text('Q-Express',247,130,'italic bold 31px Arial','#fff','center');
     text('Cargando escritorio…',247,153,'bold 13px Arial','#f1f5ed','center');
     b(132,166,232,4,'#49656e');b(132,166,232*(x-.84)/.133,4,'#ffbb35')
   }
 }
 c.restore()
}
QX.pantallaEnergia=(key,s)=>{
 if(!s?.power)return;
 if(E.off(s)&&/^(guia6?|inventario|tv|peso6?|bas21\d|l\d+|estadoHuella|huella)$/.test(key))
   return ['off',(_t,b,w,h)=>b(0,0,w,h,'#090f12')];
 if(E.boot(s)&&['guia','guia6','inventario'].includes(key)){
   const t=clamp((s.clock-s.power.restored)/(s.power.ready-s.power.restored));
   return ['boot'+Math.floor(t*630),(_t,_b,w,h,c)=>system(c,w,h,t)]
 }
};
QX.corteUI=({sim,O,send,clear,beep,fx,hud,seat,close,mode,coarse})=>{
 const $=k=>document.getElementById(k),a=sim.player;
 $('game').insertAdjacentHTML('beforeend','<aside id="power22" hidden><span></span><b></b></aside><div id="keys22" hidden></div><div id="dip22" hidden></div>');
 const timer=$('power22'),title=timer.firstElementChild,digits=timer.lastElementChild,bar=$('keys22'),dip=$('dip22');
 const models=QX.cajaElectrica(O,sim);
 const ui={index:-1,frame:0,pick:0,row:0,cursor:0,held:null,now:0,active:false,until:0};
 let s,previous='',lastBeat=0,from=null,start=0,stamp=0,exit=null,pc=null,film=null,dt=0,loading=false,pressed=false,generation=0;
 const regular=()=>[sim.camera(),a.yaw,a.pitch];
 const keyName=code=>seat?.keyName?.(code)||code;
 const board=()=>s.power.boards[ui.index];
 const heldAt=()=>[QX.ranurasTablero[ui.cursor],-.091,.135];
 const motion=(kind,id,at,length,origin)=>ui.motion={kind,id,at,length:sim.reducirMovimiento?1:length,start:ui.frame,from:origin};
 const trigger=(x,data={})=>send({op:'power',x,serial:s.power.serial,k:ui.index,...data});
 function trayChoice(slots){
   const id=E.pieces(E.types[ui.pick]).find(v=>!slots.includes(v));
   const at=slots[ui.cursor]===null?ui.cursor:slots.indexOf(null);
   return {id,at}
 }
 function readMeter(){
   const {slots}=board();
   const choice=ui.row===0?trayChoice(slots):ui.motion?.kind==='place'?ui.motion:{at:ui.cursor,id:ui.held};
   return E.meter(s.power.nums,slots,choice.at,choice.id)
 }
 function operation(){
   const {current,preview,at,id,gap}=ui.meter;
   const symbol=E.symbols[id>>1];
   if(preview==null){
     if(board().slots[at]!=null)return symbol+' · Ocupada';
     return symbol+' · Falta F0'+(gap+1)
   }
   const step=symbol+' '+s.power.nums[at];
   // Al cerrar un hueco, la previa incluye el resto del tramo, no sólo este paso.
   if(board().slots[at+1]!=null)return step+' en F0'+(at+1)+' · Quedaría en '+E.display(preview);
   return E.display(current)+' '+step+' → '+E.display(preview)
 }
 function notice(text,ms=1800){ui.notice=text;ui.until=ui.frame+ms}
 function reset(){
   ui.pending=null;ui.motion=null;ui.held=null;ui.warn=null;ui.pick=0;ui.cursor=0;ui.row=0;ui.until=0;
   generation++;ui.slide=ui.meter=null;dip.hidden=true;
   pc=film=exit=null;loading=pressed=false;clear()
 }
 function focusPC(w){
   if(!E.boot(s))return;
   pc=w?QX.puestos[w-1]:QX.escritorio;start=ui.frame;from=regular();clear();paint()
 }
 function receive(v){
   const old=s,k=v.phase==='live'?E.panel(v,v.i):-1;
   s=v;stamp=ui.frame;ui.now=s.clock;
   // Cada vista de preparación o tutorial puede llegar con el mismo dedo
   // todavía apoyado. Solo soltar los controles al cambiar de contexto.
   const newTurn=!old||old.attempt!==s.attempt||old.day!==s.day||old.i!==s.i;
   const playing=s.phase==='live'||s.phase==='close';
   if(newTurn||(!playing&&old.phase!==s.phase)||(old?.power&&!s.power)){
     reset();ui.index=-1;lastBeat=0
   }
   if(!s.power||!playing){paint();return}
   if(E.off(s)&&(!E.off(old)||old.power.serial!==s.power.serial)){
     if(mode())close(false);
     reset();lastBeat=0;beep(1,58,.18,.53,null,'triangle');fx('door')
   }
   if(k!==ui.index){
     const prior=ui.index;
     if(k!==-1){
       reset();from=regular();start=ui.frame;
       ui.cursor=Math.max(0,s.power.boards[k].slots.indexOf(null));
       if(!s.power.boards[k].slots.includes(null)){ui.row=1;ui.cursor=s.power.boards[k].slots.length}
       fx('door')
     }else if(prior!==-1){
       reset();exit={at:ui.frame,view:center(prior)}
     }
     ui.index=k
   }
   if(E.boot(s)&&E.off(old)){
     clear();fx('confirm');
     if(s.power.first&&!sim.reducirMovimiento){
       film={m:a.y>2?QX.escritorio:QX.puestos[0],start:ui.frame,from:exit?.view||regular()};
       exit=null
     }
   }
   if(!E.boot(s)&&pc){const w=pc===QX.escritorio?0:pc.i+1;pc=null;if(!mode()&&E.boot(old))openDesktop(w)}
   if(!E.boot(s))film=null;
   paint()
 }
 let openDesktop=()=>{};
 function hint(){
   const b=board(),e=s.power,partner=e.boards[1-ui.index],ok=E.valid(e,b);
   if(ui.frame-start<E.openMs)return 'Abriendo el tablero…';
   if(ui.frame<ui.until)return ui.notice;
   if(b.pulled!=null)return 'Palanca abajo · Falta el otro piso';
   if(!e.sequential&&partner.pulled!=null)return '¡Ahora! Baja tu palanca';
   if(ui.held!=null)return E.names[ui.held>>1]+' · '+operation()+' · Ranura '+(ui.cursor+1)+(b.slots[ui.cursor]==null?' · '+keyName('E')+' colocar':'');
   if(ui.row===0){
     const keys=(seat&&seat.i===0?'A D   ':'← →   ')+E.names[E.types[ui.pick]]+' · ';
     if(ui.meter.gap<0)return 'Tablero lleno · ↑ ranuras para retirar';
     if(ui.meter.id==null)return keys+'Sin repuestos · ↑ ranuras';
     return keys+operation()+' · '+keyName('E')+' tomar · ↑ ranuras'
   }
   if(ui.cursor===b.slots.length)return (ok&&!e.sequential?(E.valid(e,partner)?'Ambos listos · ¡Juntos!':'Falta el otro piso'):'Palanca')+'   ·   '+keyName('E')+' bajar   ·   ↓ bandeja';
   return 'Ranura '+(ui.cursor+1)+'   ·   '+(b.slots[ui.cursor]!=null?keyName('E')+' retirar   ·   ':'')+'↓ bandeja   ·   → palanca'
 }
 function paint(){
   const alive=s&&['live','close'].includes(s.phase);
   const outage=alive&&E.off(s),boot=alive&&E.boot(s);
   const focused=ui.index>=0,active=!!(focused||pc||film||exit||alive&&E.stunned(s));
   ui.active=active;
   document.body.classList.toggle('blackout22',!!outage);
   document.body.classList.toggle('focusing22',active);
   document.body.classList.toggle('startup22',!!boot&&!mode());
   timer.hidden=!outage&&(!boot||!!mode());
   if(outage||boot){
     const e=s.power,n=E.seconds(s,outage?e.deadline:e.ready);
     const text=outage?'Los clientes abandonarán la tienda en':(pc||film?'Reiniciando los computadores':'PC disponibles en');
     if(title.textContent!==text)title.textContent=text;
     if(digits.textContent!==counter(n))digits.textContent=counter(n);
     timer.classList.toggle('restore',!!boot);
     timer.classList.toggle('urgent22',!!outage&&n<=15);
     if(outage&&n<=15&&ui.frame>=lastBeat&&!seat?.i){
       lastBeat=ui.frame+420+n*32;beep(2,65,.152,.137,null,'sine')
     }
   }
   let message='';
   ui.meter=focused&&outage?readMeter():null;
   if(focused)message=hint()+'   ·   '+keyName('Esc')+(ui.held!=null?' devolver':' salir');
   else if(pc||film)message=keyName('Esc')+' volver al trabajo';
   else if(outage&&!mode()){
     const e=s.power,latched=e.boards.findIndex(b=>b.latched);
     message=E.stunned(s)?'Se cortó la luz en el barrio':latched>=0?
       ((!s.one&&e.boards[latched].by===s.i)?'Pulsa Tab para cambiar de operador':latched?'Ve a Bodega, junto al locker':'Sube a Despacho, junto a B3'):
       e.sequential?'Activa los dos tableros, uno por piso':'Un operador por piso  ·  Bajen juntos las palancas'
   }
   if(message&&outage&&!coarse&&!seat)message+='   ·   F1 Pausa';
   bar.hidden=!message;
   if(previous!==message){
     bar.textContent=previous=message;
     if(coarse&&(focused||pc||outage&&!seat)){
       const touch=document.createElement('div');
       const buttons=focused?[['←','ArrowLeft'],['↑','ArrowUp'],['↓','ArrowDown'],['→','ArrowRight'],['E','KeyE']]:[];
       if(focused||pc)buttons.push(['Salir','Escape']);
       if(outage&&!seat)buttons.push(['Ⅱ Pausa','pause']);
       for(const [text,code] of buttons){
         const b=document.createElement('button');b.textContent=text;b.onclick=()=>code==='pause'?sim.pause():act(code);touch.append(b)
       }
       bar.append(touch)
     }
   }
 }
 function act(code){
   if(pc||film){
     if(['Escape','KeyE','Enter'].includes(code)){pc=film=null;clear();paint()}
     return
   }
   if(ui.index<0||ui.frame-start<E.openMs||ui.motion||loading||pressed)return;
   const b=board(),confirm=['KeyE','Space','Enter','NumpadEnter'].includes(code);
   ui.until=0;ui.warn=null;
   if(code==='Escape'){
     if(ui.held!=null){
       motion('return',ui.held,ui.cursor,405,heldAt());ui.held=null;ui.row=0
     }else trigger('leave');
     return
   }
   const dir=['ArrowLeft','KeyA'].includes(code)?-1:['ArrowRight','KeyD'].includes(code)?1:0;
   const up=['ArrowUp','KeyW'].includes(code),down=['ArrowDown','KeyS'].includes(code);
   if(dir){
     if(ui.row===0)ui.pick=(ui.pick+dir+E.types.length)%E.types.length;
     else{
       const prev=heldAt(),n=b.slots.length+(ui.held==null?1:0);
       ui.cursor=(ui.cursor+dir+n)%n;
       if(ui.held!=null)ui.slide={from:prev,at:ui.frame}
     }
     fx('key')
   }else if(ui.held==null&&(up||down)){
     ui.row=up?1:0;fx('key')
   }else if(confirm){
     if(!ui.row){
       const {id,at}=trayChoice(b.slots);
       if(id===undefined){notice('No quedan fusibles de ese color');fx('error');return}
       if(at<0){ui.row=1;ui.cursor=0;notice('Retira una pieza para cambiarla');return}
       ui.cursor=at;
       ui.held=id;ui.row=1;motion('pick',id,ui.cursor,485);fx('key')
     }else if(ui.cursor===b.slots.length){
       const missing=b.slots.indexOf(null);
       if(missing!==-1){
         ui.warn=missing;ui.cursor=missing;notice('Falta un fusible en la ranura '+(missing+1),2250);fx('error');return
       }
       motion('pull',null,0,530);fx('door');
       pressed=true;
       // El contacto cierra cuando la empuñadura llega abajo.
     }else{
       const id=b.slots[ui.cursor];
       if(ui.held!=null&&id!=null){notice('Ranura ocupada · Devuelve la pieza con '+keyName('Esc'));return}
       if(ui.held==null&&id==null){ui.row=0;return}
       const kind=id==null?'place':'remove';
       motion(kind,id??ui.held,ui.cursor,id==null?399:580,heldAt());ui.held=null
     }
   }
   paint()
 }
 async function finish(m){
   const pending=generation;
   if(m.kind==='pull'){
     ui.pending=m;
     const r=await trigger('pull');
     if(pending!==generation)return;
     ui.pending=null;pressed=false;
     if(ui.index>=0&&r&&!r.ok)notice(r.msg,2200);
     return
   }
   if(m.kind!=='place'&&m.kind!=='remove')return;
   ui.pending=m;loading=true;
   const r=await trigger(m.kind,{id:m.id,at:m.at});
   if(pending!==generation)return;
   ui.pending=null;loading=false;
   if(ui.index<0||!r?.ok)return;
   const b=board(),n=b.slots.indexOf(null);
   if(n===-1){
     ui.cursor=b.slots.length;ui.row=1;
     fx(E.valid(s.power,b)?'confirm':'error');
     if(!E.valid(s.power,b))notice('Resultado incorrecto · ← selecciona una pieza y pulsa '+keyName('E'))
   }else{
     ui.row=0;ui.cursor=m.kind==='remove'?m.at:n;
     fx('key')
   }
 }
 function update(delta){
   dt=delta;ui.frame+=dt*1000;
   if(!s?.power)return;
   ui.now=s.clock+Math.min(120,ui.frame-stamp)*s.speed;
   if(ui.motion&&ui.frame-ui.motion.start>=ui.motion.length){const m=ui.motion;ui.motion=null;finish(m)}
   if(exit&&ui.frame-exit.at>430)exit=null;
   if(film&&ui.frame-film.start>=5450)film=null;
   if(E.off(s)||E.boot(s)||ui.active)paint()
 }
 function view(){
   dip.hidden=true;
   if(!s||s.phase==='lost')return null;
   if(film){
     const t=ui.frame-film.start;
     dip.hidden=false;dip.style.opacity=String(Math.max(0,1-Math.abs(t-1660)/260,1-Math.abs(t-5160)/260));
     if(t<1660)return film.from;
     if(t>=5160)return regular();
     const v=pcView(film.m);v[3]=.82+.18*smooth((t-1660)/2700);return v
   }
   if(pc)return camera(from,pcView(pc),sim.reducirMovimiento?1:smooth((ui.frame-start)/360));
   if(exit)return camera(exit.view,regular(),sim.reducirMovimiento?1:smooth((ui.frame-exit.at)/430));
   if(ui.index>=0)return camera(from,center(ui.index),sim.reducirMovimiento?1:smooth((ui.frame-start-255)/550));
   if(E.stunned(s)&&!sim.reducirMovimiento){
     const v=regular();v[2]-=.104*Math.sin(Math.PI*clamp((s.clock-s.power.cut)/(s.power.stun-s.power.cut)));return v
   }
   return null
 }
 return {receive,update,view,focusPC,bind:fn=>openDesktop=fn,
   key(e){e.preventDefault();if(!e.repeat||e.code.startsWith('Arrow'))act(e.code);return true},
   draw:()=>models(ui,s,dt),get active(){return ui.active}}
};
})();
