// Prueba opcional de navegador. Usa Playwright del entorno de desarrollo.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');

async function run(){
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qx19-'));
 const {server}=require('../servidor.cjs')({dir:tmp});
 let browser;
 try{
   await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
   const src=process.argv[2]?pathToFileURL(path.resolve(process.argv[2])).href:'http://127.0.0.1:'+server.address().port+'/';
   browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
   const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'});
   page.setDefaultTimeout(60000);
   const errors=[],requests=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',r=>{if(r.url().endsWith('/sala'))requests.push(r.url())});
   await page.addInitScript(()=>{
     window.pads=[];
     Object.defineProperty(navigator,'getGamepads',{value:()=>window.pads})
   });
   const menu=async cmd=>page.locator('[data-c="'+cmd+'"]').click();
   const ready=()=>page.waitForFunction(()=>window.QX?.sala19?.every(s=>s.drawn&&s.keys)&&!document.getElementById('llegada'));
   const keys=async(...codes)=>{for(const k of codes)await page.keyboard.press(k)};
   const frames=(count=2)=>page.evaluate(async n=>{for(let k=0;k<n;k++)await new Promise(requestAnimationFrame)},count);
   const state=()=>page.evaluate(()=>JSON.parse(sessionStorage.getItem('qx19:dividida')).s);
   const poses=()=>page.evaluate(()=>QX.sala19.map(({sim:{player:p}})=>[p.x,p.z,p.yaw,p.pitch]));
   const panels=()=>page.evaluate(()=>QX.sala19.map(s=>s.input.panel.mode));
   await page.goto(src+'?inicio=1');
   await menu('duo19');
   if(!process.argv[2]){
     await menu('coop');await page.locator('#joinCode').waitFor();await menu('close')
   }
   await menu('config19');await menu('start19');await ready();
   assert.equal(page.frames().length,3);
   const layout=await page.evaluate(()=>QX.sala19.map(s=>[s.frame.offsetLeft,s.frame.offsetWidth,s.frame.offsetHeight,s.frame.contentDocument.querySelector('#use kbd').textContent]));
   assert.equal(layout[0][0],0);assert(layout[1][0]>=640);
   assert.equal(layout[0][2],layout[1][2]);assert(Math.abs(layout[0][1]-layout[1][1])<=1);
   assert.deepEqual(layout.map(row=>row[3]),['E','Enter']);
   await keys('e','Enter');
   assert.equal((await state()).phase,'live');
   const initial=await poses(),pressed=['s','ArrowDown','x','j'];
   for(const k of pressed)await page.keyboard.down(k);
   await frames(4);
   for(const k of pressed)await page.keyboard.up(k);
   const moved=await poses();
   assert(moved[0][2]<initial[0][2]&&moved[1][2]>initial[1][2]);
   assert(moved.every(([x,z],i)=>Math.hypot(x-initial[i][0],z-initial[i][1])>.01));
   await keys('F6','F1');
   assert(await page.evaluate(()=>QX.sala19[0].frame.offsetLeft>=640&&QX.sala19.every(s=>s.paused)));
   const t=(await state()).clock;
   await frames();assert.equal((await state()).clock,t);
   await keys('F1','F6');
   console.log('OK · Dúo, orientación, dos marcas de entrada, movimiento simultáneo, pausa y cambio de lados');
   await page.waitForFunction(()=>QX.sala19[0].input.shop.state.truck==='listo');
   // Colocar a los jugadores ante sus estaciones. Los paneles y los comandos
   // siguientes se accionan con la distribución física del teclado compartido.
   await page.evaluate(()=>{
     function aim(i,key,x,y,z){
       const seat=QX.sala19[i],k=seat.frame.contentWindow.QX.sitios[key];
       Object.assign(seat.sim.player,{x,y,z,yaw:Math.atan2(x-k.x,z-k.z),pitch:Math.atan2(k.y-y-1.62,Math.hypot(x-k.x,z-k.z))})
     }
     aim(0,'D1',17.86,0,5.61);aim(1,'pc',12.125,2.88,11.933)
   });
   await frames();await keys('e','Enter');
   assert.deepEqual(await panels(),['list','pc']);
   await keys('Enter','ArrowRight','ArrowDown','ArrowRight','ArrowRight');
   assert.deepEqual(Object.values((await state()).draft),['L1','L2']);
   await keys('Backspace','Escape');
   assert.deepEqual(await panels(),['','']);
   console.log('OK · Tablilla y PC simultáneos con dos celdas editadas desde J2');
   const before=await poses();
   await page.evaluate(()=>{pads.push({index:0,connected:true,axes:[-.85,.3,.97,-.51],buttons:Array.from({length:17},()=>({pressed:false,value:0}))})});
   await frames(4);
   await page.evaluate(()=>{pads[0].axes=[0,0,0,0];pads[0].buttons[1].pressed=true});
   await frames();assert.deepEqual(await panels(),['','info']);
   const after=await poses();
   assert.deepEqual(before[0],after[0]);
   assert(after[1][2]<before[1][2]&&after[1][3]>before[1][3]);
   await page.evaluate(()=>{pads.length=0});await frames();
   assert.deepEqual(await poses(),after);
   await keys('Backspace','F6','F1');
   await page.locator('[data-qp="exit"]').click();
   await page.locator('[data-qp="accept"]').click();
   await menu('begin');await page.locator('#desk03.modes').waitFor();
   await keys('Escape');await page.locator('#desk03.menu').waitFor();await menu('begin');
   await menu('duo19');await menu('config19');await menu('resume19');await ready();
   assert.deepEqual(await poses(),after);
   assert.deepEqual(Object.values((await state()).draft),['L1','L2']);
   assert(await page.evaluate(()=>QX.sala19[0].frame.offsetLeft>=640));
   assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
   console.log('OK · Control simulado, desconexión y reanudación del dúo en la misma pestaña')
 }finally{
   await browser?.close();server.close();fs.rmSync(tmp,{recursive:true,force:true})
 }
}
run().catch(e=>{console.error(e);process.exitCode=1});
