// El plan se sortea una vez por jornada y se guarda junto a las órdenes.
// Local, Node y Worker usan las mismas medidas, plazos y comprobaciones.
(()=>{
'use strict';
const goods={
 discos:{name:'CDs',text:'un juego de CDs',g:175,h:.063,w:.142},
 estuche:{name:'Cajas de CD',text:'unas cajas de CD',g:285,h:.039,w:.151},
 figura:{name:'Zorrito',text:'una estatuilla de zorro',g:390,h:.198,w:.146},
 camara:{name:'Cámara',text:'una cámara de fotos',g:475,h:.116,w:.153},
 reloj:{name:'Despertador',text:'un reloj despertador',g:305,h:.159,w:.136},
 zapatilla:{name:'Zapatilla',text:'una zapatilla deportiva',g:345,h:.132,w:.308,big:true},
 audifonos:{name:'Audífonos',text:'unos audífonos',g:365,h:.118,w:.259,big:true},
 libros:{name:'Libros',text:'una trilogía de libros',g:1510,h:.116,w:.28,big:true},
 taza:{name:'Taza',text:'una taza de cerámica',g:330,h:.115,w:.13},
 cactus:{name:'Cactus',text:'un cactus en su macetero',g:540,h:.194,w:.126},
 planta:{name:'Suculenta',text:'una suculenta',g:460,h:.153,w:.135},
 vino:{name:'Botella de vino',text:'una botella de vino',g:1260,h:.095,w:.332,big:true},
 chaleco:{name:'Chaleco',text:'un chaleco doblado',g:630,h:.102,w:.32,big:true},
 maceta:{name:'Macetero',text:'un macetero pintado a mano',g:1130,h:.184,w:.206,big:true}
};
const tools={box:'Caja de cartón',foam:'Plumavit',tape:'Cinta Q-Express'};
const small=Object.keys(goods).filter(k=>!goods[k].big),large=Object.keys(goods).filter(k=>goods[k].big);
const portions=10,interval=275,fall=490,fold=880,seal=1100,slide=300;
const pad=QX.numero;
const surfaces=[];
for(const w of QX.local.envios){
 const center=QX.puestos[w-1].x-.695;
 const x=QX.puestos[w-1].x;
 const site=(name,x,y,z,r)=>QX.sitios[name+w]={id:name+w,x,y,z,r,ignore:'mesón'};
 site('drawer',x,.675,4.987,.335);
 site('handle',x,.555,5.331,.108);
 site('stock',x-.208,.716,5.145,.137);
 site('foam',x+.077,.732,5.153,.092);
 site('tape',x+.292,.722,5.15,.092);
 site('goods',center-.125,1.108,3.97,.19);
 const mat=site('pack',center-.595,.95,4.676,.27);surfaces.push(mat);
 site('work',mat.x,1.2,mat.z,.26)
}
function generate(day,total,random=Math.random){
 if(day<2)return {};
 // Mezclar sin repetir artículos del mismo tamaño hasta agotar su grupo.
 const bags=new Map();
 const pick=(group,except)=>{
   let bag=bags.get(group);
   if(!bag?.length){bag=group.slice();bags.set(group,bag)}
   const candidates=bag.filter(k=>k!==except);
   const id=candidates[Math.floor(random()*candidates.length)];
   bag.splice(bag.indexOf(id),1);return id
 };
 const indexes=Array.from({length:total},(_,n)=>n);
 const count=Math.round(total*Math.min(.68,.5+.04*(day-2)));
 const plan={};
 for(let j=0;j<count;j++){
   const [index]=indexes.splice(day===2&&!j?0:Math.floor(random()*indexes.length),1);
   const type=random(),a=pick(type<.33?large:small);
   const items=type<.56?[a]:[a,pick(small,a)];
   plan[index]={items,phrase:Math.floor(random()*4)}
 }
 return plan
}
function create({items,phrase,articulos22,linea22,especial22}){
 return {items,phrase,...especial22&&{especial22},...articulos22&&{articulos22:[...articulos22]},...linea22!=null&&{linea22},
   inside:0,pours:[],tare:215,net:items.reduce((n,id)=>n+goods[id].g,0)}
}
// items conserva las masas, los puntos de apoyo y el tamaño de la pieza.
// Los pedidos antiguos siguen usando la etiqueta de la geometría original.
const articulo=(p,j=0)=>QX.catalogo22.objetos[p.articulos22?.[j]];
const nombre=(p,j)=>p.especial22?QX.clientes22.nombreEspecial(p.especial22):articulo(p,j)?.nombre||goods[p.items[j]].name;
const minuscula=s=>s.replace(/^([A-ZÁÉÍÓÚÑ])(?=[a-záéíóúñ])/,l=>l.toLowerCase());
const contents=p=>p.items.map((_,j)=>nombre(p,j)).join(' + ');
// Las etiquetas se imprimen sin artículo. Al hablar distinguimos, por
// ejemplo, «una consola», «un arpa» y «unos audífonos».
const femenino=new Set(('Consola Palanca Alfombra Colección Radio Guitarra Zampoña Trompeta Cámara Videocámara Interfaz '+
 'Impresora Aspiradora Suculenta Jardinera Regadera Casita Carretilla Lata Caja Barra Taza Tetera Cafetera Olla '+
 'Jabonera Huincha Brocha Prensa Escuadra Paleta Torneta Pila Revista Guía Bebida Bufanda Chaqueta Llama Locomotora '+
 'Torre Pelota Raqueta Máscara Tabla Medalla Copa Estatuilla Figura').split(' '));
const plural=new Set('Bongós Audífonos Pinceles Carretes Botines Mitones Jeans Calcetines Cubos'.split(' '));
const pluralesF=new Set('Maracas Zapatillas Botas Chalas Pantuflas Paletas'.split(' '));
const pares={Uslero:'un uslero y una tabla',Salero:'un salero y un pimentero',Pala:'una pala y una escobilla'};
const envases={Mermelada:'un frasco de ',Miel:'un frasco de ',Duraznos:'una lata de ',Café:'una bolsa de ',Aceite:'una botella de '};
function describir(s){
 const sustantivo=s.split(' ')[0];
 const prefijo=envases[sustantivo]||(femenino.has(sustantivo)?'una ':plural.has(sustantivo)?'unos ':pluralesF.has(sustantivo)?'unas ':'un ');
 return pares[sustantivo]||prefijo+minuscula(s)
}
const detalle=p=>p.especial22?nombre(p,0):p.items.map((k,j)=>articulo(p,j)?describir(nombre(p,j)):goods[k].text).join(' y ');
function text(p,city){
 if(p.especial22)return QX.clientes22.dialogoEspecial(p).entrada;
 const primero=articulo(p);
 if(primero){
   // Las historias de la campaña ya incluyen el motivo de la visita.
   if(p.linea22==null)return 'El envío lleva '+detalle(p)+'. ¿Me arman el paquete para '+city+'?';
   const frase=primero.frases[p.linea22];
   const extra=p.items.length===2?' También traje '+describir(nombre(p,1))+'.':'';
   const destino=['El paquete va a '+city+'.','Es un paquete para '+city+'.',
     'Necesito mandar el paquete a '+city+'.','En '+city+' esperan el paquete.'];
   return frase+extra+' '+destino[p.phrase]
 }
 const what=detalle(p);
 return [
   'Traje '+what+' para enviar a '+city+'. ¿Me lo podrían embalar, por favor?',
   'No encontré una caja en la casa. ¿Me ayudan a empacar '+what+' para '+city+'?',
   'Voy a mandar '+what+' a '+city+'. ¿Podrían armarme el paquete acá?',
   'Es un regalo para alguien en '+city+'. Traje '+what+'. ¿Me lo embalan con cuidado?'
 ][p.phrase]
}
const progress=p=>p.pours.length/portions;
function wait(p,clock){
 return Math.max(0,(p.tapeAt!=null?p.tapeAt+seal:p.foldAt!=null?p.foldAt+fold:
    p.pours.length?p.pours.at(-1)+(p.pours.length===portions?fall:interval):
    p.dropAt!=null?p.dropAt+fall:p.placedAt!=null?p.placedAt+400:0)-clock)
}
// Una sola descripción del siguiente paso alimenta la flecha, la mira y las reglas.
function step(p,w,hand,drawer,clock){
 if(!p||p.agreedAt==null||p.done)return null;
 const work='work'+w;
 const task=(op,target,title,detail)=>({op,target,title,detail,win:w});
 const kit=(type,prompt)=>drawer?.open?
   task(type,(type==='box'?'stock':type)+w,'Sacar '+tools[type].toLowerCase().replace('q-express','Q-Express'),prompt):
   task('open','drawer'+w,'Abrir cajón de embalaje','Bajo el PC '+pad(w)+' · '+tools[type]);
 if(p.tapeAt!=null)return task('wait',work,'Sellando la caja…','Después llévala a la balanza '+QX.numero(w===6?6:4));
 if(hand){
   switch(hand.what){
     case 'box':return task('place',work,'Poner caja en el mesón','Ventanilla '+pad(w)+' · Sobre el tapete');
     case 'item':return task('drop',work,'Guardar '+minuscula(nombre(p,p.inside)),'Dentro de la caja · '+(p.inside+1)+' de '+p.items.length);
     case 'foam':return task('pour',work,'Mantén E para echar plumavit','Suelta para pausar · '+Math.round(progress(p)*100)+' %');
     case 'tape':return task('seal',work,'Sellar con cinta Q-Express','Sobre la unión de las solapas')
   }
 }
 if(p.placedAt==null)return kit('box','Apunta a las cajas del lado izquierdo');
 if(wait(p,clock))return task('wait',work,p.foldAt!=null?'Cerrando solapas…':p.pours.length?'Asentando el relleno…':'Acomodando…','Ventanilla '+pad(w));
 if(p.inside<p.items.length)return task('item','goods'+w,'Tomar '+minuscula(nombre(p,p.inside)),'Del cliente · '+(p.inside+1)+' de '+p.items.length);
 if(p.pours.length<portions)return kit('foam','Toma el dosificador del centro');
 if(p.foldAt==null)return task('fold',work,'Cerrar las solapas','Relleno completo');
 return kit('tape','El rollo está a la derecha')
}
function command({s,b,p,w,x,near,check,free,log,active}){
 check(s.drawers&&QX.local.envios.includes(w)&&s.phase==='live','Usa un puesto de envíos durante la atención');
 const drawer=s.drawers[w],pack=b?.pack;
 const move=open=>{
   drawer.open=open;drawer.at=s.clock;log('drawer14','',w)
 };
 if(x==='open'||x==='shut'){
   free();check(drawer.open===(x==='shut'),'El cajón ya cambió de posición');
   near((drawer.open?'handle':'drawer')+w);
   check(s.clock-drawer.at>=slide,'Espera el cajón');move(!drawer.open);return ''
 }
 check(pack&&b.loc==='turno'&&active.some(o=>o.code===b.id&&o.win===w),'Ese envío no está en este puesto');
 check(!s.players.some(a=>a!==p&&a.bundle?.code===b.id),'Tu compañero lleva el material. Apúntale para recibirlo.');
 const hand=p.bundle;
 if(!hand)free();
 else check(hand.code===b.id&&hand.win===w,'Termina lo que tienes en las manos');
 const next=step(pack,w,hand,drawer,s.clock);
 check(next&&next.op===x&&x!=='wait','Sigue el paso indicado para este envío');
 near(next.target);
 check(!wait(pack,s.clock),'Espera que termine el movimiento');
 const hold=what=>{p.bundle={what,code:b.id,win:w,at:s.clock};log('tomar',b.id)};
 switch(x){
   case 'box':case 'foam':case 'tape':
     check(s.clock-drawer.at>=slide,'Espera que se abra el cajón');
     hold(x);move(false);break;
   case 'place':
     pack.placedAt=s.clock;p.bundle=null;log('carton14',b.id);break;
   case 'item':hold('item');break;
   case 'drop':
     p.bundle=null;pack.inside++;pack.dropAt=s.clock;log('objeto14',b.id,pack.items[pack.inside-1]);break;
   case 'pour':
     pack.pourBy=p.id;pack.pours.push(s.clock);log('espuma14',b.id,pack.pours.length);
     if(pack.pours.length===portions)p.bundle=null;
     break;
   case 'fold':pack.foldBy=p.id;pack.foldAt=s.clock;log('doblar14',b.id);break;
   case 'seal':
     p.bundle=null;pack.sealBy=p.id;pack.tapeAt=s.clock;log('cinta14',b.id);break
 }
 return ''
}
QX.embalaje={goods,tools,surfaces,generate,create,articulo,nombre,minuscula,describir,detalle,contents,text,step,wait,command,progress,portions,interval,fall,fold,seal,slide};
})();
