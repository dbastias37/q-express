// Playwright opcional. El primer argumento puede ser el HTML autónomo.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');

// Usar la misma jornada y sus cámaras. La muestra nunca debe escribir en ella.
async function escalas(p,tactil){
 const qp=k=>p.locator('[data-qp="'+k+'"]');
 const elegir=k=>tactil?qp(k).tap():qp(k).click();
 const abrir=async()=>{
   if(tactil)await p.locator('#quick [data-c="pause"]').tap();else await p.keyboard.press('F1');
   await elegir('interface');await elegir('hud')
 };
 const config=()=>p.evaluate(()=>({...QX.ajustes.ui.hud}));
 const antes=await config();
 await abrir();
 const muestra=p.frameLocator('.qp-view iframe');
 await muestra.locator('#vitals05 canvas').waitFor();
 if(!tactil){
   await p.keyboard.press('ArrowRight');
   assert.equal(await qp('player').inputValue(),'105');
   await p.keyboard.press('Escape');assert(await qp('hud').isVisible());
   await elegir('hud');assert.equal(await qp('player').inputValue(),'100')
 }else{
   const slider=await qp('action').boundingBox();
   await p.touchscreen.tap(slider.x+slider.width-3,slider.y+slider.height/2);
   assert.equal(await qp('action').inputValue(),'150');
   assert.equal(await p.locator('.qp-caption-hud strong').textContent(),'Acciones y carga');
   await elegir('resetHud')
 }
 const parts={player:'#vitals05',shift:'#jornadaHUD',clock:'.qx-reloj',target:'#point04',action:'#use',coach:'#tip03',notice:'#toast',reward:'.qx-premio'};
 for(const [key,selector] of Object.entries(parts)){
   const slider=qp(key),sample=muestra.locator(selector);
   await slider.focus();
   const medir=()=>sample.evaluate(el=>{
     const r=el.getBoundingClientRect();
     if(!r.width||!r.height||Math.abs(r.left+r.width/2-innerWidth/2)>innerWidth*.2)
       throw Error('Muestra fuera del recuadro '+el.id);
     return parseFloat(getComputedStyle(el).fontSize)
   });
   const inicial=await medir();
   await slider.evaluate(el=>{el.value=150;el.dispatchEvent(new Event('input',{bubbles:true}))});
   assert(await medir()>inicial*1.4,'Escala de '+key);
   assert.equal(await p.locator('.qp-caption-hud output').textContent(),'150%')
 }
 assert.deepEqual(await config(),antes);
 await elegir('saveHud');
 assert(await qp('play').isVisible());
 assert.equal(await p.locator('.qp-preview iframe').count(),0);
 const guardado=await config();
 assert(Object.values(guardado).every(n=>n===150));
 await elegir('interface');await elegir('hud');await elegir('resetHud');
 assert.equal(await qp('player').inputValue(),'100');
 await elegir('back');await elegir('back');await elegir('play');
 assert.deepEqual(await config(),guardado);
 if(tactil){
   for(const viewport of [{width:390,height:844},{width:667,height:375},{width:844,height:390}]){
     await p.setViewportSize(viewport);
     await p.waitForFunction(()=>{
       const box=s=>document.querySelector(s).getBoundingClientRect();
       const aparte=(a,b)=>a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom;
       return aparte(box('#use'),box('#vitals05'))&&aparte(box('#quick'),box('.qx-reloj'))&&aparte(box('#staff'),box('#quick'))
     },null,{timeout:8000})
   }
   await p.setViewportSize({width:390,height:844})
 }else{
   await p.reload();
   await p.waitForFunction(()=>document.querySelector('#staff')?.offsetWidth&&!document.getElementById('llegada'));
   assert.deepEqual(await config(),guardado);
   assert.equal(await p.locator('#game').evaluate(g=>g.style.getPropertyValue('--hud-player')),'1.5')
 }
 await abrir();await elegir('resetHud');await elegir('saveHud');await elegir('play');
 assert.deepEqual(await config(),antes);
 console.log('OK · Ocho muestras, borrador, cancelar, guardar y volver, restablecer y '+(tactil?'tacto en las dos orientaciones':'persistencia tras recargar'))
}

async function jornada(browser,url,tactil){
 const viewport=tactil?{width:390,height:844}:{width:1280,height:720};
 const p=await browser.newPage({viewport,hasTouch:tactil,isMobile:tactil,reducedMotion:'reduce'});
 const errores=[];
 p.on('pageerror',e=>errores.push(e.message));
 p.setDefaultTimeout(90000);
 try{
   await p.goto(url+'?visita=0&modo=full&escala=0.5');
   await p.waitForFunction(()=>document.querySelector('#staff')?.offsetWidth&&!document.getElementById('llegada'));
   const q=p.locator('#staff'),menu=p.locator('#line03'),reviews=menu.locator('[data-c="reviews"]');
   assert.match(await q.innerText(),/Cordillera · Día 1 de 7 · 1 jugador[\s\S]*1.er piso[\s\S]*Normal[\s\S]*Cerrado/);
   assert.equal(await menu.isVisible(),false);
   assert.equal(await p.locator('#quick').count(),Number(tactil));
   await escalas(p,tactil);
   if(tactil){
     await q.tap();
     for(const viewport of [{width:390,height:844},{width:667,height:375}]){
       await p.setViewportSize(viewport);
       await p.waitForFunction(()=>{
         const b=s=>document.querySelector(s).getBoundingClientRect();
         const m=b('#line03'),a=b('#quick');
         return m.height>0&&m.bottom<=innerHeight&&m.right<=innerWidth&&(m.top>=a.bottom||m.right<=a.left)
       });
       for(const cmd of ['reviews','pause','manual','hints'])assert(await p.locator('#quick [data-c="'+cmd+'"]').isVisible());
     }
     await reviews.tap()
   }else{
     assert(await p.evaluate(()=>['#staff','.qx-sueldo','#point04','#use'].every(sel=>
       getComputedStyle(document.querySelector(sel)).fontFamily.includes('QXCond'))));
     const tecla=k=>p.keyboard.press(k);
     await tecla('ArrowDown');assert.equal(await menu.locator('[aria-current]').getAttribute('data-c'),'info');
     assert.match(await menu.innerText(),/Rendimiento/);
     await tecla('ArrowDown');assert.equal(await reviews.getAttribute('aria-current'),'true');
     await tecla('ArrowUp');await tecla('ArrowUp');assert.equal(await menu.isVisible(),false);
     await tecla('Shift+ArrowDown');assert.equal(await menu.isVisible(),false);
     await tecla('ArrowDown');await tecla('ArrowDown');await tecla('Enter')
   }
   await p.locator('.phone10').waitFor();
   assert(!await menu.isVisible());
   assert.deepEqual(errores,[]);
   console.log('OK · Cabecera completa, jornada y celular de reseñas en '+(tactil?'táctil vertical y horizontal':'PC'))
 }finally{await p.close()}
}
async function run(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-hud-'));
 const {server}=require('../servidor.cjs')({dir});
 let browser;
 try{
   await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
   const url=process.argv[2]?pathToFileURL(path.resolve(process.argv[2])).href:'http://127.0.0.1:'+server.address().port+'/';
   browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
   await jornada(browser,url,false);
   await jornada(browser,url,true);
   const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:.55,reducedMotion:'reduce'});
   page.setDefaultTimeout(90000);
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(url+'?dividida=hud&nivel=normal');
   await page.waitForFunction(()=>window.QX?.sala19?.every(s=>s.drawn&&s.keys)&&!document.getElementById('llegada'));

   const visibles=()=>page.evaluate(()=>QX.sala19.map(({frame})=>{
     const d=frame.contentDocument;
     return ['#vitals05.qx-personal canvas','#marcadorHUD .qx-reloj','#jornadaHUD #staff'].map(sel=>{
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
       if(d.querySelector('.qx-hora b').textContent!=='07:00'||!d.querySelector('#line03').hidden||d.querySelector('#quick')||
          !d.querySelector('#staff').textContent.includes('J'+(s.i+1)))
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
   const menus=()=>page.evaluate(()=>QX.sala19.map(({frame,input})=>{
     const d=frame.contentDocument;
     if(d.querySelector('#line03').hidden)return input.panel.mode;
     if(d.querySelector('.qx-prestigio').textContent!==input.panel.turn.prestige+' Prestigio')
       throw Error('Prestigio de la sucursal incorrecto');
     return 'menu:'+d.querySelector('#line03 [aria-current]')?.dataset.c
   }));
   await page.keyboard.press('v');assert.deepEqual(await menus(),['menu:info','']);
   await page.keyboard.press('k');assert.deepEqual(await menus(),['menu:info','menu:info']);
   await page.keyboard.press('v');assert.deepEqual(await menus(),['menu:reviews','menu:info']);
   await page.keyboard.press('e');assert.deepEqual(await menus(),['reviews','menu:info']);
   await page.keyboard.press('Escape');assert.deepEqual(await menus(),['','menu:info']);
   await page.keyboard.press('k');await page.keyboard.press('Enter');
   assert.deepEqual(await menus(),['','reviews']);
   await page.keyboard.press('Backspace');assert.deepEqual(await menus(),['','']);
   await page.keyboard.press('e');await page.keyboard.press('Enter');
   await page.waitForFunction(()=>QX.sala19.every(s=>s.input.panel.turn.phase==='live'));
   await page.keyboard.press('F6');
   await page.waitForFunction(()=>QX.sala19[0].frame.offsetLeft>QX.sala19[1].frame.offsetLeft);
   await page.keyboard.press('F1');await page.locator('#pausa').waitFor();
   assert.deepEqual(await visibles(),[[false,false,false],[false,false,false]]);
   for(const cmd of ['interface','hud'])await page.locator('[data-qp="'+cmd+'"]').click();
   await page.keyboard.press('ArrowRight');await page.keyboard.press('Enter');
   assert.deepEqual(await page.evaluate(()=>QX.sala19.map(({frame})=>{
     const g=frame.contentDocument.querySelector('#game');
     return [g.style.getPropertyValue('--hud-player'),g.style.getPropertyValue('--hud-clock')]
   })),[['1.05','1'],['1.05','1']]);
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
