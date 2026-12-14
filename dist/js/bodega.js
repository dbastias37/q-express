QX.partes.push(o=>{
const {p,PI,N,E,S,W,P,A,I,G,K,AL,ST,WH,rand,at,tilt,group,box,block,face,xy,sign,plaque,beam,tube,pole,hit,wall,light,anchor,door,leaf}=o;
const U=p.alto;
function rack(q,i,along){
 let [x,X,z,Z]=q,w=along?Z-z:X-x,d=along?X-x:Z-z,H=1.85;
 let name=(along?'L':'S')+(i+1);
 group(name,()=>{
  hit(x,X,z,Z,0,H);
  at((x+X)/2,0,(z+Z)/2,along?PI/2:0,()=>{
    let m=w/2-.034,k=d/2-.036;
    for(let s of [-1,1]){
     for(let j of [-1,1,0]){
       box(j*m,H/2,s*k,.061,H,.06,G,'metal');
       box(j*m,.037,s*k,.087,.074,.083,ST,'metal');
       box(j*m,H-.015,s*k,.066,.031,.064,AL,'metal');
       for(let l=0;l<6;l++)box(j*m,.30+.269*l,s*(k+.0305),.015,.042,.002,K);
     }
     for(let l=0;l<2;l++){
      let y=.101+l*.83;
      beam([s*m,y,-k],[s*m,y+.83,k],.027,.029,ST);
      beam([s*m,y,k],[s*m,y+.83,-k],.027,.029,ST)
     }
     plaque(name,s*(m+.06),1.55,0,.43,s*E,.3225);
     plaque(name,-.37*m,1.725,s*(k+.047),.298,s>0?0:N,.2235);
    }
    for(let j=0;j<4;j++){
      let y=.178+j*.529;
      if(j<3)box(0,y-.015,0,w-.094,.03,d-.079,'#dce0dc','metal');
      else for(let u of [-.5,0,.5])box(m*u,y-.021,0,.065,.042,d-.084,ST,'metal');
      for(let s of [-1,1]){
        box(0,y-.048,s*k,w-.092,.079,.049,along?'#d79135':'#d98935','metal');
        box(0,y-.068,s*(k+.025),w-.1,.008,.003,'#b77229');
        box(s*m,y-.04,0,.045,.072,2*k,ST,'metal');
        for(let g of [-.75,.75])box(g*m,y-.039,s*(k+.026),.168,.039,.005,I);
      }
      if(j===3)continue;
      for(let l of [-1,1]){
        if(rand()<.38&&!(i===0&&j===2))continue;
        let q=l*(.45+rand()*.714),size=(i+j+(l===-1?1:2)+(along?1:0))%3;
        let depth=(rand()-.5)*.31,branded=rand()>.25,angle=(rand()-.5)*.29;
        if(!along&&i===0&&j===2&&l<0)o.muestra(-.892,y+.001,.162,1,true,-.13);
        else o.muestra(q,y+.001,depth,size,branded,angle);
      }
    }
    
    anchor(name,0,1.34,0)
  });
 })
}
p.salidas.forEach((q,i)=>rack(q,i,false));p.llegadas.forEach((q,i)=>rack(q,i,true));
function hung(id,x,y,z,w,dir,len){
 at(x,y,z,dir,()=>{
   for(let a of [-1,1])pole(w*.395*a,w/8,0,len-w/8,.009,G,'metal',6);
   plaque(id,0,0,0,w,0);sign(id,0,0,-.0205,w,N);
 })
}
group('orientación',()=>{
 hung('salidas',4.07,2.785,7.18,1.97,E,2.982);hung('llegadas',12.06,2.795,6.93,2.02,W,2.405);
 plaque('salidas',.04,2.49,9.29,1.88,E)
});
function boca(key,x,y,z,a){
 group(key,()=>{
  at(x,y,z,a,()=>{
   hit(-.456,.456,-.365,.496,0,1.95);
   box(0,.971,-.081,.914,1.94,.602,G,'metal',.034);
   box(0,1.34,.223,.815,.657,.046,ST,'metal',.02);
   box(0,1.34,.251,.73,.573,.022,'#0f1c23','mat');
   // La compuerta motorizada se dibuja como pieza móvil en equipo.js.
   box(0,1.009,.323,.81,.08,.36,AL,'metal',.012);
   for(let i of [-1,1]){
    box(.378*i,1.068,.352,.04,.097,.304,ST,'metal',.012);
    box(i*.31,1.797,.228,.137,.026,.027,i>0?A:AL,'satin')
   }
   for(let i=0;i<4;i++)box(0,.23+.038*i,.228,.56,.013,.015,K);
   box(0,.71,.224,.67,.036,.019,P);
   plaque(key,0,1.796,.237,.252,0,.189);
   anchor(key,0,1.3,.421);
  })
 })
}
p.A.centros.forEach((x,i)=>boca('A'+(i+1),x,0,i===3?QX.local.a4[1]:p.A.z,N));
p.B.centros.forEach((z,i)=>boca('B'+(i+1),p.B.x,U,z,W));
const [x,X,z,Z]=p.A.arriba;
group('módulo A',()=>{
 wall(x,X,U,U+.73,z,Z,G,'metal');
 for(const i of QX.local.A){
  const cx=(i===3?x:15.75+i*.655)+.328;
  box(cx,U+.428,Z,.612,.407,.037,ST,'metal',.015);
  box(cx,U+.442,Z+.023,.56,.332,.021,K);
  box(cx,U+.212,Z+.048,.578,.039,.166,AL,'metal');
  plaque('A'+(i+1),cx,U+.678,Z+.043,.161,0,.099);
 }
 box((x+X)/2,U+.747,(z+Z)/2,X-x+.016,.043,Z-z+.043,AL,'metal',.012)
});
});
