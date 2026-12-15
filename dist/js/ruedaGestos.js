// Misma rueda para el ratón capturado, el ratón libre y el stick de cada vista.
// Pulsar y soltar sobre una opción la activa. Un toque breve deja el dial abierto.
(()=>{
 'use strict';
 const items=[
   ['saludo','Saludar','M-12 9L-19-6Q-20-12-15-10L-9-3L-16-18Q-17-23-12-22L-4-8L-10-24Q-9-29-5-27L2-10L-1-24Q1-28 4-25L9-8L10-18Q13-21 15-18L17 2Q16 11 8 16L10 21L-5 25Z M-22-15Q-24-22-18-27M23-8Q29 2 23 10'],
   ['no','No, no','M-15-4L-5-1M15-4L5-1M-7 12Q0 8 7 12 M-17-13Q0-26 17-13M-17-13L-16-20M17-13L16-20 M-14 17Q0 28 14 17M-22 6L-26 1L-22-4M22 6L26 1L22-4'],
   ['apuntar','Apuntar','M-22 0L-11-14Q-7-17-3-15L4-12L22-12C28-12 28-4 22-4L6-4L11 0Q13 4 10 6Q13 11 8 13Q8 19 2 19L-10 17L-22 13Z M-18-4L-11 16M6-4H-1M24-21L20-17M20 2L24 6'],
   ['estres','Estrés','M-14 4Q-12 17 0 19Q12 17 14 4M-13-10Q0-17 13-10 M-9 2L-4 4M9 2L4 4M-4 12Q0 9 4 12 M-22 18L-23-1L-15-13L-9-8L-16 1L-13 6M22 18L23-1L15-13L9-8L16 1L13 6 M-6-24L-2-19L2-25L6-20'],
   ['risa','Reírse','M-17-8L-10-13L-4-8 M4-8L10-13L17-8 M-16 0H16Q13 20 0 20Q-13 20-16 0Z M-10 15Q0 6 10 15 M-23-17L-26-22M23-17L26-22 M-24-6L-29-7M24-6L29-7']
 ];
 const step=2*Math.PI/items.length;
 const point=(r,a)=>[r*Math.sin(a),-r*Math.cos(a)];
 function sector(i){
   const a=(i-.488)*step,b=(i+.488)*step;
   return 'M'+point(78,a)+'L'+point(214,a)+'A214 214 0 0 1 '+point(214,b)+'L'+point(78,b)+'A78 78 0 0 0 '+point(78,a)+'Z'
 }
 function markup(){
   const slots=items.map(([key,label,path],i)=>{
     const [x,y]=point(144,i*step);
     return '<g class="opcion" data-gesto="'+key+'"><path class="fondo" d="'+sector(i)+'"/>'+
       '<g transform="translate('+x+' '+(y-13)+')"><path class="icono" d="'+path+'"/>'+
       '<text y="48">'+label+'</text></g></g>'
   }).join('');
   return '<section id="gestos" hidden role="dialog" aria-label="Gestos del trabajador">'+
     '<svg viewBox="-225 -225 450 450" aria-hidden="true"><circle r="220" fill="#082b36" stroke="#ffffff54" stroke-width="2"/>'+
     slots+'<circle r="71" fill="#092832" stroke="#42727c" stroke-width="2"/>'+
     '<text y="-13" class="marca">Q-EXPRESS</text><text y="17" class="nombre">Gestos</text>'+
     '<path class="aguja" fill="#ffba39" d="M-8-62L0-73L8-62Z"/></svg>'+
     '<div><strong aria-live="polite"></strong><span></span></div></section>'
 }
 QX.ruedaGestos=({O,seat,panel,shop,avisar})=>{
   const game=document.getElementById('game');
   game.insertAdjacentHTML('beforeend',markup());
   const root=document.getElementById('gestos'),dial=root.querySelector('svg'),options=root.querySelectorAll('.opcion');
   const name=root.querySelector('.nombre'),arrow=root.querySelector('.aguja'),hint=root.querySelector('span'),status=root.querySelector('strong');
   let source='',held=false,selected=-1,x=0,y=0,start=0,prevR3=false,stickBusy=false,confirm=false,back=false;
   const allowed=()=>!game.inert&&!document.hidden&&!seat?.paused&&!panel.active&&!shop.active&&panel.canEmote;
   const free=()=>!O.releasing&&!O.hand&&!O.paper&&QX.gestos.free(O.estado,O.estado.i);
   function update(){
     if(source&&(!allowed()||!free()))close()
   }
   function select(i){
     selected=i;
     options.forEach((el,j)=>el.classList.toggle('active',i===j));
     arrow.style.display=i<0?'none':'';
     arrow.setAttribute('transform','rotate('+i*72+')');
     root.dataset.choice=items[i]?.[0]||'';
     name.textContent=items[i]?.[1]||'Gestos';
     status.textContent=source==='pad'?'Elige con el stick derecho':source==='keys'?'Elige con J y L':'Elige con el mouse o la rueda';
     hint.textContent=source==='pad'?(held?'Suelta R3':'R3 o A para confirmar')+'  ·  B para volver':
       source==='keys'?'Enter para confirmar  ·  Retroceso para volver':
       (held?'Suelta la rueda':'Clic para confirmar')+'  ·  Esc para volver'
   }
   function close(){
     root.hidden=true;source='';held=false;selected=-1
   }
   function choose(){
     const kind=items[selected]?.[0];
     close();
     if(kind&&allowed()&&free())panel.emote(kind)
   }
   function press(device){
     if(source){choose();return}
     if(!allowed())return;
     if(!free()){avisar('Necesitas las manos libres para hacer un gesto');return}
     if(O.gesto?.(O.estado.i)){avisar('Termina el gesto en curso');return}
     source=device;held=true;x=y=0;start=performance.now();root.hidden=false;select(-1)
   }
   function release(device){
     if(!held||source!==device)return;
     held=false;
     if(selected>=0||device!=='keys'&&performance.now()-start>360)choose();else select(-1)
   }
   function direction(u,v){
     const i=Math.hypot(u,v)<.28?-1:(Math.round(Math.atan2(u,-v)/step)+items.length)%items.length;
     if(i!==selected)select(i)
   }
   function cycle(dir){
     select(selected<0?(dir>0?0:items.length-1):(selected+dir+items.length)%items.length)
   }
   function key(e){
     if(seat?.i===1&&e.code==='Numpad0'&&(source||allowed())){
       e.preventDefault();if(!e.repeat)press('keys');return true
     }
     if(!source)return false;
     if(/^(Key[WASD]|ShiftLeft|ShiftRight)$/.test(e.code))return false;
     e.preventDefault();
     if(e.repeat)return true;
     if(e.code==='Escape')close();
     else if(['Enter','KeyE','Space'].includes(e.code))choose();
     else if(e.code==='ArrowLeft'||e.code==='ArrowUp')cycle(-1);
     else if(e.code==='ArrowRight'||e.code==='ArrowDown')cycle(1);
     return true
   }
   document.addEventListener('keyup',e=>{if(e.code==='Numpad0')release('keys')});
   if(!seat?.i){
     // mousedown también llega cuando el jugador ya mantiene otro botón.
     document.addEventListener('mousedown',e=>{
       if(!source&&(e.button!==1||!allowed()))return;
       e.preventDefault();
       if(e.button===1)press('mouse');
       else if(e.button===0)choose();
       else if(e.button===2)close()
     },true);
     document.addEventListener('mouseup',e=>{if(e.button===1)release('mouse')},true);
     document.addEventListener('auxclick',e=>{if(e.button===1&&allowed())e.preventDefault()});
     document.addEventListener('mousemove',e=>{
       if(source!=='mouse')return;
       if(document.pointerLockElement){
         x+=e.movementX/82;y+=e.movementY/82;
         const r=Math.max(1,Math.hypot(x,y));x/=r;y/=r;
         direction(x,y)
       }else{
         const box=dial.getBoundingClientRect();
         direction((e.clientX-box.left)*2/box.width-1,(e.clientY-box.top)*2/box.height-1)
       }
     });
     document.addEventListener('wheel',e=>{
       if(source==='mouse'&&e.deltaY){e.preventDefault();cycle(Math.sign(e.deltaY))}
     },{passive:false});
     document.addEventListener('contextmenu',e=>{if(source)e.preventDefault()})
   }
   function pad(b,h,v){
     if(!b){
       if(source==='pad')close();
       prevR3=stickBusy=confirm=back=false;return false
     }
     const r3=!!b[11],a=!!b[0],cancel=!!b[1];
     if(stickBusy&&Math.hypot(h,v)<.18)stickBusy=false;
     const was=source==='pad';
     if(r3&&!prevR3&&!source)press('pad');
     if(source==='pad'){
       // El resorte puede centrar el stick en el mismo cuadro en que sale R3.
       if(r3||!prevR3||Math.hypot(h,v)>=.28)direction(h,v);
       stickBusy=true;
       if(cancel&&!back)close();
       else if(a&&!confirm||was&&r3&&!prevR3)choose();
       else if(!r3&&prevR3)release('pad')
     }
     prevR3=r3;confirm=a;back=cancel;
     return was||source==='pad'
   }
   function poll(){
     update();
     if(seat)return;
     let p;
     try{p=Array.from(navigator.getGamepads?.()||[]).find(g=>g?.connected&&g.axes.length>=4&&g.buttons.length>=12)}catch{}
     if(p)pad(p.buttons.map(b=>b.pressed||b.value>.55),...QX.controles19.stick(p,2));
     else if(source==='pad'||prevR3)pad(null)
   }
   return {key,poll,close,pad,get active(){return !!source},get blockLook(){return !!source||stickBusy}}
 }
})();
