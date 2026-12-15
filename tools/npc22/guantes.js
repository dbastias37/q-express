// Primera persona. El origen sigue en la palma y los dedos apuntan a -Z.
// El cartón empieza a 40 mm hacia dentro y termina a 65 mm hacia la cámara.
import {group,form,lock,cord,pack,tint} from './forma.js';

const tinta='#1f3649',goma='#152938',refuerzo='#2d495e',hilo='#668498';
const petroleo='#103b46',oro='#ffba39';

export function guante(d){
  const g=group(null,'Guante'+d);
  // Una sola superficie desde los nudillos hasta la bocamanga. Cada sección
  // fija la profundidad, ambos radios y el desplazamiento del centro.
  function tramo(color,filas){
    const perfil=filas.map(([z,w,h,y,x=0])=>[z,w,h,-y,d*x]);
    return form(g,color,perfil,20,2,.88,(x,z,y)=>[x,-y,z])
  }
  tramo(tinta,[
    [-.048,.001,.001,0,-.013],[-.042,.021,.046,0,-.012],
    [-.028,.031,.056,0,-.007],[-.008,.039,.059,0],
    [.016,.041,.057,-.002,.002],[.043,.042,.055,-.008,.004],
    [.065,.044,.052,-.014,.005],[.087,.052,.053,-.023,.004],
    [.106,.054,.055,-.029,.001],[.111,.052,.053,-.03],
    [.12,.057,.057,-.032],[.146,.061,.061,-.04],
    [.165,.063,.063,-.047],[.193,.063,.065,-.059],
    [.2,.048,.046,-.063],[.203,.002,.002,-.064]
  ]);

  // La yema se aplana en la cara de contacto. El meñique recoge la última
  // falange y el índice queda algo más abierto que los dos dedos centrales.
  for(let i=0;i<4;i++){
    const y=.038-.026*i,end=-[.103,.110,.104,.09][i];
    const h=[.0133,.0137,.013,.0119][i],dy=[.003,.001,-.001,-.002][i];
    const dedo=lock(g,tinta,[
      [0,y,-.012,.006,.006],[-d*.008,y,-.026,.023,h*1.21],
      [-d*.014,y,-.045,.022,h*1.06],[-d*.016,y,-.057,.021,h],
      [-d*.018,y+dy,end+.027,.021,h*1.02],[-d*.021,y+dy,end+.012,.0188,h*.94],
      [-d*.023,y+dy,end+.004,.014,h*.76],[-d*.023,y+dy,end,.0001,.0001]
    ],[0,1,0],12,2);
    tint(dedo,(c,x,_,z)=>d*x<-.029&&z<-.046?c.set(goma):c)
  }

  // El pulgar nace de la cara interna, sube por la esquina y descansa
  // transversalmente sobre el frente. El espejo cambia únicamente su lado.
  const pulgar=lock(g,tinta,[
    [.003*d,.003,.005,.008,.008],[-.009*d,.018,.023,.029,.028],
    [-.012*d,.033,.045,.025,.025],[-.015*d,.045,.064,.022,.023],
    [-.025*d,.053,.081,.021,.021],[-.046*d,.059,.087,.0195,.020],
    [-.065*d,.062,.086,.0195,.019],[-.078*d,.062,.086,.016,.016],
    [-.085*d,.061,.086,.01,.011],[-.088*d,.061,.086,.0001,.0001]
  ],[0,1,0],14,3);
  tint(pulgar,(c,x,_,z)=>d*x<-.043&&z<.078?c.set(goma):c);
  cord(g,refuerzo,[[-.015*d,.051,.031],[-.018*d,.064,.054],
    [-.032*d,.075,.079],[-.055*d,.08,.086],[-.073*d,.079,.086]],.0017,6);

  // Presilla, pespunte y banda de alta visibilidad sobre el puño.
  tramo(refuerzo,[
    [.117,.055,.055,-.031],[.121,.06,.06,-.032],[.129,.062,.062,-.034],
    [.14,.063,.063,-.038],[.143,.059,.059,-.039]
  ]);
  cord(g,hilo,[[-d*.052,-.001,.126],[-d*.031,.021,.126],
    [0,.028,.126],[d*.031,.021,.126],[d*.052,-.001,.126]],.0011,6);
  tramo(oro,[
    [.159,.06,.061,-.045],[.162,.066,.067,-.046],[.168,.067,.068,-.048],
    [.18,.067,.068,-.053],[.184,.066,.067,-.055],[.186,.061,.061,-.056]
  ]);
  // Inclinación del antebrazo y pliegue de la tela al asomar del guante.
  lock(g,petroleo,[
    [0,-.052,.162,.026,.027],[0,-.055,.182,.058,.059],
    [0,-.063,.202,.063,.064],[0,-.079,.225,.068,.069],
    [0,-.091,.24,.067,.068],[0,-.108,.257,.073,.076],
    [0,-.148,.287,.073,.079],[0,-.206,.37,.074,.079],
    [0,-.214,.382,.064,.067],[0,-.219,.389,.001,.001]
  ],[0,1,0],20,2);
  pack(g);
  return g
}
