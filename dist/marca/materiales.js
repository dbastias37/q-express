/* Q-express | Materiales de maqueta para WebGL, sin dependencias.
 *
 * Cargar con <script src="marca/materiales.js"></script>.
 * Durante la carga, llamar a QExpressMateriales.crear('madera') una sola vez.
 * Subir el canvas como albedo, usar REPEAT en S/T, generar mipmaps y compartir
 * la misma textura entre objetos. No generar ni subir texturas por fotograma.
 *
 * Un ciclo UV representa una baldosa cuadrada de estas dimensiones reales:
 *   kraft       0,60 × 0,60 m   Fibras finas del cartón, sin cinta ni etiquetas.
 *   metal       0,50 × 0,50 m   Pintura neutra. Teñir con un multiplicador RGB
 *                              en WebGL. El brillo lo aporta la iluminación.
 *   hormigon    2,40 × 2,40 m   Hormigón alisado con árido fino.
 *   madera      2,40 × 2,40 m   Roble claro. 12 hileras de tablas de 20 cm.
 *                              U va a lo largo de las tablas, V a lo ancho.
 *
 * Usar UV en metros divididos por el lado indicado. El muestreo de la señal
 * es periódico en ambos ejes, sin bordes pintados ni sombras horneadas.
 */
(function (global) {
  'use strict';

  const cache = new Map();
  const TAU = 2 * Math.PI;
  const suavizar = t => t * t * (3 - 2 * t);

  function aleatorio(x) {
    x = Math.imul(x ^ (x >>> 16), 0x7feb352d);
    x = Math.imul(x ^ (x >>> 15), 0x846ca68b);
    return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
  }

  // El último intervalo de la retícula interpola hacia la primera muestra.
  function ruido(nx, ny, semilla) {
    const valores = new Float32Array(nx * ny);
    for (let i = 0; i < valores.length; i++) {
      valores[i] = 2 * aleatorio(semilla + i) - 1;
    }
    return function (u, v) {
      const x = u * nx, y = v * ny;
      const i = Math.floor(x), j = Math.floor(y);
      const a = suavizar(x - i), b = suavizar(y - j);
      const k = (i + 1) % nx, l = ((j + 1) % ny) * nx, p = j * nx;
      const arriba = valores[p + i] * (1 - a) + valores[p + k] * a;
      const abajo = valores[l + i] * (1 - a) + valores[l + k] * a;
      return arriba * (1 - b) + abajo * b;
    };
  }

  // Bordes de juntas filtrados en función de la huella de un texel.
  function junta(t, ciclos, n) {
    const d = Math.min(t, 1 - t) / ciclos;
    const ancho = 0.0012;
    const peso = Math.min(1, 2 * ancho * n);
    return peso * (1 - suavizar(Math.min(1, d / (ancho + 0.5 / n))));
  }

  function superficie(nombre, n, semilla) {
    let capa = 0;
    function campo(x, y) {
      const clave = semilla ^ Math.imul(++capa, 0x9e3779b9);
      return ruido(Math.min(x, n / 2), Math.min(y, n / 2), clave);
    }

    const fino = campo(240, 240);
    if (nombre === 'metal') {
      const pintura = campo(48, 48);
      return {
        rgb: [237, 237, 237],
        luz: (u, v) => 1.6 * fino(u, v) + 0.9 * pintura(u, v)
      };
    }
    if (nombre === 'kraft') {
      const papel = campo(9, 9), fibra = campo(42, 192);
      return {
        rgb: [188, 146, 99],
        luz: (u, v) => 3.1 * papel(u, v) + 3.4 * fibra(u, v) + 3.3 * fino(u, v)
      };
    }
    if (nombre === 'hormigon') {
      const fondo = campo(4, 4), mezcla = campo(15, 15), poro = campo(70, 70);
      return {
        rgb: [181, 180, 175],
        luz: (u, v) => 5 * fondo(u, v) + 3.8 * mezcla(u, v)
          + 2.4 * poro(u, v) + 4 * fino(u, v)
      };
    }

    const fibra = campo(9, 200), curva = campo(5, 18);
    const amplitud = Math.min(1, n / 256);
    const vetas = Math.min(84, n / 4);
    // Dos tablas por hilera. El desfase varía y los extremos envuelven en U.
    const filas = Array.from({ length: 12 }, (_, i) => {
      const k = semilla ^ Math.imul(i + 1, 0x27d4eb2d);
      return {
        inicio: 0.5 * (i % 2) + 0.28 * aleatorio(k),
        tono: [14 * aleatorio(k + 1) - 7, 14 * aleatorio(k + 2) - 7]
      };
    });
    return {
      rgb: [213, 183, 145],
      luz(u, v) {
        const y = v * 12, fila = filas[Math.floor(y)];
        const x = u * 2 + fila.inicio;
        const tabla = Math.floor(x);
        const veta = Math.sin(TAU * (v * vetas + 0.42 * curva(u, v) + fila.inicio));
        const bordes = Math.max(junta(y % 1, 12, n), junta(x % 1, 2, n));
        return fila.tono[tabla % 2] + 2.6 * veta * amplitud
          + 4.4 * fibra(u, v) + 1.7 * fino(u, v) - 39 * bordes;
      }
    };
  }

  // crear(nombre, tamano?, semilla?) → el mismo HTMLCanvasElement por combinación.
  // Lado en píxeles, potencia de dos entre 64 y 512. Semilla entera sin signo.
  function crear(nombre, tamano, semilla = 37) {
    if (!['kraft', 'metal', 'hormigon', 'madera'].includes(nombre)) {
      throw new RangeError('Material de Q-express desconocido: ' + nombre);
    }
    const base = nombre === 'madera' ? 512 : 256;
    const lado = Number.isFinite(tamano) && tamano > 0 ? tamano : base;
    const n = 2 ** Math.max(6, Math.min(9, Math.round(Math.log2(lado))));
    const id = semilla >>> 0;
    const clave = nombre + '/' + n + '/' + id;
    if (cache.has(clave)) return cache.get(clave);

    const canvas = global.document.createElement('canvas');
    canvas.width = canvas.height = n;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('Q-express requiere Canvas 2D para crear los materiales.');
    const imagen = ctx.createImageData(n, n);
    const { rgb, luz } = superficie(nombre, n, id);
    const datos = imagen.data;
    let p = 0;
    for (let j = 0; j < n; j++) {
      const v = (j + 0.5) / n;
      for (let i = 0; i < n; i++) {
        const valor = luz((i + 0.5) / n, v);
        datos[p++] = rgb[0] + valor;
        datos[p++] = rgb[1] + valor;
        datos[p++] = rgb[2] + valor;
        datos[p++] = 255;
      }
    }
    ctx.putImageData(imagen, 0, 0);
    cache.set(clave, canvas);
    return canvas;
  }

  global.QExpressMateriales = Object.freeze({ crear });
})(window);
