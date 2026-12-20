# ISM GuideFlow — Diagnóstico técnico y oferta comercial

**ISM Developer Studio SpA · 18 de diciembre de 2026**  
Revisión individual de la solución modular de diagnóstico y orientación comercial.

## 1. Identidad y propuesta de valor

**Marca propuesta:** ISM GuideFlow.  
**Identidad histórica:** ISM Asistente / Guía Web ISM.  
**Denominación funcional:** sistema de diagnóstico y orientación comercial.

> Orienta a cada prospecto mediante preguntas comprensibles, identifica sus necesidades, propone una solución inicial y prepara una solicitud comercial con antecedentes estructurados.

Su propósito es reducir la barrera técnica del primer contacto y ordenar el levantamiento comercial. Puede prestar servicio a empresas de tecnología, consultoría, seguros, servicios profesionales, educación, mantenimiento y otros sectores que requieran recomendar una oferta por necesidades, siempre que se adapten los catálogos, reglas y requisitos de cada rubro.

| Nomenclatura | Significado y aplicación |
|---|---|
| **Guided Selling** | Venta guiada: preguntas y reglas para orientar hacia productos, servicios o configuraciones pertinentes. Clasificación principal. |
| **Lead Qualification** | Calificación comercial inicial: recopila necesidades, contexto, intención y datos de contacto. Puede evolucionar a criterios de calificación y priorización comercial. |
| CRM | Customer Relationship Management. GuideFlow aporta antecedentes para la oportunidad y el seguimiento en ISM-PROJECT. |
| CPQ | Configure, Price, Quote. QuoteFlow podrá utilizar las respuestas para dimensionar el alcance y el precio en UF. |

La venta guiada también aparece como capacidad de plataformas CPQ, donde las respuestas ayudan a seleccionar productos adecuados. [Salesforce, Guided Selling](https://help.salesforce.com/s/articleView?id=sales.cpq_guided_selling.htm&language=en_US) y [Trailhead, selección guiada de productos](https://trailhead.salesforce.com/content/learn/modules/sf_cpq/sf_cpq_select_products).

**Clasificación comercial recomendada:** Guided Selling · orientación y calificación de prospectos. El motor actual utiliza reglas determinísticas. El scoring comercial, automatización de seguimiento conversacional, procesamiento de lenguaje natural o IA generativa requieren funcionalidad adicional y una evaluación específica.

## 2. Origen y evidencia del estado actual

| Fecha | Evidencia |
|---|---|
| 13-08-2026 | Primer commit identificado de la guía `de4f219` en el sitio comercial, seguido de actualizaciones el mismo día. El [informe histórico de auditoría](quality/REPORTE_AUDITORIA_INTEGRAL_GUIA_WEB_2026-08-13.md) registra la creación del recorrido productivo, recomendación personalizada, prueba B2B, accesibilidad y salida por WhatsApp. |
| 14-08-2026 | Commits de evolución de recomendaciones, seguridad y fusión del asistente con el configurador. La implementación posterior incorpora precotización y cálculo técnico de servidor. |
| 07-09-2026 | Commit `e295cb4`, conexión entre módulos. Se observa contexto de procedencia mediante parámetros de producto y origen. |
| 05-11-2026 | Última modificación rastreada de los archivos principales de guía por commit `c4326b5`. |
| 16-12-2026 | Sitio comercial publicado en Vercel, `dpl_675AGPZwhNL8PUYtMZD1kjpb9iNd` READY, producción, commit `0dc30b43f808e89bf3eae7de6b07fa41c69caceb`. |
| 17–18/12/2026 | Revisión de código, pruebas automatizadas y recorridos públicos en escritorio y móvil. La ruta `/guia-web/` responde HTTP 200 y los casos completan el formulario previo a envío. |

Se identificó la solución dentro del repositorio comercial [ism-developer-web](https://github.com/ISM-WebDeveloper/ism-developer-web/tree/0dc30b43f808e89bf3eae7de6b07fa41c69caceb). La búsqueda por nombre en GitHub no reveló un repositorio independiente de GuideFlow. La solución vive en el mismo dominio web con HTML, CSS, JavaScript y una función backend, y utiliza un catálogo técnico generado de la fuente del configurador.

**Estado:** producto público funcional, con recorrido de diagnóstico y recomendación verificado. El envío real de solicitudes, persistencia de leads, integración CRM/CPQ y adaptación para otras empresas requieren validación o implementación.

## 3. Recorrido funcional actual

El componente presenta nueve pantallas, contando la bienvenida y la confirmación final. El recorrido numerado utiliza ocho pasos.

| Paso | Pregunta o finalidad | Opciones disponibles |
|---|---|---|
| 0 | Bienvenida y contexto de evaluación | Explicación simple e identificación del producto de origen cuando existe. |
| 1 | ¿Qué quieres lograr? | 7 objetivos: clientes, reservas, servicios, consultas, portafolio, ventas online y digitalización de procesos. |
| 2 | ¿A qué se dedica tu negocio? | 9 rubros: salud, belleza, profesional independiente, comercio, gastronomía, turismo, construcción/servicios técnicos, B2B y otro. |
| 3 | ¿Cómo te encuentran hoy? | 7 opciones de presencia: redes, WhatsApp, Maps, web, reserva, tienda y ninguna. |
| 4 | ¿Qué quieres mostrar? | 6 opciones: servicios, precios/planes, presentación, equipo, galería y preguntas frecuentes. |
| 5 | ¿Qué quieres que puedan hacer? | 8 funciones: WhatsApp, formulario, reserva, cotización, tienda/pedido, cuenta, automatización e integración. |
| 6 | Solución recomendada | Clasificación del resultado, madurez digital y hasta cuatro sugerencias que pueden agregarse, rechazarse o quedar pendientes. |
| 7 | Datos y envío | Resumen, nombre, negocio opcional, correo, teléfono, consentimiento y verificación de seguridad. |
| 8 | Confirmación | Se presenta tras el éxito del envío (respuesta positiva de la API). |

Los pasos de preguntas exigen al menos una respuesta (rubro único, demás selecciones múltiples). El mapa visual del proyecto refleja contenido, acciones y sugerencias añadidas. Al retroceder y cambiar respuestas se recalculan recomendaciones y se eliminan decisiones que dejan de ser aplicables. Las selecciones se mantienen en memoria durante el recorrido.

## 4. Motor de recomendación y madurez

`assets/js/guia-web.js` contiene los datos y funciones `getRecommendations`, `getSolution`, `getMaturity` y `pruneRecommendationDecisions`. Las recomendaciones se eligen según rubro, objetivos, presencia, contenido y acciones, y se limitan a cuatro. Ejemplos: horarios/disponibilidad, preguntas frecuentes, perfil profesional, información de despacho, ubicación y analítica.

| Condición prioritaria | Clasificación del resultado |
|---|---|
| Integración confirmada | Integración o solución conectada |
| Automatización confirmada | Solución digital con automatización |
| Acceso de usuario confirmado | Aplicación web personalizada |
| Compra/pedido confirmado | Tienda online o solución comercial |
| Reserva confirmada | Sitio web profesional con reservas |
| Cotización confirmada | Sitio web profesional con captación |
| Digitalización, ventas o reservas solo como objetivos | Orientación de descubrimiento, comercial o preparada para reservas, según intención. |
| Resto de casos | Sitio web profesional |

Madurez orientativa en cuatro estados: Primeros pasos, Optimización digital, Consolidación digital y Evolución digital. Las acciones avanzadas elevan el resultado; una presencia previa con compra o reserva confirmada puede indicar consolidación. La madurez actual se deduce de los datos de presencia/acción elegidos. Un diagnóstico empresarial más profundo requerirá criterios y métricas propios de cada proceso.

El parámetro `producto` y los valores `solucion` y `origen` permiten presentar contexto del portafolio y transportarlo en la solicitud. Los valores del contexto no son por sí solos selección funcional ni una validación de encaje de producto. El diagnóstico sigue usando respuestas explícitas.

## 5. Pruebas y estado de las funcionalidades

Prueba de navegador Chromium realizada el 17 y 18 de diciembre de 2026 sobre [Guía Web ISM](https://ismdeveloper.cl/guia-web/), en contextos nuevos con consentimiento solo esencial. Se recorrieron dos casos con selecciones ficticias y sin completar datos personales ni enviar solicitudes.

| Caso | Resultado observado |
|---|---|
| Salud, escritorio 1440 × 900, contexto ISM Reservas | Objetivos clientes y reservas; rubro salud; WhatsApp existente; servicios/equipo; acciones reserva y WhatsApp. Resultado “Sitio web profesional con reservas”, optimización digital, 3 sugerencias. |
| Comercio, móvil 390 × 844 | Objetivos venta y reserva; rubro comercio; redes; contenido servicios y precios; acciones compra y WhatsApp. Resultado “Tienda online o solución comercial”, optimización digital, 4 sugerencias. |

Ambos recorridos bloquearon avance antes de contestar, permitieron aceptar y descartar sugerencias, alcanzaron el formulario final, mostraron el resumen y no presentaron errores JavaScript ni desbordamiento horizontal. El botón de envío permaneció deshabilitado en el formulario vacío; no se ejecutó la verificación ni el envío real. Al recargar, la guía volvió a la bienvenida.

En la captura del paso de recomendación, el título de la solución y su descripción permanecen parcialmente ocultos dentro de la tarjeta principal en las resoluciones probadas. El texto estaba presente en el DOM y se mostró correctamente en el resumen del paso siguiente. Es un defecto visual específico a corregir antes de promocionar el recorrido. No se afirma que el título o el cálculo de la recomendación estén ausentes.

Pruebas automatizadas ejecutadas:

- `npm run test:guide-calibration`: tres escenarios de calibración (salud+agenda, comercio+tienda, digitalización sin automatización confirmada) y regresión de contrato de correo aprobados.
- `npm run test:request-limits`: 19 comprobaciones aprobadas para ambos endpoints, sin conexiones externas.
- `npm run audit:accessibility`: comprobaciones estáticas aprobadas en seis páginas del sitio, incluida la guía. La revisión estática y los dos recorridos no sustituyen una auditoría completa de accesibilidad ni pruebas en todos los navegadores y dispositivos.

| Capacidad | Estado al corte |
|---|---|
| Wizard público, progreso, navegación y respuestas | Verificado en navegador. |
| Motor de recomendación, madurez y mapa de proyecto | Implementado y verificado en dos casos. |
| Aceptar, rechazar y conservar sugerencias pendientes | Verificado durante la sesión. |
| Guardar/retomar diagnóstico | Pendiente. El estado se pierde al recargar. |
| Contexto desde el portafolio | Verificado en el caso de Reservas; la guía muestra la identidad de origen. |
| Cálculo técnico de servidor | Código y pruebas locales aprobadas, basado en catálogo v2.3. |
| Contacto y antispam | Formulario presente, endpoint valida contacto, consentimiento, token Turnstile y límites. Entrega real por correo pendiente de verificación. |
| Registro persistente de lead y CRM | No se identificó operación de persistencia ni ingreso automático en ISM-PROJECT. |
| Transferencia a QuoteFlow | Relación comercial y fuente técnica compartida. No se identificó un traspaso estructurado de respuestas a un preset o cotización pública. |
| Analítica | Eventos asociados al contexto recibido y envío; medición integral del embudo y abandono por paso pendiente. |
| IA y chatbot | Motor de reglas actual. Asistencia conversacional opcional como evolución. |

## 6. Valorización técnica y precotización

El backend `api/pre-cotizacion.js` recibe un payload estructurado de esquema 1.4 con contexto, contacto, proyecto, recomendaciones, compromiso y token de seguridad. Valida el contacto y consentimiento, procesa únicamente JSON acotado a 48.000 bytes, verifica Turnstile con acción y hostname, construye la estimación desde las actividades del catálogo generado y prepara una notificación interna mediante Resend. La respuesta positiva es `{ok:true}`. El flujo público no devuelve una cifra en UF al visitante: el resumen es una recomendación y el importe referencial queda en el correo interno.

`api/_config/guide-technical-rules.js` traduce decisiones simples mediante perfiles incrementales de núcleo web, reserva, tienda, cuenta, automatización e integración. Incluye reglas para contenido, presencia y sugerencias aceptadas, y controla la cantidad de secciones estándar. El mapa de actividades combina coincidencias por código conservando la mayor cantidad cuando hay superposición.

Los objetivos orientan la propuesta, mientras las acciones confirmadas determinan si se incorporan complementos APP e INT. La valoración parte de una base web común y agrega funciones incrementales. Esto explica su alcance web original. Un diagnóstico de stock, proyectos, operaciones o documentación deberá permitir recomendar sistemas especializados y su alcance base sin forzar una presencia web.

| Caso de prueba automatizada | Módulos técnicos | Referencia interna |
|---|---|---:|
| Salud y agenda confirmada | Sitio web + reservas/agenda | 30,36 UF |
| Comercio con tienda confirmada y reservas solo como objetivo | Sitio web + tienda/pedidos | 38,04 UF |
| Digitalización general sin automatización confirmada | Sitio web + tienda/pedidos | 38,46 UF |

Los tres casos corresponden a fixtures distintos de los recorridos visuales del navegador. Son resultados de calibración del backend y referencias internas, no precios contratados ni entregados por la pantalla pública. La configuración vigente utiliza la versión 2.3, tarifa técnica base 0,70 UF/HH, factor provisional 100% y contingencia 20% aplicada al total. Los parámetros internos se mantienen separados del precio comercial en la futura interfaz.

Prioridades de integración: cotejar los códigos, reglas y versiones del snapshot v2.3 con el catálogo v2.6 activo de ISM-PROJECT (21 servicios/255 actividades frente a 22 servicios/264 actividades, ver revisión QuoteFlow). Consolidar un catálogo maestro y reglas versionadas de valoración. La tarifa de GuideFlow admite override operativo por entorno, que deberá gobernarse junto con el motor CPQ.

La validación actual comprueba datos de contacto y seguridad, y el servidor reconstruye actividades desde el catálogo. Para un producto autónomo conviene validar todos los identificadores de respuesta, incompatibilidades, contexto del catálogo y versión de cuestionario; aplicar un esquema de contrato, deduplicación y registro duradero con estado de envío. El endpoint envía el correo directamente; un fallo de correo o cierre del flujo puede impedir que la solicitud quede disponible.

## 7. Arquitectura y relación con otros productos ISM

```
GuideFlow (preguntas / reglas / recomendaciones)
    contexto, respuestas, decisiones y códigos sugeridos
                       |
QuoteFlow (servicios / opciones / precio UF / revisión)
                       |
ISM-PROJECT (lead / oportunidad / propuesta / contrato)
                       |
Productos y servicios seleccionados
CareOps · Stock · MeetFlow · DocFlow · BookingFlow · CommerceFlow · SiteFlow
```

Propuesta de producto: GuideFlow debe funcionar como solución independiente para diagnosticar necesidades y generar leads, e integrarse con el cotizador y CRM cuando el cliente lo requiere. QuoteFlow cumple el papel de CPQ. ISM-PROJECT mantiene la oportunidad, las decisiones comerciales, la formalización y el proyecto.

La web actual comparte identidad, enlaces por producto/contexto y fuente técnica con QuoteFlow. Requiere contratos adicionales para que las respuestas se conviertan en una configuración real con versión, IDs, cantidades y decisiones visibles/revisables. El ingreso de oportunidad debe ser idempotente, con trazabilidad de origen y consentimiento.

Para reutilizar GuideFlow en otras empresas, separar definición del cuestionario, catálogo, reglas, resultado, canal de captación y analítica de la presentación particular. Proponer un panel de administración de preguntas, opciones, condiciones, explicaciones, resultados, reglas de derivación, marca, dominio, contactos y plantillas. La configuración y acceso a leads deben estar aislados por empresa. La instancia inicial puede ser dedicada hasta contar con aislamiento multiempresa probado.

## 8. Evolución de la oferta de diagnóstico ISM

La guía actual pregunta principalmente por una web y acciones de cliente. Una versión de diagnóstico empresarial debe empezar por el objetivo de negocio y profundizar según la familia de soluciones.

| Familia de necesidad | Preguntas de calificación y recomendación funcional |
|---|---|
| Clientes y ventas | Cómo llegan consultas, quién cotiza, etapas y aprobaciones. Recomendar ISM-PROJECT, QuoteFlow o GuideFlow según necesidad. |
| Inventario y bodegas | Número de bodegas, movimientos, usuarios y reportes. Recomendar ISM Stock (StockFlow propuesto). |
| Servicios de salud | Número de profesionales, prestaciones, cobertura, disponibilidad y reservas. Recomendar CareOps si aplica. |
| Documentación y operaciones | Derivar documentos y versiones a DocFlow, acciones y plazos a ISM-PROJECT, y bodegas y herramientas a Stock. No duplicar el alcance en la cotización. |
| Comercio, presencia y reservas | Catálogo, pedidos, pagos, disponibilidad, canal web. Evaluar CommerceFlow, SiteFlow, BookingFlow y pagos. |
| Integraciones / automatización | Sistemas, frecuencia, datos de origen y destino, decisiones manuales y excepciones. Evaluar desarrollo e integración. |

El diagnóstico futuro debe admitir múltiples necesidades, elementos por confirmar y motivos de recomendación. Ofrecer acciones de continuar al producto, configurar alcance en QuoteFlow o solicitar evaluación humana. Si se presenta una referencia de precio al público, usar un valor autorizado de CPQ expresado en UF, con condiciones y alcance definidos.

## 9. Modalidades comerciales

| Modalidad propuesta | Alcance |
|---|---|
| GuideFlow Web | Asistente integrado al sitio, cuestionario personalizado, reglas, resumen, recomendación y contacto. Parte de la base verificada. |
| GuideFlow Profesional | Editor de diagnósticos, versiones, reglas de recomendación, scoring, registro de leads, filtros, analítica de conversión y roles. Evolución a implementar. |
| GuideFlow Integrado | Derivación a QuoteFlow, CRM de ISM-PROJECT u otro CRM, notificaciones y automatización de seguimiento. Evolución a certificar. |

Modelo comercial: implementación y continuidad en UF según cantidad de cuestionarios y ramas, rubros, preguntas, catálogo, complejidad de reglas, canales de contacto, usuarios, reportes e integraciones. Las cifras de implementación existentes del catálogo público deberán revisarse antes de aprobar la oferta. No se fija una nueva tarifa.

## 10. Roadmap y criterios de aceptación

| Fase | Entregable | Cierre verificable |
|---|---|---|
| 0. Estabilizar experiencia | Corregir tarjeta de recomendación, revisar escritorio/móvil, navegación, teclado y recuperar avance no sensible por sesión. | Título/recomendación legibles, flujo completo y recarga recuperable, sin datos de contacto persistidos en navegador. |
| 1. Consolidador de reglas | Cuestionario versionado, validación de respuestas y matriz de reglas por familia empresarial. | Casos de cada familia, múltiples necesidades, decisiones aceptadas/descartadas, exclusiones y coherencia de respuestas. |
| 2. Captación durable | Guardar lead con origen, consentimiento, estado, contacto y referencia, notificar con reintentos y deduplicación. | Solicitud ficticia persistida, entrega de prueba y recuperación ante fallos; una sola entrada por reintento. |
| 3. Vínculo QuoteFlow | Alinear catálogo, traducir respuestas a códigos/alcance, revisar importe en UF. | Coinciden módulos, cantidades, reglas y alcance con el configurador, dentro de la versión aprobada. |
| 4. Integración CRM | Alta y seguimiento de oportunidad, calificación y estados en ISM-PROJECT u otros CRM. | Ingreso idempotente, trazabilidad a propuesta y permisos por empresa. |
| 5. Administración y analítica | Editor de flujos/reglas, plantilla de marca, versiones, reportes de embudo y permisos. | Segunda instancia o empresa de prueba con catálogo propio, aislamiento y métricas representativas. |
| 6. Asistencia avanzada | Scoring, derivación y recomendaciones conversacionales opcionales, según necesidad. | Reglas auditables, evaluación de precisión y opción de revisión humana. |

## 11. Guía de venta

Preguntas de diagnóstico: ¿qué productos o servicios suele solicitar un visitante?, ¿qué datos necesita el equipo antes de contactar?, ¿qué preguntas se repiten?, ¿qué combinaciones deberían recomendarse o excluirse?, ¿cuándo se considera un prospecto calificado?, ¿quién gestionará las solicitudes?, ¿qué CRM utiliza?, ¿hay categorías reguladas o datos sensibles?, ¿cuántos recorridos, variantes y marcas necesita?, ¿qué indicadores quiere medir?

Demostración: realizar recorrido con caso sintético, mostrar mapa dinámico y recomendaciones, agregar y rechazar sugerencias, revisar resumen y llegar al formulario. La demostración de envío se realizará en un entorno de prueba acreditado. Mostrar la conexión CPQ/CRM cuando el contrato de integración esté validado.

Indicadores futuro: tasa de inicio/completitud, abandono por etapa, aceptación de sugerencias, solicitudes guardadas, prospección calificada, tiempo hasta contacto, conversión a oportunidad y a cotización, diferencias entre diagnóstico y alcance aprobado. Establecer línea base y metas por instalación.

## 12. Fuentes

- [Guía Web ISM pública](https://ismdeveloper.cl/guia-web/), revisión de navegador 17–18/12/2026.
- [Código del sitio en commit de producción](https://github.com/ISM-WebDeveloper/ism-developer-web/tree/0dc30b43f808e89bf3eae7de6b07fa41c69caceb): `guia-web/index.html`, `assets/js/guia-web.js`, `assets/css/guia-web.css`, `api/pre-cotizacion.js`, `api/_config/guide-technical-rules.js`, `scripts/test-guide-calibration.mjs`.
- [Auditoría histórica Guía Web](quality/REPORTE_AUDITORIA_INTEGRAL_GUIA_WEB_2026-08-13.md), 13/08/2026.
- [ISM QuoteFlow](ISM_QUOTEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) e [ISM-PROJECT](ISM_PROJECT_ANALISIS_Y_OFERTA_COMERCIAL.md), revisiones individuales previas.
- [Salesforce, Guided Selling](https://help.salesforce.com/s/articleView?id=sales.cpq_guided_selling.htm&language=en_US).
