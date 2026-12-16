// Playwright opcional. Sin argumentos prueba Node, con Q-Express.html prueba sin conexión.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const album=require('./pistas.cjs');
const tracks=album.map(([name])=>name),titles=album.map(([,title])=>title);
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-musica-'));
async function run(){
 let browser,server,url;
 try{
   if(process.argv[2])url=pathToFileURL(path.resolve(process.argv[2])).href;
   else{
     ({server}=require('../servidor.cjs')({dir}));
     await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
     url='http://127.0.0.1:'+server.address().port+'/';
     for(const track of [...tracks,'invierno']){
       const name='audio/'+track+'.ogg',bytes=fs.readFileSync('dist/'+name);
       const range=await fetch(url+name,{headers:{Range:'bytes=-32'}});
       assert.equal(range.status,206);assert.equal(range.headers.get('content-type'),'audio/ogg');
       assert(Buffer.from(await range.arrayBuffer()).equals(bytes.subarray(-32)));
       const bad=await fetch(url+name,{headers:{Range:'bytes='+bytes.length+'-'}});
       assert.equal(bad.status,416)
     }
   }
   browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
   const p=await browser.newPage({viewport:{width:960,height:600},deviceScaleFactor:.6,reducedMotion:'reduce'});
   const errors=[],requests=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('request',r=>{if(r.url().endsWith('.ogg'))requests.push(r.url())});
   await p.addInitScript(()=>{
     const proto=AudioContext.prototype,source=proto.createMediaElementSource;
     window.sources=0;
     const NativeAudio=window.Audio;
     window.Audio=class extends NativeAudio{
       play(){
         if(this.getAttribute('src')?.endsWith('.ogg')||this.getAttribute('src')?.startsWith('data:audio/ogg')){
           window.track=this
         }
         return super.play()
       }
     };
     proto.createMediaElementSource=function(audio){
       window.sources++;
       const node=source.call(this,audio),meter=this.createAnalyser();
       node.connect(meter);
       const samples=new Float32Array(meter.fftSize);

       window.hasSignal=()=>{
         meter.getFloatTimeDomainData(samples);
         return samples.some(v=>Math.abs(v)>.00001)
       };
       return node
     }
   });
   const click=c=>p.locator('[data-c="'+c+'"]').first().click();
   await p.goto(url+'?inicio=1&escala=.45');
   await p.waitForFunction(()=>!document.getElementById('llegada'));
   await click('settings');await click('audio');await click('songs');
   for(const [i,id] of tracks.entries()){
     if(i&&i!==1)await click('nextSong');
     await p.waitForFunction(name=>window.track&&!track.paused&&track.currentTime>.2&&
       Number.isFinite(track.duration)&&track.getAttribute('src')===(window.PACK?.[name]||name)&&
       (window.hasSignal?hasSignal():track.volume>0&&track.volume<.25&&track.readyState>=3),
       'audio/'+id+'.ogg');
     assert.equal(await p.locator('.rows .copy').innerText(),titles[i]);
     console.log('OK ·',id,await p.evaluate(()=>track.duration),'s');
     if(!i){
       await click('musicOn');
       const at=await p.evaluate(()=>track.currentTime);
       assert(await p.evaluate(()=>track.paused));
       await click('musicOn');
       await p.waitForFunction(at=>!track.paused&&track.currentTime>at,at);
       // Saltar al silencio conocido y comprobar el avance sin esperar tres minutos.
       await p.evaluate(()=>{track.currentTime=167})
     }
   }
   await click('nextSong');
   await p.waitForFunction(()=>!track.paused&&track.currentTime>.2&&
     track.getAttribute('src')===(window.PACK?.['audio/sol.ogg']||'audio/sol.ogg'));
   assert.equal(await p.locator('.rows .copy').innerText(),titles[0]);
   await click('prevSong');
   await p.waitForFunction(()=>!track.paused&&track.currentTime>.2&&(!window.hasSignal||hasSignal()));
   const direct=await p.evaluate(()=>location.protocol==='file:'&&track.getAttribute('src').endsWith('.ogg'));
   assert.equal(await p.evaluate(()=>window.sources),direct?0:1);
   if(await p.evaluate(()=>window.PACK?.['audio/sol.ogg']?.startsWith('data:')))assert.deepEqual(requests,[]);
   else assert.equal(new Set(requests).size,tracks.length);
   assert.equal(await p.locator('.rows .copy').innerText(),titles.at(-1));
   await p.goto(url+'?final=prueba');
   await p.locator('#iniciar17').click();
   await p.waitForFunction(()=>window.track&&!track.paused&&track.currentTime>.1&&
     track.getAttribute('src')===(window.PACK?.['audio/invierno.ogg']||'audio/invierno.ogg'));
   assert(Math.abs(await p.evaluate(()=>track.duration)-136)<.1);
   assert.deepEqual(errors,[]);
   console.log('OK · Pausa, reanudación, avance automático, vuelta al inicio y epílogo OGG')
 }finally{await browser?.close();server?.close();fs.rmSync(dir,{recursive:true,force:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1});
