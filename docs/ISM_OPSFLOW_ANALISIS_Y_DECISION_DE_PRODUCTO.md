# ISM OpsFlow — Evaluación de producto y arquitectura

ISM Developer Studio SpA · 18 de diciembre de 2026 · Documento de decisión interna · Evaluación interna fuera del catálogo comercial

## 1. Decisión recomendada

**Conservar OpsFlow como nombre de una capacidad transversal de coordinación. Empezar con la bandeja de acciones de ISM-PROJECT y posponer tanto la venta de una aplicación aparte como la construcción de un motor general.**

La promesa útil para el cliente es saber **qué trabajo está pendiente, quién lo debe atender, cuándo vence y dónde se resuelve**. Es posible probar ese valor en dos recorridos existentes antes de diseñar un producto nuevo.

- **ISM Gestión Control** mantiene la administración de productos, versiones e instalaciones de ISM. El mismo repositorio conserva la base operativa original y las migraciones compartidas con Boutique.
- **StockFlow** conserva las reglas de bodega, movimientos, herramientas y mantenciones. Ese código es el candidato natural para su evolución.
- **ISM-PROJECT** aporta la primera bandeja, los responsables, las etapas y el seguimiento de acciones. El piloto empezaría dentro de esta plataforma.
- **OpsFlow** identificaría el pendiente y su procedencia, coordinaría asignación, vencimiento, avisos e historial y abriría el registro en el sistema que tiene autoridad para resolverlo.

**Decisión comercial.** Integrar el seguimiento en las ofertas que ya lo incluyen. OpsFlow queda como referencia del estudio interno, sin ficha, tarifa ni presentación de venta propias. Las pruebas propuestas se refieren a una mejora técnica de ISM-PROJECT.

## 2. Qué revela el proyecto original

### De bodega a administración de productos

| Evidencia | Hallazgo | Consecuencia |
|---|---|---|
| [CipSuizcorp, 3dc17fa](https://github.com/ISM-WebDeveloper/CipSuizcorp/tree/3dc17fab0ce8a9f57172ceb62dca60f390a01015) y [Gestión Control, 5049bff](https://github.com/ISM-WebDeveloper/ISMGestionControl/tree/5049bff6b4850f697948b11583f6259fa248a5e6) | El árbol de CIP contiene 68 archivos TypeScript bajo `src`. Las 68 rutas aparecen también en Gestión Control. De las 76 rutas de Gestión Control, 32 tienen contenido idéntico al de CIP, 36 comparten ruta con cambios y 8 son adicionales. | Hay una base de inventario fuertemente compartida. La comparación describe archivos y no mide el porcentaje de funcionalidad común. |
| [Retiro de dependencias de SUIZCORP](https://github.com/ISM-WebDeveloper/ISMGestionControl/commit/10e6065), 25 de agosto | El historial documenta la separación respecto al cliente original. | Parte del trabajo buscaba reutilizar la base. La reutilización por sí misma no convierte la base en un sistema general de procesos. |
| [Productos e instancias](https://github.com/ISM-WebDeveloper/ISMGestionControl/commit/4a618fb) y [contrato de instancia](https://github.com/ISM-WebDeveloper/ISMGestionControl/commit/b24b762), 26 de agosto | El sistema registra productos de software, sus versiones, las instalaciones por cliente y los módulos habilitados. | Una instancia en este contrato es una instalación de software. Una instancia de proceso sería una ejecución concreta, como una recepción pendiente. Son entidades distintas. |
| [Backend de Boutique](https://github.com/ISM-WebDeveloper/ISMGestionControl/commit/29dc211) y [cierre de Maige Palace](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/docs/PROJECT_STATE.md), septiembre | El proyecto conserva las migraciones de una solución vertical cuyo frontend vive aparte. La documentación registra pruebas de producto, stock y movimiento. | Se puede aprovechar la infraestructura conocida preservando la autonomía del negocio. Una migración compartida no equivale a un motor que organiza todos los procesos. |

**Qué coincide exactamente.** Se compararon rutas y huellas de objetos Git para archivos `.ts` y `.tsx`, respetando mayúsculas. Entre los archivos idénticos figuran `inventarioService.ts`, `recepcionesService.ts`, `entregasService.ts`, `alertasService.ts`, `historialService.ts` y `reportesService.ts`. Las ocho rutas adicionales de Gestión Control corresponden al contexto de sesión, configuración inicial, interfaz y servicio de administración de instancias y el tipo de contrato. Los 36 archivos modificados pueden contener lógica adicional.

### Qué existe en el código

| Área | Evidencia y alcance observado | Ubicación recomendada |
|---|---|---|
| Administración de instalaciones | [Control Plane](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/docs/CONTROL_PLANE.md), [contrato v1](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/docs/INSTANCE_CONTRACT.md) y [servicio de gestión](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/src/services/controlPlaneService.ts). Permiten describir producto, versión, empresa, proyecto, instalación y módulos. El contrato v1 documenta metadatos. No define comandos de ejecución, eventos remotos ni monitoreo activo. | Administración interna de ISM. Mantener fuera de la operación cotidiana de los clientes. |
| Recepciones | [Panel del supervisor](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/src/pages/supervisor/ValidarRecepcionesSupervisor.tsx) y [servicio](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/src/services/recepcionesService.ts). Una recepción pendiente se envía a validación o rechazo. El código SQL de validación aplica el cambio de stock. El rechazo conserva el saldo. | StockFlow decide, registra el movimiento y confirma el resultado. |
| Herramientas | [Módulo de herramientas](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/src/modules/herramientas/index.tsx) y [servicio](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/src/services/herramientasService.ts). Hay préstamos, devoluciones, revisión de daños, repuestos, reparación, pruebas, cancelación, evidencia e historial. | Mantener el ciclo del activo en el módulo de herramientas. Considerar mantenimiento como oportunidad comercial propia solo si aparece demanda independiente. |
| Alertas | [Servicio de alertas](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/src/services/alertasService.ts) y [esquema base](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/supabase/migrations/20260822010802_baseline_ism_gestion_control.sql). Existen operaciones específicas para resolver y descartar alertas. El disparador de devoluciones contempla mantención correctiva si la herramienta vuelve dañada, incompleta o requiere mantención. | El origen detecta la condición. OpsFlow podría priorizarla, recordar el plazo y derivar al responsable. |
| Secciones iniciales | Cinco entradas de [módulos](https://github.com/ISM-WebDeveloper/ISMGestionControl/tree/5049bff6b4850f697948b11583f6259fa248a5e6/src/modules) usan la misma [página inicial](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/src/modules/ModulePage.tsx). Son Obras, Containers, Insumos, Movimientos y Reportes. Otras rutas sí contienen funcionalidades operativas y de reportes. | Evitar contar esas cinco entradas como productos autónomos terminados. |
| Proyectos y acciones | ISM-PROJECT tiene [plantillas por servicio y listas de verificación](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/supabase/migrations/20261012205312_service_project_workflow.sql), [acciones internas](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/types/automation.ts), [avisos y reglas](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/supabase/migrations/20260924020426_phase4a10_4_rule_preferences.sql) y [bandeja](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/pages/AutomationsPage.tsx). | Ampliar el seguimiento que ya usa el equipo. Mapear las identidades de empresa y proyecto antes de integrar otro sistema. |

## 3. La tabla de procesos merece conservarse, pero no demuestra un motor

El [esquema base de Gestión Control](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/supabase/migrations/20260822010802_baseline_ism_gestion_control.sql#L1747-L1841) contiene `public.procesos`. Incluye empresa, usuario de origen, tipo, estado, título, descripción, referencia a la entidad inicial y fechas de apertura y cierre.

- **Seis estados** previstos en el esquema. Abierto, en revisión, aprobado, rechazado, cerrado y cancelado.
- **Diez tipos** previstos. Recepción, entrega, préstamo, devolución, mantención, importación, inventario físico, cierre de inventario, ajuste y otro.
- **Diez tablas** contienen referencias al proceso. Movimientos de inventario, recepciones de proveedor, préstamos, devoluciones, mantenciones, importaciones, alertas, auditoría, comentarios y evidencias.

La estructura permitiría correlacionar acciones y evidencias. En el análisis estático de las **27 migraciones** no se identificaron sentencias directas de inserción, actualización, eliminación o combinación sobre `public.procesos`. La búsqueda sí encontró escrituras sobre movimientos, alertas y mantenciones. Tampoco se identificó en el frontend revisado un diseñador de procedimientos o una ejecución genérica de pasos sobre esa tabla. Este resultado no descarta operaciones externas, SQL dinámico o datos históricos.

Una lista de estados permitidos limita qué valor se guarda. Para ejecutar un flujo hace falta decidir qué transición procede, quién la puede realizar, qué condición debe cumplir, qué ocurre al vencer un plazo y cómo reintentar sin duplicar efectos. Hoy las respuestas importantes están repartidas entre las funciones de cada negocio.

**Nomenclatura.** BPM (*Business Process Management*) describe la disciplina de gestión de procesos. BPMS (*Business Process Management System*) sería una clasificación futura si se logra configurar, ejecutar y supervisar procesos reutilizables. No se verificó esa capacidad integral. La evidencia de mantenciones tampoco basta para presentar cobertura completa de EAM, CMMS o FSM.

## 4. Independencia comercial y reutilización técnica

| Criterio | Módulo vendido por separado | Coordinación transversal |
|---|---|---|
| Comprador y trabajo | Un jefe de operaciones podría comprar un sistema de órdenes de trabajo. No se acreditó una demanda separada del inventario o la ejecución de proyectos. | Equipos que ya reciben solicitudes y compromisos en más de una aplicación. Se puede ensayar dentro de ISM. |
| Diferenciación | Una oferta genérica de usuarios, roles, clientes y paneles se solapa con la plataforma y StockFlow. | Una vista común de pendientes, plazos y excepciones responde a una necesidad concreta. |
| Reutilización | Requeriría configurar una experiencia autónoma, permisos, informes, puesta en marcha y soporte propios. | Permite empezar con Acciones internas y conservar los formularios existentes. |
| Riesgo | Duplicación de datos, inventario, validaciones y promesas comerciales. | Acoplamiento innecesario, pendientes desactualizados o exposición de datos si se ignoran los permisos del origen. |
| Prueba decisiva | Un comprador puede completar un proceso de principio a fin sin contratar el resto de la plataforma y acepta pagar por él. | Dos procesos de áreas distintas reutilizan reglas y componentes, conservan permisos y reducen el trabajo manual. |

**Conclusión.** El modelo transversal gana como primera inversión. El beneficio de una aplicación independiente aún es una hipótesis. Construir ahora un motor universal también introduciría costo y riesgo antes de verificar qué reglas se repiten. Una futura aplicación especializada podría usar exactamente la misma coordinación interna.

## 5. Qué validar primero

### Caso A · Cierre de un compromiso de MeetFlow

Es la prueba inicial más económica porque ya ocurre dentro de ISM-PROJECT. El [registro del acta](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/supabase/migrations/20261209004835_ism_meeting_minutes.sql#L198-L232) permite seleccionar una tarea aceptada e identificar reunión, acta, versión y punto. La [pantalla de acciones](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/pages/AutomationsPage.tsx#L350-L375) ofrece marcarla en atención o volverla a pendiente.

**Hallazgo para el piloto.** En el [servicio de automatización](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/services/automation.service.ts) y las reglas revisadas no se encontró un cierre explícito de `meeting_commitment`. Las reglas de resolución automática identificadas se aplican a [condiciones de negocio específicas](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/supabase/migrations/20260924020426_phase4a10_4_rule_preferences.sql#L754-L779) y [seguimientos de solicitudes y aprobaciones](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/supabase/migrations/20261008154152_recurring_client_reminders.sql#L939-L948). Marcar una acción «en atención» deja pendiente acreditar el resultado. Hay que confirmar el comportamiento en una sesión autenticada antes de proponer cambios de código.

**Ensayo.** Tomar la tarea «Preparar la vista móvil de la portada». Asignar responsable y fecha, marcar en atención, adjuntar o enlazar la evidencia y cerrar con autor y fecha. Probar un reintento y la apertura de una corrección del acta. Debe conservarse la decisión anterior y quedar claro si el trabajo requiere una nueva acción. Usar datos de prueba mientras MeetFlow siga restringido a ese entorno.

### Caso B · Recepción pendiente en StockFlow

Un trabajador informa la recepción de 20 unidades. OpsFlow mostraría al supervisor el pendiente de revisión. La persona abre la recepción original y decide desde el módulo autorizado. El resultado del movimiento actualiza la bandeja.

| Paso | Responsabilidad de StockFlow | Responsabilidad propuesta de OpsFlow |
|---|---|---|
| Registro | Validar producto, bodega y cantidades. Crear el movimiento pendiente. | Identificar un único pendiente por empresa, origen, movimiento y tipo de acción. |
| Asignación | Definir qué supervisores pueden resolverlo y qué evidencias pueden consultar. | Mostrar el responsable válido, la fecha límite y el enlace autorizado al movimiento. |
| Decisión | Aprobar y actualizar existencias una sola vez, o rechazar sin sumar unidades. | Reflejar el resultado y conservar la referencia al movimiento y la fecha. |
| Reintento o falla | Mantener la decisión original y la integridad del saldo. | Reconciliar el estado sin repetir la decisión. Si el origen no responde, señalar que falta actualizar. |

**Ensayo de aceptación.** Usar dos empresas de prueba y dos supervisores. Simular dos intentos simultáneos sobre el mismo movimiento, pérdida de respuesta y revocación de acceso. Esperar una sola decisión válida, una sola variación de stock si se aprueba, cero si se rechaza y ningún acceso cruzado. Son criterios propuestos para una prueba posterior.

### Qué se comparte con el resto de la familia

| Módulo | Pendiente candidato | Regla que conserva el módulo |
|---|---|---|
| MeetFlow / ISM-PROJECT | Compromiso seleccionado y vencimiento | El acta conserva su versión y la autorización para registrar el acuerdo. ISM-PROJECT controla la ejecución de la tarea. |
| StockFlow | Recepción por validar o herramienta en espera de repuesto | Saldo, movimiento, préstamo, estado del activo y resultado de mantención. |
| DocFlow | Revisión de documento vencida | Acceso al archivo, decisión y versión exacta aceptada. |
| CommerceFlow | Pedido pendiente de preparación, cuando exista el registro de pedidos | Precios, reserva de stock, pedido y confirmación del pago. Una consulta por WhatsApp sigue siendo una consulta. |
| BookingFlow y CareOps | Solicitud pendiente de confirmación | Disponibilidad, profesional y reserva. Evitar copiar información clínica a la bandeja. |
| QuoteFlow, GuideFlow y SiteFlow | Revisión comercial solicitada expresamente | Cálculo, contexto y recepción del contacto. Solo crear una tarea ante una acción que el equipo deba atender. |

**Diseño mínimo recomendado.** Empezar con una extensión de la bandeja de ISM-PROJECT y una interfaz de integración documentada. Cada pendiente llevaría identificación de la organización y el sistema de origen, identificador y versión del registro, tipo de trabajo, responsable o rol, plazo, estado de atención, enlace y fecha del último cambio. Mantener por separado el estado del negocio. Una recepción rechazada puede dar por terminado el trabajo del supervisor sin convertirse en una recepción aprobada.

La integración debe confirmar la correspondencia de identidades y permisos entre plataformas. Una coincidencia de nombres o identificadores no garantiza que dos clientes o proyectos sean el mismo registro. Un aviso repetido debe actualizar el pendiente existente. Al perder acceso, el usuario debe dejar de ver incluso el título y los enlaces. Evitar duplicar archivos, datos privados o cantidades en otro sistema.

El contrato de instancia de Gestión Control puede ayudar a identificar instalaciones. Para los eventos entre aplicaciones hará falta un contrato operativo adicional. Solo considerar un servicio independiente si aparecen necesidades comprobadas de ejecución autónoma, escalado, varios consumidores o recuperación de fallos que la plataforma actual no resuelva.

## 6. Hoja de ruta y decisión comercial

| Paso | Entregable | Criterio para continuar |
|---|---|---|
| 1. Validar el cierre en ISM-PROJECT | Prueba de un compromiso con rol autorizado, evidencia y fecha de cierre. | El mismo compromiso se puede reconstruir desde la reunión hasta el resultado sin duplicados. |
| 2. Probar un segundo origen | Pendiente de recepción en la misma bandeja, integrado con datos ficticios de StockFlow. | Reutiliza asignación, plazo, historial y estado de atención. El stock mantiene una sola autoridad y se comprueban los permisos. |
| 3. Medir el valor | Comparar el trabajo actual con el piloto en dos procesos. | Revisar tiempo hasta asignación y cierre, vencidos sin responsable, consultas manuales, duplicados y discrepancias con el sistema de origen. Verificar cero registros expuestos fuera de su ámbito. |
| 4. Decidir si extraer un motor | Identificar qué reglas necesita configurar el equipo y cuántos módulos las reutilizan. | Si solo se comparte la bandeja, mantener ese alcance. Extraer un motor si varios procesos reutilizan de verdad reglas de transición, aprobación, plazos y excepciones. |

**Cuándo reconsiderar un producto independiente.** Investigar una oferta concreta de órdenes de trabajo para equipos de servicio. El recorrido candidato es solicitud, priorización, asignación, ejecución, evidencia y aceptación. Como umbral comercial propuesto, buscar dos empresas que reconozcan el mismo proceso y al menos una dispuesta a pagar por un piloto que pueda funcionar sin contratar inventarios ni la plataforma completa. Si la única necesidad es prestar o mantener herramientas, dimensionar primero esa extensión dentro de StockFlow.

**Tratamiento del catálogo.** El [portafolio](../assets/js/portafolio-foto-lecasse-v8.js) aún ofrece ISM Control como base administrativa y un módulo operativo inicial. El [cotizador](../apps/configurador-servicios/src/platforms/ism/ismSolutionPresets.ts) conserva `ism-control` y el alias `ism-gestion-control`. Mantener esos enlaces, sus referencias históricas y su precio actual durante la evaluación. La tarifa del paquete existente no representa una cotización de un motor de procesos. Si la propuesta se adopta, presentar la coordinación dentro de ISM-PROJECT y cotizar configuración e integraciones en UF según el alcance de cada caso.

El catálogo objetivo queda en **diez soluciones comerciales**. Esta evaluación y su presentación interna se conservan como antecedentes. La web publicada y el cotizador siguen sin cambios hasta la migración del catálogo.

## 7. Verificación y límites

| Comprobación | Resultado de la revisión |
|---|---|
| Repositorio original | Copia temporal de la rama principal de Gestión Control, versión de aplicación 0.11.0. Se revisaron código, historial, contrato y 27 migraciones. El corte histórico de 23 migraciones del 9 de septiembre es anterior a las cuatro ampliaciones posteriores de Boutique. |
| Compilación y análisis de código | `npm run build` terminó correctamente. `npm run lint` reportó **14 errores y 2 advertencias** en el original, incluidas actualizaciones de estado en efectos de React. No se corrigieron durante el estudio. |
| Interfaz de Gestión Control | Se montaron los componentes originales de recepción y herramientas con datos y servicios simulados en Chromium. Aprobar y rechazar en escenarios separados invocó la operación correspondiente y su bitácora. El filtro de mantenciones mostró un taladro en espera de repuesto. |
| Base de datos | Se revisaron funciones, referencias y reglas en el código SQL. No se ejecutaron las migraciones ni se verificaron escrituras, permisos remotos o saldos en producción. Las pruebas de navegador observaron la interfaz y sus llamadas. |
| [Sitio histórico](https://ism-gestion-control.vercel.app/) | Devolvió HTTP 200, pantalla vacía y el error «Faltan variables de entorno de Supabase». La [inicialización del cliente](https://github.com/ISM-WebDeveloper/ISMGestionControl/blob/5049bff6b4850f697948b11583f6259fa248a5e6/src/lib/supabase.ts) reproduce esa condición si falta la configuración. Revalidar el despliegue antes de una demostración en vivo. |
| ISM-PROJECT | Pasaron 28 pruebas en seis archivos sobre estados, navegación, avances, solicitudes, etapas y correos. Las pruebas actuales no demuestran una integración de OpsFlow ni la resolución del compromiso de MeetFlow. |

La presentación interna utiliza imágenes ilustrativas del portafolio y capturas locales identificadas como demostraciones. No se usaron datos de clientes ni se alteraron los repositorios originales, bases remotas o servicios publicados.

[Catálogo maestro](CATALOGO_MAESTRO_ISM_FASE_01.md) · [Hoja de ruta](ROADMAP_EVOLUCION_COMERCIAL_ISM.md) · [Stock](ISM_STOCK_ANALISIS_Y_OFERTA_COMERCIAL.md) · [ISM-PROJECT](ISM_PROJECT_ANALISIS_Y_OFERTA_COMERCIAL.md) · [MeetFlow](ISM_MEETFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md)
