// Generado con tools/npc22/construir.mjs. Editar los módulos fuente.
(()=>{
// Datos compartidos por la galería y el generador. No requieren un motor 3D.
// Diez nombres de ejemplo por base, estilo, altura, complexión, piel, cabello y acento.
const personas=[
  ['Emilia Alejandra Paula Ingrid Isabel Mónica Karina Larissa Gladys Pía','Casual',1,1,'ffb383','712f25','ffbc38'],
  ['Bruno Rodrigo Javier Patricio Pascual Adrián Manuel Álvaro Luciano Hugo','Cotelé',1.064,1.064,'bd704c','30232d','ec642f'],
  ['Josefa Amelia Bárbara Mariana Matilde Marcia Luciana Pamela Ana Yasmín','Verano',.963,.939,'dc895a','4d2820','ffbd34'],
  ['Tomás Clemente Martín Ignacio Mario Gerardo Juan Eliseo Rafael Julián','Verano',1.029,.968,'e9a56d','8e4922','ff6746'],
  ['Isidora Clara Violeta Araceli Micaela Rosario Alma Teresa Susana Diana','Chill',.945,1.041,'ffbc90','66395b','ffc487'],
  ['Vicente Salvador Valentín Simón Facundo Ismael Rubén Ariel David Samuel','Chill',.987,1.096,'a16442','291d26','a8df95'],
  ['Florencia Zoé Patricia Laura Gabriela Nicole Adela Angélica Marcela Blanca','Grunge',1.035,.954,'f4ad84','4e202e','ee9c56'],
  ['Benjamín Raimundo Carlos Jorge Leonardo Osvaldo Marcos Cristián Ramiro José','Grunge',1.055,.924,'d08053','392725','e1be75'],
  ['Antonia Bianca Camila Noelia Fernanda Paz Alicia Valeria Constanza Tamara','Rock',.985,.927,'b97050','2c202d','f44e54'],
  ['Joaquín Marcelo Renato Leandro Francisco Daniel Iván Jeremías Darío Sergio','Rock',1.018,1.071,'ffd0a3','733526','edab47'],
  ['Martina Eliana Claudia Aurora Lucía Josefina Maite Belén María Rocío','Metal',1.019,1.031,'eb986d','231f31','d4d9eb'],
  ['Matías Benicio Maximiliano Eugenio Bernardo Omar Guillermo Pedro Emiliano César','Metal',1.07,1.11,'9d5b3d','241c25','f35d45'],
  ['Catalina Consuelo Rebeca Jimena Sol Loreto Victoria Soledad Olga Mireya','Urbano',.979,1.082,'874935','291c2d','ffe245'],
  ['Diego Damián Alan Hernando Franco Mateo Raúl Óscar Lautaro Alfonso','Urbano',1.025,.988,'df8d5f','302431','56dec7'],
  ['Francisca Beatriz Inés Gloria Julieta Melissa Carolina Estefanía Ximena Paloma','Técnico',1.034,1.008,'eba878','483432','9ff456'],
  ['Nicolás Andrés Gonzalo Ernesto Arturo Mauricio Mauro Alejandro Humberto Félix','Técnico',1.043,1.065,'ab6749','271f23','ffa329'],
  ['Amparo Esperanza Margarita Carmen Luisa Noemí Natalia Marisol Elena Lorena','Gótico',.975,.9,'f7c39f','301f3c','d783ff'],
  ['Gabriel Esteban Marco Amaro Camilo Emilio Fabián Abel Wilson Abelardo','Gótico',1.053,.946,'c47a58','211f30','e35188'],
  ['Trinidad Elisa Ignacia Cecilia Pilar Agustina Alelí Roxana Romina Michelle','Escenario',1.024,.964,'ad6240','753451','ffcf46'],
  ['Cristóbal Héctor Agustín Ricardo Ulises Gustavo Eloy Aurelio Claudio Ramón','Escenario',1.009,.936,'ffb284','593b76','44e7fc'],
  ['Sofía Daniela Graciela Emma Sandra Macarena Sara Débora Manuela Eva','Lector',.94,.974,'ffc599','a0572c','e68e57'],
  ['Alonso Hernán Lorenzo Lisandro Baltazar Orlando Fernando Julio Eduardo Fabio','Lector',.986,1.059,'d6885f','543028','ffc95d'],
  ['Valentina Liliana Luz Maritza Ángela Dominga Rosa Leonor Irene Guadalupe','Deportivo',1.041,.979,'d88550','462824','b9fa3f'],
  ['Lucas Fabricio Santiago Jaime Joel Horacio Enzo Jacinto Brian Bastián','Deportivo',1.067,1.079,'854632','271f25','fd8038'],
  ['Rayén Andrea Fabiola Ámbar Nerea Nadia Paulina Marlene Silvana Carla','Andino',.958,1.054,'b16a46','291d24','f8c973'],
  ['Felipe Dante Abraham Federico Iñaki Pablo León Antonio Ezequiel Miguel','Andino',1.008,1.096,'e9a575','63382c','71d6cd'],
  ['Javiera Roberta Malena Rubí Silvia Katerine Julia Mara Helena Antonella','Skater',.998,1.012,'f5af82','82472b','eefe51'],
  ['Sebastián Jacobo Néstor Ángel Alfredo Américo Rogelio Víctor Augusto Armando','Skater',.976,.987,'b66d4a','38212b','efa347'],
  ['Renata Viviana Jacqueline Celeste Juliana Amanda Brenda Iris Vilma Olivia','Retro',.964,1.069,'fed2ab','ac4d24','ffe563'],
  ['Gaspar Benito Roberto Alberto René Axel Elías Adolfo Nelson Isidro','Retro',1.058,.986,'c4754f','3b222c','f77d42']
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
const nombresPorBase=personas.map(([lista])=>lista.split(' '));
const hex=(a,b,t)=>'#'+[0,2,4].map(i=>Math.round((1-t)*parseInt(a.slice(i,i+2),16)+t*parseInt(b.slice(i,i+2),16)).toString(16).padStart(2,'0')).join('');
function perfil(base,variante=0){
  const [,estilo,alto,ancho,piel,pelo,acento]=personas[base];
  const nombre=nombresPorBase[base][variante];
  // Para el uniforme elegimos un ejemplo de otra base del mismo género.
  const nombrePersonal=nombresPorBase[(base+2*(variante+1))%personas.length][variante];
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
  return {base,variante,hombre,piel:colores.skin,pelo:'#'+pelo,estilo,acento:'#'+acento,nombre,nombrePersonal,alto,ancho,colores};
}
const bases=personas.map((_,i)=>perfil(i));

QX.catalogo22={perfil,bases,nombresPorBase,objetos:[
 {
  "nombre": "Videojuego Ruta 7",
  "categoria": "Videojuegos",
  "frases": [
   "Vendí este juego de carreras. ¿Me lo mandan con la caja original?",
   "Va el Ruta 7. Adentro dejé el mapa con todos los atajos."
  ]
 },
 {
  "nombre": "Videojuego Órbita",
  "categoria": "Videojuegos",
  "frases": [
   "¿Cuánto sale despachar este juego del espacio?",
   "Ya pasé todos los planetas de Órbita. Ahora le toca viajar al juego."
  ]
 },
 {
  "nombre": "Videojuego Cosecha",
  "categoria": "Videojuegos",
  "frases": [
   "Envío el juego de la granja. Le puse un cartoncito para que no se abra.",
   "Mando una copia de Cosecha. Adentro va el código de la huerta extra."
  ]
 },
 {
  "nombre": "Videojuego Cumbre",
  "categoria": "Videojuegos",
  "frases": [
   "Vengo a mandar este juego de nieve. Me quedó repetido.",
   "Cumbre va cerrado de fábrica. ¿Lo podemos envolver en papel burbuja?"
  ]
 },
 {
  "nombre": "Videojuego Buceo",
  "categoria": "Videojuegos",
  "frases": [
   "Mando el Buceo con su manual. Ojo que la caja tiene una patita suelta.",
   "Traje un juego de aventuras submarinas para enviarlo por encomienda."
  ]
 },
 {
  "nombre": "Videojuego Ritmo",
  "categoria": "Videojuegos",
  "frases": [
   "Es el juego de baile. ¿Puedo enviarlo así, con la funda?",
   "Me pidieron el Ritmo para un carrete. Lo quiero mandar hoy."
  ]
 },
 {
  "nombre": "Cartucho de Lluvia",
  "categoria": "Videojuegos",
  "frases": [
   "Encontré este cartucho en una feria. ¿Me lo pueden despachar?",
   "Va un juego antiguo de puzles. Le limpié los contactos antes de traerlo."
  ]
 },
 {
  "nombre": "Cartucho de Goleada",
  "categoria": "Videojuegos",
  "frases": [
   "Conseguí el Goleada con los equipos de antes. Va bien envuelto.",
   "Este cartucho es de colección. ¿Le ponen algo para que no se raye?"
  ]
 },
 {
  "nombre": "Consola portátil retro",
  "categoria": "Consolas y controles",
  "frases": [
   "Esta maquinita todavía funciona. La mando sin las pilas.",
   "Quiero enviar mi primera consola. Aún tiene el juego que más me gustaba."
  ]
 },
 {
  "nombre": "Consola de bolsillo",
  "categoria": "Consolas y controles",
  "frases": [
   "Vendí la consola chica por internet y quedé de mandarla hoy.",
   "¿Puedo mandar esta consola con la mica puesta? Recién se la cambié."
  ]
 },
 {
  "nombre": "Consola plegable",
  "categoria": "Consolas y controles",
  "frases": [
   "Les traigo esta consola de dos pantallas. Guardé el lápiz en su ranura.",
   "Es una consola que se dobla. Porfa, cuiden la bisagra al embalarla."
  ]
 },
 {
  "nombre": "Máquina de arcade mini",
  "categoria": "Consolas y controles",
  "frases": [
   "Esta máquina de arcade cabe en el escritorio. ¿Se va en una caja alta?",
   "Mando la maquinita con la palanca. Dejé unas fichas en la base."
  ]
 },
 {
  "nombre": "Consola de cartuchos",
  "categoria": "Consolas y controles",
  "frases": [
   "Estoy mandando la consola antigua. Hay que ponerle el cartucho por arriba.",
   "¿Me embalan esta consola? Me la compraron para una colección retro."
  ]
 },
 {
  "nombre": "Consola cúbica",
  "categoria": "Consolas y controles",
  "frases": [
   "Vengo a enviar este cubito morado. Tiene el lector de discos recién cambiado.",
   "La consola va con la tarjeta de memoria puesta al frente."
  ]
 },
 {
  "nombre": "Consola vertical",
  "categoria": "Consolas y controles",
  "frases": [
   "Esta consola se para sobre la base redonda. Me gustaría mandarlas juntas.",
   "¿Tienen una caja firme para la consola? El frente es bien delicado."
  ]
 },
 {
  "nombre": "Control de ocho bits",
  "categoria": "Consolas y controles",
  "frases": [
   "Va el control de dos botones. Le enrollé el cable para el viaje.",
   "Acabo de probar este control antiguo. ¿Me lo despachan?"
  ]
 },
 {
  "nombre": "Control inalámbrico",
  "categoria": "Consolas y controles",
  "frases": [
   "Este control tiene las palanquitas nuevas. ¿Lo mandamos en caja?",
   "Solo va el mando inalámbrico. La consola ya la envié la semana pasada."
  ]
 },
 {
  "nombre": "Palanca de arcade",
  "categoria": "Consolas y controles",
  "frases": [
   "Armé esta palanca para jugar en el computador. ¿Me la reciben?",
   "Mando una palanca de juego. Los botones hacen harto ruido, por si acaso."
  ]
 },
 {
  "nombre": "Volante para carreras",
  "categoria": "Consolas y controles",
  "frases": [
   "Estoy enviando un volante de simulador. La abrazadera va abajo.",
   "¿Me ayudan a embalar el volante? Va sin los pedales esta vez."
  ]
 },
 {
  "nombre": "Alfombra de baile",
  "categoria": "Consolas y controles",
  "frases": [
   "Quiero mandar esta alfombra de baile. ¿La podemos enrollar con cuidado?",
   "La alfombra de las flechas va con su conector. Es para jugar en la tele."
  ]
 },
 {
  "nombre": "Vinilo Puesta de Sol",
  "categoria": "Música",
  "frases": [
   "Este vinilo va en su funda. ¿Le ponen cartón por ambos lados?",
   "Quiero enviar el Puesta de Sol. Me costó harto conseguirlo en vinilo."
  ]
 },
 {
  "nombre": "Casete de cuecas",
  "categoria": "Música",
  "frases": [
   "Va una cinta de cuecas. En el lado B están las más antiguas.",
   "¿Me pueden despachar este casete? Es una grabación de la familia."
  ]
 },
 {
  "nombre": "CD Brisa del Mar",
  "categoria": "Música",
  "frases": [
   "Envío el CD con las letras de las canciones. Están en el librito.",
   "Es un disco de mi banda. ¿Pueden cuidar que no se quiebre el estuche?"
  ]
 },
 {
  "nombre": "Colección de vinilos",
  "categoria": "Música",
  "frases": [
   "Me compraron los tres vinilos juntos. ¿Se van en un solo paquete?",
   "Van los discos de jazz con la caja de la edición especial."
  ]
 },
 {
  "nombre": "Tocadiscos",
  "categoria": "Audio",
  "frases": [
   "Al tocadiscos le dejé el brazo amarrado para el viaje. ¿Lo reciben así?",
   "Vengo a despachar esta tornamesa. Tiene una aguja bien delicada."
  ]
 },
 {
  "nombre": "Reproductor de casetes",
  "categoria": "Audio",
  "frases": [
   "Este personal estéreo es de los noventa. Lo envío con la cinta adentro.",
   "¿Me pueden mandar este reproductor? Ya le saqué las pilas."
  ]
 },
 {
  "nombre": "Radio de sobremesa",
  "categoria": "Audio",
  "frases": [
   "¿Me envían esta radio color menta? Todavía capta los partidos en AM.",
   "Le arreglé la perilla a la radio. Ahora la tengo que mandar de vuelta."
  ]
 },
 {
  "nombre": "Radiocasete estéreo",
  "categoria": "Audio",
  "frases": [
   "Vengo a despachar el equipo de dos parlantes. Se toma por el asa de arriba.",
   "Este radiocasete lo usábamos para los asados. Va para una junta familiar."
  ]
 },
 {
  "nombre": "Guitarra acústica",
  "categoria": "Instrumentos",
  "frases": [
   "Le aflojé las cuerdas a la guitarra. Quiero que viaje bien protegida.",
   "Es mi guitarra de palo. La estoy mandando para una peña folclórica."
  ]
 },
 {
  "nombre": "Guitarra eléctrica",
  "categoria": "Instrumentos",
  "frases": [
   "Esta guitarra roja va para un ensayo. ¿Pueden marcar la caja como frágil?",
   "Voy a enviar la eléctrica que usé en mi primer recital."
  ]
 },
 {
  "nombre": "Violín",
  "categoria": "Instrumentos",
  "frases": [
   "Me prestaron este violín y ya toca devolverlo. Va con el arco.",
   "¿Tienen papel para envolver el violín? Me preocupa el puente."
  ]
 },
 {
  "nombre": "Banjo",
  "categoria": "Instrumentos",
  "frases": [
   "Vengo a enviar un banjo. ¿Me lo forran bien por el lado del parche?",
   "Este banjo lo compré en una feria de las pulgas. Ahora toca despacharlo."
  ]
 },
 {
  "nombre": "Acordeón",
  "categoria": "Instrumentos",
  "frases": [
   "Mando este acordeón para una tocata. Amarré el fuelle con las correas.",
   "Es un acordeón de piano. ¿Viaja mejor en una caja con relleno?"
  ]
 },
 {
  "nombre": "Teclado electrónico",
  "categoria": "Instrumentos",
  "frases": [
   "Envío este teclado para unas clases de música. El soporte se queda acá.",
   "¿Me ayudan a proteger las teclas? El teclado es un regalo de cumpleaños."
  ]
 },
 {
  "nombre": "Sintetizador",
  "categoria": "Instrumentos",
  "frases": [
   "El sinte tiene unos sonidos que programé. Quiero mandarlo con mucho cuidado.",
   "Vendí este sintetizador chico. Va con todas las perillas originales."
  ]
 },
 {
  "nombre": "Xilófono de colores",
  "categoria": "Instrumentos",
  "frases": [
   "Mando este xilófono con las dos baquetas. ¿Las sujetamos con una cinta?",
   "Compré un xilófono para regalo. ¿Lo pueden mandar sin la boleta adentro?"
  ]
 },
 {
  "nombre": "Piano vertical en miniatura",
  "categoria": "Instrumentos",
  "frases": [
   "Es un piano de juguete, de los que suenan de verdad. Va para regalo.",
   "Vengo a mandar este pianito de madera. ¿Tienen una caja a su medida?"
  ]
 },
 {
  "nombre": "Tambor de marcha",
  "categoria": "Instrumentos",
  "frases": [
   "¿Pueden mandar el tambor con las baquetas encima? Va para la banda.",
   "Le cambié el parche al tambor. Ahora tiene que viajar al desfile."
  ]
 },
 {
  "nombre": "Bongós",
  "categoria": "Instrumentos",
  "frases": [
   "Estos dos tambores van unidos. Necesito mandarlos tal como están.",
   "Voy a enviar los bongós que tocábamos en el grupo del barrio."
  ]
 },
 {
  "nombre": "Pandero",
  "categoria": "Instrumentos",
  "frases": [
   "Mando este pandero con papel entre las sonajas para que no meta tanta bulla.",
   "Va un pandero de cueca. ¿Me lo pueden embalar para el viaje?"
  ]
 },
 {
  "nombre": "Maracas",
  "categoria": "Instrumentos",
  "frases": [
   "Voy a enviar este par de maracas. Lo que suena adentro son semillas.",
   "Me encargaron estas maracas pintadas a mano. ¿Van bien en una caja chica?"
  ]
 },
 {
  "nombre": "Zampoña",
  "categoria": "Instrumentos",
  "frases": [
   "Mando esta zampoña del norte. ¿La envuelven para que no se partan las cañas?",
   "La zampoña va completa. ¿Me envuelven bien las dos hileras de cañas?"
  ]
 },
 {
  "nombre": "Saxofón",
  "categoria": "Instrumentos",
  "frases": [
   "Vengo a mandar el saxo después de una afinación. Ojo con las llaves.",
   "El saxofón es para un taller de música. ¿Me lo despachan con cuidado?"
  ]
 },
 {
  "nombre": "Trompeta",
  "categoria": "Instrumentos",
  "frases": [
   "Es la trompeta que toqué en la banda del colegio. ¿Me la mandan hoy?",
   "Quiero enviar mi trompeta. Le puse un paño para que no se raye."
  ]
 },
 {
  "nombre": "Arpa de madera",
  "categoria": "Instrumentos",
  "frases": [
   "¿Me reciben esta arpa pequeña? La hice en el taller de carpintería.",
   "Voy a enviar el arpa. Pónganle algo a las esquinas, por favor."
  ]
 },
 {
  "nombre": "Cámara de rollo",
  "categoria": "Fotografía y video",
  "frases": [
   "Me pidieron esta cámara de rollo para un curso. ¿La pueden enviar hoy?",
   "La cámara análoga es antigua. ¿Hay cómo proteger bien el lente?"
  ]
 },
 {
  "nombre": "Cámara instantánea",
  "categoria": "Fotografía y video",
  "frases": [
   "Esta cámara imprime la foto al tiro. La quiero mandar para un matrimonio.",
   "Envío la cámara rosada con una foto de prueba para que vean cómo sale."
  ]
 },
 {
  "nombre": "Cámara deportiva",
  "categoria": "Fotografía y video",
  "frases": [
   "Mando la cámara que usé en la bici. El enganche viene puesto.",
   "Esta camarita graba bajo el agua. ¿La despachan con su carcasa?"
  ]
 },
 {
  "nombre": "Videocámara",
  "categoria": "Fotografía y video",
  "frases": [
   "¿Reciben esta filmadora? Dejé adentro la cinta del paseo de curso.",
   "Estoy devolviendo la videocámara que me prestaron para la licenciatura."
  ]
 },
 {
  "nombre": "Trípode fotográfico",
  "categoria": "Fotografía y video",
  "frases": [
   "Extendí y cerré las tres patas para probarlas. Ya puedo mandar el trípode.",
   "El trípode va con la placa para la cámara. ¿Tienen una caja larga?"
  ]
 },
 {
  "nombre": "Proyector portátil",
  "categoria": "Fotografía y video",
  "frases": [
   "Voy a enviar este proyector para una noche de películas en la sede.",
   "¿Le ponen una capa extra al proyector? El vidrio del frente es delicado."
  ]
 },
 {
  "nombre": "Micrófono de karaoke",
  "categoria": "Audio",
  "frases": [
   "Mando el micrófono para el karaoke del viernes. La pila ya se la saqué.",
   "Este micrófono va de regalo. ¡Que llegue antes de la fiesta, porfa!"
  ]
 },
 {
  "nombre": "Micrófono de escritorio",
  "categoria": "Audio",
  "frases": [
   "Necesito mandar este micrófono para grabar un programa de radio.",
   "El micrófono que usaba para grabar los pódcast va con la base incluida."
  ]
 },
 {
  "nombre": "Audífonos de estudio",
  "categoria": "Audio",
  "frases": [
   "Estos audífonos son para mezclar música. ¿Les cuidan las almohadillas?",
   "Me pidieron los audífonos grandes del estudio. Dejé el cable enrollado."
  ]
 },
 {
  "nombre": "Audífonos con estuche",
  "categoria": "Audio",
  "frases": [
   "Los dos audífonos están adentro. ¿Se puede mandar también el estuche?",
   "Quiero enviar estos audífonos chicos. Acabo de limpiarles las gomitas."
  ]
 },
 {
  "nombre": "Interfaz de audio",
  "categoria": "Audio",
  "frases": [
   "Estoy enviando la interfaz que usaba para grabar guitarra en casa.",
   "Esta cajita roja es para conectar los micrófonos. ¿La pueden despachar?"
  ]
 },
 {
  "nombre": "Radiodespertador",
  "categoria": "Tecnología",
  "frases": [
   "Este reloj me despertaba con la radio. Dejé la alarma apagada para el viaje.",
   "Arreglé el despertador que tenía en el velador. Ya lo puedo devolver."
  ]
 },
 {
  "nombre": "Televisor de tubo",
  "categoria": "Tecnología",
  "frases": [
   "Esta tele es de las pesadas. ¿Me ayudan a ponerla en una caja firme?",
   "El televisor va con las antenas puestas. ¿Las pueden proteger?"
  ]
 },
 {
  "nombre": "Computador con disquetera",
  "categoria": "Tecnología",
  "frases": [
   "Mando el computador que usábamos en el colegio. Lee disquetes todavía.",
   "¿Se podrá enviar este computador antiguo con su teclado en la misma caja?"
  ]
 },
 {
  "nombre": "Notebook",
  "categoria": "Tecnología",
  "frases": [
   "Voy a mandar el notebook al servicio técnico. ¿Le ponen protección extra?",
   "Este notebook ya está formateado. Lo vendí y quedé de despacharlo hoy."
  ]
 },
 {
  "nombre": "Mouse inalámbrico",
  "categoria": "Tecnología",
  "frases": [
   "Este mouse va con el receptor guardado en la tapa de abajo.",
   "Quiero enviar el mouse. Es el que tiene la ruedita de color turquesa."
  ]
 },
 {
  "nombre": "Teclado mecánico",
  "categoria": "Tecnología",
  "frases": [
   "Va el teclado mecánico con las teclas de colores. ¿Lo envolvemos?",
   "Estoy mandando un teclado que armé pieza por pieza. Suena harto al escribir."
  ]
 },
 {
  "nombre": "Teléfono de disco",
  "categoria": "Tecnología",
  "frases": [
   "Mando este teléfono de disco. La campanilla todavía suena fuerte.",
   "Restauré este teléfono rojo. ¿Me lo despachan con el auricular bien sujeto?"
  ]
 },
 {
  "nombre": "Celular",
  "categoria": "Tecnología",
  "frases": [
   "Le puse una lámina nueva al celular antes de mandarlo. ¿Está bien así?",
   "Ya saqué el chip y borré mis cosas. Voy a enviar el teléfono que vendí."
  ]
 },
 {
  "nombre": "Impresora a color",
  "categoria": "Tecnología",
  "frases": [
   "La impresora va vacía. Guardé los cartuchos de tinta por separado.",
   "¿Pueden enviar esta impresora sin inclinarla? Plegué la bandeja de atrás."
  ]
 },
 {
  "nombre": "Router wifi",
  "categoria": "Tecnología",
  "frases": [
   "Me cambié de casa y tengo que devolver este router. ¿Me lo envían?",
   "El router va con las tres antenas. Le pegué una etiqueta al cable de red."
  ]
 },
 {
  "nombre": "Aspiradora robot",
  "categoria": "Tecnología",
  "frases": [
   "Limpié el depósito de la aspiradora robot. ¿Se puede mandar así?",
   "Esta aspiradora redondita va al servicio técnico. Se queda dando vueltas."
  ]
 },
 {
  "nombre": "Ventilador de escritorio",
  "categoria": "Tecnología",
  "frases": [
   "Se viene el calor y quiero mandar este ventilador chico por encomienda.",
   "¿Me embalan este ventilador de mesa? Tiene una rejilla bien fina."
  ]
 },
 {
  "nombre": "Macetero con margaritas",
  "categoria": "Jardín y plantas",
  "frases": [
   "Quiero mandar estas margaritas. Recién abrieron las tres.",
   "¿Podrían llevar el macetero derechito? La tierra está suelta."
  ]
 },
 {
  "nombre": "Cactus en flor",
  "categoria": "Jardín y plantas",
  "frases": [
   "¡Justo ahora que lo voy a mandar se llenó de flores!",
   "Le puse cartón alrededor para que las espinas no rompan la caja."
  ]
 },
 {
  "nombre": "Suculenta en maceta geométrica",
  "categoria": "Jardín y plantas",
  "frases": [
   "Esta suculenta va en la maceta que pinté el domingo.",
   "¿Me ayudan a proteger las hojas? Se sueltan con cualquier topón."
  ]
 },
 {
  "nombre": "Bonsái de pino",
  "categoria": "Jardín y plantas",
  "frases": [
   "Llevo años dándole forma a este pino. Va por encomienda.",
   "Ojo con la ramita de la derecha, le costó harto crecer."
  ]
 },
 {
  "nombre": "Girasol en tarro",
  "categoria": "Jardín y plantas",
  "frases": [
   "¿Me consiguen una caja alta para este girasol?",
   "Va con el tarro amarillo. Le hice hoyitos abajo para que drene."
  ]
 },
 {
  "nombre": "Jardinera de hierbas",
  "categoria": "Jardín y plantas",
  "frases": [
   "En esta jardinera van mis matitas de albahaca y menta.",
   "Les puse un letrerito para que sepan cuál es la menta."
  ]
 },
 {
  "nombre": "Regadera",
  "categoria": "Jardín y plantas",
  "frases": [
   "Vengo a enviar esta regadera para el huerto.",
   "La vacié bien antes de traerla. ¿Le pueden cubrir el pico?"
  ]
 },
 {
  "nombre": "Rociador para plantas",
  "categoria": "Jardín y plantas",
  "frases": [
   "¿Le envuelven la boquilla al rociador para que no se vaya a quebrar?",
   "Le cambié la gomita al rociador y quedó como nuevo."
  ]
 },
 {
  "nombre": "Casita para pájaros",
  "categoria": "Jardín y plantas",
  "frases": [
   "Hice esta casita para colgarla en un patio. ¿Me la reciben?",
   "Cuiden el palito de la entrada, ahí se paran los chincoles."
  ]
 },
 {
  "nombre": "Carretilla de jardín",
  "categoria": "Jardín y plantas",
  "frases": [
   "¿Cabe esta carretilla chica en la encomienda?",
   "Le ajusté la rueda antes de traerla. Así viaja en una pieza."
  ]
 },
 {
  "nombre": "Helecho colgante",
  "categoria": "Jardín y plantas",
  "frases": [
   "Necesito que este helecho llegue con sus cordeles.",
   "Le dejé el gancho puesto para que puedan colgarlo al tiro."
  ]
 },
 {
  "nombre": "Mermelada de frutilla",
  "categoria": "Despensa",
  "frases": [
   "Esta mermelada la hice con frutillas de la feria.",
   "Le até un pañito a la tapa. ¿Me mandan el frasco así?"
  ]
 },
 {
  "nombre": "Mermelada de mora",
  "categoria": "Despensa",
  "frases": [
   "Junté las moras a mano y al fin pude mandar este frasquito.",
   "Va mermelada de mora. Dejé la receta pegada en la parte de atrás."
  ]
 },
 {
  "nombre": "Miel de ulmo",
  "categoria": "Despensa",
  "frases": [
   "Traigo miel de ulmo del sur para mandar por encomienda.",
   "¿Le pueden poner algo blandito a este frasco de miel?"
  ]
 },
 {
  "nombre": "Duraznos en conserva",
  "categoria": "Despensa",
  "frases": [
   "En esta lata van duraznos para un kuchen.",
   "¿Llegará la conserva antes del domingo? Ese día hacen el kuchen."
  ]
 },
 {
  "nombre": "Café en grano",
  "categoria": "Despensa",
  "frases": [
   "Quiero enviar este café en grano. Lo tostaron ayer.",
   "¿Se puede ir así el café? La bolsa está sellada."
  ]
 },
 {
  "nombre": "Lata de té de menta",
  "categoria": "Despensa",
  "frases": [
   "Traigo una lata de té de menta para la hora de once.",
   "Ojalá no se abolle la lata. La van a usar de nuevo."
  ]
 },
 {
  "nombre": "Caja de tallarines",
  "categoria": "Despensa",
  "frases": [
   "Vengo a mandar estos tallarines. ¿Tendrán una caja larga?",
   "Van para una tallarinata y me pidieron que lleguen enteros."
  ]
 },
 {
  "nombre": "Aceite de oliva",
  "categoria": "Despensa",
  "frases": [
   "¿Me embalan esta botella de aceite de oliva? El vidrio es delgadito.",
   "Mando aceite de la última cosecha. Le aseguré la tapa con cinta."
  ]
 },
 {
  "nombre": "Lata de galletas",
  "categoria": "Despensa",
  "frases": [
   "Son galletitas de mantequilla. Las acomodé en dos capas.",
   "¿Me ayudan con esta lata? Me daría pena que llegaran puras migas."
  ]
 },
 {
  "nombre": "Mermelada de naranja",
  "categoria": "Despensa",
  "frases": [
   "Esta mermelada va con tiritas de cáscara de naranja.",
   "Le puse doble sello al frasco para que no se salga la mermelada."
  ]
 },
 {
  "nombre": "Barra de chocolate",
  "categoria": "Despensa",
  "frases": [
   "¿Pueden cuidar que al chocolate no le dé el sol en el viaje?",
   "Puse un chocolate de avellanas en la encomienda. Que no se derrita."
  ]
 },
 {
  "nombre": "Tazón enlozado",
  "categoria": "Tazas y cocina",
  "frases": [
   "Encontré este tazón con la cordillera pintada. Lo quiero enviar.",
   "¿Le ponen papel al asa? Si se golpea, se salta el enlozado."
  ]
 },
 {
  "nombre": "Taza de té con platillo",
  "categoria": "Tazas y cocina",
  "frases": [
   "Van juntos la taza y el platillo. Eran parte de un juego de té.",
   "¿Pueden envolver la taza y el plato por separado?"
  ]
 },
 {
  "nombre": "Tetera de loza",
  "categoria": "Tazas y cocina",
  "frases": [
   "Necesito mandar esta tetera para la once del sábado.",
   "¿Le podemos afirmar la tapa a la tetera con un cordel para el viaje?"
  ]
 },
 {
  "nombre": "Cafetera italiana",
  "categoria": "Tazas y cocina",
  "frases": [
   "Quiero mandar esta cafetera italiana. Da justo para dos tacitas.",
   "Casi se me queda el filtro de la cafetera. Ya va adentro."
  ]
 },
 {
  "nombre": "Olla de fierro",
  "categoria": "Tazas y cocina",
  "frases": [
   "Vengo a mandar esta olla de fierro. Pesa más de lo que parece.",
   "La olla lleva su tapa. ¿Le ponemos cartón entre medio?"
  ]
 },
 {
  "nombre": "Colador de pasta",
  "categoria": "Tazas y cocina",
  "frases": [
   "Compré este colador de dos asas y lo voy a mandar por encomienda.",
   "Va un colador de metal. ¿Me ayudan a que no se abolle?"
  ]
 },
 {
  "nombre": "Jarro de greda",
  "categoria": "Tazas y cocina",
  "frases": [
   "Voy a mandar este jarro de greda que encontré en la feria artesanal.",
   "Este jarro es de acá mismo. Quiero que llegue sin trizaduras."
  ]
 },
 {
  "nombre": "Mortero de piedra",
  "categoria": "Tazas y cocina",
  "frases": [
   "¿Aguantará la caja el peso de este mortero de piedra?",
   "Acomodé la mano del mortero adentro para que no ande suelta."
  ]
 },
 {
  "nombre": "Uslero y tabla",
  "categoria": "Tazas y cocina",
  "frases": [
   "El uslero va con su tabla. Es para hacer sopaipillas.",
   "¿Les pueden poner papel? Recién aceité la madera."
  ]
 },
 {
  "nombre": "Salero y pimentero",
  "categoria": "Tazas y cocina",
  "frases": [
   "Estos dos van juntos. Uno es para la sal y el otro para la pimienta.",
   "Vacié los frasquitos y les dejé la base de madera."
  ]
 },
 {
  "nombre": "Frutero con limones de madera",
  "categoria": "Tazas y cocina",
  "frases": [
   "Van cuatro limones en el frutero. Son de madera, por si acaso.",
   "Los tallé a mano y ahora quiero mandar el frutero completo."
  ]
 },
 {
  "nombre": "Espejo de sobremesa",
  "categoria": "Hogar y decoración",
  "frases": [
   "¿Pueden marcar este envío como frágil? Es un espejo de tocador.",
   "Me costó encontrar un espejo con esa base. Lo quiero enviar hoy."
  ]
 },
 {
  "nombre": "Florero de copihues",
  "categoria": "Hogar y decoración",
  "frases": [
   "Este florero lo pinté yo. ¿Podrían ponerle harto papel?",
   "Quiero mandar el florero de los copihues por encomienda."
  ]
 },
 {
  "nombre": "Candelabro de bronce",
  "categoria": "Hogar y decoración",
  "frases": [
   "Pillé este candelabro en el persa y lo quiero enviar.",
   "Le saqué las tres velas para que no se quiebren en el camino."
  ]
 },
 {
  "nombre": "Reloj de arena",
  "categoria": "Hogar y decoración",
  "frases": [
   "¿Pueden proteger bien el vidrio de este reloj de arena?",
   "Es un reloj de arena de cinco minutos. Va con su base de madera."
  ]
 },
 {
  "nombre": "Cuadro de un faro",
  "categoria": "Hogar y decoración",
  "frases": [
   "Pinté este faro después de conocer la costa. Quiero mandarlo tal cual.",
   "El marco del cuadro es de madera. ¿Le protegen las esquinas?"
  ]
 },
 {
  "nombre": "Canasto de mimbre",
  "categoria": "Hogar y decoración",
  "frases": [
   "Quiero mandar este canasto que compré en Chimbarongo.",
   "¿Pueden cuidar el asa del canasto? Está tejida a mano."
  ]
 },
 {
  "nombre": "Cojín de rombos",
  "categoria": "Hogar y decoración",
  "frases": [
   "¿Puedo mandar este cojín? Le hice la funda en el telar.",
   "Si falta espacio en la caja, pueden apretar un poco el cojín."
  ]
 },
 {
  "nombre": "Pala y escobilla",
  "categoria": "Hogar y decoración",
  "frases": [
   "Mando esta palita con la escobilla para barrer la mesa del taller.",
   "La escobilla va encajada en la pala. Así no se pierde."
  ]
 },
 {
  "nombre": "Alfombra enrollada",
  "categoria": "Hogar y decoración",
  "frases": [
   "Traigo una alfombra chica. La amarré para que no se abra.",
   "¿Hay una caja larga para esta alfombra de lana?"
  ]
 },
 {
  "nombre": "Jabonera de cerámica",
  "categoria": "Hogar y decoración",
  "frases": [
   "Hice esta jabonera en el taller y le puse un jabón de lavanda.",
   "¿Pueden envolver bien la jabonera? Me da miedo que se quiebre."
  ]
 },
 {
  "nombre": "Perchero de pared",
  "categoria": "Hogar y decoración",
  "frases": [
   "Este perchero va para una casa nueva. ¿Cómo lo embalamos?",
   "Le puse cuatro ganchos al perchero para las llaves de la casa."
  ]
 },
 {
  "nombre": "Huincha de medir",
  "categoria": "Herramientas",
  "frases": [
   "Me pidieron una huincha de cinco metros. ¿Me mandan esta?",
   "Esta huincha apareció en mi taller y la quiero devolver."
  ]
 },
 {
  "nombre": "Nivel de burbuja",
  "categoria": "Herramientas",
  "frases": [
   "Envío el nivel para que puedan instalar las repisas derechas.",
   "¿Le ponen cartón a las puntas del nivel? Es de aluminio."
  ]
 },
 {
  "nombre": "Rodillo para pintar",
  "categoria": "Herramientas",
  "frases": [
   "¿Cómo hacemos para mandar este rodillo sin doblar el mango?",
   "El rodillo tiene unas manchitas, pero todavía da para pintar otra pieza."
  ]
 },
 {
  "nombre": "Brocha ancha",
  "categoria": "Herramientas",
  "frases": [
   "Voy a mandar esta brocha para que terminen de pintar la reja.",
   "La lavé con harto cuidado. ¿Pueden cubrirle las cerdas?"
  ]
 },
 {
  "nombre": "Caja de herramientas",
  "categoria": "Herramientas",
  "frases": [
   "Esta caja de herramientas va vacía, por si acaso.",
   "Le cerré los dos broches. ¿La podemos mandar así?"
  ]
 },
 {
  "nombre": "Tarro de pintura",
  "categoria": "Herramientas",
  "frases": [
   "Quisiera mandar esta pintura al agua para terminar el mural.",
   "Apreté bien la tapa del tarro. ¿Lo pueden dejar de pie?"
  ]
 },
 {
  "nombre": "Carrete de cordel",
  "categoria": "Herramientas",
  "frases": [
   "Traigo un carrete de cordel de yute para mandar por encomienda.",
   "Amarré la punta del cordel para que no se desenrolle en el viaje."
  ]
 },
 {
  "nombre": "Prensa de carpintería",
  "categoria": "Herramientas",
  "frases": [
   "Ya terminé de encolar las sillas y quiero devolver esta prensa.",
   "¿Se puede mandar esta prensa de taller? Es de fierro."
  ]
 },
 {
  "nombre": "Cepillo de lavar",
  "categoria": "Herramientas",
  "frases": [
   "Compré este cepillo de madera para sacar el barro de los zapatos.",
   "¿Me ayudan a enviar este cepillito? Las cerdas son bien firmes."
  ]
 },
 {
  "nombre": "Sopapo",
  "categoria": "Herramientas",
  "frases": [
   "No encontraban un sopapo chico, así que voy a mandar este.",
   "Está nuevo el sopapo. ¿Tienen una caja donde quepa el mango?"
  ]
 },
 {
  "nombre": "Escuadra de carpintería",
  "categoria": "Herramientas",
  "frases": [
   "Me prestaron esta escuadra de taller y ahora la quiero devolver.",
   "¿Le pueden poner un cartón a la escuadra para que no se doble?"
  ]
 },
 {
  "nombre": "Paleta de pintor",
  "categoria": "Oficios y manualidades",
  "frases": [
   "Quiero mandar esta paleta de madera para las clases de pintura.",
   "La pintura de la paleta ya se secó. No les va a manchar la caja."
  ]
 },
 {
  "nombre": "Pinceles en tarro",
  "categoria": "Oficios y manualidades",
  "frases": [
   "¿Se pueden ir estos pinceles en el mismo tarro?",
   "Van para un taller de acuarela. Ojalá no se doblen las puntas."
  ]
 },
 {
  "nombre": "Bastidor bordado",
  "categoria": "Oficios y manualidades",
  "frases": [
   "Terminé de bordar las flores y quiero enviarlas con el bastidor.",
   "¿Me lo mandan tal cual? Me costó dejar la tela bien estirada."
  ]
 },
 {
  "nombre": "Carretes de hilo",
  "categoria": "Oficios y manualidades",
  "frases": [
   "Me pidieron estos tres colores para arreglar unas cortinas.",
   "¿Me ayudan a mandar los hilos? Les aseguré las puntas con cinta."
  ]
 },
 {
  "nombre": "Ovillo de lana",
  "categoria": "Oficios y manualidades",
  "frases": [
   "Este ovillo es del color que les faltaba para terminar un chaleco.",
   "Me sobró lana del tejido y quiero enviarla para que la aprovechen."
  ]
 },
 {
  "nombre": "Telar de sobremesa",
  "categoria": "Oficios y manualidades",
  "frases": [
   "Quiero mandar este telar con el tejido a medio hacer.",
   "Dejé las hebras puestas para que se pueda seguir tejiendo al tiro."
  ]
 },
 {
  "nombre": "Estuche de acuarelas",
  "categoria": "Oficios y manualidades",
  "frases": [
   "¿Se puede mandar esta cajita de acuarelas con el pincel adentro?",
   "Traigo colores para un curso de pintura. Son acuarelas en pastilla."
  ]
 },
 {
  "nombre": "Timbre de goma",
  "categoria": "Oficios y manualidades",
  "frases": [
   "Tallé un timbre de flor para marcar unas bolsitas de papel.",
   "¿Me pueden enviar este timbre? Ya lo limpié para que no manche."
  ]
 },
 {
  "nombre": "Costurero con cajones",
  "categoria": "Oficios y manualidades",
  "frases": [
   "Este costurero va con botones en el primer cajón.",
   "¿Podemos sujetar los cajones con cinta para que no se salgan los botones?"
  ]
 },
 {
  "nombre": "Torneta de alfarería",
  "categoria": "Oficios y manualidades",
  "frases": [
   "¿Me reciben esta torneta? La usaba para pintar piezas de greda.",
   "Va la torneta con una vasija de muestra. ¿Pueden separarlas con cartón?"
  ]
 },
 {
  "nombre": "Tapiz de macramé",
  "categoria": "Oficios y manualidades",
  "frases": [
   "Hice este tapiz de macramé para colgarlo en una entrada.",
   "¿Me ayudan a envolver el tapiz sin enredar los flecos?"
  ]
 },
 {
  "nombre": "Pila de libros",
  "categoria": "Libros y revistas",
  "frases": [
   "Terminé los tres y ya me los están pidiendo de vuelta. ¿Los mandamos juntos?",
   "Van en orden de lectura. El amarillo de arriba se lee primero."
  ]
 },
 {
  "nombre": "Manga del gato lunar",
  "categoria": "Libros y revistas",
  "frases": [
   "En Para el que lee por fin encontré el tomo que faltaba. Va de regalo.",
   "Este manga se abre por el otro lado. Ojo con doblar la sobrecubierta."
  ]
 },
 {
  "nombre": "Revista de crucigramas",
  "categoria": "Libros y revistas",
  "frases": [
   "¿Me puede mandar los crucigramas con el lápiz? Los compré en Para el que lee.",
   "Resolví una sola pista en el bus. El resto del cuadernillo va en blanco."
  ]
 },
 {
  "nombre": "Revista de surf",
  "categoria": "Libros y revistas",
  "frases": [
   "En la página diez sale una foto de Pichilemu que saqué yo. ¿Me la envía?",
   "Conseguí la revista del campeonato. Mándemela sin enrollar, porfa."
  ]
 },
 {
  "nombre": "Cuento desplegable",
  "categoria": "Libros y revistas",
  "frases": [
   "El castillo se levanta al abrir el cuento. ¿Lo cierra antes de embalarlo?",
   "Este libro trae un reino entero de papel. ¿Lo puede poner arriba de todo?"
  ]
 },
 {
  "nombre": "Guía de aves de Chile",
  "categoria": "Libros y revistas",
  "frases": [
   "Salió la nueva guía con el siete colores en la portada. Se la quiero mandar hoy.",
   "Dejé anotado dónde vimos cada ave. ¿Puede enviar el libro tal cual está?"
  ]
 },
 {
  "nombre": "Recetario de pan amasado",
  "categoria": "Libros y revistas",
  "frases": [
   "Van las recetas de la familia pasadas en limpio. Hasta la de las dobladitas.",
   "¿Me manda el recetario anillado? Tiene harina entre las hojas, eso sí."
  ]
 },
 {
  "nombre": "Diario con candado",
  "categoria": "Libros y revistas",
  "frases": [
   "El diario va cerrado y la llave ya la mandé por otro lado.",
   "Este cuaderno tiene candado de verdad. ¿Se puede ir en un sobre acolchado?"
  ]
 },
 {
  "nombre": "Álbum de láminas",
  "categoria": "Libros y revistas",
  "frases": [
   "Va el álbum completo. Me costó un montón dar con la última lámina brillante.",
   "¿Le puede poner una bolsita a las láminas repetidas? Van junto con el álbum."
  ]
 },
 {
  "nombre": "Mapa de senderos",
  "categoria": "Libros y revistas",
  "frases": [
   "Marqué en el mapa la ruta que hicimos en el sur. Va doblado por los pliegues.",
   "En Para el que lee tenían justo este mapa de la cordillera. ¿Me lo despacha?"
  ]
 },
 {
  "nombre": "Bebida de naranja",
  "categoria": "Regalos",
  "frases": [
   "Traje esta lata del Ocho de enfrente. ¿Puede ir con el resto del pedido?",
   "Es la bebida de naranja que ya casi no se ve. Quiero mandarla sin abollones."
  ]
 },
 {
  "nombre": "Jugo de manzana",
  "categoria": "Regalos",
  "frases": [
   "¿Me despacha este juguito del Ocho? La bombilla viene pegada al costado.",
   "Va una cajita de jugo de manzana de regalo. Revise que no se aplaste, porfa."
  ]
 },
 {
  "nombre": "Té con perlas de tapioca",
  "categoria": "Regalos",
  "frases": [
   "La tapa viene sellada de fábrica. Es el té con perlas que venden en Ocho.",
   "Pedí el té de taro sin hielo para el viaje. ¿Puede salir en el próximo reparto?"
  ]
 },
 {
  "nombre": "Helado de chocolate",
  "categoria": "Regalos",
  "frases": [
   "Al frente, en Ocho, vendían este helado con almendras. ¿Hacen envíos en frío?",
   "Es un helado de palito para regalar. Ojalá llegue antes de que quede puro palo."
  ]
 },
 {
  "nombre": "Cucurucho de frutilla",
  "categoria": "Regalos",
  "frases": [
   "¿Alcanzo a mandar un helado del Ocho en el reparto de ahora?",
   "Es para celebrar. Elegí el cono de frutilla porque viene con una cereza."
  ]
 },
 {
  "nombre": "Helado familiar",
  "categoria": "Regalos",
  "frases": [
   "Traigo un pote de helado de lúcuma. ¿Tienen caja térmica para el envío?",
   "En Ocho encontré el formato familiar. Con que llegue para el postre me basta."
  ]
 },
 {
  "nombre": "Spinner de tres puntas",
  "categoria": "Regalos",
  "frases": [
   "Compré este spinner en Dopamine Maxxing. ¿Me lo envuelve para regalo?",
   "El rodamiento gira como un minuto entero. Va con los tres contrapesos puestos."
  ]
 },
 {
  "nombre": "Squishy de nube",
  "categoria": "Regalos",
  "frases": [
   "¿Me manda la nubecita de Dopamine Maxxing? La apreté todo el camino hasta acá.",
   "El squishy se infla de nuevo en un ratito. Puede ir en una cajita chica."
  ]
 },
 {
  "nombre": "Teclado fidget",
  "categoria": "Regalos",
  "frases": [
   "Son puras teclas para hacer clic. Me lo recomendaron en Dopamine Maxxing.",
   "¿Se puede enviar este llavero de teclas? No lleva pilas ni cables."
  ]
 },
 {
  "nombre": "Zapatillas de lona",
  "categoria": "Calzado y ropa",
  "frases": [
   "Me quedaron chicas estas zapatillas. ¿Las puedo mandar de vuelta en la misma caja?",
   "Son las zapatillas del baile del sábado. Ojalá lleguen antes del ensayo."
  ]
 },
 {
  "nombre": "Botas de agua",
  "categoria": "Calzado y ropa",
  "frases": [
   "Dicen que allá llueve a cántaros. Quiero mandar estas botas de agua hoy.",
   "A las botas amarillas ya les saqué todo el barro. ¿Me las recibe así?"
  ]
 },
 {
  "nombre": "Chalas de playa",
  "categoria": "Calzado y ropa",
  "frases": [
   "Estas chalas quedaron en la cabaña. ¿Me ayuda a devolverlas por encomienda?",
   "Creo que ya les saqué toda la arena a las chalas. Van las dos en esa bolsa."
  ]
 },
 {
  "nombre": "Pantuflas de conejo",
  "categoria": "Calzado y ropa",
  "frases": [
   "Tejí estas pantuflas para un cumpleaños. ¿Se puede mandar el par en una bolsita?",
   "Les rellené las orejas con algodón para que no se doblen en el viaje."
  ]
 },
 {
  "nombre": "Botines de cuero",
  "categoria": "Calzado y ropa",
  "frases": [
   "Les cambié la suela a los botines. Ahora falta puro mandarlos de vuelta.",
   "Van dos botines café. Les puse papel adentro para que conserven la forma."
  ]
 },
 {
  "nombre": "Gorro con pompón",
  "categoria": "Calzado y ropa",
  "frases": [
   "Me sobró lana y le hice un pompón grandote al gorro. ¿Lo mandamos hoy?",
   "Ya empezó a helar en el sur. Quiero hacer llegar este gorrito luego."
  ]
 },
 {
  "nombre": "Jockey bordado",
  "categoria": "Calzado y ropa",
  "frases": [
   "Pillé el jockey perdido en el auto. ¿Hay alguna caja que le cuide la visera?",
   "Le bordé una estrella al jockey. Va de regalo para el paseo del curso."
  ]
 },
 {
  "nombre": "Sombrero de paja",
  "categoria": "Calzado y ropa",
  "frases": [
   "Se quedó este sombrero después de la vendimia. ¿Lo podemos mandar sin aplastarlo?",
   "Va un sombrero tejido a mano. El ala es bien ancha, como para capear el sol."
  ]
 },
 {
  "nombre": "Bufanda a rayas",
  "categoria": "Calzado y ropa",
  "frases": [
   "¿Puede ir esta bufanda en sobre? La hice larga para darle dos vueltas.",
   "El paquete lleva una bufanda tejida. Alcancé a ponerle los flecos anoche."
  ]
 },
 {
  "nombre": "Mitones de lana",
  "categoria": "Calzado y ropa",
  "frases": [
   "¿Me recibe estos mitones? Los uní con una tira de lana para que no se pierdan.",
   "Tejí el par para el viaje a la nieve. Van a juego con la bufanda que ya mandé."
  ]
 },
 {
  "nombre": "Polerón con capucha",
  "categoria": "Calzado y ropa",
  "frases": [
   "Mandé a estampar un polerón para la gira. ¿Me lo puede enviar doblado?",
   "Se quedó el polerón en el camarín. Revisé el bolsillo y está vacío."
  ]
 },
 {
  "nombre": "Jeans doblados",
  "categoria": "Calzado y ropa",
  "frases": [
   "No le acerté a la talla del pantalón. Va para cambio, con la etiqueta puesta.",
   "Estos jeans ya tienen la basta lista. ¿Los puede mandar de vuelta a la tienda?"
  ]
 },
 {
  "nombre": "Chaqueta universitaria",
  "categoria": "Calzado y ropa",
  "frases": [
   "Juntamos plata para mandar la chaqueta del curso. ¿Cuánto sale el envío?",
   "Las insignias van cosidas a mano. ¿Puede ir la chaqueta con los broches cerrados?"
  ]
 },
 {
  "nombre": "Vestido floreado",
  "categoria": "Calzado y ropa",
  "frases": [
   "Terminé de coser el vestido para la fiesta. ¿Lo manda con el lazo hacia arriba?",
   "El vestido de flores va de regalo. Le guardé un botón de repuesto en el doblez."
  ]
 },
 {
  "nombre": "Calcetines a rayas",
  "categoria": "Calzado y ropa",
  "frases": [
   "Esta vez sí encontré los dos calcetines. ¿Me los despacha en el mismo sobre?",
   "Van unos calcetines de lana para el frío. Hice el talón doble para que duren."
  ]
 },
 {
  "nombre": "Jardinera de mezclilla",
  "categoria": "Calzado y ropa",
  "frases": [
   "¿Puede mandar esta jardinera? Le cosí una flor en el bolsillo.",
   "Ya arreglé los tirantes de la jardinera. ¿Alcanzará a llegar para el acto?"
  ]
 },
 {
  "nombre": "Osito de peluche",
  "categoria": "Juguetes y peluches",
  "frases": [
   "Este osito me acompañó hartos años. Ahora le toca viajar a una casa nueva.",
   "El oso lleva un lazo que hice con una cinta de regalo. ¿Lo puede cuidar?"
  ]
 },
 {
  "nombre": "Ajolote de peluche",
  "categoria": "Juguetes y peluches",
  "frases": [
   "Lo tejí mirando una foto de un ajolote. ¿Me lo envía con las aletitas hacia arriba?",
   "Este monito rosado es para una sorpresa. Se puede achicar un poco para que quepa."
  ]
 },
 {
  "nombre": "Dinosaurio de felpa",
  "categoria": "Juguetes y peluches",
  "frases": [
   "Va un dinosaurio de cuello largo. La cola se puede doblar para cerrar la caja.",
   "Este dinosaurio verde es el último que me quedaba por entregar esta semana."
  ]
 },
 {
  "nombre": "Zorrito de cerámica",
  "categoria": "Hogar y decoración",
  "frases": [
   "Este zorrito va a una exposición. ¿Me ayuda a protegerle las orejas?",
   "Pinté la cola del zorro a mano. ¿Le puede poner algo blando alrededor?"
  ]
 },
 {
  "nombre": "Llama de lana",
  "categoria": "Juguetes y peluches",
  "frases": [
   "La compré en una feria en el norte. Quiero enviar esta llamita con su mantita.",
   "Es una llama de lana natural. ¿Le cabe una dedicatoria dentro del paquete?"
  ]
 },
 {
  "nombre": "Pulpito reversible",
  "categoria": "Juguetes y peluches",
  "frases": [
   "¿Puede dejar el pulpo por el lado feliz para cuando abran la encomienda?",
   "Es reversible. Por dentro trae otra carita, pero así se ve más simpático."
  ]
 },
 {
  "nombre": "Avión biplano de madera",
  "categoria": "Juguetes y peluches",
  "frases": [
   "El avión lo tallamos en el taller del barrio. ¿Puede viajar con la hélice puesta?",
   "Las dos alas del avioncito están recién pintadas. Póngale papel entre medio, porfa."
  ]
 },
 {
  "nombre": "Locomotora de juguete",
  "categoria": "Juguetes y peluches",
  "frases": [
   "Ya envié los vagones la semana pasada. Hoy le toca a la locomotora.",
   "El trencito es de madera. ¿Me despacha la máquina con todas sus ruedas?"
  ]
 },
 {
  "nombre": "Camión tolva",
  "categoria": "Juguetes y peluches",
  "frases": [
   "Este camioncito ya dio mil vueltas por el patio. Lo quiero mandar de regalo.",
   "La tolva se levanta de verdad. ¿Me la deja abajo para cerrar la caja?"
  ]
 },
 {
  "nombre": "Robot a cuerda",
  "categoria": "Juguetes y peluches",
  "frases": [
   "Le di una vuelta a la cuerda y cruzó toda la mesa. ¿Lo podemos mandar quietito?",
   "Este robot es de colección. Me preocupa la antenita durante el viaje."
  ]
 },
 {
  "nombre": "Patito de goma",
  "categoria": "Juguetes y peluches",
  "frases": [
   "Este patito chilla si uno lo aprieta. Por si acaso suena en el camino.",
   "Traigo un pato amarillo de regalo para la hora del baño. ¿Puede ir en sobre?"
  ]
 },
 {
  "nombre": "Caballito balancín",
  "categoria": "Juguetes y peluches",
  "frases": [
   "Restauré este caballito para que lo sigan usando. ¿Lo puede mandar bien afirmado?",
   "El caballito es de madera liviana. Lo único largo son los patines de abajo."
  ]
 },
 {
  "nombre": "Torre de argollas",
  "categoria": "Juguetes y peluches",
  "frases": [
   "Conté dos veces las argollas antes de salir. Van las cinco más la base.",
   "Esta torre es para aprender los colores. ¿Puede envolverla ya armada?"
  ]
 },
 {
  "nombre": "Cohete de juguete",
  "categoria": "Juguetes y peluches",
  "frases": [
   "¿Le hacemos un viaje de prueba al cohete? Esta vez por tierra, eso sí.",
   "El cohete va para una maqueta del sistema solar. Cuídele la puntita, porfa."
  ]
 },
 {
  "nombre": "Cubos del abecedario",
  "categoria": "Juguetes y peluches",
  "frases": [
   "¿Me envía estos cubitos? Son las tres primeras letras que aprendimos en casa.",
   "Quiero mandar los bloques de madera del jardín infantil. Son tres piezas sueltas."
  ]
 },
 {
  "nombre": "Velero en miniatura",
  "categoria": "Juguetes y peluches",
  "frases": [
   "El velero tiene una base para que no se vuelque. ¿Lo puede mandar con ella?",
   "Lo hice a escala con madera de balsa. Ojalá llegue con las velas bien estiradas."
  ]
 },
 {
  "nombre": "Pelota de fútbol",
  "categoria": "Deportes",
  "frases": [
   "Esta es la pelota de la final. Quedamos en mandársela al equipo que ganó.",
   "Traigo un balón para la escuela de fútbol. ¿Se puede mandar inflado?"
  ]
 },
 {
  "nombre": "Balón de básquetbol",
  "categoria": "Deportes",
  "frases": [
   "¿Hay espacio para este balón? Es para el primer entrenamiento de básquet.",
   "La pelota naranja quedó en la cancha después del partido. Quiero devolverla."
  ]
 },
 {
  "nombre": "Pelota de rugby",
  "categoria": "Deportes",
  "frases": [
   "Volvió el campeonato de rugby y quiero mandar el balón al club antes del sábado.",
   "Es la pelota ovalada del entrenamiento. Le marqué el lado de la costura."
  ]
 },
 {
  "nombre": "Raqueta de tenis",
  "categoria": "Deportes",
  "frases": [
   "Recién le cambié las cuerdas a la raqueta. Va con una pelota para estrenarla.",
   "Ya pasó el abierto del club. Necesito devolver esta raqueta prestada."
  ]
 },
 {
  "nombre": "Paletas de ping-pong",
  "categoria": "Deportes",
  "frases": [
   "Les mandamos dos paletas de ping-pong para inaugurar la mesa nueva.",
   "La pelotita se pierde al tiro. ¿La puede guardar junto a las paletas?"
  ]
 },
 {
  "nombre": "Skate con ruedas verdes",
  "categoria": "Deportes",
  "frases": [
   "Lo armé el fin de semana. ¿El skate se puede mandar con las ruedas puestas?",
   "La tabla tiene un dibujo por debajo. Me gustaría que viaje envuelta en cartón."
  ]
 },
 {
  "nombre": "Patín de cuatro ruedas",
  "categoria": "Deportes",
  "frases": [
   "El otro patín llegó bien. Este se quedó en la pista y me lo encargaron por acá.",
   "¿Me recibe un patín suelto? Va para que le ajusten las ruedas de atrás."
  ]
 },
 {
  "nombre": "Máscara de buceo",
  "categoria": "Deportes",
  "frases": [
   "¿Me manda la máscara y el tubo juntos? Quedaron en la mochila después de la playa.",
   "Antes de traer los lentes de buceo los enjuagué bien. Ya no tienen sal."
  ]
 },
 {
  "nombre": "Tabla de surf",
  "categoria": "Deportes",
  "frases": [
   "Se viene el campeonato y la tabla sigue acá. ¿Tienen espacio en el camión de hoy?",
   "Ya le saqué la pita a la tabla. Quiero proteger bien la punta para el viaje."
  ]
 },
 {
  "nombre": "Volante de bádminton",
  "categoria": "Deportes",
  "frases": [
   "Me encargaron un volante de plumas para probar en el torneo de bádminton.",
   "¿Le encuentra una cajita angosta? Las plumas del volante se doblan fácil."
  ]
 },
 {
  "nombre": "Monopatín",
  "categoria": "Deportes",
  "frases": [
   "Quiero mandar este scooter a la casa de la playa. Se le puede bajar el manubrio.",
   "El monopatín es de los que se impulsan con el pie. ¿Me lo reciben armado?"
  ]
 },
 {
  "nombre": "Guante de béisbol",
  "categoria": "Deportes",
  "frases": [
   "Pillé este guante de zurdo y quiero mandarlo antes de la práctica de béisbol.",
   "La pelota va metida adentro del guante para que el cuero tome forma."
  ]
 },
 {
  "nombre": "Medalla de la corrida",
  "categoria": "Deportes",
  "frases": [
   "Alguien se quedó sin medalla al cruzar la meta. ¿Podemos mandarle esta?",
   "Esta medalla es de mis primeros diez kilómetros. Quiero enviarla de recuerdo."
  ]
 },
 {
  "nombre": "Copa del campeonato",
  "categoria": "Deportes",
  "frases": [
   "La copa se quedó en la sede después de la premiación. Hay que mandarla al club.",
   "¿Puede envolver las dos asas del trofeo? Tiene que llegar entero para la foto."
  ]
 },
 {
  "nombre": "Casco de bicicleta",
  "categoria": "Deportes",
  "frases": [
   "El casco quedó colgando en el bicicletero. ¿Me lo puede despachar aparte?",
   "Va un casco nuevo para la cicletada del domingo. Trae la hebilla abrochada."
  ]
 }
],especiales:{
 "link": {
  "name": "Valiente Guerrero",
  "base": 19,
  "visits": [
   {
    "item": "Hierbas",
    "lines": [
     "¿Puedes enviarlo al castillo? Son hierbas del bosque. Ah, y la Trifuerza. Casi se me olvida.",
     "Corté medio campo buscando rupias. Al menos tengo hierbas para toda la aldea.",
     "Si el cofre empieza a sonar, déjalo terminar. La última nota es la mejor."
    ],
    "w": 0.3152,
    "h": 0.217,
    "big": true
   },
   {
    "item": "Mermelada",
    "lines": [
     "Dicen que este frasco recupera tres corazones. Mi abuela dice que queda mejor con pan.",
     "Para la princesa. Me pidió una conserva y terminé en otra mazmorra buscando la tapa.",
     "¿Hay tarifa por objeto legendario? Pregunto por la mermelada."
    ],
    "w": 0.3152,
    "h": 0.217,
    "big": true
   },
   {
    "item": "Manzanas",
    "lines": [
     "Van a la posta de los caballos. Si pasa Epona, esconde las manzanas.",
     "Tres manzanas y tres triángulos. El del castillo sabrá qué hacer con cada cosa.",
     "Ponle «frágil». Esta vez me gustaría que llegara algo entero dentro de un cofre."
    ],
    "w": 0.3152,
    "h": 0.217,
    "big": true
   },
   {
    "item": "Peras",
    "lines": [
     "Llévalas a la aldea antes de que caiga la luna. Te quedan tres días.",
     "El mercader me ofreció cinco rupias por las peras. Mejor se las mando a mi hermana.",
     "¿La entrega incluye tocar el timbre? Dejé la ocarina en casa."
    ],
    "w": 0.3152,
    "h": 0.2177,
    "big": true
   }
  ]
 },
 "oli": {
  "name": "Oli T.",
  "base": 3,
  "visits": [
   {
    "item": "Sintetizador",
    "lines": [
     "Mándalo al próximo estadio. Me bajé del bus a grabar un ruido y se fue toda la gira.",
     "El botón rosa dispara los aplausos. El azul también. Estoy probando un show más íntimo.",
     "Compuse un tema con el pitido de tu escáner. ¿Puedes pasar la caja otra vez?"
    ],
    "w": 0.36,
    "h": 0.1926,
    "big": true
   },
   {
    "item": "Micrófono",
    "lines": [
     "La próxima fecha es acústica. Eso significa que voy a gritar en un micrófono más chico.",
     "¿Puedes enviarlo con pedestal? El mío está haciendo de manubrio del scooter.",
     "Que lo reciba el sonidista. Si pregunta por la abolladura, dile que es parte del espectáculo."
    ],
    "w": 0.1799,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Vinilo",
    "lines": [
     "Es la edición limitada de mi disco de despedida. Es el tercero que saco este año.",
     "Envíalo plano, por favor. Ya tengo suficientes discos dando vueltas en la gira.",
     "El lado B son veinte minutos arreglando el scooter. En Japón me piden el bis."
    ],
    "w": 0.3349,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Audífonos",
    "lines": [
     "Son para el baterista del tour. Dice que necesita dejar de escucharme un rato.",
     "Pásalos por urgente. En la van llevan seis horas escuchando mi canción y ya me la sé.",
     "¿Perdí unos audífonos acá? Ah, sí. Los tengo en la mano. A nombre del hotel, por favor."
    ],
    "w": 0.2956,
    "h": 0.224,
    "big": true
   }
  ]
 },
 "charli": {
  "name": "Charli G.",
  "base": 15,
  "visits": [
   {
    "item": "Teclado",
    "lines": [
     "Che, que llegue antes de la prueba de sonido. Ya probé el silencio y no me convenció.",
     "Va a la sala de ensayo. Si suena en el camino, anotame los acordes.",
     "La tecla de la izquierda se traba. Dejala así, que ahí empieza el tema."
    ],
    "w": 0.36,
    "h": 0.1364,
    "big": true
   },
   {
    "item": "Casete",
    "lines": [
     "En la cara A hay una maqueta de la época de Serú. En la B, mi vieja pidiéndome que baje el volumen.",
     "¿Ves que dice «final»? Bueno, hay otros siete iguales. Mandá este.",
     "Es para un amigo de Sui Generis. Si te pide que lo rebobines, decile que ya esperó bastante."
    ],
    "w": 0.3503,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Vinilo",
    "lines": [
     "Mandalo a Buenos Aires. En la tapa está lloviendo y acá se me está mojando de verdad.",
     "La mezcla la hice de madrugada. Si el disco llega despierto, ponelo a dormir.",
     "Este va para el que me prestó el piano. ¿Puedo escribirle una dedicatoria en la caja?"
    ],
    "w": 0.3349,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Lentes de sol",
    "lines": [
     "La semana que viene vuelvo al hotel de la pileta. Esta vez voy por la reposera.",
     "Me los olvidé en Mendoza. Ahora que los recuperé, resulta que tengo que volver.",
     "Decile al del hotel que los deje abajo, junto a la pileta. Yo bajo por el ascensor."
    ],
    "w": 0.36,
    "h": 0.1929,
    "big": true
   }
  ]
 },
 "artur": {
  "name": "Artur M.",
  "base": 23,
  "visits": [
   {
    "item": "Cartas",
    "lines": [
     "Estas son para Mary. Si llega la del lunes antes que la del domingo, voy a tener un problema.",
     "Al campamento, junto al río. Si ya levantaron las carpas, pregunte por el hombre del plan.",
     "La estampilla se mojó cruzando el vado. ¿Le sirve si le dibujo un caballo ahí mismo?"
    ],
    "w": 0.3497,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Mermelada",
    "lines": [
     "Es de arándanos. Si Pearson la ve antes que el chico, va a terminar en el guiso.",
     "Marque el frasco como frágil. Ya pasó tres días en la alforja de un caballo bastante terco.",
     "Una señora me pagó con esto por arreglar la cerca. Mándeselo a Jack, le gustan las cosas dulces."
    ],
    "w": 0.2042,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Manzanas",
    "lines": [
     "Dígale al muchacho del establo que la más roja es para mi yegua. Ella sabe cuál.",
     "Van para el rancho de John. La última vez que le mandé semillas, me las devolvió en una sopa.",
     "Una menos de las que dice la guía. Mi caballo cobró su parte del viaje."
    ],
    "w": 0.3132,
    "h": 0.2019,
    "big": true
   },
   {
    "item": "Cuaderno",
    "lines": [
     "Se lo dejo a John. Todavía quedan unas cuantas páginas en blanco, si se anima.",
     "Hay un ciervo dibujado en la última hoja. No sé por qué, pero últimamente lo veo bastante.",
     "En la página doce dibujé el camino al campamento. Le va a servir más que la dirección."
    ],
    "w": 0.1664,
    "h": 0.224,
    "big": true
   }
  ]
 },
 "leon": {
  "name": "Leon K.",
  "base": 3,
  "visits": [
   {
    "item": "Hierba roja",
    "lines": [
     "La roja va por separado. La última vez que ordené el maletín, perdí media tarde.",
     "Entré al pueblo buscando a una chica y salí con un vivero. Esta va al laboratorio.",
     "Si viene un tipo con gabardina a comprarla, dile que ya tiene dueño."
    ],
    "w": 0.1799,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Hierba verde",
    "lines": [
     "Es para la comisaría de Raccoon City. Sí, yo también esperaba que tuvieran un botiquín.",
     "Hay que entregarla en el salón principal. Si la puerta tiene una pica, es la de al lado.",
     "Me queda un espacio en el maletín. La planta ocupa dos. Ya hice las cuentas."
    ],
    "w": 0.1799,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Hierba amarilla",
    "lines": [
     "Al castillo. Si el portero te pide tres emblemas para entrar, llama a la destinataria.",
     "Ashley encontró esta junto al molino. Pídele al repartidor que evite la plaza.",
     "Ponle la etiqueta amarilla. Tengo un contacto que clasifica las plantas por color."
    ],
    "w": 0.1799,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Máquina de escribir",
    "lines": [
     "Necesito guardar mis avances. Con que la dejen en la habitación de la luz cálida, basta.",
     "Envíala con cinta, por favor. La última vez tuve que cruzar la comisaría para conseguir una.",
     "¿Puedo usarla un segundo antes de que te la lleves? Tengo un mal presentimiento."
    ],
    "w": 0.2712,
    "h": 0.224,
    "big": true
   }
  ]
 },
 "ash": {
  "name": "Ash K.",
  "base": 1,
  "visits": [
   {
    "item": "Poké Balls",
    "lines": [
     "Me cansé de buscarlos a todos. Vendí las que me quedaban. ¡Tranquilo, están vacías!",
     "Van al laboratorio del profesor Oak. Si alguna se mueve, me equivoqué de bolsillo.",
     "¿Me cobras por las tres o por el equipo? Antes de venderlas quiero saber si salgo ganando."
    ],
    "w": 0.36,
    "h": 0.1318,
    "big": true
   },
   {
    "item": "Consola",
    "lines": [
     "La vendí para pagar el pasaje de vuelta a Pueblo Paleta. Ya caminé suficiente.",
     "El comprador me pidió que borrara la partida. ¿Me das un minuto para despedirme del equipo?",
     "Mándala sin pilas. Mi compañero amarillo se encargó de la última carga."
    ],
    "w": 0.148,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Cartuchos",
    "lines": [
     "Compré las dos versiones para intercambiar conmigo mismo. Al final igual tuve que hacer amigos.",
     "El rojo y el azul van juntos. Si los separo, el comprador me desafía a otro combate.",
     "Son los últimos juegos que me quedaban. Ahora quiero probar uno donde me pueda quedar en casa."
    ],
    "w": 0.36,
    "h": 0.1907,
    "big": true
   },
   {
    "item": "Medallas",
    "lines": [
     "Ocho gimnasios para llenar este estuche y ahora me piden otra credencial para enviarlo.",
     "Mamá va a colgarlas en la pared. Ella todavía cree que vuelvo el domingo.",
     "Vendí todo menos estas. ¿Puedes mandarlas a casa antes de que cambie de opinión?"
    ],
    "w": 0.3493,
    "h": 0.224,
    "big": true
   }
  ]
 },
 "monkey": {
  "name": "Monkey D.",
  "base": 3,
  "visits": [
   {
    "item": "Carrete",
    "lines": [
     "¡Es para el cocinero! Me dijo que si quiero comer entre comidas, tengo que pescar yo.",
     "¿Llega al barco antes del almuerzo? Bueno, ¿antes del segundo almuerzo?",
     "El último pez se llevó la caña. Este carrete es para cuando lo encontremos de nuevo."
    ],
    "w": 0.2806,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Brújula",
    "lines": [
     "Es para un amigo que se perdió entre la puerta y el mostrador. Hace dos horas.",
     "¡La aguja se queda quieta! Nuestra navegante va a querer ver esto.",
     "Mándala al puerto del norte. ¿El norte era donde vendían carne?"
    ],
    "w": 0.1799,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Mapa",
    "lines": [
     "El tesoro está donde se ve la mancha de salsa. La grande. La otra es de ayer.",
     "Nuestra navegante dibujó cada isla a mano. Si se moja, voy a tener que saltar del barco.",
     "¡Enrolla bien el mapa! Si el resto ve el atajo, nos vamos a perder la parte divertida."
    ],
    "w": 0.3051,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Velero",
    "lines": [
     "Es para un amigo del astillero. Dile que lo quiero igual, pero con una cocina enorme.",
     "¿Puedes dejarlo en el muelle? Le prometí a un niño que un día tendría su propio barco.",
     "¡Mira esa cubierta! Ahí caben el músico, el cocinero y por lo menos dos barriles de comida."
    ],
    "w": 0.36,
    "h": 0.2207,
    "big": true
   }
  ]
 },
 "daria": {
  "name": "Daria",
  "base": 22,
  "visits": [
   {
    "item": "Cámara",
    "lines": [
     "Es para Jane. Quiere retratar el vacío de los suburbios. Le dije que empezara por el centro comercial.",
     "El rollo tiene treinta y seis fotos del anuario. En una casi parezco contenta. Destrúyela.",
     "¿Incluye seguro contra daños? Mi hermana acaba de descubrir el autorretrato."
    ],
    "w": 0.36,
    "h": 0.2163,
    "big": true
   },
   {
    "item": "Vinilo",
    "lines": [
     "Un disco de cuarenta minutos. Con suerte, alcanza para toda la cena familiar.",
     "La tienda lo clasificó como música alternativa. Supongo que la alternativa era hablar con alguien.",
     "Es para mi amiga. En el lado B hay un silencio particularmente bien producido."
    ],
    "w": 0.335,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Libros",
    "lines": [
     "Filosofía para el club de lectura. Esta semana van a debatir si leyeron el libro.",
     "¿Cobran por peso o por angustia existencial? Necesito saber si saco a Kafka.",
     "Los devuelvo a la biblioteca del colegio. Me dijeron que por fin hay otro lector."
    ],
    "w": 0.3371,
    "h": 0.2118,
    "big": true
   },
   {
    "item": "Audífonos",
    "lines": [
     "Los compré para aislarme del mundo. Funcionaron tan bien que no escuché cuando llamaron mi turno.",
     "Van a mi hermana. Si los usa, voy a poder dejar de escuchar su música. Todos ganamos.",
     "Son para las asambleas escolares. La cancelación de ruido tiene sus límites, pero conservo la esperanza."
    ],
    "w": 0.2259,
    "h": 0.224,
    "big": true
   }
  ]
 },
 "morticia": {
  "name": "Morticia Addams",
  "base": 10,
  "visits": [
   {
    "item": "Candelabro",
    "lines": [
     "Es para mi amado esposo. A la luz de tres velas, sus ojeras son absolutamente irresistibles.",
     "¿Podrían entregarlo a medianoche? Quiero sorprender a Gómez antes de que despierte la casa.",
     "El bronce está empezando a ennegrecerse. Por favor, tengan la delicadeza de dejarlo así."
    ],
    "w": 0.1893,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Calavera",
    "lines": [
     "Para el escritorio de mi marido. Le hacía falta alguien que supiera escuchar.",
     "Es una pieza de familia. Si castañetea durante el viaje, es que está emocionada.",
     "Mi amor colecciona sonrisas. Esta lleva intacta más de un siglo."
    ],
    "w": 0.1946,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Libro antiguo",
    "lines": [
     "Mi esposo y yo leemos una página cada aniversario. Aún nos quedan dos eternidades.",
     "Es un poemario. El autor prometió firmarlo en cuanto logremos ponernos en contacto con él.",
     "El libro suspira cuando lo abren. Gómez reconocerá enseguida nuestro poema."
    ],
    "w": 0.1652,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Rosas negras",
    "lines": [
     "Para mi querido Gómez. Dejé las espinas más hermosas a la vista.",
     "Quisiera que llegaran un poco marchitas. ¿Tienen un servicio particularmente lento?",
     "Corté las flores al amanecer. Mi marido adora los tallos, pero hoy me sentí extravagante."
    ],
    "w": 0.1799,
    "h": 0.224,
    "big": true
   }
  ]
 },
 "mikasa": {
  "name": "Mikasa",
  "base": 10,
  "visits": [
   {
    "item": "Bufanda",
    "lines": [
     "Va a hacer frío al otro lado del muro. Quiero que esta vez sea él quien la reciba.",
     "La doblé como me enseñó. Si tienes que revisarla, déjame volver a guardarla.",
     "Para Eren. Si no lo encuentras en casa, busca junto al árbol de la colina."
    ],
    "w": 0.3473,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Llave",
    "lines": [
     "Es la llave del sótano. Entrégala en mano. Hay gente que lleva años esperando saber qué abre.",
     "El cordón es nuevo. No quería que se perdiera en el camino de regreso a Shiganshina.",
     "Si la casa ya no está, busca los escalones. El sótano sigue ahí."
    ],
    "w": 0.1783,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Diario",
    "lines": [
     "Armin dibujó el mar en la primera página. Todavía no lo habíamos visto.",
     "Lleva las alas de la Legión en la tapa. Dentro están los nombres de quienes salieron con nosotros.",
     "Guárdalo lejos de la lluvia. Es lo único que pudimos rescatar de la expedición."
    ],
    "w": 0.1681,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Pan de campo",
    "lines": [
     "Es para Sasha. Si te pregunta cuántos panes había, dile que los conté.",
     "Que llegue antes del relevo. A los de la muralla les toca otra noche larga.",
     "Dejé tres panes en la cesta. Antes los compartíamos bajo el árbol, después del entrenamiento."
    ],
    "w": 0.3347,
    "h": 0.224,
    "big": true
   }
  ]
 },
 "ozzy": {
  "name": "Ozzy O.",
  "base": 9,
  "visits": [
   {
    "item": "Murciélago",
    "lines": [
     "Antes de que preguntes, sí, es de peluche. Esta vez lo comprobé con las manos.",
     "Mándalo a casa. Sharon dice que ya hay suficientes murciélagos en el escenario.",
     "Ponle un par de agujeros a la caja. Ya sé que es un muñeco, pero míralo a los ojos."
    ],
    "w": 0.36,
    "h": 0.2136,
    "big": true
   },
   {
    "item": "Amplificador",
    "lines": [
     "Va a Birmingham. Si escuchas el ensayo desde aquí, dile a Tony que le baje un poquito.",
     "¿Cómo que no suena? Ese es el ampli de las baladas. Hay que encender los otros doce.",
     "Sharon me pidió algo pequeño para la sala. Este cabe perfectamente si sacamos el sofá."
    ],
    "w": 0.2715,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Locomotora",
    "lines": [
     "Es para mi nieta. Hice que la locomotora se riera como yo. Ahora nadie quiere dormir.",
     "Puse a rodar el tren en la prueba de sonido y hasta el baterista se subió al ritmo.",
     "¿Entrega por tren? Estupendo. El mío lleva media gira dando vueltas por el mismo túnel."
    ],
    "w": 0.36,
    "h": 0.2174,
    "big": true
   },
   {
    "item": "Lentes",
    "lines": [
     "Son los de repuesto. Con los otros veo todo morado. Con estos también, por suerte.",
     "Que lleguen antes de la prueba de luces. Ayer saludé a un perchero durante dos minutos.",
     "Los pidió el Príncipe de las Tinieblas. Sí, soy yo. La reserva del hotel está a ese nombre."
    ],
    "w": 0.36,
    "h": 0.1889,
    "big": true
   }
  ]
 },
 "salvador": {
  "name": "Salvador",
  "base": 19,
  "visits": [
   {
    "item": "Reloj blando",
    "lines": [
     "¿La hora de entrega? Un momento, se me está escurriendo por el borde del mostrador.",
     "Envíelo a Portlligat. Gala sabe que estos relojes se guardan junto al queso.",
     "¿Cobran por demora? Le advierto que este reloj lleva toda la tarde marcando ayer."
    ],
    "w": 0.249,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Paleta",
    "lines": [
     "A Figueres, por favor. Me falta el azul exacto de un sueño que tuve esta mañana.",
     "Tenga cuidado con el pincel fino. Es el único capaz de pintar la sombra de mi bigote.",
     "He mezclado el cielo con dos gotas de mar. Que el paquete viaje siempre en horizontal."
    ],
    "w": 0.2599,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Teléfono",
    "lines": [
     "Si llama Gala, conteste por la cola. Por las pinzas se escucha el Mediterráneo.",
     "El destinatario pidió una langosta a domicilio. No precisó si deseaba hablar con ella.",
     "No lo mande con los mariscos. La última vez lo sirvieron justo cuando iba a sonar."
    ],
    "w": 0.36,
    "h": 0.2129,
    "big": true
   },
   {
    "item": "Huevo de oro",
    "lines": [
     "Va al teatro de Figueres. En el tejado encontrará a varios de sus parientes.",
     "Ponga «frágil» de ambos lados. Ignoro de qué lado decidirá nacer el paisaje.",
     "Gala me pidió un recuerdo de la costa. He conseguido encerrar dentro todo el amanecer."
    ],
    "w": 0.1832,
    "h": 0.224,
    "big": true
   }
  ]
 },
 "jhon": {
  "name": "Jhon L.",
  "base": 15,
  "visits": [
   {
    "item": "Piano",
    "lines": [
     "Va a Nueva York. Encontré un piano que cabe en el departamento y me combina con el traje.",
     "Imagina que lo dejas junto a la ventana. Ahora imagina que el ascensor funciona.",
     "La tecla que suena sola se queda así. Es la única del grupo que nunca llega tarde."
    ],
    "w": 0.2167,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Submarino",
    "lines": [
     "Mándaselo a Ringo. Esta vez le toca a él explicarle al cartero dónde queda el puerto.",
     "¿Servicio marítimo? Fantástico. Lleva años en la bañera y ya se cree capitán.",
     "Si te preguntan por el color, diles que probamos todos. Solo uno se podía cantar a coro."
    ],
    "w": 0.3116,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Abbey Road",
    "lines": [
     "Cuatro tipos cruzan la calle y el que más cartas de admiradores recibe es el auto blanco.",
     "Déjalo en el estudio, al otro lado del paso de cebra. Yo ya crucé bastantes veces.",
     "¿Puedo mandar también los zapatos de Paul? En la foto quedó claro que no los necesitaba."
    ],
    "w": 0.36,
    "h": 0.1674,
    "big": true
   },
   {
    "item": "Partitura",
    "lines": [
     "Le mando a Paul la primera mitad. Él sabrá qué hacer con esos ocho compases en blanco.",
     "En el sobre van mis lentes. Si la última estrofa parece escrita por un pulpo, ya sabes por qué.",
     "Es para Yoko. Escribí la melodía en la cama del hotel mientras medio mundo nos hacía preguntas."
    ],
    "w": 0.3519,
    "h": 0.1496,
    "big": true
   }
  ]
 },
 "edgar": {
  "name": "Edgar",
  "base": 7,
  "visits": [
   {
    "item": "Cuervo",
    "lines": [
     "Si al filo de la medianoche oye tres golpes, abra la puerta. Esta vez sí será el correo.",
     "Diríjalo a Leonora. Mi huésped de plumas negras se niega a darme una dirección más precisa.",
     "El busto de Palas va incluido. He intentado separar a los dos. Una vez."
    ],
    "w": 0.1488,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Tintero",
    "lines": [
     "La última página sigue húmeda. Ruego que ni una gota del desenlace llegue a la primera.",
     "Envíelo a Dupin, en París. Confío en que sabrá distinguir qué letra falta en el manuscrito.",
     "Pagué el franqueo con mi último cuento. Si sobra una moneda, necesitaré otra pluma."
    ],
    "w": 0.2266,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Corazón",
    "lines": [
     "¿También lo oye usted? Hace tres noches que le quité el resorte al reloj.",
     "Pensé esconderlo bajo las tablas del piso. Ahora me parece más prudente enviarlo.",
     "El relojero jura que está detenido. Entonces, dígame, ¿por qué late más deprisa cuando miento?"
    ],
    "w": 0.2128,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Gato negro",
    "lines": [
     "Le ruego que no lo deje junto a la pared del sótano. El albañil acaba de terminar.",
     "Tenía dos ojos de oro cuando lo guardé. No me atrevo a buscar el otro entre las páginas.",
     "El gato es de adorno. Eso me repito desde que comenzaron los maullidos dentro de la caja."
    ],
    "w": 0.2003,
    "h": 0.224,
    "big": true
   }
  ]
 },
 "miranda": {
  "name": "Miranda",
  "base": 6,
  "visits": [
   {
    "item": "Cartera",
    "lines": [
     "El desfile empieza en veinte minutos. La cartera tiene asiento en primera fila. Usted decide.",
     "Va a París. Si el broche llega rayado, espero que su seguro cubra una portada completa.",
     "Emily pidió que la enviara vacía. Saque el relleno y las ilusiones de Emily de ir a París."
    ],
    "w": 0.2491,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Suéter",
    "lines": [
     "Cerúleo. Tache «azul» de la guía. Si vamos a equivocarnos, prefiero que sea en el precio.",
     "Para Andrea. Le pareció que dos cinturones eran iguales. Empecemos por algo más sencillo.",
     "Lleva dos temporadas en las pasarelas y tres minutos en su balanza. Me preocupa más lo segundo."
    ],
    "w": 0.3354,
    "h": 0.1415,
    "big": true
   },
   {
    "item": "Revistas",
    "lines": [
     "La edición de septiembre va a imprenta a las seis. Son las seis menos una. Sorpréndame.",
     "Las gemelas quieren leer algo antes de que se publique. Por una vez, será mi revista.",
     "Esa foto de flores en primavera es la que hay que quitar. La dejé marcada por si había dudas."
    ],
    "w": 0.2069,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Tacones",
    "lines": [
     "Son para la sesión de Milán. El fotógrafo puede esperar. La luz de las cinco, difícilmente.",
     "Envíelos por separado si hace falta. Ya consiguieron dos vuelos más que mi asistente.",
     "¿Entrega al día siguiente? Qué concepto tan interesante para una colección que sale hoy."
    ],
    "w": 0.36,
    "h": 0.1841,
    "big": true
   }
  ]
 },
 "beatrix": {
  "name": "Beatrix K.",
  "base": 18,
  "visits": [
   {
    "item": "Casco",
    "lines": [
     "Entrégalo en la Casa de las Hojas Azules. Con un casco amarillo entre ochenta y ocho negros, me ubicarán.",
     "El casco llegó de Okinawa sin un rasguño. Me gustaría que el viaje de vuelta fuera igual.",
     "Puse la dirección en el visor. Si ven a una chica con uniforme de colegio, sigan de largo."
    ],
    "w": 0.2395,
    "h": 0.2049,
    "big": true
   },
   {
    "item": "Ramo",
    "lines": [
     "Va a la capilla de El Paso. Esta vez quiero que las flores lleguen después del ensayo.",
     "El pianista de la capilla sabrá dónde ponerlo. Díganle que todavía recuerdo su canción.",
     "Son las mismas flores que elegí hace cuatro años. Esta vez las eligió mi hija."
    ],
    "w": 0.2417,
    "h": 0.2087,
    "big": true
   },
   {
    "item": "Auto de juguete",
    "lines": [
     "Es para B. B. Me perdí cuatro cumpleaños. Voy a empezar por el regalo que tiene ruedas.",
     "Ella quería un auto de verdad. Negociamos hasta que aceptó uno que cupiera en la mochila.",
     "Deja la caja en la puerta. Si nos quedamos dormidas viendo dibujos, no toques el timbre."
    ],
    "w": 0.36,
    "h": 0.1581,
    "big": true
   },
   {
    "item": "Pasajes",
    "lines": [
     "Primera parada, Okinawa. Busco a un hombre que ahora prepara sushi. Él sabrá por qué voy.",
     "Tokio era el primer nombre de mi lista de destinos. Ahora solo quiero un pasaje de vuelta.",
     "Revisa el pasaporte. En los pasajes viejos usé otro nombre. En este viajo como Beatrix."
    ],
    "w": 0.2846,
    "h": 0.224,
    "big": true
   }
  ]
 },
 "ramona": {
  "name": "Ramona F.",
  "base": 8,
  "visits": [
   {
    "item": "Patines",
    "lines": [
     "Van a Toronto. Si te dicen que hay demasiada nieve para patinar, diles que ya probé.",
     "La rueda izquierda chirría. Es incómodo cuando intentas pasar de puntillas por el sueño de alguien.",
     "Voy a hacer las entregas a pie hasta que vuelvan. Espero que nadie pida nada muy lejos."
    ],
    "w": 0.3489,
    "h": 0.224,
    "big": true
   },
   {
    "item": "DVD",
    "lines": [
     "Para Scott. Pidió un DVD para que fuera a su casa. A ver qué hace cuando aparezcas tú.",
     "Si encuentras una puerta en mitad del pasillo, úsala. Por el subespacio te ahorras tres calles.",
     "Deja el paquete con Wallace. Scott está en la banda y todavía no aprende a escuchar el timbre."
    ],
    "w": 0.2412,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Tinturas",
    "lines": [
     "Hoy llevo el pelo rosa. Si el envío tarda una semana, pregunta por la chica de pelo azul.",
     "Mándame los tres colores. No sé cómo me voy a sentir el jueves.",
     "El verde es para cambiar de etapa. El azul, por si esa etapa dura menos de lo previsto."
    ],
    "w": 0.3189,
    "h": 0.224,
    "big": true
   },
   {
    "item": "Bolso",
    "lines": [
     "Vaciarlo me tomó dos tardes. Encontré un par de botas y una puerta que daba a Canadá.",
     "Si pasan siete personas distintas a buscarlo, pide identificación. En serio, a las siete.",
     "El bolsillo con la estrella da al subespacio. Asegúrate de que el recibo vaya en el otro."
    ],
    "w": 0.215,
    "h": 0.224,
    "big": true
   }
  ]
 }
}};
})();
