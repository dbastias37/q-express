# Personajes y objetos de Q-Express

El navegador carga dos archivos generados que ya están versionados. El servidor y el Worker solo necesitan el catálogo de nombres y diálogos. Para recompilar desde esta carpeta se usa Node 20 o superior.

```sh
npm ci
npm run build
node prueba-gestos.mjs
node prueba-guantes.mjs
cd ../..
node pruebas/manos20.mjs
node pruebas/manos20-tablero.cjs
node pruebas/manos22.mjs
node pruebas/recibo20.cjs
node pruebas/recibo20-integracion.cjs
node pruebas/embalaje21.mjs
node pruebas/catalogo22.cjs
node pruebas/figuras22.cjs
node pruebas/materiales22.cjs
node pruebas/dopamine.cjs
node pruebas/personal22.cjs
node pruebas/gestos.cjs
npm test
```

## Clientes especiales

Los módulos de `especiales/` adaptan las dos tandas del estudio al esqueleto de cliente. Los atuendos están registrados en `trajes.js`. Las encomiendas de `objetos.js` se usan en la fila, en la mano del operador y dentro del embalaje. `visita.js` ajusta el volumen y sincroniza las presentaciones y notas con la llegada al mesón. Los pliegues de Daria y Morticia y las franjas de Beatrix necesitan la retícula completa de las extremidades en las tres distancias de dibujo.

`catalogo.js` reúne los diálogos. El compilador también obtiene las medidas con la geometría real. El plan de la jornada guarda solo los índices del encargo y la frase junto al identificador del cliente. El sorteo de `dist/js/clientes22.js` es independiente del resto de la simulación. Para comprobar los turnos, los encargos y el dibujo, ejecuta `npm run test:especiales` desde la raíz del proyecto.

## Qué se edita

- perfiles.js define las 30 bases, sus proporciones, sus colores y sus nombres de muestra. Cada base usa diez nombres de pila distintos para clientes y otros diez para personal. El par base y variante identifica a una persona independientemente del número de actor libre en la fila.
- cara.js y cabello.js controlan gestos, silueta y accesorios. persona.js, calzado.js, cortes.js, prendas.js y vestuario.js resuelven la locomoción, la ropa y la colocación de las manos.
- uniforme.js viste las 30 bases con 10 cortes de uniforme y define el delantal de Lía. gorra.js adapta la gorra a los peinados. guantes.js contiene las manos de primera persona y usa los anclajes del juego.
- gestos.js orienta las manos del operador en cada vista. persona.js mezcla las poses con la caminata y carga.js articula los guantes al señalar. Los clientes conservan su postura y sus dedos originales. El reloj y la disponibilidad de cada operador se definen en dist/js/gestos.js.
- objetos-a.js, objetos-b.js y objetos-c.js contienen 68, 66 y 66 modelos y sus parlamentos. Sus índices globales se conservan al reanudar partidas. articulos.js aplica una escala uniforme y fija el origen en la base.
- integracion.js convierte las mallas visibles en vértices e índices para el renderizador de la sucursal. Solo sustituye las partes visibles de los NPC y las copias con un identificador de artículo. El actor original conserva sombra, caja, ticket y la posición que calcula el juego.
- En dist/js/clientes22.js se asocian los nombres de la campaña y los artículos de cada visita. Los nombres de la galería son ejemplos. El juego baraja los nombres por partida y los distribuye entre las diez variantes. Al emitir el turno elige uno del grupo correspondiente y lo guarda en la orden. El mismo peinado puede aparecer con distintos nombres y las variantes de una base mantienen grupos separados durante las 42 jornadas. Los vecinos con historia conservan su nombre durante esa partida y los dos Soto conservan el apellido compartido. En los pedidos anteriores que no guardaban índices de artículo se mantiene la pieza original.
- En dist/js/meson14.js el identificador visual se guarda aparte de la clave que decide peso, animación de caída, tiempo y embalaje. El modelo del cartón se conserva.
- Al crear una partida se guarda trabajador22 en cada jugador. La apariencia y los nombres usan sorteos independientes de la misma semilla. El campo de nombre de Intranet conserva la preferencia escrita por el jugador. Los dos trabajadores de la portada tienen un sorteo visual independiente.

El compilador genera dist/js/catalogo22.js y dist/js/figuras22.js, con la licencia MIT de Three.js dentro del segundo archivo. El juego se ejecuta sin instalar paquetes adicionales.

## Ajuste del estudio 3D en Cordillera

La caminata usa el reloj de la partida y un multiplicador de zancada de ×1. El tiempo del visor, el encuadre y el artículo seleccionado quedan fuera del juego. El cambio de día a noche sigue la jornada.

- En `superficies.js`, el objeto `ajuste` contiene el relieve (135 %), el grano (151 %), el tamaño de la trama (84 %), el brillo (134 %) y las luces. Los desplazamientos de rugosidad siguen el orden de las catorce filas de `samples`. El shader limita la rugosidad al intervalo de 0,16 a 0,99, como en el estudio.
- `integracion.js` reutiliza los cuatro últimos componentes de cada vértice para las coordenadas de reposo y el material de las mallas móviles. Los mapas de luz de la sucursal mantienen sus coordenadas. El relieve usa derivadas en WebGL 2 y en WebGL 1 compatible. La ruta de software conserva la geometría con luz simplificada.
- `detalles.js` controla las costuras (90 %), la ropa (97 %) y el pelo (162 %). Cada actor conserva su estado de movimiento aunque comparta modelo. En `persona.js` se ajustan los gestos (173 %), el balanceo (13 %), la suavidad (130 %) y la respiración (122 %).
- `manosEstudio.js` calcula los agarres de los productos y comparte el molde con `guantes.js`. El guante de electricista de las lecturas y el tablero usa la misma palma, dedos y manga del operador. El pulgar se ajusta al grosor de la portada y la pinza se abre al soltar el fusible. La mano sigue el centro de la palanca en su giro. Las pruebas de guantes comprueban el contacto de las yemas y la continuidad de la malla. La presión del gel, el impulso y las teclas responden a los valores reales de cada juguete.
- `molde20.js` genera la malla continua de las manos de trabajo. `poses20.js` define los apoyos relativos a cada objeto. Para transportar la caja, el guante izquierdo refleja el derecho. Al embalar, se ven los puños cortos y cada mano sigue el mango de la pala, el rodillo o la solapa que está doblando. La manga larga conserva las proporciones del uniforme. Los emotes mantienen sus propias manos en `carga.js` y `gestos.js`.
- `acabadoArticulos.js` aporta detalles de geometría a trece artículos del catálogo. Las 200 encomiendas pasan por el clasificador de materiales.
