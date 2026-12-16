// El actor de la caja ya tiene su origen a 4 cm del costado y 6,5 cm del borde.
import {mano20} from './manosEstudio.js';
import {caja20} from './poses20.js';
export function guante(d){
  const rig=mano20({mirror:d<0});
  rig.update(caja20());
  return rig.root
}
