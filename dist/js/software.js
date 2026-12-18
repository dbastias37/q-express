/* Low-resolution compatibility path for browsers with neither WebGL context.
   Same meshes, camera, lightmap, depth buffer and door transforms. */
QX.raster=function(canvas,scene,assets,batches,baked){
 const output=canvas.getContext('2d',{alpha:false}),screen=document.createElement('canvas'),ctx=screen.getContext('2d');
 const fr=QBitsCulling.createFrustum(),stats={baked,version:0,batches:batches.length};
 const read=img=>{
   let c=document.createElement('canvas');c.width=img.width;c.height=img.height;
   const cc=c.getContext('2d');cc.drawImage(img,0,0);
   let pixels=cc.getImageData(0,0,c.width,c.height).data;
   let out={w:c.width,h:c.height,buf:pixels};c.width=c.height=1;return out;
 };
 const booksTexture=read(QX.arteLibreria());let bookSheet=false,emergency=false;const powerTexture=QX.powerArt?read(QX.powerArt):null;
 const toyTexture=read(QX.arteDopamine()),retail=read(QX.arteOcho(1)),art=read(assets.im),illum=baked?read(assets.luz):null;
 const live=assets.live,info=live?read(live.sheet):art;
 let guiaTex,guiaVersion=-1;
 let revision=live?.version,foreground=false,neon=0;
 let luz=1,rojo=0,verde=0,azul=0;
 const textures=[null,...['madera','hormigon','metal','kraft'].map(k=>read(QExpressMateriales.crear(k)))];
 function bilinear(buf,offset,stride,x,y){
   const next=offset+stride;
   return (buf[offset]*(1-x)+buf[offset+4]*x)*(1-y)+(buf[next]*(1-x)+buf[next+4]*x)*y
 }
 let W=0,H=0,focus,image,Z,out;
 for(const b of batches){b.data=b.original?b.data.subarray(0,b.activos):new Float32Array(b.data);planos(b)}
 function planos(b){
   const a=b.data,n=b.plane=new Float32Array(a.length/42*4);
   for(let i=0,j=0;i<a.length;i+=42,j+=4){
     const u=a[i+14]-a[i],v=a[i+15]-a[i+1],w=a[i+16]-a[i+2],x=a[i+28]-a[i],y=a[i+29]-a[i+1],z=a[i+30]-a[i+2];
     n[j]=v*z-w*y;n[j+1]=w*x-u*z;n[j+2]=u*y-v*x;
     n[j+3]=n[j]*a[i]+n[j+1]*a[i+1]+n[j+2]*a[i+2]
   }
 }
 // Camera-space vertices are clipped before division. Attributes are perspective correct.
 function drawTri(a,b,c,arr,j){
   let za=1/a[2],zb=1/b[2],zc=1/c[2];
   let CX=W*.5*(1+(scene.inspection?.[0]||0)),CY=H*.5*(1-(scene.inspection?.[1]||0));
   let ax=CX+focus*a[0]*za,ay=CY-focus*a[1]*za;
   let bx=CX+focus*b[0]*zb,by=CY-focus*b[1]*zb;
   let cx=CX+focus*c[0]*zc,cy=CY-focus*c[1]*zc;
   let det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
   if(det>=-.016)return;
   let x0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.ceil(Math.max(ax,bx,cx)));
   let y0=Math.max(0,Math.floor(Math.min(ay,by,cy))),y1=Math.min(H-1,Math.ceil(Math.max(ay,by,cy)));
   if(x1<x0||y1<y0)return;
   const ma=(by-cy)/det,na=(cx-bx)/det,mb=(cy-ay)/det,nb=(ax-cx)/det;
   const id=arr[j+9]|0,tx=id===33?(bookSheet===4?guiaTex:bookSheet===3?powerTexture:bookSheet?booksTexture:toyTexture):id>23?null:id>=21?retail:id===20?info:id>=14?art:textures[id],base=id<9,alpha=id===34?.23:id===35?.185:id===25?.52:id===26?.22:id===27?.33:id===9?.141:id===10?.79:1;
   const red=arr[j+6]*255,green=arr[j+7]*255,blue=arr[j+8]*255;
   const lit=baked&&base&&a[5]>=0,ambient=id===7?.56+.23*arr[j+4]+.24*neon:id===8?.94+.06*neon:base?.815+.15*arr[j+4]-.061*arr[j+5]+.04*arr[j+3]:1;
   for(let y=y0;y<=y1;y++){
    let ba=(x0+.5-cx)*ma+(y+.5-cy)*na,bb=(x0+.5-cx)*mb+(y+.5-cy)*nb;
    for(let x=x0,idx=y*W+x;x<=x1;x++,idx++,ba+=ma,bb+=mb){
     let bc=1-ba-bb;
     if(ba<0||bb<0||bc<0)continue;
     let aa=ba*za,ab=bb*zb,ac=bc*zc,depth=aa+ab+ac;
     const compared=foreground?depth+100:depth; if(compared<=Z[idx])continue;
     let r=red,g=green,b0=blue;
     if(tx){
       let u=(a[3]*aa+b[3]*ab+c[3]*ac)/depth,v=(a[4]*aa+b[4]*ab+c[4]*ac)/depth;
       // Los materiales se repiten, pero los extremos de un atlas se fijan.
       if(id<14){
         u-=Math.floor(u);v-=Math.floor(v);
         const it=(((v*tx.h)|0)*tx.w+((u*tx.w)|0))<<2;
         r*=tx.buf[it]/255;g*=tx.buf[it+1]/255;b0*=tx.buf[it+2]/255
       }else{
         u=Math.max(0,Math.min(tx.w-1.00001,u*tx.w-.5));
         v=Math.max(0,Math.min(tx.h-1.00001,v*tx.h-.5));
         const it=((v|0)*tx.w+(u|0))<<2,du=u-(u|0),dv=v-(v|0),stride=tx.w<<2;
         if(bilinear(tx.buf,it+3,stride,du,dv)<124)continue;
         r*=bilinear(tx.buf,it,stride,du,dv)/255;
         g*=bilinear(tx.buf,it+1,stride,du,dv)/255;
         b0*=bilinear(tx.buf,it+2,stride,du,dv)/255;
       }
     }
     if(id===19){
       const shadow=luz*(1-.68*r/255*(1-neon)),white=.74*g*neon,amber=.74*b0*neon;
       r=16*shadow+rojo+white+amber;g=59*shadow+verde+white+.7294*amber;b0=70*shadow+azul+white+.2235*amber
     }
     if(lit){
       let u=(a[5]*aa+b[5]*ab+c[5]*ac)/depth,v=(a[6]*aa+b[6]*ab+c[6]*ac)/depth;
       let it=(((v*illum.h)|0)*illum.w+((u*illum.w)|0))<<2;
       r*=illum.buf[it]/175;g*=illum.buf[it+1]/175;b0*=illum.buf[it+2]/175
     }else{r*=ambient;g*=ambient;b0*=ambient}
     if(!emergency&&scene.failure){
       const v=scene.failure,k=id===11||id===16;
       r=r*(1-v)+(k?12:r*.235+5)*v;g=g*(1-v)+(k?16:g*.315+7)*v;b0=b0*(1-v)+(k?17:b0*.425+11)*v
     }else if(!emergency&&luz<1&&id!==7&&id!==8&&id!==19){r=r*luz+rojo;g=g*luz+verde;b0=b0*luz+azul}
     const o=idx<<2;
     if(alpha<1){r=r*alpha+out[o]*(1-alpha);g=g*alpha+out[o+1]*(1-alpha);b0=b0*alpha+out[o+2]*(1-alpha)}
     out[o]=r;out[o+1]=g;out[o+2]=b0;Z[idx]=compared
    }
   }
 }
 const points=[[],[],[]];
 function clip(a,b,c,arr,i){
   const near=.04;
   if(a[2]<near&&b[2]<near&&c[2]<near)return;
   if(a[2]>=near&&b[2]>=near&&c[2]>=near){drawTri(a,b,c,arr,i);return}
   let poly=[],last=c;
   for(let v of [a,b,c]){
     if((last[2]>=near)!==(v[2]>=near)){
       let t=(near-last[2])/(v[2]-last[2]);
       poly.push(last.map((n,k)=>n+(v[k]-n)*t))
     }
     if(v[2]>=near)poly.push(v);last=v
   }
   for(let j=1;j<poly.length-1;j++)drawTri(poly[0],poly[j],poly[j+1],arr,i)
 }
 function draw(cam,yaw,pitch,scale=1,still=false){
   if(live?.guia&&guiaVersion!==live.guia.version){
     guiaTex=read(live.guia.paper);guiaVersion=live.guia.version
   }
   if(live&&revision!==live.version){
    for(let [x,y,src] of live.pull()){
      const w=src.width,h=src.height,chunk=src.getContext('2d').getImageData(0,0,w,h).data;
      for(let j=0;j<h;j++)info.buf.set(chunk.subarray(j*w*4,(j+1)*w*4),((y+j)*info.w+x)*4)
    }
    revision=live.version
   }
   let asp=canvas.width/canvas.height,f=1.456*scale*Math.min(1,asp/1.13),size=Math.min(1,Math.sqrt((still?1040000:319000)/(canvas.width*canvas.height)));
   if(W!==Math.round(canvas.width*size)||H!==Math.round(canvas.height*size)){
     W=screen.width=Math.round(canvas.width*size);H=screen.height=Math.round(canvas.height*size);
     Z=new Float64Array(W*H);image=ctx.createImageData(W,H);out=image.data
   }
   const [dusk,night,locked]=scene.turno||[0,0,0];
   neon=Math.max(0,Math.min(1,(night-.18)/.70));neon*=neon*(3-2*neon);
   // Aplicar los dos filtros ambientales antes de componer el neón para
   // conservar los blancos y el ámbar también en equipos sin WebGL.
   const frio=dusk||night?(cam[2]<0?.6:.24)*night+.22*locked:0,calido=.13*dusk*(1-frio);
   luz=1-frio-calido;rojo=242*calido+10*frio;verde=113*calido+23*frio;azul=41*calido+58*frio;
   const skyR=(163+84*dusk-151*night)*luz+rojo,skyG=(205-54*dusk-185*night)*luz+verde,skyB=(232-105*dusk-187*night)*luz+azul;
   Z.fill(0);new Uint32Array(out.buffer).fill(0xff000000|(skyB<<16)|(skyG<<8)|skyR);focus=H*.5*f;
   fr.set(cam,yaw,pitch,asp,f);
   const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
   stats.calls=stats.vertices=0;
   for(let b of batches)b.dist=Math.hypot(b.mid[0]-cam[0],b.mid[1]-cam[1],b.mid[2]-cam[2])-b.r*.52;
   batches.sort((a,b)=>a.pass-b.pass||a.dist-b.dist);
   const frame=QX.figuras22?.prepare(scene,cam,fr,true);
   QX.rubor(frame,scene.rubor);
   let pendiente=!!frame?.streams.length;
   function figurasOpacas(){
     if(!pendiente)return;
     pendiente=false;
     const v=scene.failure||0;
     QX.figuras22.raster(frame,W,H,focus,cam,cy,sy,cp,sp,Z,out,
       luz*(1-v)+.31*v,rojo*(1-v)+5*v,verde*(1-v)+7*v,azul*(1-v)+11*v,stats)
   }
   for(let b of batches){
     if(pendiente&&b.pass>0)figurasOpacas();
     if(b.pass===1.98)continue;
     const ref=b.leaf>=100?scene.actores[b.leaf-100]:scene.piezas[b.leaf];
     if(ref?.wrapped||scene.inspection&&(!ref?.copies||ref.key.startsWith('m14')))continue;
     for(const l of ref?.copies||[ref]){
     if(frame?.hidden.has(l))continue;
     if(l&&(l.visible===false||b.leaf>=100&&!l.hand&&!fr.intersectsSphere(l.tx,l.door.y,l.tz,l.radius||.74)))continue;
     if(b.original){
       const mesh=QX.pliegues(b,l);
       if(mesh){b.data=mesh;planos(b)}
     }
     foreground=!!l?.hand;
     const cv=Math.cos(l?.pitch||0),sv=Math.sin(l?.pitch||0),cr=Math.cos(l?.roll||0),sr=Math.sin(l?.roll||0),size=l?.size||1;
     if(!l&&!fr.intersectsSphere(...b.mid,b.r))continue;
     emergency=!!ref?.emergencyLight;bookSheet=b.toyBatch>=2?b.toyBatch:false;let arr=b.data;
     stats.calls++;stats.vertices+=arr.length/14;
     const C=l?l.cos:1,S=l?l.sin:0,X=(l?l.tx:0)-cam[0],Y=(l?l.door.y:0)-cam[1],Z0=(l?l.tz:0)-cam[2];
     const n=b.plane;
     for(let i=0,o=0;i<arr.length;i+=42,o+=4){
       if(!l&&n[o]*cam[0]+n[o+1]*cam[1]+n[o+2]*cam[2]<=n[o+3])continue;
       if(l?.pool&&arr[i+9]===25&&l.pool[0]*arr[i]+l.pool[1]*arr[i+1]+l.pool[2]*arr[i+2]>l.pool[3])continue;
       let mask=31;
       for(let j=0,k=i;j<3;j++,k+=14){
         let ax=arr[k],ay=arr[k+1],dz=arr[k+2];
         if(l?.pinch){
            const t=l.pinch,g=Math.exp(-((ay*57)**2));
            ax*=1+t*(.196-.676*g);ay*=1+.36*t;dz*=1+t*(.195-.306*g)
         }
         const dx=(ax*cr-ay*sr)*size,dy=(ax*sr+ay*cr)*size;dz*=size;
         const az=dz*cv+dy*sv;
         let x=dx*C+az*S+X,y=dy*cv-dz*sv+Y,z=az*C-dx*S+Z0;
         let u=x*cy-z*sy,w=x*sy+z*cy,h=sp*w+cp*y,d=-w*cp+y*sp;
         mask&=(u*f>d*asp?1:0)|(u*f< -d*asp?2:0)|(h*f>d?4:0)|(h*f< -d?8:0)|(d<.04?16:0);
         let v=points[j];v[0]=u;v[1]=h;v[2]=d;v[3]=arr[k+10];v[4]=arr[k+11];v[5]=arr[k+12];v[6]=arr[k+13]
       }
       if(!mask)clip(points[0],points[1],points[2],arr,i)
     }
   }
   }
   figurasOpacas();ctx.putImageData(image,0,0);
   output.drawImage(screen,0,0,canvas.width,canvas.height);
   stats.resolution=[W,H]
 }
 return {draw,stats,gl:null};
};
