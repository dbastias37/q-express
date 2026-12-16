// Carga en primera persona. La escena mueve las dos muñecas al recoger,
// transportar y soltar. El molde local se ajusta a la esquina del paquete.
import {group,pack} from './forma.js';
import {finger,palm,sleeve} from './manosEstudio.js';

export function guante(d){
  // El cartón empieza a 40 mm hacia dentro y termina a 65 mm hacia la cámara.
  const molde=group(null,'Esquina',-.040*d,0,.065);
  molde.scale.x=d;
  palm(molde,[[3.09,-4.22,4.43],[2.59,-3.65,3.78],[2.16,-1.9,2.11],
    [2.04,-.57,-.08],[2.03,-.24,-2.18],[2.11,0,-3.69],[2.17,.09,-4.76]],[0,1,.12],1.03,.94);
  sleeve(molde,[2.81,-3.9,3.86],[-.16,1.05,-.74],47,d<0);
  for(let j=0;j<4;j++){
    const y=2.82-j*1.91,t=j===3?.91:j===1?1.1:1;
    finger(molde,j)([[2.01,y,-2.69],[1.46,y+.28-.14*j,-5.51*t],
      [1.12,y+.38-.19*j,-7.73*t],[.92,y+.58-.27*j,-9.11*t]]);
  }
  finger(molde,4)([[2.31,-1.42,2.6],[.01,.56,2.76],[-2.43,2.39,1.65],
    [-4.38,3.72,1.075]],[.43,.81,.07]);

  // Consolidar sólo una vez, sin escalas negativas durante el juego.
  // La inversión de índices mantiene visibles las dos caras exteriores.
  const g=group(null,'Guante'+d),capas=new Map(),piezas=[];
  molde.updateMatrixWorld(true);
  molde.traverse(o=>{if(o.isMesh)piezas.push(o)});
  for(const o of piezas){
    const kind=o.userData.kind;
    if(!capas.has(kind))capas.set(kind,group(g,kind));
    o.geometry.applyMatrix4(o.matrixWorld);
    if(o.matrixWorld.determinant()<0){
      const idx=o.geometry.index.array;
      for(let j=0;j<idx.length;j+=3){
        const t=idx[j];idx[j]=idx[j+1];idx[j+1]=t
      }
    }
    o.position.set(0,0,0);o.quaternion.identity();o.scale.setScalar(1);
    capas.get(kind).add(o);
  }
  pack(g);
  for(const [kind,capa] of capas)for(const m of capa.children)m.userData.kind=kind;
  return g
}
