// Objetos de Q-Express. Frente en +Z, altura en +Y. El arte de las carátulas
// y las pantallas está construido con geometría, sin tipografías ni texturas externas.
import * as T from 'three';
import {PI, TAU, sin, cos, group, mesh, box as b, ball as s, ring, form, cord, lock, v} from './forma.js'

const negro=0x171b2c, goma=0x282e42, gris=0x525f76, metal=0xaab9c8, plata=0xdbe5eb,
  blanco=0xfffaf1, crema=0xffe3af, naranja=0xff752f, rojo=0xee334c, rosa=0xf96f9f,
  vino=0x9e2348, sol=0xffcb32, oro=0xcc792a, menta=0x61edbe, aqua=0x16b9bc,
  cielo=0x5ad7fc, azul=0x3673e7, mar=0x154a88, lila=0xb49cff, morado=0x7451d7,
  bosque=0x157262, madera=0xbd602c, pino=0xf8b552, cafe=0x663227, vidrio=0x132242

function sub(g,x=0,y=0,z=0,a=0){
  const h=group(g,'pieza',x,y,z)
  h.rotation.z=a
  return h
}
function arriba(g,x=0,y=0,z=0){
  const h=sub(g,x,y,z)
  h.rotation.x=-PI/2
  return h
}
// Cilindros por eje y discos frontales.
function cil(g,c,x,y,z,r,h,t=r,n=20){
  return mesh(g,new T.CylinderGeometry(t,r,h,n),c,x,y,z)
}
function disco(g,c,x,y,z,r,h=.028,t=r,n=24){
  const m=cil(g,c,x,y,z,r,h,t,n)
  m.rotation.x=PI/2
  return m
}
function lateral(g,c,x,y,z,r,h=.028,t=r,n=20){
  const m=cil(g,c,x,y,z,r,h,t,n)
  m.rotation.z=-PI/2
  return m
}
function aro(g,c,x,y,z,r,t=.012,n=24,arc=TAU){
  return ring(g,c,x,y,z,r,t,n,arc)
}
function palo(g,c,a,d,r,t=r,n=10){
  const p=v(...a), q=v(...d), mid=p.clone().lerp(q,.5)
  const m=cil(g,c,...mid,r,p.distanceTo(q),t,n)
  m.quaternion.setFromUnitVectors(v(0,1,0),q.sub(p).normalize())
  return m
}
function linea(g,c,pt,r=.02){ return cord(g,c,pt,r,8,3) }
function plano(g,c,x,y,z,w,h,a=0){
  const m=mesh(g,new T.PlaneGeometry(w,h),c,x,y,z)
  m.rotation.z=a
  return m
}
function luna(g,c,x,y,z,r,n=28){ return mesh(g,new T.CircleGeometry(r,n),c,x,y,z) }
function silueta(g,c,xy,z,d=0,bisel=0){
  const path=new T.Shape(xy.map(p=>new T.Vector2(...p)))
  const geo=d?new T.ExtrudeGeometry(path,{depth:d,bevelEnabled:bisel>0,bevelSize:bisel,bevelThickness:bisel,bevelSegments:2}):new T.ShapeGeometry(path)
  return mesh(g,geo,c,0,0,z)
}
function estrella(g,c,x,y,z,r,n=5){
  return silueta(g,c,Array.from({length:2*n},(_,i)=>{
    const a=i*PI/n,f=i%2?r*.43:r
    return [x+f*sin(a),y+f*cos(a)]
  }),z)
}
const letras={
  Ó:'25552',A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',H:'55755',
  I:'72227',J:'11152',K:'55655',L:'44447',M:'57755',N:'67555',O:'25552',P:'65644',
  Q:'25573',R:'65655',S:'34216',T:'72222',U:'55557',V:'55552',W:'55775',X:'55255',
  Y:'55222',Z:'71247',0:'75557',1:'26227',2:'71247',3:'71317',4:'55711',5:'74717',
  6:'64757',7:'71122',8:'75757',9:'75713',':':'02020',' ':'00000'
}
function texto(g,c,m,x,y,z,u){
  // Cada trazo horizontal contiguo ocupa dos triángulos.
  const p=[],i=[]
  for(let k=0;k<m.length;k++){
    const ch=letras[m[k]]
    if(m[k]==='Ó')plano(g,c,x+((k-m.length/2)*4+2.34)*u,y+3.134*u,z,1.374*u,.591*u,.432)
    for(let j=0;j<5;j++)for(let l=0;l<3;l++){
      if(!(ch[j]&(4>>l)))continue
      const x0=x+((k-m.length/2)*4+l+.5)*u, y0=y+(1.5-j)*u
      let w=1
      while(l<2&&(ch[j]&(4>>(l+1)))){l++;w++}
      const a=p.length/3
      p.push(x0,y0,z,x0+u*w,y0,z,x0+u*w,y0+u,z,x0,y0+u,z)
      i.push(a,a+1,a+2,a,a+2,a+3)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setIndex(i)
  return mesh(g,geo,c)
}
function ranuras(g,x,y,z,w,n,p,c=negro){
  for(let i=0;i<n;i++)b(g,c,x,y+(i-(n-1)/2)*p,z,w,p*.42,.019,.004)
}
function mando(g,x,y,z,r,c=goma){
  disco(g,negro,x,y,z,r*1.18,r*.45)
  disco(g,c,x,y,z+r*.39,r,r*.45,r*.9)
  plano(g,blanco,x,y+r*.57,z+r*.629,r*.14,r*.58)
}
function boton(g,c,x,y,z,r){
  disco(g,negro,x,y,z,r*1.16,.028)
  disco(g,c,x,y,z+.027,r,.044,r*.89,16)
}
function cruz(g,x,y,z,r){
  disco(g,gris,x,y,z,r*1.09,.01)
  b(g,negro,x,y,z+.03,2*r,.63*r,.06,.014)
  b(g,negro,x,y,z+.031,.63*r,2*r,.06,.014)
  disco(g,goma,x,y,z+.064,.28*r,.012)
}
function botones(g,x,y,z,r){
  ;[rojo,sol,aqua,azul].forEach((c,i)=>boton(g,c,x+r*cos(i*PI/2),y+r*sin(i*PI/2),z,r*.51))
}
function dorso(g,z,x=0,y=0){
  const h=sub(g,x,y,z)
  h.rotation.y=PI
  return h
}
function etiqueta(g,z,x,y,w){
  const h=dorso(g,z,x,y)
  h.scale.setScalar(w)
  plano(h,plata,0,0,.006,1,.353)
  for(let i=0;i<12;i++)plano(h,goma,-.431+i*.036,0,.013,.011+i%3*.01,.243)
  for(let i=0;i<3;i++)plano(h,gris,.186,.094-i*.094,.013,.439-.042*(i%2),.031)
}
function tornillos(g,z,w,h){
  for(const k of [-1,1])for(const j of [-1,1]){
    const t=dorso(g,z,k*w,j*h)
    disco(t,gris,0,0,0,.034,.018,.03,10)
    plano(t,metal,0,0,.011,.034,.008,.486)
  }
}
function tapa(g,z,y,w,h,c=gris){
  const l=dorso(g,z,0,y)
  b(l,negro,0,0,.003,w,h,.023,.01)
  b(l,c,0,0,.013,w-.031,h-.031,.024,.011)
  ranuras(l,0,h*.199,.028,w*.303,3,.039,goma)
}
function puertos(g,z,x,y,w,vent=false){
  const h=dorso(g,z,x,y)
  h.scale.setScalar(w)
  if(vent)ranuras(h,0,.298,.006,.938,4,.06,negro)
  b(h,gris,0,0,.004,1,.211,.036,.017)
  for(let i=0;i<2;i++){
    b(h,negro,-.334+.29*i,0,.027,.213,.109,.032,.011)
    b(h,metal,-.334+.29*i,.019,.044,.146,.021,.012)
    disco(h,i?rojo:crema,.204+i*.17,0,.037,.069,.057,.065,12)
    luna(h,negro,.204+i*.17,0,.069,.043,10)
  }
}
function ondas(g,x,y,z,r,c1,c2){
  for(let i=0;i<8;i++){
    const h=.22+.73*Math.abs(sin(i*1.8+.4))
    plano(g,i%2?c1:c2,x+(i-3.5)*r*.21,y,z,r*.132,h*r)
  }
}

export const listaA=[]
const modelos=[]
function agregar(categoria,nombre,f1,f2,modelo){
  listaA.push({nombre,categoria,frases:[f1,f2]})
  modelos.push(modelo)
}
export function crearA(index){
  const g=group(null,listaA[index].nombre)
  modelos[index](g)
  return g
}

// Seis videojuegos ficticios, cada cual con arte propio y lomo impreso.
const juego='Videojuegos', consola='Consolas y controles', discos='Música', audio='Audio', inst='Instrumentos', foto='Fotografía y video', tec='Tecnología'
function cajaJuego(g,c,f,titulo,arte,letra=blanco){
  b(g,c,0,0,0,1.42,2,.21,.05)
  b(g,negro,0,0,-.023,1.426,1.93,.023,.009)
  b(g,c,-.696,0,.003,.065,1.95,.22,.03)
  const h=sub(g,0,0,.109)
  plano(h,f,0,-.066,0,1.314,1.756)
  plano(h,negro,0,.848,.002,1.314,.194)
  texto(h,blanco,'JUEGO',-.35,.847,.006,.024)
  for(let i=0;i<3;i++)plano(h,c,.42+i*.07,.85,.007,.044,.11,-.3)
  arte(h)
  texto(h,negro,titulo,.014,.536,.06,1.16/(4*titulo.length))
  texto(h,letra,titulo,0,.555,.065,1.16/(4*titulo.length))
  plano(h,blanco,-.51,-.791,.067,.19,.21)
  texto(h,negro,'7',-.51,-.79,.07,.03)
  const l=sub(g,-.732,0,0,0)
  l.rotation.y=-PI/2
  const band=sub(l,0,0,.001,PI/2)
  texto(band,blanco,titulo,0,0,.003,.027)
  const rev=sub(g,0,0,-.108)
  rev.rotation.y=PI
  plano(rev,f,0,0,0,1.32,1.88)
  texto(rev,letra,titulo,0,.67,.006,.04)
  for(let j=0;j<2;j++){
    plano(rev,c,j*.59-.295,.18,.003,.54,.49)
    estrella(rev,letra,j*.59-.295,.18,.006,.15,4+j)
  }
  for(let i=0;i<5;i++)plano(rev,letra,-.04*(i%2),-.24-.071*i,.006,1.08-.08*(i%2),.025)
  plano(rev,blanco,.29,-.78,.003,.53,.18)
  for(let i=0;i<13;i++)plano(rev,negro,.074+i*.036,-.78,.006,.011+.01*(i%3),.145)
}
agregar(juego,'Videojuego Ruta 7','Vendí este juego de carreras. ¿Me lo mandan con la caja original?','Va el Ruta 7. Adentro dejé el mapa con todos los atajos.',g=>{
  cajaJuego(g,azul,0xe64451,'RUTA 7',h=>{
    luna(h,sol,.08,.044,.006,.303)
    silueta(h,vino,[[-.655,-.37],[-.655,.09],[-.43,.211],[-.12,-.07],[.16,-.167],[.5,.162],[.655,.07],[.655,-.37]],.01)
    plano(h,0x342048,0,-.599,.013,1.31,.687)
    for(const k of [-1,1]){
      silueta(h,crema,[[k*.087,-.256],[k*.64,-.94],[k*.493,-.94]],.017)
      plano(h,rojo,k*.354,-.503,.021,.23,.22)
      plano(h,negro,k*.302,-.652,.027,.171,.247)
    }
    silueta(h,rojo,[[-.433,-.608],[-.434,-.423],[-.233,-.194],[.233,-.194],[.434,-.423],[.433,-.608]],.03)
    silueta(h,vidrio,[[-.316,-.375],[-.192,-.232],[.192,-.232],[.316,-.375]],.035)
    for(const k of [-1,1])plano(h,sol,k*.278,-.476,.04,.191,.069)
    plano(h,negro,0,-.583,.04,.297,.076)
  },sol)
})
agregar(juego,'Videojuego Órbita','¿Cuánto sale despachar este juego del espacio?','Ya pasé todos los planetas de Órbita. Ahora le toca viajar al juego.',g=>{
  g.scale.set(1,.894,1.14)
  cajaJuego(g,morado,0x1d1650,'ÓRBITA',h=>{
    for(let i=0;i<14;i++)estrella(h,blanco,.57*sin(2.1*i),.29-1.15*(i%9)/9,.004,.022+.008*(i%3),4)
    luna(h,lila,-.049,-.209,.01,.383)
    luna(h,morado,.024,-.261,.014,.326)
    const a=sub(h,-.03,-.187,.024,.42)
    s(a,rosa,0,0,0,.63,.061,.006,20)
    s(a,sol,-.412,-.048,.01,.093,.039,.005)
    const p=sub(h,.282,.026,.037,-.69)
    silueta(p,naranja,[[-.08,-.1],[0,-.36],[.08,-.1]],.002)
    silueta(p,blanco,[[-.116,-.126],[-.093,.056],[0,.24],[.093,.056],[.116,-.126]],.006)
    luna(p,aqua,0,.016,.01,.06)
  },menta)
})
agregar(juego,'Videojuego Cosecha','Envío el juego de la granja. Le puse un cartoncito para que no se abra.','Mando una copia de Cosecha. Adentro va el código de la huerta extra.',g=>{
  g.scale.set(.891,1,.782)
  cajaJuego(g,bosque,0x6cdeec,'COSECHA',h=>{
    luna(h,sol,.391,.141,.007,.162)
    for(const x of [-.34,-.14])s(h,blanco,x,.148,.01,.173,.077,.004)
    plano(h,0x81bb37,0,-.516,.02,1.31,.846)
    silueta(h,0x459350,[[-.65,-.94],[-.65,-.57],[.36,-.093],[.65,-.093],[.65,-.94]],.023)
    plano(h,rojo,-.11,-.231,.027,.62,.45)
    silueta(h,cafe,[[-.52,-.054],[-.11,.276],[.3,-.054]],.03)
    plano(h,crema,-.11,-.286,.032,.27,.338)
    plano(h,cafe,-.11,-.29,.035,.218,.304)
    for(const a of [-.62,.62])plano(h,crema,-.11,-.29,.039,.03,.34,a)
    for(let i=0;i<4;i++){
      const x=.36+.078*(i%2),y=-.31-.142*i
      luna(h,sol,x,y,.042,.075)
      plano(h,bosque,x+.036,y+.076,.045,.05,.115,-.55)
    }
  },crema)
})
agregar(juego,'Videojuego Cumbre','Vengo a mandar este juego de nieve. Me quedó repetido.','Cumbre va cerrado de fábrica. ¿Lo podemos envolver en papel burbuja?',g=>{
  g.scale.set(1,.923,1.461)
  cajaJuego(g,0x1879a9,0x2d6cc0,'CUMBRE',h=>{
    luna(h,rosa,-.23,.023,.007,.265)
    for(let i=0;i<3;i++){
      const x=[-.36,.338,.034][i], y=[.086,.135,.34][i], w=[.29,.312,.51][i]
      const z=.009+i*.009
      silueta(h,[0x94c9ff,0x5b9bdf,0xc4ebff][i],[[x-w,-.941],[x,y],[x+w,-.941]],z)
      silueta(h,[azul,mar,0x337baf][i],[[x,y],[x-.111,-.941],[x+w,-.941]],z+.003)
      silueta(h,blanco,[[x,y],[x-w*.33,y-(y+.941)*.33],[x-.04,y-.231],[x+.045,y-.314],[x+.111,y-.225]],z+.006)
    }
    plano(h,negro,.013,.334,.05,.013,.154)
    silueta(h,rojo,[[.02,.408],[.185,.364],[.02,.323]],.052)
    for(let i=0;i<5;i++)estrella(h,blanco,.54*cos(i*2),.28-.184*i,.041,.031,4)
  })
})
agregar(juego,'Videojuego Buceo','Mando el Buceo con su manual. Ojo que la caja tiene una patita suelta.','Traje un juego de aventuras submarinas para enviarlo por encomienda.',g=>{
  g.scale.set(.921,1,.92)
  cajaJuego(g,aqua,0x034f83,'BUCEO',h=>{
    for(let i=0;i<8;i++)luna(h,cielo,.528*cos(i*1.45),.322-i*.14,.003,.023+.009*(i%3))
    for(let i=0;i<6;i++){
      const x=-.51+i*.207
      silueta(h,0x118681,[[x-.11,-.94],[x-.059,-.54+.141*sin(i*7)],[x+.035,-.718],[x+.097,-.94]],.007)
    }
    const p=sub(h,.025,-.155,.012,.132)
    plano(p,naranja,-.34,0,.002,.287,.157)
    plano(p,sol,-.48,0,.004,.073,.32)
    plano(p,sol,.127,.26,.005,.064,.237)
    plano(p,sol,.182,.376,.008,.172,.06)
    s(p,sol,.019,0,.01,.429,.232,.006,22)
    for(let i=0;i<3;i++){
      luna(p,naranja,i*.207-.169,0,.02,.094)
      luna(p,vidrio,i*.207-.169,0,.024,.071)
      luna(p,cielo,i*.207-.184,.017,.028,.032)
    }
  },sol)
})
agregar(juego,'Videojuego Ritmo','Es el juego de baile. ¿Puedo enviarlo así, con la funda?','Me pidieron el Ritmo para un carrete. Lo quiero mandar hoy.',g=>{
  g.scale.set(1,.759,.842)
  cajaJuego(g,rosa,0x551560,'RITMO',h=>{
    for(let i=0;i<7;i++)plano(h,i%2?rojo:morado,(i-3)*.167,-.292,.003,.118,.78+.347*sin(4*i))
    luna(h,negro,0,-.163,.01,.486)
    luna(h,0x302545,0,-.163,.014,.39)
    luna(h,rosa,0,-.163,.019,.32)
    const p=sub(h,0,-.172,.025,.154)
    for(const x of [-.116,.146]){
      luna(p,blanco,x-.052,-.106,.01,.083)
      plano(p,blanco,x,-.006,.012,.056,.311)
    }
    plano(p,blanco,.015,.14,.015,.318,.072)
    for(const k of [-1,1])estrella(h,sol,.464*k,.21*k-.2,.032,.117,4)
  },blanco)
})

agregar(juego,'Cartucho de Lluvia','Encontré este cartucho en una feria. ¿Me lo pueden despachar?','Va un juego antiguo de puzles. Le limpié los contactos antes de traerlo.',g=>{
  b(g,metal,0,0,0,1.63,1.94,.34,.094)
  b(g,gris,0,-.778,.017,1.56,.404,.336,.043)
  b(g,negro,0,-.875,.196,1.156,.201,.036,.014)
  for(let i=0;i<14;i++)b(g,sol,i*.077-.501,-.887,.219,.048,.13,.012)
  b(g,gris,0,.001,.169,1.203,1.174,.08,.049)
  plano(g,0x34429e,0,0,.213,1.128,1.101)
  texto(g,blanco,'LLUVIA',0,.355,.22,.041)
  for(let i=0;i<5;i++)plano(g,cielo,i*.186-.389,.133+(i%2)*.035,.23,.031,.112,-.32)
  s(g,rojo,0,-.126,.214,.386,.203,.019,18)
  plano(g,0x34429e,0,-.334,.236,.93,.393)
  linea(g,sol,[[0,-.124,.244],[0,-.4,.244],[-.098,-.419,.244],[-.125,-.36,.244]],.023)
  ranuras(g,0,.759,.179,1.32,3,.087,gris)
  etiqueta(g,-.17,0,.313,1.007)
  tornillos(g,-.17,.654,.631)
})
agregar(juego,'Cartucho de Goleada','Conseguí el Goleada con los equipos de antes. Va bien envuelto.','Este cartucho es de colección. ¿Le ponen algo para que no se raye?',g=>{
  b(g,goma,0,0,0,2,.92,.41,.065)
  b(g,negro,0,.29,0,2.211,.579,.463,.086)
  b(g,gris,0,-.502,0,1.677,.129,.305,.03)
  for(const k of [-1,1]){
    for(let i=0;i<4;i++)b(g,gris,k*.921,.154+i*.097,.229,.228,.036,.027,.011)
    disco(g,metal,k*.835,-.27,.209,.051)
  }
  etiqueta(g,-.232,0,.256,1.367)
  b(g,bosque,0,.107,.228,1.456,.824,.062,.027)
  plano(g,menta,0,.258,.265,1.413,.223)
  texto(g,bosque,'GOLEADA',0,.26,.27,.034)
  for(let i=0;i<6;i++)plano(g,sol,-.411,i*.047-.214,.27,.45,.021)
  luna(g,blanco,.185,-.064,.269,.188)
  luna(g,negro,.185,-.064,.272,.084,5)
  for(let i=0;i<5;i++)luna(g,negro,.185+.157*sin(i*TAU/5),-.064+.157*cos(i*TAU/5),.275,.032,5)
})
function pantalla(g,x,y,z,w,h,c=negro,cam=false){
  b(g,c,x,y,z,w,h,.074,.035)
  const u=sub(g,x,y,z+.04)
  u.scale.set(w*.86,h*.79,1)
  plano(u,0x55b8f0,0,0,0,1,1)
  luna(u,sol,.238,.218,.003,.105)
  silueta(u,mar,[[-.5,-.445],[-.5,-.091],[-.266,.215],[.046,-.036],[.258,.128],[.5,-.144],[.5,-.45]],.006)
  if(cam){
    plano(u,0x148487,0,-.364,.01,1,.272)
    for(let i=0;i<3;i++)plano(u,menta,.135-i*.142,-.307-.071*i,.015,.171,.026)
    luna(u,rojo,.398,.378,.019,.054)
    for(const k of [-1,1])for(const j of [-1,1]){
      plano(u,blanco,.156*k,.169*j,.022,.098,.029)
      plano(u,blanco,.194*k,.112*j,.023,.022,.141)
    }
    return
  }
  plano(u,bosque,0,-.4,.009,1,.201)
  plano(u,menta,0,-.328,.012,1,.065)
  plano(u,crema,-.153,-.193,.015,.091,.177)
  plano(u,rojo,-.158,-.089,.018,.128,.06)
  for(let i=0;i<3;i++)luna(u,sol,.059+i*.12,-.106+.075*(i%2),.022,.036,8)
}
agregar(consola,'Consola portátil retro','Esta maquinita todavía funciona. La mando sin las pilas.','Quiero enviar mi primera consola. Aún tiene el juego que más me gustaba.',g=>{
  b(g,0xf2e5be,0,0,0,1.28,2,.397,.132)
  b(g,gris,0,.397,.193,1.081,.934,.127,.057)
  pantalla(g,0,.4,.258,.841,.688,0x37484a)
  cruz(g,-.318,-.425,.2,.187)
  for(const k of [-1,1])boton(g,vino,.325+.102*k,-.406+.062*k,.201,.099)
  for(const k of [-1,1])b(g,gris,.096*k,-.746,.205,.139,.05,.041,.018).rotation.z=.33
  for(let i=0;i<5;i++)b(g,goma,.225+.057*i,-.828,.201,.021,.138,.021).rotation.z=-.298
  luna(g,rojo,-.486,.523,.261,.023)
  tapa(g,-.199,-.456,.912,.644,0xe5cb9a)
  etiqueta(g,-.199,0,.184,.728)
  tornillos(g,-.199,.469,.809)
  b(g,gris,0,.727,-.191,.878,.379,.084,.033)
  b(g,goma,0,.727,-.235,.754,.244,.027,.013)
})
agregar(consola,'Consola de bolsillo','Vendí la consola chica por internet y quedé de mandarla hoy.','¿Puedo mandar esta consola con la mica puesta? Recién se la cambié.',g=>{
  b(g,negro,0,0,0,2.353,1.036,.264,.116)
  pantalla(g,0,0,.113,1.561,1.013)
  for(const k of [-1,1]){
    b(g,k<0?aqua:naranja,k*1.017,0,.008,.467,1.079,.317,.138)
    const y=.225*k
    disco(g,negro,k*1.027,-y,.156,.135,.087)
    disco(g,gris,k*1.027,-y,.216,.107,.047)
    b(g,gris,k*.982,.536,-.043,.311,.066,.176,.029)
  }
  cruz(g,-1.008,-.215,.163,.134)
  botones(g,1.012,.227,.169,.118)
  tornillos(g,-.132,.659,.394)
  etiqueta(g,-.132,0,-.219,.864)
  for(const k of [-1,1])ranuras(dorso(g,-.132),k*.414,.153,.003,.422,4,.079,gris)
})
agregar(consola,'Consola plegable','Les traigo esta consola de dos pantallas. Guardé el lápiz en su ranura.','Es una consola que se dobla. Porfa, cuiden la bisagra al embalarla.',g=>{
  b(g,morado,0,-.42,.3,1.842,.189,1.004,.074)
  const base=arriba(g,0,-.326,.308)
  b(base,lila,0,0,.016,1.735,.915,.057,.028)
  pantalla(base,0,0,.042,.945,.751)
  cruz(base,-.676,.068,.058,.136)
  botones(base,.673,.066,.055,.116)
  lateral(g,goma,0,-.31,-.176,.093,1.623)
  const tapa=sub(g,0,-.297,-.177)
  tapa.rotation.x=-.26
  b(tapa,morado,0,.513,0,1.834,1.018,.169,.082)
  b(tapa,lila,0,.508,.073,1.752,.955,.069,.034)
  pantalla(tapa,0,.53,.102,1.258,.802)
  const reverso=dorso(tapa,-.085)
  estrella(reverso,lila,0,.535,.004,.292,4)
  luna(reverso,crema,0,.534,.006,.099)
  for(const k of [-1,1]){
    ranuras(tapa,k*.737,.537,.108,.125,5,.054)
    lateral(g,lila,k*.623,-.293,-.176,.111,.36)
  }
  g.rotation.x=.24
})
agregar(consola,'Máquina de arcade mini','Esta máquina de arcade cabe en el escritorio. ¿Se va en una caja alta?','Mando la maquinita con la palanca. Dejé unas fichas en la base.',g=>{
  const borde=[[-.541,-1.012],[.414,-1.012],[.499,-.145],[.499,-.026],[.199,.054],[.089,.713],[.423,.741],[.423,.943],[-.541,.943]]
  const cuerpo=sub(g)
  cuerpo.rotation.y=-PI/2
  silueta(cuerpo,negro,borde,-.503,1.006,.016)
  for(const k of [-1,1]){
    const lado=sub(g,k*.574,0,0)
    lado.rotation.y=-PI/2
    silueta(lado,rojo,borde,-.048,.096,.017)
    const dec=sub(lado,.028,-.472,-k*.072)
    if(k===1)dec.rotation.y=PI
    estrella(dec,sol,0,0,.006,.326)
  }
  b(g,goma,0,-.557,.385,1.007,.884,.112,.04)
  b(g,negro,0,-.342,.452,.422,.311,.076,.035)
  for(const k of [-1,1])b(g,rojo,.103*k,-.301,.496,.069,.116,.041,.016)
  b(g,sol,0,.844,.432,1.016,.199,.042,.019)
  puertos(g,-.558,0,-.663,.773)
  ranuras(dorso(g,-.558),0,.231,0,.767,6,.115,gris)
  tornillos(g,-.556,.384,.805)
  texto(g,negro,'ARCADE',0,.845,.457,.031)
  const tv=sub(g,0,.375,.164)
  tv.rotation.x=-.176
  pantalla(tv,0,0,.017,.97,.693)
  const mesa=arriba(g,0,.005,.37)
  b(mesa,azul,0,0,0,.989,.339,.1,.023)
  disco(mesa,negro,-.258,0,.055,.092,.026)
  disco(mesa,metal,-.258,0,.142,.029,.187)
  s(mesa,rojo,-.258,0,.234,.072)
  for(let i=0;i<3;i++)boton(mesa,i===1?rojo:sol,.086+i*.129,.006,.058,.051)
})
agregar(consola,'Consola de cartuchos','Estoy mandando la consola antigua. Hay que ponerle el cartucho por arriba.','¿Me embalan esta consola? Me la compraron para una colección retro.',g=>{
  b(g,goma,0,-.119,0,2,.432,1.358,.097)
  b(g,crema,0,.095,0,2.091,.32,1.434,.078)
  b(g,goma,0,.114,.716,1.742,.22,.041,.018)
  for(const k of [-1,1]){
    b(g,gris,k*.434,.113,.732,.498,.164,.05,.023)
    b(g,negro,k*.434,.113,.762,.363,.077,.034,.016)
  }
  const h=arriba(g,0,.259,0)
  b(h,metal,0,.087,0,1.43,.559,.093,.042)
  b(h,negro,0,.094,.052,1.268,.208,.046,.018)
  for(let i=0;i<17;i++)b(h,gris,-.688+i*.086,.478,.002,.032,.177,.017)
  b(h,vino,-.568,-.41,.018,.361,.162,.063,.03)
  b(h,morado,.578,-.41,.018,.361,.162,.063,.03)
  texto(h,gris,'8 BIT',0,-.4,.012,.022)
  puertos(g,-.717,0,.087,1.117)
  g.rotation.x=.407
})
agregar(consola,'Consola cúbica','Vengo a enviar este cubito morado. Tiene el lector de discos recién cambiado.','La consola va con la tarjeta de memoria puesta al frente.',g=>{
  b(g,0x6552ae,0,0,0,1.72,1.215,1.612,.133)
  b(g,lila,0,.124,.802,1.576,.695,.111,.055)
  for(let i=0;i<4;i++){
    const x=-.574+i*.379
    disco(g,gris,x,.201,.867,.158,.059)
    disco(g,negro,x,.201,.902,.123,.022)
    for(const k of [-1,1])luna(g,metal,x+k*.046,.205,.917,.019)
  }
  for(const k of [-1,1])b(g,goma,k*.397,-.102,.868,.58,.082,.034,.017)
  for(let i=0;i<11;i++)b(g,negro,-.86,.056,-.447+i*.09,.019,.694,.046)
  cil(g,goma,0,.618,0,.659,.072)
  cil(g,negro,0,.668,0,.411,.042)
  texto(arriba(g,0,.692,0),blanco,'CUBO',0,0,0,.037)
  for(const k of [-1,1])cil(g,metal,k*.632,.623,.569,.107,.081)
  linea(g,lila,[[-.52,.187,-.744],[-.58,.235,-1.07],[0,.235,-1.137],[.58,.235,-1.07],[.52,.187,-.744]],.074)
  puertos(g,-.806,0,-.276,1.216)
  g.rotation.x=.223
})
agregar(consola,'Consola vertical','Esta consola se para sobre la base redonda. Me gustaría mandarlas juntas.','¿Tienen una caja firme para la consola? El frente es bien delicado.',g=>{
  cil(g,negro,0,-.971,0,.69,.139,.637,36)
  b(g,goma,0,.015,0,.516,1.889,1.221,.122)
  for(const k of [-1,1]){
    const h=sub(g,k*.266,.034,0)
    h.rotation.z=-k*.041
    b(h,plata,0,0,0,.132,1.978,1.344,.063)
    b(h,cielo,-k*.073,.174,.592,.029,1.414,.039,.014)
  }
  b(g,negro,.075,-.339,.614,.067,.816,.051,.021)
  b(g,gris,-.095,-.546,.609,.063,.169,.018,.009)
  disco(g,aqua,-.088,.669,.611,.041,.018)
  const panel=dorso(g,-.614)
  ranuras(panel,0,.324,0,.356,8,.074,negro)
  for(let i=0;i<4;i++)b(panel,negro,0,-.725+i*.177,0,.237,.106,.028,.011)
  for(let i=0;i<11;i++)b(g,negro,0,.958,i*.076-.38,.342,.017,.034)
})
agregar(consola,'Control de ocho bits','Va el control de dos botones. Le enrollé el cable para el viaje.','Acabo de probar este control antiguo. ¿Me lo despachan?',g=>{
  b(g,plata,0,0,0,2.104,.881,.336,.073)
  b(g,goma,0,0,.163,1.946,.719,.051,.025)
  tornillos(g,-.169,.903,.316)
  etiqueta(g,-.169,-.254,-.127,.699)
  cruz(g,-.627,0,.189,.235)
  ranuras(g,-.028,.181,.191,.533,3,.109,gris)
  b(g,metal,-.029,-.112,.187,.539,.173,.038,.014)
  for(const k of [-1,1]){
    b(g,negro,-.03+k*.116,-.11,.212,.146,.056,.043,.02)
    boton(g,rojo,.611+k*.162,-.07,.205,.132)
  }
  linea(g,negro,[[-.139,.392,0],[-.143,.633,0],[.367,.686,-.034],[.74,.524,-.197],[.44,.277,-.26],[.264,.051,-.191],[.193,.026,-.138]],.029)
})
function palanca(g,x,y,z,r){
  disco(g,negro,x,y,z,r,.076)
  disco(g,gris,x,y,z+.078,r*.53,.115)
  disco(g,goma,x,y,z+.138,r*.83,.068,r*.804)
  aro(g,gris,x,y,z+.172,r*.641,.009,16)
}
agregar(consola,'Control inalámbrico','Este control tiene las palanquitas nuevas. ¿Lo mandamos en caja?','Solo va el mando inalámbrico. La consola ya la envié la semana pasada.',g=>{
  b(g,0x2960cf,0,.138,0,1.892,.747,.478,.211)
  for(const k of [-1,1]){
    lock(g,azul,[[.566*k,.488,0,.04],[.592*k,.385,0,.309,.231],[.677*k,-.056,-.02,.32,.247],[.862*k,-.552,-.11,.157,.168],[.876*k,-.605,-.133,.008]],[0,0,1],18,4)
    b(g,negro,k*.657,.468,-.078,.42,.151,.287,.071)
    palanca(g,k*.319,-.148,.205,.158)
    b(g,metal,k*.233,.249,.244,.104,.042,.031,.013)
  }
  disco(g,blanco,0,.234,.236,.103,.056)
  estrella(g,azul,0,.234,.266,.079,4)
  tapa(g,-.238,.131,.713,.473,mar)
  cruz(g,-.642,.16,.244,.188)
  botones(g,.637,.141,.244,.158)
})
agregar(consola,'Palanca de arcade','Armé esta palanca para jugar en el computador. ¿Me la reciben?','Mando una palanca de juego. Los botones hacen harto ruido, por si acaso.',g=>{
  b(g,negro,0,-.16,0,2.084,.419,1.322,.095)
  b(g,rojo,0,.04,0,2.104,.107,1.356,.041)
  const h=arriba(g,0,.095,0)
  plano(h,vino,0,0,0,1.983,1.214)
  estrella(h,naranja,-.51,-.024,.007,.513)
  disco(h,negro,-.51,0,.042,.269,.066)
  disco(h,metal,-.51,0,.322,.054,.551)
  s(h,rojo,-.51,0,.598,.189)
  for(let i=0;i<6;i++)boton(h,[sol,sol,menta,rosa,rosa,cielo][i],.084+(i%3)*.315,.327*Math.floor(i/3)-.199+.083*(i%3),.042,.127)
  puertos(g,-.662,0,-.171,.845)
  g.rotation.x=.464
})
agregar(consola,'Volante para carreras','Estoy enviando un volante de simulador. La abrazadera va abajo.','¿Me ayudan a embalar el volante? Va sin los pedales esta vez.',g=>{
  b(g,goma,0,-.257,-.5,1.227,.866,.699,.165)
  b(g,negro,0,-.722,-.399,1.417,.157,.97,.047)
  disco(g,gris,0,0,-.147,.309,.396)
  aro(g,negro,0,0,.144,.895,.122,48)
  for(const a of [-PI/2,.13,PI-.13]){
    const h=sub(g,0,0,.138,a)
    b(h,metal,.564,0,0,.665,.218,.123,.046)
    b(h,goma,.643,0,.058,.203,.133,.035,.016)
  }
  disco(g,goma,0,0,.149,.358,.225)
  disco(g,rojo,0,0,.267,.176,.061)
  estrella(g,blanco,0,0,.302,.137)
  for(const k of [-1,1]){
    boton(g,sol,k*.44,.085,.224,.056)
    b(g,gris,k*.566,.13,-.048,.146,.544,.082,.04)
  }
  b(g,sol,0,.894,.144,.113,.251,.25,.035)
  puertos(g,-.852,0,-.364,.872)
  g.rotation.x=-.103
})
agregar(consola,'Alfombra de baile','Quiero mandar esta alfombra de baile. ¿La podemos enrollar con cuidado?','La alfombra de las flechas va con su conector. Es para jugar en la tele.',g=>{
  b(g,negro,0,0,0,2,2,.072,.03)
  for(let i=0;i<9;i++){
    const x=(i%3-1)*.638, y=(Math.floor(i/3)-1)*.638
    const h=sub(g,x,y,.039,i%2?Math.atan2(-x,y):0)
    b(h,i===4?sol:i%2?(x?rosa:aqua):morado,0,0,.024,.605,.605,.058,.028)
    if(i%2)silueta(h,blanco,[[-.23,0],[0,.237],[.23,0],[.11,0],[.11,-.22],[-.11,-.22],[-.11,0]],.058)
    else estrella(h,i===4?vino:lila,0,0,.059,i===4?.247:.133,i===4?5:4)
  }
  b(g,gris,0,1.013,0,.711,.168,.14,.056)
  g.rotation.x=-.384
})

// Grabaciones y equipos de reproducción.
function vinilo(g,x,y,z,r,c){
  const h=sub(g,x,y,z)
  h.scale.setScalar(r)
  disco(h,0x111424,0,0,0,1,.044,1,52)
  for(let i=0;i<5;i++)mesh(h,new T.RingGeometry(.434+i*.117,.45+i*.117,40),0x31344b,0,0,.023)
  luna(h,c,0,0,.025,.354)
  luna(h,crema,0,0,.027,.127)
  luna(h,negro,0,0,.03,.041)
  for(const k of [-1,1])plano(h,negro,0,.214*k,.027,.235,.038)
  return h
}
agregar(discos,'Vinilo Puesta de Sol','Este vinilo va en su funda. ¿Le ponen cartón por ambos lados?','Quiero enviar el Puesta de Sol. Me costó harto conseguirlo en vinilo.',g=>{
  vinilo(g,.424,.03,0,.85,sol)
  const h=sub(g,-.44,0,0,-.046)
  for(const k of [-1,1])b(h,0x183353,0,0,k*.056,1.793,1.793,.04,.019)
  b(h,0x183353,-.88,0,0,.044,1.78,.146,.01)
  luna(h,0xf44748,0,.05,.081,.693,48)
  luna(h,naranja,0,.05,.084,.527,40)
  luna(h,sol,0,.05,.087,.358)
  plano(h,0x183353,0,-.436,.091,1.673,.812)
  for(let i=0;i<5;i++)plano(h,[0xf44748,naranja,sol,crema,aqua][i],0,-.07-i*.105,.094,1.348-.144*i,.057)
  texto(h,crema,'PUESTA DE SOL',0,-.699,.095,.027)
  const f=dorso(h,-.076)
  luna(f,rojo,-.344,.064,.005,.398)
  luna(f,sol,-.344,.064,.008,.223)
  for(let i=0;i<10;i++)plano(f,crema,.431,.571-.103*i,.012,.631-.107*(i%3),.034)
  etiqueta(h,-.076,.483,-.639,.597)
})
agregar(discos,'Casete de cuecas','Va una cinta de cuecas. En el lado B están las más antiguas.','¿Me pueden despachar este casete? Es una grabación de la familia.',g=>{
  b(g,goma,0,0,0,2,1.253,.223,.071)
  b(g,crema,0,.112,.112,1.847,.842,.023,.011)
  for(let i=0;i<3;i++)plano(g,[rojo,naranja,sol][i],0,.132-i*.098,.128,1.844,.101)
  texto(g,vino,'CUECAS',0,.388,.129,.037)
  const f=dorso(g,-.112)
  plano(f,crema,0,.08,.008,1.794,.875)
  texto(f,vino,'LADO B',0,.329,.012,.039)
  for(const k of [-1,1]){
    luna(f,gris,k*.451,-.079,.012,.168)
    luna(f,goma,k*.451,-.079,.016,.087,8)
  }
  tornillos(g,-.112,.903,.539)
  b(g,negro,0,.02,.136,1.38,.391,.038,.019)
  plano(g,gris,0,.02,.158,.411,.23)
  for(const k of [-1,1]){
    disco(g,blanco,k*.451,.023,.163,.139,.025)
    luna(g,goma,k*.451,.023,.18,.086,8)
    for(const a of [-1,1])disco(g,metal,k*.924,a*.546,.11,.037,.021)
  }
  silueta(g,gris,[[-.72,-.622],[-.619,-.336],[.619,-.336],[.72,-.622]],.105,.077,.008)
  for(let i=0;i<4;i++)disco(g,negro,(i-1.5)*.344,-.503,.186,.063,.018)
})
agregar(discos,'CD Brisa del Mar','Envío el CD con las letras de las canciones. Están en el librito.','Es un disco de mi banda. ¿Pueden cuidar que no se quiebre el estuche?',g=>{
  disco(g,plata,.421,.081,-.061,.793,.047,.793,48)
  const adorno=sub(g,.421,.081,-.033)
  for(let i=0;i<8;i++){
    mesh(adorno,new T.RingGeometry(.188,.741,5,1,i*PI/4,.31),[cielo,lila,menta,crema][i%4])
  }
  aro(adorno,metal,0,0,.004,.145,.017)
  luna(adorno,negro,0,0,.005,.1)
  const h=sub(g,-.43,0,.058)
  b(h,metal,0,0,0,1.736,1.565,.113,.037)
  plano(h,0x9ce9e3,0,0,.059,1.608,1.465)
  b(h,negro,-.733,0,.062,.179,1.502,.025,.012)
  luna(h,crema,.154,.156,.062,.408)
  for(let i=0;i<4;i++){
    const y=.044-.144*i
    silueta(h,[aqua,azul,mar,vidrio][i],[[-.637,-.728],[-.637,y],[-.248,y-.163],[.345,y+.082],[.795,y],[.795,-.728]],.065+i*.004)
  }
  texto(h,mar,'BRISA',.061,.457,.084,.059)
  texto(h,blanco,'DEL MAR',.074,-.564,.084,.037)
  const f=dorso(h,-.057)
  plano(f,mar,0,0,.004,1.673,1.47)
  for(let i=0;i<8;i++)plano(f,crema,-.172,.56-.119*i,.008,1.018-.13*(i%4),.039)
  etiqueta(h,-.067,-.372,-.534,.693)
})
agregar(discos,'Colección de vinilos','Me compraron los tres vinilos juntos. ¿Se van en un solo paquete?','Van los discos de jazz con la caja de la edición especial.',g=>{
  const cs=[rosa,sol,menta]
  for(let i=0;i<3;i++){
    const h=sub(g,.21*i-.229,.28-i*.13,-.221+i*.202,.089-i*.193)
    vinilo(h,0,.161,0,.808,cs[i])
    b(h,cs[i],0,-.142,.07,1.716,1.67,.069,.018)
    b(h,cs[i],0,-.142,-.05,1.716,1.67,.042,.016)
    luna(h,negro,0,-.097,.11,.598)
    ondas(h,0,-.033,.116,.597,cs[i],blanco)
    texto(h,vidrio,'JAZZ 0'+(i+1),0,-.811,.116,.037)
    const f=dorso(h,-.071)
    ondas(f,0,.014,.005,.779,vidrio,blanco)
    etiqueta(h,-.071,-.477,-.689,.593)
  }
})
agregar(audio,'Tocadiscos','Al tocadiscos le dejé el brazo amarrado para el viaje. ¿Lo reciben así?','Vengo a despachar esta tornamesa. Tiene una aguja bien delicada.',g=>{
  b(g,cafe,0,0,0,2.08,.45,1.682,.097)
  b(g,madera,0,.14,0,2.106,.193,1.708,.068)
  const h=arriba(g,0,.246,0)
  disco(h,metal,-.165,0,0,.77,.096,.753,44)
  vinilo(h,-.165,0,.073,.716,rojo)
  disco(h,plata,-.165,0,.133,.037,.086)
  disco(h,goma,.688,.502,.056,.166,.125)
  linea(h,plata,[[.695,.502,.088],[.681,.502,.199],[.638,-.128,.206],[.417,-.342,.171]],.031)
  b(h,negro,.397,-.354,.158,.124,.185,.115,.028).rotation.z=-.844
  mando(h,.758,-.59,.045,.119,metal)
  boton(h,rojo,-.876,-.649,.017,.074)
  for(const k of [-1,1])for(const j of [-1,1])cil(g,negro,k*.824,-.249,.629*j,.092,.113)
  puertos(g,-.844,.231,-.024,.741)
  g.rotation.x=.51
})
agregar(audio,'Reproductor de casetes','Este personal estéreo es de los noventa. Lo envío con la cinta adentro.','¿Me pueden mandar este reproductor? Ya le saqué las pilas.',g=>{
  b(g,goma,0,0,0,1.567,1.964,.587,.139)
  b(g,sol,0,.087,.294,1.55,1.733,.138,.067)
  b(g,goma,0,.214,.368,1.113,.973,.067,.032)
  b(g,vidrio,0,.214,.397,1.021,.884,.037,.017)
  for(const k of [-1,1]){
    disco(g,gris,k*.271,.192,.421,.184,.026)
    disco(g,negro,k*.271,.192,.437,.122,.017)
    luna(g,plata,k*.271,.192,.449,.071,6)
  }
  plano(g,cielo,0,.495,.42,.829,.043)
  texto(g,negro,'STEREO',-.18,-.538,.368,.036)
  ranuras(g,.476,-.58,.366,.295,4,.071)
  for(let i=0;i<4;i++)b(g,i===0?rojo:metal,-.497+i*.253,1.003,.029,.19,.127,.282,.029)
  lateral(g,metal,.767,.714,0,.172,.146)
  disco(g,rojo,-.568,-.875,.291,.039,.024)
  tapa(g,-.294,-.543,1.188,.469,goma)
  etiqueta(g,-.294,0,.469,.779)
  tornillos(g,-.294,.601,.798)
})
function parlante(g,x,y,z,r,centro=gris){
  disco(g,negro,x,y,z,r,.083,r*.946,32)
  aro(g,gris,x,y,z+.041,r*.784,r*.068)
  disco(g,goma,x,y,z+.047,r*.729,.052,r*.514)
  s(g,centro,x,y,z+.073,r*.351,r*.351,r*.149)
}
agregar(audio,'Radio de sobremesa','¿Me envían esta radio color menta? Todavía capta los partidos en AM.','Le arreglé la perilla a la radio. Ahora la tengo que mandar de vuelta.',g=>{
  b(g,bosque,0,0,0,2.046,1.187,.687,.188)
  b(g,menta,0,0,.106,2.033,1.171,.63,.163)
  b(g,crema,-.33,0,.406,1.147,.912,.105,.051)
  for(let i=0;i<11;i++){
    const y=(i-5)*.074
    b(g,cafe,-.33,y,.461,.989-.009*(i-5)**2,.035,.018,.008)
  }
  b(g,bosque,.58,.243,.427,.523,.269,.035,.017)
  for(let i=0;i<8;i++)plano(g,crema,.384+i*.056,.272,.449,.017,i%2?.082:.136)
  plano(g,rojo,.546,.24,.452,.021,.229)
  for(const k of [-1,1])mando(g,.58+.146*k,-.199,.466,.118,crema)
  linea(g,cafe,[[-.689,.516,0],[-.69,.821,0],[-.441,.936,0],[.45,.936,0],[.66,.811,0],[.672,.529,0]],.055)
  palo(g,metal,[.854,.46,-.115],[.598,1.369,-.115],.027,.019)
  s(g,cafe,.598,1.369,-.115,.042)
  tapa(g,-.344,-.219,1.166,.361,bosque)
  ranuras(dorso(g,-.344),0,.191,.001,1.21,4,.061,negro)
  tornillos(g,-.344,.82,.407)
})
agregar(audio,'Radiocasete estéreo','Vengo a despachar el equipo de dos parlantes. Se toma por el asa de arriba.','Este radiocasete lo usábamos para los asados. Va para una junta familiar.',g=>{
  b(g,goma,0,0,0,2.376,1.216,.692,.112)
  b(g,gris,0,-.044,.331,2.277,1.021,.092,.043)
  for(const k of [-1,1]){
    parlante(g,k*.714,-.093,.373,.403,metal)
    b(g,negro,k*.742,.373,.377,.686,.114,.051,.018)
    for(let i=0;i<8;i++)plano(g,i<6?sol:rojo,k*.742-.263+i*.074,.372,.406,.048,.057)
    b(g,negro,k*.74,.793,0,.096,.468,.131,.024)
  }
  b(g,negro,0,.99,0,1.562,.104,.131,.031)
  tapa(g,-.346,-.289,1.487,.342,goma)
  puertos(g,-.346,0,.047,.889,true)
  b(g,negro,0,-.159,.385,.582,.461,.064,.03)
  plano(g,metal,0,-.144,.419,.516,.287)
  for(const k of [-1,1])luna(g,negro,.136*k,-.132,.423,.064)
  for(let i=0;i<3;i++)mando(g,-.205+i*.205,.294,.388,.083,i===2?rojo:metal)
  for(let i=0;i<6;i++)b(g,i===4?rojo:plata,-.25+i*.098,.614,.114,.081,.102,.2,.011)
})

// Instrumentos. El contorno de cada caja se traza en el plano de las cuerdas.
function curva(g,c,xy,z,d,bisel){
  const puntos=new T.CatmullRomCurve3(xy.map(([x,y])=>v(x,y,0)),true).getSpacedPoints(xy.length*3)
  return silueta(g,c,puntos.slice(0,-1).map(p=>[p.x,p.y]),z,d,bisel)
}
function espejo(lado){
  return [...lado,...lado.slice(1,-1).reverse().map(([x,y])=>[-x,y])]
}
function clavijero(g,n=6,c=madera,fin=-.739,bronce=false){
  b(g,c,0,.285,.072,.143,1.206,.129,.026)
  b(g,cafe,0,.274,.148,.149,1.169,.04,.018)
  for(let i=0;i<13;i++)b(g,metal,0,-.222+.063*i+.0023*i*i,.169,.143,.011,.009)
  b(g,c,0,1.012,.069,.191,.318,.094,.029)
  b(g,blanco,0,.859,.167,.155,.034,.033,.012)
  for(let i=0;i<n;i++){
    const k=i%2?1:-1,y=.922+.092*Math.floor(i/2)
    lateral(g,metal,k*.11,y,.067,.016,.068,.016,8)
    s(g,bronce?sol:plata,k*.14,y,.067,.023,.037,.023,9)
    disco(g,plata,k*.057,y,.123,.022,.042,.022,8)
    const x=(i/(n-1)-.5)*.111
    palo(g,bronce?crema:plata,[x,.857,.181],[x*1.3,fin,.185],.0042,.0042,5)
  }
}
agregar(inst,'Guitarra acústica','Le aflojé las cuerdas a la guitarra. Quiero que viaje bien protegida.','Es mi guitarra de palo. La estoy mandando para una peña folclórica.',g=>{
  const contorno=espejo([[0,-1.084],[.265,-1.023],[.386,-.827],[.361,-.644],[.262,-.478],[.296,-.269],[.22,-.146],[0,-.108]])
  curva(g,cafe,contorno,-.119,.224,.024)
  curva(g,pino,contorno,.121,.013,.01)
  disco(g,cafe,0,-.403,.145,.16,.016)
  luna(g,negro,0,-.403,.155,.124)
  aro(g,crema,0,-.403,.155,.145,.006)
  b(g,cafe,0,-.764,.149,.369,.087,.044,.019)
  b(g,crema,0,-.733,.172,.19,.019,.023,.006)
  clavijero(g,6,madera,-.742,true)
  g.rotation.z=-.247
})
agregar(inst,'Guitarra eléctrica','Esta guitarra roja va para un ensayo. ¿Pueden marcar la caja como frágil?','Voy a enviar la eléctrica que usé en mi primer recital.',g=>{
  const p=[[0,-1.017],[.311,-.931],[.35,-.705],[.245,-.469],[.289,-.134],[.143,-.29],[.035,-.247],[-.111,-.143],[-.267,.015],[-.333,-.212],[-.277,-.502],[-.38,-.798],[-.298,-.976]]
  curva(g,rojo,p,-.083,.167,.031)
  curva(g,crema,[[-.17,-.824],[.19,-.733],[.171,-.462],[.09,-.299],[-.166,-.31],[-.189,-.527]],.111,.012,.008)
  for(let i=0;i<3;i++)b(g,goma,0,-.372-i*.117,.146,.252,.062,.049,.019).rotation.z=i===2?.121:0
  b(g,metal,0,-.711,.134,.223,.099,.047,.013)
  for(let i=0;i<2;i++)mando(g,.201,-.69-i*.122,.131,.043,plata)
  clavijero(g,6,pino,-.711)
  const f=dorso(g,-.114)
  b(f,crema,0,-.642,.009,.286,.386,.018,.008)
  for(let i=0;i<5;i++)plano(f,cafe,-.092+i*.046,-.753,.025,.019,.052)
  g.rotation.z=.286
})
agregar(inst,'Violín','Me prestaron este violín y ya toca devolverlo. Va con el arco.','¿Tienen papel para envolver el violín? Me preocupa el puente.',g=>{
  const p=espejo([[0,-.985],[.254,-.945],[.363,-.797],[.349,-.601],[.235,-.451],[.284,-.402],[.208,-.357],[.192,-.235],[.259,-.202],[.211,-.132],[.277,.028],[.173,.174],[0,.219]])
  curva(g,cafe,p,-.074,.148,.024)
  curva(g,madera,p,.089,.012,.012)
  b(g,cafe,0,.451,.076,.151,.975,.111,.046)
  silueta(g,negro,[[-.106,-.223],[.106,-.223],[.063,.837],[-.063,.837]],.14,.043,.009)
  silueta(g,goma,[[-.07,-.893],[.07,-.893],[.113,-.627],[-.113,-.627]],.122,.048,.01)
  b(g,crema,0,-.413,.167,.251,.038,.118,.012)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.037,k=i%2?1:-1
    linea(g,plata,[[x,.835,.186],[x*1.6,-.417,.226],[x*1.5,-.689,.178]],.005)
    lateral(g,negro,.119*k,.674+i*.068,.082,.024,.133)
    s(g,negro,k*.183,.674+i*.068,.082,.027,.038,.04)
  }
  for(const k of [-1,1])linea(g,cafe,[[k*.138,-.285,.118],[k*.183,-.263,.118],[k*.167,-.464,.118],[k*.137,-.547,.118],[k*.163,-.55,.118]],.018)
  s(g,cafe,0,.942,.062,.116,.139,.117)
  s(g,madera,0,.985,.09,.11,.084,.11)
  s(g,negro,-.152,-.853,.136,.157,.105,.064)
  b(g,cafe,.511,.072,.028,.028,2.091,.032)
  b(g,crema,.459,.072,.028,.019,2.017,.022)
  for(const k of [-1,1])b(g,negro,.488,.065+k*.998,.028,.091,k<0?.153:.057,.052,.018)
  g.rotation.z=-.112
})
agregar(inst,'Banjo','Vengo a enviar un banjo. ¿Me lo forran bien por el lado del parche?','Este banjo lo compré en una feria de las pulgas. Ahora toca despacharlo.',g=>{
  disco(g,cafe,0,-.612,0,.485,.218,.485,40)
  disco(g,crema,0,-.612,.119,.457,.032,.457,40)
  aro(g,metal,0,-.612,.131,.46,.024,36)
  for(let i=0;i<16;i++)disco(g,gris,.463*sin(i*PI/8),-.612+.463*cos(i*PI/8),.154,.021,.04,.021,8)
  b(g,madera,0,-.719,.156,.26,.035,.05)
  b(g,gris,0,-.966,.162,.177,.187,.049,.018)
  clavijero(g,4,madera,-.922)
  g.rotation.z=.28
})
function tecla(g,c,x,y,z,w,h,d){
  const geo=new T.BoxGeometry(w,h,d),p=geo.attributes.position
  for(let i=0;i<p.count;i++){
    if(p.getZ(i)>0)p.setXY(i,p.getX(i)*.91,p.getY(i)*.93)
  }
  geo.computeVertexNormals()
  mesh(g,geo,c,x,y,z)
}
function teclas(g,x,y,z,w,h,n){
  const u=w/n
  b(g,negro,x,y,z,w+.054,h+.054,.105,.019)
  for(let i=0;i<n;i++){
    const a=x+(i-(n-1)/2)*u
    tecla(g,blanco,a,y,z+.063,u*.938,h,.079)
    if(i<n-1&&i%7!==2&&i%7!==6)tecla(g,negro,a+u/2,y+.196*h,z+.111,u*.542,h*.594,.088)
  }
}
agregar(inst,'Acordeón','Mando este acordeón para una tocata. Amarré el fuelle con las correas.','Es un acordeón de piano. ¿Viaja mejor en una caja con relleno?',g=>{
  b(g,vino,0,0,0,1.413,1.217,.63,.051)
  for(let i=0;i<11;i++)b(g,i%2?negro:goma,-.603+i*.121,0,0,.086,1.298,.762,.03)
  for(const k of [-1,1]){
    b(g,rojo,k*.859,0,0,.454,1.4,.832,.092)
    b(g,oro,k*.669,0,.418,.039,1.279,.023)
    for(const j of [-1,1])b(g,goma,k*.612,j*.563,.415,.363,.087,.038,.016)
  }
  const h=sub(g,-.888,0,.442,-PI/2)
  teclas(h,0,0,0,1.161,.269,14)
  for(let i=0;i<18;i++)disco(g,crema,.814+(i%3)*.095,-.422+.162*Math.floor(i/3)+.042*(i%3),.424,.036,.037,.034,10)
  linea(g,cafe,[[-.878,.61,.036],[-.814,.824,.006],[-.397,.883,0],[.66,.812,0],[.834,.664,0]],.043)
})
agregar(inst,'Teclado electrónico','Envío este teclado para unas clases de música. El soporte se queda acá.','¿Me ayudan a proteger las teclas? El teclado es un regalo de cumpleaños.',g=>{
  b(g,negro,0,0,0,2.538,.844,.27,.089)
  b(g,gris,0,.022,.121,2.472,.762,.087,.043)
  teclas(g,0,-.127,.167,2.256,.443,24)
  for(const k of [-1,1])ranuras(g,.874*k,.247,.17,.515,5,.041)
  b(g,vidrio,0,.249,.169,.445,.205,.05,.021)
  texto(g,cielo,'108',0,.251,.196,.02)
  for(let i=0;i<6;i++)boton(g,i%3===0?rojo:metal,(i>2?1:-1)*(.305+i%3*.094),.256,.174,.034)
  tapa(g,-.135,.018,1.081,.478,goma)
  etiqueta(g,-.135,.846,.012,.443)
  g.rotation.x=-.51
})
agregar(inst,'Sintetizador','El sinte tiene unos sonidos que programé. Quiero mandarlo con mucho cuidado.','Vendí este sintetizador chico. Va con todas las perillas originales.',g=>{
  b(g,morado,0,0,0,1.992,1.124,.297,.063)
  for(const k of [-1,1])b(g,madera,k*.989,0,0,.086,1.135,.363,.036)
  teclas(g,.119,-.232,.151,1.531,.533,14)
  for(let i=0;i<2;i++)b(g,goma,-.845+i*.119,-.211,.172,.091,.331,.105,.043)
  for(let i=0;i<6;i++){
    mando(g,-.773+i*.192,.354,.176,.074,i===1?rojo:negro)
    b(g,i%2?crema:sol,-.773+i*.192,.134,.168,.134,.066,.051,.014)
  }
  b(g,negro,.574,.295,.157,.589,.385,.062,.027)
  ondas(g,.574,.295,.194,.295,menta,aqua)
  tornillos(g,-.149,.842,.442)
  etiqueta(g,-.149,0,0,.838)
  g.rotation.x=-.473
})
agregar(inst,'Xilófono de colores','Mando este xilófono con las dos baquetas. ¿Las sujetamos con una cinta?','Compré un xilófono para regalo. ¿Lo pueden mandar sin la boleta adentro?',g=>{
  const cs=[rojo,naranja,sol,0x75c454,aqua,azul,morado,rosa]
  for(const k of [-1,1])b(g,madera,0,k*.374,-.032,2.092,.12,.15,.036).rotation.z=-.129*k
  for(let i=0;i<8;i++){
    const x=(i-3.5)*.242
    b(g,cs[i],x,0,.082,.207,1.294-i*.081,.141,.057)
    for(const k of [-1,1])disco(g,crema,x,(.374-x*.129)*k,.153,.043,.029,.043,10)
  }
  for(const k of [-1,1]){
    palo(g,pino,[k*.277,-.742,.24],[-k*.597,.361,.24+k*.086],.03)
    s(g,crema,-k*.597,.361,.24+k*.086,.106)
  }
  g.rotation.x=-.203
})
agregar(inst,'Piano vertical en miniatura','Es un piano de juguete, de los que suenan de verdad. Va para regalo.','Vengo a mandar este pianito de madera. ¿Tienen una caja a su medida?',g=>{
  b(g,0x632633,0,.108,-.172,1.876,1.367,.572,.061)
  b(g,0x963844,0,.456,.116,1.741,.453,.062,.027)
  b(g,cafe,0,.841,-.134,1.987,.133,.721,.051)
  b(g,oro,0,.778,.211,1.944,.037,.039)
  b(g,cafe,0,-.046,.264,1.951,.213,.811,.041)
  teclas(arriba(g,0,.069,.393),0,0,0,1.708,.441,21)
  b(g,0x632633,0,-.641,-.153,1.707,.474,.495,.037)
  texto(g,crema,'PIANO',0,.453,.155,.034)
  for(const k of [-1,1]){
    b(g,0x8b3540,k*.894,-.524,.478,.132,.798,.167,.027)
    b(g,cafe,k*.891,-.813,.071,.232,.171,1.019,.045)
    b(g,sol,k*.099,-.745,.243,.119,.069,.413,.027)
  }
  g.rotation.x=.165
})

function tambor(g,x,y,r,h,c,n=10,abajo=true){
  cil(g,c,x,y,0,r*.902,h,r,32)
  for(const k of [-1,1]){
    if(!abajo&&k<0)continue
    cil(g,plata,x,y+k*h/2,0,r*1.031,.096,r*1.031,32)
    cil(g,crema,x,y+k*h/2+k*.051,0,r*.939,.021,r*.939,32)
  }
  for(let i=0;i<n;i++){
    const a=i*TAU/n
    palo(g,metal,[x+.959*r*sin(a),y-h*.47,r*.959*cos(a)],[x+1.007*r*sin(a),y+h*.469,1.007*r*cos(a)],.021)
    cil(g,gris,x+r*sin(a),y+.224*h,r*cos(a),.043,.134,.041,8)
  }
}
agregar(inst,'Tambor de marcha','¿Pueden mandar el tambor con las baquetas encima? Va para la banda.','Le cambié el parche al tambor. Ahora tiene que viajar al desfile.',g=>{
  tambor(g,0,0,.831,1.001,0xd72742)
  for(let i=0;i<10;i++){
    const h=sub(g)
    h.rotation.y=(i+.5)*PI/5
    const insignia=sub(h,0,-.066,.796)
    insignia.rotation.x=.077
    estrella(insignia,sol,0,0,0,.151)
  }
  for(const k of [-1,1]){
    palo(g,pino,[k*.374,.619,.738],[-k*.39,.683+k*.093,-.68],.041,.029)
    s(g,madera,-k*.39,.683+k*.093,-.68,.062)
  }
  g.rotation.x=.116
})
agregar(inst,'Bongós','Estos dos tambores van unidos. Necesito mandarlos tal como están.','Voy a enviar los bongós que tocábamos en el grupo del barrio.',g=>{
  tambor(g,-.542,0,.503,.92,madera,6)
  tambor(g,.531,-.043,.427,.839,pino,6)
  b(g,cafe,.03,0,0,.475,.353,.24,.044)
  for(const k of [-1,1])cil(g,cafe,k*.535,-.321,0,k===1?.403:.474,.085,k===1?.403:.474,24)
  g.rotation.x=.232
})
agregar(inst,'Pandero','Mando este pandero con papel entre las sonajas para que no meta tanta bulla.','Va un pandero de cueca. ¿Me lo pueden embalar para el viaje?',g=>{
  disco(g,madera,0,0,0,.859,.363,.86,40)
  disco(g,crema,0,0,.191,.82,.026,.82,40)
  aro(g,cafe,0,0,.18,.861,.034,36)
  for(let i=0;i<10;i++){
    const h=sub(g,0,0,0,i*TAU/10)
    b(h,cafe,0,.829,0,.332,.092,.248,.04)
    for(const k of [-1,1])disco(h,k>0?plata:metal,0,.875,.046*k,.157,.037,.167,14)
    disco(h,oro,0,.792,.209,.031,.026,.031,10)
  }
  estrella(g,naranja,0,0,.206,.549,8)
  luna(g,sol,0,0,.21,.272)
  g.rotation.y=-.258
})
agregar(inst,'Maracas','Voy a enviar este par de maracas. Lo que suena adentro son semillas.','Me encargaron estas maracas pintadas a mano. ¿Van bien en una caja chica?',g=>{
  for(const k of [-1,1]){
    const h=sub(g,k*.361,0,0,-k*.27)
    cil(h,madera,0,-.467,0,.109,.937,.09)
    s(h,pino,0,-.918,0,.122,.131,.122)
    cil(h,cafe,0,-.168,0,.125,.207,.135)
    form(h,k<0?rojo:aqua,[[-.128,.041],[-.023,.213],[.273,.373],[.596,.39],[.794,.295],[.904,.142],[.927,.001]],20)
    for(const j of [-1,1])cil(h,sol,0,.439+j*.133,0,j<0?.386:.417,.105,j<0?.417:.395,24)
    for(let i=0;i<8;i++){
      const l=sub(h,0,.44,0)
      l.rotation.y=i*PI/4
      s(l,crema,0,0,.407,.054,.056,.017,10)
    }
  }
})
agregar(inst,'Zampoña','Mando esta zampoña del norte. ¿La envuelven para que no se partan las cañas?','La zampoña va completa. ¿Me envuelven bien las dos hileras de cañas?',g=>{
  for(let j=0;j<2;j++)for(let i=0;i<9-j;i++){
    const h=1.943-.135*i-.119*j, x=(i-4+j*.5)*.185, y=.836-j*.211,z=j*.158
    cil(g,j?0xf4aa53:pino,x,y-h/2,z,.087,h,.092,12)
    cil(g,cafe,x,y-.004,z,.064,.019,.068,12)
    cil(g,madera,x,y-.071,z,.096,.034,.096,12)
    cil(g,oro,x,y-h+.047,z,.091,.039,.091,12)
  }
  for(const k of [-1,1]){
    b(g,vino,0,.237+k*.148,.077,1.736,.152,.387,.046)
    b(g,sol,0,.237+k*.148,.277,1.671,.042,.019,.009)
    for(let i=0;i<8;i++)b(g,aqua,-.695+i*.198,.237+k*.148,.286,.087,.087,.011).rotation.z=PI/4
  }
  g.rotation.z=-.142
})
agregar(inst,'Saxofón','Vengo a mandar el saxo después de una afinación. Ojo con las llaves.','El saxofón es para un taller de música. ¿Me lo despachan con cuidado?',g=>{
  const base=[[-.52,.926,0,.051],[-.273,.978,0,.061],[-.175,.831,0,.071],[-.20,.498,0,.087],[-.277,-.5,0,.136],[-.167,-.776,0,.148],[.153,-.86,.011,.16],[.348,-.702,.037,.166],[.421,-.276,.167,.174]]
  lock(g,0xf2ac28,base,[0,0,1],18,4)
  palo(g,negro,[-.478,.938,0],[-.697,.881,0],.069,.033)
  const h=sub(g,.417,-.348,.14,-.195)
  h.rotation.x=.522
  form(h,sol,[[0,.168],[.226,.19],[.394,.249],[.48,.324],[.533,.359],[.563,.354],[.567,.29]],32)
  cil(h,cafe,0,.541,0,.285,.023,.334,32)
  cil(h,0xf58f23,0,.555,0,.318,.015,.314,32)
  cil(h,cafe,0,.563,0,.207,.009,.205,32)
  for(let i=0;i<8;i++){
    const x=-.19-.014*i,y=.604-.154*i
    disco(g,oro,x,y,.108,.079,.061,.08,12)
    disco(g,crema,x,y,.154,.06,.033,.057,12)
  }
  palo(g,plata,[-.317,.621,.061],[-.434,-.596,.086],.016)
  for(let i=0;i<3;i++)lateral(g,oro,-.257-i*.058,.586-.549*i,.066+i*.011,.021,.151)
  for(let i=0;i<3;i++)disco(g,sol,.358,-.648+i*.146,.198,.076,.053,.072,12)
  g.rotation.z=-.259
})
agregar(inst,'Trompeta','Es la trompeta que toqué en la banda del colegio. ¿Me la mandan hoy?','Quiero enviar mi trompeta. Le puse un paño para que no se raye.',g=>{
  const d=0xffbf2f
  linea(g,d,[[-1.038,.146,0],[.477,.146,0],[.65,.081,0],[.689,-.168,0],[.522,-.309,0],[-.692,-.309,0],[-.85,-.197,0],[-.797,.063,0],[-.479,.277,0],[.431,.277,0]],.056)
  const h=sub(g,.214,.282,0,-PI/2)
  form(h,d,[[0,.061],[.336,.08],[.589,.117],[.742,.183],[.849,.286],[.901,.398],[.92,.402],[.923,.373]],32)
  cil(h,oro,0,.911,0,.333,.014,.381,32)
  cil(h,0xa64d20,0,.922,0,.231,.009,.217,32)
  lateral(g,plata,-1.069,.143,0,.119,.147,.049)
  lateral(g,metal,-1.142,.143,0,.127,.052,.122)
  for(let i=0;i<3;i++){
    const x=-.409+i*.208
    cil(g,oro,x,.052,.076,.089,.728)
    cil(g,metal,x,.453,.076,.034,.156)
    cil(g,crema,x,.527,.076,.088,.039)
    cil(g,sol,x,-.32,.076,.093,.067)
    linea(g,d,[[x-.054,-.043,.085],[x-.064,-.152,.213],[x+.072,-.174,.218],[x+.089,.073,.086]],.027)
  }
  g.rotation.y=-.693
  g.rotation.z=.19
})
agregar(inst,'Arpa de madera','¿Me reciben esta arpa pequeña? La hice en el taller de carpintería.','Voy a enviar el arpa. Pónganle algo a las esquinas, por favor.',g=>{
  const top=[[-.668,.884,0],[-.395,.959,0],[.136,.628,0],[.558,.714,0],[.728,.623,0]]
  linea(g,madera,top,.106)
  palo(g,madera,[-.668,.873,0],[-.613,-.852,0],.092,.124)
  palo(g,pino,[.708,.632,0],[-.385,-.882,0],.103,.216)
  b(g,cafe,-.49,-.913,0,.792,.186,.483,.074)
  const perfil=new T.CatmullRomCurve3(top.map(p=>v(...p)))
  for(let i=0;i<12;i++){
    const {x,y}=perfil.getPointAt(.136+.066*i)
    palo(g,i%4===0?rojo:i%3===0?azul:oro,[x,y-.036,.03],[x,Math.max(-.86,-.342+1.38*x),.03],.011,.011,6)
    disco(g,sol,x,y,.086,.033,.043,.031,8)
  }
  for(let i=0;i<4;i++)cil(g,sol,-.67+.014*i,.742-i*.481,0,.137,.059)
})

// Fotografía, video y estudio.
function lente(g,x,y,z,r,d=.278,c=negro){
  const h=sub(g,x,y,z)
  disco(h,metal,0,0,.017,r*1.065,.098,r*1.028,32)
  disco(h,c,0,0,d*.51,r,d,r,32)
  disco(h,goma,0,0,d*.67,r*1.021,d*.282,r*1.021,32)
  disco(h,negro,0,0,d,r*.91,.044,r*.855,32)
  aro(h,metal,0,0,d+.018,r*.759,.017)
  disco(h,0x132541,0,0,d+.024,r*.712,.027,r*.69,28)
  luna(h,0x275477,0,0,d+.041,r*.524)
  luna(h,0x0c122d,0,0,d+.044,r*.36)
  luna(h,cielo,-.248*r,.321*r,d+.048,.188*r,16)
  luna(h,plata,.348*r,-.24*r,d+.05,.078*r,12)
}
agregar(foto,'Cámara de rollo','Me pidieron esta cámara de rollo para un curso. ¿La pueden enviar hoy?','La cámara análoga es antigua. ¿Hay cómo proteger bien el lente?',g=>{
  b(g,metal,0,0,0,2.025,1.163,.644,.143)
  b(g,0x252736,0,-.053,0,2.063,.806,.671,.126)
  b(g,negro,-.728,-.082,.244,.429,.743,.366,.138)
  silueta(g,plata,[[-.358,.5],[-.208,.845],[.273,.845],[.445,.5]],-.246,.511,.042)
  b(g,negro,.021,.864,0,.404,.067,.313,.021)
  b(g,vidrio,.026,.685,.32,.359,.131,.057,.022)
  for(const k of [-1,1])cil(g,gris,k*.693,.587,0,.141,.119)
  cil(g,rojo,-.693,.667,0,.103,.071)
  lente(g,.096,-.046,.326,.526,.449)
  disco(g,sol,.796,.21,.332,.067)
  b(g,gris,0,.03,-.348,1.757,.795,.047,.023)
  b(g,goma,0,.03,-.383,1.661,.692,.041,.02)
  const f=dorso(g,-.404)
  b(f,gris,0,.03,.023,.773,.456,.061,.029)
  texto(f,crema,'ISO 100',0,.116,.057,.024)
  plano(f,sol,0,-.057,.057,.601,.08)
  b(f,negro,.642,0,.009,.117,.551,.065,.032)
})
agregar(foto,'Cámara instantánea','Esta cámara imprime la foto al tiro. La quiero mandar para un matrimonio.','Envío la cámara rosada con una foto de prueba para que vean cómo sale.',g=>{
  b(g,rosa,0,.147,0,1.742,1.287,.769,.27)
  b(g,0xf4bdc6,0,.167,.269,1.718,1.208,.398,.182)
  b(g,rosa,0,-.495,.163,1.763,.468,1.173,.146)
  b(g,vino,0,-.512,.742,1.363,.142,.079,.029)
  lente(g,.096,.107,.465,.396,.164,blanco)
  boton(g,rojo,-.591,.114,.478,.115)
  const f=dorso(g,-.385)
  b(f,vino,0,.064,0,1.271,.742,.043,.021)
  b(f,rosa,0,.069,.022,1.222,.704,.039,.019)
  b(f,goma,-.481,.33,.051,.204,.084,.027,.012)
  b(f,negro,-.521,.545,0,.287,.134,.056,.027)
  b(g,blanco,-.474,.524,.465,.404,.193,.069,.028)
  b(g,goma,.558,.512,.459,.3,.229,.044,.021)
  b(g,cielo,.568,.528,.481,.191,.125,.018,.008)
  const h=arriba(g,-.003,-.529,1.076)
  h.rotation.x=-1.239
  b(h,blanco,0,0,0,.818,.91,.026,.009)
  plano(h,aqua,0,.035,.017,.713,.672)
  luna(h,sol,.121,.167,.021,.103)
  silueta(h,bosque,[[-.351,-.297],[-.351,-.042],[-.176,.141],[.04,-.091],[.169,.018],[.35,-.087],[.35,-.297]],.026)
})
agregar(foto,'Cámara deportiva','Mando la cámara que usé en la bici. El enganche viene puesto.','Esta camarita graba bajo el agua. ¿La despachan con su carcasa?',g=>{
  b(g,naranja,0,.151,0,1.886,1.214,.715,.175)
  b(g,goma,0,.143,.266,1.849,1.153,.268,.104)
  b(g,negro,.382,.176,.408,.921,.914,.153,.076)
  lente(g,.382,.178,.49,.389,.158)
  b(g,negro,-.486,.176,.408,.621,.514,.059,.029)
  plano(g,0xb5dcd3,-.486,.176,.44,.549,.443)
  texto(g,goma,'4K',-.486,.206,.445,.057)
  plano(g,goma,-.481,.047,.447,.317,.035)
  disco(g,rojo,-.737,.561,.392,.045)
  cil(g,gris,-.486,.771,0,.176,.091)
  cil(g,rojo,-.486,.823,0,.108,.028)
  for(const k of [-1,1])b(g,negro,.164*k,-.611,0,.164,.419,.341,.073)
  lateral(g,metal,0,-.729,0,.092,.814)
  lateral(g,goma,.479,-.729,0,.159,.229)
  pantalla(dorso(g,-.375),0,.143,0,1.611,.934,negro,true)
})
agregar(foto,'Videocámara','¿Reciben esta filmadora? Dejé adentro la cinta del paseo de curso.','Estoy devolviendo la videocámara que me prestaron para la licenciatura.',g=>{
  b(g,gris,0,0,0,1.082,1.053,1.683,.254)
  b(g,goma,-.389,-.071,0,.484,.809,1.453,.217)
  lente(g,.042,.077,.78,.463,.269)
  b(g,negro,.173,.559,-.617,.563,.452,.651,.137)
  b(g,vidrio,.179,.588,-.958,.438,.28,.102,.05)
  b(g,metal,.029,.509,.266,.487,.147,.561,.063)
  ranuras(arriba(g,0,.585,.277),0,0,.008,.333,5,.075)
  lateral(g,rojo,-.537,.287,-.524,.082,.066)
  const h=sub(g,.488,.012,.338)
  h.rotation.y=-.349
  b(h,metal,.587,0,0,1.214,.791,.12,.059)
  pantalla(h,.593,0,.061,1.121,.706,negro,true)
  linea(g,negro,[[-.541,-.198,.52],[-.814,-.147,.419],[-.891,-.024,-.326],[-.592,.035,-.555]],.06)
  g.rotation.y=.261
})
agregar(foto,'Trípode fotográfico','Extendí y cerré las tres patas para probarlas. Ya puedo mandar el trípode.','El trípode va con la placa para la cámara. ¿Tienen una caja larga?',g=>{
  cil(g,gris,0,.124,0,.069,1.324)
  cil(g,negro,0,.463,0,.194,.232)
  cil(g,goma,0,.765,0,.141,.196)
  b(g,negro,0,.883,0,.431,.137,.412,.055)
  cil(g,metal,0,.986,0,.048,.113)
  palo(g,gris,[.112,.674,0],[.58,.294,-.351],.028)
  palo(g,goma,[.44,.411,-.248],[.599,.274,-.366],.062)
  for(let i=0;i<3;i++){
    const h=sub(g)
    h.rotation.y=i*TAU/3+.51
    const pt=t=>[0,.461-1.461*t,.108+.748*t]
    palo(h,negro,pt(0),pt(.542),.074,.051)
    palo(h,metal,pt(.54),pt(.99),.047,.037)
    for(const t of [.502,.757])palo(h,rojo,pt(t-.021),pt(t+.023),.059)
    palo(h,gris,[0,-.491,.041],pt(.467),.021)
    s(h,negro,...pt(.986),.068,.071,.068)
  }
})
agregar(foto,'Proyector portátil','Voy a enviar este proyector para una noche de películas en la sede.','¿Le ponen una capa extra al proyector? El vidrio del frente es delicado.',g=>{
  b(g,goma,0,-.267,0,1.998,.322,1.307,.121)
  b(g,plata,0,.052,0,2.048,.729,1.377,.134)
  b(g,blanco,0,.277,0,2.062,.379,1.392,.129)
  lente(g,.492,.036,.659,.336,.122)
  ranuras(g,-.426,.048,.694,.869,7,.072,gris)
  for(let i=0;i<10;i++)b(g,gris,-1.023,.008,-.431+i*.092,.034,.365,.047,.014)
  const h=arriba(g,0,.464,0)
  for(let i=0;i<4;i++)boton(h,i===3?aqua:metal,-.716+.177*i,.304,.004,.059)
  mando(h,.478,-.287,.021,.161,gris)
  for(const k of [-1,1])cil(g,negro,k*.702,-.418,.421,.096,.113)
  puertos(g,-.695,0,-.067,1.009,true)
  g.rotation.x=.137
})
agregar(audio,'Micrófono de karaoke','Mando el micrófono para el karaoke del viernes. La pila ya se la saqué.','Este micrófono va de regalo. ¡Que llegue antes de la fiesta, porfa!',g=>{
  cil(g,goma,0,-.326,0,.131,1.437,.218)
  cil(g,negro,0,-1.028,0,.13,.164,.133)
  cil(g,rojo,0,-.962,0,.138,.087,.151)
  cil(g,negro,0,.384,0,.227,.152,.277)
  cil(g,rojo,0,.385,0,.264,.087,.276)
  s(g,metal,0,.727,0,.387,.389,.387,22)
  for(let i=-3;i<=3;i++){
    const y=i*.084
    aro(arriba(g,0,.727+y,0),i===0?goma:gris,0,0,0,Math.sqrt(.148-y*y),i===0?.03:.011)
  }
  b(g,negro,0,-.117,.188,.199,.391,.089,.043)
  b(g,rojo,0,-.03,.231,.122,.136,.039,.018)
  g.rotation.z=-.563
})
agregar(audio,'Micrófono de escritorio','Necesito mandar este micrófono para grabar un programa de radio.','El micrófono que usaba para grabar los pódcast va con la base incluida.',g=>{
  cil(g,goma,0,-.862,0,.593,.137,.532,32)
  cil(g,metal,0,-.792,0,.271,.071,.234)
  cil(g,gris,0,-.599,0,.084,.367)
  linea(g,metal,[[-.556,.369,0],[-.556,-.201,0],[-.402,-.383,0],[.402,-.383,0],[.556,-.201,0],[.556,.369,0]],.061)
  for(const k of [-1,1])lateral(g,negro,k*.513,.231,0,.107,.293)
  const h=sub(g,0,.297,0)
  h.rotation.x=-.221
  b(h,0x22adb0,0,.039,0,.919,1.338,.669,.302)
  b(h,goma,0,.204,.181,.768,.907,.349,.157)
  for(let i=0;i<7;i++)b(h,plata,0,-.113+i*.107,.357,.692-.019*(i-3)**2,.05,.043,.021)
  b(h,plata,0,.201,.379,.102,.847,.035,.017)
  mando(h,0,-.411,.337,.106,negro)
})
agregar(audio,'Audífonos de estudio','Estos audífonos son para mezclar música. ¿Les cuidan las almohadillas?','Me pidieron los audífonos grandes del estudio. Dejé el cable enrollado.',g=>{
  aro(g,negro,0,.041,0,.827,.114,32,PI)
  aro(g,0xff812b,0,.043,0,.921,.048,32,PI)
  for(const k of [-1,1]){
    b(g,gris,k*.829,-.114,0,.164,.494,.302,.079)
    b(g,naranja,k*.835,-.352,0,.168,.229,.279,.063)
    const h=sub(g,k*.663,-.526,.026,k*.156)
    lateral(h,goma,.019*k,0,0,.41,.316)
    lateral(h,gris,.188*k,0,0,.331,.159)
    lateral(h,naranja,.281*k,0,0,.206,.049)
    aro(h,negro,-.169*k,0,0,.293,.136).rotation.y=PI/2
    lateral(h,negro,-.193*k,0,0,.208,.051)
  }
  g.rotation.y=-.349
})
agregar(audio,'Audífonos con estuche','Los dos audífonos están adentro. ¿Se puede mandar también el estuche?','Quiero enviar estos audífonos chicos. Acabo de limpiarles las gomitas.',g=>{
  b(g,0xd8d2fa,0,-.401,0,1.793,.884,.963,.329)
  b(g,lila,0,-.004,0,1.748,.222,.959,.11)
  b(g,morado,0,-.368,.454,.373,.099,.071,.034)
  for(let i=0;i<3;i++)disco(g,menta,-.096+i*.096,-.368,.494,.024,.017)
  const h=sub(g,0,.016,-.395)
  h.rotation.x=-.519
  b(h,0xd8d2fa,0,.441,0,1.776,.929,.439,.219)
  for(const k of [-1,1]){
    s(h,lila,k*.377,.511,.116,.361,.311,.127)
    s(g,morado,k*.406,.099,0,.357,.079,.337)
    const oreja=sub(g,k*.39,.176,.064,.54*k)
    cil(oreja,blanco,0,.094,0,.099,.476,.131)
    s(oreja,blanco,0,.332,0,.212,.243,.202)
    s(oreja,gris,-.2*k,.358,0,.122,.147,.135)
    disco(oreja,negro,.072*k,.384,.184,.051,.03)
  }
})
agregar(audio,'Interfaz de audio','Estoy enviando la interfaz que usaba para grabar guitarra en casa.','Esta cajita roja es para conectar los micrófonos. ¿La pueden despachar?',g=>{
  b(g,0xc42946,0,0,0,2.265,.831,1.209,.144)
  b(g,goma,0,0,.603,2.112,.703,.113,.054)
  for(let i=0;i<2;i++){
    const x=-.783+.473*i
    disco(g,negro,x,0,.671,.182,.051)
    aro(g,metal,x,0,.699,.136,.018,18)
    for(let j=0;j<3;j++)luna(g,gris,x+.071*sin(j*TAU/3),.072*cos(j*TAU/3),.698,.023,10)
    mando(g,x+.214,.18,.676,.063,gris)
  }
  mando(g,.39,.016,.694,.233,metal)
  for(let i=0;i<4;i++)b(g,i<3?menta:sol,.037,-.143+i*.091,.663,.063,.048,.018)
  mando(g,.832,.103,.683,.096,gris)
  disco(g,metal,.836,-.145,.689,.072,.037)
  luna(g,negro,.836,-.145,.713,.043)
  ondas(arriba(g,0,.419,0),0,0,0,.552,blanco,rosa)
  puertos(g,-.605,0,0,1.732)
})

// Tecnología doméstica.
agregar(tec,'Radiodespertador','Este reloj me despertaba con la radio. Dejé la alarma apagada para el viaje.','Arreglé el despertador que tenía en el velador. Ya lo puedo devolver.',g=>{
  b(g,0x35405b,0,0,0,2.071,.864,1.011,.183)
  b(g,metal,0,.018,.451,1.96,.769,.194,.095)
  b(g,negro,0,.018,.527,1.883,.681,.139,.067)
  texto(g,0xff5045,'07:30',-.104,.013,.602,.076)
  luna(g,menta,.727,.177,.602,.046)
  for(let i=0;i<3;i++)plano(g,metal,.728,-.012-.078*i,.602,.131,.024)
  b(g,rojo,0,.447,.199,.854,.127,.287,.059)
  for(let i=0;i<4;i++)b(g,gris,-.262+i*.174,.441,-.131,.13,.084,.167,.032)
  for(const k of [-1,1])ranuras(arriba(g,k*.691,.433,0),0,0,.001,.217,9,.062)
  for(const k of [-1,1])cil(g,negro,.697*k,-.432,.336,.071,.067)
  tapa(g,-.506,0,.947,.429,goma)
  etiqueta(g,-.506,.663,0,.291)
})
agregar(tec,'Televisor de tubo','Esta tele es de las pesadas. ¿Me ayudan a ponerla en una caja firme?','El televisor va con las antenas puestas. ¿Las pueden proteger?',g=>{
  b(g,cafe,0,0,0,2.088,1.343,1.279,.167)
  b(g,0xb1613b,0,.007,.418,2.103,1.357,.651,.128)
  b(g,negro,-.208,0,.739,1.486,1.124,.172,.081)
  b(g,0xb4c8c3,-.208,0,.784,1.365,1.024,.224,.111)
  const cs=[crema,sol,aqua,0x61aa43,rosa,rojo,azul]
  for(let i=0;i<7;i++)plano(g,cs[i],-.723+.172*i,.072,.901,.172,.721)
  plano(g,goma,-.207,-.348,.902,1.201,.129)
  for(const k of [-1,1])mando(g,.751,.261+k*.163,.759,.114,crema)
  ranuras(g,.749,-.309,.747,.313,6,.062)
  for(const k of [-1,1]){
    b(g,cafe,k*.668,-.716,.201,.239,.179,.703,.047)
    palo(g,metal,[0,.674,0],[.643*k,1.272,0],.023,.017)
    s(g,negro,k*.643,1.272,0,.043)
  }
  s(g,negro,0,.688,0,.197,.102,.163)
  puertos(g,-.641,0,-.289,1.428,true)
  tornillos(g,-.641,.826,.467)
})
agregar(tec,'Computador con disquetera','Mando el computador que usábamos en el colegio. Lee disquetes todavía.','¿Se podrá enviar este computador antiguo con su teclado en la misma caja?',g=>{
  b(g,0xe3d7b8,0,.029,-.204,1.546,1.599,1.391,.166)
  b(g,0xa0957d,0,.202,.474,1.291,1.017,.105,.049)
  b(g,negro,0,.204,.488,1.194,.918,.196,.094)
  b(g,0x123b41,0,.214,.531,1.093,.841,.184,.091)
  texto(g,menta,'HOLA',-.134,.319,.627,.051)
  plano(g,menta,-.369,.086,.628,.129,.031)
  b(g,gris,.192,-.524,.496,.783,.083,.027,.013)
  b(g,negro,.186,-.521,.512,.73,.039,.019)
  disco(g,menta,-.546,-.516,.493,.047,.018)
  for(let i=0;i<9;i++)b(g,gris,-.773,-.354,-.611+i*.079,.024,.427,.029)
  b(g,0x9c927d,0,-.806,-.188,1.438,.157,1.24,.049)
  puertos(g,-.901,0,-.435,1.151,true)
  etiqueta(g,-.904,0,.176,.679)
  ranuras(dorso(g,-.901),0,.471,0,1.119,4,.077,gris)
  const h=arriba(g,0,-.752,.813)
  h.rotation.x+=.151
  b(h,0xf1e5c5,0,0,0,1.674,.577,.154,.059)
  for(let i=0;i<4;i++)for(let j=0;j<13;j++){
    if(i===0&&j>3&&j<9)continue
    const barra=!i&&j===3
    tecla(h,(i+j)%7===0?metal:0xc4bda8,-.69+(j+(barra?2.5:0))*.115,-.161+i*.109,.105,barra?.66:.096,.086,.071)
  }
  g.rotation.x=.116
})
function escritorio(g,x,y,z,w,h){
  const a=sub(g,x,y,z)
  a.scale.set(w,h,1)
  plano(a,0x403ebe,0,0,0,1,1)
  luna(a,rosa,.213,.092,.004,.211)
  silueta(a,0x6b63f2,[[-.5,-.5],[-.5,.356],[-.046,-.014],[.197,-.193],[.5,.075],[.5,-.5]],.008)
  silueta(a,0x83cbff,[[-.5,-.5],[-.5,.092],[-.287,-.144],[.132,-.327],[.5,-.089],[.5,-.5]],.013)
  for(let i=0;i<4;i++)plano(a,[sol,menta,naranja,lila][i],-.421,.408-.134*i,.017,.064,.073)
  plano(a,negro,0,-.447,.019,1,.104)
  for(let i=0;i<6;i++)plano(a,[crema,azul,menta,rosa,lila,rojo][i],-.147+.058*i,-.447,.022,.032,.043)
}
agregar(tec,'Notebook','Voy a mandar el notebook al servicio técnico. ¿Le ponen protección extra?','Este notebook ya está formateado. Lo vendí y quedé de despacharlo hoy.',g=>{
  const h=arriba(g,0,-.473,.113)
  b(h,metal,0,0,0,2.213,1.431,.145,.062)
  b(h,gris,0,.177,.077,1.98,.796,.044,.021)
  for(let i=0;i<5;i++)for(let j=0;j<14;j++){
    if(!i&&j>3&&j<10)continue
    const barra=!i&&j===3
    tecla(h,negro,(-6.5+j+(barra?3:0))*.134,.445-.134*(4-i),.102,barra?.924:.119,.109,.041)
    if(!barra)plano(h,gris,(-6.5+j)*.134,.445-.134*(4-i),.127,.032,.015)
  }
  b(h,gris,0,-.456,.069,.665,.364,.017,.008)
  b(h,0x91a4bc,0,-.456,.079,.643,.341,.023,.011)
  const display=sub(g,0,-.453,-.511)
  display.rotation.x=-.215
  b(display,metal,0,.672,0,2.207,1.383,.105,.049)
  b(display,negro,0,.682,.051,2.16,1.301,.041,.02)
  escritorio(display,0,.692,.076,2.029,1.149)
  estrella(dorso(display,-.053),plata,0,.715,.006,.193,6)
  luna(display,gris,0,1.302,.076,.022)
  g.rotation.x=.174
})
agregar(tec,'Mouse inalámbrico','Este mouse va con el receptor guardado en la tapa de abajo.','Quiero enviar el mouse. Es el que tiene la ruedita de color turquesa.',g=>{
  const h=sub(g)
  h.rotation.x=.629
  // La cara de los botones mira hacia arriba.
  const perfil=[[-.341,.021,.044],[-.28,.598,.932],[-.094,.624,1.022],[.167,.567,.831,.118],[.353,.431,.55,.327],[.432,.021,.043,.369]]
  form(h,negro,perfil,28,3,.733)
  const piel=form(h,plata,[[-.13,.617,.994,0],[-.061,.638,1.027,.004],[.198,.557,.832,.133],[.383,.443,.551,.33],[.463,.016,.037,.382]],28,3,.741)
  piel.position.y=.015
  linea(h,gris,[[0,-.053,-1.028],[0,.083,-.922],[0,.219,-.689],[0,.326,-.414],[0,.397,-.103],[0,.412,.071]],.016)
  lateral(h,gris,0,.333,-.419,.181,.197)
  lateral(h,aqua,0,.339,-.419,.187,.141)
  for(let i=0;i<6;i++)b(h,goma,0,.34+.18*cos((i-2)*.439),-.419+.18*sin((i-2)*.439),.142,.02,.022)
  for(const k of [-1,1])s(h,gris,k*.61,.002,.188,.038,.083,.266)
  s(h,aqua,0,.46,.441,.073,.022,.118)
  g.rotation.y=.441
})
agregar(tec,'Teclado mecánico','Va el teclado mecánico con las teclas de colores. ¿Lo envolvemos?','Estoy mandando un teclado que armé pieza por pieza. Suena harto al escribir.',g=>{
  b(g,0x48436d,0,0,0,2.46,1.014,.252,.103)
  b(g,0x24203d,0,0,.115,2.364,.891,.075,.035)
  for(let i=0;i<5;i++)for(let j=0;j<14;j++){
    if(i===0&&j>3&&j<10)continue
    const barra=i===0&&j===3,col=j===0&&i===4?rojo:barra?menta:j>11||j<2?lila:blanco
    const x=(j-6.5+(barra?3:0))*.164
    tecla(g,col,x,(i-2)*.163,.181,barra?1.125:.148,.146,.133)
    if(!barra)plano(g,morado,x-.024,(i-2)*.163+.017,.249,.037,.016)
  }
  tornillos(g,-.126,1.038,.339)
  etiqueta(g,-.126,0,0,.637)
  g.rotation.x=-.384
})
agregar(tec,'Teléfono de disco','Mando este teléfono de disco. La campanilla todavía suena fuerte.','Restauré este teléfono rojo. ¿Me lo despachan con el auricular bien sujeto?',g=>{
  b(g,vino,0,-.388,0,1.772,.289,1.518,.133)
  form(g,rojo,[[-.383,.884,.736],[-.205,.851,.708],[.187,.736,.583,-.108],[.336,.621,.357,-.293],[.352,.031,.024,-.293]],28,3,.365)
  const h=arriba(g,0,.187,.247)
  h.rotation.x+=.492
  disco(h,vino,0,0,.029,.593,.117,.544,36)
  disco(h,crema,0,0,.087,.491,.089,.473,36)
  disco(h,rojo,0,0,.129,.267,.059)
  luna(h,crema,0,0,.161,.179)
  for(let i=0;i<10;i++){
    const a=.166+i*.534
    disco(h,vino,.375*cos(a),.375*sin(a),.134,.074,.018,.071,12)
  }
  b(h,metal,.367,-.232,.157,.221,.068,.047,.017)
  linea(g,rojo,[[-.801,.457,-.335],[-.625,.669,-.335],[0,.717,-.335],[.625,.669,-.335],[.801,.457,-.335]],.132)
  for(const k of [-1,1]){
    cil(g,rojo,k*.783,.49,-.337,.248,.293,.167)
    cil(g,vino,k*.783,.334,-.337,.247,.073,.255)
    b(g,rojo,k*.534,.413,-.33,.142,.259,.34,.07)
  }
  const pt=[]
  for(let i=0;i<=64;i++)pt.push([-1.011-.129*sin(i*.049),.491-.917*i/64+.058*sin(i*PI/4),-.336+.084*cos(i*PI/4)])
  pt.push([-.91,-.388,-.361],[-.784,-.306,-.398])
  cord(g,goma,pt,.021,6,1)
  g.rotation.x=.13
})
agregar(tec,'Celular','Le puse una lámina nueva al celular antes de mandarlo. ¿Está bien así?','Ya saqué el chip y borré mis cosas. Voy a enviar el teléfono que vendí.',g=>{
  b(g,morado,0,0,0,1.106,2.124,.182,.089)
  b(g,negro,0,0,.047,1.073,2.079,.122,.06)
  plano(g,0x3f59d6,0,0,.109,.969,1.939)
  luna(g,rosa,.051,.426,.114,.404)
  silueta(g,0x7654c5,[[-.482,-.969],[-.482,.551],[-.036,.127],[.484,.309],[.484,-.969]],.118)
  silueta(g,0x32acb5,[[-.482,-.969],[-.482,-.253],[.18,.047],[.484,-.081],[.484,-.969]],.121)
  texto(g,blanco,'12:42',0,.611,.124,.036)
  for(let i=0;i<8;i++){
    const x=-.337+.224*(i%4),y=-.458-.24*Math.floor(i/4)
    b(g,[rojo,menta,morado,sol,azul,bosque,naranja,rosa][i],x,y,.132,.16,.16,.031,.015)
    if(i%2)estrella(g,blanco,x,y,.152,.057,4)
    else luna(g,blanco,x,y,.151,.039)
  }
  b(g,negro,0,.921,.114,.284,.063,.026,.013)
  b(g,blanco,0,-.919,.122,.393,.029,.018,.008)
  b(g,lila,-.559,.339,0,.032,.382,.075,.016)
  const h=sub(g,.235,.724,-.09)
  h.rotation.y=PI
  b(h,lila,0,0,.031,.477,.495,.108,.053)
  lente(h,-.091,.114,.088,.102,.047)
  lente(h,.092,-.113,.088,.102,.047)
  disco(h,crema,.103,.102,.098,.061,.03)
})
agregar(tec,'Impresora a color','La impresora va vacía. Guardé los cartuchos de tinta por separado.','¿Pueden enviar esta impresora sin inclinarla? Plegué la bandeja de atrás.',g=>{
  b(g,goma,0,.005,0,2.108,.949,1.433,.138)
  b(g,plata,0,.244,0,2.138,.543,1.491,.098)
  b(g,blanco,0,.524,-.047,2.029,.124,1.309,.054)
  b(g,negro,0,-.205,.694,1.596,.334,.174,.065)
  b(g,gris,0,-.352,.953,1.518,.111,.791,.048)
  const h=arriba(g,0,-.247,1.055)
  b(h,blanco,0,0,0,1.127,.918,.019,.009)
  plano(h,mar,-.193,-.094,.016,.539,.366)
  luna(h,sol,-.184,-.068,.021,.152)
  for(let i=0;i<4;i++)plano(h,gris,.294,-.244+i*.096,.017,.313,.037)
  b(g,negro,-.413,.237,.751,.648,.331,.072,.036)
  plano(g,azul,-.414,.239,.793,.534,.231)
  for(let i=0;i<4;i++)plano(g,[menta,rosa,sol,blanco][i],-.566+.106*i,.236,.798,.062,.134-.019*i)
  for(let i=0;i<3;i++)boton(g,[rojo,metal,aqua][i],.284+i*.193,.242,.751,.069)
  const f=dorso(g,-.718)
  b(f,gris,0,-.248,.009,1.443,.293,.062,.03)
  b(f,negro,0,-.276,.041,.531,.06,.026,.012)
  ranuras(dorso(g,-.746),0,.19,.002,1.349,4,.051,gris)
  g.rotation.x=.209
})
agregar(tec,'Router wifi','Me cambié de casa y tengo que devolver este router. ¿Me lo envían?','El router va con las tres antenas. Le pegué una etiqueta al cable de red.',g=>{
  b(g,gris,0,-.379,0,2.097,.409,1.443,.128)
  b(g,negro,0,-.374,0,2.127,.243,1.484,.092)
  b(g,0xeae9f5,0,-.184,0,2.124,.294,1.472,.11)
  for(let i=0;i<7;i++)disco(g,i===5?sol:menta,-.687+i*.189,-.387,.746,.039,.018,.037,10)
  for(const k of [-1,0,1]){
    const h=sub(g,k*.828,-.291,-.68,-.179*k)
    cil(h,gris,0,.03,0,.104,.267)
    b(h,plata,0,.686,0,.151,1.244,.137,.061)
    b(h,aqua,0,1.134,.071,.068,.136,.024,.01)
  }
  const h=arriba(g,0,-.028,0)
  for(let i=0;i<3;i++)aro(h,azul,0,-.289,.001,.182+i*.161,.03,16,PI/2).rotation.z=PI/4
  disco(h,azul,0,-.292,0,.061,.027)
  for(const k of [-1,1])ranuras(h,.748*k,0,0,.284,11,.069,metal)
  const panel=dorso(g,-.743)
  for(let i=0;i<5;i++){
    const x=(i-2)*.263
    b(panel,i===4?azul:sol,x,-.389,.013,.211,.119,.066,.016)
    b(panel,negro,x,-.389,.044,.18,.085,.021)
  }
  g.rotation.x=.348
})
agregar(tec,'Aspiradora robot','Limpié el depósito de la aspiradora robot. ¿Se puede mandar así?','Esta aspiradora redondita va al servicio técnico. Se queda dando vueltas.',g=>{
  cil(g,goma,0,0,0,.971,.446,.994,44)
  cil(g,negro,0,.024,0,1.014,.193,1.015,44)
  cil(g,plata,0,.225,0,1.027,.176,1.016,44)
  cil(g,blanco,0,.309,0,.952,.053,.947,44)
  cil(g,gris,0,.389,-.314,.326,.177,.298,28)
  cil(g,rojo,0,.492,-.314,.314,.107,.307,28)
  cil(g,negro,0,.553,-.314,.216,.044,.204,24)
  const h=arriba(g,0,.348,.391)
  b(h,gris,0,0,0,.549,.244,.057,.026)
  for(let i=0;i<3;i++)disco(h,i===1?menta:blanco,-.153+i*.156,0,.039,.059,.034)
  b(g,gris,0,.039,.997,.513,.174,.071,.034)
  disco(g,negro,0,.028,1.045,.067,.024)
  for(const k of [-1,1]){
    cil(g,gris,k*.59,-.241,.496,.144,.111)
    for(let i=0;i<3;i++)palo(g,aqua,[k*.591,-.282,.496],[k*(.591+.531*sin(i*1.294)),-.292,.496+.534*cos(i*1.294)],.041)
  }
  const base=arriba(g,0,-.227,0)
  for(const k of [-1,1])b(base,gris,k*.691,0,0,.203,.536,.139,.067)
  b(base,goma,0,.064,0,.773,.482,.08,.036)
  lateral(base,aqua,0,.092,-.034,.105,.686)
  g.rotation.x=.454
})
agregar(tec,'Ventilador de escritorio','Se viene el calor y quiero mandar este ventilador chico por encomienda.','¿Me embalan este ventilador de mesa? Tiene una rejilla bien fina.',g=>{
  cil(g,bosque,0,-.942,0,.632,.131,.57,32)
  cil(g,aqua,0,-.882,0,.579,.097,.514,32)
  b(g,aqua,0,-.533,-.141,.211,.757,.218,.092)
  const h=sub(g,0,.198,0)
  h.rotation.x=-.168
  disco(h,bosque,0,0,-.311,.311,.502,.366)
  const ventilacion=dorso(h,-.564)
  ranuras(ventilacion,0,0,0,.393,5,.073,goma)
  aro(h,aqua,0,0,0,.812,.074,40)
  aro(h,metal,0,0,.187,.697,.018,36)
  aro(h,metal,0,0,.215,.437,.019,32)
  for(let i=0;i<4;i++){
    const k=sub(h,0,0,0,i*PI/2)
    curva(k,menta,[[-.043,.069],[-.147,.317],[-.246,.544],[-.182,.679],[.104,.693],[.259,.587],[.169,.188],[.03,.074]],-.052,.079,.013)
  }
  for(let i=0;i<16;i++){
    const k=sub(h,0,0,0,i*PI/8)
    linea(k,plata,[[.066,0,.251],[.664,0,.195],[.785,0,.126],[.813,0,.001]],.015)
  }
  disco(h,bosque,0,0,.139,.171,.264)
  disco(h,aqua,0,0,.275,.126,.048)
  for(let i=0;i<3;i++)cil(g,i===2?rojo:crema,-.133+i*.131,-.814,.282,.05,.082)
})
