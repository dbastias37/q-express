// Primer plano independiente de la partida. Una sola persona, sin reloj ni sala propios.
(() => {
  'use strict';
  const npc = {base:0, variante:0, oficio:'vero', x:0, y:0, z:-1, walk:0};
  const escena = {actores:[{key:'colega', visible:true, npc22:npc}]};
  const frustum = {intersectsSphere:()=>true};
  const cam = [0,1.36,1.65];
  const humor = {
    atenta:[.17,0,0], complice:[.8,0,0], alerta:[0,.27,.33],
    saludo:[.68,0,.05], no:[0,.07,.25], estres:[0,.36,.07], apuntar:[.18,0,0], risa:[.72,0,0]
  };

  // La boca y el gesto se calculan a partir de la misma letra que se muestra.
  // Se deja tiempo para respirar en comas y puntos, sin programar sonidos futuros.
  function guion(texto,marca,velocidad=26) {
    const tiempos=[0];
    for (const letra of texto) {
      const pausa=/[.!?…]/.test(letra)?.255:/[,·]/.test(letra)?.105:0;
      tiempos.push(tiempos[tiempos.length-1]+1/velocidad+pausa)
    }
    const [gesto,clave]=marca||[];
    const inicio=clave?Math.max(0,tiempos[Math.max(0,texto.indexOf(clave))]-.13):0;
    function letras(t) {
      let n=0;
      while(n<texto.length && tiempos[n+1]<=t)n++;
      return Math.min(texto.length,n+1)
    }
    return {gesto,inicio,letras,duracion:tiempos[texto.length-1]}
  }
  function voz(texto,n,t) {
    const letra=texto[n-1]||'';
    if(n>=texto.length||!/[\p{L}\d]/u.test(letra))return null;
    const abierta=/[aáeé]/i.test(letra),redonda=/[oóuú]/i.test(letra);
    const golpe=Math.sin(28*t+.56*Math.sin(11*t));
    return [(/[mbp]/i.test(letra)?.035:abierta?.81:redonda?.65:.33)+.09*golpe,redonda?.86:.04,golpe]
  }

  // Luz cálida lateral, relleno frío y contraluz del estudio del menú.
  function estudio(canvas) {
    const gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});
    if(!gl)return;
    const program=gl.createProgram();
    function shader(type,src) {
      const s=gl.createShader(type);
      gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(program,s);gl.deleteShader(s)
    }
    const acabado=QX.figuras22?.estudio;
    const relieve=!!gl.getExtension('OES_standard_derivatives');
    shader(gl.VERTEX_SHADER,`
      attribute vec3 pos, normal, color;attribute vec4 tejido;
      uniform vec3 eye;
      uniform float zoom;
      varying vec3 N,C,P;varying vec4 detalle;
      void main(){
        vec3 p=pos-eye;
        gl_Position=vec4(p.xy*zoom, -p.z*1.8-4.0,-p.z);
        N=normal; C=color; P=pos;detalle=tejido;
      }`);
    shader(gl.FRAGMENT_SHADER,(relieve?'#extension GL_OES_standard_derivatives : enable\n':'')+`
      precision highp float;
      ${acabado?acabado.fragment(true,relieve):''}
      varying vec3 N,C,P;varying vec4 detalle;
      void main(){
        vec3 n=normalize(N);
        float key=dot(n,vec3(-.54,.5,.68));
        float fill=dot(n,vec3(.68,.16,.71));
        float edge=pow(1.-max(0.,n.z),2.);
        float rim=pow(max(0.,dot(n,vec3(.86,.33,-.39))),2.);
        float sky=pow(max(0.,dot(n,vec3(-.93,.24,-.26))),2.);
        float visor=smoothstep(1.47,1.58,P.y)*(1.-smoothstep(1.56,1.63,P.y));
        float cuello=(1.-smoothstep(.04,.21,abs(P.x)))*smoothstep(1.08,1.2,P.y)*(1.-smoothstep(1.23,1.34,P.y));
        vec3 light=vec3(.65,.64,.69)+vec3(.55,.49,.39)*max(key,0.)+vec3(.19,.2,.2)*max(fill,0.);
        light-=.17*visor+.21*cuello;
        vec3 lit=C*light;
        lit+=vec3(.99,.65,.29)*rim*(.64+.5*edge)+vec3(.52,.85,.94)*sky*.57;
        lit+=.046*pow(max(key,0.),12.);
        
        ${acabado?`vec3 estudio=qeLight(C,n,normalize(vec3(0.,1.36,1.65)-P),P,detalle.xyz,-detalle.w-2.,0.);
        lit=mix(lit,estudio*(1.-.12*visor-.15*cuello),.68);`:''}
        gl_FragColor=vec4(lit,1.);
      }`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
    gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
    for(const [j,name] of ['pos','normal','color'].entries()){
      const loc=gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,56,j*12)
    }
    if(acabado){
      const loc=gl.getAttribLocation(program,'tejido');
      if(loc>=0){gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,4,gl.FLOAT,false,56,40)}
      acabado.bind(gl,program,0)
    }
    const eye=gl.getUniformLocation(program,'eye'), zoom=gl.getUniformLocation(program,'zoom');
    return (frame,foco)=>{
      if(gl.isContextLost())return false;
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform3fv(eye,cam);gl.uniform1f(zoom,2*foco);
      for(const m of frame.streams){
        gl.bufferData(gl.ARRAY_BUFFER,m.v.subarray(0,14*m.count),gl.STREAM_DRAW);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.i.subarray(0,m.used),gl.STREAM_DRAW);
        gl.drawElements(gl.TRIANGLES,m.used,gl.UNSIGNED_SHORT,0)
      }
      return true
    }
  }
  // El dibujo por software sirve además para los iconos pequeños de las ayudas.
  function lienzo(lado) {
    const el=document.createElement('canvas');
    el.width=el.height=lado;
    return el
  }
  function software(lado) {
    const el=lienzo(lado),ctx=el.getContext('2d'),img=ctx.createImageData(lado,lado);
    const z=new Float32Array(lado*lado);
    return (frame,foco)=>{
      z.fill(0);img.data.fill(0);
      QX.figuras22.raster(frame,lado,lado,lado*foco,cam,1,0,1,0,z,img.data,1.13,2,2,3,{calls:0,vertices:0});
      ctx.putImageData(img,0,0);
      return el
    }
  }
  function posar(t,humorActual,emote,v,mini,habla=v?1:0) {
    const saluda=emote?.kind==='saludo'?emote.w:0;
    const estres=emote?.kind==='estres'?emote.w:0;
    const apunta=emote?.kind==='apuntar'?emote.w:0;
    cam[0]=-.062*saluda-.04*apunta;
    cam[1]=mini?1.445:1.351-.04*estres;
    npc.time=t+.35;
    npc.r=Math.PI-.15+.055*Math.sin(1.6*t)-.12*apunta;
    npc.look=.092+.04*Math.sin(2*t);
    npc.pitch=.042*Math.sin(3.5*t)+.11*apunta;
    npc.emote=emote;npc.mood=humor[humorActual]||humor.atenta;
    npc.talk=habla;npc.voz=v;
    return QX.figuras22.prepare(escena,cam,frustum)
  }
  // Las manos tardan más en volver al reposo que los labios. De este
  // modo no caen de golpe al llegar al espacio entre dos palabras.
  let gpu,cpu,canvas,ultimo=-1,habla=0;
  const labios=[0,0,0];
  function dibujar(host,{t,exp='atenta',gesto,edad,texto='',n=0,quiet=false}){
    if(!host||!QX.figuras22)return;
    if(!canvas){canvas=lienzo(640);gpu=estudio(canvas)}
    const dt=t-ultimo;
    if(host.firstChild&&(quiet||dt>=0&&dt<1/40))return;
    ultimo=t;
    const pose=quiet?null:QX.gestos.samplePose(gesto,edad);
    const v=quiet?null:voz(texto,n,t);
    const reset=quiet||dt<0||dt>.3;
    const mezcla=reset?1:1-Math.exp(-dt*26);
    habla+=((v?1:0)-habla)*(reset?1:1-Math.exp(-dt*10));
    for(let i=0;i<3;i++)labios[i]+=((v?.[i]??0)-labios[i])*mezcla;
    const frame=posar(quiet?.1:t,exp,pose,labios,false,habla);
    const foco=2.65/(1.025+(pose?.kind==='saludo'?.155*pose.w:0));
    const imagen=gpu?.(frame,foco)?canvas:(cpu??=software(400))(frame,foco);
    if(host.firstChild!==imagen)host.replaceChildren(imagen)
  }

  // Las pistas pueden volver a crearse con cada cambio de reloj. El HUD
  // comparte los mismos fotogramas y deja de dibujar al terminar de escribir.
  const fotos=new Map();
  let icono;
  function mini(host,exp,texto='',n=0) {
    if(!host||!QX.figuras22)return;
    const v=voz(texto,n,n*.024);
    const fase=!v?0:v[1]>.5?1:v[0]>.5?2:3;
    const key=exp+fase;
    if(host.dataset.pose===key)return;
    const c=host.firstChild||host.appendChild(lienzo(144)),ctx=c.getContext('2d');
    if(!fotos.has(key)){
      const frame=posar(.15+.036*fase,exp,null,v,true);
      const foto=(icono??=software(144))(frame,2.65/.75);
      fotos.set(key,foto.getContext('2d').getImageData(0,0,144,144))
    }
    host.dataset.pose=key;ctx.putImageData(fotos.get(key),0,0)
  }
  QX.vero={guion,dibujar,mini}
})();
