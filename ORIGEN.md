# Tecnología y materiales de Q-express

El código de [Q-bits](https://github.com/dbastias37/Q-bits) se consultó en modo de lectura. El mapa y su publicación tienen un origen independiente. No se incorporaron partidas, campaña, cartas de inventario, editores, piezas ni menús del juego original.

## Código de referencia

Los identificadores de la tabla corresponden al contenido de cada archivo de origen en Git. Los cuatro archivos que se conservaron íntegros se cotejaron byte por byte.

| Archivo de origen | Identificador de contenido | Uso en esta versión |
| --- | --- | --- |
| graphics.js | 7dfecfc67b4688399433930dff1c2407b2a231e1 | Íntegro. Inicialización WebGL 2/1 y enlaces de geometría. |
| culling.js | 980f91d2397552c8405aab2e56d9180d748ad7b6 | Íntegro. Descarte por volumen de visión. |
| frame-clock.js | 88a72e7e484ef719db94bb5b5418417d168a8732 | Íntegro. Frecuencia de simulación y límite de dibujo. |
| cannon.min.js | 79fc01c79315f4254ac3650d088b9901da14c947 | Íntegro. Cannon.js 0.6.2 distribuido por Q-bits. |
| physics/physics-manager.js | b32a692e9e5f4656d1b79ab66e467d9074d40624 | Extracción del registro del mundo y de las mediciones de Cannon. |
| game.js | a6c5476dbf0bd9b3fc9577b2ba63ec5e739452d4 | Adaptación de movePlayer, resolvePlayerWalk, cameraBasis, proyección, control del ratón y balanceo por distancia. |

En la edición 05, Cannon registra 137 obstáculos estáticos y 8 hojas cinemáticas. Se usa SAP para identificar obstáculos cercanos. El controlador resuelve los contactos de la cápsula en coordenadas locales, separa los ejes y acota el desplazamiento libre por búsqueda binaria. El jugador no recibe impulsos ni empujes de las hojas. El soporte de la escalera es una pendiente continua. El modelo visual conserva los peldaños.

El escenario, los shaders de materiales, la iluminación precalculada, la agrupación espacial de la geometría, la cámara adaptada, la interacción con puertas y el modo de compatibilidad por CPU se desarrollaron para esta sucursal. Desde la edición 05, se puede cruzar la calle, caminar por la vereda de enfrente y entrar en OCHO. El carril de carga conserva su límite.

## Avisos de terceros

El aviso de copyright de 2015 de los autores de cannon.js y el texto íntegro de su licencia MIT se mantienen en el encabezado de `dist/qbits/cannon.min.js` y en la edición autónoma.

La identidad Q-express, los originales vectoriales, el atlas y el generador de superficies proceden del kit 01 aportado para este proyecto. Los rótulos están trazados como curvas. No se descargan fuentes desde el juego. El cartón, el metal, la madera y el hormigón se crean una vez durante la carga. La versión web excluye las fotografías de referencia y los planos comentados.

## Banco de pruebas 02

La simulación de paquetes usa un segundo mundo de Cannon con paso fijo de 1/60 s, reposo automático, superficies de apoyo, masa por encomienda y rotación restringida. Se mantienen los módulos originales de Q-bits indicados arriba. Los equipos, las etiquetas dinámicas, la interfaz, los sonidos sintetizados y los registros son específicos de Q-express. Las imágenes de referencia de los monitores y tablillas se usaron como guía visual. La interfaz usa IBM Plex con licencia SIL Open Font License 1.1, incluida en `dist/font/OFL.txt`.

## Dos jornadas de Q-Express · Edición 04

Esta entrega parte de una copia del Banco 02 incluido en el kit 03. Los cinco archivos de `dist/qbits/` coinciden byte por byte con el banco recibido. Se conservaron sus avisos. En el mapa de misión se registraron 104 obstáculos estáticos, además de las hojas móviles y las zonas de paso restringidas. El portón y el camión se dibujan por separado. Se volvió a calcular la iluminación tras separar la geometría dinámica.

Los datos originales del kit se integraron en `dist/datos/`. Los campos añadidos a las reglas controlan la maniobra, las duraciones de los conductos, el papel y los números de turno. El retrato original de Verónica Soto se creó para esta demo en tres expresiones. El original está en `sources/vero.png` y la versión web en `dist/marca/vero.webp`. El uniforme y la credencial identifican a un personaje ficticio. Las señales se sintetizan con Web Audio.

La misión, el cliente de red, la autoridad de salas, la adaptación para Worker, el esquema SQL, las pruebas adicionales y los empaquetadores se entregan con sus fuentes. El repositorio y el sitio de Q-bits permanecen intactos.

## OCHO · Edición 05

El proyecto se basa en el archivo Q-Express_04.zip. Se incorporó el módulo `assets/js/battery-liquid.js` del repositorio Q-bits, consultado en la revisión `e007b541a026233fde7164781c5a055fb6c55707`. La integración usa la normal local de la superficie, la respuesta a aceleraciones y la estimación del nivel para una fracción de llenado. En las botellas se aplican los tonos rubí y esmeralda de Q-bits y una versión más blanca del diamante. El color visible se atenúa por la transparencia. La pulpa de aloe se modeló para esta tienda.

La fachada, las marcas de fantasía, las ilustraciones de etiqueta y la geometría de los nueve productos se realizaron para Q-Express a partir de las referencias visuales facilitadas. La vista de la tienda se renderizó con los modelos y materiales del juego.

## Juguetería · Edición 06

Esta edición amplía Q-Express_05.zip. La tienda, su logotipo, sus juguetes, los envases, la mano articulada, la rueda y los efectos se modelaron y programaron para la sucursal a partir de las referencias aportadas. Las texturas de los paquetes se dibujan al iniciar el juego. El vidrio, el gel, los plásticos y las espumas usan materiales del motor. El escenario cuenta con 151 obstáculos estáticos y se actualizó la iluminación del barrio.

El ensamblaje del juego conserva los módulos de Q-bits de la edición 05. Las vistas de la juguetería usan las mallas, los materiales y la iluminación de esta edición.

## Modos de juego · Edición 09

Esta edición conserva la locomoción y las animaciones de la edición 08. La composición del selector sigue el boceto aportado para Q-Express. La lámina de personajes de acabado 3D se generó para el menú del juego y se almacena en `dist/marca/equipo09.png`. El selector superpone los recursos originales `logo_inverso.svg` y `simbolo.svg`. Los personajes de las partidas se siguen dibujando con el motor 3D. La juguetería usa la nueva marca DOPAMINE MAXXING. Las referencias y los registros de versiones anteriores se conservan como material histórico.

## Operación y reputación · Edición 10

Las cuatro partituras, sus sintetizadores y los efectos se programaron para este juego en `dist/js/ambient10.js`. El audio se compone en el navegador. La pantalla de reseñas es una simulación local con personajes y textos ficticios. El esquema de calles es ilustrativo y no consulta mapas externos. La impresora y la hoja de registro usan controles del navegador y la lógica del juego. Los monitores, el teléfono y el selector conservan los recursos de marca de Q-Express.

## Una ronda de práctica · Edición 11

La ronda individual usa la sucursal, los personajes, la marca y los dos locales de la edición 10. La boleta de retiro se arma con los datos del turno. El juego dibuja el código de barras en SVG y valida la lectura en el motor de la jornada. Las dos muestras se eligen en los mismos estantes y con los mismos controles que las compras de la campaña.

El navegador recuerda el final de la práctica individual con la clave local `qx3:soloRound11`. La partida individual se guarda por separado en la sesión de la pestaña con la clave `qx9:individual`. Una repetición iniciada desde Tutorial conserva la campaña en curso. El progreso depende del navegador, del origen de la página y de que se permita el almacenamiento local.

## El último despacho · Edición 17

Alameda, Puerto y Pudahuel usan los generadores de geometría y la identidad gráfica de Q-Express. La película se dibuja en la sucursal Cordillera con los retratos existentes de Verónica y del Operador 01. El texto y la placa se componen en tiempo de ejecución.

*Mañana, aunque llueva* es una composición instrumental sintetizada para el cierre. El último movimiento recupera el tema de *Sol de cordillera* del repertorio del juego. La partitura y el sintetizador se encuentran en `tools/invierno.py`. El archivo `dist/audio/invierno.mp3` se incluye para reproducirlo sin dependencias externas.

## Para el que lee · Edición 18

La base de esta entrega es el paquete Q-Express 17, El último despacho. El catálogo y el local se integran en los mismos sistemas de compra, iluminación, física e inventario del proyecto.

Las ocho fotografías y capturas facilitadas para la librería sirvieron de referencia para la proporción, los acabados y la distribución de las publicaciones. Las historias y los personajes de los tres mangas son originales de esta edición. Las ilustraciones se crearon con generación de imágenes y se guardaron en tres láminas WebP. Se componen en el navegador con los datos de cada ejemplar, la identidad de la librería, sus lomos, contraportadas y códigos de barras ficticios.

- `dist/marca/manga18.webp` contiene las cubiertas y las dos primeras páginas de los tres mangas.
- `dist/marca/historias18.webp` contiene las páginas tercera a sexta de cada serie.
- `dist/marca/kiosco18.webp` contiene las portadas de los tres libros y las tres revistas.

Los textos, las pistas, las cuadrículas y las soluciones forman parte de los archivos del juego. El programa dibuja las letras y las marcas de cada jugador sobre la página. El sonido de pasar hojas y el de escribir se sintetizan durante el juego.

## Personajes, tablero y música · Edición 22

Los [modelos de clientes y personal](tools/npc22/README.md), sus gestos y los 200 objetos se generan a partir de las fuentes de `tools/npc22/`. El juego utiliza el catálogo y las figuras compilados en `dist/js/catalogo22.js` y `dist/js/figuras22.js`.

La nota manuscrita de la puerta del tablero se creó con la herramienta de generación de imágenes de ChatGPT. La versión optimizada se guarda en `dist/marca/nota-luz.webp`. El motor 3D dibuja la caja, los ocho fusibles, la mano, la palanca y los indicadores. Para que la etiqueta coincida con el cálculo del circuito, `dist/js/tablero.js` toma los colores y símbolos de `dist/js/energia.js`.

Las diez composiciones nuevas se suman a las cuatro originales de `dist/js/ambient10.js`. Las seis primeras pistas tienen grabaciones OGG Vorbis exportadas desde FL Studio y entregadas para Q-Express. El navegador interpreta las otras ocho partituras y las de respaldo de las seis primeras con Web Audio. El epílogo conserva su propia grabación, `dist/audio/invierno.mp3`.

## Portada de Cordillera y menú de bandas

Las cinco imágenes transparentes de Estudio, de `dist/marca/estudio-0.webp` a `dist/marca/estudio-4.webp`, son renders en Blender de los operarios de Q-Express. Se conservan las mallas y las poses articuladas del juego. La tipografía de las bandas se distribuye en `dist/font/bandas.woff` con la licencia de Barlow Condensed incluida en la carpeta de fuentes. La sucursal se dibuja con el motor de juego y los recorridos de `dist/js/vitrina15.js`. El menú comparte el lienzo de la partida.
