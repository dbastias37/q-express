/* Para el que lee. Definiciones y validación comunes al navegador, Node y Worker.
   El marcapáginas y la tinta viajan con cada ejemplar, incluso si cambia de dueño. */
(()=>{
'use strict';
const T=QX.tienda,i=QX.local.i;
const X=i?13.25:23.98,Z=-21.22,door=[23.62,11.46,15.07,11.46,15.07,15.07][i];
const W=i?3.22:1.99,desk=X+(door<X?1:-1)*(i?1.46:1.12);
const categories=[
 {type:'manga',title:'Manga',price:3600,relief:30,power:26,seconds:56,speed:'Lectura de duración media',w:.121,h:.189,deep:.018,grams:213,accent:'#bb3660'},
 {type:'libro',title:'Libro',price:4400,relief:46,power:42,seconds:108,speed:'Lectura prolongada',w:.147,h:.218,deep:.026,grams:394,accent:'#13645a'},
 {type:'revista',title:'Pasatiempos',price:2800,relief:8,power:6,seconds:5,speed:'Por página resuelta',w:.158,h:.232,deep:.007,grams:102,accent:'#9d461d'}
];
const items=[
 ['El regreso de los gigantes','Fantasía · Tomo 1','Mara descubre que los faros de su puerto llevan siglos esperando la señal para volver a caminar.','Nara Sur','#952537'],
 ['YOYOS','Acción · Tomo 1','Una plaza, una cuerda y una apuesta. El último truco de Leo podría encender todas las luces del barrio.','Leo Prado','#a3186c'],
 ['Bajo la misma aula','Romance · Tomo 1','Un dibujo cae al suelo antes de la última clase. La lluvia se encarga de alargar el camino a casa.','Mía Kuro','#993852'],
 ['Cómo llegar a la meditación','Bienestar','Elisa ensaya una pausa entre el timbre de la puerta y el de la próxima ventanilla.','Elisa Mar','#153f5a'],
 ['Sé tu propio jefe sin fracasar','Emprendimiento','Hugo puso un negocio y ahora su jefe le escribe incluso los domingos. Apuntes de su primer año.','Hugo Vera','#9b4514'],
 ['Cocina internacional','Recetario','Seis recetas para viajar por el mundo antes de que termine la hora de colación.','Inés Soto','#ac321e'],
 ['Barrio','Sopas de letras + crucigramas','De la plaza a la bodega. Encuentra las palabras y completa los cruces de tu barrio.','Pasatiempos 01','#106667'],
 ['Viajes','Sopas de letras + crucigramas','Trenes, paisajes y cosas que siempre se quedan fuera de la maleta.','Pasatiempos 02','#b12657'],
 ['Sabores','Sopas de letras + crucigramas','Pistas y palabras escondidas entre la feria y la cocina de la casa.','Pasatiempos 03','#45651a']
].map(([name,flavour,joke,author,color],n)=>{
 const group=Math.floor(n/3),variant=n%3;
 return {...categories[group],id:18+n,readable:true,group,variant,name,flavour,joke,author,color,
   pages:group===2?4:6,vol:group===2?'N.º 0'+(variant+1):group===1?'Tapa dura':'Tomo 01',
   x:X+(group-1)*1.11,y:1.774-.444*variant,z:Z}
});
T.catalogo.push(...items);
const counter=[desk-.712,desk+.712,-17.71,-17.08,.946,'caja librería'];
T.counters.push(counter);
const is=g=>!!T.catalogo[g?.id]?.readable;
const inside=p=>Math.abs(p.x-X)<W&&p.z< -15.32&&p.z> -21.85&&p.y<.23;
function aim(p,[u,v,w],see){
 if(!inside(p)||w>=-.02||p.z<=Z)return;
 const d=(Z-p.z)/w,x=p.x+d*u,y=p.y+1.62+d*v;
 const book=items.find(t=>Math.abs(x-t.x)<.538&&Math.abs(y-t.y)<.219);
 if(book&&d<2.32&&see({x,y,z:Z,ignore:'lecturas'}))return book.id
}
const fresh=p=>({open:p.type!=='manga',page:0,used:0,marks:{},solved:[],streak:0});
function bag(l,occupied){
 if(occupied||l.held&&!is(l.held))throw Error('Deja primero lo que llevas en la mano');
 if(!l.held&&!l.book)throw Error('El compartimento de lectura está vacío');
 const prev=l.book;l.book=l.held;l.held=prev||null;
 return l.held?T.catalogo[l.held.id].name+' en la mano':'Lectura guardada · B para recuperarla'
}
function apply(l,s,g,c){
 const p=T.catalogo[g.id],practice=s.practice&&s.one;
 const ensure=(ok,msg)=>{if(!ok)throw Error(msg)};
 if(c.k==='unwrap'){
   ensure(p.type==='manga'&&!g.open,'Ya está sin plástico');g.open=true;return 'Plástico retirado · E para leer'
 }
 ensure(g.open,'Retira el plástico del manga');
 if(c.k==='read'){
   if(p.type==='revista'||g.used)return '';
   if(!practice&&(l.rest>1e-6||l.effect))return 'Puedes leer ahora y activar la pausa cuando termine el efecto anterior';
   g.used=1;l.effect={id:p.id,left:p.seconds};
   l.rest=practice?0:s.demo?p.seconds:Math.max(T.cooldown,p.seconds);
   return 'Pausa de lectura · '+p.seconds+' s'
 }
 if(c.k==='page'){
   ensure(Number.isInteger(c.page)&&c.page>=0&&c.page<p.pages,'Página inválida');
   g.page=c.page;return ''
 }
 ensure(c.k==='ink'&&p.type==='revista','Acción de lectura no válida');
 const page=c.page;
 ensure(Number.isInteger(page)&&page>=0&&page<p.pages&&!g.solved.includes(page),'Esa página ya está resuelta o no existe');
 const puzzle=QX.retos18[p.variant][page];
 let won=false;
 if(puzzle.words){
   const word=puzzle.lines.findIndex(([a,b])=>a===c.a&&b===c.b||a===c.b&&b===c.a);
   ensure(word>=0,'Busca una palabra de la lista');
   const prev=g.marks[page]||[];
   ensure(!prev.includes(word),'Ya marcaste esa palabra');
   g.marks[page]=[...prev,word];won=prev.length+1===puzzle.words.length;
 }else{
   const v=c.letters;
   ensure(typeof v==='string'&&v.length===puzzle.solution.length&&/^[A-ZÑ.]+$/.test(v),'Escritura inválida');
   g.marks[page]=v;won=v===puzzle.solution;
 }
 g.page=page;
 if(!won)return '';
 // El servidor calcula el premio una vez. Las páginas resueltas quedan a la vista.
 g.solved.push(page);
 g.streak=g.lastPage!=null&&Math.abs(page-g.lastPage)===1?g.streak+1:1;g.lastPage=page;
 const bonus=g.streak%2===0?3:0;
 l.bursts??=[];l.bursts.push({left:p.seconds,relief:p.relief+bonus,power:p.power,duration:p.seconds});
 return (bonus?'¡Dos seguidas!':'¡Página resuelta!')+' · −'+(p.relief+bonus)+' de estrés'
}
QX.libreria={X,Z,W,door,desk,counter,items,is,inside,aim,fresh,bag,apply};
})();
