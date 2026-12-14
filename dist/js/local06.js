/* DOPAMINE MAXXING · juguetería de la galería. X crece de izquierda a derecha. */
(()=>{
const dx=QX.local.juguetes,X=5.88,Z=QX.dopamine.Z,items=QX.dopamine.items.map(o=>({...o,x:o.x-dx})),F=-15.42,B=-21.84,L=1.08,R=10.68;
const keys={logo:[3,3,1124,245],sub:[3,255,1124,79],sale:[1133,3,444,331],city:[1583,3,460,331],
  side:[4,344,510,110],kiosk:[522,344,492,110],exit:[1022,344,523,110],hours:[1553,344,490,110],
  back:[4,1680,400,360],ticket:[410,1680,415,360],mount:[832,1680,403,360],sea:[1242,1680,403,360],label:[1650,1680,392,360]};
for(let j=0;j<3;j++)keys['band'+j]=[4+682*j,460,673,112];
for(let j=0;j<9;j++)keys['pack'+j]=[4+(j%5)*408,580+Math.floor(j/5)*548,400,538];
keys.wrap=[1636,1128,400,538];
for(const [name,pos] of Object.entries(keys))QX.regiones['p6'+name]=pos;
QX.dopamine.keys=keys;
for(let j=0;j<9;j++){
 const bounds=[4+408*(j%5),580+548*Math.floor(j/5)+477,400,57];
 keys['tag'+j]=bounds;QX.regiones['p6tag'+j]=bounds;keys['pack'+j][3]=470
}
QX.partes.push(o=>{
 const {PI,E,W,N,at,tilt,box,group,wall,hit,sign,tube,pole,block,light}=o;
 const ink='#282947',honey='#ffbb22',coral='#f95371',berry='#982458',mint='#13aba2',paper='#fff8e7',oak='#e6b181',violet='#735ac0',aqua='#bbe9db';
 const colors=[coral,mint,honey,violet];
 const plate=(k,x,y,z,w,h,a=0)=>sign('@p6'+k,x,y,z,w,a,h,'vinyl');
 at(dx,0,0,0,()=>{group('DOPAMINE MAXXING',()=>{
   // Edificio, vitrina y acceso a nivel.
   block(-3.36,10.04,3.99,10.81,B-.56,F-.16,'#e4c7ad','crete');
   if(dx<=0){
   block(-3.36,1.04,0,4,B,F-.12,'#cfac92','crete');block(-2.6,.87,.08,3.22,F-.21,F-.065,ink);
   for(let j=0;j<26;j++)box(-.84,.093+.119*j,F-.035,3.4,.105,.091,'#69777f','metal');
   }
   for(let j=0;j<2;j++)for(let k=0;k<7;k++){
     const x=-2.22+1.834*k,y=5.66+j*3.27;
     box(x,y,F-.097,1.454,1.96,.18,paper);
     box(x,y,F+.016,1.282,1.793,.06,'#5c7a88','mirror');
     box(x,y,F+.078,.063,1.832,.064,ink,'metal');
     box(x,y-.983,F+.04,1.577,.112,.355,'#f9ead8')
   }
   block(L,R,-.16,.002,B,F,paper,'satin');
   wall(L-.18,L,0,3.38,B-.2,F+.06,paper);wall(R,R+.12,0,3.38,B-.2,F+.06,paper);
   wall(L,R,0,3.36,B-.16,B,'#ffeddb');block(L-.1,R+.1,3.32,4.02,B-.19,F+.035,'#fff2da');
   for(let i=0;i<12;i++)box(L+i*.8,.002,(F+B)/2,.005,.002,F-B,'#cdb499');
   for(let i=0;i<9;i++)box(X,.002,B+.8*i,R-L,.002,.005,'#cdb499');
   for(let d of [-1,1]){
     const a=X+d*1.11,b=X+d*4.77,m=(a+b)/2;
     hit(Math.min(a,b),Math.max(a,b),F-.092,F+.084,0,2.94,'ventanal DOPAMINE MAXXING');
     box(m,1.447,F,3.66,2.89,.02,'#f4f0c7','glass');
     box(m,.19,F,3.68,.38,.13,mint,'satin');
     for(let k=0;k<4;k++)box(a+k*1.22*d,1.443,F,.085,2.89,.162,ink,'metal');
     for(let y of [.386,2.77])box(m,y,F,3.74,.086,.164,honey,'satin');
     box(b,1.59,F,.216,3.17,.306,mint,'satin');
     // Podios y postales impresas por las dos caras.
     const xx=m+d*.59;
     box(xx,1.64,F-.225,1.025,1.03,.086,paper,'satin',.04);
     for(let k of [-1,1]){
       tube([xx+k*.37,2.13,F-.225],[xx+k*.37,3.33,F-.225],.007,ink);
       plate(d===1?'sale':'city',xx,1.64,F-.225+.044*k,.98,.89,k>0?0:N)
     }
     const xx2=m-d*.75;
     box(xx2,.48,F-.415,1.54,.96,.58,coral,'satin',.051);
     box(xx2,.954,F-.415,1.56,.077,.61,honey,'satin',.024);
     hit(xx2-.795,xx2+.795,F-.733,F-.1,0,1.46,'vitrina de recuerdos');
     for(let k=0;k<3;k++)at(xx2-.44+k*.44,.993,F-.415,0,()=>plush(k,1.06));
   }
   box(X,3.418,F+.077,9.86,1.22,.28,ink,'satin');
   for(let y of [2.869,4.025])box(X,y,F+.211,9.91,.083,.16,honey,'satin');
   for(let i=0;i<4;i++)for(let d of [-1,1]){
     const x=X+d*(2.63+.561*i);
     box(x,3.39,F+.249,.243,.245,.09,colors[(i+(d>0?1:0))%4],'lacquer',.042);
     tube([x,3.39,F+.292],[x,3.39,F+.305],.058,paper,'satin',20)
   }
   plate('logo',X,3.55,F+.224,4.41,.876);
   plate('sub',X,2.994,F+.227,3.88,.197);
   // Toldo de lona festoneada y tapete.
   for(let i=0;i<24;i++){
     const x=X+(i-11.5)*.409,c=i%2?paper:coral;
     tilt(x,2.793,F+.294,.202,()=>box(0,0,0,.411,.049,.878,c,'satin'));
     box(x,2.639,F+.718,.409,.146,.04,c,'satin');
     tube([x,2.583,F+.691],[x,2.583,F+.733],.103,c,'satin',18)
   }
   box(X,2.555,F-.026,2.22,.301,.17,mint);
   plate('hours',X,2.54,F+.065,1.68,.233);plate('exit',X,2.54,F-.117,1.71,.235,N);
   box(X,.012,F-.755,2.18,.02,1.32,ink,'mat');
   tilt(X,.023,F-.73,-PI/2,()=>plate('logo',0,0,0,1.93,.5));
   for(const x of [2.33,4.64,7.12,9.43])for(const z of [-16.52,-18.56,-20.83]){
     pole(x,3.251,z,.065,.265,ink,'metal',18);
     pole(x,3.232,z,.025,.237,'#fffee9','light',18);
     light(x,3.14,z,2.97,.65,.18)
   }
   for(let k=0;k<11;k++)box(X+(k-5)*.91,3.305,-18.625,.091,.059,6.4,oak,'wood');
   // Muro de exposición. Los modelos de stock se agregan en modelos06.
   box(X,1.63,B+.10,9.6,3.26,.2,aqua);
   box(X,2.82,B+.29,7.83,.762,.236,ink,'satin',.065);
   plate('logo',X,2.828,B+.412,2.88,.643);
   for(let d of [-1,1]){
     for(let k=0;k<3;k++)tube([X+d*(1.97+.599*k),2.82,B+.41],[X+d*(1.97+.599*k),2.82,B+.427],.092,colors[(d+2+k)%4],'satin',16);
     const x=X+d*4.276;
     for(let n=-3;n<4;n++)box(x+n*.118,1.55,B+.33,.059,3.1,.238,oak,'wood')
   }
   hit(X-3.68,X+3.68,B,Z+.095,0,2.44,'juguetes');
   for(let g=0;g<3;g++){
     const x=X+(g-1)*2.43,tint=[honey,coral,mint][g];
     box(x,1.205,Z-.394,2.407,2.405,.27,ink,'metal');
     box(x,1.164,Z-.242,2.32,1.954,.042,'#ffe4bd','satin');
     box(x,2.251,Z-.058,2.399,.302,.539,tint,'satin',.022);
     plate('band'+g,x,2.25,Z+.215,2.141,.264);
     box(x,2.078,Z-.02,2.22,.029,.111,paper,'light');
     box(x,.175,Z-.053,2.39,.35,.555,tint,'satin',.032);
     for(let i=-1;i<2;i++){
       box(x+i*.791,.193,Z+.226,.75,.255,.028,paper,'satin',.012);
       box(x+i*.791,.22,Z+.246,.167,.04,.024,ink,'metal',.009)
     }
     for(let d of [-1,1])box(x+d*1.17,1.225,Z-.058,.042,1.756,.355,tint);
     for(let j=0;j<4;j++){
       const y=.55+.423*j;
       box(x,y-.161,Z-.088,2.314,.037,.373,oak,'wood');
       box(x,y-.16,Z+.106,2.314,.057,.026,tint,'satin');
       for(let i=-1;i<2;i++){
         const xx=x+i*.65;
         box(xx,y-.16,Z+.126,.334,.049,.015,ink);
         plate('tag'+(g*3+i+1),xx,y-.16,Z+.136,.321,.042);
         if(g!==1)for(let h=-1;h<2;h++){
           const u=xx+h*.187;
           tube([u,y+.091,Z-.213],[u,y+.091,Z+.028],.0042,'#827b71','alloy',6);
           pole(u,y+.091,Z+.026,.022,.0042,'#aaaaaa','alloy',6)
         }
       }
     }
     light(x,2.031,Z+.36,.47,.53,.03)
   }
   // Souvenirs de la ciudad y peluches.
   function plush(k,scale){
     const c=[honey,'#e49095','#bc865d',mint][k%4],s=scale;
     const ball=(x,y,z,r,color)=>tube([x*s,y*s,z*s],[x*s,y*s,(z+.107)*s],r*s,color,'lacquer',13);
     for(let d of [-1,1]){ball(.081*d,.286,-.069,.048,c);ball(.079*d,.051,-.027,.046,c)}
     ball(0,.125,-.064,.102,c);ball(0,.234,-.031,.117,c);
     for(let d of [-1,1])ball(.043*d,.251,.002,.011,ink);
     ball(0,.205,-.014,.043,paper);ball(0,.217,.013,.015,ink)
   }
   for(let d of [-1,1]){
     at(X+d*4.52,0,-19.32,d===-1?E:W,()=>{
       hit(-1.71,1.71,-.25,.27,0,2.253,'recuerdos');
       box(0,1.029,-.16,3.455,2.07,.16,mint);
       for(let i=0;i<4;i++){
         const y=.168+i*.477;
         box(0,y-.039,0,3.42,.073,.51,oak,'wood');
         for(let k=-4;k<=4;k++)at(k*.36,y,.045,0,()=>{
           if((i===0||i===2)&&!((k+i)%3===0&&i===2))plush((k+4+i)%4,.958);
           else if(i===1){
             pole(0,0,0,.178,.089,paper,'satin',10,.10);
             box(.105,.098,.013,.049,.089,.046,colors[(k+5)%4],'satin',.019);
             plate(k%2?'sea':'mount',0,.09,.101,.121,.123)
           }else{
             box(0,.193,0,.286,.384,.047,paper,'satin');
             plate(['mount','city','sea'][(k+7)%3],0,.198,.025,.27,.333)
           }
         })
       }
       box(0,2.174,0,3.486,.293,.537,ink,'satin');plate('side',0,2.176,.271,2.02,.235)
     })
   }
   for(const [k,ar] of QX.tienda.counters.slice(6,8).map(([a,b,...t])=>[a-dx,b-dx,...t]).entries()){
      const [a,b,c,d,y,id]=ar;hit(a,b,c,d,0,y,id);
      const x=(a+b)/2,z=(c+d)/2;
      box(x,y*.5-.026,z,b-a-.062,y-.052,d-c-.06,k?coral:mint,'satin',.056);
      box(x,y-.039,z,b-a,.078,d-c,oak,'wood',.025);
      for(let m of [-1,1]){
        box(x,.459,z+m*.35,1.32,.393,.063,ink,'satin',.03);
        plate('logo',x,.455,z+m*.386,1.226,.294,m<0?N:0)
      }
      if(k){for(let i=0;i<3;i++)at(a+.18+i*.28,y,z,0,()=>plush(i,.921))}
      else{
        pole(x+.814,y,z,.224,.04,ink);box(x+.814,y+.298,z,.447,.245,.043,ink,'satin',.015);
        plate('kiosk',x+.814,y+.304,z+.023,.418,.101)
      }
   }
 });
});});
})();

