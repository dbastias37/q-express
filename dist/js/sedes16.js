// Catálogo común al navegador, el servidor de salas y las pruebas.
// Las coordenadas de una sucursal son estables durante toda su semana.
(()=>{
const barrios=[
 ['Cordillera','La semana de prueba','Aprende el circuito entre el mesón, la escalera y las repisas.'],
 ['Mapocho','Hasta el fondo','Organiza los viajes a L4 y atiende retiros en la 01 o la 05.'],
 ['Vicuña','De punta a punta','Cruza entre Norte y Sur. La 02 tiene su propia balanza y A4 conecta con Despacho.'],
 ['Alameda','Intercambiador','Conecta los tres andenes. La 02 también atiende retiros.'],
 ['Puerto','Transferencia','Ordena las cajas por muelle y adelanta la carga entre mareas.'],
 ['Pudahuel','Gran Central','Recorre los tres pabellones y revisa el último lote antes de despedir al camión.']
];
const fichas=[
 [3,2,0,'','Primer turno','Alterna retiros y envíos. La primera vecina viene por su caja.'],
 [6,3,0,'','Los dos Soto','Dos Soto seguidos. Compara el folio de cada boleta.'],
 [8,4,2,'','¿Me lo pueden embalar?','Estrena el cajón con una zapatilla y luego un encargo de dos piezas.'],
 [10,5,3,'R','Se corrió un número','Compara el segundo rótulo con la orden y el sello de origen.'],
 [12,6,3,'','Tocó el timbre','A la salida del colegio llegan cuatro apoderados de golpe.'],
 [14,7,4,'G','Lado B','Un coleccionista trae un CD. Revisa la edición en el comprobante.'],
 [16,8,5,'R','La foto de curso','Tres pedidos del mismo estudio. Fíjate en los códigos.'],
 [17,8,5,'','También se retira en la 01','Guarda una llegada al fondo en L4. La 01 también recibe retiros.'],
 [18,8,5,'R','La feria abre temprano','Tres feriantes de una misma ruta. Revisa el sello al descargar.'],
 [19,8,5,'','Cajas gemelas','Dos envíos parecidos, dos destinos distintos.'],
 [20,9,5,'G','El puesto de los vinilos','Un disco y un paquete listo. Coteja la segunda referencia.'],
 [21,9,6,'','Por el puente','Aprovecha los encargos simples entre las dos tandas para cargar.'],
 [22,10,6,'RG','Día de encomiendas','Ordena tres retiros del mismo sector y revisa los comprobantes.'],
 [24,10,6,'','Se bajó la micro','Dos oleadas de pasajeros. Alterna la 01 y la 05.'],
 [25,10,6,'','Norte y Sur','Distribuye entre Norte y Sur. Prueba el primer envío en la 02.'],
 [26,10,6,'R','El otro extremo','Primera y última caja con el mismo papel de regalo. Revisa el sello.'],
 [27,10,6,'G','Muestra de diseño','Una figurita y dos miniaturas. Comprueba la edición de la muestra.'],
 [27,11,7,'','Los dos mesones','Prueba la 03 y la 02 con dos envíos seguidos.'],
 [28,11,7,'RG','Ensayo general','Hay accesorios de la banda y dos datos por cotejar.'],
 [29,11,7,'R','Cambio de andén','Los últimos retiros vienen del sector ocupado más lejano.'],
 [30,12,8,'RG','Última tanda en Vicuña','Tres tandas. Revisa la última referencia en D1 antes de liberar al camión.'],
 [30,13,8,'','La combinación','El primer tren llega lleno. La 02 también atiende retiros.'],
 [31,13,8,'R','El andén de enfrente','Coteja el segundo bulto y revisa el andén en el inventario.'],
 [32,13,9,'G','Hora punta','Dos envíos de la orquesta. Compara las funciones del programa.'],
 [32,14,9,'','Cambio de línea','Los turnos vienen desde el fondo hacia la escalera.'],
 [33,14,9,'RG','Últimos asientos','Revisa el rótulo de la mañana y el horario de la guía.'],
 [34,14,10,'','Pasaje de vuelta','La gente de los tres andenes llega por tandas. Usa la 02 entre envíos.'],
 [35,14,10,'R','El expreso del viernes','Un sello de origen y cuatro oleadas antes de partir al Puerto.'],
 [35,15,10,'','Primera marea','Usa los números de muelle para agrupar el inventario.'],
 [36,15,10,'G','La encomienda de la caleta','Compara el nombre de la embarcación antes de imprimir.'],
 [37,15,10,'R','Dos sellos azules','El segundo bulto del manifiesto llegó con el código invertido.'],
 [38,15,11,'','Cambio de guardia','La primera tanda busca pedidos de las repisas más lejanas.'],
 [38,16,11,'RG','Viento sur','Dos documentos por revisar entre las llegadas y los envíos.'],
 [39,16,11,'','La vuelta larga','Alterna los retiros de los muelles y lleva los paquetes por A4.'],
 [40,16,11,'G','Zarpe nocturno','Rectifica la bitácora del último envío antes del zarpe.'],
 [40,17,11,'R','Gran Central','Ubica nueve repisas en tres pabellones. A4 queda junto al último.'],
 [41,17,12,'','El pabellón ámbar','La fila parte en el tercer pabellón. Revisa el sector de cada folio.'],
 [42,17,12,'G','El ensayo del domingo','Un regalo viaja con una dedicatoria. Coteja la guía.'],
 [43,18,12,'R','De regreso al 01','Empieza por las cajas del fondo. Revisa el rótulo antes de abrir.'],
 [44,18,12,'RG','Luces de pista','Un rótulo en la descarga y una referencia en la última tanda.'],
 [46,18,13,'','Mañana a esta hora','Organiza las últimas oleadas de los tres pabellones.'],
 [48,19,13,'RG','El último despacho','Cuatro tandas. Revisa la última guía en D1 y despide al camión.']

];
const planes=fichas.map(([C,E,M,casos,titulo,detalle],i)=>({i,sede:Math.floor(i/7),dia:i%7+1,C,E,M,casos,titulo,detalle}));
// Cada par son el centro de la repisa y el eje del pasillo de acceso.
const modulos=[[],[[15.13,15.94]],[[17.04,19.87],[11.99,19.87]],
 [[10.75,20.02],[13.83,20.02],[16.94,20.02]],
 [[11.2,19.42],[16.4,19.42],[11.2,27.37],[16.4,27.37]],
 [[10.81,19.48],[16.46,19.48],[10.81,30.18],[16.46,30.18],[10.81,41.1],[16.46,41.1]]];
const retorno=[[],[17.36],[19.17,22.08],[18.83,21.78,24.77],[18.9,21.56,26.94,30.13],[18.96,22.1,29.71,32.86,40.51,43.57]];
const sitios=barrios.map(([nombre,titulo,detalle],i)=>{
 const ref=i>=2,inter=i===3||i===5;
 const fondo=[15.2,19.76,24.32,27.8,34.4,47.8][i];
 return {i,nombre,titulo,detalle,planes:planes.slice(i*7,i*7+7),abierta:true,
   fondo,frente:[0,.95,1.45,1.48,1.32,1.54][i],ventanas:[4,5,6,7,6,7][i],
   retiros:inter?[1,5,7]:i?[1,5]:[1],envios:ref?[2,3,4,6]:[2,3,4],
   balanzas:inter?{peso:11.21,peso6:14.29}:ref?{peso:11.96,peso6:15.63}:{peso:15.52},
   A:ref?[0,1,2,3]:[0,1,2],B:[0,1,2],filas:modulos[i].length+3,
   a4:i>=3?[13.65,fondo-1.38]:[14.54,22.92],pasillos:modulos[i],
   ocho:[0,-12.1,5.07,-12.1,5.07,-12.1][i],juguetes:[0,15.84,-1.28,15.84,-1.28,15.84][i],cebra:[16.65,4.64,11.6,13.06,7.55,16.04][i],
   espera:[[[5.60,.47,13]],[[4.46,-.18,7],[10.46,-.18,7]],[[3.18,-.74,8],[11.09,.26,7]],
     [[2.9,-.53,6],[7.45,.12,5],[11.65,-.53,6]],[[3.15,-.36,9],[10.14,-.35,8]],[[2.94,-.46,6],[7.54,-.46,6],[12.06,-.46,5]]][i]
 }
});
const raw=globalThis.QXLocal19?globalThis.QXLocal19.sede:globalThis.LIBRERIA18?'0':typeof location==='object'?new URLSearchParams(location.search).get('sede'):globalThis.QX_MAPA;
const id=Number.isInteger(+raw)&&sitios[+raw]?+raw:0,p=QX.planta,local=sitios[id];
const sector=(s,k)=>{
 if(s<2||!(/^[LS][1-9]/).test(k))return k;
 const n=+k[1],z=n<4?0:n<6?1:2;
 const label=s===2?(n<4?'Norte':'Sur'):s===3?(n<4?'Central':'Andén '+(n-3)):s===4?('Muelle '+(z+1)):('Pab. 0'+Math.ceil(n/3));
 return label+' · '+k
};
Object.assign(QX,{sedes:sitios,planes,local,sector,retiro:w=>w===1||w===5||w===7,
 mapa:i=>sitios[Math.min(sitios.length-1,Math.max(0,Math.floor(i/7)))],
 fecha:i=>sitios[planes[i]?.sede||0].nombre+' · Día '+(i%7+1)+' de 7',
 balanza:w=>w===6?'peso6':'peso',totales16:(rows=planes)=>rows.reduce((a,r)=>({C:a.C+r.C,E:a.E+r.E,M:a.M+r.M,total:a.total+r.C+r.E}),{C:0,E:0,M:0,total:0})});
p.asientos=local.espera.flatMap(([x,z,n])=>Array.from({length:n},(_,j)=>[x+j*.63,z]));
p.turnos=local.espera.flatMap(([x,z,n])=>Array.from({length:Math.ceil(n/2)},(_,j)=>[x+j*1.26,z]));
if(!id)return;
p.porche[3]=p.servicio[3]=local.fondo;
p.hall[2]=-local.frente;p.maquina=[17.68,19.05,.37,.92];
p.vanos.push([16.76,18.76]);
if(id===1){
 p.llegadas.push([14.7,15.56,15.94,19.32]);p.salidas.push([1.66,5.28,17.36,18.22]);
}else{
 p.vanos=local.ventanas===7?[[.13,2.90],[4.32,6.32],[6.59,8.59],[8.85,10.85],[17.18,19.18],[11.93,13.93],[14.99,16.99]]:
 [[.13,2.90],[4.56,6.56],[7.06,9.06],[9.54,11.54],[16.76,18.76],[13.04,15.04]];
 if(id===2){
   p.llegadas.push([16.61,17.47,19.87,23.25],[11.56,12.42,19.87,23.25]);
   p.salidas.push([4.30,7.92,19.17,20.03],[4.30,7.92,22.08,22.94]);
 }else{
   for(const [x,z] of modulos[id])p.llegadas.push([x-.43,x+.43,z,z+3.38]);
   for(const z of retorno[id])p.salidas.push([1.46,5.08,z,z+.86])
 }
 p.A.centros.push(local.a4[0]);p.A.arriba[0]-=.655;
}
})();

// La clave física de un puesto es estable para recuperar turnos ya impresos.
// La numeración pública sigue el recorrido mirando desde la fila hacia el mesón.
(()=>{
 const fila=QX.planta.vanos.map(([a,b],j)=>({x:(a+b)/2,id:j+1})).sort((a,b)=>b.x-a.x);
 const numeros=new Map(fila.map(({id},j)=>[id,String(j+1).padStart(2,'0')]));
 QX.numero=w=>numeros.get(+w)||'—';
 QX.listaPuestos=ids=>ids.map(QX.numero).sort().join(', ');
 QX.distribucion='Retiros en '+QX.listaPuestos(QX.local.retiros)+'. Envíos en '+QX.listaPuestos(QX.local.envios)+'.';
})();
