// La foto comparte modelo, rasgos y uniforme con el compañero que dibuja escena03.
(() => {
  'use strict';
  const lado = 192;
  const fotos = [];
  const visibles = new WeakMap();

  function generar(ctx, {base, variante=0, apariencia}, alto) {
    // El actor independiente no altera la pose ni las mallas de la partida.
    const npc22 = {
      base, variante, apariencia, oficio: 'operador', x: 0, y: 0, z: -1, r: Math.PI + .27,
      time: .64, cycle: 0, walk: 0, sit: 0, manos: {}, pitch: 0, mood: [.74, 0, 0]
    };
    const escena = {actores: [{key: 'colega', visible: true, npc22}]};
    // El encuadre sigue la estatura de cada modelo, desde la gorra hasta los hombros.
    const camara = [0, (apariencia ? 1.49 : 1.475) * alto, .65];
    const modelo = QX.figuras22.prepare(escena, camara, {intersectsSphere: () => true});
    const inicial = lado * (camara[2] - npc22.z) / (.666 * alto);
    let foco = inicial;
    // Una sola medición por foto. Dar espacio al moño o la visera dentro
    // del recorte circular sin alejar demasiado la cara por las coletas.
    if (apariencia) {
      for (const {v, count} of modelo.streams) {
        for (let j = 0; j < count * 14; j += 14) {
          const y = v[j+1] - camara[1];
          if (y <= 0) continue;
          const margen = .48 * lado * (camara[2] - v[j+2]);
          foco = Math.min(foco, margen / Math.hypot(v[j], y));
        }
      }
      foco = Math.max(.75 * inicial, foco);
    }
    const imagen = ctx.createImageData(lado, lado);
    QX.figuras22.raster(modelo, lado, lado, foco, camara, 1, 0, 1, 0,
      new Float32Array(lado * lado), imagen.data, 1.1, 1, 2, 3, {calls: 0, vertices: 0});
    return imagen;
  }

  QX.retratoHUD = (canvas, s) => {
    if (!canvas || !QX.figuras22) return;
    const i = s?.i ?? 0;
    const trabajador = s?.players?.[i]?.trabajador22;
    const perfil = QX.catalogo22?.bases[trabajador?.base];
    if (!perfil) {
      if (visibles.delete(canvas)) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    // Se conservan solo las fotos de los dos puestos, incluso si se alternan en una misma vista.
    const clave = JSON.stringify([trabajador.base, trabajador.variante, trabajador.apariencia]);
    if (visibles.get(canvas) === clave) return;
    if (canvas.width !== lado || canvas.height !== lado) canvas.width = canvas.height = lado;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (fotos[i]?.clave !== clave) {
      fotos[i] = {clave, imagen: generar(ctx, trabajador, perfil.alto)};
    }
    ctx.putImageData(fotos[i].imagen, 0, 0);
    visibles.set(canvas, clave);
  };
})();
