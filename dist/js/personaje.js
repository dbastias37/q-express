// El borrador vive sólo en el probador. Al confirmar se conserva como preferencia
// independiente del progreso, incluso si se abandona la ronda de inducción.
(() => {
 'use strict';
 const clave='qx:personaje1';
 function recordar(){
   try{return JSON.parse(localStorage.getItem(clave))}catch{return null}
 }
 const trazos={
   volver:'M20 12H4m7-7-7 7 7 7',izq:'m15 5-7 7 7 7',der:'m9 5 7 7-7 7',
   uniforme:'M8 3 2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 0 1-8 0ZM7 16h10',
   rostro:'M4 11a8 9.5 0 1 0 16 0 8 9.5 0 1 0-16 0M9 10v1m6-1v1m-6 4q3 3 6 0',
   pelo:'M4 15C0 4 10 0 15 4c6-1 8 8 5 13-1-5-4-6-7-9-1 4-6 4-9 7Zm2-1q1 6 6 7 5-1 6-8',
   accesorios:'M2 11h8v3a4 4 0 0 1-8 0Zm12 0h8v3a4 4 0 0 1-8 0Zm-4 2q2-2 4 0M2 11l2-6h2m16 6-2-6h-2',
   giro:'M6 8C0 10 0 15 9 16m6 0c9-1 9-6 3-8M7 13l3 3-3 3m5-16v8',
   cuadro:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M9 8h6v8H9z',
   quieto:'M12 3a2 2 0 1 0 .01 0M5 9h14m-7 0v5m-4 7 4-7 4 7',
   caminar:'M15 2a1.8 1.8 0 1 0 .01 0M5 12l2-4 5-1 4 5 4 1M12 7l-2 7 5 2 1 6M10 14l-2 4-5 2',
   hablar:'M9 18H3V4h18v14h-7l-5 4ZM7 9h10m-10 4h6',
   gestos:'M8 13 6 5a1.5 1.5 0 0 1 3-1l2 6-1-7a1.5 1.5 0 0 1 3 0l1 7V4a1.5 1.5 0 0 1 3 0v7l1-4a1.5 1.5 0 0 1 3 1l-1 8q-1 6-7 6-4 0-7-4l-4-6q1-3 4 0l3 3',
   guardar:'M3 12l6 6L21 5',editar:'m4 16 13-13 4 4-13 13-5 1Zm10-10 4 4',
   avance:'M3 12h18l-7-7m7 7-7 7',nombre:'M3 5h18v15H3zM7 11a2 2 0 1 0 4 0 2 2 0 1 0-4 0m-1 5q3-4 6 0m3-6h3m-3 4h3'
 };
 const icono=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+trazos[k]+'"/></svg>';
 const boton=(id,html,aria='')=>'<button type="button" data-pj="'+id+'"'+(aria?' aria-label="'+aria+'" title="'+aria+'"':'')+'>'+html+'</button>';
 const gestos={saludo:'Saludar',no:'Decir que no',apuntar:'Apuntar',estres:'Estrés',risa:'Reír'};
 const vueltas=(i,n)=>(i%n+n)%n;

 // Proyección de la misma malla en equipos que usan el rasterizador del juego.
 function lienzoCPU(canvas){
   const ctx=canvas.getContext('2d'),fr={intersectsSphere:()=>true};
   let escena,anterior,z,pix;
   function dibujar(perfil,pose,angulo,cerca){
     const w=canvas.clientWidth,h=canvas.clientHeight;
     if(!w||!h)return;
     const escala=Math.min(1.5,540/h,880/w),W=Math.round(w*escala),H=Math.round(h*escala);
     if(!pix||W!==canvas.width||H!==canvas.height){
       canvas.width=W;canvas.height=H;pix=ctx.createImageData(W,H);z=new Float32Array(W*H)
     }
     if(perfil!==anterior){
       escena={actores:[{key:'colega',visible:true}]};anterior=perfil
     }
     const a=QX.catalogo22.bases[perfil.base].alto*.957;
     const tam=cerca?Math.max(a*1.06,1.03*H/W):Math.max(a*2.52,1.74*H/W);
     const cam=[0,(cerca?1.54:.835)*a,7],foco=H*8/tam;
     escena.actores[0].npc22={...perfil,...pose,oficio:'operador',estudio:true,x:0,y:0,z:-1,r:Math.PI+angulo};
     const m=QX.figuras22.prepare(escena,cam,fr);
     QX.figuras22.raster(m,W,H,foco,cam,1,0,1,0,z.fill(0),pix.data.fill(0),1.12,0,2,3,{calls:0,vertices:0});
     ctx.putImageData(pix,0,0);
     if(cerca)return;
     const radio=.765*H/tam,base=H/2+cam[1]*H/tam;
     ctx.save();ctx.globalCompositeOperation='destination-over';
     for(const [r,y,c] of [[.45,0,'#93aaa060'],[.91,0,'#e3ecdd'],[.92,0,'#a9c3ba'],[1,0,'#e4eddf'],[1,.064,'#92a49c']]){
       ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(W/2,base+y*radio,r*radio,r*radio*.14,0,0,Math.PI*2);ctx.fill()
     }
     ctx.restore()
   }
   return {dibujar,cerrar(){}}
 }
 QX.creador=function({desk,quiet,efecto,asset,volver,aceptar}){
   const A=QX.apariencia,grupos=A.grupos;
   const anterior=recordar(),datos=A.normalizar(anterior?.apariencia);
   const campos=new Map(grupos.flatMap(g=>g.campos).map(c=>[c.id,c]));
   let perfil=A.trabajador(datos,anterior?.nombre),grupo=grupos[0],cerca=false,revision=false;
   let accion='quieto',gesto='',tiempo=.6,fase=0,paso=0,habla=0,inicio=0,giro=-.32,meta=giro,dedo;
   const el=id=>desk.querySelector('#'+id);
   const control=k=>desk.querySelector('[data-pj="'+k+'"]');
   const pulsado=(k,v)=>control(k).setAttribute('aria-pressed',v);
   const elegir=(k,t)=>boton(k,icono(k)+'<span>'+t+'</span>');
   const linea=()=>'<i class="pjCinta"></i>';
   const barra=()=>'<div class="pjCodigo" aria-hidden="true"></div>';
   desk.innerHTML=`
     <header class="pjCabecera"><img src="${asset('marca/logo_inverso.svg')}" alt="Q-Express">
       <h1>${linea()} Crea tu personaje</h1>${boton('volver',icono('volver')+'<span>Volver</span>','Volver')}</header>
     <section class="pjVista" aria-label="Vista previa del personaje">
       <canvas id="pjActor" aria-label="Arrastra para girar el personaje"></canvas>
       <div class="pjSede">${linea()} Cordillera <span>/</span> Día 1</div>
       <div id="pjCamara">${boton('girar-',icono('izq'),'Girar a la izquierda')}${boton('cuadro',icono('cuadro'),'Acercar o alejar la cámara')}${boton('girar+',icono('der'),'Girar a la derecha')}</div>
       <div id="pjMovimientos">
         ${elegir('quieto','Reposo')}${elegir('caminar','Caminar')}${elegir('hablar','Hablar')}${elegir('gestos','Gestos')}
         <div id="pjGestos" hidden>${Object.entries(gestos).map(([k,t])=>boton('gesto:'+k,t)).join('')}</div>
       </div>
       <div class="pjGiro">${icono('giro')} Arrastra para girar</div>
     </section>
     <aside class="pjFicha">
       <section id="pjEditor">
         <label class="pjNombre" for="pjNombre">${icono('nombre')} <span>Nombre en la credencial</span>
           <input id="pjNombre" aria-label="Nombre en la credencial" maxlength="22" autocomplete="off" spellcheck="false" placeholder="Escribe tu nombre">
         </label>
         <nav aria-label="Personalizar">${grupos.map(g=>elegir(g.id,g.titulo)).join('')}</nav>
         <div id="pjCampos"></div>
         <footer><div id="pjError" role="alert"></div>${boton('revisar','Guardar personaje'+icono('avance'))}</footer>
       </section>
       <section id="pjRevision" hidden>
         <div class="pjTarjeta">
           <div><img alt="Q-Express" src="${asset('marca/logo_inverso.svg')}"><b>PERSONAL</b></div>
           <article><canvas id="pjFoto" width="192" height="192"></canvas><div>
             <strong id="pjTitular"></strong><span>Sucursal Cordillera</span>${barra()}</div></article>
         </div>
         <h2>¿Estás seguro de que quieres que este sea tu personaje?</h2>
         <footer>${elegir('editar','Seguir editando')}${boton('aceptar',icono('guardar')+'Sí, comenzar')}</footer>
       </section>
     </aside>`;
   const nombre=el('pjNombre'),lista=el('pjCampos'),menu=el('pjGestos');
   nombre.value=perfil.nombre;
   nombre.addEventListener('focus',()=>nombre.select());
   nombre.addEventListener('input',()=>{el('pjError').textContent='';nombre.removeAttribute('aria-invalid')});
   const actor=el('pjActor');
   let visor;
   try{visor=QX.figuras22.probador(actor)}catch(e){console.warn('Vista 3D en modo de compatibilidad',e)}
   if(!visor){
     const plano=actor.cloneNode();actor.replaceWith(plano);visor=lienzoCPU(plano)
   }
   const lienzo=el('pjActor');
   lienzo.onpointerdown=e=>{
     if(e.button!==0||revision||dedo)return;
     menu.hidden=true;dedo={id:e.pointerId,x:e.clientX,giro};
     lienzo.setPointerCapture(e.pointerId)
   };
   lienzo.onpointermove=e=>{
     if(dedo?.id===e.pointerId)giro=meta=dedo.giro+(e.clientX-dedo.x)*Math.PI*2/Math.max(220,Math.min(lienzo.clientWidth,lienzo.clientHeight))
   };
   lienzo.onlostpointercapture=lienzo.onpointercancel=lienzo.onpointerup=()=>{dedo=null};
   function encuadre(valor){
     cerca=valor;pulsado('cuadro',cerca);
     desk.classList.toggle('pjCerca',cerca);
     control('cuadro').title=cerca?'Ver cuerpo completo':'Acercar al rostro'
   }
   function opciones(c){
     const {id,titulo,opciones,colores}=c;
     const ropa=id==='variante'||id==='gorro';
     const muestras=ropa||colores?'<div class="pjMuestras '+(ropa?'prendas':'tonos')+'">'+opciones.map((t,i)=>{
       const estilo=ropa?'--i:'+(i+(id==='gorro'?10:0)):'--color:'+colores[i];
       return boton('valor:'+id+':'+i,'<i style="'+estilo+'"></i>',t)
     }).join('')+'</div>':'';
     return '<section data-campo="'+id+'"><div class="pjEtiqueta"><b>'+titulo+'</b><small></small></div>'+
       '<div class="pjCambiar">'+boton('menos:'+id,icono('izq'),titulo+' anterior')+
       '<output aria-live="polite"></output>'+boton('mas:'+id,icono('der'),titulo+' siguiente')+'</div>'+muestras+'</section>'
   }
   function marcar(c){
     const n=datos[c.id],fila=lista.querySelector('[data-campo="'+c.id+'"]');
     fila.querySelector('small').textContent=(n+1)+' / '+c.opciones.length;
     fila.querySelector('output').textContent=c.opciones[n];
     fila.querySelectorAll('.pjMuestras button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
   }
   function mostrar(g){
     grupo=g;encuadre(g.cerca);
     for(const tab of grupos)pulsado(tab.id,g===tab);
     lista.innerHTML=g.campos.map(opciones).join('');lista.scrollTop=0;
     g.campos.forEach(marcar)
   }
   function animar(k){
     gesto=gestos[k]?k:'';accion=gesto?'gestos':k;inicio=tiempo;
     for(const v of ['quieto','caminar','hablar','gestos'])pulsado(v,v===accion);
     if(k==='caminar'||gesto)encuadre(false)
   }
   function revisar(si){
     if(si){
       const valor=A.nombre(nombre.value);
       if(!valor){
         nombre.setAttribute('aria-invalid',true);
         el('pjError').textContent='Escribe un nombre de hasta 22 caracteres con letras o números.';
         nombre.focus();return
       }
       nombre.value=valor;perfil.nombre=valor;
       el('pjTitular').textContent=valor;
       QX.retratoHUD(el('pjFoto'),{players:[{trabajador22:perfil}]});
       meta=Math.round(giro/(2*Math.PI))*2*Math.PI;
       animar('quieto');encuadre(false);dedo=null
     }else encuadre(grupo.cerca);
     revision=si;el('pjEditor').hidden=si;el('pjRevision').hidden=!si;
     for(const id of ['pjCamara','pjMovimientos'])el(id).hidden=si;
     desk.classList.toggle('revisar',si);
     desk.querySelector('h1').lastChild.textContent=si?' Tu credencial':' Crea tu personaje';
     control(si?'aceptar':'revisar').focus({preventScroll:true})
   }
   function ejecutar(k){
     const [cmd,id,num]=k.split(':'),tab=grupos.find(g=>g.id===k);
     const abierto=!menu.hidden;menu.hidden=true;
     efecto(k==='aceptar'?'save':k==='revisar'?'confirm':'key');
     if(k==='volver')return revision?revisar(false):volver();
     if(k==='editar')return revisar(false);
     if(k==='aceptar'&&revision){
       try{localStorage.setItem(clave,JSON.stringify(perfil))}catch{}
       aceptar(perfil);return
     }
     if(revision)return;
     if(tab)return mostrar(tab);
     if(k==='revisar')return revisar(true);
     if(k==='cuadro')return encuadre(!cerca);
     if(k==='girar-'||k==='girar+'){meta+=(k==='girar-'?-1:1)*Math.PI/4;return}
     if(k==='gestos'){
       menu.hidden=abierto;
       if(!abierto)menu.firstElementChild.focus({preventScroll:true});
       return
     }
     if(cmd==='gesto'){animar(id);control('gestos').focus({preventScroll:true});return}
     if(['quieto','caminar','hablar'].includes(k)){animar(k);return}
     if(!campos.has(id))return;
     const c=campos.get(id);
     datos[id]=cmd==='valor'?Number(num):vueltas(datos[id]+(cmd==='mas'?1:-1),c.opciones.length);
     perfil=A.trabajador(datos,nombre.value);marcar(c);
     if(id==='variante')encuadre(false);
     if(id==='gorro')encuadre(true);
     const muestra=lista.querySelector('[data-campo="'+id+'"] .pjMuestras [aria-pressed=true]');
     if(muestra)muestra.scrollIntoView({block:'nearest',inline:'nearest'})
   }
   function tecla(e){
     if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.code==='Tab')return;
     const k=e.code,actual=document.activeElement;
     if(k==='Escape'){
       e.preventDefault();if(e.repeat)return;
       if(!menu.hidden){menu.hidden=true;control('gestos').focus();return}
       if(actual===nombre){nombre.blur();return}
       ejecutar('volver');return
     }
     const confirma=['Enter','NumpadEnter','KeyE','Space'].includes(k);
     if(actual===nombre&&e.isTrusted){
       if(k==='Enter'||k==='NumpadEnter'){e.preventDefault();nombre.blur();ejecutar('revisar')}
       return
     }
     if(!confirma&&!k.startsWith('Arrow'))return;
     e.preventDefault();
     if(confirma){
       if(e.repeat)return;
       if(actual===nombre){nombre.blur();return}
       if(actual?.dataset.pj)ejecutar(actual.dataset.pj);
       else ejecutar(revision?'aceptar':'revisar');
       return
     }
     const horizontal=k==='ArrowLeft'||k==='ArrowRight',d=k==='ArrowLeft'||k==='ArrowUp'?-1:1;
     const campo=actual?.closest('[data-campo]')?.dataset.campo;
     if(horizontal&&campo){ejecutar((d>0?'mas:':'menos:')+campo);return}
     const contenedor=menu.hidden?desk:menu;
     const opciones=[...contenedor.querySelectorAll('button,input')].filter(b=>b.offsetWidth&&!b.closest('.pjMuestras'));
     const i=opciones.indexOf(actual);
     opciones[vueltas(i<0?0:i+d,opciones.length)]?.focus()
   }
   function actualizar(dt){
     tiempo+=dt;
     const vel=1-Math.exp(-dt*15);
     giro+=(meta-giro)*(quiet()?1:vel);
     paso+=((accion==='caminar'?1:0)-paso)*vel;
     habla+=((accion==='hablar'?1:0)-habla)*vel;
     // Misma distancia por ciclo que la marcha del compañero en escena03.
     fase=(fase+dt*paso*QX.planta.avatar.marcha/1.25)%1;
     const emote=gesto?QX.gestos.samplePose(gesto,tiempo-inicio):null;
     if(gesto&&!emote)animar('quieto');
     const pose={time:quiet()&&accion==='quieto'?.6:tiempo,cycle:fase,walk:paso,talk:habla,emote,mood:[.18,0,0]};
     visor.dibujar(perfil,pose,giro,cerca,quiet()?1:dt)
   }
   mostrar(grupo);animar('quieto');
   return {actualizar,tecla,pulsar(e){
     const b=e.target.closest('button[data-pj]');
     if(b)ejecutar(b.dataset.pj);else menu.hidden=true
   },cerrar:()=>visor.cerrar()}
 }
})();
