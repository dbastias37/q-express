/* Librería de barrio. El eje local de los impresos tiene +Z hacia su portada. */
(()=>{
const L=QX.libreria,{X,Z,W,door,desk,items}=L;
const ink='#263849',mint='#11645e',ivory='#fff2d3',rose='#e65d5b',gilt='#f6c364',wood='#b8754c',maple='#e2b483';
const areas=L.areas={logo:[5,1422,1112,236],band:[5,1668,1112,80],exit:[5,1757,1112,78],name:[5,1845,380,128],hello:[396,1845,721,128],series:[1126,1792,914,245]};
for(const [n,p] of items.entries()){
 const x=5+n%3*681,y=4+Math.floor(n/3)*472;
 areas['f'+n]=[x,y,290,451];areas['b'+n]=[x+299,y,290,451];areas['s'+n]=[x+598,y,69,451];
 areas['price'+n]=[1126+(n%3)*306,1422+Math.floor(n/3)*69,298,60];
 if(n<3)areas['cat'+n]=[1126+306*n,1631,298,148]
}
for(const [k,v] of Object.entries(areas))QX.regiones['l18'+k]=v;
QX.partes.push(o=>{
 const {box,block,sign,at,tilt,face,wall,light,tube,beam,pole,hit,group,actor,E,N,PI}=o;
 const print=(k,x,y,z,w,h,r=0)=>sign('@l18'+k,x,y,z,w,r,h,'vinyl');
 const F=-15.35,B=-21.81,a=QX.local.i?1.79:2.0,mid=QX.local.i?door:X;
 const balls=(x,y,z,r,c)=>tube([x,y,z-r*.43],[x,y,z+r*.43],r,c,'satin',12,r*.86);
 function volume(p,small=false){
   const {w,h,deep:d,color}=p,n=p.id-18,b=p.group===1?.002:.0008;
   box(.0002,0,0,w-.002,h-.002,d-b*2,'#f3e5cc','satin');
   for(const side of [-1,1]){
     box(0,0,side*(d-b)/2,w,h,b,color,'mat');
     print((side>0?'f':'b')+n,0,0,side*(d/2+.00024),w,h,side>0?0:N)
   }
   box(-w/2+.0013,0,0,.003,h,d,color,'satin');
   print('s'+n,-w/2-.0006,0,0,d,h,-E);
   if(!small){
     for(let k=-2;k<=2;k++)box(w/2-.00056,0,k*d/8,.0004,h-.003,.00019,'#cfba9d');
     if(p.group===1)box(w*.16,h/2+.001,0,.009,.008,.0005,rose);
     if(p.group===2)for(const y of [-.063,.063])box(-w/2-.00095,y,0,.0004,.014,.0013,'#9c998a','alloy')
   }
 }
 // No se imprime la portada en la bolsa. El plástico se desliza separado del tomo.
 function sleeve(p){
   const w=p.w+.003,h=p.h+.007,d=p.deep+.002;
   box(0,0,0,w,h,d,'#e1f5ff','pet');
   for(const k of [-1,1]){
     box(0,k*(h-.003)/2,0,w+.003,.0034,d+.0005,'#deeff8','rib');
     for(const j of [-1,1])beam([j*w*.5,k*(h/2-.017),d*.52],[j*(w/2-.021),k*(h/2-.002),d*.52],.00076,.00045,'#feffff','rib')
   }
   box(w*.11,0,-d*.526,.003,h-.004,.0005,'#f9feff','rib');
   box(0,-h*.33,d/2+.00038,w+.0004,.021,.00055,mint,'satin');
   print('band',0,-h*.33,d/2+.0008,w,.016)
 }
 function spines(x,y,z,n,w=.38){
    box(x,y+.105,z,w,.21,.128,ink,'mat');
    print('series',x,y+.105,z+.065,w,.21);
    for(let k=0;k<4;k++)box(x-w/2+(k+.2)*w/4,y+.105,z+.065,.002,.21,.002,'#53434e')
 }
 function plant(x,y,z,s){
    pole(x,y,z,.162*s,.085*s,rose,'satin',9,.118*s);
    for(let j=0;j<8;j++){
      const q=j*2.4;
      tube([x,y+.135*s,z],[x+.12*s*Math.cos(q),y+s*(.29+.086*Math.sin(q*4)),z+.12*s*Math.sin(q)],.053*s,j%2?'#40855c':'#71a263','mat',5,.003)
    }
 }
 group('Para el que lee',()=>{
   wall(X-W-.105,X-W,0,3.42,B,F-.03,ivory);wall(X+W,X+W+.105,0,3.42,B,F-.03,ivory);
   wall(X-W,X+W,0,3.39,B-.16,B,mint);
   block(X-W,X+W,-.12,.002,B,F,'#d6a67e','wood');
   block(X-W,X+W,3.31,4.025,B,F,ivory);
   if(!QX.local.i){
     block(23.42,30.8,3.99,9.62,B,F-.25,'#d8bba2');
     for(const x of [24.39,26.18,27.96,29.74])for(const y of [5.42,8.12]){
       box(x,y,F-.22,1.31,1.7,.13,mint);box(x,y,F-.135,1.17,1.57,.077,'#637582','mirror');
       box(x,y-.83,F-.06,1.44,.098,.37,ivory)
     }
     for(const x of [21.74,26.1])box(x,1.96,F,.55,3.95,.38,mint);
     block(26.11,30.81,.01,4.02,B,F-.14,'#c69e84')
   }else{
     // La sala se ensancha tras la medianera de la vitrina contigua.
     const side=door<X?1:-1;
     box(X+side*W*.5,1.7,F-.34,W+.025,3.4,.157,'#e9d1ae');
     hit(X+Math.min(0,side*W),X+Math.max(0,side*W),F-.44,F,0,3.4,'medianera')
   }
   for(let x=X-W+.22;x<X+W;x+=.31)box(x,.003,(F+B)/2,.003,.001,F-B,'#936443');
   // Frente enmarcado, luz de vitrina y dintel serigrafiado.
   for(const k of [-1,1]){
     const out=mid+k*a,inX=door+k*.83,m=(out+inX)/2,w=Math.abs(out-inX);
     box(m,1.33,F,w,2.66,.027,'#b0d9d9','glass');box(m,.28,F,w,.56,.145,mint);
     box(m,.56,F,w,.065,.22,maple,'wood');box(m,2.59,F,w,.10,.22,gilt);
     for(const x of [inX,out])box(x,1.36,F,.12,2.72,.197,mint);
     box(m,1.373,F-.126,w-.12,.074,.27,wood,'wood');
     hit(m-w*.5,m+w*.5,F-.29,F+.08,0,2.76,'vitrina de lectura');
     for(const y of [.599,1.415]){
       const n=Math.floor((w-.11)/.192);
       for(let j=0;j<n;j++){
         const p=items[(j+(k>0?4:0)+(y>1?2:0))%9];
         tilt(m+(j-(n-1)/2)*.19,y+p.h/2,F-.09,-.14,()=>volume(p,true))
       }
     }
     for(const x of [out-k*.11,inX+k*.11])pole(x,.56,F-.219,2,.012,gilt)
   }
   box(mid,3.17,F+.019,2*a+.09,1.03,.364,mint);
   print('logo',mid,3.23,F+.207,2*a-.1,.795);
   box(mid,3.765,F,2*a+.13,.14,.707,wood,'wood');
   for(const y of [2.704,3.65])box(mid,y,F+.214,2*a+.05,.042,.067,gilt,'satin');
   box(door,2.47,F,1.63,.34,.23,ivory);print('hello',door,2.47,F+.119,1.58,.281);
   print('exit',door,2.47,F-.118,1.59,.21,N);
   box(door,.011,F-.58,1.56,.014,1.16,mint);
   tilt(door,.019,F-.58,-PI/2,()=>print('logo',0,0,0,1.39,.36));
   for(const x of [X-W*.58,X+W*.58])for(const z of [-16.54,-18.54,-20.52]){
     pole(x,2.995,z,.325,.013,ink);
     pole(x,2.78,z,.226,.237,'#e2933a','alloy',18,.112);
     pole(x,2.767,z,.018,.211,'#fff1c1','light',18);
     light(x,2.7,z,3.2,.46,.45)
   }
   for(let z=B+.89;z<F;z+=1.41)box(X,3.24,z,W*2,.149,.073,wood,'wood');
   // Cada hueco corresponde a una única edición. Las etiquetas comparten el precio real.
   hit(X-1.702,X+1.702,B,Z+.14,0,2.47,'lecturas');
   for(const group of [0,1,2]){
      const u=X+(group-1)*1.11;
      box(u,1.19,Z-.353,1.11,2.38,.177,wood,'wood');
      box(u,1.35,Z-.248,1.051,1.594,.047,'#714833','wood');
      box(u,.30,Z-.065,1.1,.593,.459,mint);
      for(const k of [-1,1]){
        box(u+k*.544,1.286,Z-.063,.04,1.82,.44,maple,'wood');
        box(u+k*.258,.30,Z+.174,.475,.47,.024,'#266a60');
        box(u+k*.25,.419,Z+.193,.116,.02,.042,gilt,'alloy')
      }
      box(u,2.229,Z-.07,1.114,.424,.485,mint);
      print('cat'+group,u,2.235,Z+.176,1.05,.375);
      box(u,2.01,Z+.106,1,.021,.109,'#ffedba','light');
      light(u,2,Z+.24,.69,.37,.29);
      spines(u,2.449,Z-.11,group,.752)
   }
   for(const [n,p] of items.entries()){
     const x=p.x,y=p.y-.13;
     box(x,y-.038,Z-.041,1.06,.076,.414,maple,'wood');
     box(x,y-.048,Z+.166,.68,.095,.026,ivory);
     print('price'+n,x,y-.048,Z+.18,.656,.082);
     for(let k=-1;k<=1;k++){
        const xx=x+.255*k;
        tilt(xx,y+p.h/2+.013,Z+.017,-.16,()=>{volume(p,true);if(p.group===0)sleeve(p)});
        box(xx,y+.011,Z+.075,p.w+.028,.024,.04,gilt,'alloy')
     }
   }
   for(const k of [-1,1]){
     const x=X+k*(W-.145),z=-19.45;
     at(x,0,z,-k*E,()=>{
       hit(-1.31,1.31,-.143,.128,0,2.4,'estantería lateral');
       box(0,1.2,-.121,2.62,2.4,.039,mint);
       for(let j=0;j<=6;j++){
         const y=.222+j*.337;
         box(0,y,0,2.59,.043,.28,maple,'wood');
         if(j===6)break;
         for(let d=-1;d<=1;d++){
           if((j+2*d+k+6)%5===0)plant(d*.85,y+.027,-.021,.76);
           else spines(d*.854,y+.024,.033,j,.769)
         }
       }
       for(let j=0;j<4;j++)box((j-1.5)*.856,1.19,0,.029,2.39,.258,wood,'wood')
     })
   }
   const [l,r,z0,z1,h,id]=L.counter,cz=(z0+z1)/2;
   hit(l,r,z0,z1,0,h,id);
   box(desk,.449,cz,r-l-.042,.898,.602,mint,'satin',.02);
   box(desk,h-.037,cz,r-l,.074,z1-z0,maple,'wood',.014);
   for(const y of [.072,.831])box(desk,y,z1-.008,1.39,.043,.032,gilt);
   print('logo',desk,.51,z1,1.31,.336);
   plant(desk+.547,h,cz,.82);
   box(desk-.476,h+.034,cz,.296,.065,.22,ink,'satin',.013);
   tilt(desk-.476,h+.153,cz,.12,()=>{box(0,0,0,.25,.182,.037,ink,'satin');print('logo',0,.022,.02,.225,.064)});
   hit(desk-.31,desk+.31,-18.284,-17.712,0,1.94,'librera');
   if(QX.local.i){
     const x=X+(door<X?-1:1)*(W-.26);
     hit(x-.22,x+.22,-17.56,-16.84,0,1.07,'maceta');plant(x,0,-17.23,2.15)
   }
 });
 function copy(name,fn){actor('o5'+name,fn).copies=[]}
 for(const p of items)copy('book'+p.id,()=>volume(p));
 copy('film18',()=>sleeve(items[0]));
 // Sólo para visores sin figuras22. Mantener los colores del guante y la manga.
 if(QX.figuras22?.prepare)return;
 copy('grip18',()=>{
   const palm='#19344d',glove='#254966';
   tube([.25,-.40,.21],[.05,-.066,.01],.055,'#0c4353','satin',12,.039);
   tube([.088,-.126,.046],[.032,-.042,-.005],.046,palm,'sponge',12,.036);
   tube([.064,-.090,.024],[.060,-.084,.020],.043,'#f9a927','satin',12,.042);
   tube([.05,-.066,.01],[.011,-.012,-.033],.034,glove,'sponge',12,.03);
   tube([.025,-.034,-.017],[.001,-.003,-.017],.028,palm,'mat',10,.023);
   for(let k=0;k<4;k++)tube([.007,.019-.012*k,-.024],[-.038,.025-.012*k,-.025],.007,glove,'mat',8,.005);
   tube([.006,-.011,-.011],[-.012,.005,.021],.012,glove,'mat',10,.01);
   tube([-.012,.005,.021],[-.03,.032,.018],.01,glove,'mat',10,.008);
   balls(-.03,.032,.018,.008,glove)
 });
});
})();
