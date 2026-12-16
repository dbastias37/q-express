// Con Playwright. Sin argumento sirve dist. Con Q-Express.html prueba la copia sin conexión.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
async function run(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-inicio-'));
 let browser,server;
 try{
   let url;
   if(process.argv[2])url=pathToFileURL(path.resolve(process.argv[2])).href;
   else{
     ({server}=require('../servidor.cjs')({dir}));
     await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
     url='http://127.0.0.1:'+server.address().port+'/'
   }
   browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
   const p=await browser.newPage({viewport:{width:1120,height:660},deviceScaleFactor:.65,hasTouch:true,reducedMotion:'no-preference'});
   const errors=[];
   p.setDefaultTimeout(35000);
   p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
   await p.addInitScript(()=>{
     window.pads=[];
     Object.defineProperty(navigator,'getGamepads',{value:()=>window.pads});
     document.addEventListener('DOMContentLoaded',()=>{
       const camion=document.getElementById('llegada');
       window.loading=camion?.querySelector('strong').textContent;
       // Registrar incluso las transiciones que terminan entre dos consultas.
       window.cargas=[];
       new MutationObserver(cambios=>{
         for(const cambio of cambios)if([...cambio.addedNodes].includes(camion)){
           const r=camion.querySelector('svg').getBoundingClientRect();
           const ruedas=camion.querySelectorAll('.rueda');
           cargas.push({
             esquina:r.left>innerWidth*.6&&r.right<innerWidth&&r.top>innerHeight*.65&&r.bottom<innerHeight,
             rodando:ruedas.length===2&&[...ruedas].every(v=>getComputedStyle(v).animationName==='rodar'),
             frase:camion.querySelector('strong').textContent
           })
         }
       }).observe(document.body,{childList:true});
     })
   });
   const key=k=>p.keyboard.press(k),cmd=c=>p.locator('[data-c="'+c+'"]').first(),qp=c=>p.locator('[data-qp="'+c+'"]');
   const title=()=>p.waitForFunction(()=>!document.getElementById('llegada')&&document.querySelector('#desk03.menu'));
   const modes=()=>p.waitForFunction(()=>document.querySelector('#desk03.modes')&&
     getComputedStyle(document.getElementById('curtain12')).pointerEvents==='none');
   await p.goto(url+'?escala=.45');await title();
   assert.match(await p.evaluate(()=>window.loading),/^(Desplegando cajas|Encendiendo computadores|Ajustando los guantes|Meditando antes de una nueva jornada|Calibrando balanzas|Subiendo cortinas)\.{3}$/);
   assert.equal(await cmd('begin').textContent(),'Presiona una tecla para comenzar');
   assert.equal(await p.locator('#desk03.menu :is(.brand04,.title04,em)').count(),0);
   await p.evaluate(()=>{
     window.black=false;
     const layer=document.getElementById('curtain12');
     function sample(){
       if(Number(getComputedStyle(layer).opacity)>.99){window.black=true;return}
       requestAnimationFrame(sample)
     }
     sample()
   });
   await key('m');await key('Enter');await modes();
   assert.equal(await p.evaluate(()=>window.black),false);
   assert.notEqual(await p.evaluate(()=>localStorage.getItem('qx3:noMusic')),'1');
   assert.equal(await p.locator('#desk03 .rows .command').count(),6);
   assert.equal(await p.locator('#desk03 .line.on button').getAttribute('data-c'),'solo');
   assert.equal(await p.locator('#flecks i').count(),28);
   assert.equal(await p.locator('iframe').count(),0);
   const pose=async n=>{
     await p.waitForFunction(n=>{
       const hero=document.querySelector('#crew img:last-child');
       return hero?.classList.contains('p'+n)&&hero.naturalWidth>0&&
         getComputedStyle(hero).backgroundColor==='rgba(0, 0, 0, 0)'&&getComputedStyle(hero).boxShadow==='none'
     },n)
   };
   await pose(0);
   await key('f');assert(await p.locator('#stage').evaluate(el=>el.inert));
   await key('Escape');assert(!await p.locator('#stage').evaluate(el=>el.inert));
   for(const n of [1,2,3,4]){await key('ArrowDown');await pose(n)}
   console.log('OK · Portada en movimiento, doble pulsación, vitrina y cinco retratos transparentes');
   await key('Enter');await cmd('controls').click();
   await key('ArrowRight');await key('ArrowDown');await key('ArrowLeft');
   await cmd('profiles').click();
   for(const c of ['solo','left','right','pad'])assert(await cmd('perfil:'+c).isVisible());
   await cmd('perfil:solo').click();
   await cmd('pagina').click();await cmd('bind:KeyE').click();await key('k');
   assert.equal(await cmd('bind:KeyE').locator('.val').innerText(),'K');
   for(let i=0;i<3;i++)await key('Escape');
   await cmd('audio').click();await cmd('songs').click();await cmd('nextSong').click();await key('Escape');
   await cmd('music').focus();await key('ArrowLeft');
   await key('Escape');await key('Escape');await modes();
   assert.equal(await p.locator('.rows .on .command').getAttribute('data-c'),'settings');
   assert.equal(await p.locator('#game').evaluate(g=>g.inert),false);
   await cmd('tutorial').click();await cmd('introVero').click();
   await p.waitForFunction(()=>document.querySelector('#speech span')?.textContent.startsWith('¡Hola!'));
   const cara=p.locator('.rec04 .foto canvas');
   assert(await cara.isVisible());
   assert.equal(await p.locator('.rec04 .foto').evaluate(el=>getComputedStyle(el).borderRadius),'50%');
   await cmd('mute').click();assert.equal(await cmd('mute').textContent(),'Activar sonido');
   await cmd('mute').click();assert.equal(await cmd('mute').textContent(),'Silenciar');
   assert(await cara.isVisible());
   await cmd('skip').click();
   await cmd('practice').waitFor();await p.locator('#llegada').waitFor({state:'detached'});await key('Escape');await modes();
   await cmd('duo19').click();await p.locator('#desk03.duo19').waitFor();await key('Escape');await modes();
   await cmd('bank').click();await cmd('blackout').click();await cmd('corte22').waitFor();
   await key('Escape');await cmd('extras').click();await cmd('libreria18').waitFor();await key('Escape');
   await key('Escape');await modes();
   console.log('OK · Ajustes guardados, mensaje de Vero, Dúo y pruebas del banco');
   // El mismo perfil y la misma tablilla deben seguir funcionando dentro del turno.
   await p.evaluate(()=>localStorage.setItem('qx3:soloRound11','1'));
   await cmd('solo').click();await cmd('config16').click();await cmd('clock').click();await cmd('start:0').click();
   await p.locator('#pjNombre').fill('Sofía Ríos');
   await p.locator('[data-pj="revisar"]').click();await p.locator('[data-pj="aceptar"]').click();
   await p.waitForFunction(()=>window.black&&getComputedStyle(document.getElementById('curtain12')).pointerEvents==='none');
   assert.match(await p.locator('#speech').getAttribute('aria-label'),/Sofía Ríos/);
   await cmd('skip').click();
   await p.locator('.pauseQuick').waitFor();await p.locator('#llegada').waitFor({state:'detached'});
   const cargas=await p.evaluate(()=>window.cargas);
   assert.equal(cargas.length,2,'Una carga al salir de cada mensaje de Vero');
   assert(cargas.every(c=>c.esquina&&c.rodando&&c.frase.endsWith('...')));
   assert.equal(await p.locator('#crew').count(),0);
   assert(!await p.locator('body').evaluate(el=>el.classList.contains('qxVidrio')));
   await key('F1');await qp('play').waitFor();
   assert.equal(await p.locator('#qpTitle').textContent(),'PAUSA');
   await qp('controls').click();assert.equal(await qp('mouse').inputValue(),'105');
   await key('Escape');await qp('play').click();await key('k');
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('qx17:individual'))?.s.phase==='live');
   console.log('OK · Primera jornada, sensibilidad compartida y entrada con la tecla reasignada');
   await p.emulateMedia({reducedMotion:'reduce'});await p.setViewportSize({width:390,height:844});
   await p.reload();await title();
   assert.deepEqual(await p.evaluate(()=>[QX.ajustes.code('solo','KeyK'),QX.ajustes.levels.mouse,
     QX.ajustes.levels.stick,QX.ajustes.levels.music,localStorage.getItem('qx3:track')]),['KeyE',105,95,95,'1']);
   await cmd('begin').tap();await modes();await cmd('settings').tap();await cmd('close').tap();
   await key('Escape');await title();
   console.log('OK · Guardado, pantalla vertical, toque y movimiento reducido');
   await p.evaluate(()=>pads.push({connected:true,index:0,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))}));
   const pad=async n=>{
     for(const pressed of [true,false])await p.evaluate(async([n,pressed])=>{
       pads[0].buttons[n].pressed=pressed;
       for(let i=0;i<3;i++)await new Promise(requestAnimationFrame)
     },[n,pressed])
   };
   await pad(0);await modes();await pad(12);await pad(0);await p.locator('#manualQX').waitFor();
   await pad(1);await pad(12);await pad(0);await cmd('controls').waitFor();
   await pad(1);await modes();assert(await cmd('settings').isVisible());
   assert.deepEqual(errors,[]);
   console.log('OK · Control, acceso con A, configuración con la cruceta y regreso con B')
 }finally{await browser?.close();server?.close();fs.rmSync(dir,{recursive:true,force:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1});
