// Un teclado físico, dos juegos de teclas. El foco del navegador y el bloqueo
// del ratón pueden estar en cualquiera de las vistas cuando llega un keyup.
(()=>{
 'use strict';
 const right={
   ArrowUp:'KeyW',ArrowLeft:'KeyA',ArrowDown:'KeyS',ArrowRight:'KeyD',
   KeyI:'ArrowUp',KeyJ:'ArrowLeft',KeyK:'ArrowDown',KeyL:'ArrowRight',
   F9:'F8',Enter:'KeyE',NumpadEnter:'KeyE',ShiftRight:'ShiftRight',Backspace:'Escape',
   KeyO:'KeyT',KeyP:'KeyR',KeyU:'KeyI',KeyY:'KeyQ',KeyN:'KeyB',Period:'KeyH',
   Comma:'KeyF',Numpad0:'Numpad0',Numpad1:'Digit1',Numpad2:'Digit2',Numpad3:'Digit3',Numpad4:'Digit4'
 };
 const left={KeyC:'KeyI',KeyZ:'ArrowLeft',KeyX:'ArrowRight',KeyG:'ArrowUp',KeyV:'ArrowDown'};
 const moves={KeyW:'ArrowUp',KeyS:'ArrowDown',KeyA:'ArrowLeft',KeyD:'ArrowRight'};
 const bindings=[
   ['Caminar','W A S D','Flechas','Stick izquierdo'],
   ['Mirar','Ratón','I J K L','Stick derecho'],
   ['Gestos','Clic rueda','Num 0 · J / L','R3 · Stick der.'],
   ['Correr','Mayús izq.','Mayús der.','Gatillo izq. o L3'],
   ['Acción / Aceptar','E','Enter','A / ✕ o RT'],
   ['Volver / Ayuda','Esc','Retroceso','B / ○'],
   ['Tablilla','T','O','X / □'],
   ['Inspeccionar','C','U','Y / △'],
   ['Bolsillo','Q','Y','LB / L1'],
   ['Reseñas / Envase','R','P','RB / R1'],
   ['Guardar lectura','B','N','Cruceta ↓'],
   ['Ayudas','H','Punto','Cruceta ↑'],
   ['Probar juguete','F','Coma','Select']
 ];
 function help(){
   return '<section><small>Q-EXPRESS &nbsp; / &nbsp; DÚO LOCAL</small><h2>Partida en pausa</h2>'+
     '<table><thead><tr><th>Acción</th><th>J1</th><th>J2</th><th>J2 · Control</th></tr></thead><tbody>'+
     bindings.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+
     '</tbody></table><p>En los paneles, usa las teclas de movimiento o la cruceta. Al abrir un PC, pulsa arriba para elegir Inicio. En el inventario, sube o baja para elegir fila y usa izquierda o derecha para asignar la repisa.</p>'+
     '<p>J1 puede mirar también con Z, X, G y V. F6 invierte los lados. F1 o Start pausa a los dos.</p>'+
     '<footer><button id="exit19">Volver al menú</button><button id="continue19">Seguir jugando</button></footer></section>'
 }
 // El indicador de selección es independiente del foco nativo. Se conserva
 // por identificador cuando la jornada vuelve a construir el panel.
 function cursor(seat){
   let mode='',selected='',node=null,root;
   function list(){
     root=seat.frame.contentDocument.getElementById('desk03');
     if(mode!==seat.input.panel.mode){mode=seat.input.panel.mode;selected=''}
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
     if(mode==='story'&&code==='KeyE'&&!selected)return false;
     let n=buttons.findIndex(b=>id(b)===selected),b=buttons[n];
     if(!buttons.length)return false;
     if(code==='KeyE'){
       if(!b){
         b=buttons.find(x=>/^read:|^receive:|^call$|^next$|^retry$/.test(id(x)))||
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
     mark(buttons[n]);return true
   }
   return {press,refresh,reset:()=>mark(null)}
 }
 function stick(pad,start){
   const x=pad.axes[start]||0,y=pad.axes[start+1]||0,len=Math.hypot(x,y);
   if(len<=.17)return [0,0];
   const v=Math.min(1,(len-.17)/.83)/len;
   return [x*v,y*v]
 }
 // Los avisos muestran el dispositivo que J2 está usando. Guardar los
 // valores originales evita transformar dos veces un mismo atajo.
 const names=[
   {I:'C'},
   {E:'Enter',Q:'Y',T:'O',I:'U',F:'Coma',R:'P',B:'N',H:'Punto',Esc:'Retroceso'},
   {E:'A / ✕',Q:'LB',T:'X / □',I:'Y / △',F:'Select',R:'RB',B:'↓',H:'↑',Esc:'B / ○'}
 ];
 function labels(seat){
   const doc=seat.frame.contentDocument;
   const key=k=>names[seat.i+(seat.usingPad?1:0)][k]||k;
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
     (_,prefix,k)=>prefix+key(k)).replace(/\bWASD\b/g,seat.i?(seat.usingPad?'el stick izquierdo':'las flechas'):'WASD')
     .replace('Mira con el ratón.',seat.i?(seat.usingPad?'Mira con el stick derecho.':'Mira con I, J, K y L.'):'Mira con el ratón.');
   seat.keyName=key;
   const observer=new MutationObserver(changes=>{
     if(changes.some(c=>[...c.addedNodes].some(n=>n.nodeType===1&&(n.tagName==='KBD'||n.querySelector('kbd')))))update()
   });
   observer.observe(doc.getElementById('game'),{childList:true,subtree:true});
   seat.refreshKeys=update;update()
 }
 function router({seats,pause,swap,tell,byId}){
   const generated=new WeakSet(),held=new Map(),cursors=seats.map(cursor);
   const padState=seats[1].pad={x:0,y:0,h:0,v:0,run:false};
   let active=false,padId=null,lastButtons=[],repeatAt=0,lastDir='',ignorePad=false;
   function send(i,code,down,repeat=false,shift=false){
     const seat=seats[i];
     if(!seat.input)return;
     if(down&&seat.paused)return;
     const {panel,shop}=seat.input;
     if(down&&(shop.active||panel.active)){
       const alt=moves[code]||code;
       if(!shop.active&&!panel.powerActive&&cursors[i].press(alt))return;
       code=alt
     }
     const w=seat.frame.contentWindow;
     const event=new w.KeyboardEvent(down?'keydown':'keyup',{key:code.replace(/^Key|^Digit/,''),code,
       bubbles:true,cancelable:true,repeat,shiftKey:shift});
     generated.add(event);w.document.body.dispatchEvent(event)
   }
   function route(e){
     if(generated.has(e)||e.target?.closest?.('.qxPortal input'))return;
     const down=e.type==='keydown',k=e.code;
     if(down&&(e.metaKey||e.ctrlKey||e.altKey))return;
     if(!active)return;
     if(seats[0].paused){
       if(e.target.ownerDocument!==document){e.stopImmediatePropagation();e.preventDefault()}
       if(down&&!e.repeat&&['F1','Escape','Backspace'].includes(k)){e.preventDefault();pause(false)}
       return
     }
     if(k==='F1'||k==='F6'){
       e.preventDefault();e.stopImmediatePropagation();
       if(down&&!e.repeat){if(k==='F6')swap();else pause(true)}
       return
     }
     e.preventDefault();e.stopImmediatePropagation();
     const i=Object.hasOwn(right,k)?1:0,code=right[k]||left[k]||k;
     if(!down){release(k);return}
     if(i===1)device(false);
     if(e.repeat){
       if(held.has(k)&&(seats[i].input.panel.active||seats[i].input.shop.active)&&
           (moves[code]||code.startsWith('Arrow')))send(i,code,true,true);
       return
     }
     press(k,i,code,held.has(i?'ShiftRight':'ShiftLeft'))
   }
   function press(source,i,code,shift=false){
     if(held.has(source))return;
     held.set(source,{i,code});
     send(i,code,true,false,shift)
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
   function device(pad){
     if(seats[1].usingPad===pad)return;
     seats[1].usingPad=pad;seats[1].refreshKeys?.();
     byId('device19').textContent=pad?'Control':'Teclado';
     byId('hint19').textContent=pad?'Sticks · A / ✕':'Flechas · IJKL · Enter'
   }
   function changeDevice(pad){
     seats[1].input.gestures?.pad(null);
     for(const key of [...held.keys()])if(key.startsWith('pad'))release(key);
     resetStick();ignorePad=false;lastButtons=[];padId=pad?.index??null;
     device(!!pad);
     if(pad)tell('Control conectado · Jugador 2');
     else tell('Control desconectado · J2 puede seguir con el teclado')
   }
   function update(t){
     if(!active){
       for(const seat of seats){
         labels(seat);listen(seat.frame.contentWindow);
         seat.frame.contentDocument.addEventListener('pointerdown',()=>cursors[seat.i].reset(),true)
       }
       active=true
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
     if(b[9]&&!was[9]){pause(!seats[0].paused);return}
     if(seats[0].paused){if((b[0]&&!was[0])||(b[1]&&!was[1]))pause(false);return}
     const {panel,shop,gestures}=seats[1].input,menu=panel.active||shop.active;
     const choosing=gestures?.pad(b,h,v);
     const blockLook=gestures?.blockLook;
     if(menu){
       const dir=b[12]?'ArrowUp':b[13]?'ArrowDown':b[14]?'ArrowLeft':b[15]?'ArrowRight':
         Math.max(Math.abs(x),Math.abs(y))<.55?'':Math.abs(x)>Math.abs(y)?x>0?'ArrowRight':'ArrowLeft':y>0?'ArrowDown':'ArrowUp';
       if(dir&&(dir!==lastDir||t>=repeatAt)){
         send(1,dir,true);send(1,dir,false);repeatAt=t+(dir===lastDir?175:415)
       }
       lastDir=dir;Object.assign(padState,{x:0,y:0,h:0,v:0,run:false})
     }else{
       lastDir='';Object.assign(padState,{x,y,h:blockLook?0:h*Math.abs(h),v:blockLook?0:v*Math.abs(v),run:!!(b[6]||b[10])})
     }
     const keys=['KeyE','Escape','KeyT','KeyI','KeyQ','KeyR',null,'KeyE','KeyF',null,null,null,'KeyH','KeyB','Digit1','Digit2'];
     keys.forEach((code,n)=>{
       if(!code)return;
       if(!choosing&&b[n]&&!was[n]&&(!menu||n<12))press('pad'+n,1,code);
       if(!b[n]&&was[n])release('pad'+n)
     })
   }
   listen(window);
   addEventListener('blur',()=>{if(!document.hasFocus())clear()});
   return {update,clear}
 }
 QX.controles19={router,help,stick}
})();
