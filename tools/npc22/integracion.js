// Adaptador de dibujo del juego. No interviene en física, turnos ni inventario.
import * as T from 'three';
import {v,nivel} from './forma.js';
import {specs} from './especiales/trajes.js';
import {crearArticulo,montar,actuar,notas} from './especiales/visita.js';
import {cliente} from './persona.js';
import {probador} from './probador.js';
import {firstPerson} from './gestos.js';
import {guante} from './guantes.js';
import {papel20} from './poses20.js';
import {agregarManos,mano20,apoyar21,sujetarCompra} from './manosEstudio.js';
import {trimArticle} from './acabadoArticulos.js';
import {superficie,preparar,estudio} from './superficies.js';
import {articulo} from './articulos.js';

const scenes=new WeakMap(), rgb=new WeakMap(), normal=new T.Matrix3();
const srgb=x=>x<.0031308?x*12.92:1.055*x**(1/2.4)-.055;
function color(geo){
  if(!rgb.has(geo))rgb.set(geo,geo.attributes.color.array.map(srgb));
  return rgb.get(geo)
}
class Stream{
  constructor(){this.v=new Float32Array(0);this.i=new Uint16Array(0)}
  clear(hand,emergency){this.hand=hand;this.emergency=emergency;this.count=this.used=0;return this}
  add(obj,from=0,to=obj.geometry.index.count){
    const geo=obj.geometry,{position,normal:ns}=geo.attributes;
    const a=position.array,b=ns.array,c=color(geo),idx=geo.index.array;
    const m=obj.matrixWorld.elements,n=normal.getNormalMatrix(obj.matrixWorld).elements;
    const count=position.count,base=this.count;
    if(this.i.length<this.used+to-from){
      const fresh=new Uint16Array(Math.max(16384,this.used+to-from,this.i.length*2));fresh.set(this.i);this.i=fresh
    }
    if(this.v.length<14*(base+count)){
      const fresh=new Float32Array(Math.max(14*4096,14*(base+count),this.v.length*2));fresh.set(this.v);this.v=fresh
    }
    const V=this.v,D=superficie(obj);
    for(let j=0,k=base*14,s=0;j<a.length;j+=3,k+=14,s+=4){
      const x=a[j],y=a[j+1],z=a[j+2];
      V[k]=m[0]*x+m[4]*y+m[8]*z+m[12];V[k+1]=m[1]*x+m[5]*y+m[9]*z+m[13];V[k+2]=m[2]*x+m[6]*y+m[10]*z+m[14];
      const u=b[j],w=b[j+1],l=b[j+2];
      V[k+3]=n[0]*u+n[3]*w+n[6]*l;V[k+4]=n[1]*u+n[4]*w+n[7]*l;V[k+5]=n[2]*u+n[5]*w+n[8]*l;
      V[k+6]=c[j];V[k+7]=c[j+1];V[k+8]=c[j+2];V[k+9]=6;
      V[k+10]=D[s];V[k+11]=D[s+1];V[k+12]=D[s+2];V[k+13]=D[s+3]
    }
    for(let j=from;j<to;j++)this.i[this.used++]=base+idx[j];
    this.count+=count
  }
}
function init(scene){
  const bodies=new Map(),goods=[],gloves=[];
  for(const a of scene.actores){
    if(a.key?.startsWith('m14'))goods.push(a);
    if(/^primera-?1$/.test(a.key))gloves.push(a);
    const match=a.key?.match(/^(publico(?:Lia|\d+)|colegaB?)(.*)$/);
    if(!match||['sombra','bulto','ticket'].includes(match[2]))continue;
    const key=match[1];
    if(!bodies.has(key))bodies.set(key,{bones:[],base:key==='colega'?1:key==='colegaB'?2:key==='publicoLia'?20:(Number(key.slice(7))*7+9)%30});
    const body=bodies.get(key);body.bones.push(a);if(!match[2])body.ref=a
  }
  const store={bodies,goods,gloves,cache:new Map(),streams:[],hidden:new Set()};
  scenes.set(scene,store);return store
}
function prepare(scene,cam,fr,software=false){
  if(scene.inspection)return;
  const {bodies,goods,gloves,cache,streams,hidden}=scenes.get(scene)||init(scene);
  hidden.clear();
  let chunk=null,num=0;
  function add(root,hand=false,emergency=false){
    root.updateMatrixWorld(true);
    root.traverseVisible(o=>{
      if(!o.isMesh)return;
      const n=o.geometry.attributes.position.count;
      if(n>65535)throw Error('Grupo de geometría demasiado grande');
      if(!chunk||chunk.hand!==hand||chunk.emergency!==emergency||chunk.count+n>65535){
        chunk=(streams[num]??=new Stream()).clear(hand,emergency);num++
      }
      chunk.add(o)
    })
  }
  function remember(id,build){
    const result=cache.get(id)||build();
    cache.delete(id);cache.set(id,result);
    if(cache.size>32)cache.delete(cache.keys().next().value);
    return result
  }
  for(const body of bodies.values()){
    const a=body.ref,p=a?.npc22;
    if(!p||!a.visible)continue;
    for(const bone of body.bones)hidden.add(bone);
    if(!fr.intersectsSphere(p.x,p.y+.91,p.z,1.21))continue;
    const dst=Math.hypot(p.x-cam[0],p.y+1.35-cam[1],p.z-cam[2]);
    const tier=p.estudio?0:dst>6.2?2:dst>(software?1.5:2.85)?1:0;
    const base=p.base??body.base,variante=p.variante??0;
    const apariencia=p.oficio==='operador'&&p.apariencia;
    const e=p.especial22,key=e?'vip/'+e.id+'/'+e.slot:(p.oficio||'p')+base+'/'+variante+(apariencia?'/'+JSON.stringify(apariencia):'');
    const actor=remember(key+'/'+tier,()=>{
      const rig=nivel([1,.51,.32][tier],()=>cliente(base,{variante,apariencia,oficio:p.oficio,special:e&&specs[e.id],juego:true,medio:tier>0,lejano:tier===2}));
      if(e)montar(rig,e);
      preparar(rig.root,rig.profile);
      return rig
    });
    actor.root.position.set(p.x,p.y,p.z);
    actor.root.rotation.y=p.r+Math.PI;
    if(e)actuar(actor,p,a);
    else if(!p.emote&&(p.embalaje21||p.compras)&&p.oficio==='operador'){
      // Anclar cada antebrazo al puño del guante que sustituye a la mano
      // genérica. La otra mano puede quedar libre o llevar otra compra.
      const manos={...p.manos},c=Math.cos(p.r),s=Math.sin(p.r);
      for(const d of [-1,1]){
        const compra=p.compras?.[d],hit=p.embalaje21?.[d];
        let grip;
        if(compra)grip=sujetarCompra(remember,compra,true);
        else if(hit){
          grip=remember('tallerOtros/'+d,()=>mano20({mirror:d<0,detalle:1}));
          apoyar21(grip,hit,d)
        }else continue;
        const w=grip.cuff.position.clone().applyQuaternion(grip.root.quaternion).add(grip.root.position);
        const dx=w.x-p.x,dz=w.z-p.z;
        manos[d]={pos:[c*dx-s*dz,w.y-p.y,s*dx+c*dz],util21:true};
        add(grip.root)
      }
      actor.pose({...p,manos,identidad:a})
    }else actor.pose({...p,identidad:a});
    add(actor.root)
  }
  for(const group of goods)for(const a of group.copies||[]){
    const id=a.art22,e=a.especial22;
    if(a.visible===false||(!e&&(!Number.isInteger(id)||id<0||id>=200)))continue;
    hidden.add(a);
    if(!a.hand&&!fr.intersectsSphere(a.tx,a.door.y,a.tz,.45))continue;
    const {h,w}=a.dim22;
    const item=e?remember('envio/'+e.id+'/'+e.slot,()=>preparar(crearArticulo(e).bundle,null,200)):remember('a'+id+'/'+w+'/'+h,()=>{
      const modelo=nivel(trimArticle.ids.includes(id)?1:.73,()=>articulo(id,w,Math.min(.215,Math.max(h,.136)*1.29),.255));
      return preparar(modelo,null,id,trimArticle(modelo,id))
    });
    item.position.set(a.tx,a.door.y,a.tz);
    item.rotation.set(a.pitch,Math.atan2(a.sin,a.cos),a.roll,'YXZ');
    add(item,!!a.hand)
  }
  if(scene.emote&&!gloves.some(a=>a.visible)){
    for(const d of [-1,1]){
      const hand=remember('gesto'+d,()=>firstPerson(d))(scene.emote);
      if(hand)add(hand,true)
    }
  }
  // La simulación original mueve las manos del jugador junto con el paquete.
  for(const a of gloves)if(a.visible){
    let glove;
    if(a.agarre21){
      const d=a.key==='primera1'?1:-1;
      const grip=remember('taller/'+d,()=>mano20({mirror:d<0}));
      const x=cam[0]-a.tx,z=cam[2]-a.tz,len=Math.max(.08,Math.hypot(x,z));
      const arm=[cam[0]+d*.26*z/len,cam[1]-.27,cam[2]-d*.26*x/len];
      apoyar21(grip,a.agarre21,d,arm);
      hidden.add(a);add(grip.root,!!a.hand);continue
    }
    if(a.papel20){
      const paper=remember('recibo20',()=>mano20());
      paper.cuff.corto(!!a.entrega22);
      paper.update(papel20(a.soltarPapel20||0));
      glove=paper.root
    }else glove=remember(a.key,()=>guante(a.key==='primera1'?1:-1));
    glove.position.set(a.tx,a.door.y,a.tz);
    glove.rotation.set(a.pitch||0,Math.atan2(a.sin,a.cos),a.roll||0,'YXZ');
    hidden.add(a);
    add(glove,!!a.hand)
  }
  agregarManos(scene,add,remember);
  return {hidden,streams:streams.slice(0,num)}
}
// Ruta CPU sin WebGL. Proyección con el mismo Z inverso y la misma prioridad de manos.
function raster(frame,W,H,focus,cam,cy,sy,cp,sp,Z,out,luz,R,G,B,stats){
  for(const q of frame.streams){
    const V=q.v,I=q.i;
    const light=q.emergency?1:luz,r=q.emergency?0:R,g=q.emergency?0:G,b=q.emergency?0:B;
    if((q.proj?.length||0)<q.count*6)q.proj=new Float32Array(q.count*6);
    const P=q.proj,hand=q.hand?100:0;
    stats.calls++;stats.vertices+=q.used;
    for(let i=0,j=0;j<q.count*6;i+=14,j+=6){
      const x=V[i]-cam[0],y=V[i+1]-cam[1],z=V[i+2]-cam[2],w=x*sy+z*cy,d=-w*cp+y*sp;
      P[j]=W*.5+focus*(x*cy-z*sy)/d;P[j+1]=H*.5-focus*(sp*w+cp*y)/d;P[j+2]=d>.04?1/d:0;
      const nx=V[i+3],ny=V[i+4],nz=V[i+5],len=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
      const f=255*light*((V[i+2]<-.15?.964:.832)+(.042*nx+.155*ny-.06*nz)/len);
      P[j+3]=V[i+6]*f+r;P[j+4]=V[i+7]*f+g;P[j+5]=V[i+8]*f+b
    }
    for(let i=0;i<q.used;i+=3){
      const a=I[i]*6,b=I[i+1]*6,c=I[i+2]*6;
      if(!P[a+2]||!P[b+2]||!P[c+2])continue;
      const ax=P[a],ay=P[a+1],bx=P[b],by=P[b+1],cx=P[c],cy=P[c+1];
      const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay,det=ux*vy-uy*vx;
      if(det>=-.000001)continue;
      const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.floor(Math.max(ax,bx,cx))),
        y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(H-1,Math.floor(Math.max(ay,by,cy)));
      if(x0>x1||y0>y1)continue;
      const d1=vy/det,d2=-uy/det,e1=-vx/det,e2=ux/det;
      let u0=(x0-ax)*d1+(y0-ay)*e1,v0=(x0-ax)*d2+(y0-ay)*e2;
      for(let y=y0;y<=y1;y++,u0+=e1,v0+=e2){
        let u=u0,t=v0,j=y*W+x0;
        for(let x=x0;x<=x1;x++,j++,u+=d1,t+=d2){
          const f=1-u-t;if(u<-.000001||t<-.000001||f<-.000001)continue;
          const z=hand+f*P[a+2]+u*P[b+2]+t*P[c+2];if(z<=Z[j])continue;
          Z[j]=z;
          for(let k=0;k<3;k++)out[j*4+k]=f*P[a+3+k]+u*P[b+3+k]+t*P[c+3+k];
          out[j*4+3]=255
        }
      }
    }
  }
}
QX.figuras22={prepare,raster,estudio,notas,probador};
