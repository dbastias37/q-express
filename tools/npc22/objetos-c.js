// Q-Express · Lecturas, regalos de las tiendas del frente, vestuario, juguetes y deportes.
import * as T from 'three';
import {v, group, form, cord, lock, ring, ball, box, mesh, TAU, PI, cos, sin, abs, sqrt} from './forma.js'
import {books} from './carga.js'

export const listaC=[]
const modelos=[]
function seccion(categoria){
  return (nombre,a,b,dibujar)=>{
    listaC.push({nombre,categoria,frases:[a,b]})
    modelos.push(dibujar)
  }
}
export function crearC(index){
  const g=group(null,listaC[index].nombre)
  modelos[index](g)
  return g
}

const tinta=0x202342, crema=0xfff2cb, blanco=0xfffcf1, coral=0xf04c40, sol=0xffb629,
  jade=0x0d9f96, menta=0x8befcc, rosa=0xff82ac, uva=0x7241bb, mar=0x1d60bb,
  cielo=0x5bc6ed, pino=0x125763, cuero=0xae522d, lena=0xeeb66d, gris=0xb6c6d7,
  ambos=[-1,1]
function pieza(g,x=0,y=0,z=0,rz=0,ry=0,rx=0){
  const p=group(g,'',x,y,z);p.rotation.set(rx,ry,rz);return p
}
function cil(g,c,x,y,z,r,h,rt=r,n=20){
  return mesh(g,new T.CylinderGeometry(rt,r,h,n),c,x,y,z)
}
function disco(g,c,x,y,z,r,d=.025,n=20){
  const o=cil(g,c,x,y,z,r,d,r,n);o.rotation.x=PI/2;return o
}
function aro(g,c,x,y,z,r,t,n=24){
  const o=ring(g,c,x,y,z,r,t,n);o.rotation.x=PI/2;return o
}
function palo(g,c,a,b,r,rt=r,n=10){
  const start=v(...a),end=v(...b),dir=end.clone().sub(start)
  const o=cil(g,c,...start.lerp(end,.5).toArray(),r,dir.length(),rt,n)
  o.quaternion.setFromUnitVectors(v(0,1,0),dir.normalize());return o
}
function placa(g,c,x,y,z,w,h,a=0,d=.012){
  const o=box(g,c,x,y,z,w,h,d);o.rotation.z=a;return o
}
function silueta(g,c,x,y,z,pts,d=.015,r=0){
  const contorno=new T.Shape(pts.map(([a,b])=>new T.Vector2(a,b)))
  const geo=new T.ExtrudeGeometry(contorno,{depth:d,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:1})
  return mesh(g,geo.translate(0,0,-d/2),c,x,y,z)
}
function estrella(g,c,x,y,z,r,n=5,k=.48){
  return silueta(g,c,x,y,z,Array.from({length:2*n},(_,i)=>{
    const a=PI*i/n,l=i%2?r*k:r;return [sin(a)*l,cos(a)*l]
  }),r*.15)
}
function corazon(g,c,x,y,z,r){
  return silueta(g,c,x,y,z,[[-1,.32],[-.88,.69],[-.56,.83],[-.28,.79],[0,.52],[.28,.79],[.56,.83],[.88,.69],[1,.32],[.94,.03],[.73,-.25],[0,-.91],[-.73,-.25],[-.94,.03]].map(([u,w])=>[r*u,r*w]),.12*r,.06*r)
}
function flor(g,c,x,y,z,r,centro=sol){
  for(let i=0;i<6;i++){
    const a=i*PI/3
    ball(g,c,x+sin(a)*r*.57,y+cos(a)*r*.57,z,r*.31,r*.47,r*.17,8).rotation.z=-a
  }
  ball(g,centro,x,y,z+r*.12,r*.37,r*.37,r*.19,10)
}
function ojos(g,x,y,z,r,c=tinta){
  for(const s of ambos){
    ball(g,c,x*s,y,z,r,r*1.13,r*.7,10)
    ball(g,blanco,x*s-r*.2,y+r*.32,z+r*.61,r*.3,r*.3,r*.16,8)
  }
}
function sonrisa(g,x,y,z,r,c=tinta){
  cord(g,c,[[x-r,y,z],[x-r*.56,y-r*.51,z],[x,y-r*.66,z],[x+r*.56,y-r*.51,z],[x+r,y,z]],r*.17,6)
}
function lineas(g,c,x,y,z,w,n=3,h=.022){
  for(let i=0;i<n;i++)placa(g,c,x,y-i*h*1.85,z,w*(i===n-1?.63:1),h)
}

// Libros. La cara principal de cada cubierta mira a +Z.
const lectura=seccion('Libros y revistas')
function tomo(g,c,w=1.03,h=1.4,d=.19,hojas=crema){
  box(g,hojas,-.011,0,0,w-.047,h-.05,d-.04,.012)
  for(const s of ambos)box(g,c,0,0,s*(d-.021)/2,w,h,.028,.012)
  box(g,c,-w/2+.027,0,0,.081,h,d+.012,.034)
  for(const s of ambos)box(g,0xe4c798,w/2-.035,0,s*d*.19,.004,h-.082,.005)
  const reverso=pieza(g,0,0,-d/2-.011,0,PI)
  const contraste=c===cielo||c===0xffd14d?tinta:crema
  lineas(reverso,contraste,0,h*.227,0,w*.623,5,.023)
  disco(reverso,contraste,0,h*.33,0,.073,.014,14)
  estrella(reverso,c,0,h*.33,.013,.051,4)
  placa(reverso,blanco,w*.223,-h*.333,0,.289,.126)
  for(let i=0;i<11;i++)placa(reverso,tinta,w*.223+.022*(i-5),-h*.333,.009,i%3?.009:.017,.084)
  return pieza(g,.022,0,d/2+.011)
}
lectura('Pila de libros',
  'Terminé los tres y ya me los están pidiendo de vuelta. ¿Los mandamos juntos?',
  'Van en orden de lectura. El amarillo de arriba se lee primero.',g=>{
  const lote=books(g)
  const lomo=lote.children[2],portada=pieza(lomo,0,.0302,0,0,0,-PI/2)
  disco(portada,coral,-.079,0,0,.054,.001)
  estrella(portada,crema,-.079,0,.001,.035,4)
  for(const [j,w] of [.102,.116,.074].entries())placa(portada,pino,.054,.029-.021*j,.001,w,.011,0,.001)
  placa(portada,pino,.054,-.041,.001,.067,.005,0,.001)
})
lectura('Manga del gato lunar',
  'En Para el que lee por fin encontré el tomo que faltaba. Va de regalo.',
  'Este manga se abre por el otro lado. Ojo con doblar la sobrecubierta.',g=>{
  const t=tomo(g,0x222949,.97,1.44,.215,blanco)
  disco(t,rosa,.035,.011,.005,.392)
  for(const s of ambos)silueta(t,tinta,0,0,.022,[[s*.032,.111],[s*.291,.295],[s*.262,-.04]])
  ball(t,tinta,0,-.053,.034,.286,.226,.032,20)
  for(const s of ambos){
    ball(t,sol,s*.106,-.02,.066,.061,.078,.012)
    ball(t,tinta,s*.106,-.021,.076,.026,.059,.009)
    for(let i=0;i<2;i++)placa(t,blanco,.286*s,-.088-i*.042,.062,.17,.011,s*(.06-.23*i))
    estrella(t,crema,s*.329,.28,.025,.055,4)
  }
  silueta(t,rosa,0,-.096,.068,[[-.033,0],[.033,0],[0,-.028]])
  const faja=pieza(t,0,-.4,.037,.104)
  placa(faja,coral,-.006,0,0,.859,.191)
  for(let i=0;i<5;i++)placa(faja,crema,(i-2)*.133,0,.01,.081,.119,-.22)
  for(let i=0;i<2;i++)ring(t,blanco,.308,.508+.057*i,.013,.032,.01,12)
  lineas(t,blanco,-.112,.561,.017,.489,2,.039)
  lineas(t,rosa,.005,-.593,.018,.383,2,.022)
})
lectura('Revista de crucigramas',
  '¿Me puede mandar los crucigramas con el lápiz? Los compré en Para el que lee.',
  'Resolví una sola pista en el bus. El resto del cuadernillo va en blanco.',g=>{
  const t=tomo(g,0xffd14d,1.1,1.44,.085)
  placa(t,coral,0,.521,0,.944,.231)
  lineas(t,blanco,0,.567,.015,.743,2,.051)
  placa(t,blanco,0,-.096,.005,.941,.943)
  for(let i=-4;i<=4;i++){
    placa(t,tinta,i*.108,-.096,.021,.009,.87)
    placa(t,tinta,0,-.096+i*.108,.022,.87,.009)
  }
  for(const [i,j] of [[-3,3],[-2,3],[2,3],[-1,2],[1,2],[3,2],[-3,1],[0,1],[-1,-1],[-2,-2],[2,-2],[-2,0],[1,0],[2,0],[0,-3]]){
    placa(t,tinta,(i+(i<0?-.5:.5))*.108,-.096+(j+.5)*.108,.024,.108,.108)
  }
  const lapiz=pieza(t,.284,-.083,.074,-.294)
  cil(lapiz,jade,0,0,0,.052,1.07,.052,6)
  cil(lapiz,lena,0,-.594,0,.008,.125,.052,6)
  cil(lapiz,tinta,0,-.658,0,0,.063,.024,6)
  cil(lapiz,gris,0,.542,0,.056,.107)
  cil(lapiz,rosa,0,.633,0,.051,.08)
})
lectura('Revista de surf',
  'En la página diez sale una foto de Pichilemu que saqué yo. ¿Me la envía?',
  'Conseguí la revista del campeonato. Mándemela sin enrollar, porfa.',g=>{
  const t=tomo(g,cielo,1.1,1.44,.077)
  disco(t,sol,-.171,.082,.004,.256)
  silueta(t,mar,0,0,.029,[[-.492,-.667],[.49,-.667],[.49,.23],[.32,.334],[.111,.314],[-.077,.188],[.082,.185],[.163,.04],[.069,-.123],[-.187,-.19],[-.492,-.082]])
  cord(t,blanco,[[-.49,-.094,.045],[-.214,-.194,.045],[.071,-.13,.045],[.164,.02,.045],[.087,.161,.045],[-.059,.191,.045]],.031)
  ball(t,coral,-.114,-.192,.081,.078,.432,.023).rotation.z=-.7
  placa(t,crema,-.114,-.192,.106,.013,.668,-.7)
  for(let i=0;i<5;i++)placa(t,blanco,(i-2)*.18,.495,.024,.138,.19,-.2)
  lineas(t,menta,.21,-.466,.051,.365,2,.041)
  placa(t,blanco,-.333,-.556,.05,.209,.093)
  for(let i=0;i<9;i++)placa(t,tinta,-.419+.02*i,-.556,.064,i%3?.009:.015,.074)
})
lectura('Cuento desplegable',
  'El castillo se levanta al abrir el cuento. ¿Lo cierra antes de embalarlo?',
  'Este libro trae un reino entero de papel. ¿Lo puede poner arriba de todo?',g=>{
  for(const s of ambos){
    const hoja=pieza(g,.41*s,0,0,.083*s)
    box(hoja,uva,0,0,0,.84,.059,1.03,.016)
    box(hoja,crema,0,.061,.014,.794,.092,.976,.02)
    box(hoja,0x98da6f,0,.113,-.088,.771,.022,.706)
    for(let i=0;i<2;i++)box(hoja,tinta,0,.114,.363+.038*i,.46-i*.12,.009,.012)
  }
  for(const [x,h,z] of [[-.37,.51,.044],[.37,.51,.044],[0,.711,-.122]]){
    cil(g,0xffcc80,x,h/2+.091,z,.126,h,.126,8)
    cil(g,coral,x,h+.236,z,.177,.29,0,8)
    box(g,tinta,x,h+.003,z+.124,.056,.102,.018,.007)
  }
  box(g,0xfca752,0,.284,.106,.616,.348,.075)
  for(let i=0;i<5;i++)box(g,lena,(i-2)*.122,.475,.106,.064,.082,.081)
  box(g,cuero,0,.209,.152,.209,.192,.02)
  disco(g,cuero,0,.301,.152,.105,.02)
  palo(g,tinta,[0,1.015,-.122],[0,1.228,-.122],.012)
  silueta(g,sol,0,1.214,-.122,[[0,0],[.246,-.064],[0,-.127]])
  for(const s of ambos)for(const [x,z,h] of [[.65,-.243,.327],[.591,.136,.271]]){
    cil(g,pino,s*x,h/2+.163,z,.105,h,0,8)
  }
})
lectura('Guía de aves de Chile',
  'Salió la nueva guía con el siete colores en la portada. Se la quiero mandar hoy.',
  'Dejé anotado dónde vimos cada ave. ¿Puede enviar el libro tal cual está?',g=>{
  const t=tomo(g,pino,1.06,1.39,.239)
  disco(t,crema,0,-.031,0,.418)
  placa(t,cuero,-.012,-.242,.031,.828,.032,.176)
  placa(t,mar,-.152,-.072,.041,.464,.107,.58)
  ball(t,sol,.011,-.009,.062,.226,.162,.026,18).rotation.z=.331
  ball(t,jade,-.056,.008,.098,.167,.094,.02).rotation.z=.433
  disco(t,tinta,.139,.126,.076,.133)
  silueta(t,coral,.143,.215,.101,[[-.113,-.035],[-.066,.074],[.048,.065],[.099,.009]])
  disco(t,blanco,.176,.145,.097,.038)
  disco(t,tinta,.179,.145,.119,.021)
  silueta(t,tinta,.261,.116,.072,[[0,-.03],[0,.036],[.112,.007]])
  for(const s of ambos)placa(t,tinta,.021+s*.054,-.179,.069,.019,.114,-.2)
  lineas(t,crema,0,.55,.011,.677,2,.043)
  lineas(t,menta,0,-.521,.014,.464,2,.026)
  for(let j=0;j<3;j++)placa(g,sol,.54,.24-.18*j,0,.096,.127,0,.052)
})
lectura('Recetario de pan amasado',
  'Van las recetas de la familia pasadas en limpio. Hasta la de las dobladitas.',
  '¿Me manda el recetario anillado? Tiene harina entre las hojas, eso sí.',g=>{
  const t=tomo(g,coral,1.18,1.26,.161)
  for(let j=0;j<7;j++)ring(g,tinta,-.592,.494-.164*j,0,.115,.023,14).rotation.x=PI/2
  placa(t,crema,.031,.004,.004,.819,1.064)
  for(const s of ambos)for(let i=0;i<2;i++)placa(t,coral,.031,(.456-.047*i)*s,.015,.653,.023)
  disco(t,0xffc26d,.032,-.076,.022,.275)
  ball(t,cuero,.032,-.078,.044,.304,.178,.028,20).rotation.z=.48
  for(let i=-1;i<=1;i++)placa(t,lena,.035+.094*i,-.066+.053*i,.074,.042,.178,.84)
  lineas(t,cuero,.031,.322,.031,.511,2,.043)
})
lectura('Diario con candado',
  'El diario va cerrado y la llave ya la mandé por otro lado.',
  'Este cuaderno tiene candado de verdad. ¿Se puede ir en un sobre acolchado?',g=>{
  const t=tomo(g,0xb479eb,.994,1.32,.235)
  box(g,rosa,.466,0,.003,.154,.251,.278,.039)
  placa(t,0x7c3c9a,.382,0,.051,.239,.218)
  corazon(t,rosa,-.091,.033,.014,.272)
  corazon(t,crema,-.091,.033,.055,.162)
  estrella(t,blanco,.274,.368,.017,.088,4)
  estrella(t,blanco,-.295,-.356,.021,.085,4)
  ring(t,tinta,.333,.073,.121,.094,.025,18)
  box(t,sol,.333,-.053,.129,.275,.227,.117,.032)
  disco(t,tinta,.333,-.024,.191,.044)
  placa(t,tinta,.333,-.079,.194,.043,.077)
  placa(t,rosa,-.246,-.68,-.133,.103,.304,0,.013)
})
lectura('Álbum de láminas',
  'Va el álbum completo. Me costó un montón dar con la última lámina brillante.',
  '¿Le puede poner una bolsita a las láminas repetidas? Van junto con el álbum.',g=>{
  const t=tomo(g,0x199f66,1.12,1.397,.128)
  for(const s of ambos)for(let i=-1;i<=1;i++){
    const p=pieza(t,s*.236,i*.375-.077,.029,0)
    placa(p,crema,0,0,0,.398,.325)
    placa(p,[mar,sol,coral,uva,jade,tinta][(s===1?3:0)+i+1],0,.014,.014,.348,.247)
    ball(p,[cuero,lena,0xf7a672][i+1],0,.027,.041,.071,.084,.016,10)
    ball(p,i<0?tinta:0x742d2b,.008,.089,.048,.075,.031,.021,10)
    ball(p,blanco,0,-.078,.04,.12,.039,.013,10)
    placa(p,tinta,0,-.136,.019,.172,.015)
  }
  lineas(t,blanco,0,.583,.016,.739,2,.044)
  const suelta=pieza(t,.221,-.253,.103,-.284)
  placa(suelta,sol,0,0,0,.408,.513)
  placa(suelta,tinta,0,0,.014,.363,.462)
  estrella(suelta,sol,0,.041,.036,.162)
  placa(suelta,blanco,0,-.151,.036,.189,.029)
})
lectura('Mapa de senderos',
  'Marqué en el mapa la ruta que hicimos en el sur. Va doblado por los pliegues.',
  'En Para el que lee tenían justo este mapa de la cordillera. ¿Me lo despacha?',g=>{
  for(let j=0;j<4;j++){
    const p=pieza(g,(j-1.5)*.407,0,0,0,j%2?.456:-.456,-.12)
    box(p,crema,0,0,0,.455,1.218,.027,.011)
    placa(p,0xb1d990,0,0,.017,.447,1.117)
    silueta(p,cielo,0,.3-.169*j,.029,[[-.223,.156],[.223,-.013],[.223,-.156],[-.223,.013]])
    const y=[-.31,-.262,-.363,.163][j]
    for(let k=0;k<2;k++){
      const x=-.091+.171*k
      silueta(p,pino,x,y,.047,[[-.119,0],[0,.244],[.121,0]])
      silueta(p,blanco,x,y,.059,[[-.053,.139],[0,.244],[.052,.139]])
    }
    if(j===2){
      disco(p,coral,.028,.16,.078,.13)
      silueta(p,coral,.028,.144,.078,[[-.12,-.031],[0,-.236],[.12,-.031]])
      disco(p,crema,.028,.165,.099,.064)
    }
    lineas(p,tinta,0,-.443,.04,.226,2,.018)
  }
})

// Regalos de Ocho y Dopamine Maxxing. Las etiquetas siguen la curvatura del envase.
const regalo=seccion('Regalos')
function envolver(p,radio,inclinacion=0){
    p.updateMatrixWorld()
    p.traverse(o=>{
      if(!o.isMesh)return
      const geo=o.geometry.applyMatrix4(o.matrixWorld),pos=geo.attributes.position
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
        const a=x/radio,r=radio+z+y*inclinacion
        pos.setXYZ(i,r*sin(a),y,r*cos(a))
      }
      geo.computeVertexNormals()
      geo.applyMatrix4(o.matrixWorld.clone().invert())
    })
}
function ocho(g,x,y,z,r,c){
  for(const s of ambos)ring(g,c,x,y+s*r*.85,z,r*(1-.052*s),r*.365,16)
}
regalo('Bebida de naranja',
  'Traje esta lata del Ocho de enfrente. ¿Puede ir con el resto del pedido?',
  'Es la bebida de naranja que ya casi no se ve. Quiero mandarla sin abollones.',g=>{
  form(g,gris,[[-.711,.002],[-.711,.324],[-.688,.355],[-.604,.391],[.581,.391],[.651,.343],[.69,.341],[.69,0]],28,1)
  cil(g,0xff7024,0,0,0,.397,1.191,.397,32)
  for(const s of ambos)aro(g,0xe8ebef,0,.689*s,0,.337,.023,30)
  cil(g,gris,0,.684,0,.314,.022)
  ball(g,0x71809a,0,.694,.121,.104,.008,.103)
  const anilla=aro(g,blanco,0,.712,-.076,.08,.026,18)
  anilla.scale.y=1.54
  const e=pieza(g)
  ocho(e,0,.073,.027,.147,crema)
  for(const s of ambos){
    ball(e,menta,s*.125,.41,.027,.111,.056,.022,10).rotation.z=s*.51
    for(let i=0;i<3;i++)disco(e,crema,s*(.317+i%2*.07),-.19+i*.213,.026,.039-i*.007,.018,10)
  }
  for(let i=0;i<2;i++)mesh(e,new T.BoxGeometry(i?.28:.452,.041,.012,10,1,1),crema,0,-.362-i*.076,.016)
  envolver(e,.397)
})
regalo('Jugo de manzana',
  '¿Me despacha este juguito del Ocho? La bombilla viene pegada al costado.',
  'Va una cajita de jugo de manzana de regalo. Revise que no se aplaste, porfa.',g=>{
  box(g,0x93d54a,0,-.154,0,.855,1.053,.723,.039)
  const envase=pieza(g,0,-.141,-.37,0,PI)
  placa(envase,crema,0,0,0,.57,.664)
  lineas(envase,pino,0,.23,.009,.401,4,.027)
  ocho(envase,0,-.128,.014,.077,pino)
  const techo=silueta(g,crema,0,.356,0,[[-.362,0],[.362,0],[.035,.267],[-.035,.267]],.84,.012)
  techo.rotation.y=PI/2
  box(g,pino,0,.648,0,.852,.136,.072,.019)
  placa(g,pino,0,-.152,.364,.717,.837)
  for(const s of ambos)ball(g,coral,.088*s,-.193,.389,.159,.208,.033).rotation.z=-.14*s
  placa(g,cuero,.005,.028,.403,.041,.178,-.252)
  ball(g,menta,.136,.075,.393,.11,.054,.03).rotation.z=.47
  ball(g,crema,-.133,-.111,.422,.026,.053,.017,10).rotation.z=-.52
  lineas(g,blanco,0,-.467,.394,.406,2,.023)
  ocho(g,-.251,.134,.389,.047,crema)
  box(g,crema,.429,-.145,.027,.041,.842,.169,.018)
  cord(g,blanco,[[.461,-.527,-.016],[.461,.196,-.016],[.461,.242,.064],[.461,-.071,.064]],.029)
})
regalo('Té con perlas de tapioca',
  'La tapa viene sellada de fábrica. Es el té con perlas que venden en Ocho.',
  'Pedí el té de taro sin hielo para el viaje. ¿Puede salir en el próximo reparto?',g=>{
  cil(g,0xcd9fea,0,-.113,0,.33,1.05,.453,28)
  aro(g,0xffdaef,0,-.609,0,.334,.025)
  for(let i=0;i<18;i++){
    const y=-.522+.059*(i%3)+.025*cos(i*5),a=i*TAU/18,r=.342+.107*(y+.51)
    ball(g,0x502d4c,r*sin(a),y,r*cos(a),.057,.062,.052,9)
  }
  cil(g,0xf6d3fb,0,.372,0,.453,.1,.463)
  ball(g,0xfff2d3,0,.383,0,.443,.275,.443,20)
  for(let j=0;j<12;j++)ball(g,blanco,.339*sin(TAU*j/12),.498,.339*cos(TAU*j/12),.108,.091,.108,9)
  aro(g,uva,0,.418,0,.479,.038)
  const tubo=pieza(g,.083,.726,0,-.264)
  cil(tubo,coral,0,0,0,.076,.692)
  cil(tubo,tinta,0,.347,0,.055,.006)
  for(let j=0;j<2;j++)cil(tubo,crema,0,.16+.091*j,0,.078,.048)
  const e=pieza(g,0,-.035,.389,0,0,.112)
  disco(e,uva,0,0,.007,.237,.076)
  ocho(e,0,.005,.047,.082,crema)
})
regalo('Helado de chocolate',
  'Al frente, en Ocho, vendían este helado con almendras. ¿Hacen envíos en frío?',
  'Es un helado de palito para regalar. Ojalá llegue antes de que quede puro palo.',g=>{
  box(g,lena,0,-.612,0,.159,.777,.097,.043)
  box(g,crema,0,.164,0,.765,1.205,.37,.161)
  box(g,0x6e3428,0,.346,0,.792,.891,.397,.173)
  for(const s of ambos)for(let i=-2;i<=2;i++){
    const h=.214+.113*cos(i*2.64)
    box(g,0x6e3428,.139*i,.049-h*.26,.128*s,.14,h+.182,.132,.059)
  }
  for(let j=0;j<13;j++){
    const x=.237*sin(j*2.45),y=.063+j*.048
    ball(g,j%2?lena:0xd99559,x,y,.191,.034,.068,.029,8).rotation.z=j*1.91
  }
  placa(g,cuero,0,-.803,.054,.053,.018)
})
regalo('Cucurucho de frutilla',
  '¿Alcanzo a mandar un helado del Ocho en el reparto de ahora?',
  'Es para celebrar. Elegí el cono de frutilla porque viene con una cereza.',g=>{
  cil(g,0xdb8d43,0,-.338,0,.046,.961,.377,20)
  for(let i=0;i<10;i++)for(const s of ambos){
    const puntos=Array.from({length:10},(_,k)=>{
      const t=k/9,a=TAU*i/10+t*s*1.67,r=.081+t*.283
      return [r*sin(a),-.716+t*.827,r*cos(a)]
    })
    cord(g,lena,puntos,.012,5,1)
  }
  aro(g,lena,0,.144,0,.359,.035)
  ball(g,rosa,0,.342,0,.441,.376,.441,20)
  for(let i=0;i<10;i++)ball(g,rosa,.338*sin(i*TAU/10),.213,.338*cos(i*TAU/10),.113,.116,.113,10)
  for(let i=0;i<14;i++){
    const a=i*2.4,b=.29+i%4*.237
    const p=pieza(g,.437*cos(b)*sin(a),.34+.376*sin(b),.437*cos(b)*cos(a),i*2.78,a,-b)
    box(p,[crema,jade,coral,uva][i%4],0,0,0,.088,.022,.032,.01)
  }
  ball(g,coral,.025,.757,0,.122,.114,.122)
  cord(g,pino,[[.018,.829,.006],[.063,.944,.01],[.154,1,.015]],.018)
})
regalo('Helado familiar',
  'Traigo un pote de helado de lúcuma. ¿Tienen caja térmica para el envío?',
  'En Ocho encontré el formato familiar. Con que llegue para el postre me basta.',g=>{
  form(g,0xffba40,[[-.391,0],[-.391,.526,.426],[-.353,.554,.452],[.338,.675,.54],[.339,.004]],32,1,.65)
  form(g,0x7e3543,[[.249,.67,.541],[.259,.721,.578],[.389,.723,.578],[.421,.673,.543],[.423,0]],32,1,.65)
  box(g,crema,0,.425,0,.871,.018,.618,.009)
  const tapa=pieza(g,0,.443,0,0,0,-PI/2)
  ocho(tapa,0,.012,0,.092,cuero)
  const p=pieza(g,0,-.022,.5,0,0,.138)
  ball(p,0x7e3543,0,0,.011,.444,.235,.054,20)
  ocho(p,-.163,.002,.064,.078,crema)
  lineas(p,crema,.124,.04,.068,.27,2,.045)
  for(const s of ambos)ball(g,pino,s*.478,.121,.456,.091,.047,.023,10).rotation.z=.61*s
})
regalo('Spinner de tres puntas',
  'Compré este spinner en Dopamine Maxxing. ¿Me lo envuelve para regalo?',
  'El rodamiento gira como un minuto entero. Va con los tres contrapesos puestos.',g=>{
  for(let j=0;j<3;j++){
    const p=pieza(g,0,0,0,j*TAU/3)
    box(p,uva,0,.24,0,.427,.475,.171,.084)
    disco(p,uva,0,.525,0,.301,.174,28)
    for(const s of ambos){
      disco(p,tinta,0,.525,.084*s,.224,.045)
      ring(p,gris,0,.525,.106*s,.185,.027,19)
      disco(p,menta,0,.525,.11*s,.122,.024)
      disco(p,jade,0,.525,.122*s,.073,.016)
    }
  }
  disco(g,uva,0,0,0,.326,.181)
  for(const s of ambos){
    disco(g,tinta,0,0,.094*s,.248,.048)
    disco(g,sol,0,0,.13*s,.206,.057)
    estrella(g,crema,0,0,.166*s,.129,4)
  }
})
regalo('Squishy de nube',
  '¿Me manda la nubecita de Dopamine Maxxing? La apreté todo el camino hasta acá.',
  'El squishy se infla de nuevo en un ratito. Puede ir en una cajita chica.',g=>{
  for(let i=0;i<4;i++){
    const banda=ring(g,[0xeb5984,sol,menta,0x57aeec][i],0,.162,-.058,.572-i*.099,.061,19,PI)
    banda.scale.y=1.03
  }
  box(g,0xffeefe,0,-.126,0,1.304,.565,.561,.254)
  for(const s of ambos){
    ball(g,blanco,s*.515,-.096,.026,.299,.297,.307,15)
    ball(g,blanco,s*.262,.048,.051,.313,.34,.313,15)
    ball(g,rosa,s*.337,-.136,.34,.094,.049,.031,12)
  }
  ball(g,blanco,0,-.11,.098,.504,.328,.312,19)
  ojos(g,.185,-.056,.388,.049);sonrisa(g,0,-.109,.413,.074)
  estrella(g,sol,-.582,.122,.315,.135)
})
regalo('Teclado fidget',
  'Son puras teclas para hacer clic. Me lo recomendaron en Dopamine Maxxing.',
  '¿Se puede enviar este llavero de teclas? No lleva pilas ni cables.',g=>{
  const p=pieza(g,0,0,0,-.125,0,-.352)
  box(p,uva,0,0,0,1.406,.906,.297,.109)
  box(p,tinta,0,0,.127,1.287,.799,.122,.059)
  for(let j=0;j<6;j++){
    const t=pieza(p,(j%3-1)*.409,(j<3?.5:-.5)*.39,.191)
    const tecla=pieza(t,0,0,0,0,0,PI/2)
    form(tecla,[rosa,sol,menta,cielo,0xb692ef,crema][j],[[0,.18],[.116,.154],[.133,.139],[.136,.001]],16,1,.34)
    if(j===0)corazon(t,crema,0,0,.14,.09)
    else if(j===4)estrella(t,blanco,0,0,.141,.094,4)
    else {
      const flecha=pieza(t,0,0,.148,[-1,0,-1,1,0,2][j]*PI/2)
      for(const s of ambos)placa(flecha,tinta,s*.041,.015,.001,.038,.13,s*.772)
    }
  }
  ring(p,gris,.72,.236,0,.102,.028,15).rotation.x=PI/2
  ring(p,gris,.923,.308,.017,.187,.031,23)
})

// Vestuario. Los perfiles del calzado avanzan en +Z, desde el talón a la punta.
const ropa=seccion('Calzado y ropa')
function par(g,angulo,sep=.334){
  return ambos.map(s=>pieza(g,s*sep,0,s*.102,0,angulo+s*.106))
}
function suela(g,c,y,h,rx=.268,rz=.61,z=0){
  return form(g,c,[[y,.003,.003,z],[y,rx*.92,rz*.965,z],[y+.024,rx,rz,z],[y+h-.019,rx,rz,z],[y+h,rx*.953,rz*.976,z],[y+h,.003,.003,z]],20,1,.766)
}
function cordones(g,c,n,y,z,paso,alto,ancho=.168){
  for(let i=0;i<n;i++){
    const u=y+i*alto,w=z-i*paso
    cord(g,c,[[-ancho,u-.078,w],[-ancho*.61,u-.009,w],[0,u+.013,w],[ancho*.63,u-.015,w],[ancho,u-.075,w]],.019,7,2)
    for(const s of ambos)ball(g,tinta,s*ancho,u-.076,w,.031,.031,.028,8)
  }
}
ropa('Zapatillas de lona',
  'Me quedaron chicas estas zapatillas. ¿Las puedo mandar de vuelta en la misma caja?',
  'Son las zapatillas del baile del sábado. Ojalá lleguen antes del ensayo.',g=>{
  for(const p of par(g,-.759)){
    suela(p,crema,-.149,.153)
    form(p,tinta,[[-.091,.269,.614],[-.062,.269,.614]],20,1,.76)
    form(p,coral,[[-.019,.247,.579],[.089,.244,.568],[.171,.22,.481,-.063],[.301,.222,.351,-.209],[.407,.215,.276,-.265],[.435,.171,.218,-.272],[.382,.156,.181,-.272]],20,2,.761)
    ball(p,tinta,0,.391,-.269,.174,.029,.218)
    ball(p,crema,0,.067,.431,.233,.122,.176,16)
    box(p,coral,0,.273,.056,.304,.372,.083,.039).rotation.x=-.642
    cordones(p,blanco,4,.208,.289,.081,.054)
    for(const s of ambos){
      const lado=pieza(p,s*.225,.217,-.277,0,s*PI/2)
      disco(lado,crema,0,0,0,.108,.025)
      estrella(lado,mar,0,0,.019,.079)
    }
  }
})
ropa('Botas de agua',
  'Dicen que allá llueve a cántaros. Quiero mandar estas botas de agua hoy.',
  'A las botas amarillas ya les saqué todo el barro. ¿Me las recibe así?',g=>{
  for(const p of par(g,-.723,.36)){
    suela(p,pino,-.111,.128)
    for(let j=0;j<6;j++)box(p,tinta,0,-.123,(j-2.5)*.181,.432-.042*abs(j-2.5),.053,.117,.016)
    form(p,sol,[[0,.247,.568],[.137,.248,.557],[.218,.237,.473,-.075],[.314,.234,.324,-.217],[.469,.229,.284,-.248],[.811,.264,.314,-.221],[1.036,.287,.322,-.21],[1.052,.238,.281,-.21],[.983,.224,.277,-.21]],20,2,.826)
    ball(p,0x673b2c,0,.996,-.21,.248,.032,.297)
    for(const y of [.856,.928,1.03]){
      const w=.276+(y-.847)*.122
      form(p,y>1?pino:crema,[[y-.027,w,.325,-.216],[y+.021,w+.007,.333,-.216]],20,1,.826)
    }
    for(const s of ambos){
      const lado=pieza(p,s*.247,.635,-.203,0,s*PI/2)
      flor(lado,blanco,0,0,.005,.123,coral)
    }
  }
})
ropa('Chalas de playa',
  'Estas chalas quedaron en la cabaña. ¿Me ayuda a devolverlas por encomienda?',
  'Creo que ya les saqué toda la arena a las chalas. Van las dos en esa bolsa.',g=>{
  for(const p of par(pieza(g,0,0,0,0,0,.58),-.22,.344)){
    suela(p,0x134e7b,-.096,.112,.294)
    suela(p,menta,-.043,.092,.298)
    for(let i=0;i<4;i++){
      const z=-.441+i*.138
      box(p,jade,0,.051,z,.337+i*.034,.015,.039,.006).rotation.y=-.171
    }
    for(const s of ambos)cord(p,coral,[[s*.257,.014,-.113],[s*.235,.133,.014],[s*.119,.183,.217],[0,.145,.317],[0,.045,.321]],.045,9)
    flor(pieza(p,0,.22,.249,0,0,-1.034),crema,0,0,0,.109,sol)
  }
})
ropa('Pantuflas de conejo',
  'Tejí estas pantuflas para un cumpleaños. ¿Se puede mandar el par en una bolsita?',
  'Les rellené las orejas con algodón para que no se doblen en el viaje.',g=>{
  for(const p of par(g,.038,.352)){
    suela(p,0xd7689c,-.128,.143,.298)
    ball(p,rosa,0,.067,-.051,.306,.138,.539,16)
    ball(p,0x99396b,0,.16,-.274,.186,.058,.268)
    ball(p,0xffc3d7,0,.189,.274,.311,.257,.364,18)
    for(const s of ambos){
      const oreja=pieza(p,s*.105,.462,.213,-s*.16,.009,-.39)
      ball(oreja,0xffc3d7,0,0,0,.081,.236,.082)
      ball(oreja,rosa,0,.031,.056,.049,.148,.035,10)
    }
    ojos(p,.103,.266,.596,.027)
    ball(p,coral,0,.224,.641,.046,.034,.02,9)
    for(const s of ambos)sonrisa(p,s*.036,.185,.637,.036)
  }
})
ropa('Botines de cuero',
  'Les cambié la suela a los botines. Ahora falta puro mandarlos de vuelta.',
  'Van dos botines café. Les puse papel adentro para que conserven la forma.',g=>{
  for(const p of par(g,-.882,.319)){
    box(p,tinta,0,-.164,-.346,.41,.181,.386,.041)
    suela(p,0x492531,-.129,.136)
    suela(p,lena,-.034,.062,.261)
    form(p,cuero,[[.014,.246,.581],[.111,.241,.583],[.184,.239,.465,-.093],[.271,.224,.34,-.182],[.399,.204,.284,-.234],[.613,.216,.241,-.273],[.65,.168,.189,-.277],[.618,.154,.183,-.277]],20,2,.72)
    ball(p,0x4f2c2c,0,.615,-.268,.17,.025,.197)
    box(p,0x6a3730,0,.648,-.499,.089,.194,.046,.022)
    for(const s of ambos){
      const t=pieza(p,s*.197,.388,-.267,.012,s*PI/2)
      box(t,0x603432,0,.021,0,.238,.407,.037,.018)
      for(let j=0;j<5;j++)placa(t,0x462537,(j-2)*.039,.016,.02,.012,.341)
      cord(t,lena,[[-.139,.215,0],[-.126,-.163,.01],[0,-.191,.019],[.126,-.166,.01],[.132,.21,0]],.009,5)
    }
    cord(p,0x68352d,[[-.211,.106,.347],[-.149,.178,.337],[0,.198,.314],[.149,.176,.337],[.21,.11,.345]],.012)
  }
})
ropa('Gorro con pompón',
  'Me sobró lana y le hice un pompón grandote al gorro. ¿Lo mandamos hoy?',
  'Ya empezó a helar en el sur. Quiero hacer llegar este gorrito luego.',g=>{
  form(g,0xd24756,[[-.512,.002],[-.5,.56,.492],[-.313,.584,.519],[.015,.552,.51],[.253,.463,.43],[.407,.294,.266],[.49,.001]],28,2)
  for(let j=0;j<18;j++){
    const a=j*TAU/18
    cord(g,0xf05a56,[[.573*sin(a),-.263,.515*cos(a)],[.551*sin(a),.019,.507*cos(a)],[.451*sin(a),.253,.421*cos(a)],[.275*sin(a),.414,.25*cos(a)],[0,.477,0]],.019,6)
  }
  form(g,0x9a2447,[[-.494,.532,.443],[-.526,.587,.519],[-.481,.624,.565],[-.232,.634,.565],[-.203,.543,.469]],28,2)
  for(const y of [-.445,-.266])form(g,crema,[[y-.017,.632,.568],[y+.018,.635,.569]],28,1)
  box(g,lena,0,-.351,.565,.208,.191,.036,.016)
  estrella(g,0x82293a,0,-.351,.591,.073,4)
  ball(g,crema,0,.571,0,.217,.233,.217,13)
  for(let i=0;i<9;i++){
    const a=2.4*i,y=(i-4)*.045,r=sqrt(.031-y*y*.85)
    ball(g,blanco,r*sin(a),.561+y,r*cos(a),.093,.099,.093,9)
  }
})
ropa('Jockey bordado',
  'Pillé el jockey perdido en el auto. ¿Hay alguna caja que le cuide la visera?',
  'Le bordé una estrella al jockey. Va de regalo para el paseo del curso.',g=>{
  form(g,mar,[[-.264,.579,.588],[-.108,.593,.604],[.147,.547,.57],[.328,.441,.427],[.462,.276,.24],[.508,0]],28,2)
  ball(g,tinta,0,-.259,0,.58,.043,.586,21)
  ball(g,coral,0,-.224,.68,.517,.061,.427,22).rotation.x=.1
  ball(g,coral,0,.495,0,.091,.061,.092)
  for(let i=0;i<6;i++){
    const a=TAU*(i+.5)/6
    cord(g,0x4c8be6,[[.585*sin(a),-.214,.59*cos(a)],[.564*sin(a),.101,.584*cos(a)],[.437*sin(a),.34,.419*cos(a)],[.238*sin(a),.471,.202*cos(a)],[0,.506,0]],.009,5)
    const p=pieza(g,.475*sin(a+.525),.286,.472*cos(a+.525),0,a+.525,-.54)
    disco(p,tinta,0,0,.008,.034,.019,10)
  }
  const p=pieza(g,0,.074,.581,0,0,-.232)
  disco(p,crema,0,0,0,.184,.061)
  estrella(p,coral,0,0,.039,.15)
})
ropa('Sombrero de paja',
  'Se quedó este sombrero después de la vendimia. ¿Lo podemos mandar sin aplastarlo?',
  'Va un sombrero tejido a mano. El ala es bien ancha, como para capear el sol.',g=>{
  form(g,0xe4a64f,[[-.132,.01],[-.091,.637,.584],[-.051,.874,.818],[-.004,.878,.822],[.023,.635,.589],[.032,.489,.456],[.377,.42,.382],[.446,.324,.292],[.435,.211,.19],[.362,.01]],32,2,1,(x,y,z)=>[x,y+.139*x*x,z])
  for(let j=0;j<4;j++){
    const r=.552+.082*j
    form(g,0xffd885,[[.034-j*.004,r-.012,(r-.012)*.935],[.035-j*.004,r+.012,(r+.012)*.937]],32,1,1,(x,y,z)=>[x,y+.138*x*x,z])
  }
  form(g,0xbc3c34,[[.052,.506,.473],[.19,.481,.433]],26,1)
  const p=pieza(g,.257,.144,.382,0,.57)
  for(const s of ambos)ball(p,coral,s*.104,0,0,.121,.092,.064).rotation.z=.284*s
  ball(p,sol,0,0,.05,.069,.069,.052)
})
ropa('Bufanda a rayas',
  '¿Puede ir esta bufanda en sobre? La hice larga para darle dos vueltas.',
  'El paquete lleva una bufanda tejida. Alcancé a ponerle los flecos anoche.',g=>{
  for(const s of ambos){
    const tira=pieza(g,s*.189,-.146,s>0?.112:-.066,.234*s)
    const largo=s>0?1.13:.873
    box(tira,pino,0,.491-largo/2,0,.412,largo,.154,.061)
    for(let i=0;i<4;i++)box(tira,[sol,crema,jade,menta][i],0,.596-largo+.085*i,0,.414,.052,.159,.021)
    for(let j=-3;j<=3;j++){
      const x=j*.055,y=.516-largo
      cord(tira,j%2?jade:pino,[[x,y,0],[x,y-.067,.009],[x+.037*sin(j),y-.181+.016*cos(j),0]],.022,6)
      ball(tira,jade,x,y-.095,0,.029,.041,.025,8)
    }
  }
  for(let i=0;i<2;i++){
    const nudo=pieza(g,0,.37+i*.152,.014,-.117+.202*i)
    aro(nudo,i?jade:pino,0,0,0,.397,.146).scale.y=.83
    aro(nudo,i?menta:sol,0,.017,0,.509,.026).scale.y=.91
  }
})
ropa('Mitones de lana',
  '¿Me recibe estos mitones? Los uní con una tira de lana para que no se pierdan.',
  'Tejí el par para el viaje a la nieve. Van a juego con la bufanda que ya mandé.',g=>{
  for(const s of ambos){
    const p=pieza(g,.378*s,0,0,-.223*s)
    ball(p,0x9145b2,0,.076,0,.267,.411,.171,18)
    ball(p,0x9145b2,-.236*s,-.024,.013,.112,.231,.104).rotation.z=.417*s
    box(p,0x733582,0,-.319,0,.441,.264,.304,.086)
    for(const y of [-.278,-.361])box(p,rosa,0,y,0,.45,.039,.315,.018)
    corazon(p,crema,0,.104,.166,.147)
  }
  cord(g,uva,[[-.321,-.385,-.058],[-.208,-.529,-.101],[.135,-.592,-.102],[.275,-.425,-.049]],.018)
})

// Prendas con puños, cuello y bolsillos independientes.
function chaqueta(g,c,manga,borde){
  form(g,c,[[-.669,.001],[-.65,.432,.165],[-.552,.473,.202],[-.183,.452,.186],[.332,.467,.188],[.48,.391,.176],[.551,.183,.127],[.524,.094,.089]],24,2,.56)
  box(g,borde,0,-.614,0,.922,.132,.411,.052)
  for(const s of ambos){
    lock(g,manga,[[s*.328,.327,0,.145,.166],[s*.447,.306,0,.161,.181],[s*.555,.109,-.018,.144,.167],[s*.589,-.147,.01,.14,.144],[s*.641,-.437,.06,.122,.126],[s*.641,-.449,.061,.001]],[0,0,1],14,3)
    const puno=pieza(g,s*.637,-.431,.066,s*.12)
    box(puno,borde,0,0,0,.25,.166,.287,.046)
  }
}
ropa('Polerón con capucha',
  'Mandé a estampar un polerón para la gira. ¿Me lo puede enviar doblado?',
  'Se quedó el polerón en el camarín. Revisé el bolsillo y está vacío.',g=>{
  chaqueta(g,jade,jade,pino)
  ball(g,jade,0,.507,-.063,.376,.343,.224,18)
  ball(g,pino,0,.614,.039,.29,.203,.114,16)
  cord(g,menta,[[-.114,.427,.178],[-.325,.609,.081],[-.215,.754,.084],[0,.81,.075],[.215,.754,.084],[.325,.609,.081],[.116,.427,.178]],.044,8,3)
  for(const s of ambos){
    cord(g,crema,[[s*.114,.427,.169],[s*.121,.287,.204],[s*.141,.158,.212]],.014)
    box(g,sol,s*.141,.15,.212,.036,.062,.034,.009)
  }
  silueta(g,0x137f7a,0,-.348,.196,[[-.315,-.144],[.315,-.144],[.293,-.029],[.224,.137],[-.224,.137],[-.293,-.029]],.027,.017)
  for(const s of ambos)placa(g,menta,.266*s,-.298,.23,.026,.212,.444*s)
  estrella(g,sol,0,.01,.214,.138,6,.65)
})
ropa('Jeans doblados',
  'No le acerté a la talla del pantalón. Va para cambio, con la etiqueta puesta.',
  'Estos jeans ya tienen la basta lista. ¿Los puede mandar de vuelta a la tienda?',g=>{
  const p=pieza(g,0,0,0,0,0,-.405)
  for(const s of ambos)box(p,s>0?0x456fad:0x243d78,0,s*.027,s*.097,1.092,1.248,.262,.086)
  box(p,mar,0,.542,.128,1.13,.201,.247,.043)
  for(const y of [.483,.607])placa(p,lena,0,y,.255,1.041,.016)
  for(let j=-1;j<=1;j++)box(p,0x547eb7,.422*j,.541,.261,.069,.226,.056,.018)
  box(p,cuero,.217,.544,.269,.264,.146,.026,.012)
  lineas(p,lena,.217,.567,.291,.151,2,.024)
  const bolsillo=pieza(p,-.068,-.045,.236,-.075)
  silueta(bolsillo,mar,0,0,.006,[[-.325,.314],[.325,.314],[.289,-.171],[0,-.298],[-.289,-.171]],.028,.008)
  cord(bolsillo,lena,[[-.299,.295,.034],[-.262,-.149,.034],[0,-.26,.034],[.262,-.149,.034],[.299,.295,.034]],.012,5,1)
  for(const s of ambos){
    disco(bolsillo,lena,.265*s,.239,.044,.026,.019,9)
    placa(bolsillo,lena,s*.125,.034,.041,.259,.018,.328*s)
    placa(p,lena,s*.475,-.057,.232,.013,1.006)
  }
  box(p,tinta,0,-.506,-.039,1.099,.168,.456,.052)
  placa(p,sol,0,-.501,.192,1.016,.018)
})
ropa('Chaqueta universitaria',
  'Juntamos plata para mandar la chaqueta del curso. ¿Cuánto sale el envío?',
  'Las insignias van cosidas a mano. ¿Puede ir la chaqueta con los broches cerrados?',g=>{
  chaqueta(g,0x972441,crema,0x771b40)
  ball(g,0x441730,0,.524,0,.19,.034,.128)
  const cuello=aro(g,0x771b40,0,.527,0,.221,.071);cuello.scale.y=.663
  const borde=aro(g,crema,0,.556,0,.273,.016);borde.scale.y=.714
  box(g,0xad2e47,0,-.071,.176,.085,1.121,.057,.024)
  for(let j=0;j<6;j++)disco(g,crema,0,.394-.191*j,.216,.034,.026,12)
  for(const s of ambos){
    placa(g,crema,.294*s,-.339,.199,.059,.316,.43*s)
    for(const y of [-.464,-.4])box(g,crema,s*.637,y,.071,.256,.024,.292,.011).rotation.z=s*.12
    for(const y of [-.639,-.588])placa(g,crema,.231*s,y,.207,.397,.019)
  }
  const parche=pieza(g,.241,.211,.188)
  silueta(parche,crema,0,0,0,[[-.137,.123],[.137,.123],[.118,-.055],[0,-.157],[-.118,-.055]],.032)
  estrella(parche,coral,0,0,.027,.101)
})
ropa('Vestido floreado',
  'Terminé de coser el vestido para la fiesta. ¿Lo manda con el lazo hacia arriba?',
  'El vestido de flores va de regalo. Le guardé un botón de repuesto en el doblez.',g=>{
  const color=0x385fbc
  form(g,color,[[-.683,0],[-.666,.653,.283],[-.542,.591,.263],[-.21,.418,.211],[.104,.269,.155],[.305,.348,.178],[.481,.361,.16],[.55,.284,.13],[.552,0]],30,2,.798,(x,y,z,a)=>[x,y,z+.036*Math.max(-y,0)*cos(a*10)])
  for(const s of ambos){
    ball(g,color,.369*s,.409,0,.18,.162,.146,16)
    ball(g,crema,.174*s,.511,.127,.168,.102,.051).rotation.z=.448*s
    ball(g,0xe64357,.124*s,.058,.163,.127,.088,.077).rotation.z=.313*s
    for(let i=0;i<3;i++){
      const y=-.135-.175*i,x=s*(.142+.211*(i%2))
      flor(g,i%2?rosa:crema,x,y,[.186,.19,.266][i],.082)
    }
    flor(g,crema,s*.191,.286,.171,.061)
  }
  box(g,coral,0,.066,0,.622,.113,.325,.053)
  ball(g,sol,0,.064,.214,.071)
  ball(g,tinta,0,.551,0,.141,.023,.095)
  form(g,crema,[[-.625,.675,.308],[-.593,.653,.299]],30,1,.798,(x,y,z,a)=>[x,y,z+.036*(-y)*cos(a*10)])
})
ropa('Calcetines a rayas',
  'Esta vez sí encontré los dos calcetines. ¿Me los despacha en el mismo sobre?',
  'Van unos calcetines de lana para el frío. Hice el talón doble para que duren.',g=>{
  for(const s of ambos){
    const p=pieza(g,s*.302,s*.024,-s*.071,-.066*s,-.891)
    lock(p,crema,[[0,.671,0,.184,.164],[0,.08,0,.181,.159],[0,-.188,.012,.183,.165],[0,-.272,.241,.169,.161],[0,-.309,.571,.149,.159],[0,-.311,.704,.002]],[1,0,0],16,3)
    for(let j=0;j<6;j++){
      const y=.607-.121*j
      form(p,[mar,mar,coral,sol,jade,mar][j],[[y-.044,.167,.197],[y+.054,.168,.191]],16,1)
    }
    cil(p,tinta,0,.661,0,.164,.012).scale.z=1.142
    ball(p,coral,0,-.218,-.043,.181,.184,.164)
    ball(p,coral,0,-.31,.61,.165,.149,.176)
  }
})
ropa('Jardinera de mezclilla',
  '¿Puede mandar esta jardinera? Le cosí una flor en el bolsillo.',
  'Ya arreglé los tirantes de la jardinera. ¿Alcanzará a llegar para el acto?',g=>{
  const azul=0x3374a1
  box(g,azul,0,.027,0,.923,.47,.381,.132)
  box(g,azul,0,.344,.017,.635,.532,.327,.08)
  for(const s of ambos){
    const p=pieza(g,.258*s,-.387,0,.115*s)
    box(p,azul,0,0,0,.442,.811,.389,.09)
    box(p,0x79bfd5,0,-.31,0,.47,.184,.427,.074)
    placa(p,crema,0,-.31,.214,.348,.013)
    box(g,0x4093bf,s*.177,.588,0,.127,.521,.259,.04).rotation.z=-.348*s
    disco(g,sol,.208*s,.528,.194,.052)
    placa(g,lena,.306*s,.065,.202,.171,.019,.57*s)
  }
  box(g,0x4196bb,0,.307,.187,.331,.256,.069,.031)
  flor(g,crema,0,.312,.227,.081)
  box(g,0x295581,0,-.026,0,.941,.099,.397,.034)
  for(const s of ambos)placa(g,lena,.219*s,-.027,.203,.062,.127)
})

// Peluches con cara bordada, la estatuilla de la muestra y juguetes de silueta propia.
const juego=seccion('Juguetes y peluches')
function rubor(g,x,y,z,r){
  for(const s of ambos)ball(g,0xff7393,s*x,y,z,r,r*.55,r*.36,10)
}
juego('Osito de peluche',
  'Este osito me acompañó hartos años. Ahora le toca viajar a una casa nueva.',
  'El oso lleva un lazo que hice con una cinta de regalo. ¿Lo puede cuidar?',g=>{
  const pelo=0xbd7442,claro=0xffd499
  ball(g,pelo,0,-.193,0,.383,.438,.339,18)
  ball(g,claro,0,-.213,.245,.253,.296,.127,14)
  ball(g,pelo,0,.344,0,.484,.408,.384,20)
  for(const s of ambos){
    ball(g,pelo,.359*s,.634,0,.183,.185,.147)
    ball(g,claro,.365*s,.646,.091,.119,.115,.06,12)
    ball(g,pelo,.359*s,-.174,.042,.151,.306,.162).rotation.z=.476*s
    ball(g,pelo,.29*s,-.478,.228,.204,.206,.241)
    ball(g,claro,.29*s,-.482,.427,.13,.124,.051,12)
    ball(g,coral,.099*s,-.01,.339,.136,.097,.076,12).rotation.z=.266*s
  }
  ball(g,0xb32b39,0,-.003,.382,.063)
  ojos(g,.183,.399,.353,.047)
  ball(g,claro,0,.266,.365,.18,.138,.112)
  ball(g,0x502d27,0,.316,.473,.071,.052,.034,12)
  for(const s of ambos)sonrisa(g,.044*s,.259,.473,.043)
  for(let j=0;j<3;j++)placa(g,cuero,0,-.163-j*.063,.377,.046,.011,.24)
})
juego('Ajolote de peluche',
  'Lo tejí mirando una foto de un ajolote. ¿Me lo envía con las aletitas hacia arriba?',
  'Este monito rosado es para una sorpresa. Se puede achicar un poco para que quepa.',g=>{
  const piel=0xffa8bd,branquia=0xe64978
  ball(g,piel,0,-.185,-.181,.372,.263,.527,18)
  lock(g,piel,[[0,-.214,-.422,.271,.177],[.36,-.17,-.638,.193,.129],[.557,-.057,-.788,.157,.095],[.627,.262,-.84,.002]],[0,1,0],12)
  ball(g,piel,0,.133,.144,.568,.383,.428,22)
  ball(g,0xffdcdf,0,-.167,.205,.24,.201,.189)
  for(const s of ambos){
    for(let j=-1;j<=1;j++){
      const a=pieza(g,s*(.583-.039*abs(j)),.167+j*.182,.067,s*j*.718)
      ball(a,branquia,0,0,0,.221,.081,.094,12)
      ball(a,rosa,.07*s,.018,.055,.117,.041,.051,9)
    }
    for(const z of [-.415,.107])ball(g,piel,.322*s,-.332,z,.129,.189,.157,12).rotation.z=.532*s
  }
  ojos(g,.232,.174,.533,.049)
  rubor(g,.312,.093,.487,.064)
  sonrisa(g,0,.113,.573,.102)
})
juego('Dinosaurio de felpa',
  'Va un dinosaurio de cuello largo. La cola se puede doblar para cerrar la caja.',
  'Este dinosaurio verde es el último que me quedaba por entregar esta semana.',g=>{
  const p=pieza(g,0,0,0,0,-.948)
  ball(p,0x44ae7b,0,-.237,0,.337,.318,.531,19)
  ball(p,0xc1ec88,0,-.307,.147,.284,.268,.407,16)
  lock(p,0x44ae7b,[[0,-.291,-.276,.283],[0,-.378,-.656,.147],[0,-.3,-.916,.068],[0,-.126,-1.06,.002]],[1,0,0],13)
  lock(p,0x44ae7b,[[0,-.243,.341,.264],[0,.057,.404,.194],[0,.327,.385,.153],[0,.539,.391,.176]],[1,0,0],13)
  for(let i=0;i<5;i++){
    const [y,z]=[[.443,.19],[.241,.172],[.029,.079],[.041,-.162],[-.073,-.379]][i]
    const a=pieza(p,0,y,z,0,0,-1.486+i*.464)
    ball(a,sol,0,0,0,.069,.131,.125,10)
  }
  for(const s of ambos)for(const z of [-.237,.249]){
    ball(p,0x44ae7b,s*.207,-.482,z,.134,.209,.148)
    ball(p,0xc1ec88,s*.207,-.621,z,.103,.081,.132,10)
  }
  const cabeza=pieza(p,0,.533,.483,0,.283)
  ball(cabeza,0x66c784,0,0,0,.286,.241,.326,18)
  ball(cabeza,0xcbec85,0,-.048,.194,.265,.148,.211,16)
  ojos(cabeza,.152,.088,.253,.042)
  for(const s of ambos)ball(cabeza,pino,.084*s,.016,.37,.022,.017,.015,9)
  sonrisa(cabeza,0,-.075,.403,.079)
})
seccion('Hogar y decoración')('Zorrito de cerámica',
  'Este zorrito va a una exposición. ¿Me ayuda a protegerle las orejas?',
  'Pinté la cola del zorro a mano. ¿Le puede poner algo blando alrededor?',g=>{
  const esmalte=0xe95524,barro=0xa43821,oscuro=0x462437,marfil=0xffedc6
  // Pie torneado con un filete dorado y cola recogida a un lado.
  form(g,pino,[[-.773,.001],[-.77,.501,.407],[-.744,.537,.449],[-.656,.537,.449],[-.626,.49,.401],[-.625,0]],32,1)
  form(g,sol,[[-.725,.541,.454],[-.698,.541,.454]],32,1)
  lock(g,esmalte,[[.027,-.449,-.203,.117],[.284,-.517,-.198,.16],[.474,-.406,-.162,.165],[.527,-.181,-.096,.132],[.502,-.066,-.068,.083]],[0,0,1],14,3)
  lock(g,marfil,[[.524,-.208,-.102,.114],[.526,-.151,-.08,.134],[.506,-.011,-.01,.102],[.448,.133,.087,.003]],[0,0,1],14,3)
  const p=pieza(g,-.059,0,0)
  form(p,esmalte,[[-.634,.169,.174],[-.566,.309,.284],[-.366,.309,.279],[-.128,.213,.226],[.07,.206,.197],[.11,.082,.07]],22,2)
  ball(p,marfil,0,-.223,.179,.184,.292,.105,16)
  for(const s of ambos){
    ball(p,barro,.237*s,-.475,-.016,.147,.17,.186,14)
    ball(p,esmalte,.144*s,-.343,.179,.087,.282,.101,14).rotation.z=-.107*s
    ball(p,oscuro,.113*s,-.577,.24,.1,.071,.113,12)
  }
  const cabeza=pieza(p,0,.313,0,.081,-.071)
  for(const s of ambos){
    const oreja=pieza(cabeza,.279*s,.255,-.043,-.257*s)
    form(oreja,esmalte,[[-.151,.166,.139],[.032,.173,.112],[.214,.084,.073],[.314,.009,.008]],16,2)
    form(oreja,oscuro,[[.183,.107,.084],[.297,.051,.043],[.342,.007,.006]],16,2)
    silueta(oreja,marfil,0,.001,.098,[[-.099,-.021],[0,.188],[.099,-.021]],.019,.019).rotation.x=-.239
  }
  form(cabeza,esmalte,[[-.295,0],[-.263,.198,.197],[-.136,.397,.308],[-.013,.47,.337],[.164,.38,.282],[.276,.227,.162],[.306,0]],26,3)
  for(const s of ambos){
    const mejilla=pieza(cabeza,s*.19,-.124,.209,.398*s,-.031*s)
    ball(mejilla,marfil,0,0,0,.23,.116,.119,16)
    ball(cabeza,marfil,s*.184,.133,.263,.042,.022,.026,10).rotation.z=-.32*s
  }
  ball(cabeza,marfil,0,-.135,.296,.139,.107,.14,15)
  ojos(cabeza,.157,.023,.319,.049,oscuro)
  ball(cabeza,oscuro,0,-.094,.424,.069,.052,.051,13)
  ball(cabeza,blanco,-.021,-.073,.466,.016,.011,.008,8)
  for(const s of ambos)sonrisa(cabeza,.043*s,-.148,.422,.042,oscuro)
  estrella(p,sol,0,-.211,.291,.072,4,.384)
})
juego('Llama de lana',
  'La compré en una feria en el norte. Quiero enviar esta llamita con su mantita.',
  'Es una llama de lana natural. ¿Le cabe una dedicatoria dentro del paquete?',g=>{
  const p=pieza(g,0,0,0,0,-.832)
  ball(p,crema,0,-.172,-.062,.298,.302,.518,18)
  ball(p,crema,0,.14,.308,.183,.441,.186,17)
  ball(p,blanco,0,-.016,-.558,.092,.16,.099,12).rotation.x=-.516
  for(const s of ambos){
    for(const z of [-.327,.216]){
      cil(p,crema,s*.161,-.454,z,.087,.447,.118,12)
      ball(p,0x6a4033,s*.161,-.666,z,.087,.069,.103,10)
    }
    const manta=pieza(p,.294*s,-.091,-.094,0,s*PI/2)
    box(manta,coral,0,0,0,.439,.378,.082,.04)
    for(const y of [-.102,.097])placa(manta,sol,0,y,.042,.402,.042)
    placa(manta,jade,0,0,.052,.133,.133,PI/4)
    for(let j=-2;j<=2;j++)ball(manta,j%2?jade:sol,.085*j,-.188,0,.041,.064,.044,8)
  }
  box(p,coral,0,.041,-.094,.625,.202,.438,.089)
  const rostro=pieza(p,0,.483,.326,0,.506)
  ball(rostro,crema,0,0,0,.268,.243,.243,18)
  for(const s of ambos){
    const oreja=pieza(rostro,.149*s,.225,0,-.254*s)
    ball(oreja,crema,0,0,0,.072,.162,.092,11)
    ball(oreja,rosa,0,.032,.057,.04,.091,.032,9)
  }
  ball(rostro,lena,0,-.056,.202,.142,.105,.094,12)
  ojos(rostro,.136,.029,.199,.033)
  ball(rostro,cuero,0,-.03,.287,.046,.033,.021,9)
  for(let j=-1;j<=1;j++)ball(rostro,blanco,j*.108,.166,.122,.088,.099,.091,9)
})
juego('Pulpito reversible',
  '¿Puede dejar el pulpo por el lado feliz para cuando abran la encomienda?',
  'Es reversible. Por dentro trae otra carita, pero así se ve más simpático.',g=>{
  for(let j=0;j<8;j++){
    const a=TAU*j/8+.391
    const tentaculo=pieza(g,.43*sin(a),-.208,.43*cos(a),0,a,.112)
    ball(tentaculo,0x724cc8,0,-.056,0,.194,.127,.283,13)
    ball(tentaculo,0xb999ff,0,.009,0,.202,.142,.269,13)
  }
  ball(g,0xb999ff,0,.046,0,.534,.509,.519,21)
  ojos(g,.212,.086,.471,.056)
  sonrisa(g,0,.049,.524,.099)
  rubor(g,.279,.005,.439,.073)
  estrella(pieza(g,-.287,.319,.348,0,-.579,-.537),sol,0,0,0,.093)
})
function ruedas(g,x,y,z,r,c=tinta){
  for(const s of ambos){
    const eje=pieza(g,s*x,y,z,0,s*PI/2)
    disco(eje,c,0,0,0,r,r*.675,18)
    disco(eje,crema,0,0,r*.334,r*.633,r*.127,16)
    disco(eje,coral,0,0,r*.429,r*.298,r*.134,12)
  }
}
juego('Avión biplano de madera',
  'El avión lo tallamos en el taller del barrio. ¿Puede viajar con la hélice puesta?',
  'Las dos alas del avioncito están recién pintadas. Póngale papel entre medio, porfa.',g=>{
  const p=pieza(g,0,0,0,0,-.856)
  const fuselaje=pieza(p,0,0,0,0,0,PI/2)
  form(fuselaje,coral,[[-.873,.01],[-.774,.065],[-.371,.124],[.112,.207],[.473,.188],[.548,.121],[.548,.001]],18,2)
  ball(p,tinta,0,.161,.028,.116,.06,.153)
  for(const y of [-.128,.293]){
    box(p,sol,0,y,.148,1.839,.079,.394,.039)
    for(const s of ambos)box(p,coral,.731*s,y,.148,.083,.084,.406,.037)
  }
  for(const s of ambos){
    for(const z of [.026,.277])palo(p,lena,[s*.59,-.112,z],[s*.649,.277,z],.027)
    palo(p,tinta,[s*.091,-.091,.116],[s*.207,-.343,.192],.023)
  }
  ruedas(p,.214,-.321,.194,.137)
  disco(p,tinta,0,.001,.513,.184,.169)
  disco(p,gris,0,0,.605,.104,.087)
  const helice=pieza(p,0,0,.664,-.713)
  for(const s of ambos)ball(helice,lena,0,s*.215,0,.073,.249,.035,12)
  ball(p,coral,0,0,.684,.093)
  ball(p,sol,0,.104,-.666,.041,.234,.146,12).rotation.x=-.37
  box(p,sol,0,.01,-.646,.672,.062,.204,.031)
})
juego('Locomotora de juguete',
  'Ya envié los vagones la semana pasada. Hoy le toca a la locomotora.',
  'El trencito es de madera. ¿Me despacha la máquina con todas sus ruedas?',g=>{
  const p=pieza(g,0,0,0,0,-.741)
  box(p,coral,0,-.251,0,.622,.136,1.349,.047)
  disco(p,jade,0,.027,.196,.259,.785,24)
  disco(p,sol,0,.027,.591,.261,.041)
  disco(p,tinta,0,.027,.614,.213,.036)
  disco(p,coral,0,.027,.638,.133,.061)
  disco(p,crema,0,.027,.68,.071,.055)
  box(p,mar,0,.138,-.391,.584,.661,.516,.047)
  for(const s of ambos){
    box(p,crema,.293*s,.236,-.393,.026,.303,.317,.012)
    box(p,tinta,.308*s,.236,-.393,.024,.245,.244,.012)
    palo(p,lena,[s*.339,-.399,-.354],[s*.339,-.401,.416],.037)
  }
  box(p,sol,0,.476,-.38,.737,.108,.652,.042)
  cil(p,0x364159,0,.404,.411,.079,.355,.156)
  cil(p,coral,0,.574,.411,.184,.094)
  cil(p,tinta,0,.625,.411,.127,.011)
  ball(p,sol,0,.278,.058,.11,.113,.11)
  for(let j=-1;j<=1;j++)ruedas(p,.304,-.39,.402*j,.18)
})
juego('Camión tolva',
  'Este camioncito ya dio mil vueltas por el patio. Lo quiero mandar de regalo.',
  'La tolva se levanta de verdad. ¿Me la deja abajo para cerrar la caja?',g=>{
  const p=pieza(g,0,0,0,0,-.681)
  box(p,tinta,0,-.166,.014,.617,.151,1.353,.043)
  box(p,sol,0,.069,.448,.664,.601,.471,.074)
  box(p,0x39799d,0,.163,.67,.556,.231,.047,.021)
  placa(p,cielo,.129,.173,.694,.039,.179,-.385)
  for(const s of ambos){
    box(p,0x39799d,.327*s,.172,.459,.025,.242,.312,.012)
    box(p,crema,s*.241,-.076,.69,.114,.087,.045,.021)
    const lateral=pieza(p,.359*s,.185,-.278,0,s*PI/2)
    box(lateral,coral,0,0,0,.925,.438,.068,.024)
    for(let j=-1;j<=1;j++)placa(lateral,0xff8a37,.264*j,0,.046,.069,.337,-.27*s,.036)
  }
  box(p,coral,0,.006,-.28,.688,.073,.918,.018)
  for(const z of [-.716,.15])box(p,coral,0,.191,z,.7,.433,.072,.019)
  box(p,sol,0,.377,.446,.714,.069,.549,.034)
  box(p,gris,0,-.193,.689,.764,.116,.142,.036)
  box(p,tinta,0,-.075,.689,.291,.081,.046,.017)
  for(const z of [-.489,-.087,.468])ruedas(p,.335,-.272,z,.186)
})
juego('Robot a cuerda',
  'Le di una vuelta a la cuerda y cruzó toda la mesa. ¿Lo podemos mandar quietito?',
  'Este robot es de colección. Me preocupa la antenita durante el viaje.',g=>{
  box(g,0x67bbca,0,.326,0,.784,.523,.423,.067)
  box(g,tinta,0,.341,.201,.661,.346,.063,.03)
  ojos(g,.148,.371,.232,.066,sol)
  for(let i=-2;i<=2;i++)placa(g,crema,i*.053,.251,.236,.031,.066)
  cil(g,tinta,0,.694,0,.024,.248)
  ball(g,coral,0,.831,0,.084)
  box(g,0x21799b,0,-.136,0,.56,.444,.389,.061)
  box(g,crema,0,-.119,.188,.383,.257,.083,.038)
  for(let j=-1;j<=1;j++)disco(g,[coral,sol,jade][j+1],.107*j,-.074,.239,.039)
  lineas(g,tinta,0,-.169,.241,.182,2,.017)
  for(const s of ambos){
    box(g,coral,.408*s,.32,0,.094,.215,.197,.04)
    for(let j=0;j<4;j++){
      cil(g,j%2?gris:tinta,.373*s,-.056*j,0,j%2?.082:.077,.061)
      cil(g,j%2?gris:tinta,.155*s,-.341-.065*j,0,j%2?.091:.086,.066)
    }
    ring(g,coral,.376*s,-.32,0,.103,.044,15,PI*1.483).rotation.z=-PI*.238
    box(g,coral,s*.159,-.584,.064,.273,.152,.393,.056)
  }
  palo(g,gris,[0,-.201,-.179],[0,-.201,-.393],.031)
  for(const s of ambos)ring(g,lena,.073*s,-.201,-.39,.071,.026,12)
})
juego('Patito de goma',
  'Este patito chilla si uno lo aprieta. Por si acaso suena en el camino.',
  'Traigo un pato amarillo de regalo para la hora del baño. ¿Puede ir en sobre?',g=>{
  const p=pieza(g,0,0,0,0,-.712)
  const amarillo=0xffcd22
  ball(p,amarillo,0,-.149,-.063,.473,.369,.614,21)
  ball(p,amarillo,0,.289,.202,.404,.404,.41,21)
  ball(p,amarillo,0,.014,-.548,.211,.11,.26,13).rotation.x=.541
  for(const s of ambos){
    ball(p,0xffaa22,s*.395,-.117,-.128,.124,.184,.338,14).rotation.x=.17
    const lado=pieza(p,s*.225,.342,.522,0,.573*s)
    ball(lado,tinta,0,0,0,.064,.071,.038,12)
    ball(lado,blanco,-.012,.021,.031,.019,.019,.012,9)
  }
  ball(p,0xde4423,0,.184,.633,.197,.066,.184,15)
  ball(p,0xff761b,0,.232,.636,.212,.071,.197,15)
  for(const s of ambos)ball(p,cuero,.071*s,.291,.666,.018,.011,.026,8)
})
juego('Caballito balancín',
  'Restauré este caballito para que lo sigan usando. ¿Lo puede mandar bien afirmado?',
  'El caballito es de madera liviana. Lo único largo son los patines de abajo.',g=>{
  const p=pieza(g,0,0,0,0,-.832)
  for(const s of ambos){
    const balancin=pieza(p,s*.186,-.454,0,0,s*PI/2)
    cord(balancin,cuero,[[-.866,.173,0],[-.684,.066,0],[0,-.044,0],[.684,.066,0],[.866,.173,0]],.055,9,4)
    for(const a of ambos)palo(p,lena,[.187*s,-.449,.41*a],[.137*s,-.024,.291*a],.068,.081)
    for(const k of ambos)ball(balancin,cuero,.866*k,.173,0,.057)
  }
  ball(p,lena,0,.02,0,.23,.206,.549,17)
  box(p,coral,0,.171,.019,.462,.139,.446,.068)
  lock(p,lena,[[0,.043,.304,.122],[0,.21,.369,.153],[0,.487,.459,.149]],[1,0,0],13)
  ball(p,lena,0,.501,.559,.162,.168,.274,17).rotation.x=.299
  for(const s of ambos){
    ball(p,lena,s*.087,.657,.484,.047,.098,.067,11).rotation.x=.388
    ball(p,tinta,s*.155,.546,.568,.024,.028,.032,9)
    palo(p,jade,[0,.389,.411],[s*.303,.389,.411],.029)
    ball(p,coral,s*.312,.389,.411,.055)
    estrella(pieza(p,.239*s,.151,0,0,s*PI/2),crema,0,0,0,.064)
  }
  for(let i=0;i<5;i++)ball(p,0x85432a,0,.314+i*.062,.224+i*.029,.105,.084,.107,10)
  lock(p,0x85432a,[[0,.096,-.418,.078],[0,.137,-.587,.092],[0,-.029,-.72,.101],[0,-.157,-.717,.003]],[1,0,0],10)
})
juego('Torre de argollas',
  'Conté dos veces las argollas antes de salir. Van las cinco más la base.',
  'Esta torre es para aprender los colores. ¿Puede envolverla ya armada?',g=>{
  form(g,lena,[[-.67,.003],[-.656,.49],[-.573,.581],[-.476,.522],[-.471,.002]],26,2)
  cil(g,cuero,0,.111,0,.096,1.198)
  for(let i=0;i<5;i++){
    const r=.449-i*.057,y=i*.211-.378
    const o=aro(g,[mar,jade,0x75bd35,sol,coral][i],0,y,0,r,.118)
    o.scale.z=.917
  }
  ball(g,crema,0,.689,0,.188,.19,.189)
  ojos(g,.067,.721,.167,.028)
  sonrisa(g,0,.671,.192,.046)
  for(const s of ambos)ball(g,lena,.149*s,.827,0,.066,.071,.069,10)
})
juego('Cohete de juguete',
  '¿Le hacemos un viaje de prueba al cohete? Esta vez por tierra, eso sí.',
  'El cohete va para una maqueta del sistema solar. Cuídele la puntita, porfa.',g=>{
  form(g,crema,[[-.462,.175],[-.274,.273],[.108,.312],[.438,.207],[.52,.092]],26,3)
  form(g,coral,[[.392,.229],[.441,.218],[.673,.09],[.776,.006]],24,2)
  aro(g,sol,0,.402,0,.228,.019)
  for(let j=0;j<3;j++){
    const a=pieza(g,0,0,0,0,-.096-j*TAU/3)
    silueta(a,coral,0,0,0,[[.151,-.133],[.294,-.078],[.451,-.301],[.47,-.574],[.392,-.574],[.194,-.391]],.079,.022)
  }
  cil(g,mar,0,-.487,0,.222,.129,.164)
  cil(g,sol,0,-.632,0,0,.237,.164)
  disco(g,sol,0,.133,.307,.174,.056,24)
  disco(g,tinta,0,.133,.343,.132,.028,22)
  disco(g,cielo,0,.133,.366,.107,.025,22)
  ball(g,blanco,-.031,.164,.379,.023,.041,.012,10).rotation.z=-.46
  for(const s of ambos)disco(g,coral,s*.086,-.126,.307,.031,.016,12)
})
juego('Cubos del abecedario',
  '¿Me envía estos cubitos? Son las tres primeras letras que aprendimos en casa.',
  'Quiero mandar los bloques de madera del jardín infantil. Son tres piezas sueltas.',g=>{
  for(let j=0;j<3;j++){
    const p=pieza(g,[0,-.351,.351][j],j?-.314:.371,0,0,[-.143,.076,-.095][j])
    const c=[coral,mar,jade][j]
    box(p,lena,0,0,0,.683,.683,.683,.063)
    for(let i=0;i<4;i++){
      const cara=pieza(p,0,0,0,0,i*PI/2)
      box(cara,c,0,0,.337,.597,.597,.022,.011)
      if(i===1)estrella(cara,crema,0,0,.359,.212)
      else if(i>1)disco(cara,crema,0,0,.352,.161,.019,16)
      else if(j===0){
        for(const s of ambos)placa(cara,crema,.084*s,0,.357,.081,.424,.374*s)
        placa(cara,crema,0,-.066,.358,.176,.066)
      }else if(j===1){
        placa(cara,crema,-.121,0,.368,.087,.424)
        for(const s of ambos){
          const arco=ring(cara,crema,.043,.088*s,.37,.088,.036,12,PI)
          arco.rotation.z=-PI/2
        }
        for(let k=-1;k<=1;k++)placa(cara,crema,-.036,k*.176,.368,.159,.069)
      }else ring(cara,crema,0,0,.359,.166,.046,19,1.571*PI).rotation.z=.214*PI
    }
    const tapa=pieza(p,0,.342,0,0,0,-PI/2)
    estrella(tapa,c,0,0,0,.183,4)
  }
})
juego('Velero en miniatura',
  'El velero tiene una base para que no se vuelque. ¿Lo puede mandar con ella?',
  'Lo hice a escala con madera de balsa. Ojalá llegue con las velas bien estiradas.',g=>{
  box(g,cuero,0,-.512,0,1.083,.09,.44,.039)
  for(const s of ambos)box(g,lena,.322*s,-.411,0,.084,.165,.234,.029)
  form(g,mar,[[-.391,.01],[-.354,.515,.17],[-.274,.646,.221],[-.081,.808,.279],[-.055,.75,.233],[-.053,0]],24,1,.65)
  form(g,crema,[[-.19,.723,.26],[-.138,.777,.281]],24,1,.648)
  cil(g,cuero,.049,.399,0,.021,1.052,.021,10)
  silueta(g,crema,0,0,0,[[-.617,.034],[.003,.034],[.003,.776]],.031)
  silueta(g,sol,0,0,0,[[.098,.064],[.566,.064],[.098,.667]],.03)
  silueta(g,coral,0,0,0,[[-.236,.856],[.04,.784],[.04,.91]],.021)
  estrella(g,coral,-.19,.236,.023,.121)
  palo(g,cuero,[-.666,.019,.02],[.611,.019,.02],.021)
  for(let j=-2;j<=2;j++)disco(g,sol,j*.204,-.234,.242-.01*j*j,.026,.047,10)
})

// Deportes. Los doce paneles negros del balón se obtienen truncando las aristas
// de un icosaedro y proyectando cada paño sobre la superficie esférica.
const deporte=seccion('Deportes')
function pentagonos(g){
  const esquinas=[],aurea=(1+sqrt(5))/2
  for(const s of ambos)for(const t of ambos)esquinas.push(v(0,s,t*aurea),v(s,t*aurea,0),v(t*aurea,0,s))
  const vert=[],ind=[]
  esquinas.forEach((centro,i)=>{
    const normal=centro.clone().normalize(),u=v(1,.2,.3).cross(normal).normalize(),w=normal.clone().cross(u)
    const cerca=esquinas.filter(e=>Math.abs(e.distanceTo(centro)-2)<.0001)
    const fase=o=>Math.atan2(o.dot(w),o.dot(u))
    cerca.sort((a,b)=>fase(a)-fase(b))
    const vertices=cerca.map(e=>centro.clone().lerp(e,1/3))
    for(let j=0;j<5;j++){
      if(esquinas.indexOf(cerca[j])>i){
        const extremos=[vertices[j],centro.clone().lerp(cerca[j],2/3)]
        cord(g,0x65738b,Array.from({length:6},(_,k)=>extremos[0].clone().lerp(extremos[1],k/5).setLength(.547).toArray()),.008,5,1)
      }
      const n=4
      for(let l=0;l<=n;l++){
        const fila=vert.length/3
        for(let m=0;m<=l;m++){
          const borde=vertices[j].clone().lerp(vertices[(j+1)%5],m/(l||1))
          vert.push(...centro.clone().lerp(borde,l/n).setLength(.556).toArray())
          const k=fila+m
          if(l<n)ind.push(k,k+l+1,k+l+2)
          if(m<l&&l<n)ind.push(k,k+l+2,k+1)
        }
      }
    }
  })
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vert,3))
  geo.setAttribute('normal',new T.Float32BufferAttribute(vert.map(u=>u/.556),3))
  geo.setIndex(ind);mesh(g,geo,tinta)
}
deporte('Pelota de fútbol',
  'Esta es la pelota de la final. Quedamos en mandársela al equipo que ganó.',
  'Traigo un balón para la escuela de fútbol. ¿Se puede mandar inflado?',g=>{
  const p=pieza(g,0,0,0,.193,.104,.316)
  ball(p,blanco,0,0,0,.549,.549,.549,31);pentagonos(p)
})
deporte('Balón de básquetbol',
  '¿Hay espacio para este balón? Es para el primer entrenamiento de básquet.',
  'La pelota naranja quedó en la cancha después del partido. Quiero devolverla.',g=>{
  const p=pieza(g,0,0,0,-.253,.088,-.239)
  ball(p,0xe26927,0,0,0,.552,.552,.552,31)
  aro(p,0x412935,0,0,0,.552,.014,38)
  ring(p,0x412935,0,0,0,.552,.014,38).rotation.y=PI/2
  for(const s of ambos){
    const puntos=Array.from({length:49},(_,j)=>{
      const a=j*TAU/48,x=.174+.224*cos(a)**2,r=sqrt(.552**2-x*x)
      return [x*s,r*sin(a),r*cos(a)]
    })
    cord(p,0x412935,puntos,.014,6,1)
  }
})
deporte('Pelota de rugby',
  'Volvió el campeonato de rugby y quiero mandar el balón al club antes del sábado.',
  'Es la pelota ovalada del entrenamiento. Le marqué el lado de la costura.',g=>{
  const p=pieza(g,0,0,0,.319,.024)
  const cueroBalon=0xae4929
  ball(p,cueroBalon,0,0,0,.863,.477,.477,30)
  for(const s of ambos){
    const franja=pieza(p,0,0,0,-PI/2)
    form(franja,crema,Array.from({length:5},(_,i)=>{
      const x=s*.521+(i-2)*.023
      return [x,.482*sqrt(1-(x/.863)**2)]
    }),24,1)
  }
  cord(p,0x662b28,Array.from({length:28},(_,i)=>{
    const a=i*TAU/27
    return [.864*cos(a),0,.477*sin(a)]
  }),.014,7)
  for(let j=-3;j<=3;j++){
    const x=.093*j,z=.484*sqrt(1-(x/.863)**2)
    cord(p,crema,[[x,-.087,z-.017],[x,0,z+.017],[x,.087,z-.017]],.018,7)
  }
})
function mango(g,c,alto=.431,r=.052){
  cil(g,c,0,-.471,0,r,alto,r,12)
  for(let j=1;j<=5;j++)cil(g,0x515d75,0,-.471+alto*(.5-j/6),0,r+.004,.014,r+.004,12).rotation.z=.18
  cil(g,coral,0,-.471-alto*.5,0,r*1.174,.056)
}
deporte('Raqueta de tenis',
  'Recién le cambié las cuerdas a la raqueta. Va con una pelota para estrenarla.',
  'Ya pasó el abierto del club. Necesito devolver esta raqueta prestada.',g=>{
  const p=pieza(g,0,0,0,-.458)
  ring(p,tinta,0,.343,0,.371,.044,30).scale.x=.823
  ring(p,0xc3ed43,0,.343,.018,.398,.016,30).scale.x=.823
  for(let i=-5;i<=5;i++){
    const factor=i/6,l=.369*sqrt(1-factor*factor)
    placa(p,0xc2d1de,.302*factor,.343,.004,.009,2*l)
    placa(p,gris,0,.343+.369*factor,-.004,1.64*l,.009)
  }
  for(const s of ambos)palo(p,tinta,[0,-.28,0],[s*.211,.056,0],.039,.028)
  mango(p,tinta)
  const pelota=pieza(g,.367,-.329,.066,-.355)
  ball(pelota,0xc9ec35,0,0,0,.165,.165,.165,18)
  for(const s of ambos)cord(pelota,blanco,Array.from({length:19},(_,i)=>{
    const a=i*TAU/18,x=.074+.055*cos(a)**2,r=sqrt(.165**2-x*x)
    return [s*x,r*cos(a),r*sin(a)]
  }),.008,6)
})
deporte('Paletas de ping-pong',
  'Les mandamos dos paletas de ping-pong para inaugurar la mesa nueva.',
  'La pelotita se pierde al tiro. ¿La puede guardar junto a las paletas?',g=>{
  for(const s of ambos){
    const p=pieza(g,.263*s,.044*s,-.127*s,s*.542)
    disco(p,lena,0,.195,0,.375,.102,28).scale.y=1.052
    for(const f of ambos)disco(p,s*f<0?coral:tinta,0,.201,.061*f,.362,.024,26).scale.y=1.038
    box(p,lena,0,-.372,0,.178,.542,.133,.047)
    box(p,cuero,0,-.38,0,.16,.541,.153,.041)
    placa(p,crema,0,-.391,.077,.038,.442)
  }
  ball(g,0xff9f32,0,.436,.227,.117,.117,.117,17)
})
deporte('Skate con ruedas verdes',
  'Lo armé el fin de semana. ¿El skate se puede mandar con las ruedas puestas?',
  'La tabla tiene un dibujo por debajo. Me gustaría que viaje envuelta en cartón.',g=>{
  const p=pieza(g,0,0,0,.431,0,.098)
  const tabla=pieza(p,0,0,0,0,0,-.337)
  box(tabla,lena,0,0,0,1.376,.463,.081,.039)
  box(tabla,uva,0,0,.042,1.335,.458,.025,.011)
  box(tabla,0x373245,0,0,-.043,1.335,.458,.025,.011)
  for(const s of ambos){
    const extremo=pieza(tabla,.65*s,0,.012,0,.221*s)
    disco(extremo,lena,0,0,0,.232,.08,22)
    disco(extremo,uva,0,0,.041,.226,.026,22)
    disco(extremo,0x373245,0,0,-.045,.227,.02,22)
    box(tabla,tinta,s*.493,0,.092,.18,.262,.093,.031)
    cil(tabla,gris,s*.493,0,.176,.046,.608)
    for(const y of [-.223,.223]){
      cil(tabla,0x85ed70,s*.493,y,.176,.116,.136)
      cil(tabla,tinta,s*.493,y*1.244,.176,.063,.049)
    }
  }
  estrella(tabla,coral,0,0,.071,.203,8,.63)
  estrella(tabla,crema,0,0,.091,.132,4)
  for(const s of ambos)for(let i=0;i<3;i++)placa(tabla,rosa,s*.279,(i-1)*.079,.063,.152-.053*abs(i-1),.028)
})
deporte('Patín de cuatro ruedas',
  'El otro patín llegó bien. Este se quedó en la pista y me lo encargaron por acá.',
  '¿Me recibe un patín suelto? Va para que le ajusten las ruedas de atrás.',g=>{
  const p=pieza(g,0,0,0,0,-.937)
  box(p,tinta,0,-.094,0,.388,.116,.934,.052)
  for(const z of [-.347,.343])ruedas(p,.206,-.191,z,.151,rosa)
  suela(p,0xc94979,-.067,.114)
  form(p,blanco,[[.037,.259,.581],[.144,.241,.567],[.221,.242,.456,-.101],[.321,.217,.332,-.212],[.483,.226,.266,-.267],[.689,.246,.273,-.275],[.716,.197,.224,-.275],[.66,.175,.186,-.275]],20,2,.717)
  ball(p,tinta,0,.667,-.282,.199,.061,.227)
  box(p,rosa,0,.393,.039,.239,.617,.102,.046).rotation.x=-.567
  cordones(p,uva,5,.266,.312,.069,.066,.142)
  for(const s of ambos){
    const lado=pieza(p,s*.227,.441,-.274,0,s*PI/2)
    disco(lado,menta,0,0,.009,.142,.029)
    estrella(lado,uva,0,0,.032,.105)
  }
  form(p,rosa,[[.633,.249,.281,-.275],[.689,.252,.282,-.275],[.703,.234,.273,-.275]],20,1,.717)
  palo(p,uva,[0,-.031,.446],[0,-.221,.649],.06,.091)
  ball(p,rosa,0,-.226,.65,.112,.072,.119)
})
deporte('Máscara de buceo',
  '¿Me manda la máscara y el tubo juntos? Quedaron en la mochila después de la playa.',
  'Antes de traer los lentes de buceo los enjuagué bien. Ya no tienen sal.',g=>{
  const p=pieza(g,-.101,-.148,0)
  for(const s of ambos){
    const ojo=pieza(p,.297*s,0,0,.076*s,.146*s)
    box(ojo,tinta,0,0,-.016,.608,.502,.256,.106)
    box(ojo,jade,0,0,.081,.577,.476,.159,.078)
    box(ojo,0x63c9e2,0,0,.149,.478,.356,.078,.039)
    placa(ojo,0xaceef3,-.092,.029,.192,.04,.237,-.415)
    placa(ojo,blanco,-.039,.056,.192,.016,.176,-.415)
    box(ojo,sol,.301*s,0,-.09,.1,.211,.189,.043)
  }
  silueta(p,tinta,0,-.159,.179,[[-.112,-.129],[.112,-.129],[.051,.129],[-.051,.129]],.134,.03)
  box(p,jade,0,.161,.135,.192,.102,.084,.039)
  cord(p,tinta,[[-.576,0,-.108],[-.526,0,-.504],[0,0,-.628],[.526,0,-.504],[.576,0,-.108]],.048)
  cord(p,0x19bdb8,[[.391,-.497,.016],[.561,-.58,.017],[.789,-.456,.017],[.742,.288,.017],[.841,.817,.017]],.066,10,5)
  const punta=pieza(p,.831,.754,.019,-.185)
  cil(punta,sol,0,0,0,.084,.229)
  cil(punta,tinta,0,.115,0,.066,.014)
  box(p,tinta,.384,-.478,.016,.187,.117,.211,.056)
})
deporte('Tabla de surf',
  'Se viene el campeonato y la tabla sigue acá. ¿Tienen espacio en el camión de hoy?',
  'Ya le saqué la pita a la tabla. Quiero proteger bien la punta para el viaje.',g=>{
  const p=pieza(g,0,0,0,-.537)
  form(p,0xffd54d,[[-.963,.001],[-.94,.17,.047],[-.733,.231,.064],[-.324,.292,.076],[.211,.296,.081],[.616,.222,.072],[.875,.111,.04],[.982,.005]],22,2)
  cord(p,coral,[[0,-.949,.024],[0,-.705,.065],[0,.218,.081],[0,.641,.072],[0,.963,.011]],.018,7,4)
  for(let i=0;i<3;i++){
    const y=-.447+i*.143
    for(const s of ambos)palo(p,[coral,crema,jade][i],[0,y,.081],[s*.271,y+.136,.019],.044,.046)
  }
  disco(p,coral,0,.471,.068,.143,.035)
  estrella(p,crema,0,.471,.094,.096,6)
  for(const s of ambos){
    const quilla=pieza(p,.113*s,-.67,-.054,0,PI/2)
    silueta(quilla,pino,0,0,0,[[0,.139],[.084,.087],[.146,-.088],[.111,-.081],[0,-.019]],.023)
  }
})
deporte('Volante de bádminton',
  'Me encargaron un volante de plumas para probar en el torneo de bádminton.',
  '¿Le encuentra una cajita angosta? Las plumas del volante se doblan fácil.',g=>{
  const p=pieza(g,0,0,0,.411)
  ball(p,blanco,0,-.457,0,.207,.224,.207,16)
  cil(p,crema,0,-.371,0,.208,.192,.208)
  cil(p,mar,0,-.306,0,.213,.074)
  for(let j=0;j<14;j++){
    const a=pieza(p,0,0,0,0,j*TAU/14)
    palo(a,0xe6c697,[0,-.292,.166],[0,.594,.478],.014,.01,6)
    const pluma=pieza(a,0,.316,.373,.043,.331,.344)
    silueta(pluma,j%2?0xfff9e8:0xe7f3ff,0,0,0,[[-.056,-.246],[.063,-.246],[.12,.216],[.064,.356],[-.029,.367],[-.106,.272]],.016,.007)
    placa(pluma,0xd4dce4,0,.018,.017,.011,.56)
  }
  for(const y of [-.153,-.051,.059])aro(p,0x97d43e,0,y,0,.271+.346*y,.015,21)
})
deporte('Monopatín',
  'Quiero mandar este scooter a la casa de la playa. Se le puede bajar el manubrio.',
  'El monopatín es de los que se impulsan con el pie. ¿Me lo reciben armado?',g=>{
  const p=pieza(g,0,0,0,0,-1.204)
  box(p,jade,0,-.491,-.074,.283,.079,1.121,.036)
  box(p,tinta,0,-.454,-.067,.239,.037,.816,.016)
  for(const z of [-.658,.529]){
    const eje=pieza(p,0,-.588,z,0,PI/2)
    disco(eje,tinta,0,0,0,.162,.086,24)
    for(const s of ambos){
      disco(eje,sol,0,0,s*.043,.118,.026,19)
      disco(eje,tinta,0,0,s*.062,.054,.031,16)
    }
  }
  for(const s of ambos){
    palo(p,jade,[s*.076,-.583,.526],[s*.076,-.264,.467],.029)
    palo(p,gris,[s*.078,-.581,-.664],[s*.078,-.477,-.492],.033)
  }
  palo(p,jade,[0,-.476,.229],[0,-.292,.469],.069)
  palo(p,gris,[0,-.326,.471],[0,.786,.349],.039)
  palo(p,jade,[0,-.309,.484],[0,.219,.408],.059)
  palo(p,tinta,[-.431,.753,.349],[.431,.753,.349],.032)
  for(const s of ambos)palo(p,coral,[s*.213,.753,.349],[s*.441,.753,.349],.052)
  ball(p,sol,0,.751,.349,.065)
})
deporte('Guante de béisbol',
  'Pillé este guante de zurdo y quiero mandarlo antes de la práctica de béisbol.',
  'La pelota va metida adentro del guante para que el cuero tome forma.',g=>{
  const p=pieza(g,0,0,0,-.084)
  ball(p,cuero,0,-.159,0,.494,.456,.213,17)
  ball(p,0x733526,0,-.024,.101,.376,.354,.149,16)
  for(let j=0;j<4;j++){
    const x=-.167+j*.197,y=[.285,.324,.283,.2][j]
    const dedo=pieza(p,x,y,0,.284-.234*j)
    ball(dedo,0xcc6e37,0,0,0,.139,.386,.156,14)
    cord(dedo,0xffbd74,[[.076,-.139,.091],[.089,.114,.118],[.069,.298,.059],[0,.347,.064],[-.071,.281,.077],[-.094,.116,.107]],.014,6)
    for(const h of [.158,.23])cord(dedo,0x66311c,[[-.114,h,.066],[0,h,.15-.179*h],[.115,h,.066]],.017,5)
  }
  ball(p,0xc8612b,-.478,.012,.044,.161,.384,.174).rotation.z=.532
  for(let j=0;j<3;j++)palo(p,0x884121,[-.551,.104+.082*j,.051],[-.154,.169+.09*j,.103],.043)
  box(p,0xd58042,0,-.453,.133,.694,.214,.239,.091)
  box(p,0x733526,0,-.464,.253,.359,.149,.035,.017)
  estrella(p,sol,0,-.464,.274,.063)
  const bola=pieza(p,-.073,-.007,.302,-.344)
  ball(bola,blanco,0,0,0,.242,.242,.242,19)
  for(const s of ambos){
    const puntos=Array.from({length:9},(_,j)=>{
      const y=(j-4)*.043,x=s*(.094+y*y*2.15),z=sqrt(.243**2-y*y-x*x)
      return [x,y,z]
    })
    cord(bola,coral,puntos,.008,6)
    for(const [x,y,z] of puntos)placa(bola,coral,x,y,z,.041,.012,.443*s)
  }
})
deporte('Medalla de la corrida',
  'Alguien se quedó sin medalla al cruzar la meta. ¿Podemos mandarle esta?',
  'Esta medalla es de mis primeros diez kilómetros. Quiero enviarla de recuerdo.',g=>{
  const oro=0xd58519
  for(const s of ambos){
    const cinta=pieza(g,.176*s,.334,.029*s,-.368*s)
    box(cinta,mar,0,0,0,.241,.969,.038,.014)
    placa(cinta,crema,-.066*s,0,.02,.059,.96)
    placa(cinta,coral,.049*s,0,.02,.077,.962)
  }
  ring(g,oro,0,-.096,0,.085,.027,18)
  disco(g,oro,0,-.432,0,.392,.105,34)
  disco(g,sol,0,-.432,.051,.374,.042,32)
  ring(g,0xffdb67,0,-.432,.078,.316,.021,27)
  const dorso=pieza(g,0,-.432,-.052,0,PI)
  ring(dorso,sol,0,0,0,.292,.021)
  estrella(dorso,crema,0,0,.007,.197,5)
  const uno=[[-.116,.086],[-.036,.168],[.054,.168],[.054,-.113],[.128,-.113],[.128,-.178],[-.116,-.178],[-.116,-.113],[-.036,-.113],[-.036,.057],[-.077,.019]]
  silueta(g,oro,0,-.44,.091,uno,.031,.006)
  silueta(g,crema,0,-.419,.126,uno,.021)
  for(const s of ambos)estrella(g,crema,s*.213,-.432,.097,.064)
})
deporte('Copa del campeonato',
  'La copa se quedó en la sede después de la premiación. Hay que mandarla al club.',
  '¿Puede envolver las dos asas del trofeo? Tiene que llegar entero para la foto.',g=>{
  const oro=0xe99223
  box(g,tinta,0,-.629,0,.841,.124,.623,.044)
  box(g,0x4b3041,0,-.463,0,.722,.256,.526,.048)
  box(g,sol,0,-.456,.263,.514,.157,.046,.021)
  lineas(g,0x7a4120,0,-.431,.291,.321,2,.027)
  form(g,sol,[[-.349,.305],[-.303,.324],[-.257,.196],[-.177,.108],[-.052,.107],[.024,.249],[.119,.342],[.334,.401],[.618,.439],[.626,.411],[.224,.31],[.181,.001]],30,2)
  aro(g,0xffe575,0,.607,0,.432,.037)
  aro(g,oro,0,-.128,0,.112,.029)
  for(const s of ambos){
    cord(g,oro,[[.384*s,.458,0],[.607*s,.499,0],[.669*s,.397,0],[.566*s,.208,0],[.321*s,.108,0]],.049,9,4)
  }
  const frente=pieza(g,0,.308,.389,0,0,.175)
  disco(frente,oro,0,0,0,.182,.052)
  estrella(frente,crema,0,0,.037,.139)
})
deporte('Casco de bicicleta',
  'El casco quedó colgando en el bicicletero. ¿Me lo puede despachar aparte?',
  'Va un casco nuevo para la cicletada del domingo. Trae la hebilla abrochada.',g=>{
  const p=pieza(g,0,0,0,0,-.571)
  form(p,tinta,[[-.134,.012],[-.129,.51,.633],[-.047,.531,.662],[.227,.414,.556],[.341,0]],28,2)
  form(p,0xf1562c,[[-.091,.504,.663],[.016,.548,.702],[.258,.48,.601],[.444,.299,.412],[.523,0]],30,3)
  for(const s of ambos){
    const lado=pieza(p,s*.449,.129,0,0,s*PI/2,-.32)
    for(let j=-1;j<=1;j++)ball(lado,tinta,j*.211,.036,.043-.022*j*j,.081,.152,.037,10).rotation.z=-.53*s
    const arriba=pieza(p,s*.209,.424,0,0,0,-.032)
    for(const z of [-.222,.212])ball(arriba,tinta,0,.022,z,.082,.047,.201,12).rotation.x=.86*z
    cord(p,tinta,[[s*.419,-.059,.279],[s*.367,-.306,.129],[s*.291,-.552,.071],[0,-.626,.014]],.029,7)
    palo(p,tinta,[s*.404,-.061,-.311],[s*.331,-.43,.103],.028)
  }
  box(p,sol,0,-.611,.023,.214,.127,.139,.031)
  ball(p,tinta,0,-.046,.594,.439,.046,.26,17).rotation.x=.075
  placa(p,crema,0,.091,.685,.174,.043)
})
