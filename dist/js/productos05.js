/* Modelos paramétricos de producto. Los estantes se agrupan por celda, y los
   objetos manipulados comparten una malla por modelo y estado. Origen central. */
(()=>{
const {catalogo,bays,shelves,wallZ,freezer,ice}=QX.tienda;
const TAU=2*Math.PI,cos=Math.cos,sin=Math.sin,signPow=(v,n)=>Math.sign(v)*Math.abs(v)**n;
const metal='#c5cccf',rim='#edf2f4',ink='#25313a',foil='#f7f4e7',cream='#fff7df';
const capColors=['#144dba','#0863be','#12a23c'];
const glass=['#def1ff','#f7e3ef','#dbffee'];
const dims=[
  [[0,.75],[.02,.92],[.055,1],[.46,1],[.49,.947],[.50,.885],[.52,.933],[.54,1],[.64,1],[.72,.92],[.80,.7],[.87,.45],[.89,.417],[.907,.381],[.93,.381]],
  [[0,.84],[.012,.935],[.042,1],[.075,1],[.68,1],[.732,1],[.76,.964],[.857,.512],[.879,.414],[.925,.414]],
  [[0,.88],[.021,.976],[.047,1],[.08,.981],[.103,1],[.376,1],[.39,.974],[.417,.95],[.74,.948],[.752,1],[.777,.98],[.85,.64],[.908,.333],[.941,.33]]
];
const labels=[[.183,.452],[.129,.69],[.418,.737]];
function inner(p,f){
 const a=dims[p.id];if(f<a[0][0]||f>a.at(-1)[0])return 0;
 for(let i=1;i<a.length;i++)if(f<=a[i][0]){
  const [lo,r]=a[i-1],[hi,R]=a[i];return (r+(R-r)*(f-lo)/(hi-lo))*p.r*.941
 }
 return 0
}
QX.tienda.inner=inner;
QX.partes.push(o=>{
 const {group,actor,face,at,tilt,box,pole,tube,sign}=o;
 const key=p=>'@env'+p.id;
 function piece(k,fn){const a=actor('o5'+k,fn);a.copies=[];return a}
 // Secciones de revolución o rectángulos redondeados. U avanza por el perímetro.
 function lathe(rows,color,m='alloy',n=40,power=1,k=null,depth=1,wave=0){
   let ring=null;
   // En una sección cuadrada, ángulos iguales no recorren longitudes iguales.
   // Usar el perímetro acumulado conserva la tipografía de las caras planas.
   let arc=[0],last=null;
   if(k&&power!==1)for(let i=0;i<=n;i++){
     const t=TAU*(i/n-.5),v=[signPow(sin(t),power),signPow(cos(t),power)];
     if(i)arc[i]=arc[i-1]+Math.hypot(v[0]-last[0],v[1]-last[1]);last=v
   }
   const U=i=>arc.length>1?arc[i]/arc[n]:i/n;
   for(let [y,r,d=r*depth,w=0] of rows){
     const next=[];
     for(let i=0;i<=n;i++){
       const angle=TAU*(i/n-.5),v=sin(angle),z=cos(angle);
       let x=signPow(v,power),t=signPow(z,power);
       const nn=[signPow(v,2-power),0,signPow(z,2-power)/depth];
       let fluted=1-wave*(.5+.5*cos(angle*8));
       next.push({pt:[x*r*fluted,y+w*cos(5*angle),t*d*fluted],nn});
       if(!ring||!i)continue;
       let a=ring[i-1],b=ring[i],c=next[i],l=next[i-1];
       let dr=r-Math.max(.00000001,Math.hypot(b.pt[0],b.pt[2])),dy=y-b.pt[1];
       const slope=power===1?-dr/(Math.abs(dy)+.000001):0;
       const norm=v=>[v.nn[0],slope,v.nn[2]];
       face([a.pt,b.pt,c.pt,l.pt],color,m,k,k?[U(i-1),0,U(i)-U(i-1),1]:null,
          Math.abs(dy)<.000001?null:[norm(a),norm(b),norm(c),norm(l)])
     }
     ring=next
   }
 }
 function disc(y,r,col,n=40,up=1,m='alloy'){
   for(let i=0;i<n;i++){
     const p=t=>[r*sin(t*TAU/n),y,r*cos(t*TAU/n)];
     face([p(i),p(i+up),[0,y,0],[0,y,0]],col,m)
   }
 }
 function bottle(p,stock=false,empty=false){
   const {id,r,h}=p,q=f=>h*(f-.5),n=stock?12:48,shape=id===1?.33:1;
   const [a,b]=labels[id],A=q(a),B=q(b),rr=(id===2?.95:1)*r,top=q(id===2?.941:.921);
   const wall=stock?[[0,.89],[.05,1],[a,rr/r],[b,rr/r],[id===1?.73:.755,.91],[.894,.39],[.92,.39]]:dims[id];
   const profile=wall.map(([t,f],i)=>[q(t),f*r,undefined,!stock&&id!==1&&i<2?.0025:0]);
   if(stock){
     lathe(profile,['#d5e6ef','#ebc4d4','#b6edd3'][id],'stock',n,shape)
   }else{
     lathe(profile,glass[id],'pet',n,shape);
     lathe([[q(-.001),.0001],[q(.001),r*.805]],glass[id],'pet',n,shape);
     // Bandas de refuerzo, cuello y base de PET moldeada.
     const rings=id===2?[.047,.104,.377,.393,.753,.894,.907]:id===1?[.042,.073,.704,.731,.878,.891]:[.045,.089,.157,.469,.522,.548,.659,.876,.891];
     for(let t of rings){
       const z=inner(p,t)/.941;
       lathe([[q(t)-.0016,z],[q(t),z+.00089],[q(t)+.0012,z]],glass[id],'rib',n,id===1&&t<.8?shape:1)
     }
     if(id!==1)for(let k=0;k<5;k++)at(0,0,0,k*TAU/5,()=>tilt(0,q(.027),r*.543,.33,()=>box(0,0,0,r*.62,.009,r*.68,glass[id],'pet',.004)));
     if(id===2)for(let j=0;j<8;j++)at(0,0,0,j*TAU/8,()=>{
       for(let d of [-1,1])box(.007*d,q(.24),r-.00055,.00131,h*.21,.0012,'#ddfff1','rib');
       for(let f of [.135,.345])box(0,q(f),r,.013,.0016,.001,'#ddfff1','rib')
     })
   }
   lathe([[A,rr+.00052],[B,rr+.00052]],'#ffffff','print',n,shape,key(p));
   const capR=id===1?.0150:.0147,base=top-.0015,H=q(1);
   if(empty){
     const neck=profile.at(-1)[1],rim=H-.002;
     lathe([[top-.003,neck],[rim-.001,neck],[rim,neck*.99],[rim,neck-.00165],[base,neck-.00165]],glass[id],'rib',n);
     for(let t=0;t<3;t++){
        const y=base+t*.0027+.001;
        lathe([[y,neck],[y+.00075,neck+.001],[y+.0013,neck]],glass[id],'rib',n)
     }
     lathe([[base-.005,.01465],[base-.002,.01465]],capColors[id],'lacquer',n);
     return
   }
   lathe([[base-.003,capR*.93],[base,capR*.97],[base+.0006,capR],[H-.001,capR],[H,capR*.93]],capColors[id],'lacquer',n);
   disc(H,capR*.93,capColors[id],n,1,'lacquer');
   if(!stock){
     for(let j=0;j<54;j++)at(0,0,0,j*TAU/54,()=>box(0,(H+base)/2+.0007,capR,.0006,H-base-.004,.00053,capColors[id],'lacquer'));
     lathe([[base-.0058,.016],[base-.005,.0167],[base-.004,.016]],glass[id],'rib',40);
     lathe([[H,.011],[H+.00035,.0115],[H+.00038,.012]],capColors[id],'lacquer',40)
   }
 }
 function water(p){
   const {id,h,r}=p;
   const q=dims[id].map(([f,v])=>[h*(f-.5)*.97,v*r*.941]);
   lathe(q,p.color,'water',48,id===1?.33:1);
   disc(q[0][0],q[0][1],p.color,40,-1,'water');disc(q.at(-1)[0],q.at(-1)[1],p.color,40,1,'water')
 }
 function can(p,stock=false,opened=false){
   const {h,r}=p,H=h/2,n=stock?12:48;
   lathe([[-H,.027],[-H+.003,r*.866],[-H+.008,r]],metal,'alloy',n);
   lathe([[-H+.008,r],[H-.014,r]],'#ffffff','print',n,1,key(p));
   lathe([[H-.014,r],[H-.011,r*.973],[H-.005,r*.843],[H-.003,r*.832]],p.id===4?'#f8fcfd':'#131319','lacquer',n);
   lathe([[H-.004,r*.834],[H-.002,.0286],[H,.0286],[H,.0264],[H-.0024,.0256]],rim,'alloy',n);
   disc(H-.0025,.0265,metal,n);disc(-H,.027,metal,n,-1);
   if(stock)return;
   for(let y of [-H+.001,H-.002])lathe([[y-.0007,.0235],[y,.0245],[y+.0004,.0252]],ink,'alloy',44);
   const oval=(x,y,z,rx,rz,col)=>{
     at(x,y,z,0,()=>lathe([[0,rx,rz],[.00035,.00001,.00001]],col,'alloy',32))
   };
   oval(0,H-.0022,.010,.0096,.0098,'#636a70');oval(0,H-.0018,.010,.009,.0091,opened?'#111921':'#b7bfc4');
   tilt(0,H-.00135,0,opened?.285:0,()=>{
     box(0,0,-.005,.012,.0017,.023,'#767d80','alloy',.0008);
     oval(0,.00086,-.011,.006,.006,'#dfe5e4');oval(0,.00123,-.011,.0039,.0037,'#5d6367');
     pole(0,.0004,.002,.001,.00245,'#f6f7f5','alloy',16)
   })
 }
 function package3D(p,stock=false){
   const {h,r,id}=p;
   const rows=stock?[-.5,-.416,-.32,.33,.416,.5]:[-.5,-.447,-.438,-.42,-.398,-.35,-.30,-.24,-.16,-.1,0,.12,.21,.29,.36,.403,.426,.44,.449,.5];
   const count=stock?4:36;
   const point=(i,f,d)=>{
     const t=i/count,u=2*t-1,l=Math.abs(f),seal=l>=.437,thick=Math.min(1,Math.max(0,(.437-l)*10.4));
     let a=r*(1.03-.088*thick+.015*sin(f*16+id));
     const e=Math.sin(Math.PI*t),ridge=stock?0:seal?.00046*cos(Math.PI*i):.00093*cos(26*t+4*f+id)*sin(43*f-8*t)*(.31+Math.abs(u));
     const b=.001+(.0132*thick*Math.pow(Math.max(0,e),.39))*(1+.035*sin(f*16));
     return [u*a,h*f+(seal?.0006*cos(i*Math.PI):0),d*(b+ridge)]
   };
   for(let d of [-1,1])for(let j=1;j<rows.length;j++){
     const a=rows[j-1],b=rows[j];
     for(let i=0;i<count;i++){
       const left=d===1?i:count-i;
       face([point(left,a,d),point(left+d,a,d),point(left+d,b,d),point(left,b,d)],'#ffffff','wrapper',key(p),[(d===1?0:.5)+.5*i/count,.5-b,.5/count,b-a])
     }
     const n=d===1?count:0;
     face([point(n,a,d),point(n,a,-d),point(n,b,-d),point(n,b,d)],foil,'alloy')
   }
   for(let d of [-1,1]){
     const f=d*.5;
     face([point(0,f,d),point(count,f,d),point(count,f,-d),point(0,f,-d)],foil,'alloy')
   }
   if(!stock){
     for(let side of [-1,1])for(let j=0;j<17;j++)box((j-8)*r*.112,side*h*.47,0,.00033,.009,.0031,id===8?'#61372b':id===6?'#2a5791':'#dbdad6','alloy');
     box(0,0,-.0148,.0046,h*.673,.0012,'#d8c9ae','alloy',.0004)
   }
 }
 function stick(p,used){
   const lo=used?-.047:-.074;
   box(0,lo+.045,0,.0125,.09,.0042,'#e7b57b','wood',.0018);
   for(let y of [lo,lo+.09])tube([0,y,-.0021],[0,y,.0021],.00615,'#e7b57b','wood',18);
   for(let j=0;j<3;j++)box(.0024+j*.0013,lo+.027,0,.00022,.043,.00428,'#cc9662');
   if(used){
     for(let j=0;j<7;j++)tilt(0,.016+j*.0027,.002,sin(j*1.69)*.56,()=>box(0,0,0,.028+(j%3)*.007,.006,.015+sin(j)*.008,p.id===6?'#224985':p.id===8?'#512518':foil,'alloy',.002))
   }
 }
 function lolly(p){
   stick(p,false);
   if(p.id===6){
     lathe([[-.034,.0002],[-.033,.023],[-.03,.026],[-.023,.027],[.000,.024],[.012,.022]],'#009954','frost',48,.78,null,.714,.087);
     lathe([[.012,.022],[.035,.016],[.063,.009],[.072,.0065],[.075,.003],[.0755,.0001]],'#ffdd10','frost',48,.78,null,.714,.087)
   }else{
     const glaze=p.id===7?'#f5740d':'#672e1a';
     // Corte irregular en el baño exterior. Cada triángulo recortado comparte
     // la arista con una franja de cobertura y el centro de crema, sin huecos.
     const ring=[[-.033,.0002],[-.032,.020],[-.029,.0235],[-.024,.025],[.022,.025],[.035,.025],[.044,.025],[.051,.025],[.057,.0248],[.061,.0242],[.065,.023],[.069,.021],[.072,.018],[.074,.013],[.0755,.007],[.076,.0001]];
     const n=72,edges=[];
     const atPoint=(j,i)=>{
       const t=TAU*i/n,[y,r]=ring[j],x=signPow(sin(t),.61)*r,z=signPow(cos(t),.61)*r*.571;
       return [x,y,z*(1-.121*Math.exp(-((Math.abs(x)-.008)**2)/.000009))]
     };
     const cut=([x,y,z])=>y+.592*x+.984*z-.065+.0014*sin(712*x+370*z)+.00095*sin(841*z+243*y);
     function tri(a,b,d,col,m='frost'){face([a,b,d,d],col,m)}
     function clipped(points){
       let poly=[],v=[];
       for(let i=0;i<3;i++){
         const a=points[i],b=points[(i+1)%3],sa=cut(a),sb=cut(b);
         if(sa<=0)poly.push(a);
         if((sa<=0)!==(sb<=0)){
           const t=sa/(sa-sb),hit=a.map((x,k)=>x+t*(b[k]-x));
           poly.push(hit);v.push(hit)
         }
       }
       for(let i=2;i<poly.length;i++)tri(poly[0],poly[i-1],poly[i],glaze);
       if(v.length===2)edges.push(v)
     }
     for(let i=0;i<n;i++)for(let j=0;j<ring.length-1;j++){
       const a=atPoint(j,i),b=atPoint(j,i+1),c=atPoint(j+1,i+1),d=atPoint(j+1,i);
       clipped([a,b,c]);clipped([a,c,d])
     }
     const center=[.008,.054,.006];
     const inner=a=>a.map((x,i)=>.88*x+.12*center[i]-[.00027,.00058,.0006][i]);
     const both=(a,b,c,color,m)=>{tri(a,b,c,color,m);tri(c,b,a,color,m)};
     for(const [a,b] of edges){
       const u=inner(a),v=inner(b);
       both(a,b,u,glaze);both(b,u,v,glaze);
       both(u,v,center,cream,'cream')
     }
     for(let j=0;j<23;j++){
       const x=.008+.0091*sin(4*j),y=.055+.0054*cos(7*j)-x*.31;
       const z=(.065-.592*x-y)/.984-.0014;
       if(z<.0109)box(x,y,z,.0024,.0022,.0026,cream,'cream',.00085)
     }
   }
 }
 group('mercadería',()=>{
   for(const {id,x} of bays){
     const p=catalogo[id],n=id===2?8:9;
     for(const shelf of shelves)for(let j=0;j<n;j++){
       const z=wallZ-.012+(j%2)*.004;
       at(x+(j-(n-1)/2)*.775/(n-1),shelf+p.h/2,z,.043*sin(j+id),()=>{
         if(id<3)bottle(p,true);else can(p,true);
         // Segunda fila resguardada por el frente.
         at(0,0,-.116,0,()=>{
           lathe([[-p.h*.48,p.r],[p.h*(id<3?.24:.445),p.r]],'#ffffff','print',8,1,key(p));
           if(id<3)pole(0,p.h*.24,0,p.h*.219,p.r,'#bfdbdf','stock',8,p.r*.41);
           disc(p.h*(id<3?.457:.445),id<3?.015:p.r,id<3?capColors[id]:metal,8)
         })
       })
     }
   }
   for(let id=6;id<=8;id++){
     const p=catalogo[id];
     for(let j=0;j<9;j++)for(let k=-1;k<=1;k++){
       at(freezer[0]+(id-7)*.8+(j-4)*.08,.843+.0025*cos(j*4),freezer[1]+k*.238,.025*sin(j*9+k),()=>tilt(0,0,0,-Math.PI/2,()=>package3D(p,true)))
     }
   }
   for(const p of catalogo.slice(0,9)){
     piece('pack'+p.id,()=>ice(p)?package3D(p):p.id<3?bottle(p):can(p));
     if(ice(p)){
       piece('open'+p.id,()=>lolly(p));
       piece('empty'+p.id,()=>stick(p,true))
     }else if(p.id>=3)piece('empty'+p.id,()=>can(p,false,true));
     else{
       piece('liquid'+p.id,()=>water(p));
       piece('empty'+p.id,()=>bottle(p,false,true))
     }
   }
   piece('studio',()=>o.xy(0,0,0,12,14,'#dceaea','studio'));
   piece('aloe',()=>box(0,0,0,.0089,.007,.0083,'#cdf391','pulp',.0014));
   // Los productos y juguetes comparten el guante articulado de mano06.

 })
});
})();
