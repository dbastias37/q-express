/* Tablilla de D1. El plano de la guía está en XY y +Z mira al lector.
   Las piezas son una sola malla local. El soporte y las dos vistas de juego
   comparten medidas, agarre y superficie impresa. */
(()=>{
 const {PI,sin,cos,hypot}=Math;
 const metros=p=>p.map(v=>v*.001);

 // Cantos de madera redondeados, dos copias bajo el original y pinza de
 // resorte. Las cotas pequeñas del herraje se expresan en milímetros.
 QX.tablilla3d=function(o,mano=false,textura='@despachoD1'){
   const quad=(v,c,m='stock')=>o.face(v.map(metros),c,m);
   const tubo=(a,b,r,c,m='alloy',n=12,tapas=true)=>o.tube(metros(a),metros(b),r*.001,c,m,n,r*.001,tapas);
   const borde=(d,z)=>{
     const ring=[];
     for(let i=0;i<4;i++)for(let j=0;j<=4;j++){
       const a=(i+j/4)*PI/2;
       ring.push([(i===0||i===3?119:-119)+(7-d)*cos(a),(i<2?156.5:-156.5)+(7-d)*sin(a),z])
     }
     return ring
   };
   const back=borde(1.2,-4),base=borde(0,-2.8),top=borde(0,2.8),front=borde(1.2,4);
   for(let i=0;i<top.length;i++){
     const j=(i+1)%top.length;
     quad([back[j],back[i],[0,0,-4],[0,0,-4]],'#eac083','wood');
     quad([back[i],back[j],base[j],base[i]],'#93542f');
     quad([base[i],base[j],top[j],top[i]],'#ae713c','wood');
     quad([top[i],top[j],front[j],front[i]],'#efc989');
     quad([front[i],front[j],[0,0,4],[0,0,4]],'#dbac67')
   }
   // Sombra del canto y dos hojas con una ligera desviación de registro.
   for(const [x,y,z,a,c] of [[1,-4.1,4.25,.009,'#885b32'],[.7,-3.4,4.6,.009,'#d0bc92'],[-.8,-3,5,-.012,'#e6dec9']]){
     quad([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+115*u-149*v*a,y+149*v+115*u*a,z]),c);
   }
   o.box(0,-.002,.0054,.231,.299,.0008,'#f9f4e7','stock');
   o.sign(textura,0,-.002,.006,.231,0,.299,'label');

   // Placa remachada y eje. La palanca sube hacia el ojal y vuelve
   // a bajar hasta prensar la hoja en el extremo de goma.
   const cromo='#b8c2c1',acero='#657582',azul='#112c44';
   const placa=(w,y,z,W,Y,Z,c,m='alloy')=>quad([[-w,y,z],[w,y,z],[W,Y,Z],[-W,Y,Z]],c,m);
   placa(38,151,7,38,158,7,acero);
   placa(38,158,7,34,162,8,cromo);
   placa(34,162,8,24,164,8,'#e1e0ce');
   o.box(0,.156,.0054,.075,.009,.003,acero,'alloy');
   for(const s of [-1,1]){
     const x=29*s;
     tubo([x,157,-4.4],[x,157,8.6],3.1,cromo,'alloy',10);
     tubo([x,157,8.6],[x,157,9],1.35,'#334552','satin',8);
     o.box(.020*s,.156,.010,.004,.010,.007,acero,'alloy',.001)
   }
   tubo([-23,158,12],[23,158,12],2.4,cromo);
   // El ojal perfora el metal y deja ver el fondo al levantar la tablilla.
   for(let i=0;i<20;i++){
     const p=(j,r,z)=>[r*cos(j*PI/10),173+r*sin(j*PI/10),z];
     const j=i+1;
     const aro=(r,z,R,Z,c,m)=>quad([p(i,r,z),p(j,r,z),p(j,R,Z),p(i,R,Z)],c,m);
     aro(10,16,10,18,acero);
     aro(10,18,9.25,18.65,cromo);
     aro(9.25,18.65,3.8,18.65,azul,'satin');
     aro(3.8,18.65,3.2,18,cromo);
     aro(3.2,18,3.2,16,acero);
     aro(3.2,16,10,16,azul,'satin')
   }
   const secciones=[[49,144,9],[47,148,11],[18,152,13],[16,154,14],[16,162,17],[14,165,18],[9,167,18]];
   for(let i=1;i<secciones.length;i++){
     const [w,y,z]=secciones[i-1],[W,Y,Z]=secciones[i];
     placa(w,y,z,W,Y,Z,azul,'satin');
     placa(W,Y,Z-2,w,y,z-2,'#102130','satin');
     for(const s of [-1,1]){
       const a=[s*w,y,z],b=[s*W,Y,Z];
       const canto=[a,[s*w,y,z-2],[s*W,Y,Z-2],b];quad(s>0?canto:canto.reverse(),acero,'alloy');
       tubo(a,b,.52,cromo,'alloy',6,false)
     }
   }
   o.box(0,.1427,.0089,.099,.0066,.0058,'#152939','satin',.0016);
   o.box(0,.1441,.01184,.096,.0006,.0003,'#637786','stock');
   if(mano)QX.agarreD1(o,mano!=='compañero')
 };

 // La palma abraza el canto izquierdo. Los cuatro dedos quedan bajo la
 // madera y la yema del pulgar, sobre el margen libre del original.
 QX.agarreD1=function(o,manga=true){
   const guante='#254966',puno='#19344d';
   // Secciones elípticas (centro, radios). Las normales se comparten
   // entre secciones para que no se noten las uniones de las falanges.
   function tejido(filas,horizontal=false,n=12){
     const rings=filas.map(([x,y,z,r,h])=>Array.from({length:n},(_,i)=>{
       const t=2*PI*i/n,u=cos(t)*r,v=sin(t)*h;
       return metros(horizontal?[x,y-u,z+v]:[x+u,y,z+v])
     }));
     const normales=rings.map((fila,k)=>fila.map((_,i)=>{
       const a=rings[Math.max(k-1,0)][i],b=rings[Math.min(k+1,rings.length-1)][i];
       const c=fila[(i+n-1)%n],d=fila[(i+1)%n];
       const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=d[0]-c[0],v=d[1]-c[1],w=d[2]-c[2];
       if(k===rings.length-1)return horizontal?[1,0,0]:[0,1,0];
       const V=[y*w-z*v,z*u-x*w,x*v-y*u],len=hypot(...V)||1;
       return V.map(q=>q/len)
     }));
     for(let k=1;k<rings.length;k++)for(let i=0;i<n;i++){
       const j=(i+1)%n;
       const cara=rows=>[rows[k-1][i],rows[k][i],rows[k][j],rows[k-1][j]];
       o.face(cara(rings),guante,'sponge',null,null,cara(normales))
     }
   }
   tejido([[-166,-148,6,12,14],[-165,-130,4,29,23],[-158,-114,0,30,23],
     [-153,-96,-6,27,24],[-152,-72,-10,26,22],[-151,-56,-14,23,17],
     [-150,-47,-15,15,11],[-150,-44,-16,0,0]]);
   for(let i=0;i<4;i++){
     const y=-55-i*19,dy=9-i*4,x=[-66,-60,-65,-80][i],r=i===3?8.3:9.5;
     tejido([[-156,y,-17,r,11],[-131,y+dy*.4,-17,r+.6,11],[-104,y+dy*.75,-14.4,r,10.2],
       [x-12,y+dy,-13,r-.5,9],[x-5,y+dy,-12,r-1.5,7.6],[x-1,y+dy,-12,4,4],[x,y+dy,-12,0,0]],true,8)
   }
   tejido([[-155,-117,10,10,9],[-152,-100,11,19,17],[-151,-86,12,20,19],
     [-142,-75,16,18,16],[-129,-66,18,15.6,13],[-119,-57,18.5,14.2,12.5],
     [-113,-48,18,13,12],[-112,-42,17.4,10,9.3],[-113,-38,17.4,5,4.8],[-113,-37,17.4,0,0]],false,16);
   // La manga de primera persona continúa hacia el codo. Para el compañero
   // se conserva el brazo articulado y solo se añade el guante.
   if(manga){
     const tramo=(t,u,a,b,c,m='sponge',tapas=true)=>{
       const p=v=>metros([-166-104*v,-130-206*v,6+113*v]);
       o.tube(p(t),p(u),a*.001,c,m,16,b*.001,tapas)
     };
     tramo(.08,1,34,54,'#0c4353','satin');
     tramo(-.025,.105,34,38,puno);
     tramo(.062,.082,37.3,38.1,'#f9a927','satin',false);
     tramo(.102,.122,38.6,38.1,'#102c40')
   }
 }
})();
