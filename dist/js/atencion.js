QX.partes.push(o=>{
const {p,PI,N,E,S,W,P,A,I,G,K,AL,ST,WH,rand,at,tilt,group,box,block,face,xy,sign,plaque,beam,tube,pole,hit,wall,light,anchor,door,leaf}=o;
// El plano de la pantalla mira hacia +Z.
function monitor(x,y,z,w=.53,puesto=0){
 at(x,y,z,0,()=>{
  let h=w*9/16;
  box(0,.014,0,.245,.028,.158,G,'metal',.009);box(0,.156,-.025,.051,.293,.038,K,'metal');
  box(0,.32,0,w+.027,h+.037,.044,G,'metal',.01);
  box(0,.32,-.03,w*.56,h*.56,.038,K,'metal',.014);
  box(0,.324,.023,w,h,.007,'#173941','metal');
  sign(y>2?'@inventario':puesto===6?'@guia6':'@guia',0,.324,.027,w,0,h,'graphic');
  box(w*.45,.314-h/2,.0235,.009,.003,.003,'#89d3c9','light');
  for(let i=0;i<11;i++)box(-.098+.019*i,.365,-.051,.006,.031,.004,'#101c20')
 })
}
function keyboard(x,y,z){
 box(x,y+.012,z,.389,.024,.138,G,'metal',.009);
 for(let i=0;i<5;i++)for(let j=0;j<13;j++){
   if(i===4&&j>2&&j<9)continue;
   box(x-.166+j*.0277,y+.027,z-.052+i*.025,.0243,.009,.021,'#57666c','metal')
 }
 box(x-.014,y+.027,z+.048,.16,.012,.021,ST);
 box(x+.294,y+.019,z,.066,.04,.108,G,'metal',.019);
}
o.monitor=monitor;o.keyboard=keyboard;
group('mostrador',()=>{
 const z=p.hall[3],Z=p.servicio[2],m=(z+Z)/2,[l,r]=p.personal,Y=p.cubierta;
 for(let [a,b] of [[0,l],[r,p.hall[1]]]){
   let j=a;
   for(let [i,[x,X]] of [...p.vanos.entries()].sort((a,b)=>a[1][0]-b[1][0])){
     if(x<a||X>b)continue;
     wall(j,x,0,p.techo,z,Z);
     wall(x,X,2.29,p.techo,z,Z);
     const c=(x+X)/2,id='V'+(i+1);
     group(id,()=>{
       for(let side of [x,X])box(side,1.613,m,.047,1.38,.16,G,'metal');
       for(let y of [2.27,1.372])box(c,y,m,X-x,.04,.145,ST,'metal');
       group(id+'-vidrio',()=>box(c,1.826,m,X-x-.04,.87,.017,'#98c5d3','glass'));
       hit(x,X,z,Z,1.37,2.30,id+'-vidrio');
       let w=i?2.04:2.31;
       for(let s of [-1,1])pole(c+s*w*.38,2.68,z-.24,.49,.009,ST,'metal',6);
       plaque('ventanilla_0'+(i+1),c,2.467,z-.24,w,N);
       box(c,2.214,z-.235,w,.019,.037,G,'metal');
       anchor(id,c,1.11,m);
       let dx=c+(i?.695:.921);
       monitor(dx,Y,4.32,.433,i+1);
       pole(dx-.195,Y+.001,4.16,.007,.037,ST);
       box(dx,Y+.012,4.69,.36,.023,.134,G,'metal',.008);
       box(dx,Y+.025,4.69,.34,.004,.116,'#516268');
       box(dx+.265,Y+.017,4.68,.06,.035,.094,ST,'metal',.014)
     });
     j=X
   }
   if(j<b)wall(j,b,0,p.techo,z,Z);
 }
 for(let [a,b] of p.mesones){
   const f=p.fondo;
   block(a,b,.146,Y-.071,z-.071,f-.105,I);block(a,b,.015,.146,z-.10,f-.099,G,'metal');
   block(a,b,Y-.074,Y,z-.38,f,'#f0f0e9','satin',.017);
   hit(a,b,z-.38,f,0,Y,'mesón');
   let n=Math.round((b-a)/.99);
   for(let i=0;i<n;i++){
     let x=a+(i+.5)*(b-a)/n,w=(b-a)/n;
     box(x,.503,z-.098,w-.01,.703,.058,'#f2f3ee','metal',.006);
     box(x,.495,f-.082,w-.011,.72,.056,'#d5dedd','metal');
     box(x,.763,f-.047,.19,.021,.021,ST,'metal');
   }
   box((a+b)/2,.828,z-.139,b-a,.049,.028,P,'metal');
   for(let [x,X] of p.vanos)if(x>=a&&X<=b){
     for(let s of [x+.011,X-.011])box(s,Y+.061,z-.203,.024,.122,.344,'#dbe1df','satin',.011);
     sign('simbolo',(x+X)/2,.49,z-.131,.27,N,.27)
   }
 }
 for(const [scale,xx] of Object.entries(QX.local.balanzas))at(xx-15.52,0,0,0,()=>{
 box(15.52,Y+.052,4.49,.66,.104,.505,G,'metal',.019);box(15.52,Y+.123,4.49,.624,.041,.471,AL,'satin',.014);
 pole(15.8,Y+.06,4.31,.482,.015,ST);
 box(15.8,Y+.49,4.31,.353,.154,.061,G,'metal',.012);
 sign('@'+scale,15.8,Y+.49,4.342,.318,0,.119,'screen');});
 box(9.65,3.251,4.111,19.3,.4,.075,P,'metal');
 for(let x of [2,9.7,17.3])sign('logo_inverso',x,3.249,4.151,1.34,S,1.34*91/470);
 for(let x of [4.58,7.72,11.43,14.94,18.7])box(x,1.97,4.078,.018,1.922,.018,'#c4cecc')
});
group('espera',()=>{
 const q=p.sillas;
 for(const [i,[x,z]] of p.asientos.entries()){
   at(x,0,z,0,()=>{
    for(let u of [-1,1]){
      for(let a of [-1,1]){
        let b=[u*.228,.03,a*.204];
        beam(b,[u*.19,.407,a*.139],.028,.029,ST);
        pole(b[0],.001,b[2],.041,.023,G,'mat',7)
      }
      beam([u*.185,.341,-.142],[u*.185,.77,-.246],.028,.032,ST);
      box(0,.372,u*.14,.391,.036,.036,G,'metal');
    }
    box(0,.426,0,.507,.075,.452,G,'metal',.032);
    box(0,.459,.005,.474,.036,.414,'#456976','mat',.017);
    tilt(0,.677,-.208,-.17,()=>{
      box(0,.021,0,.499,.36,.06,'#325967','metal',.029);
      box(0,.026,.031,.455,.31,.025,'#426773','mat',.012);
      for(let j=0;j<4;j++)box(0,.145-j*.022,.044,.294,.008,.002,'#294f59');
      for(let j of [-1,1])box(j*.183,-.021,-.036,.028,.244,.018,AL,'metal')
    });
    hit(-.26,.26,-.275,.235,0,.905,'silla-'+(i+1));
    anchor('silla-'+(i+1),0,.455,0)
   })
 }
 const [z,Z]=p.tv,w=Z-z;
 at(p.hall[1]-.103,2.033,(z+Z)/2,W,()=>{
   box(0,0,-.062,.58,.34,.11,G,'metal');
   box(0,0,0,w,w*.5625,.079,K,'metal',.018);
   sign('@tv',0,.004,.041,w-.052,0,(w-.052)*.5625,'screen');
   box(.778,-.484,.042,.012,.004,.003,A,'light');
   hit(-w/2,w/2,-.1,.04,-.49,.5,'TV');
 });
});
group('identidad',()=>{
 // Recessed petrol panel behind the public ticket machine.
 if(!QX.local.i){const x=17.118;
 box(x,1.85,3.914,3.298,2.561,.056,P,'metal');
 for(let i=0;i<22;i++)box(15.537+i*.15,1.849,3.882,.012,2.557,.012,'#184b56','metal');
 box(x,2.46,3.864,2.766,.666,.056,P,'brand');
 sign('logo_inverso',x,2.466,3.833,2.144,N,2.144*91/470,'graphic');
 box(x,2.078,3.845,2.01,.017,.027,A,'light');}
 block(.001,.067,.45,2.85,.452,3.37,'#e6e9e2','metal');
 hit(0,.067,.452,3.37,.45,2.85,'panel');
 sign('simbolo',.072,1.721,1.91,1.182,E,1.182);
});
group('tótem',()=>{
 const [x,X,z,Z]=p.maquina,c=(x+X)/2;
 at(c,0,(z+Z)/2,N,()=>{
   box(0,.052,0,.754,.104,.515,G,'metal',.016);
   box(0,.598,-.02,.619,1.086,.4,P,'metal',.027);
   box(0,.54,.182,.535,.836,.021,'#18515c','metal',.01);
   box(0,.894,.208,.364,.077,.031,G,'metal',.011);
   box(0,.893,.225,.241,.023,.006,K);
   box(0,.808,.196,.343,.021,.102,AL,'metal',.007);
   tube([0,1.028,.175],[0,1.028,.214],.051,A,'satin',22);
   sign('logo_inverso',0,.343,.196,.396,0,.396*91/470);
   tilt(0,1.396,.008,-.202,()=>{
     box(0,0,0,.762,.622,.226,P,'metal',.035);box(0,0,.115,.716,.568,.042,G,'metal',.017);
     sign('totem',0,0,.138,.664,0,.498,'screen');
   });
   for(let s of [-1,1]){
     box(.604*s,.863,-.026,.484,.071,.373,'#e1e7e6','satin',.013);
     beam([s*.285,.47,-.14],[s*.754,.85,-.14],.047,.041,P)
   }
 });
 hit(x,X,z,Z,0,.922);hit(c-.4,c+.4,z,Z,.922,1.758);anchor('tótem',c,1.41,z)
});
});
