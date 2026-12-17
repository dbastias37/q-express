QX.partes.push(o=>{
const {p,PI,N,E,S,W,P,A,I,G,K,AL,ST,WH,rand,at,tilt,group,box,block,face,xy,sign,plaque,beam,tube,pole,hit,wall,light,anchor,door,leaf}=o;
group('baño',()=>{
 let [,x,z,Z]=p.bano,[a,b]=p.aseo;
 wall(0,x+.12,0,2.92,z-.12,z);wall(x,x+.12,0,2.92,z,a);wall(x,x+.12,0,2.92,b,Z);
 wall(x,x+.12,2.16,2.92,a,b);
 block(0,x+.12,2.92,3.026,z-.12,Z,I);
 block(0,x,-.03,.003,z,Z,'#d0d7d3','satin');
 for(let j=.4;j<x;j+=.4)box(j,.003,(z+Z)/2,.006,.002,Z-z,'#aeb7b9');
 for(let j=z+.4;j<Z;j+=.4)box(x/2,.003,j,x,.002,.006,'#aeb7b9');
 for(let j of [z+.009,Z-.009]){
   box(x/2,.71,j,x,.1,.018,P,'satin');
   box(x/2,.068,j,x,.13,.021,ST,'metal')
 }
 o.lateral('baño',x+.06,0,p.aseo,-1,true);
 for(let i of [1.26,4.1]){
   box(i,2.902,14,.616,.049,.575,'#fffdf9','light');light(i,2.856,14,3.6,.4,.078)
 }
 // Basin on wall brackets, faucet, mirror, toilet and shower screen.
 wall(3.71,4.62,0,.763,z,z+.502,'#598083','metal');
 box(4.16,.795,z+.275,1.05,.086,.58,I,'satin',.017);
 pole(4.16,.833,z+.31,.099,.192,WH,'satin',24,.223);
 pole(4.16,.924,z+.31,.01,.186,'#d8e1e1','satin',24);
 pole(4.16,.832,z+.064,.224,.027,AL);
 tube([4.16,1.042,z+.064],[4.16,1.042,z+.253],.022,AL);
 box(4.16,1.651,z+.028,.957,.995,.056,AL,'metal');
 box(4.16,1.651,z+.061,.91,.953,.013,'#9cb9c2','mirror');
 hit(1.951,2.47,z,z+.758,0,.806);
 box(2.21,.55,z+.14,.443,.629,.238,WH,'satin',.042);
 pole(2.21,0,z+.409,.402,.176,I,'satin',19,.241);
 pole(2.21,.403,z+.427,.053,.249,WH,'satin',19);pole(2.21,.458,z+.426,.053,.219,I,'satin',19);
 wall(0,1.19,0,.074,z,z+1.206,I,'satin');
 wall(1.15,1.18,.074,2.056,z,z+1.2,'#add3d9','glass');
 for(let i of [z+.02,z+1.188])pole(1.163,.071,i,2,.021,AL);
 pole(.562,.815,z+.091,1.315,.017,AL);
 tube([.562,2.117,z+.091],[.562,2.117,z+.424],.022,AL);
 pole(.562,2.027,z+.424,.087,.102,AL,'satin',12,.023);
 pole(.56,.074,z+.526,.01,.068,ST);
});
group('tubos B',()=>{
 for(let z of p.B.centros){
   box(19.956,2.194,z,.646,4.346,.713,ST,'metal',.042);
   hit(19.55,20.31,z-.403,z+.403,0,4.54);
   box(19.835,4.161,z,.87,.634,.734,ST,'metal',.04);
   for(let y of [.26,1.46,2.888,3.824])box(19.943,y,z,.729,.106,.785,G,'metal');
   box(20.253,1.264,z,.14,1.08,.589,G,'metal')
 }
});
group('camión',()=>{
 // Nose points toward the rolling shutter, with a clear lane to D1 along its west side.
 const truck=o.actor('camion',()=>at(22.961,0,4.19,0,()=>{
   if(!QX.mision){
   hit(-1.189,1.189,-.014,7.953,0,3.36,'camión');
   hit(-1.401,1.401,.284,.822,1.417,2.33,'espejos');
   }
   box(0,.648,4.174,1.656,.345,7.224,G,'metal');
   // Piso continuo por encima de los neumáticos, incluidos los dos pasos de rueda.
   box(0,.917,4.994,2.357,.202,5.756,ST,'metal');
   box(0,3.337,4.994,2.357,.076,5.756,I,'metal');
   box(0,2.14,2.146,2.30,2.39,.065,I,'metal');
   for(const side of [-1,1]){
     box(side*1.156,2.09,4.994,.045,2.55,5.756,I,'satin');
     for(let z=2.42;z<7.88;z+=.675)box(side*1.115,2.12,z,.053,2.28,.046,AL,'metal');
     for(let level=0;level<3;level++){
       const h=1.188+level*.65;
       box(side*.871,h-.021,4.995,.49,.042,5.58,'#dce0dc','metal');
       box(side*.642,h-.052,4.995,.044,.083,5.60,'#d98935','metal');
       for(let z=2.43;z<7.84;z+=1.35)beam([side*1.10,h-.24,z],[side*.65,h-.05,z],.029,.035,ST);
     }
     for(const z of [2.72,4.88,7.14]){
       box(side*.78,3.281,z,.16,.051,.45,G,'metal');
       box(side*.78,3.248,z,.12,.018,.39,'#fff3ce','light')
     }
   }
   box(0,1.101,1.073,2.21,1.01,2.029,WH,'metal',.13);
   box(0,1.926,1.212,2.156,1.116,1.727,'#344f5e','mirror',.092);
   for(let k of [-1,1]){
     beam([k*.801,1.58,.316],[k*.427,1.653,.316],.018,.018,K);
     beam([k*.859,1.623,.307],[k*.113,1.664,.307],.022,.018,G);
     box(k*.915,1.173,-.013,.262,.054,.037,A,'satin');
   }
   box(0,.77,-.025,.52,.164,.018,I,'metal');sign('simbolo',0,.767,-.038,.129,N,.129);
   box(0,2.475,1.204,2.227,.195,1.816,WH,'metal',.093);
   box(0,1.397,.37,2.139,.248,.716,WH,'metal',.081);
   box(0,.766,.063,2.236,.326,.163,AL,'metal',.053);
   box(0,1.138,.035,1.31,.396,.124,G,'metal',.049);
   for(let j=0;j<5;j++)box(0,.99+j*.064,-.033,1.103,.019,.024,ST,'metal');
   for(let s of [-1,1]){
     box(s*.876,1.114,.054,.377,.227,.129,'#fbf0cf','satin',.044);
     box(s*1.042,1.984,1.834,.128,.896,.449,I,'metal');
     box(s*1.054,1.983,.474,.109,.986,.105,I,'metal');
     box(s*1.13,1.369,1.529,.031,.068,.184,G,'metal');
     tube([s*1.018,1.641,.587],[s*1.309,1.84,.517],.03,G);
     box(s*1.298,1.96,.506,.229,.404,.126,G,'metal',.046);
     box(s*1.298,1.96,.579,.188,.336,.024,'#91b0bf','mirror');
     for(let j of [2.165,7.825])box(s*1.167,2.084,j,.058,2.521,.073,AL,'metal');
     for(let y of [.899,3.317])box(s*1.14,y,4.997,.102,.117,5.753,AL,'metal');
     for(let j of [1.051,6.524]){
       tube([s*.787,.491,j],[s*1.189,.491,j],.491,'#262c30','mat',24);
       tube([s*1.189,.491,j],[s*1.203,.491,j],.319,'#161c20','mat',24);
       tube([s*1.201,.491,j],[s*1.216,.491,j],.282,AL,'metal',20);
       tube([s*1.215,.491,j],[s*1.251,.491,j],.155,ST,'metal',16);
       for(let i=0;i<8;i++){
        let y=.491+.217*Math.cos(i*PI/4),k=j+.217*Math.sin(i*PI/4);
        tube([s*1.213,y,k],[s*1.226,y,k],.038,G,'metal',7)
       }
     }
     sign('logo',s*1.181,2.253,5,4.26,s*E,4.26*91/470);
     box(s*1.181,1.212,5,.013,.149,5.581,P,'metal');
     for(let j=0;j<8;j++)box(s*1.199,.891,2.56+j*.678,.021,.066,.254,A);

     box(s*.802,.77,7.91,.439,.149,.087,'#b74735','satin');
   }
   box(0,.548,7.802,2.294,.141,.176,AL,'metal');

 }));truck.visible=!QX.mision;truck.radius=31;
});
});

QX.partes.push(o=>{
 const {p,box,block,wall,hit,at,tilt,pole,tube,beam,sign,plaque,door,leaf,actor,group,PI,P,A,I,ST,AL,G,K}=o;
 const yard=QX.patio,D=p.porche[3],mid=D+1.16;
 group('patio lateral',()=>{
   block(5.87,24.47,-.13,0,D,D+2.28,'#e0e3df','crete');
   wall(5.8,5.95,0,2.78,D,D+2.28,I);
   wall(5.8,24.53,0,2.78,D+2.18,D+2.32,I);
   wall(24.42,24.56,0,2.78,D,D+2.32,I);
   block(5.8,24.56,2.68,2.81,D,D+2.32,'#d5dedd','metal');
   box(15.18,.19,D+2.166,18.5,.38,.026,'#91a2a5','metal');
   for(const X of [6.8,10.35,14.15,18,21.95]){
     box(X,2.625,mid,.82,.069,.225,ST,'metal');box(X,2.582,mid,.74,.021,.174,'#fff6db','light');
     for(const z of [D+.22,D+2.10])box(X,1.33,z,.068,2.65,.06,AL,'metal');
   }
   for(let X=7.3;X<24;X+=1.2)box(X,.004,D+1.78,.73,.006,.045,'#d9a648','satin');
   const z=D+.11,d=door('patio',6.855,0,z,0);
   for(const side of [-1,1]){
     const hinge=6.855+side*.895;
     leaf(d,hinge,z,side<0?0:PI,.895,.075,side*PI/2,0,()=>{
       box(.447,1.14,0,.892,2.28,.072,P,'metal',.014);
       for(const k of [-1,1]){
         box(.447,1.74,.041*k,.68,.35,.011,AL,'metal');
         box(.447,1.74,.048*k,.63,.30,.009,'#77969c','mirror');
         sign('logo_inverso',.443,1.29,k*.041,.69,k>0?0:PI,.135);
         box(.756,.97,k*.075,.13,.035,.08,AL,'metal');box(.447,.16,k*.039,.84,.22,.012,ST,'metal');
       }
     })
   }
   for(const X of [5.95,7.76])box(X,1.17,z,.069,2.34,.155,ST,'metal');
   box(6.855,2.32,z,1.88,.084,.16,ST,'metal');
   plaque('carga',6.855,2.49,D-.024,1.03,PI,.25);
   const X=yard.scanner;
   for(const side of [-1,1]){
     const Z=mid+side*.90;
     wall(X-.21,X+.21,0,2.30,Z-.09,Z+.09,G,'metal','detector');
     box(X,.12,Z,.49,.24,.235,ST,'metal',.018);
     box(X,.99,Z-side*.10,.32,1.54,.032,'#babfba','satin',.008);
     for(let n=0;n<5;n++)box(X,1.53+n*.06,Z-side*.12,.24,.016,.009,ST,'metal');
   }
   box(X,2.30,mid,.43,.18,1.99,G,'metal',.018);
   box(X,2.195,mid,.28,.019,1.61,'#d5e1db','satin');
   // La óptica y la visera se ven desde el pasillo antes de llegar al umbral.
   at(X-.34,2.34,mid, -PI/2,()=>tilt(0,0,0,.21,()=>{
     box(0,0,0,.20,.14,.30,'#dfdfd4','metal',.025);
     box(0,.08,.04,.224,.027,.36,ST,'metal');
     tube([0,0,.15],[0,0,.185],.061,K,'metal',16);
     tube([0,0,.184],[0,0,.194],.041,'#365364','mirror',16);
   }));
   box(X-.19,2.42,mid,.38,.055,.06,AL,'metal');
   for(const dir of [-1,1])box(X+dir*.222,2.30,mid,.018,.098,.66,K,'mat');
   for(const [id,color] of [['verde','#68ffac'],['roja','#ff343d']]){
     const lamp=actor('detector'+id,()=>{for(const dx of [-.224,.224])box(dx,0,0,.018,.068,.61,color,'light')});
     lamp.radius=1;
   }
   // El cercado rodea la ventanilla del chofer. La maniobra del vehículo
   // conserva su portón y su carril originales.
   for(const [x1,z1,x2,z2] of [[20.91,.01,20.91,7.47],[19.55,7.47,20.91,7.47]]){
     const c=(x1+x2)/2,e=(z1+z2)/2,w=Math.hypot(x2-x1,z2-z1);
     at(c,0,e,x1===x2?PI/2:0,()=>{
       hit(-w/2,w/2,-.042,.042,0,2.40,'resguardo D1');
       for(const h of [.19,1.04,2.33])box(0,h,0,w,.052,.06,ST,'metal');
       for(let j=-w/2;j<=w/2;j+=.22)box(j,1.19,0,.018,2.34,.026,AL,'metal');
     })
   }
   hit(19.54,26.26,-.18,.10,0,4.21,'límite del portón');
   for(let i=0;i<3;i++){
     const Z=p.B.centros[i];
     at(20.30,0,Z,PI/2,()=>{
       box(0,1.29,0,.77,.69,.12,ST,'metal',.018);
       box(0,1.32,.073,.67,.47,.036,K,'mat');
       for(let j=0;j<6;j++)box(0,1.15+j*.055,.094,.64,.047,.017,'#405058','metal');
       box(0,1.025,.19,.83,.047,.46,AL,'metal');
       box(0,1.02,.42,.56,.013,.011,'#77e2c2','light');
       plaque('B'+(i+1),0,1.84,.08,.38,0,.285);
     })
   }
 });
 // Piezas solidarias al vehículo, con pivotes en el marco trasero.
 for(const s of [-1,1]){
   const a=actor('portacarga'+s,()=>{
     const t=-s;
     box(t*.566,1.165,0,1.125,2.31,.052,I,'metal',.012);
     pole(t*.90,.09,.051,2.14,.023,AL);box(t*.77,.79,.069,.26,.042,.035,G,'metal');
     for(const h of [.20,1.12,2.11])box(t*.12,h,.043,.20,.065,.029,ST,'metal');
     sign('simbolo',t*.52,1.40,.03,.34,0,.34);
     box(t*.56,.11,-.031,1.07,.18,.022,ST,'metal')
   });a.radius=2.8;
 }
 const ramp=actor('rampaPatio',()=>{
   const len=yard.foot-yard.rear;
   tilt(0,0,0,Math.atan2(yard.deck,len),()=>{
     const d=Math.hypot(len,yard.deck);box(0,-.04,d/2,2.06,.078,d,ST,'metal');
     for(let k=0;k<16;k++)box(0,.007,(k+.35)*d/16,2.01,.012,.026,AL,'metal');
     for(const side of [-1,1])box(side*1.01,.021,d/2,.048,.035,d,A,'satin')
   })
 });ramp.radius=4;
 // Cajas estibadas comparten malla y material con el resto del lote.
 for(const [n,[w,d,h]] of QX.tamanos.entries()){
   const a=actor('estiba'+n,()=>{
     box(0,h/2,0,w,h,d,'#ffffff','kraft',.004);
     tilt(0,h+.002,0,-PI/2,()=>sign('cinta',0,0,0,w,0,.047,'tape'));
     for(const side of [-1,1]){
       sign('logo_tinta',0,h*.57,side*(d/2+.002),w*.64,side<0?PI:0,w*.123);
       at(side*(w/2+.002),h*.53,0,side*PI/2,()=>{box(0,0,0,d*.47,h*.46,.003,I,'satin');for(let j=0;j<11;j++)box((j-5)*d*.025,-h*.016,.003,.0025+j%3*.0015,h*.17,.003,G)});
     }
   });a.copies=[]
 }
});
