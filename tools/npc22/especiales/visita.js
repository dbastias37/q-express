import * as T from 'three';
import {group,v,smooth} from '../forma.js';
import {object,mountParcel} from './objetos.js';
import {effects} from './efectos.js';

// La caja mediana tiene 45 × 32 × 27 cm. Se mantiene un margen para
// solapas y relleno. El pivote de la carga es el centro de su base.
export function crearArticulo({id,slot}){
 const part=object(id,slot),bundle=group(null,'Artículo'),item=group(bundle,'Apoyo');
 item.userData.medidas=v();
 mountParcel({item},part,id,slot);
 const bounds=new T.Box3().setFromObject(item,true),size=bounds.getSize(v()),center=bounds.getCenter(v());
 const k=Math.min(1,.36/size.x,.224/size.y,.238/size.z);
 item.scale.setScalar(k);
 item.position.set(-center.x*k,-bounds.min.y*k,-center.z*k);
 size.multiplyScalar(k);
 return {bundle,size,part}
}
export function montar(rig,e){
 const {bundle,size,part}=crearArticulo(e);
 rig.item.add(bundle);
 rig.item.userData.medidas.copy(size);
 rig.item.userData.pair=true;
 rig.especial=part;
 rig.pose({time:1.7,walk:0,own:1})
}
const gesto={
 ozzy:t=>[.16+.39*t,.02,0],salvador:t=>[.05,.02,.09+.15*t],jhon:t=>[.28*t,.015,0],
 edgar:t=>[0,.39,.05*t],miranda:t=>[0,.4+.07*t,0],
 beatrix:(t,i)=>[i===2?.25*t:0,i===2?.06:.31,0],ramona:t=>[.08*t,.19,0]
};
// La llegada al mesón se fecha en la simulación común. No reiniciar
// el gesto cuando se cambia de cámara, de jugador o de nivel de detalle.
export function actuar(rig,p,identidad){
 const part=rig.especial,{id,slot}=p.especial22;
 const t=p.prop22?p.elapsed22:-1,end=part.tri?4.1:2.4;
 const present=smooth((t-.18)/.64)*smooth((end-t)/.59);
 const reveal=part.tri?smooth((t-.58)/.81)*smooth((end-t-.21)/.94):0;
 part.animate?.(t>=0&&t<end?t:0);
 const talk=p.talk||0;
 const mood=p.mood?.[1]>.45?p.mood:gesto[id]?.(talk,slot)??[(['daria','mikasa','leon','morticia'].includes(id)?0:.24*talk),id==='daria'?.43:['leon','mikasa','artur'].includes(id)?.23:.02,0];
 const pose={...p,identidad,mood};
 if(p.prop22)Object.assign(pose,{manos:null,apoyo:null,carga:0,own:1,present,reveal});
 rig.pose(pose);
 if(part.tri){
   const tri=part.tri;
   tri.position.copy(part.origin);
   tri.scale.setScalar(1+.39*reveal);
   tri.rotation.y=reveal*(t-1.9)*1.42;
   if(reveal){
     const wrist=rig.sides[1].wrist.position;
     const pos=v(wrist.x,wrist.y+.177+Math.sin(t*6)*.013+.049*Math.sin(Math.PI*reveal),wrist.z+.072);
     tri.position.lerp(tri.parent.worldToLocal(rig.root.localToWorld(pos)),reveal)
   }
 }
}
// Motivo original del estudio. Tiempo relativo en segundos y alturas MIDI.
const beat=.131;
const fanfarria=[
 [0,60,3],[1,67,3],[2,76,3],[3,74,2],[5,79,4],[7,81,2],[9,86,6],
 [0,48,5],[5,53,4],[9,55,6],[9,71,6],[9,79,6]
].flatMap(([i,m,d])=>[[m,.55+i*beat,d*beat,'triangle',.154],[m+12,.56+i*beat,d*beat*.8,'sine',.043],[m,.7+i*beat,d*beat,'sine',.025]]);
export function notas({id,slot}){
 return id==='link'?fanfarria:effects[id+slot]?.notes||[]
}
