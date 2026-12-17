// Chromium real, sin esperar los 165 segundos. Se mueve el reloj de la jornada,
// no el de las animaciones de la puerta, la mano y la carga.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
async function run(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-corte-'));
 const {server}=require('../servidor.cjs')({dir});
 let browser;
 try{
   await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
   const url=process.argv[2]?pathToFileURL(path.resolve(process.argv[2])).href:'http://127.0.0.1:'+server.address().port+'/';
   browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
   const p=await browser.newPage({viewport:{width:1060,height:690},deviceScaleFactor:.6});
   const errors=[];
   p.setDefaultTimeout(30000);
   p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
   await p.addInitScript(()=>{
     window.time=Date.now();Date.now=()=>window.time;
     localStorage.setItem('qx3:noMusic','1');
   });
   const key=code=>p.keyboard.press(code);
   const wait=()=>p.waitForFunction(()=>!document.getElementById('llegada')&&document.body.classList.contains('mission'));
   // Esperar en el navegador para que el intervalo de la partida procese el salto.
   const step=ms=>p.evaluate(ms=>new Promise(resolve=>{
     window.time+=ms;setTimeout(resolve,120)
   }),ms);
   const qp=cmd=>p.locator('[data-qp="'+cmd+'"]');
   const action=cmd=>p.locator('.powerRetry [data-c="'+cmd+'"]');
   const time=()=>p.locator('#power22 b').innerText();
   const visible=async()=>{await p.locator('#power22:not([hidden])').waitFor();assert.equal(await time(),'02:45')};
   const ready=async()=>{
     await step(900);await p.waitForFunction(()=>!document.body.classList.contains('focusing22')&&document.querySelector('#use').innerText.includes('Abrir tablero'));
     await key('e');await p.waitForFunction(()=>document.querySelector('#keys22').innerText.includes('tomar'));
     await key('e');await p.waitForFunction(()=>document.querySelector('#keys22').innerText.includes('devolver'))
   };
   const lost=async()=>{
     await step(166000);await action('checkpoint').waitFor();
     assert.deepEqual(await p.locator('.powerRetry button').allTextContents(),['Reiniciar punto de control (tablero)','Reiniciar jornada','Volver al menú principal']);
     assert(await p.locator('#power22').isHidden())
   };
   const retry=async cmd=>{await action(cmd).click();await p.locator('#desk03').waitFor({state:'hidden'});await wait()};
   const drill=async()=>{await step(1400);await step(650);await visible()};
   const pause=async cmd=>{await key('F1');await qp(cmd).click();await qp('accept').click();await wait();assert(await p.locator('#pausa').isHidden())};
   await p.goto(url+'?visita=0&modo=corte&sede=0&escala=.42');await wait();
   await drill();await ready();
   await pause('restart');await drill();await ready();
   console.log('OK · Reiniciar la jornada con el tablero abierto y un fusible en la mano');
   await pause('checkpoint');await visible();await ready();
   await lost();await retry('checkpoint');await visible();await ready();
   await step(4400);await p.waitForFunction(()=>document.querySelector('#power22 b').textContent==='02:40');
   console.log('OK · Punto de control desde pausa y derrota, reloj activo y tablero interactivo');
   await lost();await retry('retry');await drill();await ready();
   await lost();await action('exit').click();await p.locator('[data-c="solo"]').first().waitFor();
   assert.deepEqual(errors,[]);
   assert.equal(await p.evaluate(()=>localStorage.getItem('qx17:individual')),null);
   console.log('OK · Reiniciar jornada, volver al menú principal y conservar intacta la campaña');
   await p.setViewportSize({width:390,height:790});
   await p.goto(url+'?visita=0&modo=corte&sede=0&escala=.42&tactil=1');await wait();await drill();await step(900);
   await p.getByRole('button',{name:'Ⅱ Pausa',exact:true}).click();
   await qp('checkpoint').click();await qp('accept').click();await wait();await visible();
   await lost();
   for(const name of ['checkpoint','retry','exit']){
     const r=await action(name).boundingBox();assert(r&&r.x>=0&&r.y>=0&&r.x+r.width<=390&&r.y+r.height<=790)
   }
   assert.deepEqual(errors,[]);
   console.log('OK · Acceso táctil a la pausa y las tres salidas de la derrota en una pantalla angosta')
 }finally{await browser?.close();server.close();fs.rmSync(dir,{recursive:true,force:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1});
