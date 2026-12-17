// Q-Express · Indicadores de partida. La vista únicamente lee la jornada.
(() => {
 'use strict';
 const dos = n => String(n).padStart(2,'0');
 const figuras = {
   estrella:'<path fill="currentColor" d="m12 1.8 3.03 6.4 7.1.95-5.2 4.94 1.34 7.02L12 17.66l-6.27 3.45 1.34-7.02-5.2-4.94 7.1-.95Z"/>',
   energia:'<path fill="currentColor" d="M14 1 4 13h7l-1 10 10-13h-7z"/>',
   estres:'<path d="M1.5 13h5L10 4l3.5 16 3.4-11 2.1 4h3.5" stroke-width="3"/>',
   visto:'<path d="m4 12 5 5L20 6" stroke-width="3.4"/>'
 };
 const icono = k => '<svg class="qx-'+k+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">'+figuras[k]+'</svg>';
 function texto(el,t){
   if(el.textContent!==t)el.textContent=t
 }
 function barra(tipo,titulo){
   return '<div class="qx-barra">'+icono(tipo)+'<b role="meter" aria-label="'+titulo+'" aria-valuemin="0" aria-valuemax="100"><i></i></b></div>'
 }
 function nivel(b,v){
   const n=String(Math.max(0,Math.min(100,Math.round(v))));
   if(b.getAttribute('aria-valuenow')===n)return;
   b.setAttribute('aria-valuenow',n);
   b.firstChild.style.width=n+'%';
 }
 // Mantener el mismo canvas mientras se actualizan la tienda y las barras.
 QX.hudPersonal = panel => {
   panel.classList.add('qx-personal');
   panel.innerHTML='<div class="qx-foto"><canvas width="192" height="192" role="img"></canvas></div>'+
     '<div><div class="qx-nombre"><span></span> <b></b></div>'+
     '<div class="qx-barras">'+barra('energia','Energía')+barra('estres','Estrés')+'</div>'+
     '<div class="qx-sueldo"></div></div><div class="qx-efecto" hidden></div>';
   const el = sel=>panel.querySelector(sel);
   const foto=el('canvas'),puesto=el('.qx-nombre span'),num=el('.qx-nombre b');
   const [energia,estres]=panel.querySelectorAll('[role="meter"]');
   const sueldo=el('.qx-sueldo'),efecto=el('.qx-efecto');
   let firma='',saldo;
   return (s,estado)=>{
     const p=s.players[s.i],t=p.trabajador22,l=p.life;
     const personal=!!(s.one&&t?.apariencia);
     const nombre=personal?t.nombre:s.facility?.names?.[s.i]||t?.nombre||'';
     const id=JSON.stringify([s.i,t?.base,t?.variante,t?.apariencia,nombre]);
     if(firma!==id){
       firma=id;
       puesto.classList.toggle('qx-alias',personal);
       texto(puesto,personal?nombre:QX.catalogo22.bases[t?.base]?.hombre===false?'OPERADORA':'OPERADOR');
       texto(num,personal&&nombre.endsWith(' '+dos(s.i+1))?'':dos(s.i+1));
       foto.setAttribute('aria-label',nombre||puesto.textContent+' '+num.textContent);
       QX.retratoHUD(foto,s)
     }
     nivel(energia,l.energy);nivel(estres,l.stress);
     if(saldo!==l.balance){
       saldo=l.balance;
       texto(sueldo,QX.clp(saldo)+' CLP');
       sueldo.setAttribute('aria-label','Saldo personal '+sueldo.textContent)
     }
     efecto.hidden=!estado;texto(efecto,estado)
   }
 };

 // Antes de abrir se ve la hora de llegada. En el cierre ya no corre un plazo.
 QX.relojHUD = (s,reglas) => {
   if(s.frenzy&&s.shift.morning){
     const sec=Math.ceil((s.clock<s.frenzy.prep?s.frenzy.prep-s.clock:s.frenzy.limit)/1000);
     return {activo:false,valor:dos(Math.floor(sec/60))+':'+dos(sec%60),luz:'sol',pulso:sec<=15?'final':''}
   }
   const sinTiempo=s.practice||s.test?.tour;
   const inicio=s.phase==='prep'||s.shift?.morning;
   const activo=!sinTiempo&&!inicio&&s.phase==='live';
   const fin=s.shift?.end??QX.nivel10(reglas,s.difficulty).duracionAtencionS*1000;
   const segundos=activo?Math.max(0,Math.ceil((fin-s.t)/1000)):0;
   const [tarde,noche]=QX.luzTurno(s,reglas);
   const luz=noche>=.5?'luna':tarde>=.5?'tarde':'sol';
   const pulso=!segundos||segundos>90?'':segundos>30?'aviso':'final';
   const valor=sinTiempo?'Sin reloj':inicio?'07:00':activo?
     dos(Math.floor(segundos/60))+':'+dos(segundos%60):s.locked?'Cerrado':'Cierre libre';
   return {activo,valor,luz,pulso}
 };

 // La cabecera y las dos opciones se montan una sola vez. Al avanzar la
 // fila sólo cambia el contenido, no el destino de un clic en curso.
 QX.menuJornada = ({game,accion,fx,esc,clock,coarse})=>{
   game.insertAdjacentHTML('beforeend',`
     <nav id="jornadaHUD" aria-label="Sucursal y jornada" hidden>
       <button type="button" id="staff" aria-expanded="false" aria-controls="line03">
         <i class="inlineLogo" aria-hidden="true"></i>
         <span class="qx-sede"><small></small><strong></strong></span>
         <span class="qx-estado"><small></small><strong></strong></span>
         <i class="qx-bajar" aria-hidden="true"></i>
       </button>
       <section id="line03" hidden aria-label="Progreso de la jornada">
         <button type="button" data-c="info" class="qx-titulo" title="Abrir bitácora">
           <strong>Jornada</strong><span></span><i aria-hidden="true"></i>
         </button>
         <div class="qx-datos"></div>
         <button type="button" data-c="reviews" class="qx-resenas">
           ${icono('estrella')}<strong>Reseñas</strong><b></b><span class="qx-prestigio"></span><i aria-hidden="true"></i>
         </button>
         <button type="button" data-c="exit" class="qx-prueba" hidden>Salir de la prueba sin guardar</button>
       </section>
     </nav>`);
   const root=document.getElementById('jornadaHUD'),el=sel=>root.querySelector(sel);
   const header=el('#staff'),menu=el('#line03');
   const sede=el('.qx-sede small'),piso=el('.qx-sede strong'),nivel=el('.qx-estado small'),estado=el('.qx-estado strong');
   const info=el('.qx-titulo'),etapa=el('.qx-titulo span'),datos=el('.qx-datos');
   const resenas=el('.qx-resenas'),nota=el('.qx-resenas b'),prestigio=el('.qx-prestigio'),salir=el('.qx-prueba');
   let opciones=[],actual=null,vencimiento=0,vista,previo='';
   const renovar=()=>{vencimiento=performance.now()+6000};
   const fila=(nombre,valor)=>'<div class="qx-fila"><span>'+nombre+'</span><b>'+valor+'</b></div>';
   function avance(nombre,n,total){
     if(!total)return '';
     const hechos=Math.max(0,Math.min(n,total));
     return fila(nombre,hechos+' / '+total)+
       '<div class="qx-avance" aria-hidden="true"><i style="width:'+100*hechos/total+'%"></i></div>'
   }
   function contenido({s,nivel,tarea}){
     const prep=s.phase==='prep',cierre=s.phase==='close',turno=s.shift;
     const entradas=turno?.arrivals??s.rows.length;
     let out=s.practice?'':fila('Día '+(s.camp?s.camp.dia+' / 7':s.day+1)+' · Rendimiento',s.performance==null?'—':s.performance+' %');
     if(s.frenzy){
       const f=s.frenzy;
       out=fila('Tiempo en atención',clock(s.t))+fila('Retiros entregados',f.delivered)+fila('Envíos recibidos',f.accepted)+
         fila('Vitrina',(nivel.resistenciaVentana-s.damage.length)+' / '+nivel.resistenciaVentana)+
         fila('Para Central',f.accepted-f.loaded)
     }else if(prep){
       out+=avance('Fichajes',s.players.filter(p=>p.punched).length,s.players.length);
       for(const p of s.players)out+=fila('J'+(p.id+1)+' · '+esc(s.facility?.names?.[p.id]||p.trabajador22?.nombre||'Entrada'),p.punched?'✓ Marcada':'Pendiente')
     }else if(turno?.morning){
       out+=avance('Cajas recibidas',s.stats.received,entradas);
       if(turno.ready)out+=fila('Todo listo','Gira el cartel')
     }else if(turno){
       out+=avance('Atendidos',turno.total-turno.left-s.list.length,turno.total)
     }else{
       out+='<div class="glass03">Vidrio <span>'+Array.from({length:nivel.resistenciaVentana},(_,j)=>'<i class="'+(j<s.damage.length?'cracked':'')+'"></i>').join('')+'</span></div>'
     }
     if(s.descarga){
       const d=s.descarga;
       out+=fila('Descarga',d.recibida?'Recibida':d.disponible?esc(d.codigo)+' · '+esc(d.canal):clock(Math.max(0,d.enS*1000-s.t)))
     }
     if(!s.frenzy&&(!turno?.morning||prep))out+=fila('Entradas',s.stats.received+' / '+(entradas||'—'));
     if(!s.frenzy)out+=fila('Cargas',s.stats.loaded+(s.camp?' / '+s.camp.E:''));
     if(s.order&&s.audit&&(!s.frenzy||s.truck==='listo'&&!turno.morning)){
       const estado=s.differences.length?'Revisar '+esc(s.differences[0].split(' ')[0]):!s.delivered?'Lista D1':!s.sent?'Enviar inventario':'Conciliada';
       out+=fila('Auditoría · '+estado,s.audit.ok+' / '+s.audit.total)
     }
     if(cierre)out+=fila('Cierre',esc(tarea));
     if(s.list.length){
       const cola=turno?s.list.slice().sort((a,b)=>Number(!!b.win)-Number(!!a.win)).slice(0,window.innerHeight<500?3:6):s.list;
       out+=fila('En fila',s.list.length);
       for(const o of cola){
         const estado=o.win?QX.numero(o.win):(o.seated?'● ':'')+(o.type==='retiro'?'Retiro':o.pack?'Embalar':'Envío');
         out+='<div class="fila '+(o.red?'red':o.level===1?'orange':'green')+'"><strong>'+esc(o.no)+'</strong><b>'+esc(o.type==='retiro'&&!o.read?'Boleta':o.code)+'</b><span>'+estado+'</span><strong>'+o.wait+' s</strong></div>'
       }
     }
     return out
   }
   function pintar(){
     const {s,valoracion}=vista;
     texto(etapa,s.phase==='prep'?'Fichaje':s.phase==='close'?'Cierre':s.shift?.morning?'Preparación':'Atención');
     texto(nota,valoracion);
     texto(prestigio,s.prestige+' Prestigio');
     const html=contenido(vista);
     if(previo!==html)datos.innerHTML=previo=html
   }
   function elegir(boton,sonido=true){
     renovar();
     if(boton===actual)return;
     const abrir=!actual;
     actual?.removeAttribute('aria-current');
     actual=boton;
     header.setAttribute('aria-expanded',String(!!actual));
     menu.hidden=!actual;
     if(!actual)return;
     if(abrir){pintar();datos.scrollTop=0}
     actual.setAttribute('aria-current','true');
     if(sonido)fx(abrir?'open':'select')
   }
   const cerrar=()=>elegir(null);
   function actualizar(v){
     vista=v;if(root.hidden!==!v)root.hidden=!v;
     if(!v){cerrar();return}
     const {s,reducido}=v;
     root.classList.toggle('qx-quieto',reducido);
     // Los datos del bloque original de la Q siempre quedan a la vista.
     texto(sede,s.frenzy?'Frenesí · '+v.jugadores:(s.camp?QX.fecha(s.day):s.name)+(s.mejorando?' · Solo medalla':'')+' · '+v.jugadores);
     texto(piso,v.piso);
     texto(nivel,s.frenzy?'Vitrina  '+(v.nivel.resistenciaVentana-s.damage.length)+' / '+v.nivel.resistenciaVentana:s.practice?'Sin reloj':v.nivel.nombre);
     texto(estado,s.frenzy?(s.shift.morning?(s.clock<s.frenzy.prep?'Compras':'Apertura'):(s.frenzy.delivered+s.frenzy.accepted)+' pedidos'):s.test?.tour?'Sin reloj':s.shift?.morning?'Cerrado':s.phase==='prep'?
       (s.one&&!s.practice?'Día '+(s.camp?s.camp.dia+'/7':s.day+1):'Preparación'):
       s.practice?(s.phase==='close'?'Cierre':'En curso'):s.phase==='live'?'Atención':s.locked?'Cerrado':'Cierre libre');
     const ocultarSalida=!!coarse||!s.test,ocultarResenas=!!(s.practice||s.frenzy);
     if(!opciones.length||resenas.hidden!==ocultarResenas||salir.hidden!==ocultarSalida){
       resenas.hidden=ocultarResenas;
       salir.hidden=ocultarSalida;
       opciones=[info,resenas,salir].filter(x=>!x.hidden);
       if(actual&&!opciones.includes(actual))cerrar()
     }
     if(actual)pintar()
   }
   function confirmar(){
     if(!actual)return false;
     const cmd=actual.dataset.c;
     cerrar();accion(cmd);return true
   }
   function tecla(e){
     if(!vista)return false;
     const k=e.code;
     if(k==='ArrowDown'&&!actual&&e.shiftKey)return false;
     if(actual&&(k==='PageUp'||k==='PageDown')){
       e.preventDefault();renovar();
       datos.scrollTop+=(k==='PageUp'?-1:1)*datos.clientHeight*.85;
       return true
     }
     if(k!=='ArrowDown'&&(!actual||!['ArrowUp','Escape','Enter','NumpadEnter','KeyE','Space'].includes(k)))return false;
     e.preventDefault();
     if(e.repeat)return true;
     const idx=opciones.indexOf(actual);
     if(k==='ArrowDown')elegir(opciones[Math.min(idx+1,opciones.length-1)]);
     else if(k==='ArrowUp')elegir(opciones[idx-1]||null);
     else if(k==='Escape')cerrar();
     else confirmar();
     return true
   }
   header.onclick=()=>elegir(actual?null:info);
   menu.onclick=e=>{
     const item=e.target.closest('button[data-c]');
     if(item&&opciones.includes(item)){elegir(item,false);confirmar()}
   };
   menu.onpointermove=e=>{
     renovar();
     const item=e.target.closest('button[data-c]');
     if(e.pointerType==='mouse'&&item&&actual)elegir(item)
   };
   datos.onscroll=renovar;
   // Con el cursor capturado, la rueda llega al lienzo aunque la lista sea larga.
   document.addEventListener('wheel',e=>{
     if(!actual||!document.pointerLockElement||!e.deltaY||datos.scrollHeight<=datos.clientHeight)return;
     e.preventDefault();datos.scrollTop+=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?datos.clientHeight:1);
     renovar()
   },{passive:false});
   document.addEventListener('pointerdown',e=>{
     if(actual&&!document.pointerLockElement&&!root.contains(e.target))cerrar()
   },true);
   return {actualizar,tecla,confirmar,cerrar,get abierto(){return !!actual},
     revisar(){if(actual&&performance.now()>=vencimiento)cerrar()}}
 };

 QX.marcadorHUD = (game,reglas) => {
   const root=document.createElement('div');
   root.id='marcadorHUD';root.hidden=true;
   root.innerHTML='<div class="qx-reloj"><div class="qx-hora" role="timer"><i aria-hidden="true"></i><b></b></div><span></span></div>'+
     '<div class="qx-premio" role="status" aria-atomic="true" hidden>'+icono('visto')+
       '<div><div><span></span> <b></b>'+icono('estrella')+'</div><small></small></div></div>';
   game.appendChild(root);
   const el = sel=>root.querySelector(sel);
   const route=document.createElement('strong');
   route.className='qx-viaje';route.hidden=true;
   el('.qx-reloj').appendChild(route);
   const reloj=el('.qx-reloj'),hora=el('.qx-hora b'),dia=el('.qx-reloj span');
   const premio=el('.qx-premio');
   const concepto=el('.qx-premio span'),puntos=el('.qx-premio b'),pago=el('.qx-premio small');
   // Dos entregas simultáneas en dúo conservan sus respectivos comprobantes.
   const cola=[];
   let hasta=0;
   function limpiar(){cola.length=0;hasta=0;premio.hidden=true}
   function mostrarPremio(){
     const ahora=performance.now();
     if(hasta>ahora)return;
     const e=cola.shift();
     premio.hidden=!e;
     if(!e)return;
     hasta=ahora+2360;
     premio.classList.toggle('qx-segundos',!!e.reward.seconds);
     if(e.reward.seconds){
       texto(concepto,e.reward.kind==='R'?'Entregado':'Recibido');
       texto(puntos,'+'+e.reward.seconds+' s');texto(pago,e.code);
       premio.setAttribute('aria-label',concepto.textContent+' '+e.code+', 45 segundos extra');return
     }
     texto(concepto,e.kind==='atendido'?'Entregado':'Carga confirmada');
     texto(puntos,'+'+e.reward.prestige);
     texto(pago,e.code+'  ·  +'+QX.clp(e.reward.bonus)+' CLP');
     premio.setAttribute('aria-label',concepto.textContent+' '+e.code+', +'+e.reward.prestige+' de prestigio, bono personal '+QX.clp(e.reward.bonus));
   }
   function actualizar(s,oculto){
     root.hidden=oculto;
     if(oculto)return;
     const t=QX.relojHUD(s,reglas);
     if(reloj.dataset.luz!==t.luz)reloj.dataset.luz=t.luz;
     if(reloj.dataset.pulso!==t.pulso)reloj.dataset.pulso=t.pulso;
     if(hora.textContent!==t.valor){
       texto(hora,t.valor);
       hora.parentNode.setAttribute('aria-label',(t.activo?'Tiempo restante de atención ':'')+t.valor);
       reloj.classList.toggle('qx-texto',!t.valor.includes(':'))
     }
     const f=s.frenzy;
     route.hidden=!f;
     if(f){
       texto(dia,s.shift.morning&&s.clock<f.prep?'PROVISIONES':'FRENESÍ');
       const sec=Math.max(0,Math.ceil((f.returnsAt-s.clock)/1000));
       texto(route,s.shift.morning?(s.clock>=f.prep?'Todo listo':s.clock>=f.prep-30000?'Vuelve al mesón':'Locker junto al baño'):
         f.returnsAt!=null?'Camión  '+dos(Math.floor(sec/60))+':'+dos(sec%60):
         !s.order?'Recibir en D1':!s.downloaded?'Descargar en B':!s.delivered?'Guía en D1':
         !s.sent||s.differences.length?'Inventario en PC':f.accepted>f.loaded?'Cargar  '+(f.accepted-f.loaded):s.boardOwner!=null?'Devolver tablilla':'Liberar en D1')
     }else texto(dia,s.practice?'TUTORIAL':'DÍA '+dos(s.camp?.dia??s.day+1));
     mostrarPremio()
   }
   return {actualizar,limpiar,entrega:e=>cola.push(e)}
 };
})();
