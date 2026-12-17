/* DOPAMINE MAXXING. Datos, desgaste y propiedad compartidos por cliente, servidor y Worker. */
(()=>{
'use strict';
const T=QX.tienda,base=9,X=5.88+QX.local.juguetes,Z=-21.06;
const groups=[
 {type:'giro',title:'Spinner',action:'Dar impulso',speed:'Giro rápido',price:4000,relief:16,power:42,seconds:9,uses:20,h:.087,r:.044,grams:64,vol:'Ø 87 mm',accent:'#b04712'},
 {type:'gel',title:'Squishy',action:'Apretar',speed:'Alivio suave',price:3000,relief:6,power:24,seconds:68,uses:40,h:.075,r:.039,grams:108,vol:'75 mm',accent:'#a22662'},
 {type:'clic',title:'Teclado fidget',action:'Pulsar tecla',speed:'Ritmo gradual',price:3500,relief:12,power:32,seconds:34,uses:120,h:.092,r:.024,grams:58,vol:'4 teclas',accent:'#126468'}
];
const items=[
 ['Sol','Amarillo','Gira más rápido que la fila. Igual le toca esperar.','#ffcb1c'],
 ['Grafito','Negro brillante','El único rodamiento de la empresa que sí tiene mantención.','#222431'],
 ['Chicle','Rosa intenso','Da vueltas sin tener que pedirle permiso a Despacho.','#fc3787'],
 ['Chanchito','Espuma rosa','Apretado a fin de mes, igual que tú.','#ff929e'],
 ['Quesito','Espuma con hoyitos','Tiene menos hoyos que el inventario del lunes.','#ffb124'],
 ['Burbuja','Gel con perlas','Todas las bolitas están contadas. Por favor, no pidas el Excel.','#894bce'],
 ['Cristal','Interruptores luminosos','Cuatro teclas y ninguna sirve para responder correos.','#0497c2'],
 ['Menta','Tonos pastel','Suena a que estás trabajando. Aprovecha.','#79d9b8'],
 ['Aurora','Luz multicolor','El único teclado donde da gusto apretar cualquier cosa.','#cc86ef']
].map(([name,flavour,joke,color],k)=>{
 const family=Math.floor(k/3),variant=k%3;
 return {...groups[family],id:k+base,toy:true,family,variant,name,flavour,joke,color,
   wide:family===1?.129:.145,tall:family===1?.151:.208,deep:family===1?.095:family===0?.026:.044,
   x:X+(family-1)*2.43+(variant-1)*.65}
});
T.catalogo.push(...items);
const toy=g=>!!T.catalogo[g?.id]?.toy;
const left=g=>Math.max(0,(T.catalogo[g?.id]?.uses||0)-(g?.used||0));
const owned=l=>[...(l?.pocket||[]),...(toy(l?.held)?[l.held]:[])];
const reserve=(l,id)=>{if(l.offhand?.id===id||owned(l).some(v=>v.id===id))throw Error('Ya tienes este modelo en el bolsillo o en la mano')};
function reset(s){
 const cargo=s.players.map(p=>owned(p.life).concat(toy(p.life?.offhand)?[p.life.offhand]:[]).filter(g=>left(g)>0));
 for(let i=0;i<cargo.length;i++){
   if(s.players[i].life)s.players[i].life.pocket=cargo[i];
   for(const g of cargo[i])s.nextGood=Math.max(g.key,s.nextGood)
 }
}
function equip(l,key,occupied){
 if(occupied||l.held&&!toy(l.held))throw Error('Deja primero lo que llevas en la mano');
 const all=owned(l),wanted=key===0?null:all.find(g=>g.key===key);
 if(key!==0&&!wanted)throw Error('No tienes ese juguete');
 if(wanted&&!left(wanted)&&wanted!==l.held)throw Error('Ese juguete está roto');
 if(l.held&&!left(l.held)&&wanted!==l.held)throw Error('Bota primero el juguete roto en un basurero');
 const old=l.held;
 l.held=wanted;l.pocket=all.filter(g=>g!==wanted);
 return wanted?T.catalogo[wanted.id].name+' en la mano':old?'Guardado en el bolsillo':'Mano libre'
}
function play(l,s,g,c){
 const p=T.catalogo[g.id];
 if(!left(g))throw Error('Se rompió · Busca un basurero');
 if(!g.open){
   g.open=true;return p.name+' · Fuera del envase'
 }
 if(p.family===2){
   if(c.finger!=null&&(!Number.isInteger(c.finger)||c.finger<0||c.finger>3))throw Error('Tecla inválida');
   g.finger=c.finger??((g.finger??-1)+1)%4
 }
 g.used=(g.used||0)+1;
 let grant=false;
 if(l.rest<=1e-6&&!l.effect){
   grant=true;l.effect={id:p.id,left:p.seconds,shield:p.family===0};l.rest=s.demo?p.seconds:Math.max(T.cooldown,p.seconds);
 }
 if(!left(g)){g.broken=true;return p.name+' se rompió · Déjalo o bótalo'}
 return grant?p.name+(s.phase==='prep'?' · Alivio al abrir la sucursal':' · '+p.speed):''
}
function aim(p,ray,see){
 const [u,v,w]=ray;
 if(Math.abs(p.x-X)>4.9||p.z<=Z||w>=-.02)return;
 const d=(Z-p.z)/w,x=p.x+d*u,y=p.y+1.62+d*v;
 if(y<.375||y>2.064||d>2.32||!see({x,y,z:Z,ignore:'juguetes'}))return;
 return items.find(o=>Math.abs(o.x-x)<.325)?.id
}
function half(g){
 const p=T.catalogo[g.id];
 return !g.open?p.deep/2:p.family===0?.009:p.family===1?(p.variant===0?.034:p.variant===1?.036:.0375):.018
}
QX.dopamine={X,Z,groups,items,toy,left,owned,reserve,equip,play,aim,half,reset};
T.counters.push([7.74,9.85,-17.99,-17.25,.96,'caja DOPAMINE MAXXING'],[1.75,3.94,-18.01,-17.26,.90,'isla DOPAMINE MAXXING']);
for(const a of T.counters.slice(-2)){a[0]+=QX.local.juguetes;a[1]+=QX.local.juguetes}
T.bins.push({x:10.19+QX.local.juguetes,y:.81,z:-16.20,ignore:'basurero'})
})();
