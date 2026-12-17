// Dos perfiles independientes, HTTP + WebSocket real y un host temporal.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {chromium}=require('playwright'),crypto=require('node:crypto');
const servicio=require('../servidor.cjs'),{relay,dial}=require('../tools/enlace.cjs');
const {setTimeout:delay}=require('node:timers/promises');
const listen=app=>new Promise(resolve=>app.server.listen(0,'127.0.0.1',()=>resolve('http://127.0.0.1:'+app.server.address().port+'/')));
(async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-dos-')),errors=[];
 const pair=crypto.generateKeyPairSync('ed25519',{publicKeyEncoding:{format:'pem',type:'spki'},privateKeyEncoding:{format:'pem',type:'pkcs8'}});
 const host=servicio({dir}),remote=relay(pair.publicKey),web=servicio({dir:path.join(dir,'web'),remote});
 let browser,link,a,b;
 try{
   const home=await listen(host),url=await listen(web);
   link=dial({url,privateKey:pair.privateKey,api:host.api});
   browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
   async function player(where){
     const p=await browser.newPage({viewport:{width:940,height:620},deviceScaleFactor:.42,reducedMotion:'reduce'});
     p.setDefaultTimeout(50000);
     let observed='';
     p.on('request',r=>{if(!r.url().endsWith('/sala'))return;
       const b=r.postDataJSON(),k=[b.type,b.pause,b.restart,b.steps?.length,b.attempt].join('/');
       if(k!==observed){console.log(where===home?'J1':'J2',k);observed=k}
     });
     p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
     p.on('response',r=>{if(r.status()>=400)console.log(r.url(),r.status())});
     await p.addInitScript(()=>{
       window.paints=0;
       for(const gl of [WebGLRenderingContext,WebGL2RenderingContext]){
         const orig=gl.prototype.clear;
         gl.prototype.clear=function(...args){if(this.canvas.id==='room')window.paints++;return orig.apply(this,args)}
       }
     });
     await p.goto(where+'?inicio=1&escala=.35&fps=30');
     await p.waitForFunction(()=>!document.getElementById('llegada')&&document.body.classList.contains('mission'));
     const menu=id=>p.locator('[data-c="'+id+'"]').first().click();
     await menu('duo19');await menu('coop');await p.locator('#joinCode').waitFor();
     return {p,menu,cmd:id=>p.locator('[data-qp="'+id+'"]').click(),pause:()=>p.keyboard.press('F1')}
   }
   a=await player(home);
   await a.menu('create');await a.p.locator('[data-c="enterRoom"]').first().waitFor();
   const code=new URL(a.p.url()).searchParams.get('sala');
   const room=host.rooms.get(code);assert(room);
   await a.menu('enterRoom');console.log('J1 dentro');
   b=await player(url);
   await b.p.locator('#joinCode').fill(code);await b.menu('join');await b.menu('enterRoom');
   console.log('J2 dentro');assert.equal(web.rooms.size,0);assert.equal(host.rooms.size,1);
   for(const {p} of [a,b])await p.waitForFunction(()=>!document.getElementById('llegada'));
   await a.pause();await a.p.locator('#pausa').waitFor();
   const before=await a.p.evaluate(()=>paints);
   await a.cmd('restart');await a.cmd('accept');
   await delay(1000);assert.equal(room.game.state.attempt,1);
   await b.p.locator('.network03').filter({hasText:'Ambos deben pulsar OK'}).waitFor();
   await delay(550);
   const after=await a.p.evaluate(()=>paints);
   console.log('Dibujos del mundo durante la pausa',after-before);
   assert(after>before);assert.equal(room.game.state.attempt,1);
   await b.pause();await b.cmd('accept');
   for(const {p} of [a,b])await p.locator('#pausa').waitFor({state:'hidden'});
   assert.equal(room.game.state.attempt,2);
   assert.deepEqual(errors,[]);
   console.log('OK · Dos navegadores, aviso del compañero, imagen activa, consenso y cierre de ambos menús')
 }catch(e){
   for(const client of [a,b])if(client)console.error((await client.p.locator('body').innerText({timeout:3000}).catch(()=>'' )).slice(-420));
   throw e
 }finally{
   await browser?.close();link?.stop();remote.stop();host.server.close();web.server.close();fs.rmSync(dir,{recursive:true,force:true})
 }
})().catch(e=>{console.error(e);process.exitCode=1})
