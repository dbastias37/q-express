import * as T from 'three';
const V=T.Vector3;
const samples={
//                   roughness, metallicity, texture channel, relief, repeats/m, group, sheen
 fabric:  [.80,0, 0,.85,6.5,0,.37],
 denim:   [.84,0, 1,.97,7.4,0,.34],
 knit:    [.87,0, 2,1.15,5.5,0,.47],
 leather: [.52,0, 3,.58,8,3,.11],
 rubber:  [.78,0, 3,.38,11,3,.07],
 hair:    [.52,0, 4,.38,4.8,1,.25],
 skin:    [.77,0, 3,.085,10,2,.08],
 plastic: [.42,0, 3,.12,12,4,.06],
 ceramic: [.32,0, 3,.075,10,4,.08],
 wood:    [.62,0, 5,.46,3.3,5,.04],
 paper:   [.90,0, 3,.52,8,5,.1],
 metal:   [.33,.72,6,.27,7,6,.06],
 glass:   [.20,.08,3,.02,7,6,.1],
 eye:     [.35,0,3,0,6,2,0]
};
Object.values(samples).forEach((v,i)=>v[5]=i);
function textures(){
 const N=256, L=N*N, a=new Uint8Array(L*4), b=new Uint8Array(L*4), cos=x=>Math.cos(6.28318530718*x),sin=x=>Math.sin(6.28318530718*x);
 let seed=73846318;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296-.5);
 const coarse=Float32Array.from({length:64*64},rand),fibre=Float32Array.from({length:N},rand);
 const byte=x=>Math.max(0,Math.min(255,Math.round((.5+x)*255)));
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const x=i/8,y=j/8,k=(j*N+i)*4,r=rand(),s=rand(),grain=coarse[(j>>2)*64+(i>>2)],twist=.13*cos(x*.5)*cos(y*.5);
  a[k]=byte(.17*(cos(x)+cos(y))+.16*(cos(x)-cos(y))*cos(x*.5)*cos(y*.5)+.16*r);
  a[k+1]=byte(.235*cos(x+y*.5)+.085*cos(2*y-x)+.085*cos(2*x)+.23*r);
  a[k+2]=byte(.245*cos(x+.42*Math.abs(sin(.5*x))*sin(y))+.105*cos(.5*x+y)+.1*cos(y*2)+.21*r);
  a[k+3]=byte(.41*r+.31*grain+.24*s);
  b[k]=byte(.185*cos(1.5*x+.3*cos(y*.125))+.22*fibre[i]+.075*r+.055*cos(x*5));
  b[k+1]=byte(.095*cos(y+.48*cos(.125*x)+.43*sin(y*.25))+.24*fibre[j]+.13*r);
  b[k+2]=byte(.42*fibre[j]+.33*r);
  b[k+3]=byte(.5*s+.24*grain+.24*r);
 }
 return [a,b]
}
const wood=new Set([28,30,31,35,36,37,38,39,40,41,44,76,98,100,105,106,111,123,128,131,132,175,176,180,181,183,184,189,190]);
const metal=new Set([42,43,49,74,77,84,87,93,94,95,103,112,117,119,122,197,198]);
const ceramic=new Set([68,69,70,71,90,91,92,96,97,102,110,172]);
const fabrics=new Set([107,109,118,125,126,127,133,153,156,158,159,160,161,162,163,164,165,166,167,168,169,170,171,173,174]);
function artKind(id,c){
 if((id>=134&&id<144)||id===85||id===83)return 'paper';
 if(id===157||id===187||id===188||id===196)return 'leather';
 if(id===154||id===155||id===179||id===185||id===186||id===192)return 'rubber';
 if(fabrics.has(id))return id===164||id===168?'denim':id===153||id===159?'fabric':'knit';
 if(wood.has(id))return 'wood';
 if(metal.has(id))return 'metal';
 if(ceramic.has(id))return 'ceramic';
 if([79,80,81,82,86,88,99,101,104].includes(id))return 'glass';
 if((id<8||id===20||id===21||id===23)&&c.r>.32)return 'paper';
 if(Math.abs(c.r-c.b)+Math.abs(c.b-c.g)<.06&&c.g>.26&&c.g<.71&&id<67)return 'metal';
 return 'plastic'
}
// Un solo flujo de 14 floats, incluso en equipos WebGL 1. Los cuatro
// últimos guardan la posición de reposo del tejido y la familia de material.
const atlas=new WeakMap();
export function superficie(m,p,id,trim){
 const geo=m.geometry;
 if(atlas.has(geo))return atlas.get(geo);
 const hand=!p&&id==null, article=id!=null;
 const skin=p&&new T.Color(p.piel),hair=p&&new T.Color(p.oficio==='libreria'?'#ed72a4':p.pelo);
 const col=new T.Color(),pos=new V(),size=new V();
 function kind(m,v,c){
  if(samples[m.userData.kind])return m.userData.kind;
  if(article)return trim?.(m,v,c)||artKind(id,c);
  const name=m.name;
  if(/Sello|Guía|Encomienda|Frente|Costado/.test(name))return 'paper';
  if(hand)return /Manga|Puño|Brazo/.test(name)?'fabric':'rubber';
  if(/Pantalón|Jeans/.test(name))return skin&&Math.abs(c.r-skin.r)+Math.abs(c.g-skin.g)+Math.abs(c.b-skin.b)<.05?'skin':'denim';
  if(/Tobillo|Bota|Zapatilla|Calzado|Zapato/.test(name))return v.y<-.05?'rubber':'leather';
  if(/Mano|Pulgar|Dedo/.test(name))return p.oficio==='operador'?'rubber':'skin';
  if(/Labio|Párpado|Oreja/.test(name))return 'skin';
  if(/Mirada|Ojo/.test(name))return 'eye';
  if(/Mechón|Ceja|Trenza|Moño|Coleta|Rizo|Flequillo|Patilla|Cola|Pelo/.test(name))return 'hair';
  if(skin&&Math.abs(c.r-skin.r)+Math.abs(c.g-skin.g)+Math.abs(c.b-skin.b)<.085)return 'skin';
  if(/Cabeza/.test(name)){
   if(c.g>.13&&c.g>c.r*1.45||c.r>.85&&c.g>.26&&c.b<.09||p.oficio==='operador'&&c.g>c.r*1.23)return 'fabric';
   if(c.r>skin.r*.75&&c.g>skin.g*.63&&c.b>skin.b*.6&&c.r>=c.g)return 'skin';
   if(Math.abs(c.r-hair.r)+Math.abs(c.g-hair.g)+Math.abs(c.b-hair.b)<.28||v.y>.11)return 'hair';
   return c.r>c.g*1.6&&c.g>=c.b?'skin':'plastic'
  }
  if(/Lente|Gafa/.test(name))return 'plastic';
  if(/Polar|tejido|s[uú]eter|poler[oó]n|jersey|lana|buzo/i.test(name+' '+p.estilo))return 'knit';
  return 'fabric'
 }

 const attr=geo.attributes, count=attr.position.count, data=new Float32Array(count*4);
 m.getWorldScale(size);
 for(let i=0;i<count;i++){
   pos.fromBufferAttribute(attr.position,i);
   col.fromBufferAttribute(attr.color,i);
   const k=kind(m,pos,col), sample=samples[k]||samples.plastic;
   pos.multiply(size);
   if(hand&&(k==='fabric'||k==='knit'))pos.multiplyScalar(2.35);
   pos.toArray(data,4*i);data[4*i+3]=-2-sample[5]
 }
 atlas.set(geo,data);
 return data
}
export function preparar(root,profile,id,trim){
 root.updateMatrixWorld(true);
 root.traverse(m=>{if(m.isMesh)superficie(m,profile,id,trim)});
 return root
}
// Ajuste guardado en el estudio. El reloj y los desplazamientos pertenecen al juego.
const ajuste={
 relieve:1.35,granulado:1.51,trama:.84,brillo:1.34,
 principal:1.09,ambiente:1.10,contraluz:1.02,sombra:.74,direccion:-19,altura:48,
 rugosidad:[.07,.41,0,-.08,-.22,.18,-.04,-.21,0,0,0,0,0,0]
};
let maps;
function bind(g,program,start=12){
 if(g.getParameter(g.MAX_TEXTURE_IMAGE_UNITS)<start+2)return;
 const active=g.getParameter(g.ACTIVE_TEXTURE);
 const data=maps??=textures();
 ['qeTex','qeFibres'].forEach((name,i)=>{
   g.activeTexture(g.TEXTURE0+start+i);
   g.bindTexture(g.TEXTURE_2D,g.createTexture());
   g.texImage2D(g.TEXTURE_2D,0,g.RGBA,256,256,0,g.RGBA,g.UNSIGNED_BYTE,data[i]);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
   g.generateMipmap(g.TEXTURE_2D);
   g.uniform1i(g.getUniformLocation(program,name),start+i)
 });
 g.activeTexture(active)
}
const gl=n=>Number(n).toFixed(5);
function fragment(mapped,grad){
 const q=ajuste;
 const a=q.direccion*Math.PI/180,b=q.altura*Math.PI/180;
 const definitions=Object.values(samples).map(([r,m,c,amp,f,i,s])=>
   `${i?'else ':''}if(k<${i}.5){s=vec4(${[r+q.rugosidad[i],m,c,amp].map(gl)});freq=${gl(f)};sheen=${gl(s)};}`).join('\n');
 return `
 ${mapped?'uniform sampler2D qeTex,qeFibres;':''}
 vec3 qeLight(vec3 col,vec3 N,vec3 V,vec3 pos,vec3 rest,float k,float night){
   vec4 s=vec4(.8,0.,0.,0.);
   float freq=1.,sheen=0.;
   ${definitions}
   vec3 uvw=rest*freq/${gl(q.trama)};
   ${mapped?`
   ${grad?`vec3 tw=abs(cross(dFdx(rest),dFdy(rest)));
   tw/=max(.000000001,max(tw.x,max(tw.y,tw.z)));
   tw*=tw;tw*=tw;tw/=max(.00001,dot(tw,vec3(1.)));
   vec4 warp=texture2D(qeTex,uvw.zy)*tw.x+texture2D(qeTex,uvw.xz)*tw.y+texture2D(qeTex,uvw.xy)*tw.z;
   vec4 strands=texture2D(qeFibres,uvw.zy)*tw.x+texture2D(qeFibres,uvw.xz)*tw.y+texture2D(qeFibres,uvw.xy)*tw.z;`:`
   vec2 uv=uvw.xy+uvw.z*vec2(.81,.49);
   vec4 warp=texture2D(qeTex,uv),strands=texture2D(qeFibres,uv);`}
   float thread=(s.z<.5?warp.x:s.z<1.5?warp.y:s.z<2.5?warp.z:s.z<3.5?warp.w:s.z<4.5?strands.x:s.z<5.5?strands.y:strands.z)-.5;
   float grain=thread*.81+(strands.w-.5)*.62;`:`
   float thread=.08*cos(uvw.x*201.)*cos(uvw.y*201.);
   float grain=thread;`}
   float amount=s.w*grain*${gl(q.granulado)};
   col*=sqrt(max(.52,1.+amount*.82));
   float rough=clamp(s.x+amount*.15,.16,.99);
   ${grad?`
   vec3 dx=dFdx(pos),dy=dFdy(pos);
   vec3 q1=cross(dy,N),q2=cross(N,dx);
   float det=dot(dx,q1),h=thread*.00069*s.w*${gl(q.trama*q.relieve)};
   vec3 gradH=sign(det)*(dFdx(h)*q1+dFdy(h)*q2)/max(abs(det),1.e-10);
   N=normalize(N-gradH);`:`N=normalize(N+vec3(thread,-thread,0.)*s.w*${gl(q.relieve)});`}
   vec3 L=vec3(${[Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)].map(gl)});
   vec3 back=normalize(vec3(${[-Math.sin(a)*1.2,.7,-Math.cos(a)*1.26].map(gl)}));
   vec3 R=reflect(-V,N);
   float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
   float polish=1.-rough,sky=smoothstep(-.23,.95,R.y);
   float diffuse=max(0.,.8*dot(N,L)+.2);
   vec3 key=mix(vec3(1.,.96,.90),vec3(.773,.875,1.),night);
   vec3 rim=mix(vec3(.85,.94,1.),vec3(.624,.937,1.),night);
   float glint=pow(max(0.,dot(R,L)),6.+polish*67.);
   float bar=pow(max(0.,dot(R,normalize(vec3(.76,.26,-.42)))),8.+polish*24.);
   vec3 env=key*glint+rim*bar*.64+vec3(.54,.67,.75)*sky*.2;
   vec3 shine=env*(.085+polish*polish*1.32)*mix(vec3(.17+.39*edge),col*.97,s.y);
   vec3 ambient=mix(vec3(1.),vec3(.91,.93,1.),night)*(.67+.087*N.y)*${gl(q.ambiente)};
   vec3 light=ambient+key*(.296-.043*night)*diffuse*${gl(q.principal)};
   light+=rim*max(0.,dot(N,back))*(.09+.12*edge)*${gl(q.contraluz)};
   vec3 c=col*light+rim*edge*sheen*(.10+.24*sky)*${gl(q.contraluz)}+shine*${gl(q.brillo)};
   vec3 excess=max(c-.87,0.);
   return min(c,.87)+excess/(1.+7.69*excess);
 }`
}
export const estudio={ajuste,fragment,bind};
