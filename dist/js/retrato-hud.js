// La foto comparte modelo, rasgos y uniforme con el compañero que dibuja escena03.
(() => {
  'use strict';
  const lado = 192;
  const fotos = [];
  const visibles = new WeakMap();

  function generar(ctx, base, variante, alto) {
    // El actor independiente no altera la pose ni las mallas de la partida.
    const npc22 = {
      base, variante, oficio: 'operador', x: 0, y: 0, z: -1, r: Math.PI + .27,
      time: .64, cycle: 0, walk: 0, sit: 0, manos: {}, pitch: 0, mood: [.74, 0, 0]
    };
    const escena = {actores: [{key: 'colega', visible: true, npc22}]};
    // El encuadre sigue la estatura de cada modelo, desde la gorra hasta los hombros.
    const camara = [0, 1.475 * alto, .65];
    const modelo = QX.figuras22.prepare(escena, camara, {intersectsSphere: () => true});
    const foco = lado * (camara[2] - npc22.z) / (.666 * alto);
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
    const {base, variante = 0} = trabajador;
    const clave = base + '/' + variante;
    if (visibles.get(canvas) === clave) return;
    if (canvas.width !== lado || canvas.height !== lado) canvas.width = canvas.height = lado;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (fotos[i]?.clave !== clave) {
      fotos[i] = {clave, imagen: generar(ctx, base, variante, perfil.alto)};
    }
    ctx.putImageData(fotos[i].imagen, 0, 0);
    visibles.set(canvas, clave);
  };
})();
