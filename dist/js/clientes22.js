// El número de actor (style) solo reserva una posición libre en la fila.
// El nombre del catálogo es ilustrativo. La partida sortea sus propios nombres.
(()=>{
'use strict';
const {bases,objetos,nombresPorBase}=QX.catalogo22;
const cantidad=bases.length;
const modelo=id=>({base:id%cantidad,variante:Math.floor(id/cantidad)});
// Los vecinos que vuelven en otro día o sucursal conservan su apariencia.
// El índice es variante * 30 + base. Pares para mujeres, impares para hombres.
const vecinos={
 'Maritza Ríos':28,'Natalia Soto':2,'Gabriel Soto':17,'Caro Uribe':14,'Beto León':9,'Dani Araya':22,
 'Raúl Vega':25,'Sol Molina':10,'Lucho Pérez':5,'Eva Muñoz':24,'Simón Bruna':21,'Patricio Núñez':19,
 'Paula Rojas':6,'Santi Roco':27,'Luz Guerra':18,'Fabián Jara':13,'Greta Toro':4,'Yuri Bravo':23,
 'Bárbara Ulloa':26,'Lalo Vidal':11,'Pilar Díaz':12,'Mauro Solís':3,'Irma Tapia':20,'Nico Neira':15,
 'Olga Mena':58,'Rodrigo Araya':29,'Ana Vera':32,'Lautaro Soto':55,'Cata Lagos':42,'Rafael Salas':49,
 'Flor Flores':36,'Matías Arias':41,'Andrea Molina':44,'Benja Peña':7,'Sara Paz':54
};
// Mismo orden que los personajes originales de datos/jornadas.json.
// También permite recuperar tutoriales y turnos de versiones anteriores.
const habituales={
 envio:[['Julia M.',8],['Camilo R.',31],['Emilia S.',0],['Fabián L.',43],['Inés C.',34],
        ['Benja V.',37],['Dora P.',50],['Ramón G.',35],['Carla D.',38],['Leo B.',39]],
 retiro:[['Pilar O.',16],['Manuel A.',45],['Sol F.',40],['Iván T.',53],['Elena N.',48],
         ['Pedro Z.',47],['Amparo J.',46],['Simón H.',51],['Rocío E.',52]]
};
function apariencia(o){
 if(o.especial22)return {base:invitados[o.especial22.id].base,variante:0,especial22:o.especial22};
 if(o.base!=null)return {base:o.base,variante:o.variante};
 return modelo(o.npc22??vecinos[o.perfil?.nombre]??habituales[o.type]?.[o.person]?.[1]??0)
}
const reservados=new Map([...Object.entries(vecinos),...habituales.envio,...habituales.retiro].map(([nombre,id])=>[id,nombre]));
const reparto=Array.from({length:cantidad*10},(_,i)=>{
 const base=i*7%cantidad,tono=(base+Math.floor(i/cantidad)*3)%10;
 return base+cantidad*tono
}).filter(id=>!reservados.has(id));
const apellidos=['Castro','Tapia','Valdés','Pino','Riquelme','Roa','Aguilera','Sanhueza','Mella','Contreras','Pavez','Muñoz','Torres','Cruz','Vidal','Reyes','Lagos','Morales','Rosas'];
const nombres=[false,true].map(hombre=>bases.filter(b=>b.hombre===hombre).flatMap(b=>nombresPorBase[b.base]));
const nombreDe=(base,variante)=>nombresPorBase[base][variante]+' '+apellidos[(base+variante)%apellidos.length];
const familiasChile=apellidos.concat(('Alarcón Araya Arriagada Bravo Cáceres Carrasco Castillo Cifuentes Correa Díaz Espinoza Farías '+
  'Flores Fuentes Gaete García González Gutiérrez Hernández Herrera Ibáñez Jara Jiménez Leiva '+
  'León López Martínez Medina Miranda Molina Navarro Núñez Orellana Ortega Peña Pérez '+
  'Ramírez Ríos Rivera Rodríguez Rojas Salazar Sánchez Silva Sepúlveda Toledo Valenzuela Vargas '+
  'Vásquez Vera Zamora').split(' '));
// Solo la autoridad sortea. La semilla queda en el guardado y se reutiliza al
// reintentar el día, sin consumir el azar que usan otras mecánicas.
function azar(semilla){
 let x=semilla;
 return lista=>{
   x=(x+0x6d2b79f5)|0;
   let n=Math.imul(x^(x>>>15),x|1);
   n^=n+Math.imul(n^(n>>>7),n|61);
   return lista[((n^(n>>>14))>>>0)%lista.length]
 }
}
function crearNombres(anteriores=false){
 const semilla=Math.floor(Math.random()*4294967296),elegir=azar(semilla),recurrentes={};
 const bolsas=nombres.map(lista=>lista.slice());
 for(const [clave,id] of Object.entries(vecinos)){
   // Las partidas que ya empezaron conservan los nombres de sus vecinos.
   if(anteriores){recurrentes[clave]=clave;continue}
   const bolsa=bolsas[+bases[modelo(id).base].hombre],nombre=elegir(bolsa);
   bolsa.splice(bolsa.indexOf(nombre),1);
   const apellido=clave==='Natalia Soto'||clave==='Gabriel Soto'?'Soto':elegir(familiasChile);
   recurrentes[clave]=nombre+' '+apellido
 }
 return {semilla,recurrentes}
}
// Dos sorteos distintos para la ropa y los nombres. Los puestos, el peinado
// y el número de jugador no fijan el nombre. No se consume azar de la jornada.
function crearEquipo({semilla,recurrentes={}}){
 const aspecto=azar(semilla^0x31d1e7ab),identidad=azar(semilla^0x543cf23d);
 const ocupados=new Set(['Verónica','Lía',...Object.values(recurrentes).map(n=>n.split(' ')[0])]);
 const caras=bases.slice(),uniformes=Array.from({length:10},(_,i)=>i);
 return [0,1].map(()=>{
   const cara=aspecto(caras),variante=aspecto(uniformes);
   caras.splice(caras.indexOf(cara),1);uniformes.splice(uniformes.indexOf(variante),1);
   const nombre=identidad(nombres[+cara.hombre].filter(n=>!ocupados.has(n)));
   ocupados.add(nombre);
   return {base:cara.base,variante,nombre:nombre+' '+identidad(familiasChile)}
 })
}
// Se baraja por partida, sin depender del orden de llegada. Cada variante
// usa una parte distinta de la lista, incluso en días y sucursales diferentes.
const repartosDeNombres=new WeakMap();
function gruposDeNombres(datos){
 if(repartosDeNombres.has(datos))return repartosDeNombres.get(datos);
 const elegir=azar(datos.semilla^0xc0f00221);
 const fijos=new Set(Object.values(datos.recurrentes).map(n=>n.split(' ')[0]));
 const grupos=nombres.map(lista=>{
   const libres=lista.filter(n=>!fijos.has(n));
   const turnos=Array.from({length:10},()=>[]);
   for(let i=0;libres.length;i++){
     const nombre=elegir(libres);
     libres.splice(libres.indexOf(nombre),1);
     turnos[i%10].push(nombre)
   }
   return turnos
 });
 repartosDeNombres.set(datos,grupos);
 return grupos
}
function nombreVisita(s,o){
 if(o.especial22)return invitados[o.especial22.id].name;
 const {semilla,recurrentes}=s.nombres22;
 if(o.perfil&&recurrentes[o.perfil.nombre])return recurrentes[o.perfil.nombre];
 const usados=new Set(Object.values(recurrentes).map(n=>n.split(' ')[0]));
 for(const p of s.players||[])if(p.trabajador22)usados.add(p.trabajador22.nombre.split(' ')[0]);
 for(const anterior of s.orders)if(anterior.nombre22)usados.add(anterior.nombre22.split(' ')[0]);
 const {base,variante=0}=apariencia(o);
 const lista=gruposDeNombres(s.nombres22)[+bases[base].hombre][variante];
 const libres=lista.filter(n=>!usados.has(n));
 const elegir=azar(semilla^Math.imul(s.day+1,0x9e3779b1)^Math.imul(s.orders.length+1,0x85ebca6b));
 return elegir(libres.length?libres:lista)+' '+elegir(familiasChile)
}
const vozDe=(base,variante)=>base+variante*3;
// La galería muestra un ejemplo reproducible. En la campaña cada visita
// puede traer un encargo distinto, sin cambiar de nombre ni de aspecto.
function ficha(base,variante=0){
 const voz=vozDe(base,variante),id=(base+variante*cantidad)*37%objetos.length;
 const articulo22=({0:68,68:0,37:134,134:37})[id]??id;
 const articulo=objetos[articulo22],entrada=saludos[voz%saludos.length]+articulo.frases[voz%articulo.frases.length];
 const otro=QX.catalogo22.perfil(base,variante).nombrePersonal;
 const nombrePersonal=otro+' '+familiasChile[apellidos.length+(base*7+variante)%(familiasChile.length-apellidos.length)];
 return {nombre:nombreDe(base,variante),nombrePersonal,articulo22,articulo,entrada}
}

// Recorrer el catálogo por familias. El primer artículo de cada pedido tiene
// su propio parlamento. El segundo se toma de otra parte de la misma rueda.
const familias=[
 {piezas:['discos','estuche','reloj','audifonos','camara'],inicio:0,n:68},
 {piezas:['taza','vino','maceta','cactus','planta'],inicio:68,n:66},
 {piezas:['libros','figura','zapatilla','chaleco'],inicio:134,n:66}
];
// Índice de jornada y de envío dentro de la jornada. Mantener las piezas
// que exige cada misión, como el zorro de Paula en sus dos visitas.
const encargos={
 2:[[153]],5:[[22,21]],10:[[20]],16:[[172],[184,69]],17:[[129]],18:[[51,55]],20:[[172,70]],
 23:[[30]],25:[[52]],29:[[86]],32:[[92]],37:[[175]]
};
function repartir(visitas){
 let turno=0;
 const presentados={retiro:new Set(),envio:new Set()};
 const listos=objetos.map((_,i)=>i*37%objetos.length);
 const vueltas=familias.map(f=>[0,1].map(j=>Array.from({length:f.n},
   (_,i)=>f.inicio+(i*19+j*Math.floor(f.n/2))%f.n)));
 const atendidos=new Map(),uso=objetos.map(()=>({retiro:0,envio:0,pack:0}));
 for(const [dia,{solicitudes,pack}] of visitas.entries()){
   const puestos=new Set(),pendientes=[];
   let envio=0,retiro=0;
   for(const d of solicitudes){
     const tipo=d.tipo,n=tipo==='envio'?envio++:retiro++,p=tipo==='envio'&&pack[n];
     if(d.perfil){
       d.npc22=vecinos[d.perfil.nombre];
       const elegidos=p&&encargos[dia]?.[n];
       if(elegidos){
         p.articulos22=elegidos.slice();
         for(const id of elegidos)puestos.add(id)
       }
       continue
     }
     const persona=(n+dia*(tipo==='envio'?2:3))%habituales[tipo].length;
     if(!p&&!presentados[tipo].has(persona)){
       // Conservar la primera aparición de cada diálogo del juego original.
       presentados[tipo].add(persona);
       d.npc22=habituales[tipo][persona][1];
       continue
     }
     d.npc22=reparto[turno++%reparto.length];
     pendientes.push({d,p});
   }
   // Reservar primero las piezas que se ven en el mesón y luego el contenido
   // de las cajas cerradas. No repetir en el día ni para una misma persona.
   function elegir(d,opciones){
     if(!atendidos.has(d.npc22))atendidos.set(d.npc22,new Set());
     const anteriores=atendidos.get(d.npc22);
     const index=opciones.findIndex(k=>!puestos.has(k)&&!anteriores.has(k));
     const [id]=opciones.splice(index,1);opciones.push(id);
     puestos.add(id);anteriores.add(id);
     return id
   }
   for(let j=0;j<2;j++)for(const {d,p} of pendientes)if(p?.items?.[j]){
     const i=familias.findIndex(f=>f.piezas.includes(p.items[j]));
     const id=elegir(d,vueltas[i][j]);
     (p.articulos22??=[]).push(id);
     if(!j){d.articulo22=id;p.linea22=uso[id].pack++%2}
   }
   for(const {d,p} of pendientes)if(!p){
     d.articulo22=elegir(d,listos);
     d.frase22=uso[d.articulo22][d.tipo]++
   }
 }
}

const retiros=[
 'Vengo a buscar #. Traje la boleta.',
 'Me avisaron que llegó el encargo. Estoy esperando #. ¿Me lo puede revisar?',
 '¿Tendrán por acá un paquete con #? Anoté el folio en la boleta.',
 'Tengo un retiro a mi nombre. Me enviaron #.',
 'Me mandaron #. Pasé a buscar el encargo antes de volver a casa.',
 'Aquí está mi comprobante. ¿Llegó la caja con #?',
 'Recibí el aviso justo cuando venía pasando. Pedí #.',
 'Me encargaron retirar #. ¿Le sirve esta copia de la boleta?'
];
const envios=[
 'Traigo # en esta caja. ¿Me confirma que va a {ciudad}?',
 'Tengo que mandar # a {ciudad}. Traigo la caja lista.',
 'Es un envío a {ciudad}. Dejé # en la caja.',
 '¿Me ayuda a despachar esta encomienda? Lleva # y va a {ciudad}.',
 'Me encargaron # desde {ciudad}. Alcancé a cerrar la caja antes de salir.',
 'Quiero enviar # a {ciudad}. ¿Podemos revisar el peso?',
 'Acá traigo #. ¿Me puede dar un recibo para avisar en {ciudad}?',
 'Me pidieron # en {ciudad}. Va todo en un solo paquete.'
];
const saludos=['¡Hola! ','Buenas. ','Permiso. ','¡Buen día! ','Disculpe. ','¿Cómo le va? ','',''];
const gracias=[
 '¡Gracias! Voy a avisar al tiro.','Muchas gracias por la ayuda.','¡Se pasó! Que tenga un buen día.',
 '¡Gracias! Alcancé justo antes de la micro.','Mil gracias, que le vaya bien.','¡Muchas gracias! Nos vemos.'
];
function dialogo(o,p){
 const {base,variante}=modelo(o.npc22),voz=vozDe(base,variante);
 // Las órdenes anteriores al sorteo conservan el nombre con que se emitieron.
 const nombre=o.nombre22??(o.no
   ?reservados.get(o.npc22)??bases[base].nombre+' '+apellidos[(base+variante)%apellidos.length]
   :nombreDe(base,variante));
 const retiro=o.type==='retiro',opciones=retiro?retiros:envios;
 const articulo=objetos[o.articulo22],detalle=QX.embalaje.describir(articulo.nombre);
 const texto=p?QX.embalaje.text(p,'{ciudad}'):opciones[(o.articulo22+o.frase22)%opciones.length].replace('#',detalle);
 const resena=retiro?'Retiré '+detalle+' al primer llamado.':
    p?'Llegué sin caja y me ayudaron a embalar '+QX.embalaje.detalle(p)+'.':
      'Despaché '+detalle+' y me explicaron el recibo.';
 return {nombre,entrada:saludos[voz%saludos.length]+texto,despedida:gracias[(voz+o.articulo22)%gracias.length],resena}
}
// Una bolsa por campaña. Reconstruirla desde la semilla permite abrir
// directamente cualquier sede y reintentar sin alterar los sorteos del juego.
const invitados=QX.catalogo22.especiales;
const elenco=Object.keys(invitados);
function calendarioEspecial(semilla,dia){
 const cuando=azar(semilla^0x7a992012),quien=azar(semilla^0x5db37f09),que=azar(semilla^0x47b3659e);
 const recientes=[],encargos={};
 let bolsa=[],anterior=false;
 for(let i=1;i<=dia;i++){
   // El primer día es guiado. El tercero presenta el embalaje de dos piezas.
   // Tras un día libre siempre toca visita. En otro caso hay un 40 % de opción.
   if(i===2||(anterior&&!cuando([1,1,0,0,0]))){anterior=false;continue}
   anterior=true;
   if(!bolsa.length)bolsa=elenco.slice();
   const id=quien(bolsa.filter(k=>!recientes.includes(k)));
   bolsa.splice(bolsa.indexOf(id),1);
   recientes.push(id);
   if(recientes.length>5)recientes.shift();
   const slot=que([0,1,2,3].filter(n=>n!==encargos[id]));
   encargos[id]=slot;
   const line=que([0,1,2]);
   if(i===dia)return {id,slot,line}
 }
}
function programarEspecial(plan,dia,semilla){
 const e=calendarioEspecial(semilla,dia);
 if(!e||plan.solicitudes.some(d=>d.especial22))return;
 const elegir=azar(semilla^Math.imul(dia+1,0xb8cb2991));
 // El sorteo solo sustituye la identidad de un envío común. Conservar
 // su código, hora, peso y embalaje. No ocupar el turno de una historia.
 const opciones=plan.solicitudes.filter(d=>d.tipo==='envio').map((d,i)=>({d,p:plan.pack[i]}))
   .filter(({d,p})=>!d.perfil&&d.codigo!==plan.casos.G?.code&&(dia===1?!p:p?.items.length===1));
 if(!opciones.length)return;
 const {d,p}=elegir(opciones.slice(0,Math.ceil(opciones.length*.75)));
 d.especial22=e;
 delete d.articulo22;delete d.frase22;
 if(p){
   p.especial22=e;
   delete p.articulos22;delete p.linea22
 }
}
const encargoEspecial=e=>invitados[e.id].visits[e.slot];
const nombreEspecial=e=>encargoEspecial(e).item+(e.id==='link'?' + Trifuerza':'');
const despedidas={
 link:'¡Gracias! Ahora sí puedo volver al bosque.',oli:'¡Guarda el recibo! Cuando sea famoso de nuevo, valdrá una fortuna.',
 charli:'Gracias, che. Si me buscan, estoy en el piano.',artur:'Se lo agradezco. Me queda un buen trecho hasta el campamento.',
 leon:'Gracias. Espero alcanzar la última extracción.',ash:'¡Listo! Me voy a pie. Esta vez sí traje la bici.',
 monkey:'¡Gracias! ¿Por dónde queda el puerto? ¿Y el almuerzo?',daria:'Gracias. Una interacción social menos para hoy.',
 morticia:'Qué servicio tan encantadoramente rápido. Mi esposo estará de luto por la espera tan breve.',
 mikasa:'Gracias. Tengo que volver a la muralla.',ozzy:'¡Gracias! Ahora, ¿quién se llevó el bus de la gira?',
 salvador:'Gracias. Llegará justo a tiempo, si el tiempo se deja.',jhon:'Gracias. Me esperan al otro lado del paso de cebra.',
 edgar:'Gracias. Si algo llama a su puerta esta noche, ya sabe qué hacer.',
 miranda:'Bien. Avísame cuando llegue. Eso es todo.',beatrix:'Gracias. Ya puedo tachar otra cosa de mi lista.',
 ramona:'Gracias. Esta vez voy a tomar el camino largo.'
};
function dialogoEspecial({especial22:e}){
 const nombre=invitados[e.id].name,entrada=encargoEspecial(e).lines[e.line];
 return {nombre,entrada,despedida:despedidas[e.id],resena:'Me atendieron al primer llamado. Mi envío llegó impecable ('+nombreEspecial(e)+').'}
}
QX.clientes22={programarEspecial,encargoEspecial,nombreEspecial,dialogoEspecial,apariencia,repartir,dialogo,ficha,crearNombres,crearEquipo,nombreVisita};
})();
