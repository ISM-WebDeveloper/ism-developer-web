# ISM MeetFlow — Gestión de reuniones, actas y acuerdos

ISM Developer Studio SpA · Diagnóstico y propuesta comercial · 18 de diciembre de 2026

## 1. Decisión de producto

**Presentar ISM MeetFlow como un módulo de ISM-PROJECT para convertir decisiones de reunión en compromisos verificables.** La agenda abre el proceso. El valor comercial está en que, después de la sesión, el equipo puede identificar qué se decidió, a quién le corresponde actuar y de dónde salió cada tarea.

La primera oferta recomendable es **un piloto de reuniones de proyecto con actas revisadas por personas**. El código ya contiene agenda, solicitudes y un circuito de actas en prueba. Antes de venderlo para reuniones reales, hay que habilitar el origen de las notas, el acceso por funciones, el PDF privado y el seguimiento hasta el cierre de una tarea.

| Elemento | Definición comercial |
|---|---|
| Marca | **ISM MeetFlow**. Conservar ISM Meeting para reconocer el nombre de la implementación existente y sus capturas. |
| Denominación | Gestión de reuniones, actas y acuerdos (*Meeting Management*). Usar el nombre completo en la ficha. |
| Clasificación | Categoría principal de gestión de reuniones. **PMS**, *Project Management System*, para el vínculo con proyectos y acciones. **DMS**, *Document Management System*, para versiones y custodia del acta. **CRM**, *Customer Relationship Management*, para el vínculo con cliente y oportunidad. Estas siglas describen áreas relacionadas de la plataforma. |
| Comprador inicial | Jefaturas de proyectos, equipos comerciales y empresas de servicios que deben responder por decisiones tomadas con sus clientes. |
| Referencia | Agenda y actas de ISM-PROJECT. La presentación usa el caso ficticio de revisión de la portada de un sitio web, relacionado con la demostración de DocFlow. |
| Identificador propuesto | Mantener `ism-meeting` en el catálogo futuro por compatibilidad con el trabajo anterior. No se encontró una tarifa o configuración específica de MeetFlow en el cotizador revisado. |

## 2. Caso comercial y recorrido de la reunión

**Pregunta de apertura** — ¿Quién prepara la vista móvil de la portada y para cuándo?

El equipo revisa la segunda propuesta del sitio. La contraparte quiere conservar el botón de contacto en el encabezado. Falta confirmar el correo que recibirá las consultas. La reunión debe producir un acta y dos compromisos concretos. La demostración emplea nombres, textos y horarios ficticios.

| Momento | Qué sucede en el ejemplo | Evidencia o condición |
|---|---|---|
| Solicitud | La persona indica el objetivo y propone una hora. | El formulario de demostración devuelve un comprobante de solicitud pendiente. El organizador confirma la cita. |
| Agenda | ISM vincula la reunión a la oportunidad o al proyecto y revisa disponibilidad e invitados. | La agenda distingue franja libre, bloqueada, solicitada y confirmada. La solicitud y la reunión tienen estados propios. |
| Preparación del acta | El equipo clasifica la conversación en decisión, acuerdo, tarea, requerimiento, pendiente y tema rechazado. | La beta admite muestras de texto y notas ficticias. El caso propone que un responsable redacte o revise cada punto. |
| Corrección | Camila pide completar quién prepara la vista móvil y la fecha de entrega. Ana prepara la segunda versión. | Las versiones conservan las observaciones y permiten distinguir una propuesta de una decisión aceptada. |
| Aprobación interna | La persona habilitada aprueba la versión revisada. | Todos los puntos deben estar clasificados y al menos uno aceptado. La aprobación por ISM tiene alcance interno. |
| Registro selectivo | El equipo elige la tarea de preparar la vista móvil y el requerimiento de confirmar el correo. | La primera se destina a Acciones internas. El segundo pertenece a la oportunidad comercial y conserva visibilidad interna. |
| Seguimiento y entrega | El equipo consulta el acta aprobada, revisa los compromisos y comprueba cuál se completó. | El piloto debe demostrar el cierre real en el registro de destino y validar cualquier entrega al cliente por separado. |

**Diferencia con DocFlow.** En la reunión se registra el acuerdo de colocar el botón en el encabezado. Más tarde, el cliente revisa una versión de la portada en el portal. La aprobación interna del acta y la conformidad del cliente con el diseño son dos decisiones independientes. Conviene conservar sus fechas, actores y versiones por separado.

## 3. Estado técnico verificado

Se revisó [ISM-PROJECT en la revisión b04b7dd](https://github.com/ISM-WebDeveloper/ISM-PROJECT/tree/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8), que coincidía con la cabecera remota. El código y la evidencia de pruebas pertenecen a ISM. Los enlaces internos requieren acceso al repositorio.

| Área | Evidencia | Implicación para la venta |
|---|---|---|
| [Agenda y contexto](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/features/meetings/meeting-types.ts) | Título, objetivo, horario, duración, anfitrión, invitados, capacidad, cliente, oportunidad, proyecto, etapa y eventos. Existen estados programada, reprogramada, realizada y cancelada. | Mostrar coordinación y trazabilidad de reuniones. Verificar permisos y calendarios de cada empresa antes de habilitarlos. |
| [Disponibilidad](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/features/meetings/meeting-week.ts) y [solicitudes](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/features/meetings/meeting-request.ts) | Vista semanal con bloques de media hora en horario de Santiago, edición de disponibilidad e importación desde Excel. Las solicitudes pueden estar pendientes, confirmadas, rechazadas, canceladas o vencidas. | Diferenciar el tamaño del bloque de la duración de cada reunión. Ensayar horarios ocupados, cambios de hora y reprogramación. |
| [Formulario web](ISM_MEETING_M4_2.md) | El formulario funciona en la demostración local. La carpeta `reuniones/` está excluida en [.vercelignore](../.vercelignore). El 18 de diciembre [la ruta pública](https://ismdeveloper.cl/reuniones/) devolvió HTTP 404. | Usar capturas rotuladas y una llamada a evaluar el piloto. No enlazar una reserva pública hasta publicarla y validarla. |
| [Expediente](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/features/meetings/MeetingDossierPanel.tsx) | Relaciona la conferencia exacta con la revisión de la reunión, procedencia, consentimientos y referencias a transcripción, grabación o notas. | Comprobar la autorización por fuente. Una referencia almacenada por sí sola no acredita que se haya importado su contenido. |
| [Acta y acuerdos](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/features/meetings/MeetingMinutesPanel.tsx) | Clasificación, autoría, estados de revisión, responsable, fecha, comentario, versiones, aprobación interna, correcciones e historial. El editor contempla hasta 40 puntos. | Mostrarlo como beta con datos de ensayo. No ofrecer transcripción ni extracción automática desde reuniones reales como capacidad disponible. |
| [Reglas del acta](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/supabase/migrations/20261209004835_ism_meeting_minutes.sql) | La función de acceso exige administrador anfitrión, reunión realizada, versión correspondiente y datos de prueba. Hay un permiso específico para aprobar. La conferencia es sintética y los dominios son de ensayo. | Para un piloto real se necesita implementar una vía autorizada para sesiones ordinarias. Activar una opción visual sería insuficiente. |
| [PDF y distribución](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/supabase/functions/ism-meeting-minutes/index.ts) | El generador distingue los entornos local y de pruebas. El envío de ensayo usa un buzón local. La beta privada documenta la descarga autorizada del PDF. | Validar el generador en el entorno de destino. La publicación externa y el envío a participantes requieren reglas de acceso y destinatarios propios. |

**Despliegue observado el 18 de diciembre.** Los metadatos del proyecto activo de Supabase mostraron las 16 migraciones de Meeting del repositorio, incluidas las de expedientes y actas. Entre las 11 funciones desplegadas aparecían `ism-meeting-public` e `ism-meeting-calendar` activas. No figuraba `ism-meeting-minutes`. El proyecto separado de preproducción figuraba inactivo. Estos datos confirman la presencia de parte de la infraestructura y explican por qué conviene preparar una demostración aislada. No se probó una sesión autenticada en producción ni se modificó el estado de los entornos.

La interfaz también condiciona la visibilidad del expediente y del acta a `VITE_ISM_MEETING_DOSSIER` y `VITE_ISM_MEETING_MINUTES`. Revisar el despliegue, las reglas de acceso, la función y sus fuentes como una unidad antes de ofrecer un uso real.

## 4. Qué ocurre con cada punto del acta

| Tipo de punto | Tratamiento observado |
|---|---|
| Objetivo, asistente, tema, decisión, pendiente y próxima reunión | Se conservan como contexto del acta. Identificar una próxima reunión en el texto no crea una cita. |
| Acuerdo o tarea aceptados | Se pueden seleccionar para registrar una acción interna vinculada al proyecto o a la oportunidad válida. La acción conserva la referencia a la reunión, el acta, la versión y el punto. |
| Requerimiento aceptado | Se registra como requerimiento interno cuando hay una oportunidad válida. Definir por separado una eventual solicitud al cliente. |
| Punto rechazado | Se conserva en la revisión y queda fuera de la selección de compromisos. |
| Punto aún propuesto | Requiere que el revisor acepte o rechace su incorporación antes de aprobar el acta. |

Asignar responsable y fecha a las tareas es una **regla recomendada para el piloto**. Los campos admiten valores vacíos en el modelo revisado. Tampoco debe darse por hecho que el requerimiento comercial reciba los mismos campos que una acción. Tras una corrección, revisar si los compromisos ya enviados requieren ajustes en su destino. El registro identifica los puntos previamente transferidos para evitar altas repetidas.

## 5. Evidencia de las pruebas

### Revisión del 18 de diciembre

- **59 de 59 pruebas** de ISM-PROJECT en once archivos de Meeting. Cubren, entre otras áreas, agenda, disponibilidad, navegación, solicitud, Excel, correo y adaptadores de calendario y transcripción. Son pruebas de software. No certifican una cuenta de proveedor en servicio.
- **13 de 13 pruebas** del formulario del sitio con Chromium y un servicio simulado. Se probaron los tres motivos de reunión, confirmación pendiente, correcciones, errores, reintentos, pérdida de franja y vistas de 320, 390, 768 y 1440 píxeles. Se utilizó un adaptador temporal para apuntar al Chromium instalado, sin modificar el repositorio.
- **Pantallas del acta con datos ficticios.** Se montaron los componentes de la agenda y del acta en una vista local, con respuestas de servidor simuladas. Se verificaron la edición de un punto, el historial, la confirmación de aprobación y la selección explícita de dos de tres compromisos posibles. El servicio de prueba recibió solo los dos identificadores elegidos. Los demás tipos y el punto rechazado no aparecieron en la selección.
- **Controles de la interfaz.** La revisión anterior, el usuario sin facultad de aprobar y la fuente revocada no ofrecieron registrar compromisos. En 390 píxeles la vista de acta probada no presentó desbordamiento horizontal. La autorización en el servidor queda por revalidar con cuentas de ensayo.
- **Comprobación del archivo anterior.** El SHA-256 del PDF sintético guardado en el equipo coincide con el registrado en el informe de cierre. Los resultados guardados antes y después del reinicio documentado conservan el identificador del acta, el PDF y las dos transferencias. Esta revisión comparó evidencias existentes, sin repetir la restauración.

### Antecedentes de diciembre

El [ensayo local de actas y compromisos](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/Integracion%20ISM%20Meeting/34_CIERRE_04_ACTAS_ACUERDOS_Y_TAREAS.md) registra una versión 3 aprobada y archivada, un PDF privado, un correo capturado en Mailpit, una tarea y un requerimiento. Un reintento devolvió los mismos identificadores. La aprobación por sí sola dejó vacíos los registros de envíos y transferencias.

La [beta privada del 9 de diciembre](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/Integracion%20ISM%20Meeting/40_BETA_ONLINE_ISM_MEETING.md) documentó una agenda con datos ficticios, rechazo de una colisión, reprogramación y cancelación. También se comprobó por API el acta con referencias sintéticas, su aprobación, un PDF privado y una tarea. La beta tenía restricciones de acceso. La prueba de la integración real con Google y la entrega a clientes quedaron pendientes.

**Para la presentación.** La portada del sitio web es el caso ilustrativo creado para esta revisión. El PDF de la diapositiva 10 pertenece al ensayo anterior de levantamiento. La presentación identifica ambos ejemplos de manera independiente. No se contactó a terceros, no se enviaron invitaciones ni se capturó una conversación real.

## 6. Implantación recomendada

| Etapa | Trabajo propuesto | Prueba de aceptación |
|---|---|---|
| 0. Preparar el entorno | Disponer de un entorno aislado y revisar permisos, acceso al expediente, fuentes y generación del PDF. Mantener las restricciones de los datos de ensayo. | Un anfitrión autorizado puede ver la reunión correcta. Otro usuario no puede abrir el acta ni descargar su PDF. Dos sesiones diferentes conservan expedientes independientes. |
| 1. Reunión y acta manual | Implementar un origen de notas manuales autorizado para una reunión ordinaria, con responsable, procedencia e historial. Evitar depender de grabación o IA para el primer piloto. | Un revisor pide un cambio, se conserva la versión anterior y se aprueba la nueva. La aprobación no genera envíos ni tareas automáticamente. |
| 2. Compromisos | Vincular una oportunidad y un proyecto de prueba. Seleccionar una tarea y un requerimiento. Verificar responsable y plazo antes del registro. | Repetir el alta no duplica los destinos. El responsable cierra la tarea, conserva la referencia al acta y puede identificar qué cambió si se abre una corrección. |
| 3. Expediente documental | Habilitar la emisión privada y enlazar la versión aprobada desde DocFlow, manteniendo permisos, fechas, procedencia y política de conservación. | El equipo recupera la versión exacta. El cliente solo ve material expresamente publicado para su cuenta. Revocar una fuente impide usos nuevos no autorizados. |
| 4. Ampliaciones | Evaluar por separado formulario público, avisos, calendario, videollamada, transcripción, asistencia con IA y distribución externa. | Probar por proveedor la autorización, el fallo y el reintento. Para la agenda pública, validar dominio, privacidad, disponibilidad real, protección del formulario y confirmación de la solicitud. |

### Relación con los demás módulos

- **BookingFlow** cubre la reserva de una hora para un servicio. Si el cliente solo necesita gestionar disponibilidad y citas, empezar por ese módulo. La sincronización entre agendas debe probarse antes de prometer disponibilidad compartida.
- **MeetFlow** organiza la reunión y conserva sus decisiones, revisiones y compromisos. Su alcance inicial termina al comprobar que el trabajo llegó al destino correcto.
- **ISM-PROJECT** mantiene el vínculo con la venta y la ejecución. Sus acciones permiten asignar y seguir el trabajo del proyecto. Para confirmar la utilidad del piloto, seguir al menos una tarea hasta su cierre.
- **DocFlow** podría enlazar el acta aprobada al expediente y gestionar el acceso documental. La integración transversal requiere implementación. Si una petición altera el precio o alcance, evaluar su derivación a **QuoteFlow** antes de asumirla como trabajo contratado.

## 7. Guía comercial

**Titular para la ficha** — ¿Qué se acordó y quién se hace cargo?

**Texto sugerido** — Organiza reuniones de proyecto, revisa el acta con tu equipo y convierte los acuerdos seleccionados en tareas con responsable y fecha. Sigue cada compromiso desde la conversación que lo originó.

**Estado y llamada a la acción** — «Piloto en ISM-PROJECT» y «Evaluar mi proceso de reuniones». Mostrar una captura del acta y otra del registro de compromisos. Mantener el enlace de reserva fuera de la ficha mientras no exista una ruta pública validada.

**Preguntas para la venta**

1. ¿En qué reuniones se pierden acuerdos y quién responde hoy por su seguimiento?
2. ¿Quién prepara el acta y quién puede aprobarla? ¿El cliente debe validarla o solo recibir una copia?
3. ¿En qué sistema trabajan los responsables después de la reunión?
4. ¿Cuántas reuniones, organizadores, revisores e invitados hay al mes?
5. ¿Bastan notas manuales o se necesitan videollamadas, grabaciones, transcripción o asistencia con IA?
6. ¿Qué documentos deben conservarse, por cuánto tiempo y quién puede consultarlos?

**Cotización en UF.** Separar configuración del piloto, continuidad mensual y costos externos. Dimensionar por organizadores, sesiones, volumen de actas, reglas de revisión, migraciones e integraciones. Si se plantea transcripción, evaluar duración de audio, proveedor, almacenamiento, autorización y costo de procesamiento. No hay una tarifa aprobada para esta ficha.

**Indicadores propuestos.** Medir el tiempo entre la reunión y la aprobación, la proporción de acciones con responsable y fecha, los compromisos vencidos, la cantidad de registros duplicados y el porcentaje de tareas cerradas dentro del plazo. Registrar una línea base antes de comprometer mejoras.

**Cierre de la demostración** — «Tomemos una reunión reciente y reconstruyamos una decisión. Si podemos encontrar el acta, identificar al responsable y comprobar cuándo cerró la tarea, tendremos una base para ampliar el piloto».

[Catálogo maestro](CATALOGO_MAESTRO_ISM_FASE_01.md) · [Hoja de ruta](ROADMAP_EVOLUCION_COMERCIAL_ISM.md) · [DocFlow](ISM_DOCFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) · [BookingFlow](ISM_BOOKINGFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) · [ISM-PROJECT](ISM_PROJECT_ANALISIS_Y_OFERTA_COMERCIAL.md)
