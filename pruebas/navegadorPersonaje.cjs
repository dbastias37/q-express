// Playwright. Sin argumentos ejecuta el servidor local. Acepta también el HTML autónomo.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
async function main(){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qx-personaje-'));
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
    const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:1,reducedMotion:'reduce'});
    const errores=[];
    p.on('pageerror',e=>{errores.push(e.message);console.error(e)});
    p.setDefaultTimeout(40000);
    const ficha=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('qx:personaje1')));
    const save=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('qx17:individual'))?.s);
    const pj=k=>p.locator('[data-pj="'+k+'"]');
    const menu=k=>p.locator('[data-c="'+k+'"]').first().tap();
    const nueva=async()=>{
      await p.goto(url+'?inicio=1&escala=.45');
      await p.waitForFunction(()=>!document.querySelector('#llegada'));
      await menu('solo');await menu('config16');await menu('start:1')
    };
    await nueva();
    const nombre=p.locator('#pjNombre');
    await nombre.fill('<x>');await pj('revisar').tap();
    assert.equal(await nombre.getAttribute('aria-invalid'),'true');
    await nombre.fill('Amelia   Díaz');
    await pj('valor:variante:3').tap();await pj('valor:gorro:4').tap();
    for(const [tab,items] of [['rostro',['base','ojos','cejas','boca']],['pelo',['peinado','barba']],['accesorios',['aros','lentes']]]){
      await pj(tab).tap();for(const campo of items)await pj('mas:'+campo).tap()
    }
    await pj('caminar').tap();assert.equal(await pj('caminar').getAttribute('aria-pressed'),'true');
    await pj('hablar').tap();await pj('gestos').tap();await pj('gesto:saludo').tap();
    await p.setViewportSize({width:844,height:390});await pj('girar+').tap();
    await pj('revisar').tap();assert.equal(await p.locator('#pjTitular').textContent(),'Amelia Díaz');
    assert.equal(await ficha(),null);assert.equal(await save(),undefined);
    await pj('editar').tap();await pj('pelo').tap();await pj('valor:tinte:10').tap();
    await pj('revisar').tap();await pj('aceptar').tap();
    const personal=await ficha();
    assert.equal(personal.nombre,'Amelia Díaz');assert.equal(personal.variante,3);
    assert.equal(personal.apariencia.gorro,4);assert.equal(personal.apariencia.tinte,10);
    assert.equal(personal.apariencia.ojos,1);assert.equal(personal.apariencia.pecas,0);
    await p.locator('#speech').waitFor();
    assert.equal(await p.locator('#pjActor').count(),0);
    const dialogo=await p.locator('.page09 .measure09').evaluateAll(els=>els.map(e=>e.dataset.paragraph).join(' '));
    for(const texto of ['Amelia Díaz','te necesitamos','primer día','primera ronda'])assert(dialogo.includes(texto));
    for(let i=0;i<10&&await p.locator('#next03').isVisible();i++)await p.keyboard.press('e');
    await menu('guideGo');await p.locator('.pauseQuick').waitFor();
    assert.equal(await p.locator('.qx-nombre span').textContent(),'Amelia Díaz');
    assert.equal(await save(),undefined);
    console.log('OK · Edición en ambos formatos móviles, confirmación, nombre, relato de Vero e inducción');
    await p.evaluate(()=>localStorage.setItem('qx3:soloRound11','1'));
    await p.setViewportSize({width:1050,height:650});await nueva();
    assert.equal(await nombre.inputValue(),'Amelia Díaz');
    await pj('revisar').click();await pj('aceptar').click();await menu('skip');
    await p.locator('.pauseQuick').waitFor();assert.deepEqual((await save()).players[0].trabajador22,personal);
    await nueva();await menu('replace');
    await nombre.fill('Borrador');await pj('revisar').click();await p.keyboard.press('Escape');await pj('volver').click();
    assert.deepEqual(await ficha(),personal);
    await p.keyboard.press('Escape');await menu('resume');await p.locator('.pauseQuick').waitFor();
    assert.equal(await p.locator('.qx-nombre span').textContent(),'Amelia Díaz');
    assert.deepEqual((await save()).players[0].trabajador22,personal);
    assert.deepEqual(errores,[]);
    console.log('OK · Día 1, preferencias, cancelar reemplazo y continuar sin repetir la creación')
  }finally{
    await browser?.close();server?.close();fs.rmSync(dir,{recursive:true,force:true})
  }
}
main().catch(e=>{console.error(e);process.exitCode=1});
