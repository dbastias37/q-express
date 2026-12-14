/* Juguetes paramétricos. Los modelos de exhibición tienen menos segmentos.
   Eje Z local hacia la cámara. Las piezas móviles giran alrededor de su propio centro. */
(()=>{
const J=QX.dopamine,{items,Z}=J,pi=Math.PI,tau=2*pi,{sin,cos,hypot}=Math;
const dark='#131524',edge='#323344',rim='#becad5',bright='#f4f6f9',ink='#352337',milk='#fff5da';
const LEDs=['#08a9fe','#11e9bf','#fc4aa9','#ffc327'];
const pastels=[['#c1d8ea','#c1e6f7','#aee1fa','#b6dfff'],['#ff9361','#ffbabe','#cbe79d','#8adddb'],['#fbcf8e','#abc5fd','#8febdf','#fcbbdd']];
J.LEDs=LEDs;J.pastels=pastels;
// Longitudes de falange. Se reutilizan las mismas mallas para todos los agarres.
J.links=[.012,.017,.024,.033,.044,.059,.078,.102];
J.perlas=['#fa3d8f','#ff83b8','#6739d8','#38cffe','#afb2ff','#fff6ed','#463aaf'];
QX.partes.push(o=>{
 const {face,box,at,tilt,sign,group,actor,pole,tube}=o;
 const dot=(x,y,z,r,depth,col,m='abs',n=28)=>tube([x,y,z-depth/2],[x,y,z+depth/2],r,col,m,n);
 function piece(key,fn){const a=actor('o5j'+key,fn);a.copies=[]}
 // El orden de los vértices se conserva en conchas, biseles y perforaciones.
 function ring(x,y,z,ri,ro,d,col,m='alloy',n=36){
   const v=(i,r,a)=>[x+cos(i*tau/n)*r,y+sin(i*tau/n)*r,z+a*d*.5];
   for(let i=0;i<n;i++){
     const a=v(i,ro,1),b=v(i+1,ro,1),c=v(i+1,ri,1),e=v(i,ri,1);
     const f=v(i,ro,-1),g=v(i+1,ro,-1),h=v(i+1,ri,-1),k=v(i,ri,-1);
     face([a,b,c,e],col,m);face([f,k,h,g],col,m);
     face([a,f,g,b],col,m);face([k,e,c,h],col,m)
   }
 }
 function bubble(x,y,z,w,h,d,col,m='abs',n=18,l=12,pow=1){
   const sp=(v,b)=>Math.sign(v)*Math.abs(v)**b;
   const row=(a,b)=>{
     const u=sp(cos(a)*cos(b),pow),v=sp(sin(b),pow),q=sp(sin(a)*cos(b),pow);
     let nx=sp(u,2/pow-1)/w,ny=sp(v,2/pow-1)/h,nz=sp(q,2/pow-1)/d,r=hypot(nx,ny,nz);
     return [[x+w*u,y+h*v,z+d*q],[nx/r,ny/r,nz/r]]
   };
   let prev;
   for(let j=0;j<=l;j++){
     const next=Array.from({length:n},(_,i)=>row(tau*i/n,pi*(j/l-.5)*.99985));
     if(j)for(let i=0;i<n;i++){
       const k=(i+1)%n,a=[prev[i],next[i],next[k],prev[k]];
       face(a.map(e=>e[0]),col,m,null,null,a.map(e=>e[1]))
     }
     prev=next
   }
 }
 function spinner(p,low=false){
   const n=low?9:36,C=p.color;
   for(let k=0;k<3;k++){
     const a=k*tau/3;
     const rot=([x,y],z=0)=>[cos(a)*x-sin(a)*y,sin(a)*x+cos(a)*y,z];
     const outer=[];
     const arc=low?7:27;
     for(let j=0;j<=arc;j++){
       const t=(-.5+4*j/arc)*pi/3;outer.push([.01455*cos(t),.028+.01455*sin(t)])
     }
     const tail=[];
     for(let j=1;j<=(low?2:7);j++){
       const t=j/(low?2:7),s=1-t;
       tail.push([-.0126*s*s*s-.025*s*s*t-.022*s*t*t-.0135*t*t*t,.020725*s*s*s+.043*s*s*t+.034*s*t*t+.0135/Math.sqrt(3)*t*t*t])
     }
     outer.push(...tail,[0,0],...tail.slice().reverse().map(q=>[-q[0],q[1]]));
     const inside=outer.map(([x,y])=>{const t=Math.atan2(y-.028,x);return [.01112*cos(t),.028+.01112*sin(t)]});
     const z=.00355,depth=.00473;
     const lip=outer.map(([x,y],i)=>[x*.957, y-(i<=arc?y-.028:y)*.041]);
     for(let j=0;j<outer.length;j++){
       const t=(j+1)%outer.length;
       const shell=j!==arc+tail.length&&j!==arc+tail.length+1;
       for(const s of [-1,1]){
         let quad=[rot(lip[j],depth*s),rot(lip[t],depth*s),rot(inside[t],depth*s),rot(inside[j],depth*s)];
         face(s>0?quad:quad.reverse(),C,'abs');
         if(shell&&!low){
            quad=[rot(outer[j],z*s),rot(outer[t],z*s),rot(lip[t],depth*s),rot(lip[j],depth*s)];
            face(s>0?quad:quad.reverse(),C,'abs')
         }
       }
       const r=low?lip:outer,d=low?depth:z;
       if(shell)face([rot(r[j],d),rot(r[j],-d),rot(r[t],-d),rot(r[t],d)],C,'abs');
     }
     const [x,y]=rot([0,.028]);
     if(low){dot(x,y,.0047,.01138,.001,edge,'abs',n);dot(x,y,.0054,.00512,.001,bright,'alloy',n)}
     else{
       ring(x,y,0,.00528,.01139,.00987,dark,'abs',n);
       ring(x,y,0,.00417,.00564,.01015,p.variant===1?rim:edge,'alloy',n);
       for(const s of [-1,1]){
         ring(x,y,.00504*s,.0062,.00982,.00031,'#272735','abs',n);
         ring(x,y,.00523*s,.00997,.01054,.00031,p.variant===1?rim:'#4c4a51','alloy',n);
         ring(x,y,.00516*s,.00418,.00468,.00033,rim,'alloy',n)
       }
     }
   }
   dot(0,0,0,.01304,.0096,C,'abs',n)
 }
 function pivot(p,low=false){
   for(const s of low?[1]:[-1,1]){
     dot(0,0,s*.0053,.0119,.00124,dark,'abs',low?12:42);
     dot(0,0,s*.00636,.01147,.0017,p.color,'abs',low?12:42);
     if(!low){
       ring(0,0,s*.00717,.01024,.01122,.00033,p.color,'abs',42);
       bubble(0,0,s*.00701,.01074,.01074,.00146,p.color,'abs',22,8);
     }
   }
 }
 function squish(p,low=false){
   if(p.variant===0){
     bubble(0,-.002,0,.038,.034,.034,'#ff99a3','sponge',low?10:46,low?6:30,.77);
     for(let s of [-1,1]){
       bubble(.021*s,.026,.008,.0108,.0111,.0096,'#ff929a','sponge',low?6:19,low?4:12,.81);
       if(!low)bubble(.021*s,.027,.0154,.0072,.0062,.003,'#ffaeb5','sponge');
       bubble(.0155*s,-.003,.033,.0031,.0036,.0026,ink,'abs',low?5:14,low?3:9);
       if(!low){
         bubble(.0155*s-.00062,-.002,.03546,.00071,.00071,.00038,bright,'led',8,6);
         bubble(.023*s,-.0083,.029,.0044,.0023,.00235,'#f16b83','sponge');
         bubble(.018*s,-.0326,.01,.0106,.0054,.0105,'#fa808b','sponge')
       }
     }
     bubble(0,-.006,.0345,.0097,.0067,.0038,'#ffbfc2','sponge',low?7:24,low?5:16);
     for(let s of [-1,1])dot(.0034*s,-.006,.038,.00165,.0011,'#d55e73','sponge',low?5:12);
     if(!low)for(let i=0;i<24;i++){
       const pt=j=>[.0039*sin(j*.414),-.005+.0039*cos(j*.414),-.033-j*.00032];
       tube(pt(i),pt(i+1),.00132,'#ff899a','sponge',7)
     }
   }else if(p.variant===1){
     const pits=[[-.021,.017,.0091],[.011,.024,.0059],[.0001,.0003,.0078],[.022,-.008,.0051],[-.019,-.016,.0055],[.008,-.022,.0068]];
     // Seis caras acolchadas con cavidades cóncavas.
     const tile=f=>{
       const n=low?3:42,v=.037;
       function pt(i,j){
         let x=v*(2*i/n-1),y=v*(2*j/n-1),d=0,dx=0,dy=0;
         for(const [a,b,r] of pits){
           const q=((x-a)**2+(y-b)**2)/(r*r);
           if(q<1){
             d+=r*.62*(1-q)**1.45;
             const slope=1.798*(1-q)**.45/r;
             dx-=slope*(x-a);dy-=slope*(y-b)
           }
         }
         const r0=.0304,l=Math.max(-r0,Math.min(x,r0)),m=Math.max(-r0,Math.min(y,r0));
         const len=Math.hypot(x-l,y-m,v-r0),k=(v-r0)/len;
         const nx=(x-l)/len+dx,ny=(y-m)/len+dy,nz=(v-r0)/len,mag=hypot(nx,ny,nz);
         return [[l+(x-l)*k,m+(y-m)*k,r0+(v-r0)*k-d],[nx/mag,ny/mag,nz/mag]]
       }
       const grid=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>pt(i,j)));
       for(let i=0;i<n;i++)for(let j=0;j<n;j++){
         const a=[grid[i][j],grid[i+1][j],grid[i+1][j+1],grid[i][j+1]];
         face(a.map(b=>b[0]),'#ffca36',low?'sponge':'cheese',null,null,a.map(b=>b[1]))
       }
       if(low&&f===0)for(let [x,y,r] of pits)dot(x,y,.037,r,.0005,'#ee9220','sponge',7)
     };
     if(low){box(0,0,0,.072,.071,.071,'#ffca36','sponge');tile(0)}
     else{
       for(let i=0;i<4;i++)at(0,0,0,i*pi/2,()=>tile(i));
       for(let s of [-1,1])tilt(0,0,0,s*pi/2,()=>tile(4))
     }
   }else{
     bubble(0,0,0,.0375,.0375,.0375,'#a396ff','gel',low?9:44,low?6:34);
     bubble(0,-.0371,0,.0044,.0027,.0044,'#aeabfc','blister',low?5:14,low?4:9);
     if(low)for(let i=0;i<16;i++){
       const y=(i-7.5)*.0038,r=.028*Math.sqrt(1-(y/.032)**2);
       dot(cos(2.4*i)*r,y,.012+Math.abs(sin(2.4*i))*.008,.0055,.006,J.perlas[i%7],'abs',6)
     }
   }
 }
 function baseKey(p,low=false){
   box(0,0,-.009,.023,.088,.013,'#527b9f','blister',low?0:.002);
   for(let i=0;i<4;i++){
     const y=.03225-.0215*i;
     box(0,y,-.005,.0207,.0205,.014,'#70b8c8','blister',low?0:.00135);
     box(0,y,-.007,.017,.017,.003,edge,'alloy');
     box(0,y,-.004,.012,.012,.005,LEDs[i],'abs');
     if(!low){
       for(const s of [-1,1]){
         box(s*.009,y,-.006,.00194,.016,.013,rim,'alloy',.0006);
         box(s*.006,y,-.011,.0018,.012,.008,'#d5deed','alloy')
       }
       for(let j=0;j<5;j++)ring(0,y,-.002+j*.0015,.0036,.00425,.00072,rim,'alloy',11);
     }
   }
   ring(-.008,.045,0,.0038,.005,.0019,rim,'alloy',low?7:18)
 }
 function keycap(p,i,low=false){
   const col=pastels[p.variant][i];
   box(0,0,.001,.0074,.0074,.012,p.variant?LEDs[i]:'#18baff','abs');
   box(0,0,.005,.0175,.0175,.005,p.variant===0?'#8cd9ff':col,p.variant===0?'gel':'abs',low?0:.0014);
   box(0,0,.0105,.0197,.0197,.0103,p.variant?col:'#5d94b1',p.variant===0?'blister':'abs',low?0:.0021);
   if(!low){
     box(0,0,.01546,.01536,.01545,.00072,p.variant===0?'#65bee8':col,p.variant===0?'gel':'abs',.00034);
     for(let d of [-1,1])box(d*.00963,.0001,.0098,.00054,.0149,.0058,bright,'blister')
   }
 }
 function chain(low=false){
   ring(0,-.002,0,.003,.0041,.0016,rim,'alloy',low?6:18);
   tube([0,-.005,0],[0,-.024,0],.00124,rim,'alloy',7);
   if(!low)for(let j=0;j<11;j++){
      pole(0,-.006-j*.00155,0,.00108,.00215,j%2?rim:bright,'alloy',9)
   }
   ring(0,-.027,0,.0024,.0038,.002,rim,'alloy',low?6:14);
   ring(0,-.038,0,.008,.00947,.0023,rim,'alloy',low?9:29);
   if(!low)tube([.006,-.032,.00085],[.005,-.044,.00085],.00081,rim,'alloy',8)
 }
 function fixed(p){
   if(p.family===0){spinner(p,true);pivot(p,true)}
   else if(p.family===1)squish(p,true);
   else{
     baseKey(p,true);chainAt();
     function chainAt(){at(-.019,.042,0,0,()=>chain(true))}
     for(let i=0;i<4;i++)at(0,.03225-.0215*i,0,0,()=>keycap(p,i,true))
   }
 }
 // El blíster se curva al aproximarse a la silueta, incluido el canal del llavero.
 function wrapper(p,low=false){
   const k=p.id-9,w=p.wide,h=p.tall,d=p.deep;
   const tag=(name,x,y,z,w,h,crop=null,a=0)=>sign('@p6'+name,x,y,z,w,a,h,'vinyl',crop);
   if(p.family===1){
     const back=-.046,front=.046;
     // El inserto queda detrás del borde impreso y sostiene el juguete.
     box(0,-.055,0,.120,.035,.083,'#fff1d7','satin',low?0:.0014);
     box(0,0,back,w,h,.003,p.color,'abs');tag('pack'+k,0,0,back+.0016,w,h,[0,.212,1,.546]);
     for(let s of [-1,1]){
       box(.0626*s,0,0,.003,h,.092,p.color,'satin');
       tag('wrap',.06423*s,0,0,.092,h,null,pi/2*s);
       box(0,.0735*s,0,w,.003,.094,p.color,'satin');
       tilt(0,.0751*s,0,-pi/2*s,()=>tag('wrap',0,0,0,w,.093));
       box(.0605*s,0,front,.008,h,.003,p.color);
       tag('pack'+k,.0605*s,0,front+.0017,.008,h,[s>0?.938:0,0,.062,1])
     }
     box(0,.06015,front,w,.0307,.003,p.color);
     tag('pack'+k,0,.06015,front+.0018,w,.0307,[0,0,1,.203]);
     box(0,-.0586,front,w,.0338,.003,p.color);
     tag('pack'+k,0,-.0586,front+.0018,w,.0338,[0,.776,1,.224]);
     o.xy(0,.001,front+.00072,.116,.089,'#fff5ea','blister');
     tag('back',0,0,back-.00165,w,h,null,pi);
     return
   }
   const dz=-d/2+.00079,sz=dz+.00087;
   box(0,0,dz,w,h,.0016,'#f6ca68');
   tag('pack'+k,0,0,sz+.00009,w,h);
   tag('back',0,0,dz-.0009,w,h,null,pi);
   box(0,.094,sz+.00038,.031,.0058,.00045,'#4b3a21','abs',.00018);
   if(!low)for(let j of [-1,1]){
      dot(j*.0152,.094,sz+.00051,.003,.00064,'#4b3a21','abs',18);
      dot(j*.0152,.094,dz-.0011,.003,.00062,'#786050','abs',18)
   }
   const spinner=p.family===0,n=low?14:72;
   const ys=-.018;
   const atPoint=(i,r,z)=>{
     const a=i*tau/n,s=sin(a),c=cos(a);
     if(spinner){
       const f=.0404+.0084*cos(a*3);
       return [r*f*s,ys+r*f*c,sz+z]
     }
     return [r*Math.sign(s)*Math.abs(s)**.35*.0345-.0055,ys+Math.sign(c)*Math.abs(c)**.33*r*.0537,sz+z]
   };
   const H=d-.002;
   const profile=low?[[1.08,.0005],[.95,H],[0,H]]:[[1.15,.00042],[1.1,.00098],[1.064,.00047],[1.015,.0023],[.982,H-.004],[.94,H-.0005],[.862,H],[.51,H+.0007],[0,H+.0012]];
   for(let i=0;i<n;i++)for(let j=1;j<profile.length;j++){
      const a=profile[j-1],b=profile[j];
      face([atPoint(i+1,...a),atPoint(i,...a),atPoint(i,...b),atPoint(i+1,...b)],'#eaf8ff','blister')
   }
 }
 group('mercadería',()=>{
   for(const p of items){
     // Blíster suspendido y cajas de ventana apoyadas en la tabla.
     for(let j=0;j<4;j++)for(let n=-1;n<=1;n++){
       const y=.55+j*.423-(p.family===1?.066:0);
       at(p.x+n*.187,y,Z+.004,0,()=>{
         wrapper(p,true);at(0,p.family===1?0:-.018,0,0,()=>fixed(p))
       })
     }
     piece('box'+p.id,()=>wrapper(p));
     if(p.family===0){
       piece('rotor'+p.id,()=>spinner(p));
       piece('pin'+p.id,()=>pivot(p));
     }else if(p.family===1)piece('soft'+p.id,()=>squish(p));
     else{
       piece('keys'+p.id,()=>baseKey(p));
       for(let i=0;i<4;i++)piece('key'+p.id+'-'+i,()=>keycap(p,i))
     }
   }
   for(let i=0;i<J.perlas.length;i++)piece('pearl'+i,()=>bubble(0,0,0,.00351,.00351,.00351,J.perlas[i],'abs',9,6));
   piece('clasp',()=>chain());
   for(let i=0;i<4;i++)piece('led'+i,()=>{
     box(0,0,.005,.014,.014,.011,LEDs[i],'led',.002);
     box(0,0,.012,.012,.012,.002,LEDs[i],'led',.0009);
     box(0,-.00632,.01593,.0114,.00158,.00071,LEDs[i],'led',.00031);
     for(let s of [-1,1])box(.0101*s,0,-.002,.001,.016,.014,LEDs[i],'led',.0004)
   });
   piece('crack',()=>{
     const points=[[-.008,.014],[.002,.007],[-.003,.004],[.005,-.002],[.001,-.006],[.006,-.012]];
     for(let i=1;i<points.length;i++)tube([...points[i-1],0],[...points[i],0],.00078,dark,'mat',6)
   });
   // Guante de tela continua. Solo la muñequera lleva un ribete.
   const glove='#254966';
   piece('palm',()=>{
     bubble(0,0,0,.044,.046,.019,glove,'sponge',21,14,.73);
     bubble(.009,-.028,.002,.038,.026,.021,glove,'sponge',18,12,.82);
     tube([.009,-.030,.003],[.113,-.220,.105],.032,'#0c4353','satin',16,.055);
     tube([.015,-.041,.009],[.030,-.068,.024],.036,'#19344d','sponge',18,.039);
     tube([.026,-.061,.020],[.029,-.066,.023],.0393,'#f9a927','satin',18,.0396)
   });
   piece('tip',()=>bubble(0,0,0,.0144,.0088,.0088,glove,'sponge',16,10,.81));
   piece('thumb',()=>bubble(0,0,0,.0128,.0225,.0124,glove,'sponge',18,14,.83));
   J.links.forEach((len,i)=>piece('link'+i,()=>{
     bubble(0,0,0,.0093,.0093,(len+.014)/2,glove,'sponge',12,10,.64)
   }))

 })
});
})();
