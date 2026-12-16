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
     const nombre=s.facility?.names?.[s.i]||t?.nombre||'';
     const id=[s.i,t?.base,t?.variante,nombre].join('/');
     if(firma!==id){
       firma=id;
       texto(puesto,QX.catalogo22.bases[t?.base]?.hombre===false?'OPERADORA':'OPERADOR');
       texto(num,dos(s.i+1));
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

 QX.marcadorHUD = (game,reglas) => {
   const root=document.createElement('div');
   root.id='marcadorHUD';root.hidden=true;
   root.innerHTML='<div class="qx-reloj"><div class="qx-hora" role="timer"><i aria-hidden="true"></i><b></b></div><span></span></div>'+
     '<div class="qx-prestigio">'+icono('estrella')+'<b></b><span>PRESTIGIO</span></div>'+
     '<div class="qx-premio" role="status" aria-atomic="true" hidden>'+icono('visto')+
       '<div><div><span></span> <b></b>'+icono('estrella')+'</div><small></small></div></div>';
   game.appendChild(root);
   const el = sel=>root.querySelector(sel);
   const reloj=el('.qx-reloj'),hora=el('.qx-hora b'),dia=el('.qx-reloj span');
   const prestigio=el('.qx-prestigio'),total=el('.qx-prestigio b'),premio=el('.qx-premio');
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
     texto(dia,s.practice?'TUTORIAL':'DÍA '+dos(s.camp?.dia??s.day+1));
     prestigio.hidden=!!(s.practice||s.test||s.mejorando);
     if(!prestigio.hidden)texto(total,String(s.prestige));
     mostrarPremio()
   }
   return {actualizar,limpiar,entrega:e=>cola.push(e)}
 };
})();
