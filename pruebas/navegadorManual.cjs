// Ejecutar con Playwright y Chromium. Usa sesiones temporales, sin tocar la campaña.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
async function prueba(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-manual-'));
 let server,browser;
 try{
   let url;
   if(process.argv[2])url=pathToFileURL(path.resolve(process.argv[2])).href;
   else{
     ({server}=require('../servidor.cjs')({dir}));
     await new Promise(r=>server.listen(0,'127.0.0.1',r));
     url='http://127.0.0.1:'+server.address().port+'/'
   }
   browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
   const p=await browser.newPage({viewport:{width:1200,height:720},reducedMotion:'reduce',deviceScaleFactor:.6,hasTouch:true});
   p.setDefaultTimeout(55000);
   const errors=[];
   p.on('pageerror',e=>{console.error(e);errors.push(e.message)});
   p.on('response',r=>{if(r.status()>=400&&r.url().includes('manual'))errors.push(r.url())});
   const press=k=>p.keyboard.press(k),read=()=>p.locator('.qm-libro>.qm-hoja').evaluateAll(nodes=>nodes.map(n=>+n.dataset.folio));
   const click=sel=>p.locator(sel).tap();
   const load=async params=>{
     await p.goto(url+'?escala=.45&'+params);
     await p.waitForFunction(()=>!document.getElementById('llegada')&&window.QX?.manual)
   };
   await load('inicio=1');
   await click('#desk03 [data-c=manual]');assert.deepEqual(await read(),[0]);
   await press('ArrowRight');assert.deepEqual(await read(),[1,2]);
   assert.equal(await p.locator('.qm-lista button').count(),16);
   await click('[data-qm="15"]');assert.deepEqual(await read(),[15,16]);
   await click('[data-folio="15"] [data-qm=ampliar]');await p.locator('.qm-ampliada').waitFor();
   await press('Escape');assert.deepEqual(await read(),[15,16]);
   await press('i');await press('ArrowDown');await press('Enter');assert.deepEqual(await read(),[3,4]);
   await press('End');assert.equal(await p.locator('#manualQX .t10bars rect').count()>30,true);
   await press('Home');assert(await p.locator('nav [data-qm=next]').isEnabled());
   await p.evaluate(()=>QX.ajustes.assign('solo','KeyE','KeyK'));
   await press('i');await click('[data-qm="5"]');
   assert((await p.locator('.qm-teclas').first().innerText()).includes('K'));
   await press('Escape');assert.equal(await p.locator('#manualQX').count(),0);
   assert(await p.locator('#desk03.modes').isVisible());
   console.log('OK · Portada, índice, teclado reasignado, lupa y contraportada');
   await load('visita=0&sede=0&tactil=1');
   await click('#quick [data-c=manual]');assert.deepEqual(await read(),[0]);
   await press('Escape');assert.equal(await p.locator('#pausa').isVisible(),false);
   await press('F1');await click('[data-qp=manual]');await press('ArrowRight');
   assert.deepEqual(await read(),[1,2]);await press('Escape');
   assert(await p.locator('#pausa').isVisible());await press('Escape');
   await press('ArrowDown');await press('Enter');
   await click('#desk03 [data-c=manual]');await press('Escape');
   assert(await p.locator('#desk03 [data-c=manual]').isVisible());await press('Escape');
   await p.setViewportSize({width:390,height:844});
   await click('#quick [data-c=manual]');await p.locator('#manualQX.qm-solo').waitFor();
   await click('.qm-tapa button');assert.deepEqual(await read(),[1]);
   await click('[data-qm="13"]');assert.deepEqual(await read(),[13]);
   const pantalla=await p.context().newCDPSession(p);
   const touch=(type,x)=>pantalla.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y:410}]:[]});
   await touch('touchStart',299);await touch('touchMove',180);await touch('touchMove',89);await touch('touchEnd');
   assert.deepEqual(await read(),[14]);
   await p.setViewportSize({width:844,height:390});await p.locator('#manualQX.qm-apaisado').waitFor();
   assert.deepEqual(await read(),[14]);
   await p.waitForFunction(()=>[...document.querySelectorAll('#manualQX img')].every(i=>i.naturalWidth));
   assert.deepEqual(errors,[]);
   console.log('OK · Ayuda táctil, pausa y bitácora, deslizamiento y rotación de pantalla')
 }finally{
   await browser?.close();server?.close();fs.rmSync(dir,{recursive:true,force:true})
 }
}
prueba().catch(e=>{console.error(e);process.exitCode=1});
