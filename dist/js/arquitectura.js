QX.partes.push(o=>{
const {p,PI,N,E,S,W,P,A,I,G,K,AL,ST,WH,rand,at,tilt,group,box,block,face,xy,sign,plaque,beam,tube,pole,hit,wall,light,anchor,door,leaf}=o;
const [,R,,F]=p.hall,[L,T,,D]=p.porche, C=p.cielo,H=p.techo,U=p.alto, B=p.servicio[2];
group('envolvente',()=>{
 wall(-.22,0,0,H,-.22-QX.local.frente,D+.2,I);
 wall(T,T+.22,0,H,-.25,D+.2,'#e4e7e7');
 o.referenciaLuz(()=>block(0,T,0,H,D,D+.2,'#eceeeb'));
 group('patio lateral',()=>{
   for(const [a,b] of [[0,5.95],[7.76,19.64],[24.37,T]])wall(a,b,0,H,D,D+.2,'#eceeeb');
   for(const [a,b] of [[5.95,7.76],[19.64,24.37]])wall(a,b,2.33,H,D,D+.2,'#eceeeb');
 });
 block(-.3,T+.3,H,H+.14,-.35-QX.local.frente,D+.25,'#e4e5e2');
 block(0,R,-.13,0,-.06-QX.local.frente,F+.05,WH,'wood');
 block(0,T,-.14,0,F,D,WH,'crete');block(L,T,-.14,0,-.05,F,WH,'crete');
 for(let i=2.4;i<T;i+=2.4)block(i,i+.009,0,.001,i<R?F:0,D,'#909390');
 for(let z=5.7;z<D;z+=2.4)block(0,T,0,.0011,z,z+.011,'#909390');
 for(let x of [.018,T-.018])box(x,.25,(B+D)/2,.036,.5,D-B,'#91a2a5');
 o.referenciaLuz(()=>box(R/2,.25,D-.012,R,.5,.024,ST));
 group('patio lateral',()=>{for(const [a,b] of [[0,5.95],[7.76,R]])box((a+b)/2,.25,D-.012,b-a,.5,.024,ST)});
 box(.014,.062,F/2,.028,.124,F,ST);
 // White ceiling on a narrow, recessed T grid.
 block(0,R,C+.015,C+.125,-.2-QX.local.frente,B,'#b9c1c0');
 for(let i=0;i<16;i++)for(let j=0;j<6;j++){
   let x=(i+.5)*R/16,z=(j+.5)*B/6,led=i%2===1&&(j===1||j===4);
   box(x,C+.013,z,R/16-.016,.026,B/6-.015,led?AL:'#f4f4f2');
   if(led){box(x,C-.005,z,1.14,.014,.6,'#fffcf6','light');light(x,C-.051,z,1.6,.38,.2)}
 }
 // D1 is a glazed aperture with a low slot. The dividing wall spans both floors.
 const [d,e]=p.D1,l=(L+R)/2,z=(d+e)/2;
 wall(R,L,0,H,-.25-QX.local.frente,d);wall(R,L,0,H,e,D);wall(R,L,0,1,d,e);wall(R,L,2.12,H,d,e);
 wall(l-.012,l+.012,1.15,2.12,d,e,'#85b9c9','glass','D1');
 for(let x of [R-.01,L+.01]){
   const a=x<R?W:E;
   plaque('documentos',x+(x<R?-.018:.018),2.33,z,1.22,a);
   for(let zz of [d,e])box(x,1.55,zz,.045,1.17,.047,G,'metal');
   for(let y of [1.145,2.11])box(x,y,z,.045,.05,1.02,G,'metal');
 }
 box(l,1.01,z,.79,.07,1.07,AL,'metal',.01);hit(R-.28,L+.28,d-.04,e+.04,0,1.05,'D1');anchor('D1',R,1.35,z);
 for(let z of [2.6,8.25,13.2]){
   if(z>4){box(.062,H/2,z,.123,H,.15,ST,'metal');box(.092,.25,z,.19,.50,.23,G)}
   box(T-.06,H/2,z,.12,H,.137,ST,'metal')
 }
});
group('estructura',()=>{
 // Narrow trusses in the double-height part, entirely outside the office headroom.
 for(let z of [4.28,6.93,9.43,12.36,15.05]){
   const end=z<9.6?R:7.85;
   for(let [x,X] of [[0,end],[L,T]]){
     for(let y of [H-.09,H-.74])box((x+X)/2,y,z,X-x,.096,.095,G,'metal');
     let n=Math.round((X-x)/.98);
     for(let i=0;i<n;i++){
       let a=x+(X-x)*i/n,b=x+(X-x)*(i+1)/n;
       beam([a,H-(i%2?.74:.09),z],[b,H-(i%2?.09:.74),z],.054,.056,ST)
     }
   }
 }
 for(let x=.2;x<T;x+=1.55){
   let Z=(x>7.8&&x<L)?9.62:D;
   box(x,H-.041,(Z+B)/2,.055,.082,Z-B,'#a8b4b7','metal');
 }
 for(let z of [5.5,8.08,11.05,13.63]){
   let w=z>10?7.8:R;
   for(let [x,X] of [[0,w],[L,T]]){
     box((x+X)/2,H-.013,z,X-x,.024,.70,'#ecf8ff','skyroof');
     for(let j=x+.8;j<X;j+=1.6)box(j,H-.035,z,.037,.05,.72,AL)
   }
   for(let x of [2.4,6.5,10.5,14.25,17.94,21.64,24.65]){
     if(x>w&&x<L)continue;
     for(let s of [-.6,.6])pole(x+s,H-.88,z,.86,.008,G,'metal',5);
     box(x,H-.91,z,1.62,.075,.215,ST,'metal');
     box(x,H-.964,z,1.57,.04,.159,'#f5fcff','light');light(x,H-1.04,z,6.3,.7,-.4)
   }
 }
 for(let x of [.33,.45,18.88,25.85]){
   let end=x>15&&x<R?9.6:D;
   tube([x,H-.34,B],[x,H-.34,end],.036,x===.33?'#a86450':AL)
 }
});
group('portón',()=>{
 const [g,h]=p.carga,c=(g+h)/2;
 wall(L,g,0,H,-.25,0,'#d2d8d6');wall(h,T,0,H,-.25,0,'#d2d8d6');wall(g,h,4.27,H,-.25,0,'#d2d8d6');
 if(!QX.mision)hit(g,h,-.13,-.09,0,4.27);
 else hit(19.49,19.54,-4,0,0,3,'carril de carga');
 const shutter=o.actor('porton',()=>{
 block(g,h,0,4.27,-.13,-.09,'#72858c','metal');
 for(let i=0;i<39;i++)box(c,.055+.108*i,-.11,h-g,.099,.108,'#96a5ab','metal',.012);
 box(c,.059,-.12,h-g,.118,.175,G,'metal');plaque('carga',c,3.26,.05,1.64);
 });shutter.visible=true;shutter.radius=31;
 for(let x of [g,h]){
   box(x,2.115,-.144,.11,4.23,.265,G,'metal');box(x,.4,-.274,.122,.8,.035,A,'metal');
   for(let i=0;i<3;i++)box(x,.16+.22*i,-.295,.124,.08,.008,G);
 }
 box(c,4.25,0,h-g+.18,.38,.52,ST,'metal');
 plaque('carga',c,4.83,-.28,2.4,N);
 for(let x of [20.88,24.86])box(x,.003,8,.095,.006,12.64,'#ecc050');
 for(let z of [1.73,14.3])box(c,.0031,z,4.04,.006,.094,'#ecc050')
});
function vidrio(w,h,y=0,puerta=false){
 const v=puerta?.051:.033;
 box(0,y+h/2,0,w-.036,h-.061,.017,'#95c5d9','glass');
 for(let a of [-1,1]){
   box(a*(w/2-v/2),y+h/2,0,v,h,.087,G,'metal');
   box(0,y+(a===1?h-.035:.065),0,w,a===1?.07:.13,.09,G,'metal')
 }
 if(y===0)for(let a of [-1,1]){
   let q=a===1?0:N;
   at(0,1.125,a*.011,q,()=>{
     xy(0,0,0,w-2*v,.28,'#f6fbf7','film');
     if(w>.61)sign('simbolo',0,0,.001,.176,0,.176);
   })
 }
}
group('fachada',()=>{
 if(QX.local.i){
  block(0,R,C,C+.02,-QX.local.frente,0,I);
  for(let x=.6;x<R;x+=1.23)box(x,C-.022,-QX.local.frente/2,1.20,.026,QX.local.frente-.02,WH);
 }
 at(0,0,-QX.local.frente,0,()=>{
 const [s1,s2]=p.salida,[e1,e2]=p.entrada,z=-.12;
 const band='#103b46';
 for(let [l,r,n] of [[0,s1,1],[s2,e1,11],[e2,R,1]]){
   hit(l,r,-.22,-.02,0,3,'vidriera');
   for(let i=0;i<n;i++)at(l+(i+.5)*(r-l)/n,0,z,0,()=>vidrio((r-l)/n,2.82));
 }
 wall(0,R,2.82,H,-.25,0,'#d8deda','metal');
 for(let i=0;i<64;i++)box((i+.5)*R/64,4.9,-.266,.021,1.9,.034,'#c8cecc','metal');
 box(R/2,3.51,-.359,R+.13,1.39,.245,band,'brand');
 for(let y of [2.83,4.2])box(R/2,y,-.38,R+.18,.053,.305,P,'metal');
 box(R/2,2.805,-.337,R,.014,.074,'#fff4d7','light');
 // El rótulo luminoso se monta sobre esta banda en letrero.js.
 box(T/2,H-.045,-.19,T+.64,.2,.44,G,'metal');
 for(let x of [-.065,R+.11,T+.11])box(x,H/2,-.252,.3,H,.25,'#c8d1d0','metal');
 for(let [a,b,key] of [[s1,s2,'salida'],[e1,e2,'entrada']]){
   const c=(a+b)/2,d=door(key,c,0,z-QX.local.frente,0),w=(b-a)/2;
   box(c,2.575,z,b-a,.49,.155,G,'metal');
   for(let side of [-1,1]){
     plaque(key,c,2.565,z+side*.11,b-a-.05,side<0?N:S);
     let pivot=c+side*w;
     leaf(d,pivot,z-QX.local.frente,side>0?PI:0,w,.105,side*PI/2,0,()=>{
       at(w/2,0,0,0,()=>vidrio(w,2.33,0,true));
       for(let j of [-1,1]){
         pole(w-.128,.745,j*.104,.895,.021,'#c6cece');
         for(let y of [.845,1.54])tube([w-.128,y,j*.01],[w-.128,y,j*.104],.016,AL)
       }
       for(let y of [.22,1.08,1.94])pole(.022,y,0,.115,.039,AL)
     })
   }
   box(c,.003,z,b-a,.006,.26,AL,'metal');anchor(key,c,1.4,z);
   box(c,.004,.73,1.95,.008,1.19,'#405459','mat');
   for(let i=0;i<19;i++)box(c,.0089,.2+i*.059,1.9,.0015,.009,'#34464c')
 }
});});
// Service door uses independent tracks. Both leaves clear the 1.10 m gap.
group('personal',()=>{
 const [a,b]=p.personal,c=(a+b)/2,z=(F+B)/2,d=door('personal',c,0,z,0),w=(b-a)/2;
 wall(a,b,2.25,H,F,B);box(c,2.277,z,b-a+.1,.095,.19,G,'metal');
 for(let i=0;i<2;i++)leaf(d,a+i*w,z+.041-i*.082,0,w,.072,0,(2-i)*w+.012,()=>{
   box(w/2,1.113,0,w,2.226,.066,'#29616a','metal');
   for(let s of [-1,1]){
     box(w/2,1.525,.034*s,w-.11,.637,.011,G);
     box(w/2,1.525,.041*s,w-.147,.594,.008,'#71939d','metal');
     if(!i)box(.061,1.06,s*.041,.045,.228,.012,AL,'metal')
   }
 });
 for(let a of [-1,1])plaque('personal',c,2.5,z+a*.095,1.11,a<0?N:0);
 for(let x of [a-.022,b+.022])box(x,1.14,z,.044,2.28,.208,G,'metal');
 anchor('personal',c,1.3,z)
});
});
