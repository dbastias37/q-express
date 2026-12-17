// Un teclado físico, dos juegos de teclas. El foco del navegador y el bloqueo
// del ratón pueden estar en cualquiera de las vistas cuando llega un keyup.
(()=>{
 'use strict';
 const fixed={Numpad0:'Numpad0',F9:'F8',NumpadEnter:'KeyE',Backspace:'Escape',Numpad1:'Digit1',Numpad2:'Digit2',Numpad3:'Digit3',Numpad4:'Digit4'};
 const moves={KeyW:'ArrowUp',KeyS:'ArrowDown',KeyA:'ArrowLeft',KeyD:'ArrowRight'};
 // El indicador de selección es independiente del foco nativo. Se conserva
 // por identificador cuando la jornada vuelve a construir el panel.
 function cursor(seat){
   let mode='',selected='',node=null,root;
   function list(){
     root=seat.frame.contentDocument.getElementById('desk03');
     if(mode!==seat.input.panel.mode){mode=seat.input.panel.mode;selected=''}
     if(!root)return [];
     const menu=root.querySelector('.xpMenu');
     const items=[...(menu||root).querySelectorAll('button:not([disabled]),select[data-cell]')].filter(b=>b.getClientRects().length);
     // Acceso inmediato con la cruceta hacia arriba, incluso en un lote de 48 filas.
     const start=items.findIndex(b=>b.classList.contains('xpStart'));
     if(start>=0)items.push(...items.splice(start,1));
     return items
   }
   const id=b=>b?.dataset.c||b?.dataset.cell;
   function mark(b){
     if(node!==b)node?.classList.remove('focused19');
     node=b;selected=id(b)||'';
     if(!b)return;
     b.classList.add('focused19');
     if(b.tagName==='SELECT')b.dispatchEvent(new seat.frame.contentWindow.Event('focusin',{bubbles:true}));
     b.scrollIntoView({block:'nearest',inline:'nearest'})
   }
   function refresh(){
     if(!seat.input.panel.active||mode!==seat.input.panel.mode){mark(null);return}
     if(selected&&!node?.isConnected)mark(list().find(b=>id(b)===selected))
   }
   function press(code){
     if(!seat.input.panel.active||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyE','Tab'].includes(code))return false;
     const buttons=list();
     // Una sola pulsación de A abre el selector. El stick no salta la portada.
     if(mode==='menu')return code!=='KeyE';
     if(mode==='story'&&code==='KeyE'&&!selected)return false;
     let n=buttons.findIndex(b=>id(b)===selected);
     if(mode==='modes'&&n<0)n=buttons.findIndex(b=>b.classList.contains('selected04'));
     let b=buttons[n];
     if(!buttons.length)return false;
     if(code==='KeyE'){
       if(!b){
         b=buttons.find(x=>/^read:|^receive:|^call$|^next$|^checkpoint$|^retry$/.test(id(x)))||
           buttons.find(x=>x.tagName==='SELECT')||buttons.find(x=>!id(x)?.startsWith('xp:')&&!['close','exit','loss','share'].includes(id(x)))||
           buttons.find(x=>id(x)==='xp:menu')||buttons[0];
         if(['story','receipt','shipment'].includes(mode)&&id(b)==='close')return false;
         if(!b.closest('.xpMenu')&&!['read','receive','call','next'].includes(id(b)?.split(':')[0])){mark(b);return true}
       }
       if(b.tagName!=='SELECT'){b.click();return true}
       code='ArrowRight'
     }
     const dir=code==='ArrowUp'||code==='ArrowLeft'?-1:1;
     if(b?.tagName==='SELECT'&&['ArrowLeft','ArrowRight'].includes(code)){
       const opts=[...b.options].filter(o=>!o.disabled);
       const current=opts.findIndex(o=>o.selected);
       b.value=opts[current<0?(dir>0?0:opts.length-1):(current+dir+opts.length)%opts.length].value;
       b.dispatchEvent(new seat.frame.contentWindow.Event('change',{bubbles:true}));
       refresh();return true
     }
     if(n<0){
       n=dir>0?buttons.findIndex(x=>x.tagName==='SELECT'||!['close','exit','skip'].includes(id(x))):buttons.length-1;
       if(n<0)n=0
     }else n=(n+dir+buttons.length)%buttons.length;
     mark(buttons[n]);
     if(mode==='modes')buttons[n].focus({preventScroll:true});
     return true
   }
   return {press,refresh,reset:()=>mark(null)}
 }
 function stick(pad,start){
   const x=pad.axes[start]||0,y=pad.axes[start+1]||0,len=Math.hypot(x,y);
   if(len<=.17)return [0,0];
   const v=Math.min(1,(len-.17)/.83)/len;
   return [x*v,y*v]
 }
 // El HUD se regenera con frecuencia. Guardar la letra lógica evita traducir
 // una segunda vez una tecla que el jugador ya ha cambiado.
 function labels(seat,profile){
   const doc=seat.frame.contentDocument,settings=QX.ajustes;
   const key=k=>{
     if(QX.tactil&&!seat.usingPad&&k==='E')return 'E';
     if(k==='WASD')return seat.usingPad?'Stick izq.':['W','A','S','D'].map(key).join('');
     if(k==='Mayús')return settings.display(settings.profiles[seat.usingPad?'pad':profile].ShiftLeft);
     const code=k==='Esc'?'Escape':'Key'+k;
     if(k==='Esc'&&!seat.usingPad)return seat.i?'Retroceso':k;
     const value=settings.profiles[seat.usingPad?'pad':profile][code];
     return value==null?k:settings.display(value)
   };
   function update(){
     for(const el of doc.querySelectorAll('#game kbd')){
       const k=el.dataset.original19??=el.textContent,v=key(k);
       if(el.textContent!==v)el.textContent=v
     }
     const wheel=doc.getElementById('help06');
     if(wheel)wheel.textContent=key('Q')+' · Elegir   /   Centro · Guardar   /   '+key('Esc')+' · Volver'
   }
   // Sólo adaptar instrucciones. La letra B de un canal o una columna
   // del inventario siempre conserva su nombre.
   seat.keys=text=>text?.replace(/(\b(?:con|Con|pulsa|Pulsa|Usa|usa|Mantén|mantén|presiona|Presiona) |^)(E|T|Q|I|R|B|H|F|Esc)\b/g,
     (_,prefix,k)=>prefix+key(k)).replace(/\bWASD\b/g,seat.usingPad?'el stick izquierdo':['W','A','S','D'].map(key).join(''))
     .replace('Mira con el ratón.',seat.usingPad?'Mira con el stick derecho.':seat.i?'Mira con '+['Up','Left','Down','Right'].map(dir=>settings.display(settings.profiles.right['Arrow'+dir])).join(' ')+'.':'Mira con el ratón.');
   seat.keyName=key;seat.sim.hints=seat;
   const observer=new MutationObserver(changes=>{
     if(changes.some(c=>[...c.addedNodes].some(n=>n.nodeType===1&&(n.tagName==='KBD'||n.querySelector('kbd')))))update()
   });
   observer.observe(doc.getElementById('game'),{childList:true,subtree:true});
   seat.refreshKeys=update;update()
 }
 function router({seats,menu,swap,tell,byId}){
   const generated=new WeakSet(),held=new Map(),cursors=seats.map(cursor);
   const split=seats.length===2,j=split?1:0,player=seats[j],settings=QX.ajustes;
   const padState=player.pad??={x:0,y:0,h:0,v:0,run:false};
   let active=false,padId=null,lastButtons=[],repeatAt=0,lastDir='',ignorePad=false;
   function send(i,code,down,repeat=false,shift=false,fromPad=false){
     const seat=seats[i];
     if(!seat.input||down&&seat.paused)return;
     const {panel,shop}=seat.input;
     if(down&&(shop.active||panel.active)&&(split||fromPad)){
       const alt=moves[code]||code;
       if(!shop.active&&!panel.powerActive&&!panel.enBandas&&!['list','D1'].includes(panel.mode)&&cursors[i].press(alt))return;
       code=alt
     }
     const w=seat.frame.contentWindow;
     const event=new w.KeyboardEvent(down?'keydown':'keyup',{key:code.replace(/^Key|^Digit/,''),code,
       bubbles:true,cancelable:true,repeat,shiftKey:shift});
     generated.add(event);w.document.body.dispatchEvent(event)
   }
   function route(e){
     if(generated.has(e))return;
     const down=e.type==='keydown',k=e.code;
     if(down&&(e.metaKey||e.ctrlKey||e.altKey))return;
     const stop=()=>{e.preventDefault();e.stopImmediatePropagation()};
     if(down&&QX.carga?.activa){stop();return}
     if(!active)return;
     if(QX.manual?.active){
       stop();if(down)QX.manual.key(e);else if(held.has(k))release(k);
       return
     }
     if(menu.active){
       stop();if(down)menu.key(e);return
     }
     if(!down&&held.has(k)){stop();release(k);return}
     const {panel,shop}=seats[0].input;
     if((k==='F1'||k==='Escape'&&!seats[0].input.gestures?.active&&!panel.active&&!panel.jornada?.abierto&&!shop.active)&&menu.available){
       stop();if(down&&!e.repeat)menu.open();return
     }
     if(split&&k==='F6'){stop();if(down&&!e.repeat)swap();return}
     // El texto de Intranet, el crucigrama y las teclas de los menús son literales.
     if(e.target?.closest?.('input,textarea,[contenteditable]')||!split&&(!menu.available||shop.reading))return;
     if(!down||!split&&e.target?.closest?.('select'))return;
     const second=split&&(settings.code('right',k)||fixed[k]);
     const i=second?1:0,primary=split?'left':'solo';
     let code=second||settings.code(primary,k);
     if(!split&&k==='ShiftRight'&&!code&&settings.profiles.solo.ShiftLeft==='ShiftLeft')code='ShiftLeft';
     if(i===j)device(false);
     if(!code){
       if(k==='ShiftRight')return stop();
       // Al reasignar una acción, su antigua tecla deja de dispararla.
       if(Object.hasOwn(settings.labels,k)&&k!=='Escape'&&!k.startsWith('Digit')){stop();return}
       if(!split)return;
       code=k
     }
     stop();
     if(e.repeat){
       if(held.has(k)&&(seats[i].input.panel.active||seats[i].input.shop.active)&&
           (moves[code]||code.startsWith('Arrow')))send(i,code,true,true);
       return
     }
     const shift=[...held.values()].some(v=>v.i===i&&v.code==='ShiftLeft')||i===j&&padState.run;
     press(k,i,code,shift)
   }
   function press(source,i,code,shift=false){
     if(held.has(source))return;
     held.set(source,{i,code});
     send(i,code,true,false,shift,source.startsWith('pad'))
   }
   function release(source){
     const item=held.get(source);if(!item)return;
     held.delete(source);
     if(![...held.values()].some(x=>x.i===item.i&&x.code===item.code))send(item.i,item.code,false)
   }
   function listen(w){
     for(const type of ['keydown','keyup'])w.addEventListener(type,route,true)
   }
   function resetStick(){
     Object.assign(padState,{x:0,y:0,h:0,v:0,run:false});lastDir='';repeatAt=0
   }
   function clear(){
     for(const key of [...held.keys()])release(key);
     resetStick();ignorePad=padId!==null;
     for(const seat of seats)seat.input?.clear()
   }
   function refresh(){
     for(const seat of seats)seat.refreshKeys?.();
     if(!split)return;
     byId('device19').textContent=player.usingPad?'Control':QX.tactil?'Táctil':'Teclado';
     byId('hint19').textContent=player.usingPad?'Sticks · '+player.keyName('E'):QX.tactil?'Joystick · E':player.keys('WASD')+' · '+player.keyName('E');
     byId('hintLeft19').textContent=QX.tactil?'Joystick · E':seats[0].keys('WASD')+' · '+seats[0].keyName('E')
   }
   function device(pad){
     if(player.usingPad===pad)return;
     player.usingPad=pad;refresh()
   }
   function changeDevice(pad){
     player.input.gestures?.pad(null);
     for(const key of [...held.keys()])if(key.startsWith('pad'))release(key);
     resetStick();ignorePad=false;lastButtons=[];padId=pad?.index??null;
     device(!!pad);
     if(pad)tell(split?'Control conectado · Jugador 2':'Control conectado');
     else tell('Control desconectado · Puedes seguir con el teclado')
   }
   let bloqueado=false;
   function update(t){
     if(QX.carga?.activa){
       if(!bloqueado)clear();
       bloqueado=true;return
     }
     bloqueado=false;
     if(!active){
       for(const seat of seats){
         labels(seat,!split?'solo':seat.i?'right':'left');
         if(split)listen(seat.frame.contentWindow);
         seat.frame.contentDocument.addEventListener('pointerdown',()=>{
           cursors[seat.i].reset();if(!split)device(false)
         },true)
       }
       active=true;refresh()
     }
     for(const c of cursors)c.refresh();
     let pad;
     try{pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.connected&&p.axes.length>=4&&p.buttons.length>=4)}catch{}
     if((pad?.index??null)!==padId)changeDevice(pad);
     if(!pad)return;
     const b=pad.buttons.map(v=>v.pressed||v.value>.55),was=lastButtons;
     lastButtons=b;
     const [x,y]=stick(pad,0),[h,v]=stick(pad,2);
     if(ignorePad){if(!b.some(Boolean)&&!x&&!y&&!h&&!v)ignorePad=false;return}
     if(h||v||x||y||b.some(Boolean))device(true);
     const dir=b[12]?'ArrowUp':b[13]?'ArrowDown':b[14]?'ArrowLeft':b[15]?'ArrowRight':
       Math.max(Math.abs(x),Math.abs(y))<.55?'':Math.abs(x)>Math.abs(y)?x>0?'ArrowRight':'ArrowLeft':y>0?'ArrowDown':'ArrowUp';
     const step=dir&&(dir!==lastDir||t>=repeatAt);
     if(step)repeatAt=t+(dir===lastDir?135:375);
     lastDir=dir;
     if(QX.manual?.active){
       QX.manual.pad(b.findIndex((on,n)=>on&&!was[n]),step?dir:'');return
     }
     if(menu.active){menu.pad(b.findIndex((on,n)=>on&&!was[n]),step?dir:'');return}
     if(b[9]&&!was[9]&&menu.available){menu.open(true);return}
     const {panel,shop,gestures}=player.input,inPanel=panel.active||shop.active;
     if(panel.enBandas){
       // Una acción por pulsación. Al capturar un botón no se activa su acción anterior.
       const pressed=b.findIndex((on,n)=>on&&!was[n]);
       if(panel.capturarControl(pressed))return;
       const confirm=pressed===0||pressed===7||pressed===9;
       const cmd=confirm?'KeyE':pressed===1?'Escape':pressed===3?'KeyF':step?dir:'';
       if(cmd&&(panel.mode!=='menu'||confirm)){send(j,cmd,true,false,false,true);send(j,cmd,false)}
       return
     }
     const choosing=gestures?.pad(b,h,v),blockLook=gestures?.blockLook;
     if(inPanel){
       if(step){send(j,dir,true,false,false,true);send(j,dir,false)}
       Object.assign(padState,{x:0,y:0,h:0,v:0,run:false})
     }else{
       const map=settings.profiles.pad;
       Object.assign(padState,{x,y,h:blockLook?0:h*Math.abs(h),v:blockLook?0:v*Math.abs(v),run:!!(b[map.ShiftLeft]||b[map.run2])})
     }
     b.forEach((on,n)=>{
       if(!on&&was[n])release('pad'+n);
       if(choosing||!on||was[n])return;
       // La navegación siempre conserva A/B y la cruceta, incluso tras remapear.
       // Con un libro, la cruceta conserva «Guardar lectura». En los
       // demás casos navega por la jornada sin consumir el stick de caminar.
       if(!inPanel&&panel.jornada){
         const l=panel.turn?.players[panel.turn.i]?.life;
         const lectura=l?.offhand||l?.book||QX.libreria.is(l?.held);
         const abrir=n===13&&settings.code('pad',n)==='KeyB'&&!lectura;
         const tecla=panel.jornada.abierto?({12:'ArrowUp',13:'ArrowDown',0:'KeyE',1:'Escape'})[n]:abrir?'ArrowDown':null;
         if(tecla){press('pad'+n,j,tecla);return}
       }
       const action=inPanel?(n===0||n===7?'KeyE':n===1?'Escape':n>=12?'':settings.code('pad',n)):settings.code('pad',n);
       if(!action||action==='ShiftLeft'||action==='run2')return;
       press('pad'+n,j,action==='use2'?'KeyE':action,padState.run)
     })
   }
   listen(window);
   addEventListener('blur',()=>{if(!document.hasFocus())clear()});
   return {update,clear,refresh}
 }
 QX.controles19={router,stick}
})();
