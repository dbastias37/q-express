// Playwright opcional. El primer argumento puede ser el HTML autónomo.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');

async function run(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-hud-'));
 const {server}=require('../servidor.cjs')({dir});
 let browser;
 try{
   await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
   const url=process.argv[2]?pathToFileURL(path.resolve(process.argv[2])).href:'http://127.0.0.1:'+server.address().port+'/';
   browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
   const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:.55,reducedMotion:'reduce'});
   page.setDefaultTimeout(90000);
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(url+'?dividida=hud&nivel=normal');
   await page.waitForFunction(()=>window.QX?.sala19?.every(s=>s.drawn&&s.keys)&&!document.getElementById('llegada'));

   const visibles=()=>page.evaluate(()=>QX.sala19.map(({frame})=>{
     const d=frame.contentDocument;
     return ['#vitals05.qx-personal canvas','#marcadorHUD .qx-reloj','#marcadorHUD .qx-prestigio'].map(sel=>{
       const el=d.querySelector(sel),r=el.getBoundingClientRect();
       return el.checkVisibility({checkVisibilityCSS:true,checkOpacity:true})&&r.width>0&&r.height>0&&
         r.top>=0&&r.left>=0&&r.right<=frame.clientWidth&&r.bottom<=frame.clientHeight
     })
   }));
   assert.deepEqual(await visibles(),[[true,true,true],[true,true,true]]);
   const distintos=await page.evaluate(()=>{
     window.fotosHUD=QX.sala19.map(({frame,input})=>{
       const d=frame.contentDocument,canvas=d.querySelector('#vitals05 canvas');
       const s=input.panel.turn,p=s.players[s.i];
       const nombre=s.facility?.names?.[s.i]||p.trabajador22.nombre;
       if(canvas.width!==192||canvas.height!==192||!canvas.getContext('2d').getImageData(96,96,1,1).data[3])
         throw Error('Retrato vacío o con resolución incorrecta');
       if(canvas.getAttribute('aria-label')!==nombre||d.querySelector('.qx-nombre b').textContent!==String(s.i+1).padStart(2,'0'))
         throw Error('El retrato no pertenece al jugador de esta vista');
       if(d.querySelector('.qx-hora b').textContent!=='07:00'||d.querySelector('.qx-prestigio b').textContent!==String(s.prestige))
         throw Error('Marcador inicial incorrecto');
       // Contar solo la escena de retrato, sin contar las cámaras normales del juego.
       const foto={canvas,pixeles:canvas.toDataURL(),calculos:0};
       const figuras=frame.contentWindow.QX.figuras22,prepare=figuras.prepare;
       figuras.prepare=function(scene,...args){
         if(scene.actores.length===1&&scene.actores[0].key==='colega')foto.calculos++;
         return prepare.call(this,scene,...args)
       };
       return foto
     });
     return fotosHUD[0].pixeles!==fotosHUD[1].pixeles
   });
   assert(distintos,'J1 y J2 tienen el mismo retrato');
   await page.keyboard.press('e');await page.keyboard.press('Enter');
   await page.waitForFunction(()=>QX.sala19.every(s=>s.input.panel.turn.phase==='live'));
   await page.keyboard.press('F6');
   await page.waitForFunction(()=>QX.sala19[0].frame.offsetLeft>QX.sala19[1].frame.offsetLeft);
   await page.keyboard.press('F1');await page.locator('#pausa').waitFor();
   assert.deepEqual(await visibles(),[[false,false,false],[false,false,false]]);
   await page.keyboard.press('F1');await page.locator('#pausa').waitFor({state:'hidden'});
   assert.deepEqual(await visibles(),[[true,true,true],[true,true,true]]);
   assert(await page.evaluate(()=>QX.sala19.every(({frame,input},i)=>{
     const foto=fotosHUD[i],canvas=frame.contentDocument.querySelector('#vitals05 canvas');
     frame.contentWindow.QX.retratoHUD(canvas,input.panel.turn);
     return foto.calculos===0&&foto.canvas===canvas&&foto.pixeles===canvas.toDataURL()
   })),'El mismo operario debería mantener su retrato al fichar, intercambiar lados y reanudar');
   assert.deepEqual(errors,[]);
   console.log('OK · Retratos personales de J1 y J2, caché, reloj, prestigio, cambio de lados y pausa')
 }finally{await browser?.close();server.close();fs.rmSync(dir,{recursive:true,force:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1});
