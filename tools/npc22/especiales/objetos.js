import * as T from 'three';
import {group,pack,v} from '../forma.js';
import {carga1} from './cargas1.js';
import {carga2} from './cargas2.js';
import {discos} from './discos.js';
import {arte} from './arte.js';
import {atrezzo} from './atrezzo.js';
import {indie} from './indie.js';
import {effects} from './efectos.js';
const materials={
 ozzy:['fabric','leather','metal','glass'],salvador:['ceramic','wood','plastic','metal'],jhon:['wood','plastic','plastic','paper'],
 edgar:['ceramic','paper','metal','ceramic'],miranda:['leather','knit','paper','leather'],beatrix:['plastic','fabric','plastic','leather'],
 ramona:['leather','paper','plastic','fabric'],
 link:['wood','wood','wood','wood'],oli:['plastic','metal','paper','plastic'],charli:['plastic','plastic','paper','glass'],
 artur:['paper','glass','wood','leather'],leon:['ceramic','ceramic','ceramic','metal'],ash:['plastic','plastic','plastic','plastic'],
 monkey:['metal','metal','paper','wood'],daria:['plastic','paper','paper','plastic'],morticia:['metal','ceramic','leather','fabric'],mikasa:['knit','metal','leather','fabric']
};
export function object(id,i){
 const raw=carga1(id,i)||carga2(id,i)||discos(id,i)||arte(id,i)||atrezzo(id,i)||indie(id,i);
 if(!raw)throw new Error('Encomienda desconocida '+id+' / '+i);
 if(!['link','oli','charli','artur','leon'].includes(id))pack(raw);
 const bounds=new T.Box3().setFromObject(raw,true), size=bounds.getSize(v()),center=bounds.getCenter(v());
 // Dejar espacio para el despliegue y mantener la boca visible al entregar.
 const maxHeight=({'miranda2':.258,'ramona1':.229})[id+i]??(id==='link'?.325:.303);
 const k=Math.min((id==='link'?.46:.418)/size.x,maxHeight/size.y,.274/size.z);
 const g=group(null,'Objeto'), mount=group(g,'Ajuste');
 mount.scale.setScalar(k);
 mount.position.set(-center.x*k,-bounds.min.y*k,-center.z*k);
 mount.add(raw);
 const tri=raw.getObjectByName('Trifuerza');
 raw.traverse(m=>{if(m.isMesh)m.userData.kind=m.parent===tri?'metal':materials[id][i]});
 return {raw,g,size:size.multiplyScalar(k),tri,origin:tri?.position.clone(),animate:effects[id+i]?.setup(raw)};
}

// Apoyo rígido para piezas con una base irregular o muy angosta.
import {box} from '../forma.js';
export function mountParcel(rig,part,id,index){
 const needsBase=['ozzy0','jhon0','beatrix1','beatrix2','ramona0','ramona3','oli1','oli3','charli3','ash2','monkey0','monkey1','monkey2','daria3','morticia0','morticia1','morticia3','mikasa0','mikasa1','leon0','leon1','leon2'].includes(id+index);
 const {item}=rig;
 item.userData.medidas.copy(part.size);
 item.add(part.g);
 if(needsBase){
  const tray=group(item,'Soporte');
  const slot=id+index;
  const w=Math.max(.265,part.size.x+.014),d=slot==='mikasa0'?.203:Math.max(.145,part.size.z+.01);
  box(tray,'#123c47',0,.009,0,w,.018,d,.006);
  box(tray,'#c59056',0,.022,0,w*.985,.011,d*.98,.004);
  box(tray,'#ffb537',0,.009,d*.5,.062,.011,.002);
  // Los flecos caen por el frente de la tabla. El peso descansa en el pliegue inferior.
  if(slot==='mikasa0')tray.position.z=-.019;
  if(slot==='monkey0'){
   box(tray,'#164955',-.082,.064,-.048,.117,.077,.106,.012);
   box(tray,'#ffbf42',-.082,.085,-.048,.119,.009,.108,.003);
  }
  if(slot==='oli1'){
   box(tray,'#171d2b',-.051,.046,0,.091,.047,.08,.012);
   box(tray,'#dd3379',-.051,.06,0,.093,.009,.082,.004)
  }
  if(slot==='mikasa1'){
   box(tray,'#2f2332',0,.173,-.025,.198,.298,.025,.012);
   box(tray,'#715033',0,.179,-.041,.202,.308,.015,.006);
   box(tray,'#d9af5a',0,.318,-.009,.027,.009,.028,.004)
  }
  pack(tray);
  item.userData.medidas.x=w;part.offset=slot==='mikasa0'?-.058:.027;
  part.g.position.y=part.offset;
  part.tray=tray;
 }
}
