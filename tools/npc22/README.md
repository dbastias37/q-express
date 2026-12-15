# Personajes y objetos de Q-Express

El navegador carga dos archivos generados que ya están versionados. El servidor y el Worker solo necesitan el catálogo de nombres y diálogos. Para recompilar desde esta carpeta se usa Node 20 o superior.

```sh
npm ci
npm run build
cd ../..
node pruebas/catalogo22.cjs
node pruebas/figuras22.cjs
npm test
```

## Qué se edita

- perfiles.js define las 30 bases, sus proporciones y sus colores. El par base y variante identifica a una persona independientemente del número de actor libre en la fila.
- cara.js y cabello.js controlan gestos, silueta y accesorios. persona.js, calzado.js, cortes.js, prendas.js y vestuario.js resuelven la locomoción, la ropa y la colocación de las manos.
- objetos-a.js, objetos-b.js y objetos-c.js contienen 68, 66 y 66 modelos y sus parlamentos. Sus índices globales se conservan al reanudar partidas. articulos.js aplica una escala uniforme y fija el origen en la base.
- integracion.js convierte las mallas visibles en vértices e índices para el renderizador de la sucursal. Solo sustituye las partes visibles de los NPC y las copias con un identificador de artículo. El actor original conserva sombra, caja, ticket y la posición que calcula el juego.
- En dist/js/clientes22.js se asocian los nombres de la campaña y los artículos de cada visita. Los nombres de la galería son ejemplos. El juego sortea el nombre de cada cliente al emitir su turno y lo guarda en la orden. Los vecinos con historia conservan su nombre durante esa partida y los dos Soto conservan el apellido compartido. En los pedidos anteriores que no guardaban índices de artículo se mantiene la pieza original.
- En dist/js/meson14.js el identificador visual se guarda aparte de la clave que decide peso, animación de caída, tiempo y embalaje. El modelo del cartón y los guantes siguen siendo los del juego.

El compilador genera dist/js/catalogo22.js y dist/js/figuras22.js, con la licencia MIT de Three.js dentro del segundo archivo. El juego se ejecuta sin instalar paquetes adicionales.
