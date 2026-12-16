// El probador usa la misma persona articulada que la sucursal. El reloj,
// el gesto y el giro pertenecen al menú y no avanzan la simulación.
import * as T from 'three';
import {cliente} from './persona.js';
import {v, TAU, mix} from './forma.js';

function plataforma(escena) {
  const radio=.765;
  function pieza(geo,material,y) {
    const m=new T.Mesh(geo,material);
    m.position.y=y;
    escena.add(m);
    return m
  }
  const borde=new T.MeshStandardMaterial({color:0x96adaa,roughness:.65});
  const tapa=new T.MeshStandardMaterial({color:0xbaccca,roughness:.86});
  pieza(new T.CylinderGeometry(radio,radio-.013,.045,144),borde,-.029);
  pieza(new T.CylinderGeometry(radio-.005,radio,.014,144),tapa,-.009).receiveShadow=true;
  for(const [r1,r2,color] of [[.064,.061,0xb1c9c2],[.04,.0385,0xbee0d3]]) {
    pieza(new T.RingGeometry(radio-r1,radio-r2,144),new T.MeshBasicMaterial({color}),-.0017).rotation.x=-Math.PI/2
  }
  const rayas=new T.InstancedMesh(new T.BoxGeometry(.0025,.0004,.014),new T.MeshBasicMaterial({color:0x94b5ae}),96);
  for(let i=0;i<96;i++) {
    const a=i*TAU/96;
    const m=new T.Matrix4().makeRotationY(a);
    if(i%8===0)m.scale(v(1,1,1.85));
    m.setPosition((radio-.05)*Math.sin(a),-.0013,(radio-.05)*Math.cos(a));
    rayas.setMatrixAt(i,m)
  }
  escena.add(rayas);

  // El contacto de los pies sigue los tobillos en el espacio de la escena,
  // incluso cuando se gira al operador mientras está caminando.
  const lienzo=document.createElement('canvas');
  lienzo.width=lienzo.height=128;
  const ctx=lienzo.getContext('2d'),degradado=ctx.createRadialGradient(64,64,0,64,64,64);
  for(const [r,a] of [[0,1],[.25,.84],[.48,.45],[.75,.11],[1,0]])degradado.addColorStop(r,'rgba(255,255,255,'+a+')');
  ctx.fillStyle=degradado;ctx.fillRect(0,0,128,128);
  const mapa=new T.CanvasTexture(lienzo);
  function sombra(ancho,largo,y,opacidad) {
    const mat=new T.MeshBasicMaterial({color:0x113637,transparent:true,opacity:opacidad,map:mapa,depthWrite:false});
    const m=pieza(new T.PlaneGeometry(ancho,largo),mat,y);
    m.rotation.x=-Math.PI/2;
    return m
  }
  sombra(2.1,1.45,-.058,.28);
  sombra(1.6,1.06,-.0006,.15);
  const pies=[0,1].map(()=>sombra(.37,.54,.0009,.44));
  return {
    actualizar(rig) {
      pies.forEach((m,i)=>{
        const tobillo=rig.sides[i].ankle;
        const alto=Math.max(0,tobillo.position.y-.096);
        m.position.set(0,0,.035).applyMatrix4(tobillo.matrixWorld);
        m.position.y=.0009;
        m.rotation.set(-Math.PI/2,rig.root.rotation.y,0,'YXZ');
        m.material.opacity=.44*Math.exp(-alto*13);
        m.scale.set(1+alto*2,1+alto*1.7,1)
      })
    },
    cerrar(){mapa.dispose()}
  }
}

function luces(escena,resolucion) {
  const cielo=new T.HemisphereLight(0xf0f9ff,0xffe4d0,1.59);
  const principal=new T.DirectionalLight(0xfff2df,2.64);
  const trasera=new T.DirectionalLight(0xffe4ba,2.62);
  const relleno=new T.DirectionalLight(0xdceeff,.49);
  escena.add(cielo,principal,trasera,relleno);
  // Direcciones fijas del estudio, azimut −37° y elevación 42°.
  principal.position.set(-.447,.669,.593);
  trasera.position.set(.722,.7,-1.006);
  relleno.position.set(.799,.4,.602);
  const foco=principal.target;
  foco.position.y=.97;
  escena.add(foco);
  for(const luz of [principal,trasera,relleno]){
    luz.target=foco;
    luz.position.multiplyScalar(5).add(foco.position)
  }
  principal.castShadow=true;
  const sombra=principal.shadow;
  sombra.mapSize.set(resolucion,resolucion);
  sombra.normalBias=.003;sombra.bias=-.00014;sombra.intensity=.78;
  Object.assign(sombra.camera,{left:-1.32,right:1.32,top:1.32,bottom:-1.32,near:.01,far:10.7});
  sombra.camera.updateProjectionMatrix();
  return sombra
}

export function probador(canvas) {
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'});
  if(!gl)return null;
  const motor=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  motor.setClearColor(0,0);
  motor.shadowMap.enabled=true;
  motor.shadowMap.type=T.PCFSoftShadowMap;
  const escena=new T.Scene(),camara=new T.OrthographicCamera(-1,1,1,-1,2.1,7.9);
  const base=plataforma(escena),sombra=luces(escena,canvas.clientHeight<460?512:1024);
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.82});
  let anterior,rig,zoom,ancho,alto;

  function retirar() {
    if(!rig)return;
    escena.remove(rig.root);
    rig.root.traverse(m=>{if(m.isMesh)m.geometry.dispose()});
    rig=null
  }
  function dibujar(perfil,pose,angulo,cerca,dt) {
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    if(w!==ancho||h!==alto) {
      ancho=w;alto=h;
      const escala=Math.min(2,Math.max(1.25,window.devicePixelRatio),Math.sqrt(1700000/(w*h)));
      motor.setSize(Math.round(w*escala),Math.round(h*escala),false)
    }
    if(perfil!==anterior) {
      retirar();
      rig=cliente(perfil.base,{oficio:'operador',juego:true,variante:perfil.variante,apariencia:perfil.apariencia});
      rig.root.traverse(m=>{
        if(!m.isMesh)return;
        m.material=material;m.castShadow=m.receiveShadow=true;m.frustumCulled=false
      });
      escena.add(rig.root);
      anterior=perfil
    }
    rig.root.rotation.y=angulo;
    rig.pose(pose);
    base.actualizar(rig);

    // Interpolar encuadres manteniendo el disco y el peinado dentro del plano.
    const destino=cerca?1:0;
    zoom=mix(zoom??destino,destino,1-Math.exp(-dt*15));
    const k=rig.root.scale.y,aspecto=w/h;
    const centro=mix(.835,1.54,zoom)*k,inclina=mix(.14,.035,zoom);
    const altura=mix(Math.max(2.49*k,1.7/aspecto),Math.max(.982*k,.97/aspecto),zoom);
    camara.top=altura*.5;camara.bottom=-camara.top;
    camara.right=camara.top*aspecto;camara.left=-camara.right;
    camara.position.set(0,centro+5*Math.sin(inclina),5*Math.cos(inclina));
    camara.lookAt(0,centro,0);camara.updateProjectionMatrix();
    motor.render(escena,camara)
  }
  function cerrar() {
    retirar();
    escena.traverse(m=>{
      if(!m.isMesh)return;
      m.geometry.dispose();m.material.dispose();
      if(m.isInstancedMesh)m.dispose()
    });
    material.dispose();base.cerrar();sombra.dispose();
    escena.clear();motor.dispose();
    // El mismo canvas puede volver a abrirse tras cancelar el menú.
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false)
  }
  return {dibujar,cerrar}
}
