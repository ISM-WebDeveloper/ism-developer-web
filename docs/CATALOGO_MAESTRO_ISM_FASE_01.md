# Catálogo maestro de ISM-PROJECT y soluciones modulares

**Versión 2.0 — cierre de la fase 1**  
ISM Developer Studio SpA · 19 de diciembre de 2026

## 1. Arquitectura de marca

ISM Developer Studio SpA desarrolla software de gestión empresarial, automatización de procesos y soluciones digitales personalizadas. ISM-PROJECT es la plataforma empresarial principal, acompañada de los sistemas especializados CareOps y Stock. Su oferta de soluciones modulares utiliza nombres breves acompañados de la denominación del sistema en español. La revisión individual confirma las identidades ISM-PROJECT y CareOps; la familia Flow constituye una propuesta de naming para las restantes soluciones.

La gestión comercial, los clientes y oportunidades, la gestión de proyectos, horas, actividades, documentos y cobros constituyen capacidades de la plataforma principal según su alcance. Sus módulos amplían la oferta con aplicaciones específicas. Cada solución tendrá una ficha de alcance, evidencia y condición de implementación.

Los nombres de esta versión son una propuesta de identidad comercial. Los estados distinguen el alcance declarado por la oferta existente, las versiones en evolución, las betas y los conceptos nuevos. La integración técnica entre módulos requiere comprobación por versión.

## 2. Catálogo de marcas y soluciones

| Marca comercial | Denominación en español | Clasificación funcional | Estado de referencia |
|---|---|---|---|
| **ISM-PROJECT** | Plataforma de gestión empresarial modular para servicios y proyectos | CRM + PMS, capacidades PSA y evolución ERP | Plataforma principal publicada, commit y 148 migraciones coincidentes; 495 pruebas Node aprobadas; adaptación para clientes y certificación por dominio pendientes |
| **ISM Stock** (StockFlow propuesto) | Sistema de gestión de inventarios y bodegas periféricas | IMS, funciones iniciales WMS | Piloto CIP publicado y CORE recuperado; exportación y recertificación pendientes |
| **ISM CommerceFlow** | Catálogo online y comercio electrónico | Venta asistida por WhatsApp e IMS básico | Catálogo por comercio. Maige Palace como referencia. Pedidos y pago integrado por etapas. |
| **ISM QuoteFlow** | Sistema de configuración, precios y cotizaciones | CPQ inicial | Configurador público v2.3, precio en UF y exportaciones PDF/XLSX comprobados. Catálogo v2.6 de ISM-PROJECT por alinear e integración por consolidar |
| **ISM GuideFlow** | Sistema de diagnóstico y orientación comercial | Guided Selling y calificación inicial de leads; relación CRM/CPQ | Guía pública verificada hasta formulario, motor de reglas y valorización técnica probados; captación durable e integraciones pendientes |
| **ISM BookingFlow** | Agenda y reserva de horas online | Gestión de citas y disponibilidad | Oferta inicial de una agenda y hasta diez servicios. Caso sectorial verificado en BadiaSalud y piloto autónomo pendiente. |
| **ISM MeetFlow** | Gestión de reuniones, actas y acuerdos | Gestión de reuniones vinculada a proyectos (PMS) y documentos (DMS) | Agenda integrada en ISM-PROJECT. Actas con datos ficticios y selección de compromisos probadas. Piloto real pendiente. |
| **ISM CareOps** | Sistema de gestión de servicios de salud y reservas | PM · Practice Management; agenda y reservas, relación PSA/CRM | Administración central v1.0.0 y primer caso público BadiaSalud; expansión por validar |
| **ISM SiteFlow** | Presencia digital y desarrollo de páginas web | Desarrollo web, captación y SEO inicial. CMS cuando se contrata edición de contenidos. | Disponible bajo ISM Presencia Digital. Cinco casos directos y un ejemplo complementario de comercio. |
| **ISM DocFlow** | Gestión documental electrónica | DMS | Piloto propuesto en el portal cliente de ISM-PROJECT. Recorrido documental probado por componentes con datos ficticios. |

## 3. Definiciones y funcionalidades

### ISM-PROJECT — Plataforma de gestión empresarial modular

**CRM**, Customer Relationship Management, gestión de relaciones con clientes. **PMS**, Project Management System, sistema de gestión de proyectos. **PSA**, Professional Services Automation, automatización de servicios profesionales. La evolución **ERP**, Enterprise Resource Planning, planificación de recursos empresariales, dependerá de los módulos y procesos financieros y operacionales integrados.

Conecta la gestión comercial con la ejecución de servicios y proyectos, centralizando información, personas y seguimiento empresarial.

- Alcance documentado y publicado: clientes, contactos, oportunidades, cotizaciones en UF, contratación y baseline, activación y gestión de proyectos, cobros, etapas, documentos, portales de prospectos y clientes, reportes PDF/XLSX, agenda Meeting y finanzas operativas.
- Capacidades históricas recuperadas para incorporar: Lecasse Business Hub, registro de horas y actividades, responsables, filtros y exportaciones. La integración efectiva y el cálculo de costos reales quedan por validar.
- Evolución: configuración por empresa, gestión integrada de recursos, rentabilidad, automatizaciones, tesorería certificada y conectividad con módulos. Mercado Pago cuenta con funciones desplegadas, con validación real de pagos pendiente.
- Diagnóstico técnico y propuesta comercial en [ISM-PROJECT](ISM_PROJECT_ANALISIS_Y_OFERTA_COMERCIAL.md).

**Diez soluciones comerciales.** La oferta reúne ISM-PROJECT, CareOps, Stock y siete módulos. Los pagos son una integración transversal. El seguimiento de actividades y plazos ya forma parte de ISM-PROJECT. Cada sistema conserva sus decisiones operativas. Si una función está incluida en el alcance contratado, se presenta y cotiza una sola vez.

### ISM Stock (StockFlow propuesto) — Inventarios y bodegas periféricas

**IMS**, Inventory Management System, sistema de gestión de inventarios. **WMS**, Warehouse Management System, sistema de gestión de almacenes; cobertura inicial de bodega.

Controla existencias, entradas y salidas de productos, insumos o herramientas, con trazabilidad por ubicación, movimiento y responsable.

- Alcance recuperado en GBP6CApp, CipSuizcorp e ISM Gestión Control: productos, categorías, stock, recepción con aprobación, entrega con validación de saldo, roles, historial, alertas, importación Excel y herramientas serializadas.
- Estado: piloto CIP con autenticación pública, pendiente recertificación funcional. La exportación PDF/Excel está deshabilitada en código. La evolución Gestión Control actualmente presenta un error de configuración de Supabase.
- Evolución: exportación CSV/XLSX y PDF, traslados, conteos, reposición, códigos de barras, lotes, compras, preparación de pedidos y despacho. Alcance inicial propuesto de una empresa y hasta tres bodegas, sujeto a validación.
- Relación: CORE operativo configurable de inventario, vinculación futura con ISM-PROJECT, CommerceFlow y DocFlow. El nombre definitivo permanece pendiente de confirmación.
- Diagnóstico y propuesta comercial detallados en [ISM Stock](ISM_STOCK_ANALISIS_Y_OFERTA_COMERCIAL.md).

### ISM CommerceFlow — Catálogo online y comercio electrónico

Módulo de comercio digital con venta asistida por WhatsApp e inventario básico (**IMS**, *Inventory Management System*).

La tienda publica su colección y mantiene precios y disponibilidad. El cliente elige una pieza y su talla, y puede enviar la consulta con el código y el enlace a la ficha. El comercio confirma stock, pago y entrega.

- La oferta inicial cubre un negocio, panel, categorías, productos, imágenes, precios, stock básico y carga de hasta 30 productos. Las variantes se definen por rubro.
- Maige Palace aporta el caso de joyería. La portada pública respondió el 18 de diciembre. La consulta del catálogo falló por resolución DNS. Se verificaron fichas, tallas, precios y mensajes en una copia local con productos ficticios. Revalidar antes de una demostración en vivo.
- La base Boutique contiene funciones de ventas y clientes que requieren adaptación. El carrito, los pedidos, el pago integrado y el despacho se cotizan por separado. Un punto de venta físico sería una ampliación independiente.
- SiteFlow aporta la presencia web. ISM Stock puede centralizar existencias si se acuerda la integración. Conservar `ism-boutique` para mantener enlaces y cotizaciones.
- [Diagnóstico, modalidades y guía de venta de ISM CommerceFlow](ISM_COMMERCEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md).

### ISM QuoteFlow — Configuración, precios y cotizaciones

**CPQ**, Configure, Price, Quote, sistema de configuración, precios y cotización.

Transforma opciones, actividades y reglas de un servicio o producto en una estimación comercial estructurada para la evaluación y cotización.

- Alcance comprobado: catálogo público v2.3 de 6 líneas, 21 servicios y 255 actividades, con opciones obligatorias y opcionales, cantidades, presets, advertencias, cálculo del importe referencial en UF, revisión y exportación a PDF y Excel. Se verificó el cambio de cantidad y ambas descargas en el sitio publicado.
- Evolución: alinear el catálogo v2.3 con la versión activa v2.6 de ISM-PROJECT, recálculo autoritativo de servidor, configuración por empresa, propuestas formales, aprobación comercial, versiones e integración con CRM y contratos.
- Relación: GuideFlow orienta la necesidad inicial y QuoteFlow estructura su alcance; la solicitud pública se tramita por correo previsto en código. ISM-PROJECT dispone de alcance y valoración versionados. Integración automática y envío real por validar.
- Diagnóstico y oferta comercial en [ISM QuoteFlow](ISM_QUOTEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md).

### ISM GuideFlow — Diagnóstico y orientación comercial

Venta guiada (Guided Selling) y diagnóstico de necesidades. Relación funcional con CRM y CPQ.

Conduce al prospecto por un recorrido de preguntas y opciones para identificar su necesidad, recomendar una solución y preparar una consulta comercial.

- Alcance comprobado: ocho pasos numerados, preguntas, reglas determinísticas, cuatro estados de madurez, mapa dinámico, recomendaciones aceptadas/descartadas/pendientes, resumen y formulario con Turnstile y canal interno Resend. Dos recorridos públicos verificados en escritorio y móvil hasta el formulario; envío real pendiente.
- Evolución: corregir la presentación de la tarjeta de recomendación, recuperación de avance, diagnóstico por familia empresarial, registro de leads, reglas versionadas, scoring, catálogo común y conexión con QuoteFlow e ISM-PROJECT.
- La clasificación describe venta guiada y calificación inicial. Las funciones de CRM, automatización e IA dependen del alcance implementado.
- Diagnóstico y oferta comercial en [ISM GuideFlow](ISM_GUIDEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md).

### ISM BookingFlow — Agenda y reserva de horas online

Gestión de citas y disponibilidad (Appointment Scheduling and Booking).

Permite publicar horarios, recibir reservas y administrar la agenda de atención de profesionales, comercios o servicios.

- La oferta inicial contempla una agenda, hasta diez servicios, horarios, bloqueos y revisión de solicitudes por el profesional.
- BadiaSalud aporta un caso público con selección de servicio, comuna y hora. Se probaron localmente la solicitud, la espera y los reintentos con datos ficticios. La disponibilidad usa bloques por profesional.
- Maciel Gumera aporta una referencia de confirmación directa en código. Quedan por validar el piloto fuera de salud, la duración variable y las opciones de equipos, pagos, recordatorios y calendarios externos.
- SiteFlow aporta el canal web, CareOps gestiona servicios de salud y MeetFlow coordina reuniones y acuerdos. La integración técnica entre agendas queda por definir.
- [Diagnóstico, modalidades y guía de venta de ISM BookingFlow](ISM_BOOKINGFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md).

### ISM MeetFlow — Gestión de reuniones, actas y acuerdos

Gestión de reuniones (*Meeting Management*). ISM-PROJECT aporta el contexto de la oportunidad, el cliente y el proyecto. MeetFlow organiza la sesión, la revisión del acta y el registro de compromisos.

El equipo puede distinguir lo que se decidió de lo que quedó pendiente, indicar responsables y plazos y elegir qué puntos aceptados trasladar a la operación.

- **Base existente.** Agenda semanal, solicitudes, invitados, confirmación, reprogramación y cancelación. La beta privada de diciembre documenta pruebas en oportunidades y proyectos ficticios.
- **Actas en prueba.** Versiones, observaciones, aprobación interna, PDF privado y archivo. El registro de acuerdos y tareas como acciones internas y de requerimientos en la oportunidad exige selección explícita.
- **Piloto propuesto.** Habilitar una sesión real con notas manuales autorizadas y seguimiento hasta el cierre de una tarea. En la revisión del 18 de diciembre el formulario público no estaba publicado y la generación de actas seguía restringida a pruebas.
- **Relaciones.** BookingFlow gestiona reservas de servicios. MeetFlow gestiona decisiones. DocFlow podría conservar la versión aprobada y su procedencia. Validar por separado videollamadas, transcripción, IA y distribución externa.
- [Diagnóstico, piloto y guía comercial de ISM MeetFlow](ISM_MEETFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md).

### ISM CareOps — Gestión de servicios de salud y reservas

**PM**, Practice Management, gestión administrativa de servicios profesionales de salud; agenda y reservas (Appointment Scheduling & Booking), con relaciones funcionales PSA y CRM.

Administra cuentas independientes de profesionales de salud sobre un backend compartido, con marca, prestaciones, cobertura y agenda propias. BadiaSalud es el primer caso público comprobado.

- Alcance documentado: alta y gestión de cuentas, profesional principal, usuarios, dominios, prestaciones, comunas, disponibilidad, agenda, reservas y lista de espera. Panel central CareOps 1.0.0 y frontend BadiaSalud publicados.
- Evolución: consolidación del backend, plantilla de frontend configurable, segunda cuenta piloto y pruebas con 10 o más cuentas. Posteriormente, centros multiprofesionales, directorio y ampliaciones.
- Relación: capacidades de agenda relacionadas con BookingFlow, documentación con DocFlow y presencia digital con SiteFlow. La integración técnica se definirá individualmente.
- Estado: producto existente con administración central y caso publicado. La escalabilidad y la integración con ISM-PROJECT permanecen por validar.
- Diagnóstico y propuesta comercial detallados en [ISM CareOps](ISM_CAREOPS_ANALISIS_Y_OFERTA_COMERCIAL.md).

### ISM SiteFlow — Presencia digital y desarrollo de páginas web

Desarrolla el canal web de una marca para que sus clientes entiendan qué ofrece, revisen ejemplos de su trabajo y puedan contactarla. La oferta incluye diseño adaptable y optimización inicial para buscadores (SEO). La clasificación **CMS** (*Content Management System*) corresponde a proyectos con administración de contenido por parte del cliente.

- **Configuración inicial.** Una marca, portada, navegación, tres secciones estándar de contenido, una sección de servicios, un formulario, WhatsApp, redes, ubicación, revisión y publicación. Las cantidades se ajustan por proyecto.
- **Evidencia.** Proestakis, Lecasse, Siempre Contigo, Maciel Gumera y BadiaSalud. La portada de Maige Palace muestra el vínculo con CommerceFlow. La carga dinámica de su colección sigue pendiente de revalidación.
- **Cotización.** El servicio `WEB-01` con 18 actividades mostró 6,24 UF referenciales en la revisión. El plazo del portafolio es de 10 a 15 días hábiles. Confirmar alcance, gastos recurrentes y precio antes de emitir la propuesta.
- **Ampliaciones.** Evaluar idiomas, páginas adicionales, CMS, analítica e integraciones. Si CareOps, BookingFlow o CommerceFlow ya cubren parte del sitio, presupuestar únicamente la diferencia. Un formulario de contacto no requiere por sí solo QuoteFlow.
- [Diagnóstico, casos y guía de venta de ISM SiteFlow](ISM_SITEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md).

### ISM DocFlow — Gestión documental electrónica

**DMS**, Document Management System, sistema de gestión documental electrónica.

El módulo propone reunir en un expediente lo que el equipo solicitó, lo que entregó el cliente y la versión que aprobó cada responsable.

- **Referencia interna.** Atención en el portal de ISM-PROJECT, desde la solicitud de antecedentes y los archivos por etapa hasta las correcciones de un entregable y la conformidad final.
- **Base existente.** Archivos privados por proyecto, versiones, asignación de pendientes, comentarios y decisiones por versión. El portal distingue entregas parciales y cierre. Las pantallas se probaron localmente con servicios simulados.
- **Piloto propuesto.** Una ficha por documento, búsqueda por cliente, proyecto, tipo y estado e historial de decisiones. Validar permisos entre proyectos y persistencia con cuentas de prueba.
- **Evolución.** Vencimientos configurables, conservación por tipo, revisión en varios niveles y proveedor de firma según necesidad. Evaluar actas de MeetFlow, propuestas de QuoteFlow y evidencias de ejecución de ISM-PROJECT.
- [Diagnóstico, piloto y guía comercial de ISM DocFlow](ISM_DOCFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md).

## 4. Matriz de las 20 clasificaciones empresariales

| Sigla | Definición | Correspondencia comercial |
|---|---|---|
| CRM | Gestión de relaciones con clientes | ISM-PROJECT, gestión de oportunidades y clientes. |
| PSA | Automatización de servicios profesionales | ISM-PROJECT, proyectos, horas, seguimiento y cobros. Alcance profesional por validar. |
| ERP | Planificación de recursos empresariales | Evolución modular de ISM-PROJECT, sujeta a integración de procesos y finanzas. |
| PMS | Sistema de gestión de proyectos | ISM-PROJECT. |
| WMS | Sistema de gestión de almacenes | ISM Stock, cobertura inicial de bodegas. |
| IMS | Sistema de gestión de inventarios | ISM Stock e inventario básico en CommerceFlow. |
| EAM | Gestión de activos empresariales | Stock contempla herramientas. La gestión integral de activos queda por validar. |
| CMMS | Sistema de gestión de mantenimiento | Stock incluye mantenciones de herramientas en el código revisado. Cobertura integral pendiente de validación. |
| HRMS | Sistema de gestión de recursos humanos | Solución futura por evaluar dentro de la plataforma. |
| ATS | Sistema de seguimiento de postulantes | Solución futura por evaluar dentro de recursos humanos. |
| DMS | Sistema de gestión documental electrónica | DocFlow, piloto propuesto sobre el portal de ISM-PROJECT. |
| BPM / BPMS | Gestión de procesos de negocio y sistema que los modela y ejecuta | ISM-PROJECT incorpora etapas y acciones. Un motor de procesos configurable sigue pendiente de validación. |
| BI | Inteligencia de negocios | Evolución de analítica integrada a partir de los reportes empresariales. |
| MIS | Sistema de información gerencial | Reportería y paneles de gestión de la plataforma; alcance gerencial por validar. |
| CMS | Sistema de gestión de contenidos | SiteFlow, cuando se incorpore administración de contenidos. |
| LMS | Sistema de gestión del aprendizaje | Solución futura por evaluar para empresas y formación. |
| POS | Sistema de punto de venta | Ampliación de CommerceFlow. |
| OMS | Sistema de gestión de pedidos | Ampliación de CommerceFlow. |
| CPQ | Configuración, precios y cotización | QuoteFlow, alcance inicial. |
| FSM | Gestión de servicios en terreno | Necesidad por evaluar, sin oferta independiente definida. |

## 5. Correspondencias con casos e identificadores actuales

| Solución | Identificador comercial/técnico actual o propuesto | Casos relacionados en el sitio |
|---|---|---|
| ISM-PROJECT | `ism-project-suite` (propuesto); conservar `ism-project` y `tool-service-hours` como referencias al alcance histórico de proyectos y horas | Lecasse IT Services, relación histórica por comprobar |
| ISM Stock | `ism-stock`, alias `ism-stock-control`, `tool-warehouse-control` y `control-gestion` | CIP Stock y CipSuizcorp como antecedentes. Uso comercial y recertificación pendientes. |
| ISM CommerceFlow | `ism-boutique` | Maige Palace, catálogo de joyería y consulta asistida por WhatsApp. Catálogo en vivo pendiente de revalidación. |
| ISM QuoteFlow | `ism-configurador`, alias `tool-service-sizing` | Configurador público de ISM |
| ISM GuideFlow | `ism-asistente`, alias `guia-web` | Guía pública de ISM |
| ISM BookingFlow | `ism-reservas`, alias `tool-availability-agenda` | BadiaSalud como caso sectorial y Maciel Gumera como antecedente técnico de agenda directa |
| ISM MeetFlow | `ism-meeting` (propuesto) | Revisión de diseño en ISM-PROJECT con datos ficticios. Acta y compromisos en beta interna. |
| ISM CareOps | `ism-careops` (propuesto para el catálogo) | BadiaSalud, aplicación cliente del motor compartido |
| ISM SiteFlow | `ism-presencia-digital` · WEB-01 | Proestakis, Lecasse, Siempre Contigo, Maciel Gumera y BadiaSalud. Maige Palace como vínculo con CommerceFlow. |
| ISM DocFlow | `ism-docflow` (propuesto) | Atención del cliente en ISM-PROJECT. Demostración interna de solicitud, versiones y conformidad. |

Los enlaces históricos a proyectos y horas deben seguir llegando a la descripción de ese alcance dentro de ISM-PROJECT. El preset actual de configuración de proyectos y horas tendrá su correspondencia de alcance previa, diferenciada de una evaluación del sistema empresarial completo.

**Compatibilidad de ISM Control.** Conservar `ism-control` y su alias `ism-gestion-control` para consultar el alcance histórico. En la migración web, orientar las solicitudes nuevas a ISM-PROJECT para seguimiento, o a Stock para inventario y herramientas. Evitar sumar una tarifa adicional por funciones ya incluidas. [Fundamento de la decisión](ISM_OPSFLOW_ANALISIS_Y_DECISION_DE_PRODUCTO.md).

## 6. Contrato conceptual del catálogo compartido

La fase 3 materializará un registro de catálogo de plataforma y módulos, utilizado por la portada, el portafolio, el diagnóstico y el cotizador.

| Campo | Contenido |
|---|---|
| Identidad | ID estable, nombre comercial, nombre en español, tipo de entrada (plataforma o módulo) y referencia a la plataforma. |
| Clasificación | Familia, clasificación principal, siglas relacionadas y condición de cada capacidad (actual, básica, propuesta o pendiente). |
| Oferta | Descripción, funciones, alcance base, evolución, estado de referencia y modalidades de implementación verificadas. |
| Evidencia | Casos, capturas, demostraciones y fuente de respaldo. |
| Cotización | Presets de alcance existentes, versión, estimación en UF una vez calibrada y ruta comercial adecuada al estado. |
| Compatibilidad | Alias, enlaces antiguos, parámetros de producto y relación con la configuración histórica. |

La marca, la disponibilidad y la clasificación funcional de cada entrada deberán ser coherentes al consultar cualquiera de las interfaces. Las capacidades sin validación estarán identificadas como propuestas o futuras y su acción comercial será la evaluación de necesidades.

## 7. Cierre de la fase 1

**Cierre documental y comercial · 19 de diciembre de 2026.** Catálogo preparado para diseñar la navegación y las fichas en fase 2. El estado comercial de cada entrada figura en la sección 2. Los enlaces a presentaciones abren el material de ISM en ChatGPT y requieren acceso a su espacio.

| Solución | Alcance | Análisis y guía | Material comercial |
|---|---|---|---|
| ISM-PROJECT | Plataforma empresarial | [Diagnóstico](ISM_PROJECT_ANALISIS_Y_OFERTA_COMERCIAL.md) | [Presentación](https://chatgpt.com/space/page_26a2b3eaaa74819185fed345a7569ec5) |
| ISM CareOps | Profesionales de salud | [Diagnóstico](ISM_CAREOPS_ANALISIS_Y_OFERTA_COMERCIAL.md) | [Presentación](https://chatgpt.com/space/page_b696a20cac3881919c0af83c3085fd2e) |
| ISM Stock | Inventarios y bodegas | [Diagnóstico](ISM_STOCK_ANALISIS_Y_OFERTA_COMERCIAL.md) | [Presentación](https://chatgpt.com/space/page_878031bad4488191b2b378fd54c5c8ad) |
| ISM QuoteFlow | Cotizaciones | [Diagnóstico](ISM_QUOTEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | [Presentación](https://chatgpt.com/space/page_a24dc4d64f1c8191bc741bd83c9b33d3) |
| ISM GuideFlow | Diagnóstico comercial | [Diagnóstico](ISM_GUIDEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | [Presentación](https://chatgpt.com/space/page_872b76f3ed688191b05d85fea01db985) |
| ISM BookingFlow | Reserva de horas | [Diagnóstico](ISM_BOOKINGFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | [Presentación](https://chatgpt.com/space/page_6265a48067e08191b7b79be8e857c1ef) |
| ISM CommerceFlow | Catálogo y comercio electrónico | [Diagnóstico](ISM_COMMERCEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | [Presentación](https://chatgpt.com/space/page_4fe04ef9d9408191b2a89f730b8932b7) |
| ISM MeetFlow | Reuniones, actas y acuerdos | [Diagnóstico](ISM_MEETFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | [Presentación](https://chatgpt.com/space/page_2c483bba3d788191a13a521b0810d893) |
| ISM DocFlow | Gestión documental | [Diagnóstico](ISM_DOCFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | [Presentación](https://chatgpt.com/space/page_c2268aa8e58881919f157f5b165919c2) |
| ISM SiteFlow | Presencia digital y desarrollo web | [Diagnóstico](ISM_SITEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | [Presentación](https://chatgpt.com/space/page_b69a55c45d6081918c3de254eb13305a) |

### Comprobación de entregables

- [x] Diez ofertas únicas. Una plataforma principal, dos sistemas especializados y siete módulos.
- [x] Diez fichas con denominación en español, estado, alcance y relaciones con los demás productos.
- [x] Diez diagnósticos y diez presentaciones comerciales localizados y vinculados.
- [x] Veinte clasificaciones funcionales con su correspondencia o condición de desarrollo futuro.
- [x] Casos de referencia, identificadores, alias y contrato conceptual para la migración.
- [x] Revisión de solapamientos. La coordinación operativa se presenta en las soluciones que la incluyen y los pagos se evalúan como integración.

### Decisiones y límites del cierre

- **Nombres.** Se conserva ISM Stock como referencia de trabajo, coherente con su presentación. StockFlow es una propuesta de cambio de nombre del mismo sistema. No se registra una aprobación formal de ese cambio.
- **Oferta.** El [análisis de OpsFlow](ISM_OPSFLOW_ANALISIS_Y_DECISION_DE_PRODUCTO.md) es interno. El catálogo excluye una ficha y un cobro independientes. SiteFlow, la agenda y el catálogo comercial pueden compartir una interfaz sin cotizarla dos veces.
- **Antes de publicar.** Validar nomenclatura definitiva, tarifas en UF y continuidad, comprobar integraciones y acreditar los alcances aún en piloto. Mantener la evaluación como acción principal cuando no exista un precio o una demostración validados. Este cierre no supone autorización de publicación ni acredita funcionalidades futuras.
- **Fase 2.** Diseñar el mapa de navegación y las vistas de portada, catálogo y ficha en móvil y escritorio. Usar SiteFlow para ensayar una oferta disponible con casos y MeetFlow para un piloto sujeto a evaluación. La implementación del registro compartido corresponde a la fase 3.

[Hoja de ruta comercial](ROADMAP_EVOLUCION_COMERCIAL_ISM.md)

## 8. Referencias internas

- `src/index.home.html`: ocho soluciones, seis clientes y estados del catálogo público.
- `assets/js/portafolio-foto-lecasse-v8.js`: definiciones, alcances, casos, perfiles y alias históricos actuales.
- `apps/configurador-servicios/src/platforms/ism/ismSolutionPresets.ts`: configuraciones técnicas existentes.
- `docs/ROADMAP_EVOLUCION_COMERCIAL_ISM.md`: decisión de marca, fases y alcance de DocFlow.
- Repositorio ISMProyect, `README.md`: plataformas internas, flujo comercial y gestión de proyectos.
- Repositorio ISMProyect, `docs/10_PORTAL_CLIENTE_V2.md`: referencia documental del portal.
- Repositorio ISMProyect, `docs/ISM_MEETING_V1.md` e `Integracion ISM Meeting/40_BETA_ONLINE_ISM_MEETING.md`: alcance planificado y estado de la beta de reuniones.
