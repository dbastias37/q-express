// La guía se prueba con el HTML autónomo, sin red, en la jornada de ensayo.
// El arnés observa las referencias del jugador local. No modifica la partida.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
   const errors=[],page=await browser.newPage({viewport:{width:960,height:600},reducedMotion:'reduce'});
   page.setDefaultTimeout(90000);
   page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
     // La caché local puede resolver los recursos antes de DOMContentLoaded.
     Object.defineProperty(window,'QX',{configurable:true,set(q){
       Object.defineProperty(window,'QX',{value:q,configurable:true,writable:true});
       Object.defineProperty(q,'controles19',{configurable:true,set(controls){
         const router=controls.router;
         controls.router=opts=>{window.seat=opts.seats[0];return router(opts)};
         Object.defineProperty(q,'controles19',{value:controls,configurable:true,writable:true})
       }})
     }})
   });
   const src=pathToFileURL(path.resolve(process.argv[2]||'Q-Express.html')).href;
   await page.goto(src+'?visita=2&modo=full&escala=0.5');
   await page.waitForFunction(()=>window.seat?.input.panel.turn&&!document.getElementById('llegada'));
   const key=k=>page.keyboard.press(k),wait=f=>page.waitForFunction(f);
   const aim=(name,x,y,z)=>page.evaluate(([name,x,y,z])=>{
     const p=seat.sim.player,m=QX.sitios[name];
     z??=m.z;
     Object.assign(p,{x,y,z,yaw:Math.atan2(x-m.x,z-m.z),pitch:Math.atan2(m.y-y-1.62,Math.hypot(x-m.x,z-m.z))})
   },[name,x,y,z]);
   const click=cmd=>page.locator('[data-c^="'+cmd+'"]').first().click();
   const visible=()=>wait(()=>document.querySelector('.guiaD1>div')?.style.visibility==='visible');
   const lower=async()=>{
     await key('t');
     await wait(()=>!seat.input.panel.active&&seat.sim.scene.actores.find(a=>a.key==='guiaMano').visible);
   };
   await key('t');assert.equal(await page.evaluate(()=>seat.input.panel.mode),'');
   await aim('ficha',4.49,0,5.55);await key('e');
   await wait(()=>seat.input.panel.turn.truck==='listo');
   await aim('D1',17.86,0,5.61);await key('e');await visible();
   assert.equal(await page.locator('#desk03 .card03').count(),0);
   assert.equal(await page.locator('[data-c^="mark:"]').count(),18);
   await click('mark:');
   await wait(()=>seat.input.panel.turn.rows[0].mark==='Conforme');
   await page.mouse.move(0,0);await key('PageDown');
   await wait(()=>document.querySelectorAll('[data-c^="mark:"]').length===6);
   await key('ArrowRight');await key('ArrowRight');await key('e');
   await wait(()=>seat.input.panel.turn.rows[6].mark==='Revisar');
   await click('annexD1');await click('annexD1');await lower();
   await key('e');await visible();await click('boardPut');
   await wait(()=>seat.input.panel.turn.boardOwner===null&&seat.sim.scene.actores.find(a=>a.key==='tablilla').visible);
   assert.equal(await page.evaluate(()=>seat.input.panel.turn.delivered),false);
   await key('e');await visible();await lower();
   await aim('b0',17.51,2.88);await key('e');
   await wait(()=>seat.input.panel.turn.boxes.some(b=>b.loc==='b0'));
   await key('e');await wait(()=>seat.input.panel.turn.boxes.some(b=>b.loc==='mano0'));
   await wait(()=>seat.sim.scene.actores.find(a=>a.key==='primera1').visible);
   await key('t');await visible();
   const state=await page.evaluate(()=>{
     const s=seat.input.panel.turn,a=Object.fromEntries(seat.sim.scene.actores.map(o=>[o.key,o.visible]));
     return [s.boardOwner,s.rows[0].mark,s.rows[6].mark,a.tablilla,a.guiaMano,a.primera1,a['primera-1'],s.boxes.some(b=>b.loc==='mano0')]
   });
   assert.deepEqual(state,[0,'Conforme','Revisar',false,true,true,false,true]);
   await lower();
   assert.deepEqual(errors,[]);
   console.log('OK · Retiro físico, dos hojas, tinta, anexo, devolución D1 y guía con caja en otra mano')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
