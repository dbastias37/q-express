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
       window.loading=document.querySelector('#llegada strong')?.textContent;
     })
   });
   const key=k=>p.keyboard.press(k),cmd=c=>p.locator('[data-c="'+c+'"]').first(),qp=c=>p.locator('[data-qp="'+c+'"]');
   const title=()=>p.waitForFunction(()=>!document.getElementById('llegada')&&document.querySelector('#desk03.menu'));
   const modes=()=>p.waitForFunction(()=>document.querySelector('#desk03.modes')&&
     getComputedStyle(document.getElementById('curtain12')).pointerEvents==='none');
   await p.goto(url+'?escala=.45');await title();
   assert.equal(await p.evaluate(()=>window.loading),'Enviando su pedido.');
   assert.equal(await cmd('begin').textContent(),'Presiona una tecla para comenzar');
   assert.equal(await p.locator('#desk03.menu :is(.brand04,.title04,em)').count(),0);
   await p.evaluate(()=>{
       const desk=document.querySelector('#desk03');
       new MutationObserver(()=>{
         if(desk.classList.contains('modes')&&window.black==null){
           window.black=getComputedStyle(document.getElementById('curtain12')).opacity
         }
       }).observe(desk,{attributes:true,attributeFilter:['class']})
   });
   await key('m');await key('Enter');await modes();
   assert.equal(await p.evaluate(()=>window.black),'1');
   assert.notEqual(await p.evaluate(()=>localStorage.getItem('qx3:noMusic')),'1');
   console.log('OK · Camión, portada, tecla de música, fundido a negro y doble pulsación');
   await key('Tab');assert.equal(await p.evaluate(()=>document.activeElement.dataset.c),'settings');
   await key('Enter');await qp('controls').waitFor();
   assert.equal(await p.locator('#qpTitle').textContent(),'CONFIGURACIÓN');
   for(const c of ['play','restart','exit'])assert.equal(await qp(c).count(),0);
   await qp('controls').click();await key('ArrowRight');await key('ArrowDown');await key('ArrowLeft');
   for(const c of ['solo','left','right','pad'])assert(await qp(c).isVisible());
   await qp('solo').click();await qp('bind-KeyE').click();await key('k');
   assert.equal(await qp('bind-KeyE').locator('b').innerText(),'K');
   await key('Escape');await key('Escape');await qp('sound').click();
   await qp('nextSong').click();await qp('music').focus();await key('ArrowLeft');
   await key('Escape');await qp('back').click();await modes();
   assert.equal(await p.evaluate(()=>document.activeElement.dataset.c),'settings');
   assert.equal(await p.locator('#game').evaluate(g=>g.inert),false);
   await cmd('tutorial').click();await cmd('introVero').click();await cmd('skip').click();
   await cmd('practice').waitFor();await key('Escape');await modes();
   await cmd('duo19').click();await p.locator('#desk03.duo19').waitFor();await key('Escape');await modes();
   await cmd('bank').click();await cmd('corte22').waitFor();await key('Escape');await modes();
   console.log('OK · Configuración, perfiles, controles, sonido, mensaje opcional y los tres modos');
   // El mismo perfil y la misma tablilla deben seguir funcionando dentro del turno.
   await p.evaluate(()=>localStorage.setItem('qx3:soloRound11','1'));
   await cmd('solo').click();await cmd('config16').click();await cmd('start:0').click();
   await p.locator('.pauseQuick').waitFor();await key('F1');await qp('play').waitFor();
   assert.equal(await p.locator('#qpTitle').textContent(),'PAUSA');
   await qp('controls').click();assert.equal(await qp('mouse').inputValue(),'105');
   await key('Escape');await qp('play').click();await key('k');
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('qx17:individual'))?.s.phase==='live');
   console.log('OK · Primera jornada, sensibilidad compartida y entrada con la tecla reasignada');
   await p.emulateMedia({reducedMotion:'reduce'});await p.setViewportSize({width:390,height:844});
   await p.reload();await title();
   assert.deepEqual(await p.evaluate(()=>[QX.ajustes.code('solo','KeyK'),QX.ajustes.levels.mouse,
     QX.ajustes.levels.stick,QX.ajustes.levels.music,localStorage.getItem('qx3:track')]),['KeyE',105,95,95,'1']);
   await cmd('begin').tap();await modes();await cmd('settings').tap();await qp('back').tap();
   await key('Escape');await title();
   console.log('OK · Guardado, pantalla vertical, toque y movimiento reducido');
   await p.evaluate(()=>pads.push({connected:true,index:0,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))}));
   const pad=async n=>{
     for(const pressed of [true,false])await p.evaluate(async([n,pressed])=>{
       pads[0].buttons[n].pressed=pressed;
       for(let i=0;i<3;i++)await new Promise(requestAnimationFrame)
     },[n,pressed])
   };
   await pad(0);await modes();await pad(12);await pad(0);await qp('controls').waitFor();
   await pad(1);assert(!await p.locator('#pausa').isVisible());await modes();
   assert.deepEqual(errors,[]);
   console.log('OK · Control, acceso con A, configuración con la cruceta y regreso con B')
 }finally{await browser?.close();server?.close();fs.rmSync(dir,{recursive:true,force:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1});
