// Datos compartidos por la galería y el generador. No requieren un motor 3D.
// Nombre, estilo, altura, complexión, piel, cabello y color distintivo.
const personas=[
  ['Emilia','Casual',1,1,'ffb383','712f25','ffbc38'],
  ['Bruno','Cotelé',1.064,1.064,'bd704c','30232d','ec642f'],
  ['Josefa','Verano',.963,.939,'dc895a','4d2820','ffbd34'],
  ['Tomás','Verano',1.029,.968,'e9a56d','8e4922','ff6746'],
  ['Isidora','Chill',.945,1.041,'ffbc90','66395b','ffc487'],
  ['Vicente','Chill',.987,1.096,'a16442','291d26','a8df95'],
  ['Florencia','Grunge',1.035,.954,'f4ad84','4e202e','ee9c56'],
  ['Benjamín','Grunge',1.055,.924,'d08053','392725','e1be75'],
  ['Antonia','Rock',.985,.927,'b97050','2c202d','f44e54'],
  ['Joaquín','Rock',1.018,1.071,'ffd0a3','733526','edab47'],
  ['Martina','Metal',1.019,1.031,'eb986d','231f31','d4d9eb'],
  ['Matías','Metal',1.07,1.11,'9d5b3d','241c25','f35d45'],
  ['Catalina','Urbano',.979,1.082,'874935','291c2d','ffe245'],
  ['Diego','Urbano',1.025,.988,'df8d5f','302431','56dec7'],
  ['Francisca','Técnico',1.034,1.008,'eba878','483432','9ff456'],
  ['Nicolás','Técnico',1.043,1.065,'ab6749','271f23','ffa329'],
  ['Amparo','Gótico',.975,.9,'f7c39f','301f3c','d783ff'],
  ['Gabriel','Gótico',1.053,.946,'c47a58','211f30','e35188'],
  ['Trinidad','Escenario',1.024,.964,'ad6240','753451','ffcf46'],
  ['Cristóbal','Escenario',1.009,.936,'ffb284','593b76','44e7fc'],
  ['Sofía','Lector',.94,.974,'ffc599','a0572c','e68e57'],
  ['Alonso','Lector',.986,1.059,'d6885f','543028','ffc95d'],
  ['Valentina','Deportivo',1.041,.979,'d88550','462824','b9fa3f'],
  ['Lucas','Deportivo',1.067,1.079,'854632','271f25','fd8038'],
  ['Rayén','Andino',.958,1.054,'b16a46','291d24','f8c973'],
  ['Felipe','Andino',1.008,1.096,'e9a575','63382c','71d6cd'],
  ['Javiera','Skater',.998,1.012,'f5af82','82472b','eefe51'],
  ['Sebastián','Skater',.976,.987,'b66d4a','38212b','efa347'],
  ['Renata','Retro',.964,1.069,'fed2ab','ac4d24','ffe563'],
  ['Gaspar','Retro',1.058,.986,'c4754f','3b222c','f77d42']
];

// Tres gamas por tejido. Cada conjunto combina una prenda principal, un bajo,
// calzado y un color de acento. Los remates se calculan en sRGB.
const gamas={
  Casual:['138c88 344a68 f5a429','ec7255 335677 eab15c','497fb5 50345e 5acbb2'],
  Cotelé:['e78c2e 263745 13797a','ac593d 293c55 cd872c','347967 654734 b23d28'],
  Verano:['ef644b 197f89 ffe071','23bbb5 1d5470 ff682d','ffe16e 34778a ee6642'],
  Chill:['ac86d9 405875 e9a7e8','7cc3a2 435867 ffd296','ee9b92 655686 b4efd6'],
  Grunge:['a94c48 3c4453 342936','325963 24303e 913b35','aa783e 3d3741 543f38'],
  Rock:['31293b 303c57 a33438','a12f36 262734 342a34','34405d 282837 99393b'],
  Metal:['262335 343343 272435','322f38 212030 41394a','453040 272433 332b38'],
  Urbano:['7954c6 353454 f7ad39','247b68 303245 ddf158','e67334 26334a 6de3de'],
  Técnico:['295264 263645 667680','d76a29 334449 433842','37584e 242832 ccd454'],
  Gótico:['39274e 221d2e 332337','5c243f 261d2c 291e2f','282239 312238 523259'],
  Escenario:['e63f82 543669 ffcb50','2171b7 2f3266 ed54aa','7441bf 432656 50dede'],
  Lector:['a75635 614337 9a4d2b','457c65 59423a 7c4932','ba8638 4a5366 5d403b'],
  Deportivo:['1667c3 163455 e2ec5b','f45746 34365c aceffa','148770 233952 e8ab36'],
  Andino:['b54337 43405b ae6235','216f79 37384e a06b3b','d89041 373750 994f31'],
  Skater:['9676d8 3d4561 39315d','258d84 293953 fe904f','e69a36 42576b 354665'],
  Retro:['e08132 336875 9f432f','257e83 354571 d98837','bd5143 484570 309788']
};
// Colores complementarios para las últimas siete variaciones de cada línea.
const complementos={
  Casual:['5e9582','f9bd48','b24d86'],Cotelé:['7a5067','486a8c','ae7658'],
  Verano:['2287c1','cf568e','65a85d'],Chill:['80adce','c4a473','a7c16f'],
  Grunge:['563857','516438','8b5547'],Rock:['7b3b63','5b4839','222533'],
  Metal:['352034','4a4942','253646'],Urbano:['cc4469','3d5eab','beaa48'],
  Técnico:['55546f','1c8589','8e3d3c'],Gótico:['332b2f','352449','321a28'],
  Escenario:['e45837','279c8f','9539aa'],Lector:['813e59','455680','78733d'],
  Deportivo:['5b47c6','148ba3','e47e14'],Andino:['995178','446448','6b529e'],
  Skater:['3874a1','c05249','517945'],Retro:['aa3d64','699446','5062a1']
};
const hex=(a,b,t)=>'#'+[0,2,4].map(i=>Math.round((1-t)*parseInt(a.slice(i,i+2),16)+t*parseInt(b.slice(i,i+2),16)).toString(16).padStart(2,'0')).join('');
export function perfil(base,variante=0){
  const [nombre,estilo,alto,ancho,piel,pelo,acento]=personas[base];
  const hombre=!!(base%2),g=gamas[estilo],idx=base<2?0:base%2;
  const color=(idx+variante)%3,complemento=complementos[estilo][color];
  const [top,pants,shoe]=g[color].split(' '),[,bajo,calzado]=g[(color+2)%3].split(' ');
  const bloque=Math.floor(variante/3);
  const coat=hex(top,complemento,[0,1,.49,.77][bloque]);
  const pantalon=hex(pants,bajo,[0,.68,.28,1][bloque]);
  const colores={
    skin:'#'+piel,coat,rib:hex(coat.slice(1),'22172d',.38),
    pants:pantalon,jeans:hex(pantalon.slice(1),'f8eacf',.16),
    shoe:hex(shoe,calzado,[0,1,.31,.58][bloque]),seam:hex(coat.slice(1),'fff0d9',.28)
  };
  // Conservar exactamente los tonos de los dos primeros modelos.
  if(base<2&&!variante) Object.assign(colores,base===0
    ?{rib:'#0e696b',jeans:'#48607a',seam:'#267775'}
    :{rib:'#9d4924',jeans:'#344551',seam:'#a85528'});
  return {base,variante,hombre,piel:colores.skin,pelo:'#'+pelo,estilo,acento:'#'+acento,nombre,alto,ancho,colores};
}
export const bases=personas.map((_,i)=>perfil(i));
