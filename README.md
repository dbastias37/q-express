# Q-Express

*Tu pedido en las mejores manos.*

**Q-Express** es un simulador cooperativo en primera persona para navegador. En solitario o en pareja, te haces cargo de una sucursal de encomiendas en Chile, desde que llega el primer camión hasta que marcas la salida.

![Fachada de la sucursal Cordillera antes de abrir al público](dist/marca/manual/fachada.webp)

> «¡Hola! Soy la Vero. Ayer una señora vino a buscar su caja. Según el sistema, ya se la habíamos entregado.
>
> Hasta teníamos su firma. Le hicimos firmar el reclamo de que nunca la recibió.»
>
> — Verónica Soto, Coordinación de Operaciones

La caja estaba en la repisa de al lado. Así empieza tu primer turno en **Cordillera**. Te esperan dos pisos por recorrer, una fila de vecinos y una reputación que recuperar. Las últimas ocho reseñas definen la nota que ves en el celular. La meta es cerrar con cinco estrellas.

[Cómo jugar](#cómo-jugar) · [Modos de juego](#modos-de-juego) · [Dúo](#trabajar-en-dúo) · [Desarrollo](#cómo-está-hecho) · [Ejecutar en tu equipo](#ejecutar-en-tu-equipo)

## De Q-bits a Q-Express

[Q-bits](https://github.com/dbastias37/Q-bits) es un juego de puzles y construcción en primera persona. En sus salas aprendes a mover y combinar pequeños cubos para activar circuitos y abrir caminos. En el laboratorio puedes construir mecanismos con cintas, sensores y brazos robóticos para que los materiales lleguen a destino.

Con Q-Express llevamos esa idea a una situación cotidiana. **¿Cómo se organizan dos personas para sacar adelante un día de trabajo en un centro de distribución?** Aquí puedes seguir el recorrido de una caja desde el camión hasta las manos de quien lleva toda la mañana esperándola.

Empezamos por construir una sucursal que se pudiera recorrer a escala humana. Antes de atender al primer cliente, queríamos poder caminar desde la vereda hasta el fondo de la bodega, subir la escalera y ver dónde se estacionaba el camión. Aprovechamos el motor gráfico y la física de Q-bits para construir un juego independiente, con su propio barrio, sus personajes y su campaña.

Queríamos que la necesidad de hablar con tu compañero surgiera del trabajo mismo. Si mandas cajas desde el segundo piso y nadie las retira en el primero, los canales se llenan y la descarga se detiene. A veces lo más útil que puedes decir en toda la jornada es «te dejé libre el A2».

## Cómo jugar

En el menú **Tutorial**, Vero te acompaña en una ronda sin reloj. Puedes hacerla en solitario o en dúo. Para empezar la campaña individual, elige **1 jugador → Campaña → Cordillera**, escribe el nombre de tu credencial y personaliza el rostro, el pelo, los accesorios y el uniforme.

### Antes de abrir

Marca la entrada en el lector de huella de **Personal**. A las siete llega el camión. En **Documentos · D1** recoges una tablilla con la guía de despacho. Cada fila indica el código, el peso y el canal por el que llega una caja.

Los canales **B** conectan el camión con Despacho, en el segundo piso. Los **A** comunican los dos pisos. Si bajas una caja por A2, la recoges en A2 y la guardas en una repisa de **Llegadas**. Una cámara en la escalera impide que pases con cajas.

Si una etiqueta parece equivocada, compara el sello de origen con la orden antes de imprimir un reemplazo. Devuelve la lista al chofer, registra en la planilla del computador dónde recibiste cada caja y comprueba que el inventario esté conciliado. Al girar el cartel a **Abierto** empieza a correr el reloj de atención.

| Del camión a la bodega | De la bodega al mesón |
| --- | --- |
| ![Camión de Q-Express en el andén de carga](dist/marca/manual/camion.webp) | ![Cajas identificadas en las repisas de Llegadas](dist/marca/manual/llegadas.webp) |

### Al otro lado del mesón

En el computador de la ventanilla, abre **Atención y guías** para llamar al siguiente turno. Para un **retiro**, lee la boleta y busca el código completo. El segundo día llegan dos Soto seguidos. Una persona viene por las camisetas del curso y la otra por los diplomas. Si te guías solo por el apellido, uno de los dos se va a llevar una sorpresa.

![Un cliente entrega su encomienda en la ventanilla de Envíos](dist/marca/manual/cliente.webp)

En un **envío**, el cliente puede traer una caja cerrada o pedirte que embales sus cosas. Arma el cartón, acomoda los objetos, rellena con plumavit y sella con cinta. Cuando la balanza marque un peso estable, revisa el destino y la referencia en el computador, imprime la etiqueta, pégala y entrega el recibo.

El cliente ya puede irse. **La caja todavía tiene que viajar.** Puedes dejarla en **Salidas** o subirla por un canal A. Arriba eliges la ruta que indica la etiqueta. B1 va a Valparaíso, B2 a Santiago y B3 a Concepción. Si abres las puertas del camión en el patio lateral, también puedes entrar, apilar la carga y ordenarla según la ruta de reparto.

### Cuando se complica el turno

Puede que se corte la luz justo cuando vas a imprimir una etiqueta. El tiempo de espera de los clientes sigue aumentando mientras buscas los tableros de Bodega y Despacho. Tienes **2 minutos y 45 segundos** para recuperar la corriente.

Cada circuito parte de 10. Elige dos o tres fusibles y mira cómo cambia el resultado antes de instalarlos. En Cordillera basta con sumar y restar. Más adelante entra en juego la multiplicación. En pantalla dividida o en línea, coordínense para bajar las dos palancas con un máximo de segundo y medio de diferencia. En solitario, la primera queda activada mientras vas al otro piso. Si se acaba el tiempo, puedes volver al punto de control del apagón.

### Al cerrar

Cuando salga el último cliente, gira el cartel, revisa los envíos pendientes y libera el camión en D1. Al marcar la salida recibes el balance de la jornada. La rapidez influye en tu medalla y los clientes dejan reseñas. Cada retiro entregado y cada envío cargado suman 20 puntos de **prestigio** para la sucursal. Los errores de registro y las cajas estropeadas pueden descontarte puntos.

El prestigio se invierte en la **Intranet**. Puedes pedir una balanza adicional, un locker para provisiones o el robot **Q-01**, que lleva las cajas desde los canales hasta las repisas. La mejora llega en el camión del día siguiente. Hay que recibirla, bajarla a la bodega e instalarla.

## Modos de juego

**Campaña.** Son 42 jornadas repartidas en seis sucursales. Pasas siete días en cada edificio, tiempo suficiente para aprender sus atajos mientras cambian los clientes, las cargas y los imprevistos. La dificultad regula la paciencia de la fila y el tiempo de atención. En solitario también puedes jugar con el reloj a media velocidad. A lo largo de la ruta vuelves a encontrarte con vecinos que te cuentan qué envían y para quién. En el último turno, una conversación con Vero pone el foco en la vida del operador fuera del trabajo.

| Sucursal | Qué cambia en tu recorrido |
| --- | --- |
| Cordillera | Aprendes a coordinar las ventanillas, la escalera y las repisas. |
| Mapocho | La bodega se alarga y puedes atender retiros en ambos extremos del mesón. |
| Vicuña | Los sectores Norte y Sur se conectan con Despacho por un cuarto canal A. |
| Alameda | Tres andenes y una ventanilla adicional de retiros reparten la atención. |
| Puerto | La carga se organiza por muelles y conviene adelantar los despachos. |
| Pudahuel | Tres pabellones y nueve repisas de Llegadas separan el mesón del último lote. |

**Frenesí.** Tienes dos minutos para comprar provisiones. Al abrir, la sala está llena y quedan tres minutos en el reloj. Ganas 45 segundos al entregar una caja de retiro o el recibo de un envío. El camión vuelve cuatro minutos después de partir. La partida termina si se acaba el tiempo o se rompe la vitrina. Los récords individuales y en dúo se guardan por separado y la campaña queda intacta.

**Banco libre.** Visita cualquier sucursal sin clientes ni reloj, prueba una jornada concreta o practica la carga en el patio lateral y la recuperación de la luz. Puedes experimentar sin alterar tu partida.

## Trabajar en dúo

Ambos pueden atender, embalar, usar los computadores y despachar. Comparten el prestigio y se reparten el sueldo y los bonos en partes iguales. El trabajo queda asociado al pedido. Si tú confirmas el peso y el destino, tu compañero puede imprimir la etiqueta y pegarla. También pueden pasarse la tablilla con todas sus marcas, señalar una repisa o saludarse desde el otro lado del mesón.

- **Pantalla dividida.** Jueguen al mismo tiempo en un equipo. Cada persona tiene su cámara y su escritorio. Pueden compartir el teclado, usar un mando para el segundo jugador o controlar cada mitad de una pantalla táctil.
- **En línea.** Dos personas por sala, con varias salas simultáneas. Compartan el enlace de invitación o el código de seis caracteres. La jornada sigue corriendo al abrir el menú de pausa. Para reiniciarla, ambos deben estar de acuerdo.
- **Por turnos.** Con los paneles cerrados, pulsa `Tab` para cambiar de operador. Cada uno conserva su posición y lo que lleva en las manos.

Para entregar una caja de cerca, basta con que tu compañero te apunte y pulse `E` con las manos libres. A distancia puedes mantener `E` y soltar para lanzarla. Quien recibe debe mirar la caja y pulsar `E` justo antes de que llegue. El peso limita el alcance, la fuerza consume energía y el estrés reduce el margen para atraparla. Una caja frágil aguanta apenas dos golpes. Si el cartón queda muy dañado, puedes reforzarlo una vez con cinta en el mesón de Envíos.

## El barrio también forma parte del turno

![Los tres locales de la vereda de enfrente en Cordillera](dist/marca/manual/calle.webp)

El sueldo y los bonos se pagan en pesos chilenos. En **OCHO** puedes comprar algo para comer o beber. En **Dopamine Maxxing** hay juguetes que puedes manipular para aliviar el estrés. En **Para el que lee**, Lía vende libros, mangas y revistas con crucigramas y sopas de letras que se resuelven sobre la página.

Puedes llevar una compra en cada mano y guardar provisiones para más tarde. Si llegas al final del turno con mucho estrés y poca energía, caminas más lento y hasta se te puede resbalar una caja.

> «Los dos pueden atender, embalar y despachar. Si se van los dos a comprar helado, por lo menos tráiganme uno.»
>
> — Vero

## Cómo está hecho

El juego corre en el navegador con **JavaScript, HTML y CSS**. El motor dibuja el mundo en **WebGL** y usa **Cannon.js** para la física y la detección de obstáculos. El menú comparte escenario con la partida. Mientras eliges cómo jugar, los clientes siguen entrando y saliendo de Cordillera.

### Construir una sucursal

La [planta](dist/js/planta.js) define las medidas en metros. El [catálogo de sucursales](dist/js/sedes16.js) establece la profundidad, los puestos, los canales y la distribución de las repisas. El [generador del barrio](dist/js/barrio16.js) combina esos módulos y el [renderizador](dist/js/render.js) agrupa la geometría por zonas, descarta lo que queda fuera de cámara y aprovecha mapas de iluminación precalculados.

De Q-bits conservamos la inicialización gráfica, el control del tiempo y el cálculo de visibilidad. Adaptamos el [movimiento en primera persona](dist/js/movimiento.js) a los pasillos, las puertas y las escaleras. Hasta las botellas de OCHO tienen algo de aquel laboratorio. El [cálculo que mueve el líquido](dist/qbits/battery-liquid.js) dentro de ellas proviene de las baterías de Q-bits.

### Una caja, dos jugadores

Cada encomienda conserva su identidad a lo largo del turno. Cuando pasa de una repisa a la mano de un operador, cambia su ubicación y queda registro del traslado. Así se puede reconstruir dónde se recibió, comprobar quién la lleva y retomar un envío a medio embalar.

El [plan de la semana](dist/js/semana16.js) prepara clientes, artículos e incidencias. La [simulación de la jornada](dist/js/jornada.js) decide qué acciones son válidas. En una partida local esas reglas se ejecutan en el navegador. En línea, el [servidor de salas](servidor.cjs) usa las mismas reglas y [valida las acciones de ambos jugadores](tools/autoridad.cjs). Si dos personas intentan tomar la misma caja, solo una se la lleva.

### Personajes, imagen y sonido

A partir de [30 modelos base](tools/npc22/README.md) creamos 300 variantes de clientes. Hay 200 artículos y visitas especiales con encargos y diálogos propios. Los retratos del selector se renderizaron en Blender con las mismas mallas del juego. Cuando Vero habla, el motor anima su rostro y sus manos en tiempo real. Los diálogos están escritos en [español de Chile](dist/datos/dialogos_es_CL.json).

La [música de la sucursal](dist/js/ambient10.js) reúne seis temas exportados desde FL Studio en OGG Vorbis. Los efectos se sintetizan con Web Audio. En el epílogo, *Mañana, aunque llueva* retoma la melodía de *Sol de cordillera*.

[ORIGEN.md](ORIGEN.md) detalla el código procedente de Q-bits, la creación de los recursos gráficos y sonoros y las licencias de terceros.

## Ejecutar en tu equipo

Necesitas **Node.js 20 o posterior**, npm y un navegador con WebGL. Los recursos del juego ya están incluidos en el repositorio. Si tienes Git instalado, abre una terminal y ejecuta estos comandos.

```sh
git clone https://github.com/dbastias37/q-express.git
cd q-express
npm ci
npm start
```

Abre [http://localhost:8080](http://localhost:8080/) y deja la terminal abierta mientras juegas. Si el puerto está ocupado, usa `npm start -- --port 8090` y abre la dirección que indique el servidor.

| Acción | Teclado y mouse |
| --- | --- |
| Caminar, mirar y correr | `WASD`, mouse y `Mayús` |
| Tomar, colocar, entregar o usar | `E` |
| Consultar la tablilla | `T` |
| Cambiar la compra de mano | `B` |
| Abrir la rueda de gestos | Clic central |
| Mostrar u ocultar ayudas | `H` |
| Abrir la pausa o salir de un panel | `F1` o `Esc` |

En **Ayuda** encontrarás el Manual del trabajador con fotografías y controles por jugador. En **Configuración** puedes reasignar teclas y botones, ajustar la sensibilidad, reducir el movimiento y regular el sonido. Desde **Pausa → Interfaz → Tamaño del HUD** puedes ampliar por separado los indicadores en pantalla.

### Jugar desde dos equipos

En la misma red, abre en ambos dispositivos la dirección que la terminal muestra junto a **Red local**. En **Dúo → Jugar online**, una persona elige **Crear sala** y la otra usa **Unirme**. Para jugar por internet, ambos necesitan acceso al mismo servidor. Consulta las guías de Windows para [quien aloja la partida](windows/HOST.txt) y [quien se conecta](windows/CLIENTE.txt).

La campaña individual se guarda en el navegador. Para continuarla, usa el mismo perfil y la misma dirección. El servidor guarda las salas y los récords de Frenesí en la carpeta privada `partidas/`. Puedes elegir otro directorio con `QX_DATA`.

### Jugar sin conexión y probar cambios

Con Python 3 instalado, `npm run portable` genera `Q-Express.html` con los recursos integrados. Ábrelo en el navegador para jugar en solitario o en dúo local. Las salas en línea requieren el servidor.

Para comprobar las reglas de juego, ejecuta `npm test`. También puedes probar por separado la campaña con `npm run test:campana`, los tableros con `npm run test:energia` y la conexión del anfitrión con `npm run test:host`. Consulta los demás comandos en [package.json](package.json).

![La sucursal Cordillera al finalizar el turno, con el letrero iluminado y el cartel de cerrado](dist/marca/manual/noche.webp)

*Historia y desarrollo · Equipo Q-Express*
