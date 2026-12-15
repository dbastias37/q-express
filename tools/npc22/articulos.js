import * as T from 'three';
import {group,v,pack} from './forma.js';
import {listaA,crearA} from './objetos-a.js';
import {listaB,crearB} from './objetos-b.js';
import {listaC,crearC} from './objetos-c.js';
export const articulos=[...listaA,...listaB,...listaC];
// Origen en el centro de la base. La escala uniforme conserva la proporción de cada artículo.
export function articulo(id,ancho=.38,alto=.30,fondo=.25){
  const g=group(null,articulos[id].nombre);
  const m=id<68?crearA(id):id<134?crearB(id-68):crearC(id-134);
  pack(m);
  const rect=new T.Box3().setFromObject(m,true),center=rect.getCenter(v()),size=rect.getSize(v());
  const k=Math.min(ancho/size.x,alto/size.y,fondo/size.z);
  const mount=group(g,'Ajuste');
  mount.add(m);mount.position.set(-center.x*k,-rect.min.y*k,-center.z*k);mount.scale.setScalar(k);
  g.userData.medidas=size.multiplyScalar(k);
  return g;
}
export function asignado(base,variante){
  const n=(base+variante*30)*37%200;
  return n===0?68:n===68?0:n===37?134:n===134?37:n
}
