// Superficies 2.1 · Sólo el entorno comparte este programa. Los objetos,
// personajes, letras y pantallas conservan los programas y atributos originales.
QX.superficies21=(()=>{
 'use strict';
 const hashes=[3159156320, 4078427538, 4052688441, 1085440979, 1831398971, 2114410833];
 async function cargar(img){
   const hash=hashes[QX.local.i||0];
   if(!hash||typeof WebGL2RenderingContext==='undefined')return null;
   try{
     const [solar,probes]=await Promise.all([img('marca/sol-'+hash+'.webp'),img('marca/ambientes21.webp')]);
     return {hash,solar,probes}
   }catch{return null} // Versiones sin los mapas opcionales.
 }

 // Caras decorativas del mostrador. No forman parte del mapa físico ni de
 // scene.caras y se crean después de asignar las UV del mapa de luz.
 function detalles(p){
   const faces=[];
   function face(v,c,m,n){
     if(!n){
       const a=v[1].map((x,i)=>x-v[0][i]),b=v[3].map((x,i)=>x-v[0][i]);
       const t=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
       const d=Math.hypot(...t);if(d<1e-9)return;
       n=t.map(x=>x/d)
     }
     faces.push({v,n,c,m,hoja:-1,tag:'acabado'})
   }
   const z=p.hall[3],y=p.cubierta;
   function frente(x,X,Y,H,Z,c,m){
     face([[X,Y,Z],[x,Y,Z],[x,H,Z],[X,H,Z]],c,m,[0,0,-1])
   }
   function planta(x){
     const Z=z-.186;
     function arc(i,h,r){
       const a=i*Math.PI/9;return [x+Math.cos(a)*r,y+h,Z+Math.sin(a)*r]
     }
     for(let i=0;i<18;i++){
       const a=arc(i,.007,.087),b=arc(i+1,.007,.087),c=arc(i,.155,.107),d=arc(i+1,.155,.107);
       const e=arc(i,.175,.108),f=arc(i+1,.175,.108);
       face([a,c,d,b],'#e9dfd2','satin');
       face([c,e,f,d],'#be9562','metal');
       face([e,f,[x,y+.175,Z],[x,y+.175,Z]],'#49382b','mat',[0,1,0]);
       face([arc(i,.002,.113),[x,y+.002,Z],[x,y+.002,Z],arc(i+1,.002,.113)],'#765738','wood',[0,1,0])
     }
     const colors=['#2d6852','#619454','#437a5d','#366846','#729745'];
     for(let j=0;j<18;j++){
       const theta=j*2.4,t=j/18,c=Math.cos(theta),s=Math.sin(theta);
       function pt(u,l){
         const r=(.18-.133*t)*(.22+u),w=l*.043*Math.sin(Math.PI*u)**.72;
         const h=.169+(.23+t*.204)*(1-(1-u)**1.8)-.102*u*u*(1-t)-.27*Math.abs(w);
         return [x+c*r-s*w,y+h,Z+s*r+c*w]
       }
       for(let k=0;k<4;k++)for(let side of [-1,1]){
         const a=k/4,b=a+.25;
         const v=[pt(a,0),pt(b,0),pt(b,side),pt(a,side)];
         if(!k)v.push(v.shift());
         if(k===3)v.unshift(v.pop());
         face(v,colors[j%5],'mat');face(v.slice().reverse(),colors[j%5],'mat')
       }
     }
   }
   // Las ventanillas cambian en cada sucursal. Reservar el espacio de las
   // balanzas, de la puerta del personal y de cada abertura.
   const ventanas=p.vanos.slice().sort((a,b)=>a[0]-b[0]);
   for(const [a,b] of p.mesones){
     const list=ventanas.filter(([l,r])=>l>=a&&r<=b);
     // En la sucursal de cuatro ventanillas queda un paño libre al final.
     if(list.length&&b-list[list.length-1][1]>1.42)list.push([list[list.length-1][1]+1.02]);
     frente(a+.03,b-.03,y-.097,y-.076,z-.381,'#bb905d','metal');
     for(let j=0;j<list.length;j++){
       const left=j?list[j-1][1]:a,right=list[j][0],w=right-left;
       if(w<.51)continue;
       const l=left+.079,r=right-.079,mid=(l+r)/2;
       frente(l,r,y,3.12,z-.015,'#5d4332','mat');
       const n=Math.max(2,Math.round((r-l)/.08)),pitch=(r-l)/n;
       for(let k=0;k<n;k++){
         const x=l+k*pitch,X=x+pitch*.83;
         frente(x,X,y,3.12,z-.05,k%3?'#cb9775':'#d8a982','wood');
         for(const side of [x,X]){
           const v=[[side,y,z-.05],[side,3.12,z-.05],[side,3.12,z-.015],[side,y,z-.015]];
           face(side===x?v.reverse():v,'#966848','wood')
         }
       }
       if(w>.70&&Object.values(QX.local.balanzas).every(v=>Math.abs(mid-v)>.54))planta(mid)
     }
   }
   return faces
 }
 // Radios ópticos de hasta 8 mm. El código de cada esquina ocupa cuatro
// bytes extra en la GPU, sin alterar posiciones, UV, el horneado ni los lotes.
function biseles(g,prog,store,batches){
 const attr=g.getAttribLocation(prog,'aBisel');
 if(attr<0)return ()=>{};
 const bytes=new Uint8Array(store.length/14*4);
 for(const b of batches){
   // Las hojas, personas, manos, objetos, vinilos y transparencias quedan fuera.
   if(!b.fondo21)continue;
   for(let k=b.first*14,end=(b.first+b.count)*14;k<end;k+=84){
     const id=store[k+9];
     if(id>6||id===2||id===4)continue;
     const axis=Math.abs(store[k+3])>.999999?0:Math.abs(store[k+4])>.999999?1:Math.abs(store[k+5])>.999999?2:-1;
     if(axis<0)continue;
     // El orden de QX.lotes es A,B,C,A,C,D. Solo se redondean rectángulos
     // paralelos a los ejes, sin tratar los cortes diagonales como aristas.
     const i=k+(axis+1)%3,j=k+(axis+2)%3,x=store[i],y=store[j],X=store[i+28],Y=store[j+28];
     const w=Math.abs(X-x),h=Math.abs(Y-y);
     if(Math.min(w,h)<.006||Math.max(w,h)>4.5)continue;
     const horizontal=store[i+14]===X&&store[j+14]===y&&store[i+70]===x&&store[j+70]===Y;
     if(!horizontal&&!(store[i+14]===x&&store[j+14]===Y&&store[i+70]===X&&store[j+70]===y))continue;
     if(Math.max(store[k+1],store[k+29])<.012&&store[k+2]<0.)continue;
     const r=Math.min(.008,Math.min(w,h)*.115);
     const u=Math.round(4*Math.sqrt(w/r)),v=Math.round(4*Math.sqrt(h/r));
     if(u>255||v>255)continue;
     const a=+(x<X),c=2+ +(y<Y),t=k/14*4;
     for(let q=0;q<6;q++){
       const right=q===2||q===4||(horizontal?q===1:q===5);
       const top=q===2||q===4||(horizontal?q===5:q===1);
       bytes[t+q*4+(right?a^1:a)]=u;
       bytes[t+q*4+(top?c^1:c)]=v;
     }
   }
 }
 const buf=g.createBuffer();
 if(!buf)throw Error('No se pudo reservar el búfer de biseles');
 const prior=g.getParameter(g.ARRAY_BUFFER_BINDING);
 g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,bytes,g.STATIC_DRAW);
 g.bindBuffer(g.ARRAY_BUFFER,prior);
 function world(){
   g.bindBuffer(g.ARRAY_BUFFER,buf);
   g.enableVertexAttribArray(attr);
   g.vertexAttribPointer(attr,4,g.UNSIGNED_BYTE,false,4,0);
 }
 return world;
};

 const vert=`#version 300 es
precision highp float;
in vec3 pos,normal;
in vec4 tint,tex,aBisel;
uniform vec3 uCamera;
uniform vec2 uLook;
uniform float uAspect,uFocal;
uniform vec4 pose;
uniform float lift;
centroid out vec3 n,p;
centroid out vec4 tc,edgeD;
flat out vec4 tone;
out float depth;
vec3 spin(vec3 v){return vec3(pose.z*v.x+pose.w*v.z,v.y,pose.z*v.z-pose.w*v.x);}
void main(){
 float sy=sin(uLook.x),cy=cos(uLook.x),sp=sin(uLook.y),cp=cos(uLook.y);
 vec3 right=vec3(cy,0.,-sy),up=vec3(sy*sp,cp,cy*sp),forward=vec3(-sy*cp,sp,-cy*cp);
 p=spin(pos)+vec3(pose.x,lift,pose.y);
 n=spin(normal);
 vec3 relative=p-uCamera;
 depth=dot(relative,forward);
 float nearClip=.04,farClip=60.;
 gl_Position=vec4(dot(relative,right)*uFocal/uAspect,dot(relative,up)*uFocal,
    (farClip+nearClip)/(farClip-nearClip)*depth-2.*farClip*nearClip/(farClip-nearClip),depth);
 tc=tex;tone=tint;edgeD=aBisel*aBisel*(1./16.);
}`;
 const frag=`#version 300 es
precision highp float;
out vec4 pixel;
centroid in vec3 n,p;
centroid in vec4 tc,edgeD;
flat in vec4 tone;
in float depth;
uniform vec3 uCamera,turno,sun;
uniform float failure,front;
uniform vec2 screenSize;
uniform sampler2D wood,metal,concrete,lum,solar,probes,detailMap;
float sat(float v){return clamp(v,0.,1.);}
float sqr(float a){return a*a;}
float schlick(float x){float t=1.-sat(x);return t*t*t*t*t;}
float extAt(vec3 w){
 return (1.-smoothstep(-.5,1.25,w.z+front))*mix(1.,smoothstep(-16.55,-15.1,w.z),1.-step(3.7,w.y));
}
// A box-projected local radiance field. Low roughness keeps the shape of lamps.
vec3 reflection(vec3 v,vec3 w,float rough){
 vec3 center,lo,hi;
 float row;
 if(w.z< -15.36&&w.y<3.9){
   row=w.x<11.15?6.:7.;
   center=vec3(row<6.5?5.8:16.5,1.5,-18.1);if(w.x>21.7)center.x=23.5;
   lo=center-vec3(4.85,1.5,4.3);hi=center+vec3(4.85,1.83,2.77);
 }else if(w.z< -.05-front){
   row=5.;center=vec3(11.,1.8,-7.5);
   lo=vec3(-14.,-.15,-15.48);hi=vec3(42.,13.,.12);
 }else if(w.z<4.055&&w.x<19.4&&w.y<3.2){
   row=clamp(floor(w.x/6.4),0.,2.);center=vec3(3.2+6.4*row,1.45,1.8);
   lo=vec3(0.,0.,-.13);hi=vec3(19.32,3.16,4.05);
 }else if(w.y>2.85&&w.z>9.77&&w.x>9.7&&w.x<19.54){
   row=4.;center=vec3(14.5,4.4,12.4);
   lo=vec3(9.7,2.88,9.75);hi=vec3(19.33,5.85,15.21);
 }else{
   row=3.;center=vec3(11.,2.4,7.9);
   lo=vec3(-.1,0.,3.92);hi=vec3(19.45,5.86,15.26);
 }
 vec3 b=mix(lo,hi,step(vec3(0.),v));
 vec3 ds=(b-clamp(w,lo+.012,hi-.012))/(v+vec3(.000001));
 vec3 dir=normalize(w-center+v*min(ds.x,min(ds.y,ds.z)));
 float U=.5+atan(dir.z,dir.x)*.15915494;
 float V=.5-asin(clamp(dir.y,-1.,1.))*.31830989;
 return textureLod(probes,vec2(U,(row+clamp(V,.02,.98))*.125),rough).rgb;
}
vec3 edgeNormal(){
 vec3 N=normalize(n);
 vec4 a=1.-smoothstep(vec4(0.),vec4(1.),edgeD);
 vec2 t=vec2(a.y-a.x,a.w-a.z)*(1.-smoothstep(vec2(.6),vec2(2.),fwidth(edgeD.xz)));
 vec3 warp=abs(N.x)>.99?vec3(0,t):abs(N.y)>.99?vec3(t.y,0,t.x):vec3(t,0);
 return normalize(N+.83*warp*(1.-smoothstep(3.,10.,depth)));
}
vec3 finishColor(vec3 col,float outside){
 float night=turno.y,dusk=turno.x;
 vec3 fog=mix(mix(vec3(.76,.87,.97),vec3(1.,.745,.53),dusk),vec3(.155,.201,.365),night);
 float f=min(.64,max(0.,depth-3.)*.0047+max(0.,depth-11.)*.009);
 vec3 c=max(vec3(0),col);
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.077);
 vec3 b=max(c-.807,vec3(0));
 c=min(c,.807)+.193*b/(b+.193);
 c=mix(c,fog,f);
 vec2 pos=gl_FragCoord.xy/screenSize-.5;
 return c*(1.045-.425*dot(pos,pos));
}
vec3 glassColor(vec3 N,vec3 V,float ext){
 vec3 R=reflect(-V,N);
 vec3 sky=mix(vec3(.21,.34,.51),vec3(.96,.87,.735),turno.x);
 vec3 q=p+N*.17;
 vec3 env=reflection(R,q,.45);
 float fade=step(-15.3,q.z)*step(q.z,-.1);
 float m=smoothstep(.07,.9,R.y);
 env=mix(env,sky,m*fade*.62);
 env*=mix(vec3(1.),vec3(.24,.39,.69),turno.y*fade);
 float spec=pow(sat(dot(R,sun)),185.)*(1.-turno.y);
 return env*vec3(.91,.99,1.045)+vec3(.032,.046,.058)+spec*vec3(1.5,1.04,.47);
}
vec3 shadeSurface(vec3 base,float id,vec3 V,float ext){
 vec3 N=edgeNormal();
 float dusk=turno.x,night=turno.y;
 bool hasMap=tc.z>.00002;
 vec3 source=hasMap?texture(lum,tc.zw).rgb*(255./175.):vec3(.815+.14*N.y+.057*N.x-.065*N.z);
 vec3 ao=hasMap?texture(solar,tc.zw).rgb:vec3(ext*.82,.915,ext*.85);
 float visibility=mix(ao.b,ao.r,dusk);
 // El acabado y la energía especular son dos propiedades independientes.
 // Un acabado áspero ensancha el reflejo y elimina el borde de espejo.
 bool floorLike=N.y>.87;
 bool outsideGround=p.y<=.012 && p.z<=-.026 && p.z>=-15.55 && (id==0. || id==2. || id==5. || id==6.);
 bool pavement=outsideGround && id==2.;
 bool asphalt=pavement && p.y<-.12 && p.z<-4.27 && p.z>-12.7;
 bool woodFloor=id==1. && floorLike && p.y<.05;
 bool bareMetal=false;
 float micro=0.,f0=.009,rough=.84;
 vec3 albedo=base;
 vec2 uv=tc.xy/.84;
 // Fundir las vetas subpíxel antes del muestreo. No se aplica ruido de pantalla.
 float pixelSpan=length(fwidth(p));
 if(id==1.){
   bool vertical=p.z>3.8&&p.z<3.93&&abs(n.y)<.95&&p.y<3.2;
   vec2 coord=vertical?vec2(uv.y*.65,uv.x*.55):uv;
   vec3 t=texture(wood,coord).rgb;
   if(vertical){
     float phase=p.x*468.+2.*sin(5.*p.y)+.9*sin(p.y*11.);
     float gain=1.-smoothstep(1.,3.12,fwidth(phase));
     t*=.951+.038*sin(phase)*gain;
   }
   micro=(t.x-.831)*1.51;
   albedo*=clamp(t+vec3(1.09,.936,.77)*micro,0.,1.)*vec3(1.017,1.,.985);
   rough=clamp((woodFloor?.57:.74)-micro*.86,.46,.92);
   f0=woodFloor?.036:.018;
 }else if(id==2.){
   vec3 t=texture(concrete,uv).rgb;
   micro=(t.x-.71)*1.51;
   albedo*=t+micro*.83;
   if(pavement){
     // Árido rugoso. El poro se atenúa en los mipmaps al alejarse.
     float stone=texture(detailMap,p.xz*(asphalt?1.22:.84)/.84).r-.5;
     albedo*=1.+stone*1.51*(asphalt?.46:.21);
     albedo*=asphalt?vec3(.83,.815,.804):vec3(.96,.954,.951);
   }
   f0=floorLike?.013:.005;
   rough=clamp(.88-micro,.75,.98);
 }else if(id==3.){
   vec3 t=texture(metal,uv).rgb;
   // Acero y aluminio visibles frente a chapa pintada o lacada.
   float high=max(base.r,max(base.g,base.b)),low=min(base.r,min(base.g,base.b));
   bareMetal=high>.42&&high<.855&&high-low<.158;
   float brush=texture(detailMap,vec2(uv.x*.43,uv.y*.94)).g-.5;
   micro=(t.x-.93)*1.51;
   albedo*=t*1.036+micro*.57+brush*1.51*(bareMetal?.056:.012);
   f0=bareMetal?.165:(high<.36?.042:.025);
   rough=clamp((bareMetal?.34:(high<.36?.53:.666))+brush*(bareMetal?.205:.046)-micro,.24,.82);
 }else if(id==5.){
   // Mesón satinado y esmalte de los accesorios.
   float m=texture(detailMap,uv).b-.5;
   bool tile=floorLike&&(p.y<.012||abs(p.y-2.883)<.009);
   f0=tile?.03:.06;rough=(tile?.64:.44)+m*.13;
   micro=m;albedo*=1.+.026*m*1.51;
 }else if(id==6.){
   // La trama de las sillas y el felpudo no llevan barniz.
   if(p.y<1.&&p.z>=0.&&p.z<1.36){
     float weave=texture(detailMap,uv*2.45).a-.5;
     micro=weave;albedo*=1.+weave*.19*1.51;
   }
   f0=.004;rough=min(.99,.955+.07);

 }
 // Pendiente local de las vetas. La geometría y las UV de los mapas de luz se conservan.
 vec3 dpx=dFdx(p),dpy=dFdy(p);
 vec3 a1=cross(dpy,N),a2=cross(N,dpx);
 float determinant=dot(dpx,a1);
 float height=micro*.00069*1.35*.84;
 vec3 dh=sign(determinant)*(a1*dFdx(height)+a2*dFdy(height))/max(abs(determinant),1.e-10);
 N=normalize(N-dh);
 f0*=1.34;
 // El atlas original contiene un sol fijo. Eliminar la parte más luminosa
 // antes de sumar el iluminante que corresponde a esta hora.
 float facade=step(-.16-front,p.z)*step(p.z,4.01)*step(p.x,19.4);
 float capL=mix(.88,.69,night);
 float L=dot(source,vec3(.3,.55,.15));
 float smoothL=min(L,capL)+.09*max(L-capL,0.);
 source=mix(source,source*(smoothL/max(.001,L)),max(facade,night*.85));
 vec3 shading=source*mix(.31,1.012,ao.g);
 shading=shading*(.83+.24*shading);
 float hall=step(-.16-front,p.z)*step(p.z,4.01)*step(p.x,19.4);
 float nearWindow=(1.-smoothstep(-front,4.,p.z))*hall;
 vec3 ambient=mix(vec3(.915,.964,1.052),vec3(.827,.908,1.035),ext);
 ambient=mix(ambient,vec3(.72,.761,.886),dusk*(.9+.10*nearWindow));
 vec3 indirect=vec3(.014,.024,.033)+dusk*vec3(.029,.012,.007)*nearWindow;
 vec3 nightlight=mix(vec3(.856,.894,.982)-turno.z*vec3(.32,.31,.28),vec3(.20,.306,.567),ext);
 nightlight=mix(nightlight,vec3(1.05,.751,.463),.29*(1.-ext)*hall);
 ambient=mix(ambient,nightlight,night);
 vec3 warm=mix(vec3(1.,.906,.716),vec3(1.,.496,.149),dusk);
 float reach=sat(dot(N,sun));
 float intensity=visibility*(1.-night);
 float sunFactor=reach*intensity;
 vec3 sunlit=warm*1.09*sunFactor*mix(.68,1.47,dusk)*(1.-.33*ext);
 vec3 radiance=shading*ambient*sqrt(1.10);
 vec3 diffuse=sqrt(radiance*radiance+sunlit);
 vec3 c=albedo*diffuse+indirect*(1.-.45*ext);
 if(night>.005&&ext>.001){
   vec2 delta=p.xz-vec2(p.x<12.7?1.34:25.86,-11.24);
   vec3 street=mix(vec3(.235,.145,.053),vec3(.98,.594,.214),.97*exp(-dot(delta,delta)*.113));
   vec2 at=p.xz-vec2(clamp(p.x,.27,19.17),-.48-front);
   c+=albedo*night*ext*(street*.84*(1.-smoothstep(3.4,7.,p.y))+.81*vec3(1.,.64,.31)*exp(-dot(at,at)*.333)*(1.-smoothstep(2.35,3.4,p.y)));
 }
 if(hall>.1){
   float frontLight=(1.-smoothstep(.0,.36,abs(p.z-3.84)))*step(p.y,.888);
   float falloff=exp(-max(0.,.859-p.y)*6.3);
   c+=vec3(.39,.199,.045)*frontLight*falloff*(.7+.61*night);
   if(p.z>3.79){
     c+=vec3(.357,.167,.044)*exp(-abs(p.y-3.08)*3.3);
     if(p.x>15.4)c+=vec3(.56,.27,.062)*exp(-abs(p.y-2.078)*8.73)*exp(-abs(p.x-17.12)*.97);
   }
 }
 if(p.z+front<-.275&&p.z+front>-.57&&p.y>4.2){
   c+=vec3(.74,.424,.178)*night*exp(-abs(p.y-5.68)*2.1)*(.85+.15*cos(5.19*(p.x-.55)));
 }
 // Hormigón exterior, asfalto y pintura vial solo reciben iluminación difusa.
 // La decisión se toma por fragmento, incluso al mirar desde el interior.
 if(outsideGround)return c;
 float nv=sat(dot(N,V)),rim=schlick(nv);
 vec3 R=reflect(-V,N);
 float edge=sat(1.-dot(N,normalize(n)));
 float blur=clamp(rough+.23*smoothstep(.01,.08,pixelSpan),.12,1.);
 float polish=1.-blur;
 float shine=f0*(.64+.80*polish)+rim*1.02*.32*polish*polish;
 float specMask=.44+.56*ao.g;
 if(f0>=.024){
   vec3 env=reflection(R,p+N*.022,clamp(.28+blur*4.57,.4,3.));
   env*=mix(vec3(1.),vec3(.27,.42,.68),ext*night);
   // La pintura conserva su color incluso a ras del piso.
   float fresnel=min(bareMetal?.35:.14,shine)*specMask;
   env=mix(env,vec3(dot(env,vec3(.25,.62,.13))),blur*.28);
   c=mix(c,env,fresnel);
   c+=max(env-.64,vec3(0.))*f0*polish*.94*specMask;
 }
 if(f0>.006){
   float power=exp2(1.75+6.65*polish);
   float glint=pow(sat(dot(R,sun)),power)*polish*polish;
   c+=warm*intensity*glint*f0*3.24;
   vec3 area=normalize(vec3(-.4,.7,-.55));
   float panel=pow(sat(dot(R,area)),3.+42.*polish*polish);
   c+=vec3(.91,.96,1.)*(f0*(panel*(.17+polish)+.042)+edge*polish*.138)*specMask;
 }
 return c;
}

void main(){
 float id=tone.w;
 vec3 V=normalize(uCamera-p);
 float ext=extAt(p);
 if(id==9.||id==12.){
   vec3 N=normalize(n);
   float rim=schlick(dot(N,V));
   vec3 rgb=glassColor(N,V,ext);
   rgb+=max(rgb-.57,0.)*.34;
   float a=.144+.436*rim;
   if(id==12.){
     if(p.z< -15.4&&p.y>4.&&mod(floor(p.x/1.5)+floor(p.y/2.86),3.)<1.)
       rgb=mix(rgb,vec3(.99,.76,.43),turno.y*.82);
     a=1.;
   }else{
     if(p.z<0.)a*=1.-.28*turno.y;
     a+=min(.21,max(0.,rgb.r-.71)*.43);
   }
   pixel=vec4(finishColor(rgb,ext),a);
 }else{
   pixel=vec4(finishColor(shadeSurface(tone.rgb,id,V,ext),ext),1.);
 }
 // El tablero y las luces de emergencia siguen en el programa del juego.
 if(failure>.001&&p.z> -1.6&&p.x<19.55&&p.x>-.1){
   vec3 dark=pixel.rgb*vec3(.235,.315,.425)+vec3(.018,.028,.043);
   pixel.rgb=mix(pixel.rgb,dark,failure);
 }
}`;
 const quad=`#version 300 es
out vec2 v;
void main(){
 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
 gl_Position=vec4(v,1.,1.);
}`;
 const cielo=`#version 300 es
precision highp float;
in vec2 v;
out vec4 pix;
uniform vec3 right,forward,up,sun,turno;
uniform vec2 proj;
float hash(vec2 q){vec3 p=fract(vec3(q.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
void main(){
 vec3 dir=normalize(forward+v.x/proj.x*right+v.y/proj.y*up);
 vec2 coord=dir.xz/(max(.034,dir.y)+.08)*vec2(2.,3.55);
 float h=max(0.,dir.y);
 float glow=dot(sun,dir);
 float t=turno.x,night=turno.y;
 vec3 zen=mix(vec3(.165,.49,.812),vec3(.228,.314,.56),t);
 vec3 warm=mix(vec3(.934,.963,.994),vec3(1.04,.677,.428),t);
 vec3 c=mix(warm,zen,smoothstep(-.034,.87,h));
 float cloud=noise(coord)*.65+noise(coord*2.25)*.24+noise(coord*5.375)*.11;
 c=mix(c,mix(vec3(.997,.996,.971),vec3(1.,.739,.591),t),smoothstep(.48,.76,cloud)*.63);
 c+=vec3(.93,.671,.325)*(.21*pow(max(glow,0.),5.)+.69*pow(max(glow,0.),60.)+2.*smoothstep(.9993,.99995,glow));
 vec3 n=mix(vec3(.31,.309,.52),vec3(.027,.055,.137),smoothstep(.02,.65,h));
 vec2 z=dir.xz/max(.1,h)*184.;
 n+=vec3(smoothstep(.986,.998,hash(floor(z)))*max(0.,1.-length(fract(z)-.5)*2.)*.54);
 c=mix(c,n,night);
 pix=vec4(c,1.);
}`;
 const filtro=`#version 300 es
precision highp float;
in vec2 v;
out vec4 color;
uniform sampler2D source;

 uniform vec2 px;
 float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
 float lumTap(vec2 q){return luma(textureLod(source,q,0.).rgb);}
 // FXAA. Buscar los extremos a lo largo del borde. Interpolar solo en su normal.
 vec3 filterEdge(vec2 uv,vec3 original){
    vec2 x=vec2(px.x,0.),y=vec2(0.,px.y);
    float m=luma(original);
    float north=lumTap(uv+y),south=lumTap(uv-y),east=lumTap(uv+x),west=lumTap(uv-x);
    float hi=max(m,max(max(north,south),max(east,west)));
    float lo=min(m,min(min(north,south),min(east,west)));
    float contrast=hi-lo;
    if(contrast<max(.034,.104*hi))return original;
    float ne=lumTap(uv+x+y),nw=lumTap(uv-x+y);
    float se=lumTap(uv+x-y),sw=lumTap(uv-x-y);
    float eh=2.*abs(north+south-2.*m)+abs(ne+se-2.*east)+abs(nw+sw-2.*west);
    float ev=2.*abs(west+east-2.*m)+abs(ne+nw-2.*north)+abs(se+sw-2.*south);
    bool horizontal=eh>=ev;
    vec2 normal=horizontal?y:x;
    vec2 tangent=horizontal?x:y;
    float plus=horizontal?north:east,minus=horizontal?south:west;
    bool forward=abs(plus-m)>=abs(minus-m);
    if(!forward)normal=-normal;
    float neighbor=forward?plus:minus;
    float target=.5*(m+neighbor);
    float endThreshold=max(.009,.238*abs(m-neighbor));
    vec2 start=uv+.5*normal;
    float da=0.,db=0.,a=0.,b=0.;
    bool stopA=false,stopB=false;
    for(int i=1;i<=5;i++){
      float radius=i<3?float(i):(i==3?3.5:(i==4?5.5:9.));
      if(!stopA){da=radius;a=lumTap(start-radius*tangent)-target;stopA=abs(a)>=endThreshold;}
      if(!stopB){db=radius;b=lumTap(start+radius*tangent)-target;stopB=abs(b)>=endThreshold;}
      if(stopA&&stopB)break;
    }
    if(!stopA)da=13.;
    if(!stopB)db=13.;
    float nearest=da<db?a:b;
    float correction=((m-target)*nearest<0.)?.5-min(da,db)/(da+db):0.;
    float neighborhood=(2.*(north+south+east+west)+ne+nw+se+sw)/12.;
    float isolated=smoothstep(.04,1.,abs(neighborhood-m)/contrast);
    float amount=max(correction,.53*isolated*isolated);
    return textureLod(source,uv+normal*amount,0.).rgb;
 }

void main(){
  vec2 uv=v*.5+.5;
  color=vec4(filterEdge(uv,textureLod(source,uv,0.).rgb),1.);
}`;

 function crear(g,assets,buffer,store,batches,scene,binding,stats,original){
   const {solar,probes}=assets.acabados;
   const T=g.TEXTURE_2D;
   function program(v,f,names){
     const prog=g.createProgram();
     for(const [stage,src] of [[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){
       const shader=g.createShader(stage);
       g.shaderSource(shader,src);g.compileShader(shader);
       if(!g.getShaderParameter(shader,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(shader));
       g.attachShader(prog,shader);g.deleteShader(shader)
     }
     g.linkProgram(prog);
     if(!g.getProgramParameter(prog,g.LINK_STATUS))throw Error(g.getProgramInfoLog(prog));
     const out={prog};for(const name of names.split(' '))out[name]=g.getUniformLocation(prog,name);
     return out
   }
   const s=program(vert,frag,'uCamera uLook uAspect uFocal pose lift turno failure front screenSize sun wood concrete metal lum solar probes detailMap');
   const sky=program(quad,cielo,'right forward up proj sun turno');
   const aa=program(quad,filtro,'source px');
   g.useProgram(s.prog);
   g.uniform1i(s.wood,1);g.uniform1i(s.concrete,2);g.uniform1i(s.metal,3);g.uniform1i(s.lum,5);
   g.uniform1f(s.front,QX.local.frente||0);
   function upload(unit,name,pic,levels=1){
     const tex=g.createTexture();g.activeTexture(g.TEXTURE0+unit);g.bindTexture(T,tex);
     g.texStorage2D(T,levels,g.RGBA8,pic.width,pic.height);
     g.texSubImage2D(T,0,0,0,g.RGBA,g.UNSIGNED_BYTE,pic);
     g.texParameteri(T,g.TEXTURE_MIN_FILTER,levels>1?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);
     g.texParameteri(T,g.TEXTURE_MAG_FILTER,g.LINEAR);
     g.texParameteri(T,g.TEXTURE_WRAP_S,levels>1?g.REPEAT:g.CLAMP_TO_EDGE);
     g.texParameteri(T,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
     if(levels>1)g.generateMipmap(T);
     g.uniform1i(s[name],unit)
   }
   upload(8,'solar',solar);upload(9,'probes',probes,4);
   // Un mapa de detalle periódico. R árido, G cepillado, B esmalte, A tejido.
 // El filtrado trilineal suprime el grano demasiado fino en las vistas oblicuas.
 function grain(){
   const size=256,pixels=new Uint8Array(size*size*4);
   let seed=73846318;
   const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
   const line=Array.from({length:size},rnd);
   const chunk=Array.from({length:128*128},rnd);
   for(let y=0;y<size;y++)for(let x=0;x<size;x++){
     let i=(y*size+x)*4,d=rnd(),rock=chunk[(y>>1)*128+(x>>1)];
     pixels[i]=Math.round(255*(d*.61+rock*.31+rnd()*.08));
     pixels[i+1]=Math.round(255*(.76*line[y]+.24*d));
     pixels[i+2]=Math.round(255*(.33*(d+rnd()+rock)));
     pixels[i+3]=Math.round(255*(.46*((x+y)&1)+.29*(((x>>1)^(y>>1))&1)+.25*rnd()));
   }
   const detail=g.createTexture();g.activeTexture(g.TEXTURE0+10);g.bindTexture(T,detail);
   g.texImage2D(T,0,g.RGBA8,size,size,0,g.RGBA,g.UNSIGNED_BYTE,pixels);
   g.texParameteri(T,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
   g.texParameteri(T,g.TEXTURE_MAG_FILTER,g.LINEAR);g.generateMipmap(T);
   g.uniform1i(s.detailMap,10)
 }
 grain();
   const attr=['pos','normal','tint','tex'].map(n=>g.getAttribLocation(s.prog,n));
   const bevel=biseles(g,s.prog,store,batches);
   function setup(){
     attr.forEach((a,i)=>{g.enableVertexAttribArray(a);g.vertexAttribPointer(a,i>1?4:3,g.FLOAT,false,56,[0,12,24,40][i])});
     bevel()
   }
   if(g.getError()!==g.NO_ERROR)throw Error('Texturas 2.1 no disponibles');
   const opaques=batches.filter(b=>b.fondo21);
   const windows=batches.filter(b=>b.pass===2&&b.leaf<100);
   const rest=batches.filter(b=>!b.fondo21&&(b.pass!==2||b.leaf>=100));
   let target=null;
   function antialias(w,h){
     g.activeTexture(g.TEXTURE0+11);
     if(!target||target.w!==w||target.h!==h){
       if(target)g.deleteTexture(target.tex);
       const tex=g.createTexture();target={w,h,tex};
       g.bindTexture(T,tex);
       g.texStorage2D(T,1,g.RGB8,w,h);
       g.texParameteri(T,g.TEXTURE_MIN_FILTER,g.LINEAR);
       g.texParameteri(T,g.TEXTURE_MAG_FILTER,g.LINEAR);
       g.texParameteri(T,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);
       g.texParameteri(T,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
       if(g.getError()!==g.NO_ERROR){g.deleteTexture(tex);target.tex=null;stats.fxaa=false;return}
       stats.fxaa=true;
     }else if(!target.tex)return;
     else g.bindTexture(T,target.tex);
     g.copyTexSubImage2D(T,0,0,0,0,0,w,h);
     g.useProgram(aa.prog);g.uniform1i(aa.source,11);g.uniform2f(aa.px,1/w,1/h);
     pantalla()
   }
   function pantalla(){
     binding.unbind();g.disable(g.DEPTH_TEST);
     g.drawArrays(g.TRIANGLES,0,3);
     g.enable(g.DEPTH_TEST);stats.calls++;stats.vertices+=3
   }
   function draw(list,frustum){
     g.useProgram(s.prog);binding.bind(buffer,setup);
     let start=0,count=0,leaf=-1;
     g.uniform4f(s.pose,0,0,1,0);g.uniform1f(s.lift,0);
     function flush(){
       if(!count)return;
       g.drawArrays(g.TRIANGLES,start,count);stats.calls++;stats.vertices+=count;count=0
     }
     for(const b of list){
       if(b.leaf<0&&!frustum.intersectsSphere(...b.mid,b.r))continue;
       if(b.leaf!==leaf||b.first!==start+count)flush();
       if(b.leaf!==leaf){
         leaf=b.leaf;const o=scene.piezas[leaf];
         if(o){g.uniform4f(s.pose,o.tx,o.tz,o.cos,o.sin);g.uniform1f(s.lift,o.door.y)}
         else{g.uniform4f(s.pose,0,0,1,0);g.uniform1f(s.lift,0)}
       }
       if(!count)start=b.first;
       count+=b.count
     }
     flush()
   }
   function entorno(cam,yaw,pitch,asp,F,light,frustum){
     const w=g.drawingBufferWidth,h=g.drawingBufferHeight;
     const sy=Math.sin(yaw),cy=Math.cos(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
     const d=light[0],x=.37-1.09*d,y=1.3-.79*d,k=1/Math.hypot(x,y,1);
     g.useProgram(sky.prog);
     g.uniform3fv(sky.turno,light);g.uniform3f(sky.sun,x*k,y*k,-k);
     g.uniform2f(sky.proj,F/asp,F);g.uniform3f(sky.right,cy,0,-sy);
     g.uniform3f(sky.up,sy*sp,cp,cy*sp);g.uniform3f(sky.forward,-sy*cp,sp,-cy*cp);
     pantalla();
     g.useProgram(s.prog);g.uniform3fv(s.turno,light);g.uniform3f(s.sun,x*k,y*k,-k);
     g.uniform1f(s.failure,scene.failure||0);g.uniform2f(s.screenSize,w,h);
     g.uniform3fv(s.uCamera,cam);g.uniform2f(s.uLook,yaw,pitch);g.uniform1f(s.uAspect,asp);g.uniform1f(s.uFocal,F);
     draw(opaques,frustum);
     // La profundidad del escenario permanece intacta. Las letras, pantallas,
     // efectos, manos y jugadores se dibujan después sobre el color suavizado.
     if(w&&h)antialias(w,h);
     g.useProgram(original);g.activeTexture(g.TEXTURE0+7)
   }
   function cristales(frustum){
     g.enable(g.BLEND);g.depthMask(false);
     draw(windows,frustum);
     g.depthMask(true);g.disable(g.BLEND);
     g.useProgram(original)
   }
   return {entorno,cristales,rest}
 }
 return {cargar,crear,detalles}
})();
