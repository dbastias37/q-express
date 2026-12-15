// La semilla de cada guion es el índice global. Al conciliar sólo se permutan
// los folios de retiro. Horas, personas, carga, incidencias y embalajes persisten.
(()=>{
const vecinos=[
 [
  ['Maritza Ríos','Soy la vecina de la esquina. Vengo por mi pedido.','Llegué caminando y volví con mi caja antes de que hirviera el agua.'],
  ['Natalia Soto','Vengo por las camisetas del curso. Traje el folio.','Hay dos Soto y le achuntaron a la primera.'],
  ['Gabriel Soto','Soy el otro Soto. La mía trae los diplomas.','No tuve que llevarme las camisetas del curso.'],
  ['Caro Uribe','Ya tocó el timbre. Vengo a buscar el encargo del curso.','Alcancé a pasar antes de ir a buscar a los niños.'],
  ['Beto León','Es para mi colección. Ojo con la edición, porfa.','La caja quedó mejor que la portada del disco.'],
  ['Dani Araya','¿Me dan una mano? Salgo a entrenar en un rato.','Hasta la zapatilla viaja más cómoda que yo.']
 ],[
  ['Raúl Vega','Abro el puesto a las ocho. Estos son los letreros de la feria.','Alcancé a armar el puesto antes de que abrieran los demás.'],
  ['Sol Molina','Traigo un pedido de la disquería del puente.','Viajó bien hasta el lado B.'],
  ['Lucho Pérez','El canasto me lo mandaron desde el campo.','Pasé por el puente y salí al tiro con mi canasto.'],
  ['Eva Muñoz','Vengo de la feria con un encargo bien delicado.','Mis tazones llegaron enteritos.'],
  ['Simón Bruna','Traigo la boleta del puesto de flores.','Volví con la caja justo antes del reparto.'],
  ['Patricio Núñez','¿Y a mí quién me lleva de vuelta?','Me bajé último de la micro, pero igual me atendieron.']
 ],[
  ['Paula Rojas','Soy la ilustradora de la muestra. Esta es la primera pieza.','Mi zorro salió para la expo con casa propia.'],
  ['Santi Roco','Son miniaturas para la maqueta de la galería.','Dejaron cada pieza bien afirmada.'],
  ['Luz Guerra','Necesito esto para la prueba de sonido.','Alcancé el ensayo y hasta me sobró tiempo.'],
  ['Fabián Jara','Vengo por la caja de la academia, ¿estará al fondo?','Me encontraron la caja en medio del galpón.'],
  ['Greta Toro','Es un regalo. Reconozco el papel, hay otro igual.','El folio me salvó de llevarme otro regalo.'],
  ['Yuri Bravo','Me cambiaron el andén. Pasé por mi pedido antes de partir.','La sucursal es enorme y apareció mi paquete al tiro.']
 ]
];
const combos=[
 [['zapatilla'],['discos','estuche'],['camara'],['libros'],['reloj','taza'],['audifonos'],['estuche','figura']],
 [['taza','cactus'],['discos'],['maceta'],['taza','planta'],['figura','reloj'],['vino'],['estuche','discos']],
 [['figura'],['figura','cactus'],['camara','reloj'],['audifonos'],['chaleco'],['planta','figura'],['discos','estuche'],['zapatilla']]
];
vecinos.push([
 ['Bárbara Ulloa','Me bajo acá entre dos líneas. ¿Alcanzo a retirar?','Alcancé a hacer la combinación.'],
 ['Lalo Vidal','Traigo las partituras para la función del sábado.','Nos salvaron el estreno.'],
 ['Pilar Díaz','El bolso de mi hija viene con el nombre del colegio.','La niña lo estrenó en el paseo.'],
 ['Mauro Solís','Ando con poco tiempo. Acaba de llegar mi tren.','Me atendieron a tiempo y alcancé el tren de vuelta.'],
 ['Irma Tapia','Mi hermana me manda los libros desde el sur.','Ya vamos en el tercer tomo.'],
 ['Nico Neira','Hoy cantamos en la plaza. ¿Vino el amplificador?','Probamos sonido a la hora.']
],[
 ['Olga Mena','Soy de la caleta. Vengo por el pedido de la cooperativa.','Nos juntamos a abrirlo en el muelle.'],
 ['Rodrigo Araya','¿Me despachas esta caja del Santa Rosa?','Llegó al barco antes de salir.'],
 ['Ana Vera','Estoy buscando los repuestos de la lancha de mi papá.','Al fin volvimos a navegar.'],
 ['Lautaro Soto','Ayer llegó la carga de la isla. ¿Estará lo mío?','Se veía el puerto por la ventana.'],
 ['Cata Lagos','Son recuerdos de la bahía. Cuidado con la loza.','Ni una trizadura. Se pasaron.'],
 ['Rafael Salas','Mi abuelo siempre anota los viajes a mano. Va su cuaderno.','El viejo feliz con la copia de su bitácora.']
],[
 ['Flor Flores','Primera vez en la Central. Casi me bajo un paradero antes.','Se ve el letrero desde el avión.'],
 ['Matías Arias','Es para mi hijo. Se pasa las tardes dibujando aviones.','Puso la dedicatoria en el velador.'],
 ['Andrea Molina','Vengo a retirar el encargo de todo el taller.','Por fin llegó la encomienda del taller.'],
 ['Benja Peña','Quiero mandar esto antes de irme. ¿Me queda tiempo?','Lo mandaron en el último camión.'],
 ['Sara Paz','Vengo de vuelta de ver a mis nietos. Se me quedó una maleta.','Ya está todo en casa.'],
 ['Maritza Ríos','¿Se acuerda de mí? Me atendió el primer día en Cordillera.','Me reconoció después de tantas cajas. Que le vaya bonito.']
]);
combos.push(
 [['libros'],['discos','estuche'],['reloj','camara'],['audifonos'],['planta','cactus'],['chaleco'],['estuche','taza'],['zapatilla']],
 [['taza','taza'],['reloj','estuche'],['vino'],['camara','figura'],['maceta'],['libros'],['planta','taza'],['chaleco']],
 [['figura','reloj'],['camara','discos'],['chaleco'],['audifonos'],['zapatilla'],['libros'],['taza','cactus'],['maceta'],['figura','estuche']]);
const especiales={
 21:[[0,0],[2,3]],22:[[1,2]],23:[['e0',1]],24:[[1,4]],25:[['e0',5,'Le mando a la banda el horario del concierto.']],26:[[0,0,'Esta vez vengo con tiempo. Me cambiaron de turno.']],27:[[0,3,'¡Alcancé el último expreso!'],[3,5]],
 28:[[0,0],[2,3]],29:[['e0',1]],30:[[1,2]],31:[[0,3,'Hoy parto a la isla. Vine por la última caja.']],32:[['e0',4]],33:[[0,0,'Vengo por las fotos del aniversario de la caleta.']],34:[['e15',5]],
 35:[[0,0],[1,2]],36:[[1,4]],37:[['e0',1]],38:[[0,3,'Vuelvo por lo que mandaron del terminal.']],39:[['e17',1,'Mi hijo terminó el dibujo. Se lo vamos a mandar a la abuela.']],40:[[0,4,'Mi nieta me mandó un dibujo con mi maleta.']],41:[[0,5],['e18',3,'Es el último, ¿cierto? Ojalá alcance a llegar para el cumpleaños.']],
 3:[[0,5,'Ayer dejé las zapatillas. Hoy vengo por el buzo del equipo.','Me revisaron el folio y me fui a entrenar.']],
 7:[[0,2,'¿Acá también puedo retirar por la 01? Me llegó un canasto de mimbre.']],
 12:[[0,4,'Esta vez mandaron tres cajas para el puesto de flores.']],
 14:[[1,3]],17:[[0,1,'Ya entregué la maqueta. Ahora tengo que mandar los materiales.','¡La caja llegó justo a la otra punta!']],
 0:[[0,0]],1:[[0,1],[1,2]],2:[['e0',5]],4:[[7,3],[8,1,'Volví por la lista del paseo.'],[10,2,'Ahora me encargaron las colaciones.'],[11,0,'Me mandaron a buscar los distintivos del curso.']],5:[['e0',4]],
 6:[[0,3,'Volví por la foto de curso. ¡Ahora sí salió todo el cuarto B!','Primero la lista y hoy la foto. ¡Gracias por acordarse!'],[1,1,'La foto grande es la de mi hija.'],[2,2,'El estudio mandó las tres cajas juntas.']],
 8:[[0,0],[1,2],[2,4]],9:[['e0',1],['e1',3]],10:[['e0',1,'Ayer envié los pedidos. Hoy traje un disco que va con su estuche.','La disquería va a seguir despachando por acá.']],11:[['e0',3]],
 13:[[2,0,'Hoy cerré el puesto y me vine en la micro con todos.','Me reconocieron hasta sin el delantal de la feria.'],[33,5]],
 15:[[0,4]],16:[['e0',0],['e1',1]],18:[['e0',2]],19:[[37,5]],
 20:[['e0',0,'Se acabó la feria. Vengo a despachar las últimas piezas.','¡Se vendió hasta el zorro de la vitrina!']]
};
const refs={5:['Edición en vivo','Edición de estudio'],10:['Prensado nacional','Prensado importado'],12:['Puesto 27','Puesto 72'],16:['Muestra de verano','Muestra de invierno'],18:['Ensayo general','Prueba de sonido'],20:['Cierre de feria','Apertura de feria']};
Object.assign(refs,{23:['Función del sábado','Función del jueves'],25:['Concierto de las ocho','Concierto de las seis'],29:['Santa Rosa','Santa Rita'],32:['Loza de la bahía','Loza de la isla'],34:['Bitácora de invierno','Bitácora de verano'],37:['Para mi piloto','Para mi capitán'],39:['Dibujo de Julián','Dibujo de Juan'],41:['Feliz cumpleaños','Feliz aniversario']});
const dos=x=>String(x).padStart(2,'0');
function empaques(p){
 const {i,E,M,sede,dia}=p,bags=combos[sede],result={},used=[];
 const exact={2:['zapatilla','discos estuche'],5:['discos estuche'],10:['discos'],16:['figura','figura cactus'],18:['camara reloj','audifonos'],20:['figura planta','chaleco','discos estuche','zapatilla','camara reloj','audifonos','figura cactus','libros']};
 const skip=i===10?1:[9,11].includes(i)?2:0;
 const indices=Array.from({length:E},(_,j)=>j).filter(j=>i===10?j!==1:![9,11].includes(i)||j>=2);
 for(let k=0;k<M;k++){
   const j=indices[Math.floor(k*indices.length/M)];
   let items=exact[i]?.[k]?.split(' ')||bags[(k+dia+skip)%bags.length];
   if(used.at(-1)===items.join())items=bags[(k+dia+skip+1)%bags.length];
   used.push(items.join());result[j]={items:[...items],phrase:(j+i)%4}
 }
 return result
}
function secuencia(p){
 const {C,E,i}=p,n=C+E;
 let start=({0:'rerer',1:'rre',4:'rerrerrererr',6:'rrre',8:'rrre',9:'eer',10:'ree',12:'rrre',14:'er',15:'rerer',16:'ee',17:'ee',18:'ree',20:'erre',21:'rrrere',22:'rree',23:'eerre',24:'rrer',25:'erre',26:'rerer',27:'rrrre',28:'rrre',29:'eree',30:'rrere',31:'rrrrer',32:'eerr',33:'reree',34:'reer',35:'rreer',36:'rrrrre',37:'erer',38:'rrerre',39:'eerrr',40:'rereer',41:'rerrrere'})[i]||'re';
 let result=[...start],left=E-result.filter(c=>c==='e').length;
 const available=n-start.length-Number(i===13);
 for(let j=0;j<available;j++)result.push(Math.floor((j+1)*left/available)>Math.floor(j*left/available)?'e':'r');
 if(i===13)result.push('r');
 // En la tanda de apoderados se intercalan trámites listos.
 if(i===4)result=[...'rerererrrerrrerrre'];
 return result
}
// Las identidades y los artículos dependen del guion, nunca del orden en
// que se abren las salas. Cada partida recibe su propia copia del día.
const visitas=QX.planes.map(p=>{
 const i=p.i,solicitudes=secuencia(p).map(t=>({tipo:t==='e'?'envio':'retiro'}));
 const per=especiales[i]||[[0,(i+2)%6]];
 for(const [j,k,frase,resena] of per){
   const d=typeof j==='string'?solicitudes.filter(a=>a.tipo==='envio')[+j.slice(1)]:solicitudes[j];
   const [nombre,entrada,comentario]=vecinos[p.sede][k];
   d.perfil={nombre,entrada:frase||entrada,resena:resena||comentario,despedida:'¡Gracias, que te vaya bien!',style:[1,18,3,19,6,21,2,20,4,22,5,7,8,9,10,11,12,18][(p.sede*6+k)%18]}
 }
 return {solicitudes,pack:empaques(p)}
});
QX.clientes22.repartir(visitas);
function crear(config,i,level,casos=true){
 const p=QX.planes[i],sede=QX.sedes[p.sede];
 const {solicitudes,pack}=JSON.parse(JSON.stringify(visitas[i]));
 const lote=String(i+1).padStart(3,'0'),cantidad=p.C+p.E;
 const create=(n,out=false)=>{
   const r=(n+i+(out?1:0))%3,numero=1+(i*13+n+(out?50:0))%99;
   const codigo=config.rutas[r].sigla+'-'+dos(numero);
   const gramos=!i&&!out?[1720,4850,3160][n]:560+10*((49*i+97*n+(out?179:116))%502);
   return {codigo,canal:'B'+(r+1),gramos}
 };
 const cargaDeclarada=Array.from({length:p.C},(_,n)=>create(n));
 const lotes=i>=21?(i%7===6||p.sede===5?[.23,.48,.79]:i%2?[.32,.64]:[.54]).map(v=>Math.round(v*cantidad)):i===20?[14,28]:[5,7,9,11,13,15,17,19].includes(i)?[Math.ceil(cantidad/2)]:[Math.ceil(cantidad*.45),Math.ceil(cantidad*.78)];
 const casosDia={},extra=(p.C-3)*16+(p.E-2)*32+p.M*26+(p.sede===1?2:p.sede===2?4:0)*cantidad;
 let r=0,e=0,at=0;
 for(const [j,turno] of solicitudes.entries()){
   const envio=turno.tipo==='envio',tanda=lotes.filter(k=>k<=j).length;
   const d=envio?{...create(e,true),tipo:'envio',formato:i===9&&e<2?'mediana':['mediana','pequeña','grande'][(i+e)%3]}:{codigo:cargaDeclarada[r].codigo,tipo:'retiro'};
   if(j)at+=i>=21?(lotes.includes(j)?[48,74,83][p.sede-3]:p.sede===3?2+(j+i)%2:4+(j+i)%5):i===4&&j>=7&&j<=11?2:i===13&&j!==17?3:i===20&&j%14?4:lotes.includes(j)?(i===13?54:24):i===0?13+[0,4,2,1][j-1]:5+((i+j*7)%6);
   if(envio)e++;else r++;
   const grupo=config.clientes?.[d.tipo]?.length||1;
   const persona=((envio?e:r)-1+i*(envio?2:3))%grupo;
   Object.assign(turno,d,{enS:at,tanda,persona})
 }
 const id=sede.nombre+'/'+p.dia+'/'+lote+'/';
 if(casos&&p.casos.includes('R')){
   const row=cargaDeclarada[i===15?p.C-1:1],code=row.codigo;
   let falso=code.slice(0,-2)+code.slice(-2).split('').reverse().join(''),n=99;
   while(solicitudes.some(d=>d.codigo===falso))falso=code.slice(0,-2)+dos(n--);
   casosDia.R={id:id+code,code,falso,status:'pendiente'}
 }
 if(casos&&p.casos.includes('G')){
   const env=solicitudes.filter(o=>o.tipo==='envio'),code=env[[20,34,39,41].includes(i)?env.length-1:i===10?1:0].codigo;
   const [original,previa]=refs[i];casosDia.G={id:id+code,code,original,previa,status:'pendiente'}
 }
 return {id:'s'+(p.sede+1)+'-d'+p.dia,nombre:sede.nombre,lote,cargaDeclarada,cargaReal:cargaDeclarada.map(d=>d.codigo),solicitudes,pack,casos:casosDia,
  // Se conservan los tres primeros límites de la v15. Después se incluyen
  // las pausas de lectura, el trayecto de carga y el coste del embalaje.
  duracion:i>=21?Math.round(level.duracionAtencionS*([1500,1525,1570,1625,1660,1710,1730,1810,1840,1860,1910,1970,2000,2020,2180,2240,2270,2340,2370,2440,2550][i-21])/300):i<3?level.duracionAtencionS+(cantidad-5)*12:Math.round(level.duracionAtencionS*(([478,568,668,772][i-3]||(300+extra-(i===7?16:0)))/300))}
}
function asignar(plan,s){
 if(plan.asignado)return;
 const rows=plan.solicitudes.filter(d=>d.tipo==='retiro'),ids=rows.map(d=>d.codigo);
 const zona=c=>+s.box[c].first[1];
 if(s.day===8)ids.sort((a,b)=>s.box[a].center-s.box[b].center);
 else if(s.day===15)ids.splice(1,0,ids.pop());
 else if([24,31,36,38].includes(s.day))ids.sort((a,b)=>zona(b)-zona(a));
 else if([26,27,29,33,39,41].includes(s.day))ids.sort((a,b)=>s.box[a].center-s.box[b].center||zona(a)-zona(b));
 else if(s.day>=7)ids.sort((a,b)=>zona(a)-zona(b));
 for(let i=0;i<rows.length;i++)rows[i].codigo=ids[i];
 plan.asignado=true
}
QX.semana16={crear,asignar};
})();
