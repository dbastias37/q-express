# Q-Express 22

Recibe el camión, atiende a los clientes y organiza los despachos a lo largo de 42 jornadas en seis sucursales. Puedes jugar en solitario, en [pantalla dividida](#dos-personas-en-un-computador) o [en red](#jugar-en-red).

## Frenesí

En **1 jugador** o **Dúo → Frenesí**, acepta la ficha de Verónica. En línea, ambos deben aceptar. Dispones de dos minutos para comprar y guardar provisiones en el locker. Gira el cartel si quieres adelantar la apertura. La sala se llena y la atención comienza tras la cuenta atrás, con tres minutos en el reloj y nueve cajas en las repisas.

Cada retiro entregado y cada envío que completas al entregar el recibo suman 45 segundos. El camión vuelve cuatro minutos después de partir. Recibe su guía en D1, descarga por B, entrega la tablilla, concilia el inventario en el PC, carga los envíos a Central y despide al chofer. La paciencia es la de dificultad normal. La jornada termina al agotarse el reloj o romperse la vitrina. El prestigio y los guardados de campaña quedan intactos.

La clasificación usa el tiempo de atención, con los pedidos completados como desempate. Al terminar puedes anotar un alias. En dúo firma J1 por el equipo. El servidor Node conserva diez marcas por modalidad en `QX_DATA/frenesi.json` (por defecto, `partidas/frenesi.json`). El directorio necesita almacenamiento persistente para conservar los récords al reemplazar el servidor. En el HTML descargable y sin conexión la lista se guarda en el navegador. Prueba el flujo con `node pruebas/frenesi.cjs`.

## Manual del trabajador

Abre **Ayuda** en el menú principal, en Pausa o en el acceso táctil del turno. En la bitácora también puedes abrir el libro. La lectura conserva la pausa local. En línea, el mundo sigue activo detrás de la pausa.

El índice enlaza 16 capítulos. Usa ← y →, toca las flechas o desliza la hoja. **I** vuelve al índice, **Inicio** muestra la portada y **Fin** la contraportada. Pulsa sobre una foto para ampliarla. Con mando usa la cruceta para elegir o pasar hojas, A para confirmar, X para el índice y B para volver. El selector **Teclado / J1 / J2 / Mando** muestra las asignaciones locales sin modificarlas.

Las fotografías de `dist/marca/manual/` muestran el escenario de Cordillera con un lote de ejemplo. Los retratos proceden del menú de campaña. El texto de los puestos y las balanzas sigue la sede activa. Se puede comprobar la navegación con `node pruebas/navegadorManual.cjs` o `node pruebas/navegadorManual.cjs Q-Express.html`.

## Crea tu personaje

En **Campaña → Cordillera → Iniciar campaña**, escribe el nombre de tu credencial. Combina cualquiera de los 30 modelos con un uniforme de trabajo y personaliza el rostro, el pelo y los accesorios. La opción **Sin gorro** deja ver todo el peinado. Arrastra para girar o usa las flechas y el botón de encuadre. Puedes probar la marcha a velocidad normal, ver la animación de conversación y ensayar los cinco gestos.

**Guardar personaje** muestra tu credencial y el modelo de frente. Elige **Seguir editando** para corregir algo o **Sí, comenzar** para guardar. Vero te llamará por tu nombre antes de entrar en Cordillera. Si aún no completaste la práctica, te guiará en una ronda sin reloj. En las siguientes campañas, la llamada da paso al día 1.

La última elección queda en este navegador. La partida conserva su propio personaje al continuar, reintentar o cambiar de sucursal. Crear un borrador y volver al menú conserva la partida anterior. El tutorial independiente, el banco y los modos en dúo mantienen sus propios personajes.

## Clientes especiales

En la segunda jornada de la campaña llega el primer invitado con un envío listo para recibir. La tercera mantiene el aprendizaje de embalaje. Desde la cuarta, los invitados traen un objeto para empacar. Se presenta como máximo uno al día y nunca hay dos jornadas seguidas sin visita. La inducción y los turnos de los vecinos con historias propias se conservan.

El orden cambia en cada partida. Los 17 pasan una vez antes de repetir. Cada cliente tiene cuatro encargos y tres frases por encargo. Al llamar su turno en el PC, mira hacia el mesón para ver la presentación. Los dos operadores comparten la visita, incluso después de reconectar. Reiniciar la jornada conserva el sorteo y los guardados anteriores mantienen el plan del día que ya estaba en curso.

## Mensaje de Vero

En **Tutorial → Mensaje de Vero**, Verónica saluda desde un retrato circular. Los cinco gestos del personal siguen las frases del relato. Pulsa **E** para completar la línea y otra vez para avanzar. También puedes silenciar el sonido u omitir el mensaje con **Esc**. El ajuste de movimiento reducido deja el retrato fijo.

## Novedades del 15 de diciembre de 2026

- **Menú de bandas.** La cámara pasa del letrero de Cordillera a la entrada. Los cinco retratos de Estudio acompañan la opción seleccionada y los clientes continúan entrando y saliendo del local.
- **Jornada y reseñas.** La Q muestra siempre la sucursal, el día, el jugador o la sala, el piso, la dificultad y el estado del local. Pulsa **↓** para ver el avance y el rendimiento. Pulsa **↓** otra vez para seleccionar **Reseñas** y ver el prestigio junto a la calificación. Un clic o **Enter** abre el celular. **↑** retrocede y **Esc** cierra el menú. Se pliega tras seis segundos de inactividad. En celular también puedes tocar la Q y después **Reseñas**. Los accesos táctiles siguen disponibles.
- **HUD de jornada.** La foto corresponde al modelo y al uniforme de cada operario. El rayo amarillo indica energía y el pulso coral indica estrés. Al abrir, el reloj muestra los minutos y segundos restantes. Late desde 1:30 y acelera a los 30 segundos. Con movimiento reducido solo cambia de color.
- **Entregas.** El visto bueno muestra el prestigio del pedido y el bono individual en pesos chilenos. El retiro se acredita al entregar la caja y el envío al llegar al camión. El total de prestigio de la sucursal incluye los descuentos de la jornada.

- **Portada y pausa.** Pulsa una tecla frente al letrero 3D para elegir el modo. [Configuración](#portada-y-configuración) y [Pausa](#tablilla-de-pausa) comparten tus controles, sensibilidad y volúmenes. El menú de música muestra el título y el número de cada grabación OGG.
- **Clientes y personal.** Hay 300 variantes de clientes y 200 artículos. Los nombres se sortean por separado del peinado. Con el clic central o R3 puedes hacer [cinco gestos](#gestos-de-los-trabajadores) que también verá tu compañero.
- **Trabajo en dúo.** Ambos pueden atender, embalar y continuar el pedido del otro. Se reparten el sueldo y los bonos por igual. Desde [Intranet](#intranet-y-pedidos) pueden usar el Prestigio compartido para pedir balanzas, un locker y el robot Q-01.
- **Atención y bodega.** Los dos pisos muestran la misma fila y la ventanilla de cada llamada. Si alguien se cruza, las puertas reanudan el movimiento al quedar libre el paso. El camión, las compuertas, las cajas, las guías, el locker y Q-01 se mueven con mayor fluidez.
- **Cortes de luz.** Para [recuperar la corriente](#recuperar-la-luz), resuelve el tablero de cada piso. Si el corte interrumpe un traslado o una impresión, la toma y la impresora retoman el trabajo donde se detuvieron.

## Tablilla de pausa

Abre **Pausa** con **Esc** durante la partida, **F1**, **Start** o el botón de la pantalla. Si estás en el PC, la rueda de gestos u otro panel, **Esc** vuelve primero al juego. Con **F1** puedes pausar sin cerrar el PC.

- Usa el mouse, las flechas o la cruceta para elegir. Confirma con **Enter** o **A / ✕** y vuelve con **Esc** o **B / ○**.
- En **Controles**, ajusta la sensibilidad del mouse y del stick derecho entre 20 % y 300 %. Elige una acción y pulsa la nueva tecla o botón. Si ya lo usas para otra acción, ambas se intercambian. Los dos teclados de pantalla dividida no pueden compartir una tecla. **Start** y **R3** conservan sus funciones.
- En **Sonido**, cambia de pista con las flechas y ajusta el volumen general, la música, los efectos y los avisos. Los ajustes se guardan en este navegador.
- En **Interfaz → Tamaño del HUD**, elige una sección para verla en la muestra. Arrastra su control o pulsa **←** y **→** para ajustar el tamaño del 80 % al 150 % en pasos de 5 %. Puedes configurar por separado el jugador y su saldo, la jornada, el reloj, el objetivo, las acciones y la carga, los consejos de Vero, los avisos y las recompensas.
- **Guardar y volver** aplica todos los tamaños y vuelve a la pausa. **Cancelar** descarta la edición. **Restablecer** deja los ocho controles al 100 % para que los revises antes de guardar. El navegador recuerda tus ajustes. En pantalla dividida se aplican a ambas vistas.
- **Reiniciar jornada** pide confirmación y recupera el lote, el dinero y el equipo del inicio del día. **Volver al menú principal** permite salir. Las prácticas y las visitas de prueba se mantienen separadas de la campaña.

En una sala online, el reloj y la imagen siguen activos aunque ambos abran el menú. Para reiniciar, ambos deben pulsar OK en su propia tablilla. Volver al juego cancela la solicitud.

Ejecuta `npm run test:pausa` para comprobar los ajustes, los relojes y el reinicio. Con Playwright, `node pruebas/navegadorHUD.cjs` comprueba la vista previa, el guardado, la entrada táctil y el dúo local. La prueba opcional `node pruebas/navegadorPausa.cjs` usa Playwright y acepta la ruta de Chromium en `QX_CHROMIUM`.

## Gestos de los trabajadores

Mantén pulsada la rueda del mouse, mueve el puntero hacia un gesto y suelta. Con control, mantén **R3**, inclina el stick derecho y suelta **R3**. También puedes dar un toque para dejar la rueda abierta, elegir y confirmar con otro clic o con **R3**. Cancela con **Esc** o **B / ○**.

Puedes saludar, negar con ambas manos y la cabeza, apuntar con el índice, llevarte las manos a la cabeza mirando al suelo o reírte señalando al frente. Necesitas las manos libres. Si recoges una caja o empiezas otra tarea manual, el gesto se interrumpe. El gesto de estrés es visual y no cambia los medidores.

En pantalla dividida, J1 usa el mouse y J2 usa el control. Si J2 juega con el teclado, puede pulsar **0 del teclado numérico**, elegir con **J** y **L**, confirmar con **Enter** y cancelar con **Retroceso**. Cada operador conserva su propia selección. En las salas online el compañero ve el gesto completo.

## Entrar a la prueba

Los ensayos rápidos de Cordillera no guardan resultados ni reemplazan partidas. La sucursal ya está abierta y hay un operador frente a cada gabinete en el ensayo de dos jugadores.

- En la portada, pulsa una tecla y elige **Banco libre → Corte de luz → 1 jugador** para ensayar solo. Si juegan en el mismo equipo, elijan **Pantalla dividida**. Esperen la entrada del primer cliente y la caída de la red.
- Para jugar desde dos equipos con Node.js 20 o posterior, ejecuta **Iniciar_cooperativo.cmd** en Windows o `npm start` en la carpeta del servidor. Abre la dirección que imprime el servidor. El segundo jugador usa la dirección de red local desde el otro equipo. Entren en **Dúo → Jugar online** y compartan el código de sala. En una sala normal, el corte llega durante la atención al público con las incidencias activadas.
- Para volver a generar la versión autónoma desde el código, ejecuta `npm run portable` con Python 3. El archivo resultante es `Q-Express.html`.

## Recuperar la luz

Busca el gabinete con el triángulo amarillo. En Bodega está junto al lugar del locker y en Despacho, junto a B3. En ambas plantas se ve el mismo desafío. Cada tablero tiene su propia bandeja con los colores disponibles en la sucursal.

| Acción | Solo o en red | J1 en pantalla dividida | J2 en pantalla dividida |
| --- | --- | --- | --- |
| Abrir, tomar, colocar, retirar o bajar la palanca | E | E | Enter |
| Elegir color o ranura | ← → | A y D | ← → |
| Pasar de la bandeja a las ranuras | ↑ | W | ↑ |
| Volver a la bandeja | ↓ | S | ↓ |
| Devolver lo que tienes en la mano o salir | Esc | Esc | Retroceso |

Parte del **10** enmarcado a la izquierda y avanza en orden. El visor de cada cifra queda sobre la luz a la derecha de su ranura. La ranura y la cifra se resaltan juntas. Los rojos suman, los negros restan y el naranjo multiplica el acumulado.

| Sucursal | Ranuras | Operaciones disponibles |
| --- | --- | --- |
| Cordillera | 2 | Suma y resta |
| Mapocho | 3 | Suma y resta |
| Vicuña | 2 | Suma, resta y multiplicación |
| Alameda | 3 | Suma y multiplicación |
| Puerto | 2 | Suma, resta y multiplicación |
| Pudahuel | 3 | Suma y multiplicación |

Las metas llegan hasta 40. Cuando hay un fusible naranjo, siempre puedes resolver el reto duplicando el acumulado o, en Puerto y Pudahuel, también triplicándolo. Por ejemplo, con **3** y **2**, colocar primero un rojo y después un naranjo da **13** y luego **26**.

El visor **Actual** muestra el acumulado hasta la primera ranura vacía. Recorre los colores de la bandeja para ver en **Previa** cuánto te quedaría antes de tomar la pieza. Si la primera cifra es 4, con el rojo verás **10 + 4 → 14** y con el negro **10 − 4 → 6**. Al colocar el fusible se actualiza el acumulado. Intenta llegar a la **Meta** con todas las ranuras ocupadas.

Si retiras un fusible del medio, la previa incluye las piezas que volverían a conectarse al llenar el hueco. Una raya indica que no hay una operación disponible para esa selección.

Al llenar la última ranura se selecciona la palanca. Si quieres probarla antes, sube a las ranuras y avanza hasta el extremo derecho. Si falta una pieza, su ranura parpadea. El resultado se pone verde cuando coincide con la meta del recuadro invertido. El testigo **Otro piso** muestra si tu compañero lo logró.

Con dos jugadores en simultáneo, cada uno debe seguir en su tablero. Bajen las palancas con un máximo de **1,5 segundos** de diferencia. Si se pasan, los fusibles quedan puestos y pueden repetir el intento. En individual se retiene la primera palanca mientras vas al otro piso. En el modo por turnos, cambia de operador con **Tab**.

## Durante la jornada

Con las incidencias activas puede producirse un corte por jornada de atención, o dos en una jornada larga si todavía quedan clientes y tiempo. El tutorial y el recorrido libre quedan fuera del sorteo. El aturdimiento inicial dura 0,78 segundos. Hay **2:45 reales para resolver los dos tableros** en todas las dificultades, incluso a medio tiempo. La fila sigue acumulando tiempo de espera.

Durante el corte abre **Pausa** con **F1**, **Start** o el botón táctil. Al llegar a cero los clientes se van y aparecen las mismas tres opciones de recuperación.

- **Reiniciar punto de control (tablero)** te deja frente al tablero con 2:45, los mismos números y ambos circuitos vacíos. Recupera la fila, el inventario y el trabajo realizado hasta el momento del corte. En dúo, J1 aparece en Bodega y J2 en Despacho.
- **Reiniciar jornada** vuelve al principio del día. En el ensayo de corte vuelve al inicio de la prueba.
- **Volver al menú principal** sale de la partida. La práctica conserva intacto el guardado de campaña.

En una sala online ambos operadores deben elegir el mismo reinicio en pausa. Una vez restablecida la corriente, se descarta el punto de control. Cada corte nuevo guarda su propio estado.

Una vez recuperada la luz, vuelven las máquinas y los turnos. Q-01 vuelve al servicio al minuto. Los computadores tardan entre 60 y 70 segundos. La primera recuperación de la jornada incluye un plano breve del inicio de Windows XD. Con **Esc** puedes retomar el trabajo mientras termina el arranque. Pulsa **E** frente a un monitor para ver el progreso. La opción de reducir movimiento omite el plano y suaviza el encendido.

Prueba la sincronización y la recuperación de salas con `npm run test:energia`. Con Playwright, ejecuta `node pruebas/navegadorCorte.cjs` para probar los reinicios con el tablero abierto, la derrota y los controles táctiles. Añade `Q-Express.html` como argumento para probar la copia compacta. Usa `npm run test:turnero` para recorrer las seis sucursales y `npm run test:animaciones` para comprobar las transiciones a 30 y 60 FPS simulados y la pausa de los equipos durante un corte.

## Los PC de la sucursal

Pulsa **E** frente a un monitor. Los PC de las ventanillas abren **Atención y guías**. Usa **Inicio** en la barra azul para abrir **Inventario de Despacho** (el ícono verde con una X) o **Intranet**. El PC de arriba abre el inventario y solo ofrece esas dos aplicaciones.

- La planilla es la misma en los dos pisos. Ambos jugadores ven los cambios en la columna D. Para enviarla, primero hay que presentar la lista en D1.
- En **Atención y guías** puedes llamar al siguiente cliente e **Imprimir etiqueta** en el puesto donde estás.
- **Intranet** también se abre con **F8** desde el PC. En pantalla dividida, J2 usa **F9**.

Usa la barra para cambiar de ventana o minimizarla. La X cierra la ventana activa y, si es la última, sales del PC. **Esc** cierra Inicio o te devuelve al juego. En pantalla dividida, cada jugador tiene su propio escritorio. Desde un panel recién abierto, pulsa arriba y confirma para abrir Inicio.

## Intranet y pedidos

Abre **Inicio → Intranet**. Escribe tu nombre de operador y usa el nombre de la sucursal como clave. Puedes minimizar la ventana y volver desde la barra de tareas sin perder la sesión. Las secciones **Balance histórico de la tienda** y **Trámites** muestran **404 · En construcción**.

La numeración y los beneficios de jornada siguen disponibles en el cierre. En **Mejoras** puedes gastar el prestigio que la sucursal ya ganó al cerrar jornadas. Cada pedido requiere confirmación y el descuento es compartido. El camión del día siguiente entrega una caja de color petróleo con cinta amarilla en el canal B indicado. Recibe la orden en D1, sube a Despacho y baja la caja por un canal A. En bodega, tómala con **E** y vuelve a pulsar **E** para abrir el plano. Sigue la flecha. El azul permite instalar con **E**, el rojo indica una ubicación inválida y **Mayús + E** guarda el plano. Si no instalas la mejora, se vuelve a entregar al día siguiente.

| Equipo | Prestigio | Cómo usarlo |
| --- | ---: | --- |
| Balanza B-30 | 80 | Instala hasta tres adicionales donde haya espacio en el mesón. Pesa el envío y emite la guía en el PC que lo recibió. |
| Locker L-04 | 120 | Junto al baño. Apunta a una de las cuatro puertas y pulsa **E** para registrarla. Usa **E** en la manilla para abrir o cerrar. Cada puerta tiene tres repisas con cuatro espacios por repisa. Con la puerta abierta, apunta a un espacio de la repisa y pulsa **E** para guardar tu compra. Apunta a un producto y pulsa **E** con una mano libre para sacarlo. **Mayús + E** concede o retira el permiso al compañero. |
| Robot Q-01 | 380 | Instala la base junto a la escalera. **E** inicia o detiene el orden automático. También puedes controlarlo desde la intranet. Lleva cada retiro de A1 a L1, de A2 a L2 y así sucesivamente. Apunta a una caja de esas repisas y usa **Mayús + E** para pedir el trayecto inverso con el canal libre. |

La antena del Q-01 está verde durante el funcionamiento normal. En rojo, el robot se detiene y pita hasta que le dejen paso. Con luz amarilla intermitente termina el traslado en curso y vuelve a cargar. También puedes apuntarle con **Mayús + E** para enviarlo a la base.

Para probar sin alterar tu campaña, abre [Cordillera sin reloj](http://localhost:8080/?sede=0&visita=0&modo=tour&casos=1&nivel=normal) en el servidor local. Tienes 900 puntos de prueba y el botón **Simular entrega de mañana**. Ejecuta `npm run test:mejoras` para probar la intranet y los equipos.

## Dúo cooperativo y Prestigio

En **Dúo**, los dos jugadores pueden subir a Despacho, atender clientes, recibir y entregar cajas, embalar, imprimir y completar el inventario. Funciona online y en pantalla dividida. Cada persona marca la entrada una vez en el lector de huella junto a la puerta de Personal. El camión llega cuando entran ambos. Al terminar, cierren el local, liberen al camión y firmen la salida en el lector.

La tablilla, el inventario y los datos de la guía se guardan con el pedido. Si J1 confirma el peso y el destino, J2 puede mandar a imprimir. Si J1 ya imprimió, J2 puede retirar la guía de la bandeja y pegarla. Para continuar con una caja, un rótulo, un recibo o material de embalaje que tu compañero aún lleva en la mano, acércate con las manos libres, apunta hacia él y pulsa tu botón de acción.

El sueldo diario de $4.500 y el bono de $1.000 por trámite se reparten por igual. En dúo cada jugador recibe $2.250 más $500 por trámite, sin importar quién lo terminó. Cada uno conserva sus compras y el dinero que le queda.

Cada retiro entregado y cada envío cargado al camión suman 20 puntos de **Prestigio** a la sucursal. La boleta muestra los descuentos y el total ganado. La empresa aprueba las mejoras según los puntos disponibles. Ambos deben elegir la misma mejora o acordar guardar los puntos. La medalla sigue dependiendo del rendimiento.

Las seis sucursales usan IBM Plex en los letreros y llevan la marca original en las impresoras. Solo las letras y el símbolo de Q-Express en la fachada tienen relieve de acrílico. Al anochecer se iluminan en blanco y ámbar. El texto «Envíos y retiros» se mantiene plano.

## Dos personas en un computador

En **Dúo → Pantalla dividida**, elijan la dificultad y pulsen **Empezar en dúo**. Pueden jugar al mismo tiempo y abrir paneles por separado. **Invertir lados** cambia la posición de las cámaras, al igual que **F6** durante la partida. Para practicar, usen **Tutorial → 2 jugadores → Pantalla dividida**.

| Acción | J1 · Izquierda | J2 · Derecha | J2 · Control estándar |
| --- | --- | --- | --- |
| Caminar | WASD | Flechas | Stick izquierdo |
| Mirar | Clic y ratón, o Z/X, G y Mayús + V | I/J/L y Mayús + K | Stick derecho |
| Jornada y selección de Reseñas | V | K | Cruceta abajo si no hay una lectura que guardar o recuperar |
| Gestos | Clic de la rueda | 0 numérico y J / L | R3 y stick derecho |
| Correr | Mayús izquierda | Mayús derecha | Gatillo izquierdo o L3 |
| Actuar y confirmar | E | Enter | A / ✕ o gatillo derecho |
| Volver | Esc | Retroceso | B / ○ |
| Pausar | Esc o F1 | F1 | Start |
| Tablilla | T | O | X / □ |
| Inspeccionar | C | U | Y / △ |
| Bolsillo | Q | Y | LB / L1 |
| Reseñas o envase | R | P | RB / R1 |
| Cambiar de mano con dos compras o guardar una lectura | B | N | Cruceta abajo |

Pulsa un botón del control para que el navegador lo detecte. J2 puede volver al teclado en cualquier momento. En los paneles usa las teclas de movimiento o la cruceta y confirma con la acción. En el PC de inventario usa arriba y abajo para recorrer filas e izquierda y derecha para elegir una repisa. Si el teclado bloquea combinaciones simultáneas, usa un control para J2.

**F1** o **Start** abre la tablilla y pausa a los dos. **Volver al menú principal** permite continuar desde la misma pestaña. La campaña dividida se guarda en la sesión de esa pestaña, en `qx19:dividida`. La campaña individual, la modalidad por turnos, el tutorial y las salas online son independientes. El HTML autónomo funciona sin servidor para los modos locales.

## Portada y configuración

Durante la carga, el camión gira las ruedas en la esquina inferior derecha. La frase cambia en cada transición y se renueva si la espera se alarga. Cuando aparece el letrero 3D de la sucursal, pulsa una tecla, haz clic o toca la pantalla. La cámara se desplaza a la vitrina. Elige una banda con ↑ y ↓, confirma con Enter o A y vuelve con Esc o B. Usa ← y → o los botones − y + para ajustar los valores. Con **F** o **Ver vitrina** puedes ocultar el menú temporalmente. Al confirmar tu personaje, la imagen se funde a negro y Vero te da la bienvenida. Al terminar u omitir su mensaje, aparece el camión mientras se prepara la práctica o la primera jornada. Puedes volver a ver el relato del tutorial en **Tutorial → Mensaje de Vero**. La opción del sistema para reducir movimiento detiene el camión y la cámara y omite la espera de carga simulada.

La última banda del menú es **Configuración**. También puedes pulsar **Tab** y **Enter** al entrar. Los controles, la sensibilidad, las pistas y los volúmenes se comparten con la tablilla de pausa. **Movimiento** permite reducir las animaciones del menú. Los cambios se guardan en el navegador. Usa **Esc** para volver sin iniciar una partida.

Con Playwright instalado, ejecuta `node pruebas/navegadorInicio.cjs` para comprobar el menú y `node pruebas/navegadorPersonaje.cjs` para probar la creación, la bienvenida y la continuación de la campaña. Añade `Q-Express.html` como argumento para probar la versión sin conexión.

Lía comparte el modelo articulado de los NPC del barrio. Tiene moños rosados, delantal verde y credencial. Al entrar te saluda con la mano y, si activaste la reducción de movimiento, conserva el saludo escrito con las manos apoyadas en el mesón.

Las seis sucursales mantienen las tres tiendas de la versión 18. Puedes visitar OCHO, DOPAMINE MAXXING y Para el que lee. Se conservan las 42 jornadas, la numeración de ventanillas y el epílogo de Verónica.

## Provisiones y energía

Puedes llevar dos compras de las tres tiendas, una en cada mano. Compra la segunda como de costumbre. Con **B** (J2 usa **N**), la cruceta abajo o el botón **Cambiar de mano**, eliges cuál queda en la derecha. Mira fuera del estante y pulsa **E** para usarla. Al guardar o soltar un producto, el otro pasa a la derecha. Las cajas ocupan ambas manos, pero puedes abrir el PC con **E** sin soltarlas.

Durante el turno gastas 0,12 puntos de energía por segundo. El agua recupera 26 puntos en 72 s, el helado 36 en 38 s y la energética 55 en 10 s. La recuperación es gradual y el desgaste del turno sigue activo. En una jornada normal, espera 45 s para activar otro beneficio de consumo, lectura o juguete. Si el efecto dura más, espera a que termine. Los pasatiempos se premian por página.

## Una visita a la librería

En **Banco libre**, elige una sucursal y pulsa **Más pruebas → Librería**. Aparecerás en la vereda con $40.000 de prueba. También puedes abrir la [visita directa a Cordillera](http://localhost:8080/?banco=1&libreria=1) al ejecutar el servidor. En Cordillera encontrarás el local a la derecha de OCHO. En las demás sucursales busca el letrero verde con un libro abierto en la galería de enfrente.

Lía te recibe al entrar. Los nueve títulos a la venta están al fondo, con los mangas a la izquierda, los libros al centro y las revistas a la derecha. Acércate y apunta a la portada que te interesa. Pulsa **E** para revisar el ejemplar. Puedes girarlo, acercarlo y leer la reseña del reverso. **Volver** cancela sin cobro. **Comprar** o una segunda pulsación de **E** confirma el pago.

| Colección | Precio por ejemplar | Alivio de estrés | Energía | Duración |
| --- | ---: | ---: | ---: | ---: |
| Revistas | $2.800 | 8 por página, más 3 por cada par consecutivo | +6 por página | 5 s |
| Manga | $3.600 | 30 | +26 | 56 s |
| Libros | $4.400 | 46 | +42 | 108 s |

Los efectos se aplican gradualmente. Durante la atención, la jornada sigue acumulando estrés y consumiendo energía. La lectura de un manga o de un libro activa una pausa por ejemplar. Si tienes otro beneficio en curso, puedes hojearlo y volver a abrirlo después del descanso para activar la pausa. Los pasatiempos se premian en cuanto completas cada página por primera vez. En la práctica guiada puedes elegir gratis un ejemplar opcional además de las muestras de OCHO y DOPAMINE MAXXING.

- **El regreso de los gigantes**, **YOYOS** y **Bajo la misma aula** traen una funda de plástico. Con el tomo en la mano, pulsa **E** para retirarla y vuelve a pulsar **E** para abrirlo. Cada historia tiene seis páginas en blanco y negro.
- **Cómo llegar a la meditación**, **Sé tu propio jefe sin fracasar** y **Cocina internacional** se abren directamente. Cada libro tiene seis capítulos breves o recetas. Usa las flechas para avanzar y retroceder. En pantalla ancha puedes alternar entre una y dos páginas.
- **Barrio**, **Viajes** y **Sabores** tienen dos sopas de letras y dos crucigramas cada una. En las sopas arrastra el lápiz entre los extremos de cada palabra o toca ambos extremos. En los crucigramas selecciona la pista o una casilla y escribe sin tildes. Toca otra vez una casilla compartida para cambiar la dirección. Usa Retroceso o la tecla de borrado en pantalla para corregir. Si hay errores al llenar la cuadrícula, aparecerán en rojo.

Cierra con **Esc** o **Cerrar**. Si solo llevas una compra en las manos, guarda el ejemplar con **B** para dejar la mano libre. El mismo botón permite recuperarlo o cambiarlo por el que llevas en la mano. Para dejarlo sobre un mesón o en el suelo, mira hacia un espacio libre cercano y pulsa **E**. Cada ejemplar conserva el plástico, el marcapáginas, la tinta y los beneficios ya utilizados, incluso si lo recoge tu compañero. Entre jornadas se conserva una lectura por persona. Tiene prioridad la guardada con **B**. Si el compartimento está vacío, se guarda la de la mano. Los objetos que quedan en el suelo y los mesones se retiran al cambiar de día.

## Probar en dos minutos

Con Node.js 20 o posterior, desde la raíz del repositorio, ejecuta `npm start`. Los mapas, retratos, texturas y música ya están en `dist/`. La aplicación se sirve en el puerto 8080 de forma predeterminada.

- [Jugar](http://localhost:8080/) permite iniciar la campaña, hacer la inducción o entrar en Dúo.
- [Ver el final](http://localhost:8080/?final=prueba) abre la página de prueba sin crear sala ni escribir en la partida. El botón **Ver el final** inicia la música. También puedes saltar a la carta, el homenaje, la fachada de Cordillera o los créditos.
- [Banco libre](http://localhost:8080/?laboratorio=1) permite visitar cualquiera de las seis sucursales, probar un día específico y volver a ver el final. **Recorrido libre** empieza en la vereda. **Probar jornada completa** habilita el turno con o sin incidencias.
- [Pudahuel, día 7](http://localhost:8080/?sede=5&visita=41&modo=full&casos=1&nivel=normal) abre una prueba independiente. Al marcar la salida verás la boleta de la prueba. El cierre narrativo se dispara al aprobar la última jornada de campaña.
- Para jugar sin conexión, abre **Q-Express.html** en un navegador con WebGL. Conserva la carpeta `dist/audio/` junto al HTML para escuchar la música de la sucursal. El epílogo lleva su grabación integrada. Para llevar todo en un solo archivo, ejecuta `npm run portable -- --compacto` con Python 3 y FFmpeg. Esta opción comprime los mapas de luz y el retrato del epílogo a su resolución original e incluye los OGG sin recodificar. Con `npm run portable` basta Python 3 y se conservan además los mapas sin pérdida. El servidor y Render usan los archivos de `dist/`.

## La ruta y los puestos

En Atención y Despacho, el turnero muestra el número, el trámite y la ventanilla. La fila en espera se ve en blanco. Al llamar, el turno parpadea en rojo hasta que la persona llega al mesón. Con movimiento reducido, el rojo queda fijo. En verde se ve «En curso» y, tras entregar la caja o el recibo, «Atendido» durante la despedida. Si la lista es larga, cada cuatro segundos cambia la página de espera y las ventanillas asignadas siguen visibles.

La numeración sigue el mesón desde la puerta de entrada hasta la salida, de izquierda a derecha al mirar desde la fila. El letrero, el PC, las impresoras, la pantalla de turnos, las boletas y las ayudas usan la misma función. Se conservan las claves internas de las ventanillas para poder retomar una atención anterior. Las balanzas compartidas se indican en el PC.

| Sucursal | Fondo | Repisas de cada tipo | Posiciones | Retiros | Envíos | Balanzas |
| --- | ---: | ---: | ---: | --- | --- | --- |
| Cordillera | 15,20 m | 3 | 72 | 04 | 01–03 | 01 |
| Mapocho | 19,76 m | 4 | 96 | 01 y 05 | 02–04 | 02 |
| Vicuña | 24,32 m | 5 | 120 | 01 y 06 | 02–05 | 02 y 03 |
| Alameda | 27,80 m | 6 | 144 | 01, 02 y 07 | 03–06 | 03 y 04 |
| Puerto | 34,40 m | 7 | 168 | 01 y 06 | 02–05 | 02 y 03 |
| Pudahuel | 47,80 m | 9 | 216 | 01, 02 y 07 | 03–06 | 03 y 04 |

El barrio se genera por módulos. La distribución de cada edificio se mantiene durante sus siete días y coincide para ambos jugadores de una sala. Cambian los clientes, las cargas y sus tandas. Mapocho lleva el circuito hasta la feria y el puente. Vicuña separa Norte y Sur. Alameda distribuye la espera entre tres andenes y suma un tercer punto de retiro. Puerto agrupa por muelle. Pudahuel usa tres pabellones, un pasillo central con flechas y un enlace A4 al fondo del galpón. Los basureros carecen de texto en las seis sedes.

| Dificultad Normal | Retiros | Envíos | De ellos, con embalaje | Clientes |
| --- | ---: | ---: | ---: | ---: |
| Cordillera | 69 | 35 | 17 | 104 |
| Mapocho | 141 | 62 | 38 | 203 |
| Vicuña | 192 | 75 | 47 | 267 |
| Alameda | 227 | 95 | 63 | 322 |
| Puerto | 263 | 108 | 74 | 371 |
| Pudahuel | 304 | 124 | 85 | 428 |
| Campaña | 1.196 | 499 | 324 | 1.695 |

## Guía de despacho en D1

Cuando llegue el camión, apunta al soporte de Documentos y pulsa **E**. La mano izquierda sostiene la tablilla. Pulsa **T** para bajarla y seguir trabajando con la derecha. Vuelve a pulsar **T** para leer la guía y marcar cada fila con el ratón, el tacto o las flechas y **E**. Para lotes de más de seis bultos, pasa de hoja con la rueda, Re Pág y Av Pág o los controles del pie. **Anexo** reúne la auditoría y las tareas de cierre.

En Dúo hay una tablilla por lote. Para recibirla, apunta al compañero y pulsa **E**. Si también lleva una caja, usa **Mayús + E** para tomar la tablilla. Cada marca queda guardada al cambiar de manos.

Vuelve al mismo soporte y pulsa **E**. **Entregar lista** presenta la guía completa, devuelve la tablilla con sus hojas y registra el acuse. **Devolver tablilla** permite dejar una guía incompleta sin presentar o devolver la copia ya firmada. Para corregir una entrega, recoge el conjunto en D1, cambia las marcas y elige **Actualizar lista**.

## De las siete de la mañana al cierre

1. Apunta al lector de huella de **Personal**, pulsa **E** una vez para marcar tu entrada. Recibe el camión. Retira la orden en D1, descarga, ubica las cajas en Llegadas y revisa la tablilla. Concilia los códigos, pesos y ubicaciones en el PC. Usa el contador y la acción para ir a las pendientes en listas largas.
2. Si aparece un rótulo dudoso, marca **Revisar** en la tablilla, deja la caja en Llegadas y examina el sello del bulto con E. Compara la orden y el sello en D1, elige el código correcto e imprime. Vuelve al mismo bulto y pega el rótulo antes de presentar el inventario.
3. Gira el cartel hacia **Abierto**. Ahí empieza el reloj de atención. Llama al siguiente turno compatible en el mesón. Para un retiro, coteja el folio y entrega la caja correspondiente. Para un envío, embala cuando corresponda, pesa, genera la guía, entrega el recibo y despacha por A y luego B.
4. Si la referencia descriptiva de la guía difiere del comprobante, elige **Corregir referencia** antes de imprimir. Si ya se cargó, entra a D1 y pulsa **Rectificar** antes de liberar al camión. Una referencia pendiente genera una reseña identificable en el celular y la boleta. Contesta en la preparación siguiente o en el resumen semanal si ocurrió el séptimo día.
5. Termina la atención, cierra el local, despacha al camión y completa las tareas de salida. Cuando el lector de Personal muestre **SALIDA** en ámbar, pulsa **E** para firmar. En Dúo firman las dos personas. Revisa la boleta y acuerda la mejora o el ahorro de puntos de prestigio. **Reintentar este día** repite el mismo lote y los mismos casos. Mejorar una medalla conserva el premio ya cobrado.
6. Cada sucursal se aprueba después de siete días. El último turno de Pudahuel termina tras la firma en Personal. En Dúo deben firmar ambos operadores. La partida queda guardada antes de la despedida.

## Música de la sucursal

**M** pausa o reanuda la música y **Mayús + M** pasa a la siguiente pista. Al terminar la última grabación, la lista vuelve a la primera. En **Configuración → Sonido** y en la pausa se muestran los títulos completos.

Las canciones están en `dist/audio/` en formato OGG Vorbis.

| Pista | Título | Archivo |
| --- | --- | --- |
| 01 | Sol de cordillera | `sol.ogg` |
| 02 | Bruma del puerto | `bruma.ogg` |
| 03 | Reflejos en el vidrio | `reflejos.ogg` |
| 04 | Luces de regreso | `luces.ogg` |
| 05 | Primer reparto | `primer.ogg` |
| 06 | Lluvia en los aleros | `lluvia.ogg` |

El reproductor carga un solo OGG y conserva la posición al pausar. Si un archivo falla, intenta reproducir el siguiente. Si la lista completa falla, se detiene sin afectar a los sonidos del juego. La música del epílogo, `invierno.ogg`, queda fuera de la lista de la sucursal.

Para sustituir una grabación, conserva su nombre en minúsculas. Para agregar una nueva, coloca el archivo en `dist/audio/` y añade su título y nombre al catálogo `album` de `dist/js/ambient10.js` y a `pruebas/pistas.cjs`. En el catálogo, `lufs` indica la sonoridad integrada, `duration` la duración total y `end` el punto de salida en el silencio final. Ambos tiempos se expresan en segundos y corresponden a la mezcla publicada.

Regenera la copia del repositorio con `npm run portable -- --compacto --audio-local`. Comprueba la rotación con `node pruebas/musica.cjs`. Con Playwright puedes probar la reproducción desde el servidor con `node pruebas/navegadorMusica.cjs` o desde el disco con `node pruebas/navegadorMusica.cjs Q-Express.html`.

## Mañana, aunque llueva

El epílogo dura 2 minutos y 16 segundos. Verónica y el Operador 01 aparecen con los retratos del juego y diálogos escritos. Una pieza original de cuerdas y piano retoma el tema de *Sol de cordillera*. El marco y la fachada se dibujan en el escenario de Cordillera con la cámara del juego. Los créditos son provisionales y se editan en `QX.creditos17` dentro de `dist/js/final17.js`.

Pulsa Espacio para pausar o reanudar, las flechas izquierda y derecha para avanzar o retroceder cinco segundos y M para cambiar el sonido. En pantalla táctil, toca para ver los controles. Si el navegador bloquea el audio automático, pulsa **Activar sonido**. La opción de movimiento reducido del sistema acorta los desplazamientos de cámara.

Al terminar, puedes repetir el final, ir al menú o ver el balance de los 42 días. El balance también ofrece la repetición. La página de prueba independiente termina en un selector de escenas.

## Jugar en red

### Host de Windows y aplicación de escritorio

Extrae el ZIP privado completo y abre **Iniciar.cmd**. Cuando diga **SERVIDOR LISTO**, entra en **Dúo → Jugar online → Crear sala**. Cada código de seis caracteres identifica una sala para dos. Puedes hospedar otras partidas aunque no estés jugando. **S** muestra las salas y **Q** guarda y apaga el host. Los guardados de red y el ranking del host viven en `%LOCALAPPDATA%\Q-Express\partidas`. Conserva la pestaña de la partida para reanudar con tu credencial.

El servicio en Render sirve la web y mantiene un único enlace WebSocket cifrado con el host. El PC se autentica firmando un desafío con Ed25519. Solo se publica la clave pública. **Guarda en privado el paquete del host y su archivo anfitrion.key**. El navegador y el cliente de Windows usan la misma API de salas. La página puede servir el modo local cuando el host está apagado. No se crean salas paralelas en la nube. El ranking del PC empieza con sus datos locales.

Con la web activa, espera **WEB OFICIAL LISTA** y comparte el enlace de la sala. Para una prueba sin Render, usa la dirección de red local, o pulsa **F** en el host después de instalar Tailscale. Al habilitar Funnel se publica el juego para cualquiera con la dirección. Comparte en privado únicamente la URL HTTPS de juego y el código. Pulsa **X** para cerrar Funnel. Ver [HOST.txt](windows/HOST.txt) y [CLIENTE.txt](windows/CLIENTE.txt).

El instalador copia el juego y Node para el usuario actual. **Q-Express - Servidor** cambia el destino del cliente. El modo individual funciona localmente. En línea se usa la dirección oficial por defecto. Para actualizar los archivos locales, instala la nueva compilación.

Para desarrollo, ejecuta `npm ci`, `npm run test:host` y, con Playwright, `node pruebas/navegadorHost.cjs`. Con `QX_RELAY=1` o en Render el proceso actúa como enlace. Sin estas variables se inicia un servidor independiente. El estado de `/servicio.json` distingue la disponibilidad de la web de la conexión del anfitrión con `hostOnline`.

Para crear los dos paquetes usa `python3 windows/empaquetar.py RUTA_PRIVADA` con NSIS en el PATH. El directorio externo debe contener node.exe x64, node.LICENSE y anfitrion.key. Para rotar la clave, genera un par Ed25519 en formato PEM fuera del repositorio, reemplaza solo `tools/anfitrion.public` con la parte pública y vuelve a desplegar. Se requiere el mismo par para el host y el enlace.

El ZIP incluye el servidor Node y `render.yaml` para un solo servicio web. El HTML autónomo permite Dúo en pantalla dividida o por turnos en el mismo equipo. La red necesita abrir la dirección del servidor.

### Jugar en pareja

1. En el equipo anfitrión usa Node.js 20 o posterior. En Windows puedes abrir **Iniciar_cooperativo.cmd**. En macOS, Linux o Windows también puedes abrir una terminal en la carpeta de este archivo y ejecutar el comando siguiente. Las dependencias del juego ya están incluidas.

   ```sh
   node servidor.cjs
   ```

2. Deja abierta esa terminal. En ambos equipos abre la misma URL que aparece junto a **Red local**. Si los dos navegadores están en el mismo computador, usa [localhost](http://localhost:8080/). La dirección localhost solo lleva al propio equipo.
3. Para la campaña elige **Dúo → Jugar online → Crear sala**. Para la práctica elige **Tutorial → 2 jugadores → Jugar online → Crear sala de tutorial**. Comparte el código de seis caracteres de la sala. La segunda persona abre la misma modalidad, escribe el código y pulsa **Unirme**. También pueden usar el enlace de invitación. Usa otra ventana independiente o un perfil diferente en vez de duplicar una pestaña con una sesión activa.
4. Cada jugador pulsa **Entrar a la sucursal**, apunta al lector junto a la puerta de **Personal** y pulsa **E** una vez. Al llegar el camión, cualquiera puede recibir la orden en D1. El tiempo de atención empieza al abrir el local con el cartel.
5. Pueden coordinarse por voz con Discord. El juego no transmite el micrófono. Al terminar, detén el servidor con Ctrl+C.

Si el puerto está ocupado, usa `node servidor.cjs --port 8090`. Si juegas por red local, usa una red de confianza. Para escuchar solo en el equipo anfitrión usa `node servidor.cjs --host 127.0.0.1`. Para jugar por Internet usa el servicio web descrito más abajo. Mantén privada la carpeta de partidas.

### Controles

| Acción | Computador | Pantalla táctil |
| --- | --- | --- |
| Caminar y correr | WASD y Mayús | Joystick izquierdo, al borde para correr |
| Mirar | Clic y ratón, arrastre o flechas. Mayús + ↓ para mirar abajo | Desliza sobre la escena |
| Ver el progreso de la jornada | ↓ o clic en la Q | Toca la Q |
| Fichar, operar, tomar o soltar | Apunta al objeto y pulsa E | Botón E o acción contextual |
| Examinar un producto | I, flechas o arrastre y rueda. R alterna el envase y el contenido. F prueba juguetes | Toca la ficha, arrastra y usa los botones del visor |
| Guardar, recuperar o cambiar una lectura | B | Botón de lectura |
| Pasar página | Flechas o Re Pág y Av Pág | Flechas al pie |
| Bolsillo de juguetes | Q abre la rueda. Centro o 0 para guardar | Toca Bolsillo y luego un sector |
| Completar texto y avanzar | E o clic por separado | Toca la frase o el botón |
| Cambiar jugador en Dúo por turnos | Tab con el panel cerrado | Cambiar jugador |
| Subir o bajar la tablilla que llevas | T | Icono de tablilla o Bajar |
| Ver el celular | ↓, ↓ y Enter, o R fuera del visor de objetos | Toca Reseñas o la calificación con la estrella |
| Música | M para pausar o reanudar, Mayús + M para cambiar de pista | Pausa → Sonido |
| Consultar ayudas | H muestra u oculta la flecha y los consejos de práctica | Ojo o el retrato de Vero |
| Abrir la pausa | F1, o Esc si no hay un panel abierto | Botón de pausa |
| Salir de un panel | Esc | Cerrar o Levantarse |
| Banco y diagnóstico | F2 solo en Banco libre. F3 muestra las mediciones de escena | Banco de pruebas en modo libre |

Dentro de un PC, Tab navega por los controles. Los avisos críticos siguen visibles aunque ocultes las ayudas. La pausa detiene el reloj en solitario y en pantalla dividida. En red, el reloj continúa mientras se usa el menú.

## Continuidad y traslado

- Se guarda la campaña individual en `qx17:individual`, con una copia de cierre en `qx17:cierre`. El juego puede recuperar el turno individual de la v16 en el mismo navegador, perfil y dirección. La primera escritura de la nueva versión deja intacto el guardado anterior. Si aprobaste Vicuña en la v16, continúa desde su balance, elige una mejora o guarda los puntos de prestigio para llegar al primer día de Alameda.
- Los navegadores pueden separar el almacenamiento de archivos locales con nombres o rutas distintas. Conserva tu archivo y tu progreso anteriores. Un cambio de dominio o de computador también separa las partidas.
- La migración puede recuperar el turno anterior de `qx9:individual` si sigue disponible en la pestaña. Conserva una copia en `qx16:original`. Si solo queda el historial local válido de la edición anterior, permite recuperar el avance a partir de sus cierres individuales. Las prácticas quedan fuera. Con cero a seis cierres se sigue en el día siguiente de Cordillera. Con siete o más se conserva el historial y se entra a Mapocho 1/7. El turno antiguo en curso mantiene su plan hasta cerrarse.
- El Banco libre, el tutorial y los intentos de mejorar medalla se aíslan del guardado ordinario. Dúo por turnos usa la sesión de esa pestaña. En red la sala resuelve los movimientos, el reloj, las órdenes, los votos y las firmas. Para reconectar conserva el código y la pestaña de cada jugador. El reloj de atención puede seguir corriendo durante una desconexión.
- El servidor escribe sus salas en `partidas/` o en la carpeta de `QX_DATA`. Mantenla privada y fuera del repositorio. Una instancia con disco efímero puede perder sus salas al reiniciarse, suspenderse o desplegar una actualización. Si necesitas conservarlas, monta un volumen persistente y apunta `QX_DATA` a él.

## Fuentes y comprobación

El catálogo `dist/js/sedes16.js` define los edificios y los 42 planes. `barrio16.js` construye los módulos y compone los letreros. `semana16.js` prepara los turnos y artículos. `jornada.js` valida las acciones. `ruta16.js` dibuja la campaña y `conexion.js` gestiona la continuidad y el traslado. El servidor usa los mismos datos mediante `tools/sedes.cjs` y `tools/autoridad.cjs`. Las referencias y licencias están en `ORIGEN.md`.

Usa Node.js 22.13 o posterior con SQLite para la prueba del Worker. Python 3 genera las copias jugables y el paquete. Comprueba las sumas de los archivos antes de modificarlos.

```sh
sha256sum -c SHA256.txt
npm ci --omit=dev --no-audit --no-fund
npm test
npm run test:online
npm run test:17
npm run test:18
npm run test:19
npm run test:20
npm run portable
python3 tools/portable.py ../Q-Express_20_Libreria.html --libreria
python3 tools/empaquetar.py ../Q-Express_22_GitHub_Render.zip
```

El ZIP incluye las [fuentes de los personajes, objetos y gestos](tools/npc22/README.md). Para verificar el contenido después de extraerlo, ejecuta `sha256sum -c SHA256.txt` en la carpeta descomprimida.

La prueba `pruebas/escritorio.cjs` recorre los PC de las seis sucursales, comprueba los accesos de cada piso y valida la planilla y los datos de Intranet.

La prueba `pruebas/rotulos19.cjs` revisa la señalética y los estados del lector en las seis sucursales. La prueba `pruebas/duo20.cjs` comprueba la continuidad de las guías y el embalaje, las acciones simultáneas, los sueldos y el Prestigio compartido. La prueba `pruebas/dividida19.cjs` verifica los dos fichajes, la orden compartida, el paso de una caja entre pisos, el reloj compartido, la pausa, la reanudación, los reintentos y los votos de traslado. El módulo `dist/js/dividida19.js` mantiene una sola partida y `dist/js/controles19.js` asigna las entradas a cada cámara. Para generar la versión compacta del repositorio usa `python3 tools/portable.py Q-Express.html --compacto --audio-local` con FFmpeg.

La prueba `pruebas/libreria18.cjs` recorre las seis entradas, apunta a los estantes, comprueba el cobro, los intercambios entre jugadores y los doce juegos de lápiz. La prueba `pruebas/npc181.cjs` comprueba la geometría compartida, el saludo, el seguimiento de la mirada y la independencia entre Lía y la clienta de estilo 22 en las seis sucursales. El modelo y la postura de la librera se definen en `escena03.js`. La tienda se define en `local18.js`, `arte18.js` y `libreria18.js`. Las páginas y los ejercicios se encuentran en `lector18.js` y `retos18.js`. La copia generada con `--libreria` abre solo la visita de prueba a Cordillera. Su botón Reiniciar repone el dinero y las lecturas de prueba.

El informe histórico `pruebas/resultados17.json` recoge el recorrido automático de la versión 17. La prueba actual verifica el libre acceso a los dos pisos en las seis sucursales. Los tiempos son del simulador y suponen tiempos fijos para leer y actuar. Para obtener partidas de prueba y mediciones, ejecuta `QX_EVIDENCIA=../evidencia npm run test:17`. Los ensayos HTTP verifican las firmas, compras, traslados y reconexión con dos clientes. Las pruebas no estiman la dificultad subjetiva de una partida humana.

Los seis atlas de iluminación ya se incluyen. Si cambias la geometría estática, regenera el atlas correspondiente con Pillow, Node y g++ con OpenMP. La música del epílogo se puede reconstruir con `python3 tools/invierno.py`, NumPy, SciPy y FFmpeg con soporte para Vorbis.

```sh
QX_MAPA= sh tools/bake.sh 32 18
QX_MAPA=1 sh tools/bake.sh 29 18
QX_MAPA=2 sh tools/bake.sh 26 18
QX_MAPA=3 sh tools/bake.sh 27 18
QX_MAPA=4 sh tools/bake.sh 26 18
QX_MAPA=5 sh tools/bake.sh 24 18
npm run portable
```

El archivo `render.yaml` configura un único servicio de Node. El arranque es `npm start` y la ruta de comprobación es `/servicio.json`. El despliegue automático del archivo de configuración está desactivado.

### Prueba de pantalla dividida en Chromium

Con Playwright y Chromium instalados en el entorno de desarrollo, ejecuta `node pruebas/navegador19.cjs` para iniciar un servidor de prueba temporal, o `node pruebas/navegador19.cjs Q-Express.html` para probar el archivo autónomo. La variable opcional `QX_CHROMIUM` selecciona el ejecutable del navegador. Esta prueba comprueba la asignación de teclas y simula un control estándar. Para probar un control físico, pulsa un botón en la partida y comprueba que el encabezado de J2 cambie a «Control».
