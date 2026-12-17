// Playwright opcional. Control estándar simulado y guardado en un perfil temporal.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {chromium}=require('playwright');
const tracks=require('./pistas.cjs'),total=String(tracks.length).padStart(2,'0');
async function run(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-pausa-'));
 const {server}=require('../servidor.cjs')({dir});
 let browser;
 try{
   await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
   const url='http://127.0.0.1:'+server.address().port+'/';
   browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
   const p=await browser.newPage({viewport:{width:1024,height:660},deviceScaleFactor:.65,reducedMotion:'reduce'});
   const errors=[];
   p.setDefaultTimeout(45000);
   p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
   await p.addInitScript(()=>{
     window.pads=[];
     Object.defineProperty(navigator,'getGamepads',{value:()=>window.pads});
     localStorage.setItem('qx3:soloRound11','1')
   });
   const key=code=>p.keyboard.press(code),qp=cmd=>p.locator('[data-qp="'+cmd+'"]');
   const click=cmd=>qp(cmd).click(),menu=cmd=>p.locator('[data-c="'+cmd+'"]').first().click();
   const visible=()=>p.locator('#pausa').isVisible();
   const ready=()=>p.waitForFunction(()=>!document.getElementById('llegada')&&document.body.classList.contains('mission'));
   const frames=()=>p.evaluate(async()=>{for(let i=0;i<3;i++)await new Promise(requestAnimationFrame)});
   const save=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('qx17:individual')).s);
   const press=async n=>{
     await p.evaluate(n=>pads[0].buttons[n].pressed=true,n);await frames();
     await p.evaluate(n=>pads[0].buttons[n].pressed=false,n);await frames()
   };
   await p.goto(url+'?inicio=1&escala=.45');await ready();
   await menu('single');await menu('solo');await menu('config16');await menu('start:1');
   await p.locator('[data-pj="revisar"]').click();await p.locator('[data-pj="aceptar"]').click();
   await menu('skip');await p.locator('.qx-personal').waitFor();
   await frames();await key('Escape');await p.locator('#pausa').waitFor();
   assert.equal(await qp('play').evaluate(b=>b.classList.contains('qp-on')),true);
   await qp('controls').hover();assert(await qp('controls').evaluate(b=>b.classList.contains('qp-on')));
   await click('controls');await key('ArrowRight');await key('ArrowDown');await key('ArrowLeft');
   assert.equal(await qp('mouse').inputValue(),'105');assert.equal(await qp('stick').inputValue(),'95');
   await click('solo');await click('bind-KeyE');await key('k');
   assert.equal(await qp('bind-KeyE').locator('b').innerText(),'K');
   await key('Escape');await key('Escape');await click('sound');
   await click('prevSong');assert.equal(await p.locator('.qp-song strong').innerText(),tracks.at(-1)[1]);
   assert.equal(await p.locator('.qp-song small').innerText(),'PISTA '+total+' / '+total);
   await click('nextSong');assert.equal(await p.locator('.qp-song strong').innerText(),'Sol de cordillera');
   await click('nextSong');assert.equal(await p.locator('.qp-song strong').innerText(),'Bruma del puerto');
   for(const k of ['master','music','effects','alerts']){
     await qp(k).focus();await key('ArrowLeft');assert.equal(await qp(k).inputValue(),'95')
   }
   await click('mute');assert.equal(await qp('mute').innerText(),'Activar sonido');await click('mute');
   await click('back');await click('play');await frames();
   await key('e');assert.equal((await save()).phase,'prep');
   await key('k');await frames();assert.equal((await save()).phase,'live');
   await key('F1');assert(await visible());const s=await save();
   await p.waitForTimeout(1650);assert.equal((await save()).clock,s.clock);
   await click('restart');await click('back');assert.equal((await save()).attempt,s.attempt);
   await click('restart');await click('accept');await frames();
   const after=await save();
   assert.equal(after.phase,'prep');assert.equal(after.attempt,s.attempt+1);
   assert.equal(after.players[0].life.balance,s.players[0].life.balance);assert(!await visible());
   console.log('OK · Una jornada real, mouse, teclado, audio, pausa, cancelar y reiniciar sin duplicar sueldo');
   await p.reload();await ready();
   assert.deepEqual(await p.evaluate(()=>[QX.ajustes.code('solo','KeyK'),QX.ajustes.levels.mouse,QX.ajustes.levels.music,localStorage.getItem('qx3:track')]),['KeyE',105,95,'1']);
   await menu('begin');await menu('single');await menu('solo');await menu('resume');
   await p.locator('.qx-personal').waitFor();await frames();
   await p.evaluate(()=>pads.push({connected:true,index:0,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))}));
   await frames();await press(9);assert(await visible());
   await press(13);await press(0);assert(await qp('mouse').isVisible());
   await click('pad');await click('bind-KeyE');await press(3);
   assert.equal(await qp('bind-KeyE').locator('b').innerText(),'Y / △');
   await press(1);await press(1);await press(9);assert(!await visible());
   // El último clic fue en el papel. Al recuperar el puntero la mirada
   // debe seguir en el lector de huellas, sin desviarse hacia la puerta.
   assert.match(await p.locator('#use').innerText(),/Marcar entrada/);
   await press(3);
   assert.equal((await save()).phase,'live');
   await press(9);await click('exit');await click('accept');
   await p.locator('[data-c="begin"]').waitFor();assert.deepEqual(errors,[]);
   console.log('OK · Guardado tras recargar, mando, Start, cruceta, reasignación, fichaje y vuelta a la portada')
 }finally{await browser?.close();server.close();fs.rmSync(dir,{recursive:true,force:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1});
