# ISM DocFlow — Gestión documental electrónica

ISM Developer Studio SpA · Diagnóstico y propuesta de piloto · 18 de diciembre de 2026

## 1. Decisión comercial

**Usar la atención del cliente en el portal de ISM-PROJECT como primer caso de DocFlow.** El cliente sabe qué debe entregar. Una vez que lo hace, el equipo ve qué debe revisar. Cuando el cliente pide una corrección, el comentario queda asociado a la versión que recibió. El cierre tiene su propia conformidad. Esta secuencia permite demostrar el valor del módulo con la pregunta «¿Qué versión aprobó el cliente y qué falta para cerrar?».

| Elemento | Definición recomendada |
|---|---|
| Nombre | ISM DocFlow · Gestión documental electrónica |
| Clasificación | **DMS**, *Document Management System*. Sistema de gestión documental. |
| Lugar en la familia | Módulo de ISM-PROJECT. La plataforma organiza la relación con el cliente, las etapas y los responsables. DocFlow reuniría la historia de cada documento, desde la solicitud hasta su disposición final. |
| Cliente inicial | Equipos de servicios que reciben antecedentes, entregan versiones y necesitan acreditar qué revisó el cliente. |
| Caso de referencia | [Portal de clientes de ISM-PROJECT](https://control.ismdeveloper.cl/portal). Demostración interna con el ejemplo ficticio de una empresa que renueva su sitio web. |
| Disponibilidad | Base funcional existente en la plataforma. Ofrecer diagnóstico y piloto acotado. El DMS autónomo y la búsqueda transversal están pendientes de implementación y validación. |
| Identificador | Reservar `ism-docflow` para la futura ficha. No se encontró un producto con esa clave en el código del cotizador revisado. |

**Criterio de alcance.** DMS describe la organización, versión y revisión de documentos. PMS corresponde al seguimiento del proyecto. BPM puede describir un proceso de revisión, pero vender un BPMS implicaría un motor configurable que aún debe evaluarse. La clasificación de DocFlow puede mantenerse en DMS sin sumar otras siglas a la ficha. Como referencia de diseño, [Microsoft Learn](https://learn.microsoft.com/es-es/microsoft-365/copilot/employee-self-service/optimization-sharepoint) distingue versiones, aprobación, revisiones y conservación del contenido. La evidencia de implementación de ISM procede de su propio código.

## 2. La atención del cliente como recorrido de venta

Una empresa solicita renovar su sitio web. Ana, nombre ficticio de la contraparte, coordina la entrega del manual de marca y la revisión de la portada. El manual, la portada y el informe final son **tres documentos diferentes**. Las dos propuestas de portada pertenecen a la misma serie.

| Paso y sección del portal | Acción | Resultado observable |
|---|---|---|
| 1. Gestión comercial → Solicitudes y cambios | ISM solicita el manual de marca e indica prioridad, responsable, etapa y plazo. | El pendiente corresponde a Ana. El portal puede identificar que la ausencia del manual detiene el avance. |
| 2. Gestión comercial → Acuerdos y archivos | Ana elige la solicitud y adjunta el PDF. El formulario toma la etapa asociada. | El último archivo aportado por el cliente se vincula a la solicitud. Responder por escrito y adjuntar son acciones separadas. |
| 3. Revisión de antecedentes | El equipo comprueba si el material sirve para comenzar. | La respuesta o una carga vigente del cliente traslada el pendiente a ISM. La recepción por sí sola deja pendiente la revisión. |
| 4. Gestión técnica → Avances y revisión | ISM comparte la primera portada. Ana pide mover el botón de contacto al encabezado. | El comentario identifica la versión 1. El siguiente paso vuelve al equipo. |
| 5. Acuerdos y archivos → Historial proyecto | El equipo publica la segunda versión en la misma serie. | La ficha muestra V2 y permite desplegar V1. Una nueva solicitud de revisión debe referirse a la versión que se presenta. |
| 6. Avances y revisión | Ana verifica la corrección y decide sobre V2. | El resumen cuenta como aprobada la última decisión favorable de una serie si corresponde a la versión vigente. |
| 7. Gestión técnica → Etapas y entregas | El responsable principal revisa el PDF del informe final. | La conformidad de cierre está ligada al informe exacto. La aprobación de la portada tiene un alcance distinto. |
| 8. Historial → Actividad | El equipo consulta la actividad del proyecto. | La ficha propuesta de DocFlow debe reunir la secuencia específica de cada documento y enlazar el registro original. |

**Punto central de la demostración.** Antes de la entrega, el resumen del ejemplo muestra un pendiente del cliente y ninguno de ISM. Al incorporar el manual vinculado, se observa un pendiente de ISM, ninguno del cliente, un archivo y cero aprobaciones. Así se puede explicar la diferencia entre recibir y aprobar sin atribuir ahorros o cifras de uso a un cliente real.

## 3. Qué puede aprovecharse y qué falta

Revisión del [repositorio ISM-PROJECT, versión b04b7dd](https://github.com/ISM-WebDeveloper/ISM-PROJECT/tree/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8). La revisión local coincidió con la cabecera remota al momento del análisis. Los enlaces al código requieren acceso al repositorio.

| Área | Base verificada por código o documentación | Trabajo para DocFlow |
|---|---|---|
| [Atención y navegación](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/components/ClientPortalProjectWorkspace.tsx) | El portal muestra solicitudes, archivos, decisiones, informe final e historial en diferentes secciones. Distingue la oportunidad previa y el proyecto activo. | Enlazar la solicitud directamente a la carga y permitir volver a ella. Incorporar una ficha unificada sin duplicar los archivos. |
| [Responsabilidad del pendiente](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/utils/client-project-process.ts) | El resumen considera la fuente, la solicitud vinculada, la vigencia y la última revisión por serie. Una carga de ISM o un archivo histórico del cliente no satisfacen por sí solos la entrega solicitada. | Mostrar quién debe actuar, motivo, plazo y enlace a la acción. Definir cómo devolver una entrega incompleta al cliente. |
| [Archivos por fase](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/components/ClientPortalFilesPanel.tsx) y [almacenamiento](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/supabase/migrations/20260928184917_phase4b4_2_client_file_storage.sql) | Series, versiones, origen, fecha, autor y tipo. Se contemplan almacenamiento privado y permisos. El formulario indica 15 MB por archivo. La migración incluye PDF, imágenes, texto, Word y Excel. | Verificar límites efectivos, permisos de lectura y escritura, carga, descarga y vista previa por formato. Cotizar aparte el tratamiento de archivos de gran tamaño. |
| [Lectura de documentación comercial](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/docs/portal-document-reading.md) | La constancia explícita de lectura corresponde al expediente comercial, incluidos sus archivos compartidos en el proyecto. Abrir o descargar por sí solo no registra esa constancia. | Definir qué documentos operativos necesitan acuse. Evitar extender la evidencia de lectura comercial a todos los archivos del proyecto. |
| [Revisión del entregable](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/components/ClientPortalApprovalsPanel.tsx) y [reglas de aprobación](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/supabase/migrations/20260928193317_phase4b5_1_client_approvals.sql) | Decisión por archivo y versión. Los cambios requieren comentario. La aprobación solicita confirmación y trazo. Una versión reemplazada solo admite una excepción explícita con motivo. | Probar que el servidor impide decisiones fuera de permiso, repetidas o desactualizadas. Definir si el piloto permitirá excepciones y quién las autoriza. |
| [Informe de cierre](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/src/components/ClientPortalClosurePanel.tsx) e [integridad de versión](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/docs/83_FASE_4B9_1_INTEGRIDAD_CIERRE.md) | El cierre verifica el identificador del informe, la versión y la huella SHA-256 esperada. La interfaz contempla responsable, fecha y evidencia de conformidad. | Reproducir el cambio de versión durante una revisión abierta. Exigir nueva lectura del informe vigente antes de aceptar. |
| [Archivo posterior al cierre](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/supabase/migrations/20261004175026_project_file_retention.sql) | La migración contempla una ventana de tres meses desde el cierre y un umbral de purga tres días después. El repositorio contiene utilidades de verificación del respaldo. | Revisar la configuración real antes de vender conservación documental. Acordar retención, suspensión de eliminación, exportación y recuperación por tipo. No se ejecutaron procesos de archivo ni borrado. |

**Alcance de la conformidad.** Presentar la función observada como aprobación en el portal con confirmación y firma dibujada. La existencia de un trazo o una huella de archivo no acredita una certificación. Si el cliente exige un proveedor de firma electrónica, validación de identidad, sello de tiempo o requisitos sectoriales, definirlos y cotizarlos por separado.

## 4. Pruebas realizadas y límites

El acceso público del portal respondió HTTP 200 y mostró la pantalla de inicio de sesión para clientes. Se trabajó con los componentes de la revisión indicada, sus estilos y servicios simulados en el navegador. El caso usa datos ficticios. Las imágenes del portal proceden de ISM-PROJECT. Los estados son ejemplos reproducidos de forma independiente y el registro «Aprobado» se proporcionó como dato de demostración.

| Comprobación | Resultado local |
|---|---|
| Completar la respuesta a una solicitud | El botón abrió la confirmación de envío. |
| Elegir la solicitud del manual y seleccionar un PDF ficticio | La etapa asociada quedó seleccionada y bloqueada y el botón de carga se habilitó. Se detuvo antes de subir el archivo. |
| Comparar indicadores antes y después de recibir el archivo | El pendiente pasó del cliente a ISM sin contar una aprobación. |
| Abrir el historial de la etapa Diseño | La vista mostró la versión 2 y permitió desplegar la primera. |
| Solicitar cambios | El envío permaneció deshabilitado con el comentario vacío. Tras escribirlo, el servicio simulado recibió la decisión de solicitar cambios. |
| Abrir la aprobación de la segunda versión | Marcar la conformidad sin trazar una firma mantuvo la confirmación deshabilitada. No se registró una firma. |
| Revisar una versión reemplazada sin excepción, una cuenta sin facultad de aprobar y un proyecto de solo lectura | En los tres escenarios, la interfaz ocultó las acciones de aprobación y solicitud de cambios. |
| Mostrar el cierre | El panel identificó un informe final de ejemplo, separado del diseño aprobado y aún pendiente de conformidad. |

Pasaron **41 de 41 pruebas seleccionadas** de nueve archivos del proyecto. Cubren fases, resumen de pendientes, control de documentos comerciales, lecturas, archivo, portal y antecedentes de reuniones. Para reproducir esa selección desde la raíz de ISM-PROJECT se puede ejecutar la siguiente orden.

```powershell
node --test tests/client-project-process.test.ts tests/project-archive.test.ts tests/client-document-phases.test.ts tests/contract-document-readiness.test.ts tests/portal-file-read.test.ts tests/opportunity-commercial-documents.test.ts tests/opportunity-portal-files.test.ts tests/client-portal-qa.test.ts tests/ism-meeting-transcripts.test.ts
```

**Pendiente de verificación.** No se inició sesión con usuarios reales ni se probaron cambios persistentes en la base de datos, el depósito de archivos o los servicios de firma. Los controles visuales se deben contrastar con las reglas del servidor. El piloto requiere un recorrido completo con identidades de prueba y registros conservados entre sesiones.

## 5. Diseño funcional del piloto

**Una ficha por documento.** Dentro de «Acuerdos y archivos», ofrecer una vista de expediente que permita filtrar por cliente, proyecto, etapa, tipo, responsable y estado dentro del ámbito autorizado. Al abrir una ficha, mostrar la versión actual, la última versión aprobada si es distinta, quién debe actuar, plazo, historial y enlaces a la solicitud, decisión e informe que correspondan. Desde «Solicitudes y cambios», abrir la carga con la solicitud seleccionada.

| Información de la ficha | Regla propuesta |
|---|---|
| Documento y contexto | Identificador estable de la serie, empresa, cliente, proyecto, etapa, tipo, origen y solicitud relacionada. Mantener separados el documento comercial, el operativo y el informe final. |
| Versiones | Identificador de archivo, número de versión, autor, fecha, huella y referencia privada al original. Conservar la versión anterior. Evitar copias públicas de los archivos. |
| Acciones | Cada revisión identifica la versión exacta, el actor, la fecha, el resultado y la observación. Registrar el motivo de una excepción. |
| Pendientes | Calcularlos desde solicitudes, entregas y decisiones. Si una solicitud se responde sin el archivo obligatorio, indicar que ISM debe verificar si faltan antecedentes. |
| Plazos y vigencia | Distinguir fecha límite de respuesta, vencimiento del documento y plazo de conservación. Activar avisos solo tras acordar las reglas por tipo. |

**Permisos para validar.** El cliente aporta archivos y ve lo que se ha compartido con su proyecto. El revisor comenta y decide únicamente cuando se le asigna esa facultad. El equipo interno recibe, observa y publica. El responsable principal emite la conformidad del informe final. Una persona sin acceso no debería ver ni títulos ni archivos de otros proyectos en búsquedas, indicadores, enlaces o exportaciones.

**Relación con la familia ISM.** ISM-PROJECT conserva la identidad, membresía, etapas y contexto del cliente. QuoteFlow puede aportar la propuesta aceptada. MeetFlow puede aportar un acta, con sus versiones y permisos. Las acciones de ISM-PROJECT pueden aportar evidencias de ejecución. Validar cada integración antes de ofrecerla. Los archivos de una reunión y los de un proyecto conservan su procedencia y sus propias reglas de acceso.

## 6. Hoja de ruta y aceptación

| Etapa | Alcance | Criterio de salida |
|---|---|---|
| 0. Verificación en ambiente de pruebas | Un cliente, dos proyectos aislados para comprobar permisos, un equipo y los tres tipos del ejemplo. | El manual se entrega, ISM revisa, el cliente observa V1, se publica V2, se registra la decisión y se comprueba el cierre. Al volver a iniciar sesión se conserva el historial y no hay acceso cruzado. |
| 1. Expediente de proyecto | Ficha, enlaces directos, filtros y pendientes sobre los registros de origen. | Un revisor identifica sin revisar correos qué archivo se solicitó, qué corrigió el equipo y qué versión se aceptó. Una versión nueva conserva la decisión histórica y requiere revisión propia. |
| 2. Control y excepciones | Plazos, versiones concurrentes, delegación, exportación y recuperación de un expediente de prueba. | Si V2 reemplaza a V1 mientras el cliente la revisa, el sistema le pide revisar la actualización. Reintentar una decisión no la duplica. Se verifica una recuperación con archivos y evidencias. |
| 3. Segunda aplicación | Validar, por ejemplo, un acta de reunión o una evidencia operativa. | El segundo proceso funciona con sus permisos, tipos y plazos. Con esa evidencia, decidir el alcance de una oferta autónoma. |

**Métricas del piloto.** Medir días entre solicitud y primera entrega válida, tiempo entre entrega y primera decisión, cantidad de rondas por documento y pendientes vencidos por responsable. Medir por separado el tiempo de búsqueda de la versión aprobada. Acordar la línea base con el cliente antes de prometer una mejora.

## 7. Guía comercial y uso en el sitio

**Titular sugerido** — ¿Qué versión aprobó tu cliente?

**Descripción** — Sigue cada documento desde la solicitud hasta la entrega final. Tu equipo y tu cliente pueden identificar quién debe responder, qué cambios se pidieron y qué versión se aceptó.

**Llamada a la acción** — «Evaluar mi proceso documental». Mostrar «Piloto con ISM-PROJECT» junto al nombre. En el portafolio, publicar una demostración interna con capturas identificadas como ficticias. Evitar enviar al visitante a una pantalla de acceso que exige credenciales como única demostración.

**Preguntas para la primera conversación**

1. ¿Qué documento suele detener el avance y cómo lo solicitan hoy?
2. ¿Quién lo entrega, quién revisa el contenido y quién puede aprobar la versión final?
3. ¿Qué sucede si el equipo reemplaza un archivo mientras el cliente lo revisa?
4. ¿Cuántos proyectos, usuarios externos, documentos y versiones gestionan al mes? ¿Qué tamaños y formatos manejan?
5. ¿Qué debe conservarse al cierre, por cuánto tiempo y quién necesita recuperarlo?
6. ¿Necesitan constancia de lectura, aprobación interna, firma mediante proveedor o varias instancias de revisión?

**Oferta y cotización en UF.** Separar diagnóstico, implementación del piloto y continuidad. Dimensionar la puesta en marcha según procesos, roles, documentos, datos por migrar e integraciones. Definir por separado soporte, almacenamiento y cargos de terceros. La primera oferta contempla un proceso, una contraparte y tres tipos documentales. Su tamaño es una propuesta comercial. Las integraciones de firma, OCR, búsqueda dentro del texto, migración masiva y automatizaciones complejas requieren una evaluación independiente. No hay una tarifa aprobada de DocFlow en esta revisión.

**Guion de cierre** — «Tomemos un documento que suele retrasar una entrega. Probemos con tu equipo cómo lo solicita, cómo vuelve con correcciones y cómo se recupera la versión aceptada. Si el recorrido funciona, definimos qué otros documentos sumar y cuánto cuesta implementarlos».

[Catálogo maestro](CATALOGO_MAESTRO_ISM_FASE_01.md) · [Hoja de ruta](ROADMAP_EVOLUCION_COMERCIAL_ISM.md) · [Análisis de ISM-PROJECT](ISM_PROJECT_ANALISIS_Y_OFERTA_COMERCIAL.md)
