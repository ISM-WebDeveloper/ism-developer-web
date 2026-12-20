# Roadmap de evolución comercial de ISM Developer Studio SpA

**Fecha de referencia** · 19 de diciembre de 2026  
**Estado** · Fase 1 cerrada. Fase 2 con [propuesta de arquitectura y diseño](FASE_02_ARQUITECTURA_Y_DISENO_ISM.md) y [prototipo navegable para revisión](../src/fase-2/revision.html). Integración preparada en la [portada principal](../index.html), pendiente de publicación por Git.
**Alcance:** sitio comercial, identidad de productos, portafolio, diagnóstico y cotización.

## 1. Objetivo

Posicionar a ISM Developer Studio SpA como una empresa de software de gestión empresarial, automatización de procesos y soluciones digitales personalizadas. **ISM-PROJECT es el sistema empresarial completo y la marca principal de la oferta de software.** Sus soluciones modulares dispondrán de una ficha comercial que describa su clasificación funcional, problemas que resuelven, capacidades validadas, casos de aplicación y modalidad de implementación.

El recorrido comercial debe conectar el objetivo del prospecto con una solución, un diagnóstico de necesidades, una estimación en UF y una solicitud de evaluación.

## 2. Hoja de ruta

| Fase | Trabajo | Entregables | Criterio de cierre |
|---|---|---|---|
| 0. Diagnóstico | Revisar la web, sus productos, casos y canales comerciales. | Inventario del sitio y dirección estratégica. | Diagnóstico aceptado. Completada. |
| 1. Catálogo maestro | Definir nombres, funciones, límites y casos. | [Diez diagnósticos y presentaciones](CATALOGO_MAESTRO_ISM_FASE_01.md#7-cierre-de-la-fase-1), veinte clasificaciones y contrato conceptual. | Completada el 19 de diciembre de 2026. La disponibilidad y las condiciones de publicación se validan por solución. |
| 2. Arquitectura y diseño | Diseñar navegación, familias, fichas y portada. | [Mapa](../src/fase-2/index.html#mapa), [visor móvil y escritorio](../src/fase-2/revision.html) y [criterios de revisión](FASE_02_ARQUITECTURA_Y_DISENO_ISM.md#6-alcance-y-criterios-de-revisión). | Portada, navegación, catálogo y casos integrados y probados localmente. Publicación a cargo del titular del repositorio. |
| 3. Catálogo compartido | Implementar una fuente de datos común para el sitio, portafolio y configurador. | Registro de productos, categorías, alias, capacidades y relaciones. | El catálogo se distribuye a cada interfaz con identificadores y enlaces consistentes. |
| 4. Portafolio y comunicación | Integrar familias, fichas, casos, capturas y textos institucionales. | Secciones públicas, fichas de productos y casos relacionados. | Cada función publicada dispone de evidencia o de un estado de desarrollo explícito. |
| 5. Diagnóstico y cotización | Ampliar la Guía Web hacia un diagnóstico empresarial y conectar sus resultados al cotizador. | Preguntas por proceso, reglas de recomendación, contexto de producto y resumen en UF. | El prospecto puede pasar de la necesidad a una solicitud con alcance y precio coherentes. |
| 6. Material comercial | Preparar guías de venta, fichas, metodología y lenguaje comercial. | Guía de levantamiento, argumentos por producto, plantilla de propuesta y fichas de soluciones. | El asesor puede explicar las diferencias entre sistemas y registrar una oportunidad con el mismo catálogo. |
| 7. Validación y publicación | Ejecutar auditorías, pruebas de navegación y conversiones en previsualización. | Informe QA y versión lista para publicar. | Pruebas locales aprobadas, revisión del contenido y autorización específica de publicación. |

Las fases 1 y 2 definen la estructura. La fase 3 proporciona la base compartida para las fases 4 y 5. El material comercial puede prepararse con las fichas ya validadas. La publicación depende de los resultados de la fase 7.

## 3. Fase 1 — Catálogo maestro

### 3.1 Arquitectura comercial y nomenclatura

El [Catálogo maestro ISM-PROJECT — Fase 1](CATALOGO_MAESTRO_ISM_FASE_01.md) desarrolla la propuesta completa de nombres comerciales, las fichas de funcionalidades, la matriz de clasificaciones, los identificadores y el contrato conceptual del catálogo compartido.

La oferta se organiza alrededor de una única plataforma empresarial. ISM-PROJECT reúne la gestión de clientes, oportunidades, propuestas, proyectos, cobros, documentos y reportes, según las capacidades documentadas del backoffice actual. La estrategia comercial propone ofrecer implementaciones modulares según las necesidades y la madurez digital de cada empresa.

La jerarquía de nombres será ISM Developer Studio SpA como empresa, ISM-PROJECT como plataforma principal y una marca modular acompañada de su denominación en español. El patrón Flow constituye una propuesta para varios módulos, como **ISM DocFlow · Gestión documental electrónica**. Se mantiene la identidad ISM CareOps, respaldada por su producto existente. La fase 1 registra los nombres de trabajo revisados. Se conserva ISM Stock y se documenta StockFlow como alternativa para el mismo sistema.

Los usuarios, roles, contactos, permisos, trazabilidad y datos compartidos forman parte de la arquitectura común propuesta. La gestión de clientes y oportunidades, los documentos, cobros y reportes también se reconocerán por su alcance funcional dentro de la plataforma. Cada módulo explicará su problema empresarial y sus propias capacidades. Las modalidades de implementación individual e integración con ISM-PROJECT dependerán de sus capacidades técnicas validadas.

La plataforma ISM-PROJECT concentra la gestión de proyectos y reportes. Las capacidades históricas de registro de horas y actividades de Lecasse Business Hub serán parte de su evolución PSA, con integración por validar. El identificador `ism-project` se mantendrá como referencia de compatibilidad en la web y el cotizador. La oferta pública tendrá una sola identidad comercial para la gestión de proyectos. El seguimiento operativo se integra en el alcance de cada solución. El catálogo objetivo reúne una plataforma principal, dos sistemas especializados y siete módulos, más la integración transversal de pagos.

| Nombre histórico | Nombre funcional propuesto | Identificador actual | Clasificación y alcance por validar |
|---|---|---|---|
| ISM-PROJECT y producto histórico de proyectos y horas | **ISM-PROJECT · Plataforma empresarial modular** | Plataforma principal; `ism-project` como referencia histórica | CRM + PMS, capacidades PSA y evolución ERP. Comercial, portales, proyectos, cobros, finanzas y reuniones. Publicación coincide con GitHub y 148 migraciones; 495 pruebas Node aprobadas. Registro de horas de Lecasse por integrar. [Diagnóstico](ISM_PROJECT_ANALISIS_Y_OFERTA_COMERCIAL.md). |
| ISM Stock | **ISM Stock · Inventarios y bodegas periféricas** | `ism-stock` | IMS con funciones WMS iniciales. GBP6CApp y CIP Stock recuperados. Piloto CIP con acceso publicado; exportación pendiente y CORE Gestión Control por recertificar. [Diagnóstico](ISM_STOCK_ANALISIS_Y_OFERTA_COMERCIAL.md). |
| ISM Boutique | **ISM CommerceFlow · Catálogo online y comercio electrónico** | `ism-boutique` | Venta asistida por WhatsApp e IMS básico. Revalidar Maige Palace, probar pedidos y después incorporar pago y despacho. [Diagnóstico](ISM_COMMERCEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md). |
| ISM Configurador | **ISM QuoteFlow · Configuración y cotizaciones** | `ism-configurador` | CPQ inicial. Configurador público v2.3, precio en UF, cambio de cantidad y exportaciones PDF/XLSX verificados. Alinear con catálogo activo v2.6 de ISM-PROJECT y consolidar valoración de servidor, registro e integración. [Diagnóstico](ISM_QUOTEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md). |
| ISM Asistente | **ISM GuideFlow · Diagnóstico y orientación comercial** | `ism-asistente` | Guided Selling y calificación inicial de leads. Recorridos públicos hasta el formulario y reglas del backend comprobados; captación durable, diagnóstico por familia e integración CPQ/CRM pendientes. [Diagnóstico](ISM_GUIDEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md). |
| ISM Reservas / Agenda | **ISM BookingFlow · Agenda y reserva de horas online** | `ism-reservas` | Una agenda y hasta diez servicios. Revisión profesional en el piloto propuesto. Validar duración por bloque, concurrencia, avisos, cancelación y precio en UF. [Diagnóstico](ISM_BOOKINGFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md). |
| ISM Meeting | **ISM MeetFlow · Gestión de reuniones, actas y acuerdos** | `ism-meeting` (propuesto) | Agenda integrada y beta documental con sesiones ficticias. Validar una reunión real, acta manual, PDF privado y seguimiento de compromisos antes de ampliar integraciones. [Diagnóstico](ISM_MEETFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md). |
| ISM CareOps | **ISM CareOps · Gestión de servicios de salud y reservas** | `ism-careops` (propuesto para el catálogo) | PM · Practice Management; agenda y reservas. Plataforma central 1.0.0 y BadiaSalud publicados. Consolidación del backend y expansión a diez o más cuentas pendientes de validación. |
| ISM Presencia Digital | **ISM SiteFlow · Presencia digital y desarrollo de páginas web** | `ism-presencia-digital` | Sitios web y captación. CMS opcional. Configuración WEB-01 verificada en 6,24 UF referenciales. [Diagnóstico y guía comercial](ISM_SITEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md). |
| Nuevo módulo | **ISM DocFlow · Gestión documental electrónica** | `ism-docflow` (propuesto) | DMS. Piloto integrado en ISM-PROJECT por implementar. Reutilizar solicitudes, archivos, versiones y decisiones. [Diagnóstico](ISM_DOCFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md). |

Los estados de disponibilidad reproducen la situación declarada por el catálogo web y la documentación de los sistemas. Los nombres comerciales están definidos en la propuesta de cierre. La integración técnica, el alcance comercial y la modalidad de contratación de cada módulo se validarán individualmente.

### 3.2 Taxonomía empresarial

| Familia | Siglas y denominaciones | Relación inicial con ISM |
|---|---|---|
| Comercial y servicios profesionales | CRM (relaciones con clientes), PSA (automatización de servicios profesionales), CPQ (configuración, precios y cotización) | ISM-PROJECT, QuoteFlow y GuideFlow. |
| Operaciones, logística y activos | ERP (recursos empresariales), WMS (almacenes), IMS (inventarios), EAM (activos empresariales), CMMS (mantenimiento), FSM (servicios en terreno) | Stock para inventario y herramientas. ISM-PROJECT para seguimiento. ERP, EAM, CMMS y FSM quedan sujetos a validación de capacidades específicas. |
| Proyectos, procesos y documentación | PMS (proyectos), BPM (gestión de procesos de negocio), BPMS (software de gestión de procesos), DMS (documentos) | ISM-PROJECT y DocFlow. Evaluar BPMS según el alcance de sus flujos y automatizaciones. |
| Comercio y presencia digital | POS (punto de venta), OMS (pedidos), CMS (contenidos) | CommerceFlow y SiteFlow. Clasificación por las funciones de cada versión. |
| Personas y formación | HRMS (recursos humanos), ATS (seguimiento de postulantes), LMS (aprendizaje) | Categorías para evaluar en desarrollos personalizados o futuros productos. |
| Información y dirección | BI (inteligencia de negocios), MIS (información gerencial) | Reportería e indicadores vinculados a los sistemas. Evaluar la profundidad analítica antes de comercializarlos como BI o MIS. |

Cada ficha debe presentar el nombre español junto a las siglas pertinentes. Las siglas sirven para describir el alcance real de la solución y facilitar su búsqueda por necesidades empresariales.

### 3.3 Casos y evidencia

| Caso actual | Relación inicial | Trabajo de validación |
|---|---|---|
| BadiaSalud | ISM CareOps (aplicación cliente) + capacidades de SiteFlow y BookingFlow | Sitio público, catálogo y asistente de reserva comprobados. [Diagnóstico CareOps](ISM_CAREOPS_ANALISIS_Y_OFERTA_COMERCIAL.md). |
| CIP Stock / CipSuizcorp | ISM Stock (StockFlow propuesto) | Prototipo hospitalario GBP6CApp, piloto con autenticación pública y documentación de evolución del CORE. Uso efectivo por cliente pendiente de validación. [Diagnóstico Stock](ISM_STOCK_ANALISIS_Y_OFERTA_COMERCIAL.md). |
| Constructora Proestakis | SiteFlow | Servicios y cobertura en Antofagasta. Se abrió la solicitud de cotización que prepara el contacto por WhatsApp. |
| Lecasse IT Services | SiteFlow y antecedente PSA de ISM-PROJECT | Se comprobaron los servicios técnicos y la vía de asesoría. El registro de horas de Lecasse Business Hub sigue como antecedente separado. |
| Siempre Contigo | SiteFlow | Se verificó la navegación a contacto, con opciones de WhatsApp y correo. El envío requiere prueba autorizada. |
| Maige Palace | CommerceFlow y presencia de marca en SiteFlow | Portada verificada. La colección dinámica volvió a fallar en la revisión de diciembre. Usar solo la portada pública y mantener las demostraciones ficticias del catálogo identificadas. |
| Maciel Gumera | SiteFlow y antecedente de BookingFlow | Portadas en español, francés e inglés y contacto móvil comprobados. Verificar los horarios antes de mostrar la agenda. |
| Portal cliente de ISM-PROJECT | DocFlow | Referencia interna de atención documental. Componentes probados con datos ficticios. Validar el recorrido autenticado y la separación entre proyectos antes de publicar el caso como piloto operativo. |
| Reunión de revisión de diseño en ISM-PROJECT | MeetFlow | Caso ilustrativo con datos ficticios. La revisión interna del acta y el registro selectivo de compromisos son pasos separados. La distribución al cliente y la conexión con DocFlow quedan por validar. |

Para cada caso se registrará el tipo de evidencia disponible (captura del sistema, escena ilustrativa, enlace publicado, documentación o demostración). Esta información ayudará a presentar sus funcionalidades con precisión.

### 3.4 Datos de cada ficha del catálogo maestro

- Identificador estable, nombre funcional, plataforma principal, alias históricos y familia funcional.
- Descripción comercial, clasificación primaria y capacidades complementarias.
- Problema empresarial, público objetivo, funciones, módulos, alcance base y opciones de ampliación.
- Estado del módulo, modalidad de implementación individual o integrada, modalidad de acceso, evidencia y relaciones con casos.
- Identificador de configuración técnica, modalidad de cotización, precio referencial en UF cuando exista y plazo.
- Enlaces de ficha, demostración, diagnóstico, cotización y contacto.

La fuente de datos deberá permitir varias clasificaciones por producto y varias relaciones entre productos y casos. Los identificadores y alias actuales se conservarán durante la integración para que los enlaces existentes lleguen a la ficha correspondiente.

### 3.5 Primer bloque de trabajo

| Hito | Entregable | Estado |
|---|---|---|
| 1.1 Registrar inventario, evidencias y discrepancias de nombres. | Matrices de las secciones 3.1 a 3.3. | Completado. Casos y límites de verificación registrados en las fichas. |
| 1.2 Definir identidad de trabajo y condición comercial. | Una plataforma, dos sistemas especializados y siete módulos. | Completado. ISM Stock se conserva como nombre de trabajo. OpsFlow se excluye de la venta independiente. |
| 1.3 Completar clasificación y fichas. | Análisis y presentación comercial por solución. | Completado. Diez fichas, diez presentaciones y veinte clasificaciones. La aprobación de tarifas y la comprobación de pilotos se mantienen separadas. |
| 1.4 Diseñar contrato de datos y plan de compatibilidad. | Modelo conceptual, identificadores, alias, contexto de cotización y alcance de fase 3. | Definición conceptual preparada. Implementación en fase 3. |

**Estructura del catálogo.** ISM-PROJECT, CareOps y Stock concentran las tres ofertas de mayor alcance. QuoteFlow, GuideFlow, BookingFlow, CommerceFlow, MeetFlow, DocFlow y SiteFlow son las siete soluciones modulares. Los pagos online se ofrecen como integración transversal condicionada al proveedor y al comercio.

### 3.6 Ficha conceptual de ISM DocFlow

**ISM DocFlow · Sistema de gestión documental electrónica (DMS)**

Centraliza y organiza documentos empresariales para facilitar su consulta, control de versiones, revisión, aprobación y trazabilidad durante el ciclo de vida documental.

| Capacidad propuesta | Alcance funcional objetivo |
|---|---|
| Expedientes electrónicos | Organizar documentos por cliente, proyecto, área, tipo o proceso. |
| Registro y búsqueda | Asociar metadatos, responsables, fechas, estados y criterios de búsqueda. |
| Control de versiones | Mantener versiones, vigencia e historial de cambios. |
| Acceso y trazabilidad | Administrar permisos, visibilidad e historial de acciones por documento. |
| Revisión y aprobación | Gestionar solicitudes de revisión, responsables, decisiones y estados documentales. |
| Vencimientos | Controlar fechas de vigencia y avisos según el tipo de documento. |
| Integración con ISM-PROJECT | Relacionar documentos con clientes, oportunidades, proyectos, contratos y acuerdos. |

El caso de referencia es la atención del cliente en el portal de ISM-PROJECT. Ya existen solicitudes, archivos por etapa, versiones, revisión, conformidad dibujada y cierre por versión. Se comprobaron componentes con datos ficticios. El piloto comenzará con el manual de marca, las versiones de una portada y el informe de entrega de un sitio web.

1. Validar con cuentas de prueba que la solicitud pasa al equipo correcto y que cada usuario solo consulta sus archivos. Probar también una versión reemplazada durante la revisión.
2. Implementar una ficha consultable por documento que enlace los registros existentes, conserve las decisiones y separe la aprobación de un entregable de la conformidad final.
3. Ampliar a un segundo proceso tras evaluar búsqueda, tiempos de revisión y pendientes. Cotizar aparte vencimientos, políticas de conservación, aprobaciones múltiples y proveedor de firma.

### 3.7 Piloto de ISM MeetFlow

El caso conecta la reunión de revisión de una portada con las decisiones del equipo. MeetFlow conserva el contexto de la sesión y del acta. ISM-PROJECT recibe las acciones seleccionadas. DocFlow podría enlazar la versión aprobada sin duplicarla.

1. Probar en un entorno aislado una reunión con notas manuales autorizadas, revisión y aprobación interna. Verificar la separación de sesiones y los permisos del anfitrión y del revisor.
2. Registrar una tarea y un requerimiento, repetir la operación sin duplicarlos y comprobar el cierre en el destino. Verificar PDF privado y corrección posterior sin perder la versión anterior.
3. Evaluar por separado la agenda pública, la entrega al cliente, la integración documental y los proveedores de calendario, videollamada y transcripción. La ruta pública de demostración devolvió 404 en la revisión.

### 3.8 Seguimiento integrado de operaciones

La revisión de Gestión Control descarta una ficha y una tarifa propias para OpsFlow. ISM-PROJECT gestiona acciones, responsables y plazos. Stock decide sobre inventario y herramientas. El piloto de coordinación entre ambos es una propuesta técnica interna y queda fuera del recuento comercial.

1. Comprobar en ISM-PROJECT si un compromiso de MeetFlow puede cerrarse con autor, resultado y fecha. Diferenciar el cierre de marcarlo en atención.
2. Mostrar un pendiente de recepción de ISM Stock en la misma bandeja. Verificar permisos, reintentos y conciliación del estado. Solo ISM Stock decide y modifica existencias.
3. Medir tiempos, duplicados y pendientes sin responsable. Extraer un motor separado únicamente si ambos casos reutilizan reglas de ejecución. Evaluar órdenes de trabajo como producto independiente si aparece demanda comprobable.

Ver [evidencia técnica y criterios de decisión](ISM_OPSFLOW_ANALISIS_Y_DECISION_DE_PRODUCTO.md). Durante la migración de la web, retirar la ficha genérica de ISM Control del recorrido de venta nuevo y preservar las referencias históricas. Probar que la guía y el cotizador no añaden un segundo cargo por gestión operativa incluida en una solución.

### 3.9 Cierre de SiteFlow y paso a fase 2

SiteFlow agrupa presencia corporativa y desarrollo web. Se revisaron las portadas de seis clientes en escritorio y móvil. En el configurador, tres secciones estándar y un formulario dieron 6,24 UF. Al añadir una sección, el total pasó a 6,50 UF. Ambos resultados requieren revisión técnica. Conciliar la ficha en pesos, el valor en UF y el alcance mensual antes de publicar.

La fase 2 comienza con un mapa de navegación y las vistas de inicio, catálogo y detalle en escritorio y móvil. Probar tres recorridos en los prototipos.

1. **Sitio corporativo.** Elegir SiteFlow, ver Proestakis y llegar al cotizador con la configuración `ism-presencia-digital` precargada.
2. **Reserva o tienda.** Partir de BadiaSalud o Maige Palace y distinguir la presentación de marca de la función operativa. Evitar dos fichas del mismo cliente y cargos duplicados.
3. **Piloto.** Abrir MeetFlow, entender qué está probado y pedir una evaluación sin mostrar una tarifa de producción sin validar.

El cierre de fase 1 deja la arquitectura preparada. El desarrollo del catálogo compartido, la modificación del cotizador y la publicación conservan las etapas previstas.

## 4. Dirección de diseño y experiencia comercial

### Presentación de la plataforma y sus módulos

**ISM-PROJECT**  
Plataforma de gestión empresarial modular.  
Centraliza clientes, proyectos, información y procesos para conectar la gestión comercial con la ejecución y el seguimiento de una empresa.

**ISM Stock**  
Gestión de inventarios (IMS), con funciones de almacén (WMS).  
Controla existencias, entradas, salidas y movimientos, con trazabilidad por responsable.

**ISM DocFlow**  
Gestión documental electrónica (DMS).  
Piloto de gestión documental para seguir cada solicitud, saber quién debe responder y consultar qué versión aprobó el cliente.

**ISM SiteFlow**  
Presencia digital y desarrollo de páginas web.  
Presenta tus servicios, muestra tu trabajo y facilita que tus clientes te contacten desde su celular o computador.

La ficha de la plataforma tendrá acceso a su catálogo de módulos y la ficha de cada módulo explicará su propósito, alcance inicial, módulos relacionados y modalidades de implementación compatibles. Los servicios web, las herramientas de orientación y las soluciones sectoriales conservarán acceso directo desde las necesidades que resuelven.

### Navegación objetivo

Inicio · Soluciones · Servicios · Portafolio · Proceso · Contacto · Portal · Cotizar en UF.

La [propuesta de fase 2](FASE_02_ARQUITECTURA_Y_DISENO_ISM.md) agrupa las diez soluciones en cinco familias visibles. El menú mantiene la orientación por necesidad y separa los destinos de propuestas y proyectos. Las clasificaciones empresariales de la fase 1 se explican en cada ficha.

La portada presentará la propuesta corporativa, los clientes, ISM-PROJECT como plataforma principal, las familias de soluciones modulares, casos verificables, servicios tecnológicos, orientación comercial y metodología. Las familias tendrán títulos comprensibles en español y las fichas incorporarán sus siglas y definiciones.

Cada producto combinará una presentación concisa con funcionalidades, casos, alcance inicial y acciones de evaluación. La identidad azul oscuro y cian, las fotografías contextualizadas, las capturas de la interfaz y la adaptación móvil servirán de base para la propuesta visual. La clasificación funcional aparecerá como información de catálogo, con una jerarquía tipográfica que priorice el nombre de producto y el beneficio para el cliente.

## 5. Diagnóstico y venta

El Diagnóstico Digital ISM guiará al prospecto mediante preguntas sobre procesos, usuarios, volumen, herramientas actuales, datos y necesidades de integración. Entregará una recomendación funcional, módulos propuestos y acceso a una cotización con contexto. La selección podrá corregirse y confirmarse en la evaluación comercial.

El cotizador actual usa el catálogo técnico v2.3 y presenta estimaciones en UF. Los nuevos productos se vincularán únicamente a configuraciones y valoraciones aprobadas. Los valores de entrada, continuidad y alcance se definirán antes de actualizar precios públicos. Las horas y contingencias seguirán siendo insumos técnicos del cálculo.

Las guías de venta deberán cubrir el diagnóstico inicial, criterios de calificación por familia, alcance mínimo, preguntas de validación, objeciones frecuentes y traspaso a propuesta o evaluación. El catálogo y las fichas comerciales tendrán la misma terminología.

## 6. Referencias del estado inicial

- `src/index.home.html` e `index.html`: navegación, datos de la portada, casos y formulario comercial.
- `assets/js/portafolio-foto-lecasse-v8.js`: fichas, perfiles comerciales, relaciones con casos y alias.
- `assets/js/guia-web.js` y `api/pre-cotizacion.js`: orientación actual, recomendación y estimación asociada.
- `apps/configurador-servicios/src/platforms/ism/ismSolutionPresets.ts`: configuraciones de producto y alias.
- `docs/INTEGRACION_CONFIGURADOR_ISM.md`: flujo de generación del catálogo técnico.
- `docs/control-ism-dominio.md`: acceso a la plataforma ISM-PROJECT.
- `docs/ISM_MEETING_M4_2.md`: vista local y condiciones de preparación de Meeting.
- Repositorio ISMProyect, `README.md` y `Integracion ISM Meeting/40_BETA_ONLINE_ISM_MEETING.md`: alcance de la plataforma y estado documentado de la beta.

