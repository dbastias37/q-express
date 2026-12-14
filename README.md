# Q-Express · Sucursal Astra · Edición 12

*Tu pedido en las mejores manos*

[![Publicar Q-Express en Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/dbastias37/q-express)

La señora vino por su caja y terminó firmando un reclamo. El sistema lo contó como una entrega. Vero necesita tu ayuda para que la sucursal se gane las cinco estrellas. Pulsa **R** para consultar las reseñas en el celular.

## Cambios de la edición 12

- **Atención.** Al llamar, lee la historia del cliente en su boleta o solicitud. Para un envío, espera que llegue al mesón y pulsa **Recibir caja**. El nombre también figura en la reseña. Hay 19 historias de envíos y retiros.
- **Fácil.** La jornada tiene tres retiros y cuatro envíos. Los dos turnos nuevos llegan a los 130 y 198 segundos. Se mantienen los tiempos de paciencia y los cinco trámites de Normal y Difícil. Una partida anterior conserva la programación de su día en curso.
- **Control de peso.** Compara la declaración con la balanza 04. Si las cifras son iguales, pulsa **Coincide**. Si difieren, pulsa **Corregir**. La guía registra el peso real y la auditoría conserva la corrección. Un error se puede rectificar sin multa antes de imprimir. La práctica sigue sin esta decisión.
- **Escalera.** La cámara bloquea el paso con cajas en ambas direcciones. Envía las cajas por A o déjalas en el apoyo. La auditoría cuenta una sola vez cada caja bloqueada. La marcha es de 1,85 m/s y la carrera de 4,25 m/s antes de aplicar el peso, el cansancio y el estrés.
- **Cierre.** El exterior oscurece al final de la jornada. Revisa la auditoría, libera el camión en D1, cierra el local en Personal y firma. La boleta distingue entre envíos recibidos y cargados. Para el total se suman los retiros entregados y los envíos que llegaron al camión. Puedes revisar la última opinión, abrir las reseñas y elegir una mejora o guardar los puntos para el siguiente día.

## Empezar a jugar

Para probar el juego sin servidor, abre **Q-Express.html** en un navegador de escritorio. Pulsa **Enter** o toca la pantalla. Puedes omitir el mensaje de Vero con **Esc**. La pantalla de selección también se abre al agregar `?inicio=1` a la dirección.

| Selección | Qué haces |
| --- | --- |
| **1 jugador** | Elige la dificultad y la velocidad del reloj. En la primera partida haces una sola ronda guiada. Al firmar, el día 1 queda listo para que abras el local. Tu tarjeta sirve en ambos pisos. |
| **Dúo** | Dos personas se reparten Atención y Despacho. Pueden conectarse en dos equipos o jugar por turnos en el mismo. |
| **Tutorial → 1 jugador** | Puedes repetir la práctica con Vero. Si ya tienes una campaña guardada, al terminar vuelves al menú y conservas tu avance. |
| **Tutorial → 2 jugadores** | Practican con dos tarjetas, un relevo y dos firmas. La persona que crea la sala elige esta modalidad. |
| **Banco libre** | El acceso del pie del menú permite experimentar con cajas y equipos sin límite de tiempo. |

En el menú, utiliza las flechas y **Enter**, las teclas **1**, **2** y **3**, el ratón o la pantalla táctil. En vertical las columnas se apilan para conservar el tamaño de los personajes y los textos. El HTML autónomo permite jugar por turnos. La conexión simultánea requiere iniciar el servidor incluido.

## Publicar en Render

1. Abre [Deploy to Render](https://render.com/deploy?repo=https://github.com/dbastias37/q-express). Si Render no encuentra el repositorio, dale acceso a `dbastias37/q-express` desde la [aplicación de Render en GitHub](https://github.com/apps/render).
2. Selecciona la rama `main` y deja [render.yaml](render.yaml) en la raíz. También puedes llegar desde [Render → New → Blueprint](https://dashboard.render.com/).
3. Comprueba que el resumen proponga crear un solo **Web Service** llamado `q-express`, con Node y el plan **Free**. Pulsa **Deploy Blueprint** cuando quieras publicar.
4. Cuando veas **Live**, abre la URL del servicio y elige **Dúo → Crear sala**. En otro dispositivo, abre la misma URL, entra en **Dúo**, escribe el código de seis caracteres y pulsa **Unirme**. Elijan puestos distintos.

**Siguientes versiones.** El despliegue automático del código está desactivado. Para publicar una nueva versión del juego, abre el servicio en Render y usa **Manual Deploy → Deploy latest commit**. Los cambios en el propio `render.yaml` se gestionan por separado mediante la sincronización del Blueprint.

El servidor Node entrega el juego y coordina las dos tarjetas en la misma dirección. El paquete incluye los archivos necesarios de `dist/` y arranca sin compilar el juego. El modo individual también funciona. El HTML autónomo está incluido para jugar sin conexión.

| Configuración manual alternativa | Valor |
| --- | --- |
| Tipo de servicio | Web Service |
| Runtime | Node |
| Root Directory | Dejar vacío |
| Build Command | `npm ci --omit=dev --no-audit --no-fund` |
| Start Command | `npm start` |
| Health Check Path | `/servicio.json` |
| Plan elegido para la demo | Free |

El servidor escucha en `0.0.0.0` y toma `PORT` del entorno. Si abres la ruta `/servicio.json` de la aplicación, debe responder `{"salas":true}`. Mantén una sola instancia para que los dos jugadores compartan el estado de la sala.

**Duración de las salas.** La configuración gratuita usa archivos temporales. Render elimina los datos locales al suspender el servicio por inactividad, reiniciarlo o desplegar otra versión. Terminen la partida antes de publicar cambios. El código de sala permite retomar una sesión mientras siga existiendo y conserves la tarjeta en la pestaña original. Las claves de reingreso se guardan en `partidas/`, que queda excluida de Git y del ZIP.

[Blueprints de Render](https://render.com/docs/infrastructure-as-code) · [Límites del servicio gratuito](https://render.com/docs/free)

## Los personajes y la caminata

- El compañero usa el uniforme, las articulaciones y los gestos del tráiler. Al jugar en red, el juego calcula las posiciones intermedias entre los mensajes de la sala para mantener el ritmo de los pasos. La guía y los objetos acompañan la mano al girar.
- Cada cliente cruza la puerta de entrada, espera con su turno y se acerca cuando lo llamas. Si entregas R101 muy rápido, A024 termina de llegar a la ventanilla 01 antes de llevarse la caja. Los reclamos cambian la expresión y el gesto del personaje.
- Al correr, la cámara sigue la curva del cruce de calle del tráiler. El movimiento se adapta a los metros recorridos y se apaga al detenerte. Puedes desactivar el balanceo de la caminata con la preferencia de movimiento reducido del sistema.
- Para ver al primer cliente, abre la jornada Cordillera y mira hacia el hall a los 30 segundos del reloj de atención. En Dúo por turnos, **Tab** cambia de operario. En cooperativo, mira a tu compañero durante un traslado.

Para empezar sin servidor, abre **Q-Express.html**, pulsa **Enter** y elige **Tutorial → 1 jugador**. Para una partida en la misma red, consulta [Jugar en pareja](#jugar-en-pareja).

## Cómo conseguir cinco estrellas

A partir de Costa, la campaña termina cuando cierras el local y firmas con **5,0 ★** en el celular. Así siempre puedes jugar el segundo día, aunque en Fácil recibas ocho notas perfectas el primero. Se calcula el promedio de las últimas ocho opiniones. Cuando llega otra, la más antigua deja de contar. Empiezas con tres comentarios anteriores al primer turno. Puedes consultar hasta 64 reseñas recientes. La calificación se comparte entre ambos operarios y se conserva al pasar de día.

- Los clientes evalúan la espera al terminar su trámite. Una entrega en verde consigue 5 estrellas. Una espera naranjo obtiene 4, un reclamo 2 y un abandono 1.
- Dos personas pasan por la vereda durante el turno. Observan la fila, el estado de la ventana y las cajas en el piso. Sus reseñas también cuentan.
- Las medallas miden el rendimiento del día. Si terminas sin las cinco estrellas, puedes gastar o ahorrar tus puntos y seguir jugando. En la boleta de cierre, **Ver reseñas** abre el celular. **Volver a la boleta** regresa al resultado de la jornada.
- Si aún estás jugando después de Costa, a partir del tercer día se alternan jornadas de doble descarga y jornadas regulares. En doble descarga llegan dos cajas al principio y otra por B3 a los 95 segundos. Se abre un turno al mismo tiempo. Pasa la caja por A y entrégala con la boleta si ya llegó su dueño. Si aún no está, puedes guardarla en una repisa. Actualiza la lista en D1 y el inventario del PC. El registro anterior se conserva.

## Dificultad

Elige una dificultad antes de empezar una campaña o crear una sala. Quien se une recibe las mismas reglas. El nivel de las partidas guardadas se mantiene al continuar. Los tiempos se dan en segundos del reloj de la sucursal. En individual puedes hacer que corra a media velocidad. El dúo por turnos funciona a medio tiempo y las salas en red, a ritmo normal.

| Nivel | Aviso | Reclamo | Abandono | Permiso en dúo | Cierre límite | Golpes hasta romper el vidrio |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Fácil | 45 s | 75 s | 105 s | 135 s | 5 min 40 s | 6 |
| Normal | 30 s | 60 s | 80 s | 105 s | 5 min | 6 |
| Difícil | 22 s | 42 s | 60 s | 80 s | 4 min 45 s | 4 |

## PC, manos y sonido

En escritorio, al salir del PC, de una boleta o de un panel recuperas la vista en primera persona si el navegador permite capturar el puntero. En las ventanillas usa el PC para llamar personas, recibir cajas, revisar el peso y elegir el centro de destino. La vista previa muestra código de barras, peso y ciudad. La impresora se habilita cuando el peso está estable, el destino coincide y la bandeja está disponible. El PC de arriba tiene una planilla de registro. Solo la columna D permite elegir entradas válidas para cada fila. Puedes guardar el borrador antes de enviar. En pantallas angostas el programa se amplía para facilitar la lectura.

La mano derecha sujeta productos y las dos manos acompañan los paquetes. Los guantes tienen dedos redondeados sin placas. El motor recorta superficies superpuestas y limita las coordenadas de las texturas. A baja resolución algunas juntas del suelo pueden verse punteadas.

En la práctica Vero se comunica por escrito, con sonido de tecleo. En el turno real abre **Ayuda** cuando necesites consultar el próximo paso. En **Ayuda** puedes controlar el sonido general y la música por separado. Las cuatro piezas de sintetizador duran alrededor de diez minutos por ciclo. Se llaman *Sol de cordillera*, *Bruma del puerto*, *Reflejos en el vidrio* y *Luces de regreso*. La reproducción comienza al interactuar. En `Materiales.zip` encontrarás un extracto en `validacion/Muestra_musical_10.mp3`.

## Sueldo y mejoras

- **Prestigio.** El porcentaje mide qué tan rápido resolvieron los turnos. Alcancen al menos un 90 % en cada jornada para ganar oro en ambas. El reloj sigue corriendo mientras cruzan a las tiendas. Al cierre puedes consultar los comentarios y el balance.
- **Tu sueldo.** Recibes $4.500 al abrir cada jornada y $1.000 por trámite pagado. Todos los precios y saldos personales están en pesos chilenos. Las partidas antiguas se convierten una sola vez a $250 por crédito personal.
- **Puntos de aprobación (PA).** Cada trámite pagado aporta 20 PA al equipo. Al terminar Cordillera, elige entre iluminar las repisas, instalar la mesa o guardar los PA. En la sala cooperativa, los dos votos deben coincidir. Pueden comprar juguetes y comida con su sueldo sin gastar PA.
- **Personajes.** El compañero mueve caderas, rodillas, brazos y manos según la marcha y la carga. Los clientes entran, esperan, reclaman y salen por la otra puerta. Sus poleras, peinados y accesorios ayudan a reconocerlos.
- **Materiales del proyecto.** El archivo [Materiales.zip](Materiales.zip) incluye las fuentes de marca y de Vero, las herramientas de iluminación, las guías históricas, las capturas anteriores y el proyecto editable del tráiler. Para editar esos materiales, extrae su contenido junto a este README conservando las subcarpetas. Las instrucciones de montaje y música están en `trailer/README.md`. La película final en MP4 se distribuye aparte.

## Las tiendas al otro lado de la calle

Puedes comprar antes de abrir el turno. Sal por Personal, cruza el hall y abre la puerta de vidrio hacia el paso de cebra. Durante la jornada, los clientes siguen esperando mientras compras.

- **DOPAMINE MAXXING** queda a la izquierda de OCHO. Inspecciona un juguete con **I**, mira el contenido con **R** y pruébalo con **F**. **E** sirve para comprar, abrir y jugar. **Q** abre el bolsillo. El centro de la rueda deja la mano libre.
- **OCHO** queda frente al paso de cebra. Usa **I** para inspeccionar y **E** para comprar o consumir. Apunta a un mesón con **E** para dejar el producto o al basurero para desecharlo.

## Primera partida

El primer mensaje de Vero avanza solo. Con Enter o un toque completas la frase y con el siguiente pasas a la otra. Todos los párrafos reservan su espacio antes de aparecer. Durante la práctica las pistas turquesa muestran el próximo paso. Una sola flecha señala la estación o caja de destino. Si queda fuera del encuadre, la flecha se ubica en el borde y conserva la distancia real al objetivo. En **Ayuda** puedes activar **Texto instantáneo**. **H** alterna la flecha y, durante la práctica, los mensajes de Vero. Las alertas críticas se mantienen.

Al iniciar **1 jugador** por primera vez, elige dificultad y ritmo. La práctica se juega sin reloj y conserva los tiempos físicos de la balanza, la impresora y los conductos. El navegador recuerda que terminaste la ronda. Puedes volver a jugarla desde **Tutorial → 1 jugador**. Para continuar una campaña individual usa la misma pestaña. Volver al menú deja la campaña en pausa, incluso si repites la práctica. Al cerrar la pestaña puedes perder el turno guardado.

1. En Personal, apunta al reloj y pulsa **E** dos veces para fichar y confirmar. Sube al lector junto a la puerta de Despacho y valida tu tarjeta para abrir.
2. Baja a Documentos, en D1. Cuando suene la bocina, recibe la orden. Sube a B1, pide R101 y envíala por A1.
3. Baja a la ventanilla 01, llama a A024, lee la boleta y pulsa **Boleta leída**. Recoge R101 en A1 y entrégala en 01. Puedes dejarla en una repisa si necesitas esperar.
4. Cruza por el paso de cebra y entra en **las dos tiendas**, en cualquier orden. Apunta al estante y pulsa **E** para elegir **una comida o bebida en OCHO** y **un juguete en DOPAMINE MAXXING**. Ambas muestras son gratis durante esta práctica. Puedes comer, beber o relajarte con el juguete. Deja el envase en un mesón o tíralo al basurero. Guarda el juguete con **Q** y el centro de la rueda. Desechar una muestra no permite elegir otra. Si ya elegiste las dos antes del retiro, sigue con el inventario.
5. Marca **Conforme** en la tablilla con **T** y presenta la lista en D1. En el PC de Despacho revisa la fila **Directo** o registra la primera repisa utilizada y envía el inventario. Si hay diferencias, corrige la fila y reenvía.
6. Llama en 04 y recibe Q201. Pesa la caja, selecciona su destino en el PC, imprime la guía y pégala. Confirma en ventanilla, envíala por A y sube a cargarla por B.
7. Baja a D1 y libera el camión. Cuando salga, pulsa **E** en el interruptor sobre el reloj de Personal para cerrar el local. Pulsa **Firmar salida**. En individual basta tu firma.

La primera vez, al firmar pasas al **día 1** con el local cerrado, los $4.500 iniciales y el bolsillo vacío. Se conservan la dificultad y la velocidad elegidas en **1 jugador**. Ficha y valida la tarjeta de arriba cuando quieras abrir. Desde ese momento corre el reloj. Los productos de las tiendas vuelven a costar su precio normal.

En **Tutorial → 2 jugadores** cada persona sigue las indicaciones de su puesto. Antes del último paso, completen el relevo al pie de la escalera. Al terminar, ambos firman.

### Jugar en pareja

1. En el equipo anfitrión usa Node.js 20 o posterior. En Windows puedes abrir **Iniciar_cooperativo.cmd**. En macOS, Linux o Windows también puedes abrir una terminal en la carpeta de este archivo y ejecutar el comando siguiente. Las dependencias del juego ya están incluidas.

   ```sh
   node servidor.cjs
   ```

2. Deja abierta esa terminal. En ambos equipos abre la misma URL que aparece junto a **Red local**. Si los dos navegadores están en el mismo computador, usa [localhost](http://localhost:8080/). La dirección localhost solo lleva al propio equipo.
3. Para la campaña elige **Dúo → Crear sala**. Para la práctica elige **Tutorial → 2 jugadores → Crear sala de tutorial**. Comparte el código de seis caracteres de la pantalla de puestos. La segunda persona abre la misma modalidad, escribe el código y pulsa **Unirme**. También pueden usar el enlace de invitación. Usa otra ventana independiente o un perfil diferente en vez de duplicar una pestaña con su tarjeta.
4. Elijan puestos distintos. Cada uno apunta al lector de **Personal**, pulsa E para fichar y vuelve a pulsar E para confirmar. Pueden leer la introducción por separado. La jornada arranca al validar el primer permiso en el lector de arriba.
5. Pueden coordinarse por voz con Discord. El juego no transmite el micrófono. Al terminar, detén el servidor con Ctrl+C.

Si el puerto está ocupado, usa `node servidor.cjs --port 8090`. Si juegas por red local, usa una red de confianza. Para escuchar solo en el equipo anfitrión usa `node servidor.cjs --host 127.0.0.1`. Para jugar por Internet usa el servicio web descrito arriba. Mantén privada la carpeta de partidas.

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

## De la primera caja al cierre

**Dónde está cada cosa.** Las ventanillas van de 01 a 04. Entre 01 y 02 está Personal. La escalera queda frente a 03. Junto a 04 están la balanza y, hacia el porche, la ranura D1. Los estantes de Llegadas llevan la letra L y los de Salidas la S. Los conductos A unen ambos pisos. Las bocas B conectan Despacho con el camión.

1. **Abre la sucursal.** Después del fichaje, sube y valida la tarjeta de Despacho junto a la puerta superior. El camión entra en reversa. Cuando suene la bocina, Atención recibe la orden en D1.
2. **Descarga.** En Despacho, apunta a B1 y pulsa E. Espera a que llegue la caja, retírala y envíala por un A libre junto al ventanal. Haz lo mismo con B2 y B3. Los dos extremos quedan reservados hasta el fin del tránsito.
3. **Organiza las llegadas.** Atención retira cada caja por el mismo número A. Si la persona ya está esperando con su boleta, puedes llevarle la caja. Para almacenarla, usa una repisa L. Abre T, marca las filas, comunica la primera ubicación si juegas en Dúo y presenta la lista en D1. El PC de arriba registra las entregas sin repisa como **Directo**. Si cambia una caja de sitio, la auditoría conserva su primera ubicación.
4. **Retiros.** Llama en 01 y lee la boleta de cada cliente. A024 identifica a la persona y R101 identifica su caja. Confirma **Boleta leída**, comprueba el código y entrega la caja. Si cerraste la boleta, vuelve a la 01 para abrirla. Los demás retiros funcionan igual.
5. **Envíos.** Llama en 02, 03 o 04. Revisa la solicitud, recibe la caja y pésala en 04. Confirma o corrige el peso y selecciona el destino en el PC. Retira la guía de la impresora situada a su izquierda, pégala en la caja y vuelve a la ventanilla para confirmar **Recibir envío**. Guarda temporalmente en S o sube la caja por A. Despacho la carga en el canal B de la guía. Los 20 PA de la sucursal y el bono personal de $1.000 se acreditan cuando la caja llega al camión.
6. **Relevo solo en Dúo.** El permiso dura 135, 105 u 80 segundos según el nivel. Dejen cajas o guías en los apoyos junto a la escalera si necesitan las manos libres. Ambos confirman con E al pie de la escalera. Quien atendía sube y valida en el lector superior. Cambiar de cámara en Dúo por turnos mantiene cada trabajador en su lugar. Si se cae el sistema, completen el relevo y esperen el reinicio de 10 segundos. El reloj sigue corriendo.
7. **Cierre.** Tras el último ingreso, si el hall queda vacío a tiempo se detienen los permisos y el reloj de atención. Revisen los pendientes, completen envíos y retornos, corrijan la auditoría y envíen el inventario. Atención libera el camión en D1. Cuando salga, todos deben estar dentro y lejos de las puertas a la calle. Pulsa **E** sobre el interruptor situado arriba del reloj de Personal. Las puertas se bloquean y muestran CERRADO. Usa **Firmar salida** para cerrar la jornada. En Dúo se necesitan las dos firmas. Solo en el tutorial de dos jugadores se firma directamente.
8. **Costa.** Al ganar Cordillera se instalan números grandes. Elige entre luz de ubicación por 60 PA, mesa de dos espacios por 90 PA o guardar los puntos. El primer par de retiros de Costa llega con 15 segundos de diferencia. Las dos jornadas se pueden ganar sin gastar.

### Cómo cuidar el vidrio

En dificultad Normal, cada espera comienza al emitirse el turno. En verde se obtienen 100 puntos. A los 30 segundos, Despacho recibe el aviso naranjo y un pitido. En individual, recibes los avisos en los dos pisos. Todavía se consiguen 70 puntos. A los 60 segundos el reclamo se hace público y se puede rescatar por 40. A los 65 y 75 segundos hay golpes si la persona sigue esperando. Cada uno deja una grieta. Al cumplir 80 se va y deja un reclamo. Si era un retiro, devuelvan la misma caja con su pase por el B original. Si era un envío sin aceptar, el cliente se lleva la encomienda.

En Normal se pierde al sexto golpe o si queda público dentro al cumplirse cinco minutos. El último pedido tiene 70 segundos hasta ese límite. Tras perder, la única opción es volver al menú. El tiempo que tarda en abrirse el siguiente turno durante la preparación es libre.

## Continuidad y archivos

- Conserva la pestaña de la sala si se corta la red. El cliente reintenta la conexión. Al recargar, entra a la misma sala desde esa pestaña para recuperar la tarjeta. El reloj del servidor sigue avanzando. La pestaña conserva la tarjeta y el servidor genera una nueva sesión al reingresar. Si cierras la sesión de navegación y pierdes la tarjeta, el código por sí solo no permite apropiarte de ese trabajador.
- El servidor Node guarda el estado en `partidas/` por reemplazo atómico. Puedes elegir otra carpeta con `QX_DATA`. Estos datos contienen claves privadas de recuperación. El Worker usa una tabla SQL con control de versión. Las campañas individual y por turnos tienen guardados separados en la pestaña. Entra al mismo modo para continuar. El reloj de campaña sigue avanzando mientras estás fuera de la partida. El navegador puede limitarlo en modo privado o al abrir archivos locales.
- `dist/datos/jornadas.json` contiene sucursal, rutas, solicitudes, carga declarada y real, reglas, plazos y precios. `dist/datos/dialogos_es_CL.json` contiene las intervenciones, expresiones y derrotas. Tras cambiar datos regenera el HTML y el resumen público, y reinicia el servicio para probar con una sala nueva.
- `dist/js/jornada.js` contiene las reglas. `puestos.js`, `accion.js`, `escena03.js`, `guia.js`, `mision.js` y `conexion.js` integran la interacción, el mapa, el HUD y la sincronización. `tools/autoridad.cjs` es común a Node y al Worker. `sources/vero.png` contiene las tres expresiones. `ORIGEN.md` conserva los créditos y licencias.
- `BANCO_02.md` es la referencia histórica del prototipo. Los accesos de prueba actuales son `?banco&calle`, `?banco&porche`, `?banco&despacho` y `?banco&canales`. Para limitar el dibujo se puede usar `?fps=30` o `?fps=60`. La simulación siempre usa pasos de 1/60 de segundo. `?tactil` muestra los controles de pantalla.

## Pruebas y reconstrucción

Ejecuta desde la carpeta principal. Para la prueba adicional de SQLite usa Node 22.13 o posterior. Para generar los dos archivos de distribución usa Python 3.10 o posterior.

```sh
npm test
npm run test:online
python3 tools/portable.py Q-Express.html
python3 tools/empaquetar.py ../Q-Express_12_GitHub_Render.zip
```

La prueba `test:online` compila y ejecuta localmente el código del Worker con el adaptador de SQLite. Para construirlo aparte usa `node online/build.cjs ../qx-worker`. El punto de entrada es `server/index.js`. Solo la alternativa Worker necesita una base D1 enlazada como `DB` y la migración de `online/drizzle/`. Render y la red local usan el servidor Node.

Los resultados de la edición 11 se guardan en `validacion/Pruebas_11.txt` dentro de `Materiales.zip`, con los informes anteriores, las guías de las tiendas y los recursos de producción. El archivo `SHA256.txt` del ZIP cubre los demás archivos. La reconstrucción con los mismos archivos y la misma versión de Python y zlib conserva el orden, la fecha y los permisos del ZIP.
