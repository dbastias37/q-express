// Colección de jardín, despensa, cocina, hogar, herramientas y oficios.
// Cada ficha lleva su constructor para poder usar la lista sin crear geometrías.
import * as T from 'three';
import {v,group,mesh,ball,box,ring,form,lock,cord,PI,TAU,sin,cos} from './forma.js';
import {plant} from './carga.js';

export const listaB=[];
const modelos=[];
function ficha(categoria,nombre,primera,segunda,modelo){
  listaB.push({nombre,categoria,frases:[primera,segunda]});
  modelos.push(modelo)
}
export function crearB(index){
  const g=group(null,listaB[index].nombre);
  modelos[index](g);
  return g
}

const crema='#fff1cd', nieve='#fffcf4', oro='#ffbd38', metal='#a5bec5', pizarra='#34475a',
  pino='#22795b', hoja='#80b742', tinta='#203950', petroleo='#107780', lacre='#df4639',
  mango='#e79a53', canela='#a15b32', tierra='#623930', azul='#2963ac', rosa='#fb817e';
const lados=[-1,1];
function vuelta(n,f){for(let i=0;i<n;i++){const a=TAU*i/n;f(sin(a),cos(a),a,i)}}
function pieza(g,x,y,z,rz=0,ry=0,rx=0){
  const p=group(g,'Detalle',x,y,z);
  p.rotation.set(rx,ry,rz,'YXZ');return p
}
function red(g,c,x,y,z,r,h,t=r,n=24){
  return mesh(g,new T.CylinderGeometry(t,r,h,n),c,x,y,z)
}
function disco(g,c,x,y,z,r,d=.05,n=24){
  const p=red(g,c,x,y,z,r,d,r,n);p.rotation.x=PI/2;return p
}
function aro(g,c,y,r,t=.025,n=24){
  const p=ring(g,c,0,y,0,r,t,n);p.rotation.x=PI/2;return p
}
function b(g,c,x,y,z,w,h=w,d=w,n=9){return ball(g,c,x,y,z,w,h,d,n)}
function barra(g,c,a,z,r,t=r,n=10){
  const u=v(...a),w=v(...z),m=u.clone().lerp(w,.5);
  const p=red(g,c,m.x,m.y,m.z,r,u.distanceTo(w),t,n);
  p.quaternion.setFromUnitVectors(v(0,1,0),w.sub(u).normalize());return p
}
// Perfiles dibujados sobre el frente del objeto y extruidos hacia +Z.
function perfil(g,c,x,y,z,pts,d=.035){
  const s=new T.Shape(pts.map(([u,w])=>new T.Vector2(u,w)));
  return mesh(g,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),c,x,y,z)
}
function flor(g,x,y,z,r,c,centro=oro,n=6){
  vuelta(n,(s,t,a)=>b(g,c,x+r*.59*s,y+r*.59*t,z,.28*r,.48*r,.13*r,8).rotation.z=-a);
  b(g,centro,x,y,z+r*.1,.35*r,.35*r,.19*r)
}
function tiesto(g,c,r,h,borde=crema){
  red(g,c,0,h/2,0,r*.74,h,r);
  red(g,borde,0,h*.9,0,r*1.05,.2*h,1.07*r);
  aro(g,c,h,r*1.02,.05*r);
  red(g,tierra,0,h*1.012,0,.965*r,.028*h)
}
const jardin='Jardín y plantas';
ficha(jardin,'Macetero con margaritas','Quiero mandar estas margaritas. Recién abrieron las tres.',
  '¿Podrían llevar el macetero derechito? La tierra está suelta.',g=>plant(g));

ficha(jardin,'Cactus en flor','¡Justo ahora que lo voy a mandar se llenó de flores!',
  'Le puse cartón alrededor para que las espinas no rompan la caja.',g=>{
  tiesto(g,petroleo,.58,.77,'#6ed3c2');
  aro(g,oro,.53,.545,.023);
  for(const [x,y,z,k,r,a] of [[0,1.2,0,.37,.6,.08],[-.43,1.64,.03,.25,.42,.5],[.42,1.47,.02,.26,.39,-.65],[.09,2,-.03,.23,.38,-.3]]){
    const p=pieza(g,x,y,z,a);
    b(p,k>.3?'#308960':'#56ae68',0,0,0,k,r,k*.61,14);
    for(const sg of lados)for(let j=-1;j<=1;j++)for(const d of lados){
      disco(p,'#ffe89b',d*k*.41,j*r*.55,sg*k*(j?.442:.558),.027,.036,7)
    }
    if(y>1.6)for(const d of [-1,0,1])
      b(p,d?'#e43e6d':'#ff8881',d*.067,r+.045,.015,.064,.12,.07).rotation.z=-d*.57;
  }
});
ficha(jardin,'Suculenta en maceta geométrica','Esta suculenta va en la maceta que pinté el domingo.',
  '¿Me ayudan a proteger las hojas? Se sueltan con cualquier topón.',g=>{
  red(g,'#ed8373',0,.32,0,.43,.64,.79,8);red(g,'#ffd0a0',0,.72,0,.79,.16,.71,8);
  red(g,tierra,0,.804,0,.66,.018,.66,8);
  for(let j=0;j<3;j++)vuelta(9-2*j,(s,t,a,i)=>{
    const p=pieza(g,0,.78+i*.004,0,0,a+.45*j),r=.99-.32*j,h=.29+.25*j;
    lock(p,['#2c8983','#57b69a','#97ce86'][j],[[0,0,0,.035],[0,h*.5,r*.56,.275-.057*j,.1],[0,h*.8,r*.85,.18-.04*j,.09],[0,h,r,.002]],[0,1,0],8,2)
  })
});
ficha(jardin,'Bonsái de pino','Llevo años dándole forma a este pino. Va por encomienda.',
  'Ojo con la ramita de la derecha, le costó harto crecer.',g=>{
  for(const x of lados)for(const z of lados)box(g,tinta,x*.51,.06,z*.27,.22,.12,.17,.03);
  form(g,'#386386',[[.09,0],[.09,.64,.36],[.15,.73,.4],[.43,.88,.5],[.47,.85,.49],[.47,0]],24,1,.44);
  box(g,'#7096b5',0,.46,0,1.81,.1,1.04,.05);
  box(g,tierra,0,.52,0,1.68,.079,.94,.04);
  lock(g,'#82503b',[[-.2,.47,0,.23],[-.1,.82,.01,.13],[.25,1.18,0,.11],[.13,1.51,.04,.08],[-.18,1.83,0,.04]]);
  for(const [x,y,z,r] of [[-.62,1.21,0,.42],[.7,1.57,-.07,.39],[.03,1.94,0,.54],[.34,1.18,.24,.28]]){
    cord(g,canela,[[.14,y-.35,0],[x*.85,y-.17,z],[x,y,z]],.056,7);
    for(const d of [-1,0,1])b(g,d===0?'#539640':'#31794c',x+d*r*.52,y+(d?0:r*.18),z+d*.09,r*.72,r*.45,r*.77,11)
  }
  b(g,hoja,.42,.56,.14,.28,.09,.2);b(g,metal,-.55,.59,.21,.14,.1,.084)
});
ficha(jardin,'Girasol en tarro','¿Me consiguen una caja alta para este girasol?',
  'Va con el tarro amarillo. Le hice hoyitos abajo para que drene.',g=>{
  red(g,oro,0,.4,0,.43,.8,.53);
  for(const y of [.04,.17,.64,.77])aro(g,'#df7a21',y,.43+y*.125,.024);
  red(g,tierra,0,.804,0,.49,.02);
  cord(g,pino,[[0,.8,0],[-.04,1.4,0],[.08,1.9,.03]],.052);
  for(const d of lados){
    const y=1.19-d*.14;
    lock(g,hoja,[[0,y,0,.03],[d*.4,y+.2,0,.23,.096],[d*.74,y+.13,0,.002]],[0,1,0]);
  }
  const p=pieza(g,.085,2,.065,0,.08,-.18);
  vuelta(15,(s,t,a,i)=>b(p,i%2?'#ffc719':'#ffa61a',.49*s,.49*t,0,.101,.28,.064,8).rotation.z=-a);
  b(p,tierra,0,0,0,.36,.36,.168,18);
  vuelta(12,(s,t)=>b(p,canela,.265*s,.265*t,.102,.038,.038,.03,6))
});
ficha(jardin,'Jardinera de hierbas','En esta jardinera van mis matitas de albahaca y menta.',
  'Les puse un letrerito para que sepan cuál es la menta.',g=>{
  box(g,canela,0,.35,0,2.19,.64,.88,.05);
  box(g,tierra,0,.678,0,2.06,.05,.76,.02);
  for(const d of lados){
    for(const y of [.2,.52])box(g,mango,0,y,d*.456,2.22,.302,.067,.025);
    for(const x of [-.93,.93]){
      box(g,'#f9c179',x,.35,d*.49,.17,.67,.082,.018);
      for(const y of [.15,.55])disco(g,tierra,x,y,d*.53,.034,.036,8)
    }
  }
  for(let j=0;j<6;j++){
    const x=-.825+j*.33,z=(j%2-.5)*.31,h=1.25+.2*sin(j*4);
    barra(g,pino,[x,.65,z],[x,h,z],.026);
    for(let i=0;i<5;i++){
      const p=pieza(g,x,h-.44+.104*i,z,0,i*2.4+j);
      b(p,[pino,hoja,'#42a950'][i%3],0,.1,.134,.117,.056,.22,8).rotation.x=-.6
    }
  }
  const p=pieza(g,.8,.69,.27,-.15);
  box(p,mango,0,.21,0,.066,.59,.03);box(p,crema,0,.54,0,.47,.23,.049,.024);
  for(const d of lados)b(p,pino,d*.055,.54,.026,.04,.09,.018).rotation.z=-d*.88
});
ficha(jardin,'Regadera','Vengo a enviar esta regadera para el huerto.',
  'La vacié bien antes de traerla. ¿Le pueden cubrir el pico?',g=>{
  const c='#31ada0';
  red(g,c,0,.56,0,.64,1.12,.56);aro(g,petroleo,.055,.65,.044);
  aro(g,petroleo,1.12,.553,.041);red(g,'#165460',0,1.126,0,.51,.026);
  cord(g,c,[[-.46,.96,0],[-1.03,.99,0],[-1.12,.54,0],[-.94,.24,0],[-.5,.24,0]],.078,10,4);
  cord(g,petroleo,[[-.46,1.06,0],[-.38,1.53,0],[.25,1.63,0],[.41,1.06,0]],.067,10,4);
  barra(g,c,[.39,.24,0],[1.44,1.29,0],.197,.072,18);
  barra(g,oro,[1.34,1.19,0],[1.53,1.38,0],.073,.26,18);
  barra(g,crema,[1.53,1.38,0],[1.58,1.43,0],.26,.26,18);
  vuelta(9,(s,t)=>b(g,tierra,1.58+s*.12,1.43-s*.12,t*.17,.027,.027,.027,6));
  flor(g,0,.6,.599,.27,crema)
});
ficha(jardin,'Rociador para plantas','¿Le envuelven la boquilla al rociador para que no se vaya a quebrar?',
  'Le cambié la gomita al rociador y quedó como nuevo.',g=>{
  form(g,'#87d7dc',[[0,0],[0,.48],[.08,.55],[.64,.53],[.94,.44],[1.19,.21],[1.57,.205],[1.58,0]],24,2,.75);
  for(const y of [1.24,1.35])aro(g,'#42a6af',y,.212,.024);
  red(g,petroleo,0,1.57,0,.264,.23);box(g,'#fef9e9',.13,1.82,0,1,.34,.44,.09);
  box(g,oro,.657,1.84,0,.21,.239,.341,.045);
  box(g,tinta,.762,1.84,0,.075,.16,.22,.035);
  lock(g,petroleo,[[.29,1.74,0,.08],[.35,1.52,0,.076],[.51,1.31,0,.05],[.56,1.28,0,.01]]);
  perfil(g,petroleo,0,.48,.495,[[0,.35],[.19,.058],[.205,-.074],[.14,-.17],[0,-.22],[-.137,-.17],[-.205,-.074],[-.19,.058]],.085);
  b(g,crema,-.082,.446,.585,.04,.071,.02)
});
ficha(jardin,'Casita para pájaros','Hice esta casita para colgarla en un patio. ¿Me la reciben?',
  'Cuiden el palito de la entrada, ahí se paran los chincoles.',g=>{
  perfil(g,'#f5b34b',0,0,-.51,[[-.66,0],[.66,0],[.66,1.1],[0,1.73],[-.66,1.1]],1.02);
  for(const x of [-.46,-.23,0,.23,.46])box(g,'#dc913f',x,.492,.518,.015,.984,.014);
  box(g,canela,0,.04,0,1.49,.13,1.18,.042);
  for(const d of lados)box(g,'#bc4735',d*.397,1.46,0,1.23,.156,1.32,.038).rotation.z=-d*.744;
  disco(g,tierra,0,.84,.534,.319);disco(g,'#252135',0,.84,.564,.271);
  ring(g,crema,0,.84,.593,.285,.046);
  disco(g,canela,0,.359,.738,.068,.46);disco(g,mango,0,.359,.982,.068);
  ring(g,pizarra,0,1.916,0,.118,.03,14)
});
ficha(jardin,'Carretilla de jardín','¿Cabe esta carretilla chica en la encomienda?',
  'Le ajusté la rueda antes de traerla. Así viaja en una pieza.',g=>{
  for(const d of lados){
    barra(g,mango,[-1.19,.38,d*.18],[1.56,1.08,d*.52],.069);
    barra(g,pino,[1.16,.98,d*.47],[1.58,1.09,d*.522],.096);
    cord(g,pizarra,[[.02,.69,d*.36],[.08,.08,d*.36],[.58,.08,d*.36],[.53,.81,d*.36]],.057);
  }
  disco(g,pizarra,-1.04,.39,0,.389,.25);ring(g,tinta,-1.04,.39,0,.283,.121);
  disco(g,metal,-1.04,.39,0,.214,.3);disco(g,lacre,-1.04,.39,0,.113,.39);
  disco(g,metal,-1.04,.39,0,.052,.6);
  const p=pieza(g,-.26,.77,0,.11);
  form(p,lacre,[[0,0],[0,.62,.42],[.17,.8,.48],[.68,1.1,.61],[.68,1,.53],[.11,.56,.36],[.11,0]],24,1,.49);
  form(p,'#ff8453',[[.65,1.1,.61],[.66,1.15,.64],[.74,1.15,.64],[.74,.99,.52],[.65,.985,.52]],24,1,.49)
});
ficha(jardin,'Helecho colgante','Necesito que este helecho llegue con sus cordeles.',
  'Le dejé el gancho puesto para que puedan colgarlo al tiro.',g=>{
  form(g,'#f6c68d',[[0,0],[.01,.19],[.18,.45],[.52,.61],[.61,.61],[.61,0]],24);
  aro(g,'#aa6237',.48,.605,.026);aro(g,crema,.58,.615,.048);
  red(g,tierra,0,.615,0,.57,.028);
  for(let i=0;i<11;i++){
    const r=.84+.15*sin(i*3.21),y=.21+.49*cos(i*2.37),p=pieza(g,0,.61,0,0,i*2.4);
    lock(p,[pino,'#4f9f48','#78c757'][i%3],[[0,0,.12,.025],[0,.42,.44,.138,.037],[0,.26+y*.6,r*.9,.138,.032],[0,y-.15,r,.013]],[0,1,0],7,3);
  }
  vuelta(3,(s,t)=>cord(g,canela,[[.07*s,.025,.07*t],[.367*s,.088,.367*t],[.566*s,.291,.566*t],[.66*s,.533,.66*t],[.635*s,.65,.635*t],[.074*s,1.92,.074*t],[0,2,0]],.029,6,1));
  b(g,canela,0,1.99,0,.096);ring(g,oro,0,2.179,0,.131,.034,14)
});

// Alimentos. Los dibujos y sellos de los envases también son volúmenes.
const despensa='Despensa';
function hojaDoble(p,x,y,z,s,c=pino){
  for(const d of lados)b(p,d>0?c:hoja,x+.48*d*s,y,z,.334*s,.72*s,.113*s).rotation.z=-d*1.01
}
function banda(g,col,x,y,z,w,h){return box(g,col,x,y,z,w,h,.018)}
function sello(g,c,x,y,z,r){
  disco(g,crema,x,y,z,r,.092);
  ring(g,c,x,y,z+.046,r*.905,.018,24)
}
function tapa(g,c,r,y,h,arriba,asas=0){
  red(g,c,0,y,0,r,h);
  aro(g,c,y+h*.43,r*.97,.039*r);
  aro(g,arriba,y+h*.5,r*.81,.027*r);
  if(asas)vuelta(asas,(s,t,a)=>box(g,arriba,r*s,y,r*t,.025,h*.7,.016).rotation.y=a)
}
function frutilla(g,x,y,z,k){
  const p=pieza(g,x,y,z,-.21);p.scale.setScalar(k);
  form(p,lacre,[[-.24,0],[-.15,.109,.035],[.052,.183,.054],[.148,.11,.037],[.135,0]],16);
  for(const d of [-1,0,1]){
    b(p,pino,.068*d,.136,.033,.038,.095,.022).rotation.z=-d*1.2;
    for(const j of [0,1])b(p,crema,d*(j?.062:.095),.037-j*.099,.053-.008*Math.abs(d),.014,.023,.008,6)
  }
}
ficha(despensa,'Mermelada de frutilla','Esta mermelada la hice con frutillas de la feria.',
  'Le até un pañito a la tapa. ¿Me mandan el frasco así?',g=>{
  form(g,'#bb223e',[[0,0],[0,.584],[.027,.637],[.106,.678],[1.03,.678],[1.12,.641],[1.207,.55],[1.4,.55],[1.4,0]],32,1);
  aro(g,'#8b1d3c',.081,.649,.035,32);
  red(g,'#ff9774',0,.598,0,.688,.572,.688,32);
  sello(g,lacre,0,.606,.669,.409);frutilla(g,0,.599,.724,1.38);
  form(g,'#ffdbb0',[[1.127,.75],[1.246,.614],[1.316,.631],[1.482,.672],[1.526,.61],[1.526,0]],56,1,1,
    (x,y,z,a,t)=>{const k=t<.16?.071*cos(a*14):0;return [x*(1+k),y+.51*k,z*(1+k)]});
  aro(g,lacre,1.27,.628,.034);
  for(const d of lados){
    const l=ring(g,lacre,d*.103,1.31,.686,.088,.024,13);
    l.scale.set(1.39,.62,1);l.rotation.z=.45*d;
    cord(g,lacre,[[0,1.27,.7],[.092*d,1.164,.791],[d*.124,1.047,.82]],.022)
  }
});
ficha(despensa,'Mermelada de mora','Junté las moras a mano y al fin pude mandar este frasquito.',
  'Va mermelada de mora. Dejé la receta pegada en la parte de atrás.',g=>{
  const col='#542650',dorado='#e7ae49';
  const p=pieza(g,0,0,0,0,PI/8);
  form(p,col,[[0,0],[0,.477],[.098,.603],[1.29,.603],[1.41,.454],[1.57,.454],[1.57,0]],8,1);
  tapa(g,dorado,.515,1.58,.22,crema,19);
  aro(g,'#814480',1.429,.456,.038);
  box(g,'#bc779d',0,.72,.55,.47,.83,.043,.02);box(g,crema,0,.72,.579,.407,.77,.021);
  for(const y of [.414,1.021])banda(g,dorado,0,y,.593,.31,.02);
  for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)
    b(g,['#623775','#452449','#804080'][(i+2*j)%3],(i-(2-j)/2)*.095,.766-j*.085,.606,.066,.068,.045);
  hojaDoble(g,0,.862,.611,.128);
  box(g,crema,0,.707,-.562,.38,.62,.04);
  for(let j=0;j<5;j++)banda(g,canela,0,.889-j*.071,-.588,.26-.03*(j%2),.018)
});
ficha(despensa,'Miel de ulmo','Traigo miel de ulmo del sur para mandar por encomienda.',
  '¿Le pueden poner algo blandito a este frasco de miel?',g=>{
  form(g,'#ee8915',[[0,0],[.005,.51],[.144,.66],[.86,.67],[1.18,.55],[1.39,.39],[1.415,0]],28);
  for(const [y,r] of [[.145,.642],[.285,.674],[1.012,.631],[1.142,.561]])
    aro(g,'#ffb01b',y,r,.055);
  tapa(g,canela,.476,1.434,.218,mango,12);
  disco(g,'#ffd456',0,.648,.675,.42,.136,6);
  disco(g,crema,0,.648,.745,.356,.028,6);
  const p=pieza(g,0,.641,.773,.29);
  for(const d of lados)b(p,'#87d5d6',d*.067,.123,0,.066,.112,.031).rotation.z=-d*.6;
  b(p,oro,0,0,.016,.193,.123,.062,16);
  for(const x of [-.075,.022])b(p,tierra,x,0,.031,.027,.119,.058);
  b(p,tierra,.154,0,.037,.093,.097,.066);
  b(p,nieve,.18,.018,.095,.014)
});
ficha(despensa,'Duraznos en conserva','En esta lata van duraznos para un kuchen.',
  '¿Llegará la conserva antes del domingo? Ese día hacen el kuchen.',g=>{
  red(g,'#46bfc8',0,.825,0,.64,1.65);
  for(const y of [.171,1.46])red(g,'#ffdf89',0,y,0,.646,.18);
  for(const y of [.048,1.6]){
    red(g,metal,0,y,0,.671,.108);
    aro(g,'#d9e9e9',y+.047,.65,.021)
  }
  aro(g,'#79949d',1.654,.49,.015);
  const a=aro(g,pizarra,1.68,.117,.041,15);a.position.z=.197;a.scale.set(1,1.52,1);
  disco(g,crema,0,.819,.638,.48,.072);
  for(const d of lados)b(g,d>0?'#ff9b37':'#ffb128',d*.098,.754,.682,.211,.242,.058,16).rotation.z=-d*.277;
  hojaDoble(g,-.028,1.04,.7,.22)
});
function bolsa(g,c,w,h){
  form(g,c,[[0,0],[0,w,.31],[.126,w*1.05,.38],[h*.72,w,.34],[h*.92,w,.045],[h,w,.035],[h,0]],24,1,.37);
  for(const d of lados){
    box(g,'#87472d',d*w*.85,.075,.33,.055,.14,.04).rotation.z=d*.5;
    box(g,canela,0,h-.115+d*.046,0,2.03*w,.079,.119,.015)
  }
}
ficha(despensa,'Café en grano','Quiero enviar este café en grano. Lo tostaron ayer.',
  '¿Se puede ir así el café? La bolsa está sellada.',g=>{
  bolsa(g,'#995437',.61,1.905);
  box(g,crema,0,.86,.376,.892,.862,.085,.042);
  banda(g,tierra,0,.56,.426,.62,.056);banda(g,canela,0,.648,.426,.41,.021);
  const p=pieza(g,0,.969,.434,-.53);
  b(p,'#5a312b',0,0,0,.167,.239,.064,16);
  cord(p,mango,[[.015,-.218,.025],[.032,-.104,.057],[0,0,.067],[-.032,.104,.058],[-.015,.218,.025]],.018);
  box(g,oro,0,1.788,.083,.59,.112,.051,.019)
});
ficha(despensa,'Lata de té de menta','Traigo una lata de té de menta para la hora de once.',
  'Ojalá no se abolle la lata. La van a usar de nuevo.',g=>{
  box(g,'#13827d',0,.704,0,1.196,1.408,.973,.135);
  for(const y of [.114,1.24])box(g,'#ffc966',0,y,0,1.211,.053,.986,.025);
  box(g,'#0c515e',0,1.451,0,1.27,.242,1.017,.094);
  red(g,'#b98736',0,1.601,0,.104,.1);b(g,oro,0,1.669,0,.17,.094,.17,14);
  sello(g,oro,0,.706,.497,.425);
  cord(g,pino,[[-.124,.434,.551],[0,.697,.554],[.095,.96,.552]],.018);
  for(let j=0;j<4;j++){
    const d=j%2?-1:1;
    b(g,d>0?hoja:pino,-.061+.041*j+d*.091,.59+j*.104,.559,.069,.133,.028).rotation.z=-d*.94
  }
});
ficha(despensa,'Caja de tallarines','Vengo a mandar estos tallarines. ¿Tendrán una caja larga?',
  'Van para una tallarinata y me pidieron que lleguen enteros.',g=>{
  box(g,'#2c518c',0,1.131,0,.923,2.262,.46,.022);
  box(g,'#152e50',0,.867,.24,.619,1.043,.032);
  for(let i=-5;i<6;i++)red(g,i%3?'#edb842':'#ffd373',i*.052,.864,.272,.025,1.021,.025,8);
  for(const y of [.17,2.11])banda(g,oro,0,y,.232,.921,.058);
  for(const y of [.36,1.378])banda(g,mango,0,y,.299,.615,.043);
  disco(g,crema,0,1.765,.239,.254);disco(g,'#c63b29',0,1.765,.27,.219);
  for(const d of lados)b(g,lacre,d*.05,1.735,.308,.09,.11,.029);
  hojaDoble(g,0,1.844,.323,.104)
});
ficha(despensa,'Aceite de oliva','¿Me embalan esta botella de aceite de oliva? El vidrio es delgadito.',
  'Mando aceite de la última cosecha. Le aseguré la tapa con cinta.',g=>{
  form(g,'#425836',[[0,0],[0,.33],[.071,.41],[1.43,.41],[1.604,.34],[1.756,.177],[2.2,.174],[2.2,0]],24,2,.76);
  red(g,'#b89139',0,2.174,0,.191,.367);
  for(const y of [2.025,2.283])aro(g,tierra,y,.188,.02);
  box(g,'#f9edb1',0,.808,.391,.571,.859,.089,.026);
  for(const y of [.455,1.158])banda(g,'#b38b20',0,y,.444,.475,.026);
  cord(g,canela,[[-.15,.639,.45],[0,.796,.457],[.155,1.078,.451]],.017,6);
  for(const d of lados){
    b(g,d>0?'#555e2d':'#888833',d*.087,.698+d*.029,.462,.079,.118,.056).rotation.z=-.52*d;
    b(g,pino,.08+d*.104,.939,.459,.054,.134,.028).rotation.z=-d*.932
  }
});
ficha(despensa,'Lata de galletas','Son galletitas de mantequilla. Las acomodé en dos capas.',
  '¿Me ayudan con esta lata? Me daría pena que llegaran puras migas.',g=>{
  const p=pieza(g,0,0,0,0,PI/10);
  red(p,'#c74045',0,.339,0,.932,.678,.932,10);
  red(p,'#8f2739',0,.717,0,.986,.182,.986,10);
  red(p,'#f3bd57',0,.804,0,.921,.069,.921,10);
  red(p,'#c22d36',0,.842,0,.878,.023,.878,10);
  aro(g,crema,.864,.73,.021);
  const t=pieza(g,0,.866,0,0,0,-PI/2);
  flor(t,0,0,0,.565,crema,oro,9);
  vuelta(10,(s,t,a,i)=>{
    const q=pieza(g,.891*s,.337,.891*t,0,a);
    disco(q,i%2?mango:'#f7cd7d',0,0,0,.203,.054,14);
    for(const [x,y] of [[.08,.043],[-.062,.075],[-.02,-.081]])disco(q,tierra,x,y,.033,.026,.024,6)
  })
});
ficha(despensa,'Mermelada de naranja','Esta mermelada va con tiritas de cáscara de naranja.',
  'Le puse doble sello al frasco para que no se salga la mermelada.',g=>{
  const col='#fa8021';
  form(g,col,[[0,0],[0,.53],[.148,.703],[.618,.723],[.798,.55],[.848,.55],[.849,0]],28);
  aro(g,'#b74a17',.089,.64,.046);
  tapa(g,pino,.654,.929,.186,'#90c957',23);
  sello(g,'#db5913',0,.434,.705,.329);
  for(let j=0;j<8;j++){
    const p=pieza(g,0,.434,.754,j*PI/4);
    perfil(p,col,0,0,0,[[0,.031],[.083,.23],[0,.25],[-.083,.23]],.017)
  }
  hojaDoble(g,.135,.763,.726,.153)
});
ficha(despensa,'Barra de chocolate','¿Pueden cuidar que al chocolate no le dé el sol en el viaje?',
  'Puse un chocolate de avellanas en la encomienda. Que no se derrita.',g=>{
  box(g,tierra,0,1.1,0,1.185,2.179,.243,.045);
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
    const x=(i-1)*.393,y=1.219+j*.386;
    box(g,'#85462f',x,y,.137,.364,.355,.126,.039);
    box(g,'#a46443',x,y,.2,.254,.245,.021,.01)
  }
  box(g,'#812d53',0,.597,0,1.263,1.194,.493,.026);
  perfil(g,'#efbd5d',0,0,-.257,[[-.641,1.24],[-.641,1.086],[-.23,1.172],[.16,1.063],[.651,1.19],[.651,1.355],[.16,1.23],[-.23,1.342]],.529);
  sello(g,oro,0,.655,.247,.349);
  for(const d of lados)b(g,canela,d*.106,.598,.314,.105,.135,.056).rotation.z=-d*.44;
  hojaDoble(g,0,.772,.326,.154);
  banda(g,oro,0,.134,.249,1.233,.053)
});

// Utensilios y vajilla
const cocina='Tazas y cocina';
function manilla(g,c,x,z,u,l,w,t){
  return cord(g,c,[[x,u,z],[x+w*.65,u+.038,z],[x+w,u-(u-l)*.32,z],[x+w*.77,l+.058,z],[x,l,z]],t,12,5)
}
function paisaje(g,x,y,z,escala=1){
  const p=pieza(g,x,y,z);p.scale.setScalar(escala);
  disco(p,'#65b7d3',0,0,0,.415,.084,34);
  disco(p,oro,.134,.166,.044,.116,.028);
  perfil(p,'#406291',0,0,.046,[[-.384,-.124],[-.123,.236],[.029,.053],[.149,.172],[.389,-.133],[.316,-.24],[-.314,-.24]],.021);
  perfil(p,nieve,0,0,.069,[[-.242,.062],[-.123,.236],[.022,.06],[-.064,.086],[-.124,.039],[-.177,.097]],.015);
  perfil(p,'#208b89',0,0,.079,[[-.378,-.115],[.368,-.115],[.315,-.235],[.19,-.34],[0,-.39],[-.181,-.346],[-.31,-.241]],.014);
  for(const [j,f,r] of [[-.139,-.182,.22],[.088,-.24,.149],[.09,-.155,.23]])banda(p,crema,j,f,.101,r,.019);
  ring(p,crema,0,0,.098,.406,.036,30)
}
ficha(cocina,'Tazón enlozado','Encontré este tazón con la cordillera pintada. Lo quiero enviar.',
  '¿Le ponen papel al asa? Si se golpea, se salta el enlozado.',g=>{
  form(g,'#f5ead2',[[0,0],[0,.562],[.068,.624],[1.111,.624],[1.156,.648],[1.156,.593],[.106,.557],[.106,0]],36,1);
  aro(g,tinta,1.154,.624,.042,36);aro(g,tinta,.053,.592,.04,32);
  manilla(g,tinta,.566,0,.974,.237,.517,.072);
  paisaje(g,0,.6,.621,.947)
});
ficha(cocina,'Taza de té con platillo','Van juntos la taza y el platillo. Eran parte de un juego de té.',
  '¿Pueden envolver la taza y el plato por separado?',g=>{
  form(g,nieve,[[0,0],[0,.43],[.039,.716],[.15,1],[.206,1],[.199,.913],[.101,.636],[.105,0]],36);
  aro(g,'#c68d3c',.2,.992,.02,36);aro(g,azul,.13,.672,.028,36);
  red(g,azul,0,.15,0,.346,.095);
  form(g,'#e4f2f4',[[.181,0],[.19,.366],[.313,.502],[.62,.607],[.915,.654],[.944,.624],[.635,.561],[.39,.444],[.27,0]],36);
  aro(g,'#d99a32',.932,.645,.031,36);
  manilla(g,azul,.524,0,.796,.36,.382,.058);
  vuelta(10,(s,t,a,i)=>{
    const p=pieza(g,.61*s,.602,.61*t,0,a,.232);
    if(i%2)flor(p,0,0,0,.149,azul,oro,5);
    else{
      for(const d of lados)b(p,petroleo,d*.048,0,0,.04,.104,.02).rotation.z=-d*.393;
      b(p,azul,0,.117,.017,.032)
    }
  })
});
ficha(cocina,'Tetera de loza','Necesito mandar esta tetera para la once del sábado.',
  '¿Le podemos afirmar la tapa a la tetera con un cordel para el viaje?',g=>{
  const c='#09988f';
  form(g,c,[[0,0],[0,.494],[.159,.745],[.622,.848],[1.02,.603],[1.12,.484],[1.135,0]],32);
  aro(g,petroleo,.048,.55,.048);aro(g,oro,1.105,.5,.033);
  form(g,'#28beb0',[[1.112,0],[1.126,.551],[1.198,.55],[1.328,.196],[1.341,0]],28);
  b(g,canela,0,1.409,0,.165,.112,.165,16);
  manilla(g,petroleo,-.661,0,.937,.29,-.565,.101);
  lock(g,c,[[.574,.433,0,.276],[.88,.621,0,.207],[1.118,.979,0,.127],[1.353,1.194,0,.145]], [0,0,1],16,4);
  barra(g,oro,[1.323,1.166,0],[1.371,1.214,0],.151,.16,18);
  barra(g,tinta,[1.37,1.213,0],[1.381,1.224,0],.112,.112,16);
  flor(g,0,.62,.846,.208,crema,oro,7);
  for(const d of lados){
    const p=pieza(g,d*.382,.611,.737,0,d*.502);
    b(p,'#94ddb0',0,0,0,.077,.14,.031).rotation.z=-.58*d
  }
});
ficha(cocina,'Cafetera italiana','Quiero mandar esta cafetera italiana. Da justo para dos tacitas.',
  'Casi se me queda el filtro de la cafetera. Ya va adentro.',g=>{
  const p=pieza(g,0,0,0,0,PI/8);
  form(p,'#aec3cf',[[0,0],[0,.633],[.09,.661],[.857,.453],[.909,.453],[.956,.543],[1.808,.68],[1.808,0]],8,1);
  red(g,pizarra,0,.904,0,.486,.109);
  aro(g,tinta,.817,.452,.027,16);
  red(p,'#d7e6e8',0,1.902,0,.714,.165,.147,8);
  red(p,pizarra,0,1.801,0,.726,.048,.726,8);
  red(g,tinta,0,2.02,0,.106,.142,.149);red(g,tinta,0,2.126,0,.185,.108,.184,8);
  perfil(g,metal,.49,1.071,-.172,[[0,0],[.185,.343],[.457,.739],[.118,.739],[-.097,.071]],.344);
  perfil(g,tinta,-.47,1.52,-.102,[[0,.163],[-.353,.263],[-.657,.139],[-.718,-.61],[-.546,-.6],[-.46,-.022],[-.32,.031],[0,-.031]],.204);
  disco(g,oro,0,.609,.487,.082,.094);disco(g,pizarra,0,.609,.544,.038,.033)
});
ficha(cocina,'Olla de fierro','Vengo a mandar esta olla de fierro. Pesa más de lo que parece.',
  'La olla lleva su tapa. ¿Le ponemos cartón entre medio?',g=>{
  const c='#e6542a';
  form(g,c,[[0,0],[0,.736],[.179,.921],[.814,.993],[.854,.959],[.854,0]],32,2);
  aro(g,'#9e3522',.856,.986,.045,32);
  for(const d of lados){
    const p=pieza(g,d*.948,.744,0,0,0,PI/2);
    ring(p,c,0,0,0,.348,.084,18,PI).rotation.z=-d*PI/2;
  }
  form(g,'#ff7345',[[.866,0],[.879,.99],[.942,1.027],[1.05,.761],[1.105,.447],[1.143,0]],32,2);
  aro(g,c,1.048,.731,.026);aro(g,c,1.094,.522,.026);
  red(g,tinta,0,1.182,0,.131,.189,.21);
  b(g,pizarra,0,1.281,0,.258,.077,.258,18);
  box(g,'#b23820',0,.511,.96,.686,.213,.049,.024);
  for(let x=-1;x<=1;x++)b(g,mango,x*.16,.517,.99,.038,.038,.021)
});
ficha(cocina,'Colador de pasta','Compré este colador de dos asas y lo voy a mandar por encomienda.',
  'Va un colador de metal. ¿Me ayudan a que no se abolle?',g=>{
  form(g,'#78b5cd',[[0,0],[.042,.39],[.181,.62],[.5,.867],[.899,.958],[.933,.895],[.49,.805],[.182,.49],[.078,0]],32);
  red(g,pizarra,0,.003,0,.49,.116,.426);
  aro(g,'#d5f0ed',.926,.927,.064,34);
  vuelta(17,(s,t,a)=>{
    const p=pieza(g,0,0,0,0,a);
    for(const [y,r,k,tilt] of [[.296,.732,.041,.649],[.526,.881,.061,.394],[.749,.947,.043,.205]]){
      disco(p,tinta,0,y,r,k,.026,10).rotation.x=PI/2+tilt;
      disco(p,tinta,0,y,r-.09,k,.036,10).rotation.x=PI/2+tilt
    }
  });
  for(const d of lados)cord(g,pizarra,[[d*.863,.902,-.267],[1.282*d,.964,-.258],[d*1.31,.988,.255],[.863*d,.902,.266]],.068,9,4)
});
ficha(cocina,'Jarro de greda','Voy a mandar este jarro de greda que encontré en la feria artesanal.',
  'Este jarro es de acá mismo. Quiero que llegue sin trizaduras.',g=>{
  form(g,'#874a3d',[[0,0],[.035,.396],[.482,.658],[1.06,.566],[1.46,.321],[1.681,.412],[1.722,.451],[1.751,.385],[1.456,.264],[.963,.52],[.28,.443],[.093,0]],32,3,1,
    (x,y,z,a)=>{const k=Math.pow(Math.max(0,sin(a)),12)*Math.max(0,y-1.412);return [x+k*.721,y+k*.305,z]});
  manilla(g,'#794135',-.345,0,1.593,.676,-.557,.092);
  for(const y of [.404,.94])aro(g,'#ebb36e',y,y>.9?.605:.639,.031);
  vuelta(12,(s,t,a,i)=>{
    const p=pieza(g,.673*s,.68,.673*t,0,a);
    const col=i%2?'#f8d199':'#d77d46';
    perfil(p,col,0,0,-.04,[[-.12,0],[0,.18],[.12,0],[0,-.18]],.046);
    disco(p,'#7a3f34',0,0,.007,.048,.02,10)
  })
});
ficha(cocina,'Mortero de piedra','¿Aguantará la caja el peso de este mortero de piedra?',
  'Acomodé la mano del mortero adentro para que no ande suelta.',g=>{
  form(g,'#505563',[[0,0],[0,.508],[.144,.547],[.207,.493],[.352,.713],[.673,.851],[.894,.867],[.951,.805],[.941,.674],[.803,.662],[.533,.524],[.414,0]],28,2);
  aro(g,pizarra,.214,.505,.031);
  const p=pieza(g,.122,.561,0,-.549);
  red(p,'#8b8891',0,.691,0,.234,1.346,.175);
  b(p,'#8b8891',0,1.354,0,.178,.1,.178,20);
  b(p,'#696877',0,.107,0,.298,.3,.298,16);
  aro(p,'#485160',1.192,.18,.026);
  vuelta(18,(s,t,a,i)=>{
    const q=pieza(g,.834*s,.621,.834*t,0,a,.32);
    b(q,i%2?'#91949c':'#373b49',0,.046*sin(8*i),0,.038,.029,.029,7)
  })
});
ficha(cocina,'Uslero y tabla','El uslero va con su tabla. Es para hacer sopaipillas.',
  '¿Les pueden poner papel? Recién aceité la madera.',g=>{
  const p=pieza(g,0,.783,-.106,-.187);
  box(p,'#df984f',0,0,0,1.537,1.57,.237,.101);
  box(p,'#df984f',0,.866,0,.427,.681,.21,.1);
  disco(p,canela,0,1.04,0,.091,.226);
  for(const x of [-.469,-.369,.366,.466])banda(p,canela,x,0,.123,.038,1.468);
  const u=pieza(g,0,.352,.285,1.31);
  red(u,'#ffce84',0,0,0,.272,1.407,.272,24);
  for(const d of lados){
    aro(u,mango,d*.685,.259,.021);
    red(u,canela,0,d*.748,0,.092,.149);
    b(u,'#b7612c',0,d*.974,0,.139,.277,.139,15)
  }
});
ficha(cocina,'Salero y pimentero','Estos dos van juntos. Uno es para la sal y el otro para la pimienta.',
  'Vacié los frasquitos y les dejé la base de madera.',g=>{
  box(g,canela,0,.1,0,1.795,.204,.984,.075);
  box(g,mango,0,.2,0,1.896,.128,1.021,.052);
  box(g,canela,0,.715,-.403,.178,1.027,.119,.057);
  ring(g,mango,0,1.37,-.403,.211,.048,20);
  for(const d of lados){
    const p=pieza(g,d*.424,.261,0);
    form(p,d<0?nieve:'#58433b',[[0,0],[0,.271],[.133,.371],[.444,.355],[.827,.263],[.899,.28],[.899,0]],22);
    red(p,d<0?oro:metal,0,.91,0,.291,.094);
    b(p,pizarra,0,.944,0,.29,.173,.29,16);
    vuelta(d<0?7:3,(s,t)=>b(p,'#101928',s*.135,1.096,t*.135,.038,.018,.038,7));
    disco(p,d<0?tierra:crema,0,.461,.354,.098,.045,4)
  }
});
ficha(cocina,'Frutero con limones de madera','Van cuatro limones en el frutero. Son de madera, por si acaso.',
  'Los tallé a mano y ahora quiero mandar el frutero completo.',g=>{
  form(g,'#166bb0',[[0,0],[0,.428],[.117,.473],[.157,.42],[.36,.82],[.692,1.036],[.734,.991],[.399,.696],[.211,0]],32);
  aro(g,'#f9f2d6',.726,1.019,.039,32);
  vuelta(15,(s,t,a)=>b(g,'#8cdacf',.94*s,.521,.94*t,.067,.094,.039).rotation.set(.604,a,0,'YXZ'));
  for(const [x,y,z,a] of [[-.427,.713,.15,-.2],[.377,.814,.14,.48],[-.134,.806,-.344,.234],[-.175,1.127,.176,-.226]]){
    const p=pieza(g,x,y,z,a);
    b(p,'#ffda3d',0,0,0,.395,.279,.273,15);
    for(const d of lados)b(p,'#efb724',d*.382,0,0,.058);
    b(p,pino,.19,.203,.135,.176,.077,.041).rotation.z=.55
  }
});

// Hogar
const hogar='Hogar y decoración';
ficha(hogar,'Espejo de sobremesa','¿Pueden marcar este envío como frágil? Es un espejo de tocador.',
  'Me costó encontrar un espejo con esa base. Lo quiero enviar hoy.',g=>{
  const bronce='#c47c3c';
  red(g,bronce,0,.075,0,.573,.15,.521);
  aro(g,oro,.128,.505,.035);
  red(g,bronce,0,.327,0,.102,.404,.081);
  b(g,oro,0,.289,0,.174,.092,.174);
  cord(g,bronce,[[-.883,1.36,0],[-.807,.961,0],[-.485,.557,0],[0,.464,0],[.485,.557,0],[.807,.961,0],[.883,1.36,0]],.056,9,4);
  barra(g,oro,[-.98,1.36,0],[.98,1.36,0],.082);
  const p=pieza(g,0,1.36,0,0,0,-.13);
  disco(p,bronce,0,0,0,.796,.121,36);
  disco(p,'#99c9d9',0,0,.067,.704,.031,36);
  ring(p,oro,0,0,.078,.734,.049,36);
  const q=pieza(p,0,0,.09,-.631);
  for(const [x,w,l] of [[-.36,.15,.545],[-.197,.066,.628],[.389,.077,.518]]){
    perfil(q,'#d5eeed',x,0,0,[[-w/2,-l],[w/2,-l],[w/2,l],[-w/2,l]],.008)
  }
});
ficha(hogar,'Florero de copihues','Este florero lo pinté yo. ¿Podrían ponerle harto papel?',
  'Quiero mandar el florero de los copihues por encomienda.',g=>{
  form(g,'#16476c',[[0,0],[.016,.366],[.169,.426],[.645,.688],[1.107,.696],[1.477,.399],[1.778,.27],[2.014,.397],[2.067,.37],[2.034,.31],[1.779,.206],[1.496,.307],[1.122,.557],[.372,.45],[.083,0]],32);
  for(const [y,r] of [[.069,.393],[1.804,.266],[2.038,.377]])aro(g,'#f5b44f',y,r,.03);
  vuelta(4,(s,t,a)=>{
    const p=pieza(g,0,.867,0,0,a);
    cord(p,'#79b860',[[-.213,-.44,.511],[-.237,.038,.679],[-.176,.293,.639],[.129,.319,.632],[.206,.139,.676]],.023);
    const q=pieza(p,.182,.052,.663,-.238);
    for(const d of [-1,0,1])b(q,d===0?'#f96851':'#da3244',d*.075,-.066,d?.019:.042,.088,.233,.044).rotation.z=d*.287;
    for(const d of lados)b(q,oro,d*.041,-.291,.032,.019,.042,.019,6);
    b(p,'#62b77a',-.116,-.213,.658,.072,.183,.044).rotation.z=-.799;
    b(p,'#73bc6c',-.369,.129,.603,.077,.17,.048).rotation.z=.776
  })
});
ficha(hogar,'Candelabro de bronce','Pillé este candelabro en el persa y lo quiero enviar.',
  'Le saqué las tres velas para que no se quiebren en el camino.',g=>{
  const c='#ce8037';
  form(g,c,[[0,0],[0,.528],[.122,.5],[.189,.311],[.272,.149],[.58,.09],[.801,.124],[1.422,.066],[1.458,0]],24);
  aro(g,oro,.087,.49,.044);
  b(g,oro,0,.825,0,.163,.172,.163,12);
  for(const d of lados)cord(g,c,[[0,.837,0],[d*.223,.714,0],[.591*d,.683,0],[.793*d,.867,0],[.809*d,1.13,0]],.074,10,4);
  for(const d of [-1,0,1]){
    const p=pieza(g,d*.809,d?1.123:1.442,0);
    form(p,c,[[0,0],[.01,.119],[.097,.327],[.152,.335],[.142,.185],[.39,.153],[.411,.178],[.414,.115],[.161,.096],[.141,0]],18,1);
    aro(p,oro,.396,.168,.025);aro(p,oro,.141,.318,.031)
  }
});
ficha(hogar,'Reloj de arena','¿Pueden proteger bien el vidrio de este reloj de arena?',
  'Es un reloj de arena de cinco minutos. Va con su base de madera.',g=>{
  for(const y of [0,1.91]){
    red(g,canela,0,y,0,.731,.151);
    aro(g,mango,y,.714,.035);
  }
  for(const x of lados)for(const z of lados){
    red(g,canela,.538*x,.951,.29*z,.047,1.799);
    for(const y of [.154,1.765])red(g,oro,.538*x,y,.29*z,.069,.179,.069,10)
  }
  for(const d of lados){
    const p=pieza(g,0,.957,0,d>0?0:PI);
    form(p, (x,y,z)=>new T.Color((d>0&&y<.596)||(d<0&&y>.586)?'#fcab24':'#a4d9dd'),
      [[0,.04],[.057,.051],[.321,.249],[.518,.471],[.607,.509],[.663,.517],[.779,.451],[.876,.302],[.887,0]],24,2);
    cord(p,'#fff1c1',[[-.265,.456,.282],[-.336,.594,.385],[-.322,.716,.344]],.022,7);
  }
});
ficha(hogar,'Cuadro de un faro','Pinté este faro después de conocer la costa. Quiero mandarlo tal cual.',
  'El marco del cuadro es de madera. ¿Le protegen las esquinas?',g=>{
  box(g,canela,0,0,0,2.27,1.804,.208,.066);
  box(g,'#f6d8a1',0,0,.097,2.059,1.582,.056,.024);
  box(g,'#f89377',0,0,.124,1.856,1.39,.046);
  disco(g,'#ffdd67',.479,.286,.151,.257,.032);
  for(const x of [-.66,.162]){
    const p=pieza(g,x,.423,.157);p.scale.setScalar(.7);
    cord(p,tinta,[[-.135,.044,0],[-.074,.041,0],[0,-.026,0],[.077,.04,0],[.139,.041,0]],.021)
  }
  banda(g,petroleo,0,-.419,.154,1.852,.552);
  perfil(g,tinta,0,0,.162,[[-.924,-.196],[-.605,-.072],[-.167,-.118],[.239,-.544],[.682,-.687],[-.924,-.687]],.016);
  for(const [x,y,w] of [[.56,-.271,.314],[.318,-.386,.15],[.748,-.532,.278],[.264,-.204,.143]])banda(g,'#80cfbf',x,y,.167,w,.033);
  const p=pieza(g,-.375,0,.175);
  perfil(p,crema,0,0,0,[[-.171,-.167],[.172,-.167],[.104,.347],[-.104,.347]],.024);
  for(const [y,w] of [[-.021,.283],[.194,.232]])banda(p,lacre,0,y,.027,w,.094);
  banda(p,tinta,0,.357,.022,.338,.056);box(p,oro,0,.446,-.003,.209,.119,.065);
  perfil(p,lacre,0,.506,-.031,[[-.143,0],[.143,0],[0,.117]],.067);
  cord(g,tierra,[[-.643,.823,-.092],[0,1.135,-.077],[.643,.823,-.092]],.031,6,1)
});
ficha(hogar,'Canasto de mimbre','Quiero mandar este canasto que compré en Chimbarongo.',
  '¿Pueden cuidar el asa del canasto? Está tejida a mano.',g=>{
  const p=pieza(g,0,0,0);p.scale.z=.77;
  form(p,'#ad6134',[[0,0],[0,.734],[.773,1],[.775,.88],[.118,.671],[.111,0]],32,1);
  for(let i=0;i<6;i++){
    const y=.092+i*.113,r=.747+.336*y;
    form(p,i%2?'#e7a05b':'#f7bf6d',[[y-.054,r-.035],[y-.033,r+.008],[y+.023,r+.021],[y+.052,r-.012]],60,1,1,
      (x,y,z,a)=>[x*(1+.024*cos(12*a+PI*i)),y,z*(1+.024*cos(12*a+PI*i))]);
  }
  vuelta(12,(s,t)=>barra(p,mango,[s*.714,.04,t*.714],[s*1.013,.74,t*1.013],.037,.04,6));
  aro(p,'#9b562c',.755,.971,.086);aro(p,'#f6c270',.771,.978,.06);
  cord(g,'#a56435',[[-.922,.71,0],[-.878,1.333,0],[-.573,1.733,0],[0,1.877,0],[.58,1.734,0],[.878,1.333,0],[.922,.71,0]],.074,10,4);
  for(let j=-3;j<=3;j++)barra(g,mango,[j*.068-.03,1.881-j*j*.002,0],[j*.068+.03,1.881-j*j*.002,0],.09)
});
ficha(hogar,'Cojín de rombos','¿Puedo mandar este cojín? Le hice la funda en el telar.',
  'Si falta espacio en la caja, pueden apretar un poco el cojín.',g=>{
  const p=pieza(g,0,.885,0,-.112);
  const geo=new T.SphereGeometry(1,56,28);
  const a=geo.attributes.position;
  for(let i=0;i<a.count;i++){
    const x=a.getX(i),y=a.getY(i),z=a.getZ(i),pot=u=>Math.sign(u)*Math.pow(Math.abs(u),.448);
    a.setXYZ(i,pot(x)*(1.09+.207*y*y),pot(y)*(.915+.219*x*x),pot(z)*.398)
  }
  geo.computeVertexNormals();
  mesh(p,geo,'#067c80');
  for(const d of lados){
    const q=pieza(p,0,0,0,0,d===1?0:PI);
    for(const [x,r] of [[-.616,.25],[0,.414],[.616,.25]]){
      for(const [f,c,z] of [[1,crema,.299],[.73,'#d35831',.405],[.371,oro,.424]]){
        const k=r*f;
        perfil(q,c,x,0,z,[[-k,0],[0,k*1.39],[k,0],[0,-k*1.39]],f===1?.107:.019)
      }
    }
    for(const j of lados){
      const x=1.05*d,y=.884*j;
      b(p,oro,x,y,0,.085);
      barra(p,oro,[x,y,0],[x+.173*d,y+.109*j,0],.03,.116);
      barra(p,'#e4772d',[x+.064*d,y+.042*j,0],[x+.102*d,y+.066*j,0],.077)
    }
  }
});
ficha(hogar,'Pala y escobilla','Mando esta palita con la escobilla para barrer la mesa del taller.',
  'La escobilla va encajada en la pala. Así no se pierde.',g=>{
  const p=pieza(g,0,.644,-.09,-.24);
  perfil(p,'#38b7b1',0,0,-.05,[[-.758,-.66],[.758,-.66],[.564,.466],[-.564,.466]],.113);
  box(p,tinta,0,-.62,.05,1.576,.126,.151,.034);
  for(const d of lados)box(p,petroleo,.65*d,-.045,.136,.069,1.116,.258,.034).rotation.z=d*.181;
  box(p,petroleo,0,.407,.127,1.161,.134,.299,.054);
  box(p,petroleo,0,.903,0,.281,.971,.164,.074);disco(p,tinta,0,1.238,.071,.063,.034);
  const q=pieza(g,.166,.642,.244,.535);
  for(let j=-4;j<=4;j++){
    barra(q,j%2?'#ecb457':'#ffc773',[.089*j,.088,0],[.122*j,-.425,0],.052,.079,8)
  }
  box(q,mango,0,.154,0,1.031,.243,.268,.082);box(q,canela,.36,.235,0,1.352,.17,.201,.074)
});
ficha(hogar,'Alfombra enrollada','Traigo una alfombra chica. La amarré para que no se abra.',
  '¿Hay una caja larga para esta alfombra de lana?',g=>{
  const p=pieza(g,0,0,0,.327,-.42);
  p.rotation.x=PI/2;
  red(p,'#9d3e4a',0,0,0,.507,2.38);
  for(const d of lados){
    for(const [y,t,c] of [[.46,.168,crema],[.99,.204,'#df6d41'],[1.046,.049,oro],[.211,.058,'#ef7f4b']])
      red(p,c,0,d*y,0,.511+t*.079,t);
    for(const r of [.134,.243,.348,.467])aro(p,'#f09c6a',1.193*d,r,.034);
    red(p,tierra,0,1.191*d,0,.09,.036)
  }
  vuelta(10,(s,t,a)=>box(p,oro,.509*s,0,.509*t,.133,.133,.027).rotation.set(0,a,.785,'YXZ'))
});
ficha(hogar,'Jabonera de cerámica','Hice esta jabonera en el taller y le puse un jabón de lavanda.',
  '¿Pueden envolver bien la jabonera? Me da miedo que se quiebre.',g=>{
  box(g,'#5396be',0,.097,0,1.885,.193,1.287,.096);
  box(g,'#91d2de',0,.212,0,1.987,.175,1.372,.085);
  for(let i=-3;i<=3;i++)box(g,'#4586aa',i*.244,.301,0,.088,.086,1.028,.042);
  const p=pieza(g,.012,.556,0,0,-.213);
  box(p,'#bca2dd',0,0,0,1.358,.454,.887,.217);
  const q=pieza(p,0,.232,0,0,0,-PI/2);
  flor(q,0,0,0,.276,'#84569e',crema,6);
  for(const d of lados)b(q,'#8f66ac',d*.388,0,0,.092,.044,.023)
});
ficha(hogar,'Perchero de pared','Este perchero va para una casa nueva. ¿Cómo lo embalamos?',
  'Le puse cuatro ganchos al perchero para las llaves de la casa.',g=>{
  box(g,canela,0,.66,0,2.503,.841,.241,.11);
  box(g,mango,0,.66,.118,2.393,.718,.068,.033);
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.596;
    disco(g,tierra,x,.684,.17,.123,.061);
    cord(g,tinta,[[x,.68,.196],[x,.287,.221],[x,.224,.475],[x,.401,.531]],.058);
    b(g,[lacre,oro,petroleo,azul][i],x,.439,.538,.105)
  }
  for(const d of lados){
    disco(g,metal,d*1.105,.918,.149,.044);
    const p=pieza(g,d*.45,1.181,0,0,d>0?PI:0);
    b(p,d<0?petroleo:'#ce6236',0,0,0,.273,.208,.139,14);
    b(p,d<0?'#58b9bb':'#f09b58',-.101,-.041,-.115*d,.176,.091,.041).rotation.z=-.322;
    b(p,tinta,.139,.088,-.103*d,.03);
    perfil(p,oro,.23,.024,-.052,[[0,.081],[.15,0],[0,-.045]],.104);
    perfil(p,d<0?petroleo:'#ce6236',-.158,0,-.046,[[0,-.11],[-.274,.139],[-.189,.173],[.04,.067]],.092)
  }
});

// Herramientas manuales
const herramientas='Herramientas';
function tornillo(g,x,y,z,r,c=metal){
  disco(g,c,x,y,z,r,.031,12);
  banda(g,pizarra,x,y,z+.02,1.42*r,.016).rotation.z=.738
}
ficha(herramientas,'Huincha de medir','Me pidieron una huincha de cinco metros. ¿Me mandan esta?',
  'Esta huincha apareció en mi taller y la quiero devolver.',g=>{
  box(g,tinta,-.22,.69,0,1.496,1.39,.823,.321);
  box(g,oro,-.22,.746,.012,1.473,1.316,.849,.311);
  box(g,tinta,-.15,.119,0,1.466,.227,.849,.091);
  box(g,tinta,-.047,1.401,0,.534,.117,.489,.052);
  disco(g,pizarra,-.22,.766,.416,.493,.127);
  disco(g,tinta,-.22,.766,.48,.42,.047);
  ring(g,oro,-.22,.766,.51,.335,.025);
  for(let i=-2;i<3;i++)banda(g,crema,-.224+i*.081,.786,.502,.033,i%2?.126:.264);
  box(g,oro,.937,.16,0,.896,.056,.46,.024);
  for(let j=0;j<10;j++)box(g,tierra,.583+j*.075,.192,.129,.023,.011,j%3?.105:.19);
  box(g,metal,1.354,.116,0,.078,.283,.501,.024);
  cord(g,pizarra,[[-.828,.22,0],[-1.268,.499,0],[-1.387,.234,0],[-.815,.178,0]],.041,8,4)
});
ficha(herramientas,'Nivel de burbuja','Envío el nivel para que puedan instalar las repisas derechas.',
  '¿Le ponen cartón a las puntas del nivel? Es de aluminio.',g=>{
  const p=pieza(g,0,0,0,.162);
  box(p,oro,0,0,0,2.731,.644,.399,.043);
  for(const d of lados){
    box(p,tinta,d*1.296,0,0,.217,.704,.457,.039);
    box(p,'#ed7020',0,d*.257,.201,2.341,.055,.024)
  }
  for(const d of [-1,0,1]){
    const q=pieza(p,.824*d,0,.205,d===-1?PI/2:d*PI/4);
    if(d)disco(q,pizarra,0,0,0,.249,.079);
    else box(q,pizarra,0,0,0,.797,.378,.091,.044);
    const w=d?.376:.664;
    box(q,'#b8da39',0,0,.054,w,.165,.085,.04);
    for(const i of lados)banda(q,tinta,.092*i,0,.098,.017,.156);
    b(q,nieve,0,0,.098,.071,.055,.016)
  }
});
ficha(herramientas,'Rodillo para pintar','¿Cómo hacemos para mandar este rodillo sin doblar el mango?',
  'El rodillo tiene unas manchitas, pero todavía da para pintar otra pieza.',g=>{
  const p=pieza(g,0,0,0,-.19);
  barra(p,'#ebc28c',[-.737,1.927,0],[.737,1.927,0],.296,.296,28);
  barra(p,'#227a8b',[-.734,1.927,0],[.683,1.927,0],.303,.303,28);
  for(const d of lados)barra(p,crema,[d*.741,1.927,0],[d*.797,1.927,0],.233,.233,18);
  for(let j=-4;j<=4;j++)b(p,'#70cabe',j*.136,1.95+sin(j*4)*.08,.273,.086,.087+.1*Math.abs(sin(j)),.039);
  cord(p,metal,[[-.747,1.927,0],[-.991,1.927,0],[-1.009,1.666,0],[-.936,1.396,0],[-.167,1.29,0],[0,1.143,0],[0,.713,0]],.053,8,3);
  form(p,tinta,[[0,0],[0,.159],[.117,.19],[.608,.129],[.798,.17],[.905,.136],[.905,0]],18,2);
  for(const y of [.104,.731])aro(p,oro,y,.173,.036,18)
});
ficha(herramientas,'Brocha ancha','Voy a mandar esta brocha para que terminen de pintar la reja.',
  'La lavé con harto cuidado. ¿Pueden cubrirle las cerdas?',g=>{
  const p=pieza(g,0,0,0,-.334);
  form(p,'#b84638',[[0,0],[0,.139,.096],[.196,.181,.13],[.794,.143,.101],[1.107,.527,.159],[1.225,.523,.158],[1.225,0]],20,2,.471);
  disco(p,tierra,0,.208,.01,.074,.246);
  box(p,metal,0,1.337,0,1.076,.471,.348,.068);
  for(const y of [1.221,1.449])box(p,'#657f90',0,y,0,1.084,.027,.366,.011);
  for(const d of lados)tornillo(p,.388*d,1.349,.181,.041);
  for(let j=-7;j<=7;j++){
    const h=.779+.042*cos(j*5.125),x=.072*j;
    box(p,['#dab06e','#f6d58c','#f6bb67'][Math.abs(j%3)],x,1.564+h/2,0,.069,h,.259,.031);
    const y=1.983+.083*sin(j);
    box(p,j%2?petroleo:'#0a8d94',x,(y+1.564+h)*.5,.004,.07,1.564+h-y,.267,.031)
  }
});
ficha(herramientas,'Caja de herramientas','Esta caja de herramientas va vacía, por si acaso.',
  'Le cerré los dos broches. ¿La podemos mandar así?',g=>{
  box(g,'#c62e30',0,.428,0,2.131,.85,1.089,.1);
  box(g,tinta,0,.836,0,2.176,.136,1.151,.048);
  box(g,'#f9563f',0,1.034,0,2.208,.357,1.174,.092);
  for(const d of lados){
    box(g,pizarra,.697*d,.815,.588,.319,.428,.112,.048);
    box(g,metal,.697*d,.805,.652,.241,.264,.079,.025);
    box(g,tinta,.697*d,.746,.693,.152,.06,.022);
    box(g,tinta,.443*d,1.232,0,.291,.118,.343,.043);
    for(const y of [.263,.432,.601])box(g,'#982a2d',d*1.058,y,0,.055,.055,.824,.026);
  }
  cord(g,tinta,[[-.453,1.243,0],[-.453,1.574,0],[-.26,1.638,0],[.273,1.638,0],[.453,1.574,0],[.453,1.243,0]],.096,9,3);
  box(g,oro,0,.47,.544,.633,.248,.058,.028);
  for(let j=-2;j<3;j++)banda(g,tinta,j*.094,.467,.579,.043,.171).rotation.z=-.327
});
ficha(herramientas,'Tarro de pintura','Quisiera mandar esta pintura al agua para terminar el mural.',
  'Apreté bien la tapa del tarro. ¿Lo pueden dejar de pie?',g=>{
  const c='#5073ba';
  red(g,metal,0,.831,0,.728,1.662);
  red(g,'#fff5cd',0,.83,0,.739,1.387);
  for(const y of [.051,1.616])aro(g,'#647887',y,.723,.044);
  red(g,c,0,1.667,0,.624,.027);
  aro(g,metal,1.675,.641,.042);
  red(g,c,0,1.304,0,.75,.482);
  vuelta(16,(s,t,a,i)=>{
    const p=pieza(g,.739*s,1.065,.739*t,0,a);
    const h=.12+.064*(1+sin(i*4));
    b(p,c,0,-h,0,.094,h+.111,.027,9)
  });
  for(const d of lados)barra(g,pizarra,[d*.698,1.31,0],[d*.818,1.31,0],.098);
  const p=pieza(g,0,1.307,0,0,0,-.538);
  ring(p,metal,0,0,0,.81,.028,28,PI);
  box(p,pizarra,0,.802,0,.537,.129,.138,.064);
  for(const [x,e] of [[-.219,'#e64949'],[0,oro],[.221,c]])box(g,e,x,.474,.728,.187,.202,.046,.02).rotation.y=1.278*x
});
ficha(herramientas,'Carrete de cordel','Traigo un carrete de cordel de yute para mandar por encomienda.',
  'Amarré la punta del cordel para que no se desenrolle en el viaje.',g=>{
  const p=pieza(g,0,.86,0,.393);
  red(p,canela,0,0,0,.344,1.825);
  for(const d of lados){
    red(p,pino,0,.852*d,0,.744,.144);
    red(p,'#265844',0,.934*d,0,.282,.033);
    red(p,tinta,0,.955*d,0,.163,.03);
    aro(p,oro,d*.926,.591,.026,22)
  }
  red(p,'#b77738',0,0,0,.582,1.577);
  for(let j=-6;j<=6;j++)aro(p,j%2?'#da9e5a':'#e8ac61',j*.118,.591,.069,17);
  for(const a of [.314,-.498])aro(p,crema,0,.669,.031,20).rotation.z=a;
  cord(p,mango,[[.132,.147,.641],[.448,-.096,.542],[.812,-.263,.415],[1.14,-.588,.128],[1.02,-.828,.08]],.058,7)
});
ficha(herramientas,'Prensa de carpintería','Ya terminé de encolar las sillas y quiero devolver esta prensa.',
  '¿Se puede mandar esta prensa de taller? Es de fierro.',g=>{
  const p=pieza(g,0,0,0,.208);
  const c='#24688d';
  cord(p,c,[[.449,1.397,0],[-.425,1.397,0],[-.634,1.217,0],[-.634,.314,0],[-.47,.154,0],[.43,.154,0]],.151,10,3);
  box(p,c,.46,.151,0,.384,.454,.392,.057);
  box(p,c,.461,1.42,0,.434,.288,.411,.047);
  box(p,pizarra,.462,1.252,0,.444,.108,.428,.038);
  red(p,metal,.46,-.093,0,.082,1.425);
  for(let j=-5;j<6;j++){
    const y=.13*j-.062;
    if(y<-.086||y>.383)red(p,pizarra,.46,y,0,.087,.046,.098,10)
  }
  red(p,pizarra,.46,.646,0,.117,.207,.236);
  red(p,oro,.46,.764,0,.233,.089);
  red(p,pizarra,.46,-.773,0,.142,.213);
  barra(p,metal,[-.041,-.761,0],[.926,-.761,0],.055);
  for(const x of [-.04,.922])b(p,tinta,x,-.761,0,.092)
});
ficha(herramientas,'Cepillo de lavar','Compré este cepillo de madera para sacar el barro de los zapatos.',
  '¿Me ayudan a enviar este cepillito? Las cerdas son bien firmes.',g=>{
  box(g,mango,0,.521,0,2.054,.237,.95,.112);
  box(g,canela,0,.401,0,1.944,.112,.891,.056);
  cord(g,pino,[[-.659,.632,0],[-.525,1.065,0],[.513,1.065,0],[.657,.632,0]],.133,12,4);
  for(let i=-6;i<=6;i++)for(let j=-2;j<=2;j++)
    barra(g,Math.abs(i)>4||Math.abs(j)>1?'#16787d':'#6ac4ae',[i*.139,.391,j*.156],[i*.147,.017,j*.174],.059,.071,6);
  for(const x of [-.692,.692])tornillo(g,x,.524,.47,.053)
});
ficha(herramientas,'Sopapo','No encontraban un sopapo chico, así que voy a mandar este.',
  'Está nuevo el sopapo. ¿Tienen una caja donde quepa el mango?',g=>{
  const p=pieza(g,0,0,0,-.258);
  form(p,'#bf382c',[[.453,0],[.366,.279],[.038,.591],[.033,.642],[.103,.673],[.151,.604],[.487,.447],[.627,.212],[.841,.187],[.839,0]],28);
  aro(p,'#932d2a',.124,.618,.046);
  red(p,mango,0,1.705,0,.118,1.879);
  red(p,'#9c2f23',0,.808,0,.216,.122);
  b(p,'#ce8244',0,2.612,0,.134,.123,.134);
  for(const y of [2.253,2.36])aro(p,canela,y,.117,.021)
});
ficha(herramientas,'Escuadra de carpintería','Me prestaron esta escuadra de taller y ahora la quiero devolver.',
  '¿Le pueden poner un cartón a la escuadra para que no se doble?',g=>{
  const p=pieza(g,0,0,0,-.063);
  box(p,metal,.914,1.616,0,2.323,.528,.115,.046);
  box(p,tinta,0,.923,0,.518,1.882,.326,.059);
  box(p,mango,0,.923,0,.371,1.743,.336,.045);
  for(const y of [.208,.942,1.69])tornillo(p,0,y,.174,.069);
  for(let i=0;i<24;i++){
    const h=i%4?.096:.218;
    banda(p,pizarra,.306+i*.073,1.849-h*.5,.065,.023,h)
  }
  disco(p,pizarra,1.931,1.496,.054,.069,.033)
});

// Oficios y manualidades
const oficios='Oficios y manualidades', pigmentos=[lacre,'#ff8035',oro,hoja,petroleo,azul,'#8048ab',rosa];
ficha(oficios,'Paleta de pintor','Quiero mandar esta paleta de madera para las clases de pintura.',
  'La pintura de la paleta ya se secó. No les va a manchar la caja.',g=>{
  const p=pieza(g,0,0,0,-.17,0,-.119);
  const s=new T.Shape();
  s.moveTo(-.167,-.497);
  s.bezierCurveTo(-.577,-1.139,-1.305,-.489,-1.075,.178);
  s.bezierCurveTo(-.804,.885,.321,1.014,.971,.429);
  s.bezierCurveTo(1.546,-.042,1.021,-.87,.441,-.479);
  s.quadraticCurveTo(.032,-.233,-.167,-.497);
  const h=new T.Path();h.absellipse(-.49,-.25,.187,.145,0,TAU,true,-.473);s.holes.push(h);
  mesh(p,new T.ExtrudeGeometry(s,{depth:.126,bevelEnabled:true,bevelSize:.029,bevelThickness:.025,bevelSegments:1,curveSegments:10}),mango);
  const manchas=[[-.865,-.058],[-.672,.293],[-.312,.519],[.113,.588],[.533,.48],[.87,.262],[.959,-.091],[.31,.079]];
  manchas.forEach(([x,y],j)=>{
    b(p,pigmentos[j],x,y,.172,.171,.127,.075,12).rotation.z=1.11*j;
    b(p,pigmentos[j],x+.085,y+.074,.192,.094,.076,.044);
    b(p,crema,x-.064,y+.05,.227,.037,.018,.008,6)
  })
});
ficha(oficios,'Pinceles en tarro','¿Se pueden ir estos pinceles en el mismo tarro?',
  'Van para un taller de acuarela. Ojalá no se doblen las puntas.',g=>{
  red(g,'#ec8050',0,.574,0,.519,1.131,.551);
  for(const y of [.094,.222,.945,1.085])aro(g,y>.9?crema:'#af573a',y,.519+y*.034,.027);
  red(g,'#623b36',0,1.143,0,.507,.021);
  for(let j=0;j<7;j++){
    const x=(j-3)*.111,h=1.195+.171*cos(2.137*j),r=j%3===1?.074:.051;
    const p=pieza(g,x,.853,(j%2-.5)*.272,-x*1.13);
    red(p,pigmentos[(2*j+1)%8],0,h/2,0,r,h,r*.86,10);
    red(p,metal,0,h-.049,0,r,.269,r*1.202,10);
    if(j%3===1){
      box(p,canela,0,h+.207,0,.197,.268,.138,.05);
      box(p,pigmentos[j+1],0,h+.341,0,.205,.088,.148,.037)
    }else lock(p,j%2?canela:tierra,[[0,h+.073,0,r],[0,h+.181,0,r*1.441],[.04,h+.375,0,.003]],[0,0,1],9,3)
  }
  flor(g,0,.576,.541,.254,crema,oro)
});
ficha(oficios,'Bastidor bordado','Terminé de bordar las flores y quiero enviarlas con el bastidor.',
  '¿Me lo mandan tal cual? Me costó dejar la tela bien estirada.',g=>{
  disco(g,'#fff0cc',0,0,0,.869,.089,44);
  ring(g,canela,0,0,0,.913,.071,44);
  ring(g,mango,0,0,.051,.882,.035,44);
  for(const d of lados)box(g,oro,d*.126,.984,0,.105,.212,.143,.021);
  barra(g,metal,[-.251,1.034,0],[.235,1.034,0],.039);
  barra(g,pizarra,[.204,1.034,0],[.293,1.034,0],.065);
  for(const [x,y,c,r] of [[-.367,.126,lacre,.282],[.039,.411,rosa,.271],[.389,.046,oro,.249]]){
    cord(g,pino,[[0,-.662,.058],[x*.5,-.154,.058],[x,y,.058]],.021,6);
    flor(g,x,y,.079,r,c,tierra,7);
    for(const d of lados)b(g,hoja,x*.5+d*.091,-.287+.191*x,.078,.046,.113,.025,7).rotation.z=-d*.92
  }
  vuelta(30,(s,t,a)=>banda(g,'#cb7d4a',.769*s,.769*t,.05,.078,.021).rotation.z=-a)
});
ficha(oficios,'Carretes de hilo','Me pidieron estos tres colores para arreglar unas cortinas.',
  '¿Me ayudan a mandar los hilos? Les aseguré las puntas con cinta.',g=>{
  for(const [x,y,z,a,c] of [[-.486,.744,-.137,0,'#d03a6b'],[.503,.642,-.151,0,'#269689'],[.006,.4,.631,1.571,'#f5ae30']]){
    const p=pieza(g,x,y,z,a);
    p.scale.y=y<.55?.889:y/.7;
    red(p,c,0,0,0,.356,1.17);
    for(const d of lados){
      red(p,canela,0,d*.609,0,.441,.127);
      red(p,mango,0,d*.662,0,.391,.051);
      red(p,tierra,0,.689*d,0,.111,.011)
    }
    for(let j=-4;j<=4;j++)red(p,c,0,j*.116,0,.375,.089,.366,16);
    for(const r of [.241,-.421])red(p,c,0,0,0,.392,.086,.39,16).rotation.z=r
  }
});
ficha(oficios,'Ovillo de lana','Este ovillo es del color que les faltaba para terminar un chaleco.',
  'Me sobró lana del tejido y quiero enviarla para que la aprovechen.',g=>{
  const p=pieza(g,0,0,0,-.33,.177);
  b(p,'#ac385d',0,0,0,.808,.808,.808,22);
  for(let j=0;j<4;j++){
    const q=pieza(p,0,0,0,[.285,1.288,2.407,-.611][j],[0,.602,.189,-.583][j]);
    for(let i=-2;i<=2;i++){
      const y=i*.139,r=.809+.019*j;
      aro(q,(i+j)%2?'#f67692':'#e15a80',y,Math.sqrt(r*r-y*y),.071,22)
    }
  }
  cord(g,'#e24470',[[.626,-.417,.491],[.8,-.838,.347],[1.21,-.88,.224],[1.365,-.837,.5],[1.137,-.891,.779]],.052,8,4);
  for(const d of lados){
    const x=d*.413+.069;
    barra(g,mango,[.079*d,.169,-.193],[x,1.465,-.219],.038);
    b(g,'#b86637',x,1.482,-.219,.091)
  }
});
ficha(oficios,'Telar de sobremesa','Quiero mandar este telar con el tejido a medio hacer.',
  'Dejé las hebras puestas para que se pueda seguir tejiendo al tiro.',g=>{
  const p=pieza(g,0,0,0,0,0,-.124);
  for(const d of lados){
    box(p,canela,.744*d,0,0,.141,2.216,.156,.04);
    box(p,mango,0,d*.946,.046,1.791,.221,.221,.046);
    for(const j of lados)tornillo(p,j*.741,d*.954,.154,.039)
  }
  for(let j=-7;j<8;j++){
    barra(p,crema,[.085*j,-1.076,.108],[.085*j,1.071,.108],.017,.017,6);
    for(const d of lados)disco(p,tierra,j*.085,.976*d,.168,.024,.04,8)
  }
  for(let j=0;j<14;j++){
    const y=-.786+.071*j;
    const color=[tinta,petroleo,petroleo,crema,oro,lacre,lacre,'#a83439',lacre,lacre,oro,crema,petroleo,tinta][j];
    barra(p,color,[-.657,y,.118],[.657,y,.118],.044,.044,7)
  }
  for(const x of [-.424,0,.424]){
    perfil(p,crema,x,-.319,.152,[[0,.194],[.181,0],[0,-.194],[-.181,0]],.022);
    disco(p,tinta,x,-.319,.176,.087,.011,4)
  }
  box(p,mango,0,.438,.108,1.363,.102,.089,.043).rotation.z=-.131
});
ficha(oficios,'Estuche de acuarelas','¿Se puede mandar esta cajita de acuarelas con el pincel adentro?',
  'Traigo colores para un curso de pintura. Son acuarelas en pastilla.',g=>{
  const p=pieza(g,0,0,0,0,0,-.493);
  box(p,'#155786',0,0,0,2.128,1.364,.218,.104);
  box(p,nieve,0,0,.082,2.029,1.241,.133,.063);
  for(let j=0;j<12;j++){
    const x=(j%6-2.5)*.313,y=.368-Math.floor(j/6)*.384;
    disco(p,metal,x,y,.153,.146,.048,16);
    disco(p,pigmentos[j]||['#8b2340','#844835',tinta,'#61c8e3'][j-8],x,y,.182,.128,.033,16)
  }
  box(p,'#c8d8e1',0,-.373,.149,1.864,.231,.053,.026);
  barra(p,mango,[-.845,-.368,.191],[.359,-.368,.191],.046,.052);
  barra(p,pizarra,[.313,-.369,.192],[.582,-.369,.192],.065,.065);
  lock(p,tierra,[[.547,-.369,.192,.06],[.69,-.369,.192,.071],[.871,-.356,.192,.008]])
});
ficha(oficios,'Timbre de goma','Tallé un timbre de flor para marcar unas bolsitas de papel.',
  '¿Me pueden enviar este timbre? Ya lo limpié para que no manche.',g=>{
  const p=pieza(g,0,0,0,.153,0,.431);
  box(p,canela,0,.304,0,1.558,.32,1.158,.078);
  box(p,tinta,0,.141,0,1.424,.121,1.014,.058);
  box(p,'#db5658',0,.052,0,1.37,.096,.962,.046);
  form(p,'#be432c',[[.436,0],[.437,.416],[.576,.389],[.773,.211],[1.071,.209],[1.441,.412],[1.619,.344],[1.722,0]],28);
  aro(p,oro,.571,.379,.027);aro(p,'#932d2a',1.456,.399,.028);
  const q=pieza(p,0,.001,0,0,0,PI/2);
  flor(q,0,0,0,.418,'#8d354d','#8d354d',7);
  box(p,crema,0,.31,.58,.441,.203,.044,.021);
  flor(p,0,.312,.605,.084,'#822c4f',oro,5)
});
ficha(oficios,'Costurero con cajones','Este costurero va con botones en el primer cajón.',
  '¿Podemos sujetar los cajones con cinta para que no se salgan los botones?',g=>{
  box(g,'#74452f',0,.736,0,1.946,1.399,.992,.083);
  for(const y of [.107,1.406])box(g,mango,0,y,0,2.113,.163,1.123,.058);
  for(let j=0;j<3;j++)for(const d of lados){
    const x=.452*d,y=.39+.382*j;
    box(g,[petroleo,'#42a99d','#e29548'][j],x,y,.501,.857,.344,.23,.046);
    disco(g,tierra,x,y,.61,.112,.039);
    b(g,oro,x,y,.665,.086,.086,.073);
  }
  cord(g,canela,[[-.423,1.476,0],[-.365,1.781,0],[.365,1.781,0],[.423,1.476,0]],.081,9,3);
  for(const d of lados)box(g,oro,d*.422,1.502,0,.252,.092,.252,.044)
});
ficha(oficios,'Torneta de alfarería','¿Me reciben esta torneta? La usaba para pintar piezas de greda.',
  'Va la torneta con una vasija de muestra. ¿Pueden separarlas con cartón?',g=>{
  red(g,petroleo,0,.113,0,.826,.226,.751);
  aro(g,tinta,.047,.804,.038);
  red(g,'#8aa5ad',0,.434,0,.209,.537,.291);
  red(g,tinta,0,.633,0,.456,.141,.528);
  red(g,'#8b9eaa',0,.799,0,1.058,.214);
  red(g,'#d0d7cf',0,.901,0,1.065,.056);
  for(const r of [.521,.746,.963])aro(g,'#8a9c9f',.933,r,.016);
  vuelta(16,(s,t,a)=>box(g,pizarra,s*1.056,.791,t*1.056,.052,.113,.027).rotation.y=a);
  form(g,'#bf6338',[[.922,0],[.933,.275],[1.057,.301],[1.281,.464],[1.535,.397],[1.644,.316],[1.694,.351],[1.747,.334],[1.747,.282],[1.649,.243],[1.352,.36],[1.09,0]],24);
  for(const [y,r] of [[1.201,.421],[1.27,.453],[1.345,.46]])aro(g,'#e9985d',y,r,.031)
});
ficha(oficios,'Tapiz de macramé','Hice este tapiz de macramé para colgarlo en una entrada.',
  '¿Me ayudan a envolver el tapiz sin enredar los flecos?',g=>{
  const c='#eecf99';
  barra(g,canela,[-1.032,1.58,0],[1.032,1.58,0],.071,.071,13);
  cord(g,mango,[[-.927,1.597,0],[0,2.204,0],[.927,1.597,0]],.031,6,1);
  for(let j=-5;j<=5;j++){
    const x=j*.147,y=.076*Math.abs(j);
    const r=ring(g,crema,x,1.576,0,.084,.026,10);r.rotation.y=PI/2;
    for(const d of lados){
      cord(g,c,[[x,1.576,.081*d],[x+d*.034,1.213,0],[x+d*.034,.649,0],[x+d*.034,y,0]],.027,6,1)
    }
    for(let k=0;k<4;k++)b(g,[mango,petroleo,'#3aafa1',canela][k],x,y+.435+.157*k,.036,.093,.106,.074,8);
    barra(g,c,[x,y+.098,0],[x,y-.158,0],.037,.071,8);
    red(g,'#cc653c',x,y+.119,0,.056,.075,.056,9);
  }
});
