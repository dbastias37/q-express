QX.partes.push(o=>{
const {p,PI,N,E,S,W,P,A,I,G,K,AL,ST,WH,rand,at,tilt,group,box,block,face,xy,sign,plaque,beam,tube,pole,hit,wall,light,anchor,door,leaf}=o;
const [L,R,F,D]=p.oficina,U=p.alto,H=p.techo,s=p.escalera,lo=U+p.antepecho,hi=H-.25;
// Single hinged west-facing door, or its bathroom counterpart. Pivot at the far jamb.
function lateral(key,x,y,bounds,inside,wood=false){
 const [a,b]=bounds,w=b-a,c=(a+b)/2,d=door(key,x,y,c,E);
 leaf(d,x,b,E,w,.077,-inside*E,0,()=>{
  box(w/2,1.079,0,w,2.147,.072,wood?'#dce3e0':P,'metal',.009);
  for(let k of [-1,1]){
    box(w/2,.146,k*.038,w-.048,.186,.009,ST,'metal');
    if(!wood){
      box(w/2,1.59,k*.038,w-.218,.56,.014,G,'metal');
      box(w/2,1.59,k*.046,w-.267,.51,.006,'#85a3a9','metal')
    }
    tube([w-.095,1.021,.031*k],[w-.095,1.021,.096*k],.023,AL);
    tube([w-.225,1.021,.096*k],[w-.084,1.021,.096*k],.017,AL);
    box(w-.095,1.004,.042*k,.062,.165,.012,AL,'metal',.009)
  }
  for(let y of [.139,.964,1.864])pole(.008,y,0,.145,.025,AL)
 });
 for(let z of [a-.025,b+.025])box(x,y+1.088,z,.17,2.176,.05,G,'metal');
 box(x,y+2.175,c,.174,.065,w+.12,G,'metal');
 plaque(key==='baño'?'bano':key,x-inside*.103,y+2.385,c,1.08,inside>0?W:E);
 anchor(key,x,y+1.51,c)
}
group('volumen técnico',()=>{
 wall(s.der,R,0,U,F-.12,D,'#dde5e4','metal');
 box((s.der+R)/2,U-.063,F-.142,R-s.der,.162,.057,G,'metal');
 for(let x=s.der+.08;x<R;x+=1.2)box(x,1.41,F-.137,.021,2.82,.034,'#aab8ba','metal');
 box((s.der+R)/2,.19,F-.145,R-s.der,.38,.05,ST);
 for(let x of p.A.centros){
   box(x,2.347,9.598,.697,.953,.302,ST,'metal');box(x,2.103,9.59,.739,.082,.349,AL,'metal');
   box(x,2.659,9.59,.739,.058,.349,AL,'metal')
 }
});
group('escalera',()=>{
 let a=s.izq,b=s.der,x=(a+b)/2,w=b-a;
 for(let i=0;i<s.n-1;i++){
   let z=s.pie+i*s.huella,y=(i+1)*s.peralte;
   box(x,y-.09,z+.012,w-.081,.18,.024,G,'metal');
   box(x,y-.022,z+.125,w-.048,.044,.273,'#939fa1','metal',.006);
   box(x,y+.001,z+.032,w-.124,.002,.038,i===0?A:G,'mat');
   for(let j=0;j<4;j++)box(x,y+.0014,z+.089+j*.037,w-.14,.003,.008,'#65747b','metal')
 }
 block(a,b,U-.212,U,s.fin,D,ST,'metal');block(a,b,U,U+.002,s.fin,s.fin+.048,A);
 // Enclosed stringer side and open rail on top. Its collider prevents sideways entry to the ramp.
 for(let k of [a+.04,b-.04]){
   let l=k>x?s.fin:D;
   hit(k-.045,k+.045,s.pie,l,0,U+1.05,'baranda');
   beam([k,.08,s.pie],[k,U-.069,s.fin],.093,.186,G);
   for(let j=0;j<6;j++){
     let z=s.pie+(s.fin-s.pie)*j/5,y=U*j/5;
     box(k,y+.546,z,.047,1.079,.05,G,'metal');
     box(k,y+.085,z,.08,.145,.089,ST,'metal')
   }
   for(let y of [.428,.739,1.04]){
     tube([k,y,s.pie],[k,y+U,s.fin],y>1?.033:.018,G,'metal',10);
     if(k<x)tube([k,y+U,s.fin],[k,y+U,D],y>1?.033:.018,G)
   }
 }
 box(a+.04,U+.51,D-.077,.052,1.047,.053,G,'metal');
 box(a+.04,U+.51,D-.79,.052,1.047,.053,G,'metal');
 block(a+.02,b,0,U-.208,s.fin,D,'#ced9d8','metal');
 face([[a,0,s.pie],[a,0,s.fin],[a,U,s.fin],[a,U,s.fin]],'#bdc9c7','metal');
 for(let i=1;i<6;i++)box(a-.004,.236*i,s.pie+i*.65,.019,.47*i,.029,'#92a5ac','metal');
 box(a-.008,.067,(s.pie+D)/2,.027,.134,D-s.pie,ST,'metal');
 hit(a,b,s.fin,D,0,U-.21,'bajo descanso');
 box(a+.015,U-.06,(s.fin+D)/2,.056,.166,D-s.fin,G,'metal');
 anchor('pie',x,0,s.pie);anchor('descanso',x,U,s.fin+.68)
});
group('oficina',()=>{
 let [nx,nX]=p.norte,[wz,wZ]=p.lateral,[j,J]=p.puerta;
 block(L,R,U-.041,U+.003,F,D,'#c9cecc','mat');
 for(let x=L+.9;x<R;x+=.9)box(x,U+.0032,(F+D)/2,.003,.001,D-F,'#afb6b3');
 wall(s.der,R,U,lo,F-.12,F,I);wall(s.der,R,hi,H,F-.12,F,I);
 for(let [a,b] of [[s.der,nx],[nX,R]])wall(a,b,lo,hi,F-.12,F);
 wall(nx,nX,lo,hi,F-.066,F-.055,'#9fcbdd','glass','panorámica');
 for(let i=0;i<=5;i++)box(nx+(nX-nx)*i/5,(hi+lo)/2,F-.06,.061,hi-lo,.14,G,'metal');
 for(let y of [lo,hi]){
   box((R+s.der)/2,y,F-.062,R-s.der,.074,.169,G,'metal');
   box(L-.06,y,(wz+wZ)/2,.172,.069,wZ-wz,G,'metal')
 }
 wall(s.der,L,U,lo,F,j);wall(s.der,L,hi,H,F,j);
 wall(s.der,L,lo,hi,F,wz);wall(s.der,L,lo,hi,wZ,j);
 wall(L-.071,L-.06,lo,hi,wz,wZ,'#aacbde','glass','lateral');
 for(let z of [wz,(wz+wZ)/2,wZ])box(L-.06,(hi+lo)/2,z,.149,hi-lo,.063,G,'metal');
 wall(s.der,L,U+2.156,H,j,J);wall(s.der,L,U,H,J,D);
 lateral('despacho',L-.06,U,p.puerta,1);
 box(s.der-.029,U+1.247,j-.137,.064,.262,.13,K,'metal',.009);
 box(s.der-.063,U+1.314,j-.137,.007,.033,.079,A,'light');
 for(let y of [1.217,1.193,1.169])box(s.der-.063,U+y,j-.137,.006,.007,.039,AL);
 anchor('lector',s.der-.068,U+1.247,j-.137);
 box(L+.019,U+1.34,11.68,.06,1.137,.092,G,'metal');
 box(L+.082,U+1.59,11.68,.081,.592,1.02,G,'metal',.018);
 hit(L,L+.123,11.17,12.19,U+1.295,U+1.889,'TV oficina');
 sign('@tv',L+.124,U+1.59,11.68,.969,E,.969*.5625,'screen');
 for(let x of [11.55,14.55,17.6])for(let z of [11.26,13.87]){
   box(x,H-.059,z,1.184,.108,.583,AL,'metal');
   box(x,H-.119,z,1.127,.026,.541,'#fffdf8','light');light(x,H-.154,z,2.94,.44,.15)
 }
 for(let z=10;z<D;z+=.648)box((L+R)/2,H-.008,z,R-L,.015,.021,'#c1c9c8');
 for(let x=L;x<R;x+=1.19)box(x,H-.009,(F+D)/2,.02,.017,D-F,'#c1c9c8')
});
group('PC',()=>{
 const [x,X,z,Z]=p.mesa,y=U+.759;
 for(let [l,r,f,d] of [[x,X,z,z+.73],[x,x+.716,z+.73,Z]]){
  hit(l,r,f,d,U,y);block(l,r,y-.064,y,f,d,'#e9dece','wood',.012);
  block(l+.06,r-.06,y-.13,y-.064,f+.061,d-.05,G,'metal');
  for(let k of [l+.067,r-.067])for(let zz of [f+.085,d-.085])box(k,U+.348,zz,.057,.696,.057,G,'metal')
 }
 box(X-.254,U+.347,z+.408,.444,.689,.594,ST,'metal');
 for(let i=0;i<3;i++){
   let h=U+.184+.194*i;box(X-.254,h,z+.706,.416,.19,.029,'#e4e7e2','metal',.006);
   box(X-.254,h+.052,z+.734,.174,.016,.029,G)
 }
 o.monitor(11.48,y,10.28,.626);o.keyboard(11.46,y,10.592);
 box(10.578,y+.277,10.302,.239,.554,.451,G,'metal',.022);
 for(let i=0;i<10;i++)box(10.578,y+.052+i*.017,10.529,.165,.006,.004,K);
 box(10.649,y+.465,10.53,.019,.021,.004,A,'light');
 for(let i=0;i<3;i++)at(10.601,y+.018+i*.034,11.189,i*.051,()=>{
   box(0,0,0,.261,.035,.326,i===1?P:I,'mat',.004)
 });
 at(11.443,U,11.381,.27,()=>{
  hit(-.315,.315,-.339,.336,0,1.174,'silla PC');
  pole(0,.075,0,.366,.049,ST);
  for(let i=0;i<5;i++)at(0,0,0,i*PI*.4,()=>{
    beam([0,.145,0],[0,.078,.314],.043,.043,G);
    tube([-.031,.048,.314],[.031,.048,.314],.046,K)
  });
  box(0,.469,0,.511,.108,.5,G,'mat',.042);
  tilt(0,.821,.244,.12,()=>box(0,0,0,.515,.712,.095,'#315563','mat',.043));
  for(let i of [-1,1]){
    box(i*.264,.511,0,.034,.362,.058,ST,'metal');box(i*.265,.694,0,.075,.047,.318,G,'mat',.022)
  }
 });
 anchor('PC',11.48,y+.32,10.32)
});
group('archivo',()=>{
 let [x,X,z,Z]=p.archivo,h=1.951;
 hit(x,X,z,Z,U,U+h);block(x,X,U,U+h,Z-.042,Z,G);
 for(let j=0;j<=6;j++)box(x+(X-x)*j/6,U+h/2,(z+Z)/2,.035,h,Z-z,ST,'metal');
 for(let l=0;l<5;l++){
   let y=U+.091+l*.445;
   box((x+X)/2,y,(z+Z)/2,X-x,.033,Z-z,'#d7dcd6','metal');
   if(l===4)continue;
   for(let j=0;j<6;j++){
     let q=x+.101+(X-x)*j/6;
     for(let k=0;k<4+Math.floor(rand()*4);k++){
       let d=z+.044+.021*rand(),c=[P,'#8c9c9a','#b57343','#dbccc0',G,'#457683'][(j*7+l+k%2)%6];
       box(q,y+.198,d+.178,.109,.362,.35,c,'mat');
       box(q,y+.225,d,.08,.138,.01,I);
       box(q,y+.237,d-.006,.055,.019,.004,c);
       box(q,y+.085,d,.028,.032,.012,K);
       q+=.123
     }
   }
 }
 anchor('archivo',(x+X)/2,U+1.3,z)
});
o.lateral=lateral;
});
