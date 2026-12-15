# Personajes y objetos de Q-Express

El navegador carga dos archivos generados que ya están versionados. El servidor y el Worker solo necesitan el catálogo de nombres y diálogos. Para recompilar desde esta carpeta se usa Node 20 o superior.

```sh
npm ci
npm run build
node prueba-gestos.mjs
cd ../..
node pruebas/catalogo22.cjs
node pruebas/figuras22.cjs
node pruebas/personal22.cjs
node pruebas/gestos.cjs
npm test
```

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
