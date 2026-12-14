# Q-Express 17 · El último despacho

Seis sucursales y 42 jornadas en primera persona. Esta edición reúne la campaña de la v16 y su continuación sobre [v15-vitrina](https://github.com/dbastias37/q-express/commit/085b470d9740ce80bb2789463b871b2cfa0e98bf).

## Probar en dos minutos

Con Node.js 20 o posterior, desde la raíz del repositorio, ejecuta `npm start`. Los mapas, retratos, texturas y música ya están en `dist/`. La aplicación se sirve en el puerto 8080 de forma predeterminada.

- [Jugar](http://localhost:8080/) permite iniciar la campaña, hacer la inducción o entrar en Dúo.
- [Ver el final](http://localhost:8080/?final=prueba) abre la página de prueba sin crear sala ni escribir en la partida. El botón **Ver el final** inicia la música. También puedes saltar a la carta, el homenaje, la fachada de Cordillera o los créditos.
- [Banco libre](http://localhost:8080/?laboratorio=1) permite visitar cualquiera de las seis sucursales, probar un día específico y volver a ver el final. **Recorrer sin reloj** empieza en la vereda. **Probar jornada completa** habilita el turno con o sin incidencias.
- [Pudahuel, día 7](http://localhost:8080/?sede=5&visita=41&modo=full&casos=1&nivel=normal) abre una prueba independiente. La firma de una prueba conduce a su boleta. El cierre narrativo se dispara al aprobar la última jornada de campaña.
- En el paquete descargable, abre **Q-Express.html** en un navegador con WebGL. Para generar esa misma copia desde GitHub, ejecuta `npm run portable` con Python 3 instalado. El servidor y Render utilizan directamente los archivos de `dist/`.

## La ruta y los puestos

La numeración sigue el mesón desde la puerta de entrada hasta la salida, de izquierda a derecha al mirar desde la fila. El letrero, el PC, las impresoras, la pantalla de turnos, las boletas y las ayudas usan la misma función. Se conservan las claves internas de las ventanillas para poder retomar una atención anterior. Las balanzas compartidas se indican en el PC.

| Sucursal | Fondo | Repisas de cada tipo | Posiciones | Retiros | Envíos | Balanzas |
| --- | ---: | ---: | ---: | --- | --- | --- |
| Cordillera | 15,20 m | 3 | 72 | 04 | 01–03 | 01 |
| Mapocho | 19,76 m | 4 | 96 | 01 y 05 | 02–04 | 02 |
| Vicuña | 24,32 m | 5 | 120 | 01 y 06 | 02–05 | 02 y 03 |
| Alameda | 27,80 m | 6 | 144 | 01, 02 y 07 | 03–06 | 03 y 04 |
| Puerto | 34,40 m | 7 | 168 | 01 y 06 | 02–05 | 02 y 03 |
| Pudahuel | 47,80 m | 9 | 216 | 01, 02 y 07 | 03–06 | 03 y 04 |

El barrio se genera por módulos. La distribución de cada edificio se mantiene durante sus siete días y coincide en ambas tarjetas de una sala. Cambian los clientes, las cargas y sus tandas. Mapocho lleva el circuito hasta la feria y el puente. Vicuña separa Norte y Sur. Alameda distribuye la espera entre tres andenes y suma un tercer punto de retiro. Puerto agrupa por muelle. Pudahuel usa tres pabellones, un pasillo central con flechas y un enlace A4 al fondo del galpón. Los basureros carecen de texto en las seis sedes.

| Dificultad Normal | Retiros | Envíos | De ellos, con embalaje | Clientes |
| --- | ---: | ---: | ---: | ---: |
| Cordillera | 69 | 35 | 17 | 104 |
| Mapocho | 141 | 62 | 38 | 203 |
| Vicuña | 192 | 75 | 47 | 267 |
| Alameda | 227 | 95 | 63 | 322 |
| Puerto | 263 | 108 | 74 | 371 |
| Pudahuel | 304 | 124 | 85 | 428 |
| Campaña | 1.196 | 499 | 324 | 1.695 |

## De las siete de la mañana al cierre

1. Ficha en Personal y recibe el camión. Retira la orden en D1, descarga, ubica las cajas en Llegadas y revisa la tablilla. Concilia los códigos, pesos y ubicaciones en el PC. Usa el contador y la acción para ir a las pendientes en listas largas.
2. Si aparece un rótulo dudoso, marca **Revisar** en la tablilla, deja la caja en Llegadas y examina el sello del bulto con E. Compara la orden y el sello en D1, elige el código correcto e imprime. Vuelve al mismo bulto y pega el rótulo antes de presentar el inventario.
3. Gira el cartel hacia **Abierto**. Ahí empieza el reloj de atención. Llama al siguiente turno compatible en el mesón. Para un retiro, coteja el folio y entrega la caja correspondiente. Para un envío, embala cuando corresponda, pesa, genera la guía, entrega el recibo y despacha por A y luego B.
4. Si la referencia descriptiva de la guía difiere del comprobante, elige **Corregir referencia** antes de imprimir. Si ya se cargó, entra a D1 y pulsa **Rectificar** antes de liberar al camión. Una referencia pendiente genera una reseña identificable en el celular y la boleta. Contesta en la preparación siguiente o en el resumen semanal si ocurrió el séptimo día.
5. Termina la atención, cierra el local, despacha al camión y completa las tareas de salida. Firma en Personal. En Dúo firman las dos personas. Revisa la boleta y acuerda la mejora o el ahorro de PA. **Reintentar este día** repite el mismo lote y los mismos casos. Mejorar una medalla conserva el premio ya cobrado.
6. Cada sucursal se aprueba después de siete días. El último turno de Pudahuel termina tras la firma en Personal. En Dúo deben firmar ambos operadores. La partida queda guardada antes de la despedida.

## Mañana, aunque llueva

El epílogo dura 2 minutos y 16 segundos. Verónica y el Operador 01 aparecen con los retratos del juego y diálogos escritos. Una pieza original de cuerdas y piano retoma el tema de *Sol de cordillera*. El marco y la fachada se dibujan en el escenario de Cordillera con la cámara del juego. Los créditos son provisionales y se editan en `QX.creditos17` dentro de `dist/js/final17.js`.

Pulsa Espacio para pausar o reanudar, las flechas izquierda y derecha para avanzar o retroceder cinco segundos y M para cambiar el sonido. En pantalla táctil, toca para ver los controles. Si el navegador bloquea el audio automático, pulsa **Activar sonido**. La opción de movimiento reducido del sistema acorta los desplazamientos de cámara.

Al terminar, puedes repetir el final, ir al menú o ver el balance de los 42 días. El balance también ofrece la repetición. La página de prueba independiente termina en un selector de escenas.

## Jugar en red

El ZIP incluye el servidor Node y `render.yaml` para un solo servicio web. El HTML autónomo permite Dúo por turnos en el mismo equipo. La red necesita abrir la dirección del servidor.

### Jugar en pareja

1. En el equipo anfitrión usa Node.js 20 o posterior. En Windows puedes abrir **Iniciar_cooperativo.cmd**. En macOS, Linux o Windows también puedes abrir una terminal en la carpeta de este archivo y ejecutar el comando siguiente. Las dependencias del juego ya están incluidas.

   ```sh
   node servidor.cjs
   ```

2. Deja abierta esa terminal. En ambos equipos abre la misma URL que aparece junto a **Red local**. Si los dos navegadores están en el mismo computador, usa [localhost](http://localhost:8080/). La dirección localhost solo lleva al propio equipo.
3. Para la campaña elige **Dúo → Crear sala**. Para la práctica elige **Tutorial → 2 jugadores → Crear sala de tutorial**. Comparte el código de seis caracteres de la pantalla de puestos. La segunda persona abre la misma modalidad, escribe el código y pulsa **Unirme**. También pueden usar el enlace de invitación. Usa otra ventana independiente o un perfil diferente en vez de duplicar una pestaña con su tarjeta.
4. Elijan puestos distintos. Cada uno apunta al lector de **Personal**, pulsa E para fichar y vuelve a pulsar E para confirmar. Pueden leer la introducción por separado. Con las dos tarjetas listas llega el camión. El permiso empieza cuando abren con el cartel.
5. Pueden coordinarse por voz con Discord. El juego no transmite el micrófono. Al terminar, detén el servidor con Ctrl+C.

Si el puerto está ocupado, usa `node servidor.cjs --port 8090`. Si juegas por red local, usa una red de confianza. Para escuchar solo en el equipo anfitrión usa `node servidor.cjs --host 127.0.0.1`. Para jugar por Internet usa el servicio web descrito más abajo. Mantén privada la carpeta de partidas.

### Controles

| Acción | Computador | Pantalla táctil |
| --- | --- | --- |
| Caminar y correr | WASD y Mayús | Joystick izquierdo, al borde para correr |
| Mirar | Clic y ratón, arrastre o flechas | Desliza sobre la escena |
| Fichar, operar, tomar o soltar | Apunta al objeto y pulsa E | Botón E o acción contextual |
| Examinar un producto | I, flechas o arrastre y rueda. R alterna el envase y el contenido. F prueba juguetes | Toca la ficha, arrastra y usa los botones del visor |
| Bolsillo de juguetes | Q abre la rueda. Centro o 0 para guardar | Toca Bolsillo y luego un sector |
| Completar texto y avanzar | E o clic por separado | Toca la frase o el botón |
| Cambiar puesto en Dúo por turnos | Tab con el panel cerrado | Cambiar puesto |
| Abrir la tablilla de Atención | T, después de recibir la orden | Icono de tablilla |
| Ver el celular | R fuera del visor de objetos | Toca la calificación con la estrella |
| Música | M para pausar o reanudar, Mayús + M para cambiar de pista | Ayuda y controles de audio |
| Consultar ayudas | H muestra u oculta la flecha y los consejos de práctica. Esc, con el puntero libre, abre la bitácora | Ayuda o el retrato de Vero |
| Salir de un panel | Esc | Cerrar o Levantarse |
| Banco y diagnóstico | F2 solo en Banco libre. F3 muestra las mediciones de escena | Banco de pruebas en modo libre |

Dentro de un PC, Tab navega por los controles. Para soltar el ratón puedes usar Esc. Los avisos críticos siguen visibles aunque ocultes las ayudas. Ningún panel congela la jornada.

## Continuidad y traslado

- Se guarda la campaña individual en `qx17:individual`, con una copia de cierre en `qx17:cierre`. El juego puede recuperar el turno individual de la v16 en el mismo navegador, perfil y dirección. La primera escritura de la nueva versión deja intacto el guardado anterior. Si aprobaste Vicuña en la v16, continúa desde su balance, elige una mejora o guarda los PA para llegar al primer día de Alameda.
- Los navegadores pueden separar el almacenamiento de archivos locales con nombres o rutas distintas. Conserva tu archivo y tu progreso anteriores. Un cambio de dominio o de computador también separa las partidas.
- La migración puede recuperar el turno anterior de `qx9:individual` si sigue disponible en la pestaña. Conserva una copia en `qx16:original`. Si solo queda el historial local válido de la edición anterior, permite recuperar el avance a partir de sus cierres individuales. Las prácticas quedan fuera. Con cero a seis cierres se sigue en el día siguiente de Cordillera. Con siete o más se conserva el historial y se entra a Mapocho 1/7. El turno antiguo en curso mantiene su plan hasta cerrarse.
- El Banco libre, el tutorial y los intentos de mejorar medalla se aíslan del guardado ordinario. Dúo por turnos usa la sesión de esa pestaña. En red la sala resuelve los movimientos, el reloj, las órdenes, los votos y las firmas. Para reconectar conserva el código, la pestaña y su tarjeta. El reloj de atención puede seguir corriendo durante una desconexión.
- El servidor escribe sus salas en `partidas/` o en la carpeta de `QX_DATA`. Mantenla privada y fuera del repositorio. Una instancia con disco efímero puede perder sus salas al reiniciarse, suspenderse o desplegar una actualización. Si necesitas conservarlas, monta un volumen persistente y apunta `QX_DATA` a él.

## Fuentes y comprobación

El catálogo `dist/js/sedes16.js` define los edificios y los 42 planes. `barrio16.js` construye los módulos y compone los letreros. `semana16.js` prepara los turnos y artículos. `jornada.js` valida las acciones. `ruta16.js` dibuja la campaña y `conexion.js` gestiona la continuidad y el traslado. El servidor usa los mismos datos mediante `tools/sedes.cjs` y `tools/autoridad.cjs`. Las referencias y licencias están en `ORIGEN.md`.

Usa Node.js 22.13 o posterior con SQLite para la prueba del Worker. Python 3 genera los dos HTML y el paquete. Comprueba las sumas de los archivos antes de modificarlos.

```sh
sha256sum -c SHA256.txt
npm ci --omit=dev --no-audit --no-fund
npm test
npm run test:online
npm run test:17
npm run portable
python3 tools/portable.py ../Q-Express_17_Final.html --final
python3 tools/empaquetar.py ../Q-Express_17_GitHub_Render.zip
```

El informe `pruebas/resultados17.json` recoge el recorrido automático de un jugador a velocidad normal y los relevos por separado. Los tiempos son del simulador y suponen tiempos fijos para leer y actuar. Para obtener partidas de prueba y mediciones, ejecuta `QX_EVIDENCIA=../evidencia npm run test:17`. Los ensayos HTTP verifican las firmas, compras, traslados y reconexión con dos clientes. Las pruebas no estiman la dificultad subjetiva de una partida humana.

Los seis atlas de iluminación ya se incluyen. Si cambias la geometría estática, regenera el atlas correspondiente con Pillow, Node y g++ con OpenMP. La música se puede reconstruir con `python3 tools/invierno.py`, NumPy, SciPy, FFmpeg y Node.

```sh
QX_MAPA= sh tools/bake.sh 32 16
QX_MAPA=1 sh tools/bake.sh 29 16
QX_MAPA=2 sh tools/bake.sh 26 16
QX_MAPA=3 sh tools/bake.sh 27 16
QX_MAPA=4 sh tools/bake.sh 26 16
QX_MAPA=5 sh tools/bake.sh 24 16
npm run portable
```

El archivo `render.yaml` configura un único servicio de Node. El arranque es `npm start` y la ruta de comprobación es `/servicio.json`. El despliegue automático del archivo de configuración está desactivado.
