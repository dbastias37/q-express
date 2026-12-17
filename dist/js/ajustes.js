// Una configuración por dispositivo. En dúo local las dos vistas usan el objeto
// del anfitrión. Los códigos lógicos se mantienen estables para todos los paneles.
(()=>{
 'use strict';
 if(globalThis.QXLocal19){QX.ajustes=QXLocal19.settings;return}
 const storage='qx:ajustes:1';
 const labels={
   KeyW:'Avanzar',KeyS:'Retroceder',KeyA:'Ir a la izquierda',KeyD:'Ir a la derecha',
   ShiftLeft:'Correr',KeyE:'Interactuar',KeyT:'Tablilla',KeyQ:'Bolsillo',KeyI:'Inspeccionar',
   KeyR:'Reseñas / Envase',KeyB:'Lectura / Cambiar mano',KeyH:'Ayudas',KeyF:'Probar juguete',KeyM:'Música',
   ArrowUp:'Mirar arriba',ArrowDown:'Jornada / mirar abajo con Mayús',ArrowLeft:'Mirar a la izquierda',ArrowRight:'Mirar a la derecha',
   Escape:'Volver / Ayuda',Digit1:'Opción 1',Digit2:'Opción 2',run2:'Correr (alternativo)',use2:'Acción alternativa'
 };
 const solo=Object.fromEntries(Object.keys(labels).filter(k=>/^(Key|Shift|Arrow)/.test(k)).map(k=>[k,k]));
 const left={...solo,KeyI:'KeyC',ArrowUp:'KeyG',ArrowDown:'KeyV',ArrowLeft:'KeyZ',ArrowRight:'KeyX'};
 const right={KeyW:'ArrowUp',KeyS:'ArrowDown',KeyA:'ArrowLeft',KeyD:'ArrowRight',ShiftLeft:'ShiftRight',
   KeyE:'Enter',KeyT:'KeyO',KeyQ:'KeyY',KeyI:'KeyU',KeyR:'KeyP',KeyB:'KeyN',KeyH:'Period',KeyF:'Comma',
   ArrowUp:'KeyI',ArrowDown:'KeyK',ArrowLeft:'KeyJ',ArrowRight:'KeyL'};
 const pad={KeyE:0,Escape:1,KeyT:2,KeyI:3,KeyQ:4,KeyR:5,ShiftLeft:6,use2:7,KeyF:8,run2:10,KeyH:12,KeyB:13,Digit1:14,Digit2:15};
 const defaults={solo,left,right,pad};
 const keys={ShiftLeft:'Mayús izq.',ShiftRight:'Mayús der.',Space:'Espacio',Comma:'Coma',Period:'Punto',Minus:'Guion',
   ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Escape:'Esc',Enter:'Enter',Backspace:'Retroceso'};
 const buttons=['A / ✕','B / ○','X / □','Y / △','LB / L1','RB / R1','LT / L2','RT / R2','Select','Start','L3','R3','Cruceta ↑','Cruceta ↓','Cruceta ←','Cruceta →'];
 const allowed=(name,v)=>name==='pad'?Object.values(pad).includes(v):typeof v==='string'&&/^(Key[A-Z]|ShiftLeft|ShiftRight|ArrowUp|ArrowDown|ArrowLeft|ArrowRight|Space|Enter|Period|Comma|Minus)$/.test(v);
 const display=v=>typeof v==='number'?buttons[v]:keys[v]||v.replace(/^Key/,'');
 const profiles={},inverse={};
 const limits={mouse:[20,300],stick:[20,300],master:[0,100],music:[0,100],effects:[0,100],alerts:[0,100]};
 const levels={};
 let data;
 try{data=JSON.parse(localStorage.getItem(storage))}catch{}
 const hud={
   labels:{player:'Jugador y saldo',shift:'Sucursal y jornada',clock:'Reloj y día',target:'Objetivo',
     action:'Acciones y carga',coach:'Consejos de Vero',notice:'Avisos',reward:'Recompensas'},
   min:80,max:150,step:5
 };
 const ui={hideHints:data?.ui?.hideHints===true,hud:{}};
 for(const key of Object.keys(hud.labels)){
   const n=data?.ui?.hud?.[key];
   ui.hud[key]=Number.isInteger(n)&&n>=hud.min&&n<=hud.max&&n%hud.step===0?n:100
 }
 for(const [k,[min,max]] of Object.entries(limits)){
   const v=data?.levels?.[k];
   levels[k]=Number.isInteger(v)&&v>=min&&v<=max?v:100
 }
 function index(name){
   inverse[name]=Object.fromEntries(Object.entries(profiles[name]).map(([code,v])=>[v,code]))
 }
 function reset(name){
   profiles[name]={...defaults[name]};index(name)
 }
 for(const [name,layout] of Object.entries(defaults)){
   reset(name);
   const saved=data?.profiles?.[name],codes=Object.keys(layout),values=codes.map(k=>saved?.[k]);
   if(new Set(values).size===codes.length&&values.every(v=>allowed(name,v))){
     profiles[name]=Object.fromEntries(codes.map(k=>[k,saved[k]]));index(name)
   }
 }
 if(Object.keys(inverse.left).some(k=>Object.hasOwn(inverse.right,k))){reset('left');reset('right')}
 function save(){
   try{localStorage.setItem(storage,JSON.stringify({profiles,levels,ui}));return true}catch{return false}
 }
 function assign(name,action,value){
   const layout=profiles[name];
   if(!Object.hasOwn(layout,action)||!allowed(name,value))return {error:name==='pad'?'Botón reservado':'Tecla reservada'};
   const other=name==='left'?'right':name==='right'?'left':null;
   if(other&&inverse[other][value])return {error:'En uso por '+(name==='left'?'J2':'J1')};
   const prior=inverse[name][value];
   if(prior===action)return {};
   if(prior)layout[prior]=layout[action];
   layout[action]=value;index(name);
   return {swapped:prior}
 }
 function restore(name){
   if(name==='left'||name==='right'){reset('left');reset('right')}else reset(name)
 }
 const code=(name,value)=>inverse[name][value];
 QX.ajustes={levels,limits,profiles,ui,hud,code,labels,display,assign,restore,save}
})();
