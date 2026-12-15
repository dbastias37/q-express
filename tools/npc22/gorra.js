import * as T from 'three';
import {TAU,PI,sample,shell,mesh,box,sin,cos,mix} from './forma.js';

const azul='#103b46',oro='#ffba39';
// Curvas del símbolo de marca, en coordenadas del SVG. La Q bordada en
// negativo deja ver el paño a través del marcapáginas y conserva la cola oro.
function simbolo(g,n){
  const q=new T.Shape(),h=new T.Path(),r=new T.Shape();
  q.moveTo(23,3); q.lineTo(59,3); q.quadraticCurveTo(79,3,79,23);
  q.lineTo(79,59); q.quadraticCurveTo(79,79,59,79); q.lineTo(23,79);
  q.quadraticCurveTo(3,79,3,59); q.lineTo(3,23); q.quadraticCurveTo(3,3,23,3);
  h.moveTo(27,20); h.quadraticCurveTo(20,20,20,27); h.lineTo(20,55);
  h.quadraticCurveTo(20,62,27,62); h.lineTo(55,62); h.quadraticCurveTo(62,62,62,55);
  h.lineTo(62,27); h.quadraticCurveTo(62,20,55,20);
  for(const [x,y] of [[48,20],[48,37],[41,33],[34,37],[34,20],[27,20]])h.lineTo(x,y);
  q.holes.push(h);
  r.moveTo(39,48); r.lineTo(62,48); r.lineTo(91,82); r.lineTo(68,82); r.closePath();
  for(const path of [q,r]){
    // Subdividir las aristas largas antes de curvar el bordado evita que
    // la tela traspase el trazo. Se comparte cada vértice entre las caras.
    const plano=new T.ShapeGeometry(path,n(5,3,2)),p=plano.attributes.position;
    const puntos=[],caras=[],medios=new Map();
    function punto(x,y){
      puntos.push(x,y,.216-.25*y-3.45*y*y-2*x*x+(path===r?.0025:0));
      return puntos.length/3-1
    }
    for(let i=0;i<p.count;i++)punto(.00124*(p.getX(i)-44),.00124*(41-p.getY(i)));
    function dividir(a,b,c){
      for(let j=0;j<3;j++){
        const x=puntos[a*3],y=puntos[a*3+1],u=puntos[b*3],v=puntos[b*3+1];
        if((x-u)**2+(y-v)**2>.032**2){
          const k=Math.min(a,b)*1024+Math.max(a,b);
          if(!medios.has(k))medios.set(k,punto((x+u)/2,(y+v)/2));
          const m=medios.get(k);
          dividir(a,m,c); dividir(m,b,c); return
        }
        [a,b,c]=[b,c,a]
      }
      caras.push(a,c,b) // El eje vertical del SVG crece hacia abajo.
    }
    const idx=plano.index.array;
    for(let i=0;i<idx.length;i+=3)dividir(idx[i],idx[i+1],idx[i+2]);
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(puntos,3));
    geo.setIndex(caras);
    mesh(g,geo,path===r?oro:'#fff5dc',0,.179,0)
  }
}

export function gorraEmpresa(g,{n,fino,lejos,bola,hilo}){
  const perfil=[[.071,.237,.225],[.093,.241,.229],[.145,.236,.225],
    [.196,.22,.21],[.241,.181,.173],[.273,.114,.109],[.285,.001,.001]];
  function punto(a,t,r=0){
    const [y,w,d]=sample(perfil,t),c=cos(a);
    return [(w+r)*sin(a),y+.037*c*(1-t),-.011+(d+r)*c]
  }
  // Casco con caída hacia la nuca. El ribete entra por debajo del pelo.
  const pasos=n(60,36,24);
  mesh(g,shell(pasos,n(18,12,6),(u,t)=>punto(TAU*u,t)),azul);
  mesh(g,shell(pasos,n(4,3,2),(u,t)=>{
    const [x,y,z]=punto(TAU*u,0,-.068*(1-t)**3);
    return [x,y-.007*sin(PI*t),z]
  }),'#0d303a');
  bola(g,oro,0,.286,-.011,.021,.012,.021,14);
  if(!lejos){
    for(let i=0;i<6;i++){
      const a=TAU*(i+.5)/6;
      hilo(g,'#285560',Array.from({length:13},(_,j)=>punto(a,j/12,.0004)),.0022,6,1);
      if(fino&&i>0&&i<5){
        const [x,y,z]=punto(a+PI/6,.54,.001);
        bola(g,'#092d33',x,y,z,.006,.006,.006,8)
      }
    }
    mesh(g,shell(pasos,1,(u,t)=>punto(TAU*u,.059+.019*t,.001)),'#39717a');
    box(g,'#092d35',0,.051,-.239,.128,.028,.013,.005);
    box(g,'#eea73a',.039,.051,-.247,.019,.035,.009,.004);
    if(fino)for(let j=-2;j<=1;j++)bola(g,'#34717b',.017*j,.051,-.246,.004,.004,.002,8)
  }
  // Dos caras de la visera unidas por un canto suave. El arco lateral
  // sigue el contorno de la cabeza, dejando libres las cejas al hablar.
  function ala(u,v,alto){
    const a=(u-.5)*2.91,s=sin(a),c=cos(a);
    return [.213*s,.082+.03*c*c-.008*v+alto,.078+c*mix(.077,.248,v)]
  }
  const curva=n(42,26,16);
  mesh(g,shell(curva,2,(u,t)=>ala(u,1-t,.008),false),oro);
  mesh(g,shell(curva,2,(u,t)=>ala(u,t,-.008),false),'#d48221');
  mesh(g,shell(curva,n(6,4,2),(u,t)=>{
    const a=PI*t,[x,y,z]=ala(u,1,-.008*cos(a));
    return [x+.007*sin(a)*sin(2.91*(u-.5)),y,z+.007*sin(a)*cos(2.91*(u-.5))]
  },false),oro);
  if(fino)hilo(g,'#f9df8d',Array.from({length:31},(_,i)=>ala(.012+.976*i/30,.94,.008)),.0016,5,1);
  simbolo(g,n)
}
