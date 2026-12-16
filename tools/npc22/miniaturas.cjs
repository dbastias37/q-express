// Con Playwright, después de node construir.mjs. No requiere un servidor.
'use strict';
const {chromium}=require('playwright');
const path=require('node:path'),fs=require('node:fs');
const dist=path.resolve(__dirname,'../../dist');

async function generar(){
  const browser=await chromium.launch({executablePath:process.env.QX_CHROMIUM||undefined,args:['--enable-unsafe-swiftshader']});
  try{
    const pagina=await browser.newPage();
    await pagina.setContent('<canvas style="width:800px;height:800px"></canvas><script>window.QX={}</script>');
    for(const nombre of ['catalogo22','apariencia','figuras22']){
      await pagina.addScriptTag({path:path.join(dist,'js',nombre+'.js')})
    }
    const imagen=await pagina.evaluate(()=>{
      const visor=document.querySelector('canvas'),motor=QX.figuras22.probador(visor);
      if(!motor)throw Error('Las miniaturas necesitan WebGL 2');
      const tira=document.createElement('canvas'),lado=160;
      tira.width=17*lado;tira.height=lado;
      const ctx=tira.getContext('2d');
      ctx.imageSmoothingQuality='high';
      for(let i=0;i<17;i++){
        const gorro=i>=10;
        const perfil=QX.apariencia.trabajador({peinado:27,gorro:gorro?i-10:0,variante:gorro?0:i});
        motor.dibujar(perfil,{walk:0,time:.6,mood:[.7,0,0]},gorro?-.53:-.21,gorro,2);
        // Un encuadre de torso y otro de rostro, con el mismo ángulo por serie.
        const n=visor.width,tam=n*(gorro?.84:.320);
        ctx.drawImage(visor,(n-tam)/2,n*(gorro?.065:.299),tam,tam,i*lado,0,lado,lado)
      }
      motor.cerrar();
      return tira.toDataURL('image/webp',.96)
    });
    if(!imagen.startsWith('data:image/webp;base64,'))throw Error('WebP no disponible');
    fs.writeFileSync(path.join(dist,'marca/prendas.webp'),Buffer.from(imagen.split(',')[1],'base64'))
  }finally{await browser.close()}
}
generar().catch(error=>{console.error(error);process.exitCode=1});
