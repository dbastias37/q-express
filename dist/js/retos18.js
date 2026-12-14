// Ejercicios compartidos. Sopa de 9 × 9, extremos en orden de lectura.
// Cruces [columna, fila, horizontal, respuesta, pista].
(()=>{
const pages=[
{"title": "La plaza", "words": ["PLAZA", "BANCO", "CALLE", "ARBOL", "KIOSCO", "PERRO"], "grid": "SBGCFVPKÑJAOMAAJÑRENCSRLFLZUCSBIÑLSHÑOOFSODEIKLIICUSMCJMKJTGONKGPLAZADOJVCTGPERRO", "lines": [[64, 68], [1, 37], [3, 43], [14, 46], [56, 11], [76, 80]]},
{"title": "A la vuelta de la esquina", "slots": [[3, 0, 0, "CALLE", "Tiene veredas y calzada."], [5, 0, 0, "CASA", "Vivienda con techo."], [1, 1, 1, "PLAZA", "Tiene juegos y bancas."], [1, 1, 0, "PARQUE", "Jardín público."], [0, 6, 1, "VECINO", "Vive al lado."]]},
{"title": "En la sucursal", "words": ["CAJA", "GUIA", "ENVIO", "SELLO", "PESO", "CINTA"], "grid": "UVFDENOAZOVÑMKNRNISÑVCRNVSTEGCAJAEIGPUBHILAOOIINTLCNMPBAPOCINTARDAVKPPLVBKHRKESOH", "lines": [[29, 32], [28, 55], [4, 44], [25, 57], [36, 9], [58, 62]]},
{"title": "Último despacho", "slots": [[1, 0, 1, "CAJA", "Envase de cartón."], [1, 0, 0, "CINTA", "Se pega al embalar."], [3, 3, 0, "FILA", "Cola de clientes."], [0, 4, 1, "LAPIZ", "Sirve para escribir."], [1, 6, 1, "DIA", "Dura 24 horas."]]},
{"title": "Rumbo al sur", "words": ["VALLE", "COSTA", "VOLCAN", "LAGO", "ISLA", "CERRO"], "grid": "OKDKJJBFNMOICERROJBVALLEMACMMZVZHMLOEKOLOBFSSDEAZMLTITKGSJDHCLAOTFODCAAPÑKKHHBOFN", "lines": [[19, 23], [26, 62], [30, 80], [39, 63], [52, 25], [12, 16]]},
{"title": "En el camino", "slots": [[1, 0, 0, "RUTA", "Itinerario de viaje."], [3, 2, 0, "TAXI", "Auto con taxímetro."], [3, 2, 1, "TREN", "Circula sobre rieles."], [0, 3, 1, "MAPA", "Plano de una región."], [2, 5, 1, "RIEL", "Barra de vía férrea."]]},
{"title": "Hora de embarcar", "words": ["MALETA", "HOTEL", "VIAJE", "AVION", "PUERTO", "PASAJE"], "grid": "HEHRCNDCNOEOPASAJETUMALETAVEUDMACZOJLBVVELNTKAAIITHJREFOECARAEUNLHTUJDUGVÑZLKUEPB", "lines": [[20, 25], [0, 36], [38, 78], [31, 63], [79, 34], [12, 17]]},
{"title": "De vacaciones", "slots": [[1, 0, 0, "FOTO", "Recuerdo de la cámara."], [0, 1, 1, "SOL", "Estrella que da calor."], [1, 3, 1, "OLA", "Rompe en la costa."], [2, 3, 0, "LAGO", "Agua rodeada de tierra."], [1, 6, 1, "ROCA", "Piedra grande."]]},
{"title": "En la feria", "words": ["PALTA", "PERA", "LIMON", "TOMATE", "UVA", "AJO"], "grid": "RGSIJÑLKNRTKGTKLTPUAJOEUOUAPALTAMPJVEFGIANRVURJJTMAZTZAJETJOCMJBTLKVZNGJRROITESDE", "lines": [[27, 31], [27, 54], [29, 69], [16, 56], [44, 26], [19, 21]]},
{"title": "Dulce o salado", "slots": [[0, 0, 1, "LIMON", "Cítrico amarillo ácido."], [2, 0, 0, "MELON", "Puede ser tuna o calameño."], [6, 1, 0, "TE", "Infusión de hojas."], [2, 2, 1, "LECHE", "Base del yogur."], [0, 4, 1, "PAN", "Base de un sándwich."]]},
{"title": "A fuego lento", "words": ["OLLA", "HORNO", "PLATO", "SALSA", "SOPA", "ARROZ"], "grid": "JUZGHCITDPMKBOLPKPALUHRKTMSPUAHNNRAPOUJTOÑLÑÑSLNEOSTCOILIIAPGKPTRKOLLAPPOARROZNSG", "lines": [[66, 69], [4, 40], [9, 49], [26, 58], [45, 18], [73, 77]]},
{"title": "En la mesa", "slots": [[1, 0, 0, "PAN", "Marraqueta o hallulla."], [3, 0, 0, "TORTA", "Lleva velas de cumpleaños."], [0, 1, 1, "VASO", "Para beber, sin asa."], [5, 2, 0, "FLAN", "Postre con caramelo."], [2, 4, 1, "TAZA", "Recipiente con asa."]]}];
for(const grid of pages){
 if(!grid.slots)continue;
 const cells=grid.cells=[],indices=new Map(),numbers=new Map();
 grid.clues=grid.slots.map(([x,y,h,answer,tip])=>{
   const start=y*7+x;if(!numbers.has(start))numbers.set(start,numbers.size+1);
   const path=Array.from(answer,(char,i)=>{
     const k=start+i*(h?1:7);
     if(!indices.has(k)){indices.set(k,cells.length);cells.push({k,char})}
     const j=indices.get(k);
     if(cells[j].char!==char)throw Error('Cruce inválido');
     if(!i)cells[j].number=numbers.get(k);
     return j
   });
   return {tip,path,h,n:numbers.get(start)}
 });
 grid.solution=cells.map(c=>c.char).join('');
}
QX.retos18=[pages.slice(0,4),pages.slice(4,8),pages.slice(8,12)];
})();
