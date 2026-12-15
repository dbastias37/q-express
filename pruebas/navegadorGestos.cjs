// Prueba opcional con Playwright. Admite un HTML autónomo como primer argumento.
'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
async function run(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-emotes-'));
 const {server}=require('../servidor.cjs')({dir});
 let browser;
 try{
   await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
   const url=process.argv[2]?pathToFileURL(path.resolve(process.argv[2])).href:'http://127.0.0.1:'+server.address().port+'/';
   browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
   const page=await browser.newPage({viewport:{width:980,height:580},deviceScaleFactor:.55,reducedMotion:'reduce'});
   page.setDefaultTimeout(60000);
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
     const pad={index:0,connected:true,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};
     window.pads=[pad];
     Object.defineProperty(navigator,'getGamepads',{value:()=>window.pads});
     window.setPad=(r3,x=0,y=0)=>{pad.buttons[11].pressed=r3;pad.axes=[0,0,x,y]};
     // Registrar los cuadros de ambas cámaras sin depender del rendimiento de WebGL.
     window.poses=new Set();
     const watch=()=>{
       const s=window.QXLocal19;
       if(s?.sim){
         const scene=s.sim.scene,other=scene.actores.find(a=>a.key==='colega');
         if(scene.emote)poses.add('yo:'+scene.emote.kind);
         if(other?.npc22?.emote)poses.add('otro:'+other.npc22.emote.kind)
       }
       requestAnimationFrame(watch)
     };
     requestAnimationFrame(watch)
   });
   await page.goto(url+'?dividida=gestos&nivel=normal');
   await page.waitForFunction(()=>window.QX?.sala19?.every(s=>s.drawn&&s.keys)&&!document.getElementById('llegada'));
   await page.evaluate(()=>QX.sala19.forEach(({sim},i)=>Object.assign(sim.player,{x:7.35,z:i?6:8.2,y:0,yaw:i?Math.PI:0,pitch:-.215})));
   const waitWheel=(i,k)=>page.waitForFunction(([id,key])=>{
     const s=QX.sala19[id],w=s.frame.contentDocument.getElementById('gestos');
     return key===null?w.hidden:!w.hidden&&w.dataset.choice===key
   },[i,k]);
   const waitPose=(i,pose)=>page.waitForFunction(([id,key])=>QX.sala19[id].frame.contentWindow.poses.has(key),[i,pose]);
   const mouse={button:'middle'};
   await page.mouse.move(245,309);
   await page.mouse.down(mouse);
   await page.mouse.move(245,196);
   await waitWheel(0,'saludo');
   await page.evaluate(()=>setPad(true,.6,.85));await waitWheel(1,'apuntar');
   await page.mouse.up(mouse);
   await page.evaluate(()=>setPad(false));
   await Promise.all([waitPose(0,'yo:saludo'),waitPose(0,'otro:apuntar'),waitPose(1,'yo:apuntar'),waitPose(1,'otro:saludo')]);
   assert.deepEqual(await page.evaluate(()=>QX.sala19.map(({sim})=>sim.player.yaw)),[0,Math.PI]);
   await page.waitForFunction(()=>QX.sala19.every(s=>!s.input.shop.state.emotes));
   await page.keyboard.press('Numpad0');await page.keyboard.press('l');await waitWheel(1,'saludo');
   await page.keyboard.press('Backspace');await waitWheel(1,null);
   await page.evaluate(()=>setPad(true,-.8,-.35));await waitWheel(1,'risa');
   await page.evaluate(()=>pads.length=0);await waitWheel(1,null);
   assert(!await page.evaluate(()=>QX.sala19[1].input.shop.state.emotes));
   await page.keyboard.press('F1');await page.mouse.click(245,309,mouse);await waitWheel(0,null);
   await page.keyboard.press('F1');
   console.log('OK · Dos ruedas independientes, mouse, R3 simulado, teclado numérico, pausa y desconexión');
   await page.goto(url+'?visita=0&modo=tour&sede=0&escala=.6');
   await page.waitForFunction(()=>document.querySelector('#staff')&&!document.getElementById('llegada'));
   await page.mouse.click(490,290);
   await page.waitForFunction(()=>document.pointerLockElement===document.getElementById('room'));
   await page.mouse.down(mouse);
   await page.mouse.wheel(0,-80);
   await page.waitForSelector('#gestos[data-choice="risa"]:visible');
   await page.mouse.up(mouse);
   assert(await page.evaluate(()=>document.pointerLockElement===document.getElementById('room')));
   await page.waitForTimeout(2900);
   await page.evaluate(()=>setPad(true,-.6,.85));await page.waitForSelector('#gestos[data-choice="estres"]:visible');
   await page.evaluate(()=>setPad(false));await page.waitForSelector('#gestos',{state:'hidden'});
   assert.deepEqual(errors,[]);
   console.log('OK · Clic central con puntero bloqueado, giro de rueda y R3 en individual')
 }finally{await browser?.close();server.close();fs.rmSync(dir,{recursive:true,force:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1});
