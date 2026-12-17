/* Generador compartido por WebGL, la inspección cenital y el precálculo de luz. */
QX.construir=function(p=QX.planta){
 const caras=[],obstaculos=[],puertas=[],luces=[],anclas=[], piezas=[];
 const PI=Math.PI,N=PI,E=PI/2,S=0,W=-E;
 const P='#103b46',A='#ffba39',I='#f7f6f0',G='#27383f',K='#16272f',AL='#aebbc0',ST='#687d85',WH='#ffffff';
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,t)=>a.map(v=>v*t);
 const unit=a=>mul(a,1/(Math.hypot(...a)||1));
 const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
 const vec=(v,f)=>add(add(mul(f[0],v[0]),mul(f[1],v[1])),mul(f[2],v[2]));
 let t=[0,0,0],axes=[[1,0,0],[0,1,0],[0,0,1]],hoja=-1,tag='general',seed=363;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const point=a=>add(t,vec(a,axes));
 function frame(at,r,fn){const ot=t,oa=axes;t=point(at);axes=r.map(v=>vec(v,oa));fn();axes=oa;t=ot}
 const at=(x,y,z,a,fn)=>{let c=Math.cos(a),s=Math.sin(a);frame([x,y,z],[[c,0,-s],[0,1,0],[s,0,c]],fn)};
 const tilt=(x,y,z,a,fn)=>{let c=Math.cos(a),s=Math.sin(a);frame([x,y,z],[[1,0,0],[0,c,s],[0,-s,c]],fn)};
 function group(n,fn){let old=tag;tag=n;fn();tag=old}
 // Corner order follows the outward normal. U right, V down for corporate artwork.
 function face(q,c,m='paint',key=null,uv=null,norm=null){
   const v=q.map(point),n=unit(cross(sub(v[1],v[0]),sub(v[3],v[0])));
   if(Math.hypot(...n)<.01)return;
   caras.push({v,n,c,m,key,uv,hoja,tag,norm:norm?.map(k=>vec(k,axes))});
 }
 function xy(x,y,z,w,h,c,m,key,uv){
   face([[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]],c,m,key,uv)
 }
 function sign(key,x,y,z,w,a=0,h=w/4,mode='sign',crop=null){
   at(x,y,z,a,()=>xy(0,0,0,w,h,WH,mode,key,crop))
 }
 function plaque(key,x,y,z,w,a=0,h=w/4,mode='sign'){
   at(x,y,z,a,()=>{box(0,0,0,w+.012,h+.012,.038,P,'metal');sign(key,0,0,.0205,w,0,h,mode)})
 }
 // Rounded edges via a chamfer strip between each pair of faces.
 function box(x,y,z,w,h,d,c,m='paint',b=0){
   let u=[w/2,h/2,d/2],o=[x,y,z]; if(Math.min(...u)<=0)return;
   b=Math.min(b,.95*Math.min(...u));
   function pt(i,si,j,sj,k,sk,wide){let q=o.slice();q[i]+=si*(u[i]-(i===wide?0:b));q[j]+=sj*(u[j]-(j===wide?0:b));q[k]+=sk*(u[k]-(k===wide?0:b));return q}
   for(let i=0;i<3;i++){
     let j=(i+1)%3,k=(i+2)%3;
     for(let a of [-1,1]){
       let f=(v,l,r=i)=>pt(i,a,j,v,k,l,r);
       face([f(-a,-1),f(a,-1),f(a,1),f(-a,1)],c,m);
       if(!b)continue;
       for(let s of [-1,1]){
         let v=a*s;
         face([f(s,-v,i),f(s,-v,j),f(s,v,j),f(s,v,i)],c,m);
         if(!i)for(let l of [-1,1]){
           const q=f(s,l,0);
           let corner=f(s,l,a*s*l>0?2:1);face([q,f(s,l,a*s*l>0?1:2),corner,corner],c,m)
         }
       }
     }
   }
 }
 function block(x,X,y,Y,z,Z,c,m='paint',b=0){box((x+X)/2,(y+Y)/2,(z+Z)/2,X-x,Y-y,Z-z,c,m,b)}
 function beam(a,b,w,d,c,m='metal'){
   let v=sub(b,a),j=unit(v),i=unit(cross(j,Math.abs(j[2])<.95?[0,0,1]:[1,0,0])),k=cross(i,j);
   frame(mul(add(a,b),.5),[i,j,k],()=>box(0,0,0,w,Math.hypot(...v),d,c,m));
 }
 function tube(a,b,r,c,m='metal',cnt=10,r2=r,cap=true){
   const j=unit(sub(b,a)),i=unit(cross(j,Math.abs(j[2])<.95?[0,0,1]:[1,0,0])),k=cross(i,j);
   function along(l){let v=2*PI*l/cnt;return add(mul(i,Math.cos(v)),mul(k,Math.sin(v)))}
   for(let l=0;l<cnt;l++){
     let u=along(l),v=along(l+1),u0=add(a,mul(u,r)),u1=add(b,mul(u,r2)),v0=add(a,mul(v,r)),v1=add(b,mul(v,r2));
     face([u0,u1,v1,v0],c,m,null,null,[u,u,v,v]);
     if(cap){face([u0,v0,a,a],c,m);face([v1,u1,b,b],c,m)}
   }
 }
 function pole(x,y,z,h,r,c,m='metal',cnt=10,r2=r){tube([x,y,z],[x,y+h,z],r,c,m,cnt,r2)}
 function hit(x,X,z,Z,y=0,Y=2.5,id=tag){
   let [a,b,d]=point([(x+X)/2,(y+Y)/2,(z+Z)/2]);
   obstaculos.push({id,x:a,y:b,z:d,w:X-x,h:Y-y,d:Z-z,angle:Math.atan2(-axes[0][2],axes[0][0])})
 }
 function wall(x,X,y,Y,z,Z,c=I,m='paint',id=tag){block(x,X,y,Y,z,Z,c,m);hit(x,X,z,Z,y,Y,id)}
 function light(x,y,z,power,r=.4,warm=0){luces.push([...point([x,y,z]),power,r,warm])}
 function anchor(id,x,y,z){anclas.push({id,p:point([x,y,z])})}
 function door(id,x,y,z,a){
   let o={id,x,y,z,angle:a,leaves:[],t:0,open:false};puertas.push(o);return o;
 }
 // Leaf vertices in local coordinates. Hinge and translation drive both render and collider.
 function leaf(door,x,z,a,w,d,spin,slide,draw){
   // La malla de la hoja vive en el espacio del pivote.
   const origin=t;t=[0,0,0];
   hoja=piezas.length;
   let l={door,hoja,x,z,a,w,d,spin,slide};piezas.push(l);door.leaves.push(l);
   group(door.id,draw);hoja=-1;t=origin;
 }
 const actores=[], muestras=[];
 function actor(key,build){
  const link={key,tx:0,tz:0,cos:1,sin:0,door:{y:0},visible:false};
  hoja=100+actores.length;actores.push(link);build();hoja=-1;return link
 }
 function muestra(x,y,z,size,brand,angle){
   const [X,Y,Z]=point([x,y,z]);
   muestras.push({x:X,y:Y,z:Z,size,brand,angle:Math.atan2(-axes[0][2],axes[0][0])+angle,rack:tag})
 }
 // Conserva los UV del atlas de la nave para los paños que ahora tienen un vano.
 function referenciaLuz(fn){const i=caras.length;fn();for(let j=i;j<caras.length;j++)caras[j].soloAtlas=true}
 const ctx={referenciaLuz,p,muestraLista:muestras,actor,muestra,PI,N,E,S,W,P,A,I,G,K,AL,ST,WH,rand,at,tilt,group,box,block,face,xy,sign,plaque,beam,tube,pole,hit,wall,light,anchor,door,leaf};
 QX.partes.forEach(fn=>fn(ctx));
 return {actores,muestras,caras,obstaculos,puertas,piezas,luces,anclas,p};
};
