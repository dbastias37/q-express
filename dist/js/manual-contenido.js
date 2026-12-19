// Cada capítulo ocupa un pliego. El índice, los folios y las remisiones se generan juntos.
// [E] hace referencia a una acción del perfil elegido, nunca a una columna ni a un canal.
QX.capitulosManual=function(){
 'use strict';
 const hoja=(titulo,figura,pasos,nota)=>({titulo,figura,pasos,nota});
 const foto=(nombre,persona,pie)=>({nombre,persona,pie});
 const balanza=QX.numero(4),sede=QX.local.nombre;
 const pesaje=QX.local.envios.includes(6)?' La '+QX.numero(6)+' también tiene balanza propia.':'';
 return [
 ['Primeros pasos','Campaña y práctica',
  hoja('Tu primer turno',foto('fachada',2,'Sucursal Cordillera'),[
    'En el menú principal elige **Campaña → Cordillera → Iniciar campaña**. Ajusta la dificultad, el reloj y las incidencias antes de entrar.',
    'Crea a tu operador. Elige nombre, uniforme y rasgos, revisa el personaje y confirma. Vero te dará la bienvenida.',
    'Cada día recibes el camión, ordenas la bodega, abres al público y despachas los envíos. Al final, firma tu salida en Personal.'
  ],'¿Primera vez? Elige **Medio tiempo** para tener más margen al atender.'),
  hoja('Practica con Vero','practica',[
    'En **Tutorial** elige **1 jugador** o **2 jugadores**. Sigue la flecha de Vero sin preocuparte del reloj ni del saldo de campaña.',
    'En la práctica individual puedes entregar una caja directamente desde A. Revisa la fila **Directo** en el PC. Al final usa el interruptor de Personal que te indica Vero.',
    'En **Banco libre** elige sucursal y día. **Probar jornada** ensaya el turno. **Recorrido libre** te deja explorar sin clientes.'
  ],'En campaña guarda **todas** las llegadas en L. Para abrir o cerrar usa el cartel de la puerta.')],
 ['Controles','Movimiento y acciones',
  hoja('Toma el control','controles',[
    'Acércate y centra la mira en lo que quieres usar. Lee el verbo que aparece junto a [E] antes de pulsar. La misma acción recoge, coloca o entrega.',
    'Si no aparece el aviso, da un paso más y apunta al objeto. Si necesitas la mano libre, mira al suelo y espera **Dejar en el piso**.',
    '**En el celular** mueve el joystick izquierdo con un pulgar y desliza el otro para mirar. Lleva el joystick al borde para correr. Toca **E** o el aviso.'
  ],'En la barra del manual puedes cambiar el perfil para ver tus teclas o los botones del mando.'),
  hoja('Tus atajos','atajos',[
    'Con las manos libres, mantén la **rueda del mouse** o **R3**. Apunta con el mouse o el stick derecho y suelta para saludar, señalar o reaccionar.',
    'En **Configuración → Controles** regula la sensibilidad. En **Asignar teclas**, elige perfil y acción, y pulsa la nueva tecla o botón.',
    'Si ya lo usabas en ese perfil, ambas acciones intercambian sus botones. Los cambios se guardan en este dispositivo.'
  ],'En los menús usa las flechas y Enter o la cruceta y A. Para volver pulsa Esc o el botón B.')],
 ['En equipo','Dúo y jornada',
  hoja('Dos operadores',foto('ventanillas',1,'Atención en dúo'),[
    '**Dúo → Pantalla dividida**. J1 usa el mouse y J2 el teclado o un mando. [F6] invierte los lados. En celular cada uno toca su mitad.',
    '**Jugar online → Crear sala**. Comparte el enlace o el código de seis caracteres. La otra persona elige **Unirme**. Pulsen **Entrar** y fichen los dos.',
    '**Por turnos**. Cierra los paneles y pulsa [Tab] o toca **Cambiar jugador**. Cada uno conserva lo que lleva y puede continuar el trabajo del otro.'
  ],'Apunta a tu compañero y pulsa [E] para recibir lo que lleva. Si lleva una caja y la tablilla, usa [Shift]+[E] para tomar la tablilla.'),
  hoja('Lee la jornada','hud',[
    'Toca la **Q** o pulsa [Jornada] para ver el avance y la fila. Confirma **Jornada** para abrir la bitácora con el consejo actual. Baja otra vez para elegir **Reseñas**.',
    'Pulsa [H] o toca el ojo para alternar las pistas. ¿Falta la flecha? Revisa **Pausa → Interfaz → Esconder ayudas** y elige **No**.',
    'En **Tamaño del HUD**, ajusta cada sección con la vista previa y elige **Guardar y volver**. **Sonido** cambia la canción y los volúmenes.'
  ],'Abre Pausa con [F1], Start o el botón en pantalla. En línea la jornada continúa. Para reiniciar, los dos deben pulsar OK.')],
 ['En equipo','Pases y cuidado de cajas',
  hoja('Lanzar y recibir',foto('retiro',2,'Apunta al pecho de tu compañero'),[
    'Apunta con la caja en **ambas manos**. Mantén [E] para cargar y suelta para lanzar. La barra amarilla se vuelve **verde al 100 %**. Un toque corto conserva la acción habitual.',
    'Las cajas pesadas llegan menos lejos. Cada lanzamiento consume de **0,4 a 2 puntos de energía** según la fuerza. En espacios cortos pásala de mano en mano.',
    'Para recibir, deja las manos libres, mira la caja y pulsa [E] justo antes de que llegue. Si fallas, puede golpearte. Un golpe en la cara te aturde.'
  ],'El estrés acorta el tiempo para atrapar. Si además te queda poca energía, la caja puede resbalarse al caminar. Descansa antes de seguir.'),
  hoja('Cuida el pedido','embalar',[
    'Cada caída resta parte del **100 %**. El cartón normal aguanta **15 golpes** y el marcado en rojo como **FRÁGIL** solo **2**. Apoyar la caja con un toque de [E] conserva su estado.',
    'Con **65 % o menos**, lleva la caja al mesón de Envíos. Apunta al cajón bajo el PC y pulsa [E]. Apunta al rollo de la derecha y pulsa [E] otra vez.',
    'La cinta recupera **13 puntos** una sola vez. Las abolladuras y los parches quedan a la vista.'
  ],'Entregar o despachar una caja al 65 % o menos cuesta prestigio y deja una reseña de una estrella. Revisa el estado antes de entregarla.')],
 ['Recepción','Entrada y camión',
  hoja('Marca tu entrada',foto('personal',4,'Lector de Personal'),[
    'Busca la puerta rotulada **Personal**, junto al mesón. Apunta al lector de huella y pulsa [E]. En dúo cada operador debe marcar.',
    'A las **07:00** entra el camión. Mientras maniobra, ubica **Documentos · D1** en el extremo del mesón de abajo.',
    'Cuando suene la bocina, apunta al soporte D1 y pulsa [E] en **Recibir orden y tablilla**. Aquí empieza el registro de la carga.'
  ],'¿El camión no llega? Comprueba que nadie siga sin fichar y espera a que termine la maniobra.'),
  hoja('La orden del chofer',foto('camion',0,'Andén de carga'),[
    'El chofer trae la **guía de despacho** con los códigos, pesos y canales B del lote. La orden de D1 también crea las filas del inventario en los PC.',
    'Lleva la tablilla en la izquierda. Pulsa [T] para leerla y otra vez para bajarla. Así puedes trabajar con la derecha. En móvil toca **Tablilla**.',
    'Lee el canal del primer bulto y sube a **Despacho**. Pide las cajas por los canales del segundo piso.'
  ],'El camión se queda en el andén para llevarse los envíos del día. La firma de la mañana y la salida del camión son trámites distintos.')],
 ['Bodega','Canales y escalera',
  hoja('Sigue el recorrido',foto('canalb',3,'Despacho · Piso 2'),[
    '**B comunica con el camión**. Con la mano libre, apunta al B de la guía y pulsa [E] para pedir una caja. Espera y pulsa [E] para tomarla.',
    '**A comunica ambos pisos**. Deja la caja con [E] en cualquier A libre. Baja y retírala del mismo número. Si usaste A2, búscala en A2.',
    '**L es Llegadas**. Guarda el bulto con [E] en una repisa libre y recuerda cuál usaste primero. Repite con cada código de la orden.'
  ],'¿Todos los A ocupados? Baja a despejar sus salidas. Revisa la guía por si queda una segunda tanda.'),
  hoja('¿Por qué no subo?','ruta',[
    'Después de varios robos, Gerencia instaló una **cámara en la escalera**. Si llevas una caja, te bloquea el paso para mantener el registro entre el camión y la bodega.',
    'Deja el bulto en un canal A y cruza sin caja. Puedes llevar la tablilla. Al otro lado recupera el bulto en el mismo canal.',
    'Para despachar haz el trayecto inverso. Usa **S · Salidas** si necesitas dejar un envío listo mientras atiendes a otra persona.'
  ],'Recuerda la diferencia. **A** cambia de piso. **B** conecta con el camión y depende de la ciudad.')],
 ['Documentos','Tablilla y firma',
  hoja('Revisa la guía','guia',[
    'Pulsa [T]. Compara el código y el peso de cada caja con su fila. Selecciona la casilla con un toque, clic o flechas y [E]. Vuelve a elegirla para borrar la marca.',
    'Marca **Conforme** si coincide y **Revisar** si el rótulo es dudoso. Usa **Falta** solo ante un faltante de origen confirmado.',
    'Hay seis filas por hoja. Usa la rueda, Re Pág y Av Pág o los controles del pie. En **Anexo** verás diferencias y tareas de cierre.'
  ],'¿La etiqueta no corresponde? Revisa el sello de origen y corrige el rótulo en D1 antes de entregar la lista.'),
  hoja('Entrega al chofer',foto('entrega',null,'Documentos · D1'),[
    'Cuando termine la descarga y todas las filas estén resueltas, baja la tablilla con [T] y acércate a su soporte en **D1**.',
    'Pulsa [E] y elige **Entregar lista**. El chofer recibe la tablilla completa y firma el acuse. **Devolver tablilla** solo la deja en el soporte.',
    'Si debes corregir una marca, retira la tablilla en D1, modifica la fila y vuelve a presentarla con **Actualizar lista**.'
  ],'Con el acuse ya puedes enviar la planilla del PC. El chofer conserva la lista mientras abres al público.')],
 ['Apertura','Inventario y cartel',
  hoja('Registra el lote','excel',[
    'Usa [E] en cualquier PC. En una ventanilla abre **Inicio → Inventario de Despacho**. En el piso superior se abre directamente.',
    'Busca el código de la guía. En **D · Registro** selecciona la primera repisa que muestra **E · Recepción**, aunque la caja ya se haya movido. Repite en cada fila.',
    'Usa **Pendientes** para saltar a un vacío o error. **Guardar** deja un borrador. Con el acuse, pulsa **Enviar inventario**.'
  ],'¿Hay diferencias? Corrige en D1 o en la columna D y elige **Reenviar inventario**. Espera el estado **Conciliado**.'),
  hoja('Abre al público',foto('cartel',4,'Puerta de entrada'),[
    'Antes de abrir, confirma las tres condiciones. Todas las llegadas están en **L**, la lista quedó firmada en **D1** y el inventario dice **Conciliado**.',
    'Sal del PC. Cruza por **Personal** hacia la entrada y quédate dentro del local. Con la mano libre, apunta al cartel y pulsa [E] en **Girar cartel · Abrir**.',
    'La cara **ABIERTO** debe mirar hacia la calle. En ese momento empieza el tiempo de atención. Vuelve al mesón y revisa los turnos.'
  ],'Aprovecha la mañana con la puerta cerrada para ordenar la bodega. Revisa que las salidas de A estén libres.')],
 ['Atención','Turnos y retiros',
  hoja('Llama al siguiente','puestos',[
    'Lee los letreros. Los números cambian con la sucursal. Abre el PC de la ventanilla correcta y entra en **Inicio → Atención y guías**.',
    'Pulsa **Llamar siguiente** y espera a que la persona llegue a tu puesto. Si no hay turnos, mira si la fila es de envíos o de retiros.',
    'El turnero muestra **En espera** sin asignar. **Llamando** parpadea en rojo. En verde verás **En curso** y luego **Atendido**.'
  ],'Solo los PC de las ventanillas permiten llamar clientes. Arriba puedes consultar el inventario y la Intranet.'),
  hoja('Entrega un retiro',foto('llegadas',0,'L · Llegadas'),[
    'Cuando el cliente llegue, abre su boleta. Lee **Código de caja** y **Primera repisa**. Confirma **Boleta leída**. Usa **Ver boleta** si quieres volver a mirarla.',
    'Busca la repisa indicada en L. Compara el código completo antes de tomar la caja con [E]. Si la moviste, revisa los demás huecos.',
    'Vuelve a la misma ventanilla. Apunta al cliente y pulsa [E] para entregarle la caja. Verifica que su turno quede atendido.'
  ],'Dos clientes pueden tener el mismo apellido. El turno identifica a la persona y el código identifica su caja.')],
 ['Envíos','Recepción y embalaje',
  hoja('Recibe un envío',foto('cliente',3,'Mesón de envíos'),[
    'En **Envíos**, llama al siguiente turno. Espera a la persona con la mano libre. Lee el destino y el peso declarado.',
    'Si trae una caja lista, elige **Recibir caja**. Puedes pasar directamente al pesaje. Para un objeto suelto elige **Sí, lo embalamos**.',
    'Busca el cajón bajo el PC del turno. Pulsa [E] para abrirlo. Toma el cartón del lado izquierdo y ponlo en el tapete del mesón con [E].'
  ],'Recuerda el número de este PC. Volverás aquí para verificar el peso, imprimir la etiqueta y emitir el recibo.'),
  hoja('Arma el paquete','embalar',[
    'Con [E] toma un objeto y vuelve a pulsar [E] sobre la caja para guardarlo. Repite hasta que estén todas las piezas del pedido.',
    'Abre el cajón otra vez y toma el dosificador del centro. Apunta al interior y mantén [E] hasta llenar al **100 % de plumavit**. Suelta para hacer una pausa.',
    'Espera a que termine el relleno. Cierra las solapas con [E], saca la cinta de la derecha y sella la unión con [E]. Recoge la caja cuando termine la animación.'
  ],'Si la caja no se cierra, revisa el conteo de objetos y el nivel de relleno. Abre el cajón cada vez que necesites otro material.')],
 ['Despacho','Peso, etiqueta y recibo',
  hoja('Pesa y valida',foto('balanza',0,'Balanza del mesón'),[
    'Pon la caja con [E] en la balanza indicada. En **'+sede+'** la principal está en la **'+balanza+'**.'+pesaje+' Espera a que el peso esté **Estable**.',
    'Vuelve al PC donde llamaste. Si el peso declarado es igual al medido, pulsa **Coincide**. Si difiere, pulsa **Corregir**.',
    'Elige el centro B del destino. Compara la referencia de la guía con el comprobante. Si son distintas, pulsa **Corregir referencia** antes de **Imprimir etiqueta**.'
  ],'La etiqueta viaja con la caja. El recibo se entrega en la ventanilla. Ambos se preparan en el PC del turno.'),
  hoja('Pega la etiqueta',foto('impresora',null,'Bandeja de impresión'),[
    'Espera a que salga la guía. Tómala con [E] en la bandeja a la izquierda del PC. Apunta a la caja del mismo código y pulsa [E] para pegarla.',
    'Deja la caja sobre la balanza. En el PC del turno pulsa **Emitir recibo**. Vuelve a la ventanilla y entrégalo con [E] a la persona que espera.',
    'Ahora toma el paquete etiquetado. Llévalo a un A libre o déjalo en **S · Salidas** hasta que puedas subirlo al camión.'
  ],'¿Impresora ocupada? Busca la etiqueta anterior en la bandeja y pégala antes de imprimir otra.')],
 ['Fin del turno','Carga y cierre',
  hoja('Carga el camión',foto('canales',0,'Canales de despacho'),[
    'Pon el envío en **A** abajo. Sube sin caja, retírala del mismo A y mira el destino de la etiqueta. Apunta al B correcto y pulsa [E].',
    'Espera la confirmación de carga. Para Santiago, por ejemplo, puedes subir por A1, recoger en A1 y despachar por **B2**.',
    'Revisa las repisas **S**, los dos extremos de A y el Anexo de D1. Resuelve las referencias pendientes antes de liberar el camión.'
  ],'**B1** Valparaíso  ·  **B2** Santiago  ·  **B3** Concepción. El destino de cada paquete decide el canal.'),
  hoja('Firma tu salida',foto('noche',4,'Cierre de sucursal'),[
    'Después del último cliente, entren todos y despejen las puertas. Desde dentro pulsa [E] en **Girar cartel · Cerrar**. Puedes completar la carga con el local cerrado.',
    'Con la tablilla en D1, sin tareas ni paquetes en tránsito, pulsa [E] en **Liberar camión**. Espera a que salga del andén.',
    'En **Personal**, comprueba que el lector indique **SALIDA** y pulsa [E]. En dúo firman los dos. Lee el balance antes de pasar al día siguiente.'
  ],'Atiende a todas las personas antes de que se agote el reloj. Si queda público pendiente, pierdes la jornada.')],
 ['Progreso','Prestigio y reseñas',
  hoja('Gana Prestigio','prestigio',[
    'Cada retiro entregado y cada envío cargado al camión suman **20 puntos** para la sucursal. Emitir el recibo todavía deja la carga pendiente.',
    'Un código mal registrado descuenta **10 puntos**. Compara la lista y la primera repisa antes de enviar la planilla. El HUD anticipa el total y la firma acredita el saldo.',
    'En el balance, elige una mejora para mañana o guarda los puntos. En dúo voten por la misma opción.'
  ],'La **Luz de ubicación** señala la repisa de un retiro. La **Mesa de preparación** deja dos espacios para adelantar pedidos.'),
  hoja('Tu evaluación','medalla',[
    'Después de llamar a un turno, atiéndelo pronto. El verde indica que vas a tiempo. En naranjo y rojo pierdes rendimiento y pueden empeorar las reseñas.',
    'Abre **Reseñas** con [R] fuera del tutorial. La nota considera las últimas ocho opiniones. Mantén las cajas fuera del paso de los clientes.',
    'Consulta **Ver movimientos y jornadas anteriores** en el balance. En solitario puedes repetir para mejorar la medalla. Se conserva la mejor.'
  ],'Avanzas al completar siete días por sucursal. Las seis sucursales suman **42 jornadas**, aunque llegues antes a cinco estrellas.')],
 ['Equipamiento','Intranet y mejoras',
  hoja('Pide por Intranet',foto('inicio',null,'Inicio · Intranet'),[
    'Tras fichar, abre el PC con [E], incluso con una caja en las manos. Pulsa **Inicio → Intranet**. En **Operador** escribe tu nombre y en **Clave** el nombre de esta sucursal, **'+sede+'**.',
    'Pulsa **Ingresar → Mejoras**. Revisa el costo en Prestigio y dónde irá el equipo. Selecciona **Pedir → Confirmar pedido**.',
    'Anota el código **M** y el canal B asignado. Al día siguiente toma la orden en D1, pide la caja por ese B y bájala por A.'
  ],'Usa [F8] para abrir Intranet desde el PC. Tu sueldo de $4.500 y el bono de $1.000 por trámite son para la calle. En dúo se reparten por mitades.'),
  hoja('Instala el equipo','equipo',[
    'En bodega, con la caja M en mano, pulsa [E] para abrir el plano. Apunta al área azul despejada y pulsa [E] para instalar. [Shift]+[E] cierra el plano.',
    'La **balanza** va en un mesón libre. El **locker** va junto al baño. Usa [E] para registrar una puerta y guardar hasta **4 compras por repisa**. [Shift]+[E] cambia el permiso.',
    'Instala el **robot** junto a la escalera. Pulsa [E] para que ordene las llegadas de A en L o para detenerlo. [Shift]+[E] lo manda a cargar.'
  ],'Si el plano aparece en rojo, despeja la zona. También puedes dar órdenes al robot desde la Intranet.')],
 ['Bienestar','Compras y descanso',
  hoja('Cruza la calle',foto('calle',4,'Comercio del barrio'),[
    'Cruza por el paso de cebra. **OCHO** vende comida, **Dopamine Maxxing** ofrece juguetes y **Para el que lee** tiene libros y pasatiempos.',
    'Pulsa [I] para comparar precio, efecto y duración. Usa [E] para comprar comida o juguetes. Confirma las lecturas en su ficha.',
    'Lleva una compra en cada mano. Cambia de mano con [B]. Aparta la vista del estante y usa [E] para consumir la de la derecha. Bota el envase con [E] en el basurero.'
  ],'Con estrés alto o poca energía caminas más lento. Una compra pequeña puede bajar el estrés y recuperar energía.'),
  hoja('Haz una pausa',foto('libreria',null,'Para el que lee'),[
    'En la ficha de un juguete usa [F] para probarlo gratis. Al comprarlo, úsalo con [E]. Con [Q] abres el bolsillo y en el centro lo guardas.',
    'Revisa **Próximo beneficio**. Cada uso desgasta el juguete aunque siga la cuenta.',
    'Abre el manga con [E] y vuelve a pulsar para leer. Cambia de hoja con las flechas. Cierra con Esc y guarda con [B]. En pasatiempos, resuelve cada hoja para aliviar estrés.'
  ],'En la práctica individual, elige una muestra en OCHO y otra en Dopamine Maxxing para continuar. Leer es opcional.')],
 ['Incidencias','Rótulos y reclamos',
  hoja('Un rótulo distinto',foto('canala',0,'Control de llegadas'),[
    '¿El código de una llegada difiere de la orden? Marca **Revisar** en la tablilla. Deja la caja en L y apunta a la etiqueta con la mano libre.',
    'Pulsa [E] para ampliar el **sello de origen**. Busca el código que coincide con la orden. En D1 selecciona **Imprimir** para ese código.',
    'Vuelve al mismo bulto y pega el rótulo con [E]. Verifica que la fila quede **Conforme** antes de entregar la lista al chofer.'
  ],'Usa el sello para identificar la caja. Una etiqueta mal impresa no significa que falte el paquete.'),
  hoja('Una guía con error','referencia',[
    'En un envío compara las dos referencias del PC. Si no coinciden y aún no imprimes, elige **Corregir referencia** en el PC que recibió ese paquete.',
    'Si ya imprimiste, espera a que el paquete esté cargado. Vuelve a D1 y elige **Rectificar referencia** antes de liberar el camión.',
    '¿El camión ya salió? Durante la preparación del día siguiente busca **Responder con comprobante** en D1. El día 7 también puedes hacerlo en el resumen.'
  ],'Revisa el **Anexo** de la tablilla antes del cierre para detectar trámites pendientes.')],
 ['Emergencias','Corte de luz',
  hoja('Busca los tableros',foto('fusibles',null,'Despacho · Junto a B3'),[
    'Cuando se corte la luz, ubica los dos tableros. Uno está en **Bodega**, junto al lugar del locker, y el otro en **Despacho**, junto a **B3**. Abre con [E].',
    'Parte del **10** de la izquierda. Lee las cifras sobre las luces en orden. Elige el color con las flechas y pulsa [E] para tomar y otra vez para colocar.',
    'Mira **ACTUAL** y **PREVIA**. Si el resultado te aleja de la meta, pulsa ↑ para elegir la ranura y [E] para retirar la pieza. Baja con ↓ para volver a elegir.'
  ],'Tienes **2:45** para los dos pisos. En **Pausa** o al perder, elige **Reiniciar punto de control (tablero)** para repetir el reto sin perder el trabajo anterior al corte.'),
  hoja('Devuelve la luz','fusibles',[
    'En Cordillera solo sumas o restas. Desde Vicuña también puedes multiplicar. Llena las **2 o 3 ranuras** hasta igualar **META**. Baja la palanca con [E] y repite en el otro piso.',
    'En solitario la primera palanca queda trabada mientras vas al otro piso. En **Por turnos** cambia de operador con [Tab] al salir del panel.',
    'En dúo simultáneo, preparen un tablero cada uno. Cuando ambos estén listos, cuenten hasta tres y bajen las palancas con menos de **1,5 segundos** de diferencia.'
  ],'Cuando vuelva la luz, los computadores tardan cerca de un minuto en reiniciarse. Aprovecha para ordenar la bodega.')]
 ];
};
