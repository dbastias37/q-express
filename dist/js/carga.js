// Se reutiliza el mismo camión al abrir la página y al cambiar de jornada.
(()=>{
 'use strict';
 const panel=document.getElementById('llegada');
 const texto=panel.querySelector('strong');
 const frases=[
   texto.textContent,
   'Encendiendo computadores...',
   'Ajustando los guantes...',
   'Meditando antes de una nueva jornada...',
   'Calibrando balanzas...',
   'Subiendo cortinas...'
 ];
 const movimiento=matchMedia('(prefers-reduced-motion: reduce)');
 const esperar=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 let indice=0,turno=null;
 // La pantalla partida usa una única capa en el documento de las dos cámaras.
 if(window.QXLocal19){
   panel.remove();QX.carga=parent.QX.carga;
   return
 }
 try{
   const siguiente=Number(sessionStorage.getItem('qx:carga'));
   if(frases[siguiente])indice=siguiente
 }catch{}
 function frase(){
   texto.textContent=frases[indice];
   indice=(indice+1)%frases.length;
   try{sessionStorage.setItem('qx:carga',String(indice))}catch{}
 }
 function reducido(){
   if(movimiento.matches||!panel.animate)return true;
   try{return localStorage.getItem('qx3:movimientoReducido')==='1'}catch{return false}
 }
 function mostrar(){
   const quieto=reducido();
   panel.classList.toggle('quieto',quieto);
   frase();
   if(!panel.isConnected)document.body.append(panel);
   turno={inicio:performance.now(),quieto,reloj:setInterval(()=>{
     frase();
     if(!quieto)texto.animate([{opacity:.25},{opacity:1}],{duration:180})
   },1850)}
 }
 function retirar(){
   if(!turno)return;
   clearInterval(turno.reloj);
   turno.salida?.cancel();
   turno=null;panel.remove()
 }
 async function listo(){
   const carga=turno;
   if(!carga)return;
   if(!carga.quieto){
     // La preparación de la escena ya cuenta como tiempo de lectura.
     const resto=780-(performance.now()-carga.inicio);
     if(resto>0)await esperar(resto);
     if(turno!==carga)return;
     clearInterval(carga.reloj);
     carga.salida=panel.animate([{opacity:1},{opacity:0}],{duration:140,easing:'ease-out',fill:'forwards'});
     await carga.salida.finished.catch(()=>{})
   }
   if(turno===carga)retirar()
 }
 let fundiendo=false;
 async function durante(preparar,conFundido=false){
   if(turno||fundiendo)return preparar?.();
   if(conFundido&&!reducido()){
     fundiendo=true;
     const negro=document.getElementById('curtain12');
     negro.style.pointerEvents='auto';
     const salida=negro.animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-in',fill:'forwards'});
     await salida.finished.catch(()=>{});
     salida.cancel();negro.style.pointerEvents='';fundiendo=false
   }
   mostrar();
   try{
     await preparar?.();
     // Dejar que la nueva vista se dibuje debajo antes de descubrirla.
     if(turno&&!turno.quieto)await new Promise(requestAnimationFrame)
   }finally{await listo()}
 }
 QX.carga={get activa(){return !!turno||fundiendo},durante,listo,retirar};
 mostrar()
})();
