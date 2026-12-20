# ISM-PROJECT — Diagnóstico de producto y oferta comercial

**ISM Developer Studio SpA · 17 de diciembre de 2026**  
Revisión de la plataforma principal del catálogo y propuesta de arquitectura comercial.

## 1. Identidad y posición en la oferta

**Marca oficial:** ISM-PROJECT (confirmada por el repositorio desde el 29 de septiembre de 2026).  
**Denominación en español:** plataforma de gestión empresarial modular para empresas de servicios y proyectos.

> Conecta la gestión comercial, la ejecución de proyectos, el seguimiento de clientes y el control financiero en un sistema común, desde el primer contacto hasta el cierre del servicio.

La solución nació para la operación interna de ISM Developer Studio y el flujo B2B de oportunidades a proyectos. Su mayor potencial comercial reside en empresas de tecnología, consultoría, ingeniería, servicios técnicos, agencias y organizaciones que ejecutan proyectos con alcance, entregas, aprobaciones y compromisos económicos.

La arquitectura comercial propuesta concentra tres sistemas de producto de mayor profundidad:

| Sistema | Propuesta |
|---|---|
| **ISM-PROJECT** | Plataforma empresarial principal, CRM + PMS con evolución PSA/ERP. |
| **ISM CareOps** | Plataforma sectorial de profesionales de salud y reservas, PM / agenda, con backend propio. |
| **ISM Stock** (StockFlow propuesto) | Solución especializada de inventarios y bodegas, IMS + WMS inicial. |

Las demás capacidades se organizan como módulos internos, soluciones modulares configurables e integraciones. Pueden contratarse individualmente cuando exista un producto autónomo validado o incorporarse mediante integración al sistema principal. La arquitectura de marca y la interoperabilidad son decisiones independientes: la segunda requiere contratos técnicos y pruebas.

## 2. Nomenclatura funcional

| Sigla | Denominación | Aplicación en ISM-PROJECT |
|---|---|---|
| **CRM** | Customer Relationship Management, gestión de relaciones con clientes | Clasificación principal: clientes, contactos, oportunidades B2B, alcance y propuesta, negociación y confirmación contractual. |
| **PMS** | Project Management System, sistema de gestión de proyectos | Clasificación principal: activación, baseline, etapas, seguimiento, acciones, documentos, aprobaciones, puesta en marcha y cierre. |
| **PSA** | Professional Services Automation, automatización de servicios profesionales | Capacidades de ciclo de servicio, gestión comercial, proyectos y cobros. Falta consolidar horas realmente trabajadas, capacidad/asignación de recursos, gastos y rentabilidad integral. |
| **ERP** | Enterprise Resource Planning, planificación de recursos empresariales | Evolución modular. Hay finanzas de proyectos, tesorería, proveedores, obligaciones, conciliación, catálogo y documentación tributaria de apoyo. La cobertura de compras, inventarios, contabilidad general, RR.HH. y demás dominios integrados permanece por definir. |
| **CPQ** | Configure, Price, Quote, configuración, precios y cotización | Configuración de alcance, catálogo de actividades y reglas, cálculo de precios en UF y generación de propuesta. |
| **DMS** | Document Management System, sistema de gestión documental | Funciones documentales en contextos de venta y proyecto, archivos privados, versiones, aprobaciones, expediente e historial. Referencia para DocFlow. |
| **MIS / BI inicial** | Management Information System, información gerencial; Business Intelligence, inteligencia de negocios | Dashboard, reportes operativos, comerciales y financieros. Inteligencia avanzada y análisis transversal por desarrollar. |

La clasificación recomendada para una ficha comercial es **CRM + PMS · plataforma empresarial orientada a servicios (PSA en evolución)**. La dirección ERP y los dominios complementarios se presentan mediante su alcance concreto.

Referencias de mercado: [Salesforce, CRM](https://www.salesforce.com/crm/what-is-crm/), [PMI, ciclo de vida de proyectos](https://www.pmi.org/es-es/about/what-is-a-project), [Oracle NetSuite, PSA](https://www.netsuite.com/portal/products/professional-services-automation.shtml), [SAP, ERP](https://www.sap.com/resources/what-is-erp). El modelo PMI inspira la organización de los procesos y etapas. Se evita afirmar certificación PMI o una cobertura completa del estándar.

## 3. Estado comprobado y trayectoria

| Hito | Evidencia y resultado |
|---|---|
| 29/09/2026 | Marca ISM-PROJECT, referenciada en `docs/CAMBIO_NOMBRE_ISM_PROJECT.md`. |
| 04/10/2026 | README registra Fase 4A publicada, backoffice 1.0.1 y portal cliente. |
| 02/11/2026 | Dominio principal [control.ismdeveloper.cl](https://control.ismdeveloper.cl), documentado en el repositorio comercial. |
| 03/12/2026 | Documentación de cierre de preproducción registra 130 migraciones aplicadas a producción, ensayo de restauración con copia aislada y controles de finanzas. Históricamente se mantenían integraciones externas y pruebas productivas pendientes. |
| 09/12/2026 | Beta privada de Meeting con datos ficticios, validación parcial del recorrido y pruebas de agenda, documentos, invitación a prospecto y conversión a cliente. |
| 15–16/12/2026 | Merge de Meeting y acceso unificado, ciclo de vida del proyecto, dashboard ejecutivo y actualización automática. |
| 17/12/2026 | Checkout local limpio y GitHub main coinciden con commit `b04b7dd6e1231866a8a51f7b4487f93e6ef567a8`. Vercel `dpl_FrFWfNATU5q7agEKQxwyhMERPBZA` READY y target production, mismo SHA, alias de dominio oficial. |

**Estado actual del producto comprobado el 17/12/2026:** existe una plataforma publicada y un backend en estado ACTIVE_HEALTHY. El paquete declara versión 1.0.1. Las tres rutas [administración](https://control.ismdeveloper.cl/login?acceso=administrador), [prospecto](https://control.ismdeveloper.cl/prospect) y [portal cliente](https://control.ismdeveloper.cl/portal) devuelven HTTP 200. Esto acredita entrega HTTP del frontend; el recorrido actual con cuentas reales permanece por probar.

Consulta de metadatos de solo lectura en el backend productivo, sin acceder a registros de clientes:

- Las **148 versiones de migración** del repositorio coinciden exactamente con las 148 versiones registradas en producción, sin faltantes ni sobrantes. Última: `20261215143927`.
- 58 tablas ordinarias en `public` y 97 en `private`, todas con RLS habilitado. El dato acredita configuración de RLS, cuya efectividad depende del control de políticas, RPC y roles.
- 29 tablas privadas con nombres financieros/de tesorería/pagos y 35 privadas con nombres relativos a Meeting (conteo por patrones de nombres), además de las correspondientes tablas públicas.
- 11 Edge Functions activas por metadatos, incluidas UF, indicadores, invitaciones, recordatorios, bóveda, Mercado Pago (administración, portal y webhook), Meeting público y calendario. Estado ACTIVE acredita disponibilidad desplegada; no acredita configuración, entrega de correo, cobro efectivo ni habilitación de todas las funciones.
- Se ejecutó la suite de pruebas Node del checkout actual: **495 aprobadas, 0 fallos, 0 omitidas**. Esta revisión no repitió los ensayos autenticados, restauraciones ni integraciones de terceros.

## 4. Capacidad funcional por dominio

| Dominio | Alcance comprobado mediante código y documentación | Condición comercial |
|---|---|---|
| Acceso y usuarios | Login unificado, administración, miembro, prospecto, cliente, recuperación y rutas protegidas; membresías por proyecto. | Base publicada. Certificar casos de acceso y aislamiento de la instancia de cada cliente. |
| CRM | Clientes, contactos, oportunidades, pipeline comercial, alcance y propuestas, negociación, confirmación contractual; estado e historial. | Base del producto. |
| CPQ | Catálogo técnico, actividades, reglas, alcance y precios en UF, generación y versiones de documentos comerciales. | Base existente; parametrizar catálogos, tarifas y criterios de aceptación por cliente. |
| Contratación y activación | Confirmación crea cliente, proyecto pendiente y baseline mediante RPC; activación posterior según gate y validaciones. | Base del producto. |
| PMS | Etapas, acciones, evidencias, avances, solicitudes, autorizaciones, cambios, go-live, garantía, cierre, suspensión, archivo y restauración. | Base publicada. Validación por tipo de servicio y recorridos. |
| Portal prospecto | Acceso por invitación a la oportunidad, seguimiento de etapas comerciales y revisión/aprobación de propuestas. | Implementado y probado históricamente con usuarios ficticios. |
| Portal cliente | Gestión por membresía, timeline, entregables, archivos privados, solicitudes, aprobaciones y comprobantes. | Implementado y probado históricamente; verificar sesiones vigentes y permisos por cliente. |
| Reportes | Reportería comercial, operacional y financiera. `ReportsPage.tsx` llama a `exportReportXlsx` y `exportReportPdf` en `report-exports.service.ts`. | Implementación de exportación presente. Prueba de reportes por permisos y totales como criterio de entrega. |
| Meeting | Agenda administrativa, disponibilidad, solicitudes, reprogramación y cancelación, reuniones privadas, expediente, actas y acuerdos. Google Meet/Calendar/transcripción condicionados por configuración y funcionalidades habilitadas. | Código fusionado el 15/12 y esquema migrado. Beta de QA documentada; no todas las integraciones externas están certificadas en producción. |
| Cobros de proyecto | Plan de pagos, cuotas, transferencias, comprobantes, revisión y asignaciones; estados de cobro, protección frente a duplicados. | Base financiera del proyecto. Validar flujos de cada instalación. |
| Tesorería | Cuentas, ingresos/egresos, aperturas, traspasos, comisiones, reversos, libro interno; obligaciones, proveedores, cartolas y conciliación. | Código y pruebas locales/nativas; migraciones y frontend publicados. Certificación de operación financiera requiere conciliación y datos representativos, más responsables definidos. |
| Finanzas y tributos de apoyo | Reportes, historial económico, indicadores, renovaciones, comparación de proveedores, registro documental tributario y preparación F29. | Funcionalidad de apoyo a administración y contador. Validar fuentes e interpretación por el responsable contable. |
| Pagos online | Edge Functions Mercado Pago para administración, portal y webhook; órdenes, verificación, aplicación de cobros e idempotencia documentadas, modos de prueba/simulación. | Integración tecnológica disponible en código y desplegada. Validación real en TEST y habilitación de fondos reales pendientes de evidencia. |
| Horas de servicio y recursos | Antecedente Lecasse Business Hub, repositorio independiente. Catálogo de estimación HH presente en ISM-PROJECT. | Incorporar/validar el registro de tiempo ejecutado, asignación de capacidad, costos reales y relación a tareas/tickets. |

La aplicación incluye React, TypeScript, Vite, Supabase Auth/PostgreSQL/Storage, funciones Edge y controles por RPC. Actualmente el runtime fija el origen productivo autorizado y distingue el de preproducción. Al ofrecer el sistema a terceros será necesario parametrizar entornos y separar organizaciones, permisos, datos, archivos y configuración de servicios.

### Flujo central de negocio

1. Captación y registro de oportunidad B2B.
2. Levantamiento, alcance, actividades, precio referencial en UF y documentación de propuesta.
3. Revisión por prospecto, cambios, confirmación de acuerdo.
4. Creación del cliente/proyecto pendiente y baseline contractual.
5. Validación del pago inicial y condiciones de activación.
6. Seguimiento de etapas, entregables, decisiones y cambios, con portal de cliente.
7. Cobros por plan acordado y revisión/comprobación de pagos; movimiento financiero según las reglas de contabilización y conciliación.
8. Entrega, garantía, cierre y continuidad.

### Horas de servicio: antecedente que debe incorporarse

El repositorio [SistemaWebControlHorasBase — Lecasse Business Hub](https://github.com/ISM-WebDeveloper/SistemaWebControlHorasBase/tree/602a87fc1019335c1efa553983062a87a82bf1b1), actualizado el 5 de noviembre de 2026, documenta registro de actividad por ingeniero, cliente, solicitante, plataforma, fecha, inicio, término, duración, ticket y observaciones, además de consultas, reportes, importación y exportación. La estructura incluye `ActividadesPage.tsx`, `NuevaActividadPage.tsx`, componentes `ReportExport` y lógica de reportes.

Debe considerarse un antecedente funcional recuperable para PSA y su identidad comercial queda bajo ISM-PROJECT. La instancia del cliente, su código y datos permanecen independientes hasta definir términos de reutilización, contratos de datos y pruebas. El esfuerzo del cotizador es una estimación de alcance. El registro de horas realizadas constituye una fuente efectiva de costos y capacidad. Un piloto PSA debe vincular entradas de tiempo con proyecto, actividad, colaborador, aprobación y tarifa/costo autorizado.

## 5. Arquitectura comercial y límites de los productos

### Núcleo funcional que pertenece a ISM-PROJECT

Clientes y oportunidades, catálogo técnico de servicios, contratación y baseline, ejecución, permisos, portales, cobros, finanzas, documentos de proyecto, reportes, agenda de reuniones y trazabilidad. Son capacidades que pueden aprovechar las empresas que contraten la plataforma. El seguimiento de acciones, responsables y vencimientos se presenta dentro de ISM-PROJECT.

### Soluciones especializadas e integrables

| Familia comercial | Clasificación y propósito | Decisión propuesta |
|---|---|---|
| CareOps | PM + reserva sectorial de salud | Sistema especializado con motor propio. Integración futura opcional. |
| ISM Stock (StockFlow propuesto) | IMS + WMS inicial | Sistema especializado de inventarios; puede implementarse de forma independiente y conectarse al contexto de proyectos/operaciones. |
| DocFlow | DMS | Módulo transversal y posible producto documental autónomo. Reutilizar archivos, permisos y aprobaciones existentes; desarrollar expediente genérico, versión, metadata, búsqueda y vigencias. |
| MeetFlow | Gestión de reuniones | Módulo interno existente en ISM-PROJECT y opción de implementación independiente tras validar agenda, expedientes y acceso. |
| QuoteFlow | CPQ | Cotizador configurable independiente o integrado al CRM/contratación de ISM-PROJECT. Mantener catálogo y reglas según negocio. |
| GuideFlow | Guided Selling | Diagnóstico y orientación comercial, con entrega de contexto al cotizador y CRM. |
| BookingFlow | Appointment Scheduling & Booking | Reserva de horarios y servicios, reutilizable en diferentes rubros. CareOps conserva especialización y Meeting cubre reuniones empresariales. |
| CommerceFlow | Comercio digital, catálogo e IMS básico; OMS/POS en evolución | Catálogo administrable y eventual checkout, pedido, despacho y stock. Puede consumir StockFlow e integración de pagos. |
| SiteFlow | Presencia digital; CMS según implementación | Sitios web, captación e integración con los módulos pertinentes. |
| Pagos online | Integración checkout/PSP (Payment Service Provider) | Capacidad transversal para pagos de cuotas, reservas y comercio. Proponer oferta modular de integración de pagos; marca independiente solo si se crea, valida y comercializa un servicio reutilizable. |

El proveedor de pagos realiza el procesamiento financiero. ISM integra la intención de cobro, checkout, confirmación, registro y conciliación según las necesidades de cada sitio. Una sola interfaz interna de pagos con adaptadores de proveedor, idempotencia, estado, webhook verificado, aislamiento por comercio y trazabilidad es una oportunidad de reutilización posterior. Evitar almacenar datos de tarjeta. Validar el modelo de integración y prueba por comerciante antes de operar. El núcleo financiero debe conservar por separado lo contratado, lo cobrado, lo acreditado y lo conciliado.

### Modelo objetivo de conexión

```
Sitios y captación · diagnóstico · cotizador · reservas · catálogo digital
                contexto comercial / eventos autorizados
ISM-PROJECT: clientes → acuerdos → proyectos → entregas → cobros
        documentación · reuniones · operaciones · reportes
                interfaces por dominio y organización
        ISM Stock                  ISM CareOps
        inventarios                prestación sectorial
                adaptadores de pago / servicios externos
```

Para el primer contrato externo, recomendar instancias dedicadas/configuradas por empresa o un modelo multiempresa solo tras probar el aislamiento. No compartir información privada entre organizaciones por el hecho de utilizar una misma tecnología. Definir identidad, autorización, datos de referencia, eventuales sincronizaciones, responsables, tratamiento de errores y pruebas por contrato.

## 6. Roadmap de producto y criterios de salida

| Fase | Alcance | Criterio de cierre |
|---|---|---|
| 0. Certificación del núcleo | Congelar evidencia actual, configuración, roles, restauración, rutas y casos de negocio en QA con datos sintéticos. | Flujo CRM–PMS–portal completo, permisos, reportes y recuperación demostrados por caso. |
| 1. Adaptación comercial | Configuración de empresa, roles, catálogo y plantillas, moneda, etapas, aprobaciones y marca. | Instancia reproducible y segregada, sin dependencias de datos de ISM. |
| 2. PSA | Recuperar/implementar horas, actividades, aprobaciones de tiempo, asignación de recursos y costos/rentabilidad del proyecto. | Informes de presupuesto vs. horas/costos reales verificables, con trazabilidad. |
| 3. Finanzas operativas | Conciliar cartera, cobros, libro, comisiones, obligaciones, cartolas, indicadores y documentos; Mercado Pago TEST, verificación y aplicación idempotente; revisión contable. | Conciliación por escenarios, control de duplicados y reversos, pruebas reales de integración en entorno de prueba. |
| 4. Modularidad | Separar contratos de QuoteFlow, BookingFlow, MeetFlow, DocFlow, CommerceFlow, Stock y CareOps. | Al menos una integración externa reproducible con alcance y permisos verificables, catálogo coherente. |
| 5. ERP progresivo y analítica | Compras, inventario y recursos integrados, costos, automatizaciones y conectividad contable, según segmentos. | Cada dominio con proceso completo, propietario de datos, pruebas de integración y métricas aceptadas. |

Los desarrollos de Meeting con proveedores externos, recordatorios, Google Meet, transcripción, pasarela de cobro y fuente de indicadores dependen del entorno y permisos. Certificar el ciclo externo cuando corresponda. Priorizar ventas, proyectos, portales y adaptación a un segundo contexto empresarial antes de ampliar indefinidamente la plataforma.

## 7. Oferta comercial y guía de venta

| Modalidad propuesta | Alcance |
|---|---|
| Comercial | CRM, catálogo/configuración, propuestas, negociación, documentación y portal de prospecto. |
| Proyectos y servicios | Comercial + contratos, activación, etapas, entregas, solicitudes, portal cliente y reportes. |
| Gestión empresarial | Proyectos y servicios + cobros, finanzas operativas, reuniones y funcionalidades modulares según validación. |
| Solución modular | Cotizador, agenda, catálogo, documentos, reuniones, pagos o integración especializada, según contrato. |

Valorización por implementación y continuidad en UF. Determinar usuarios, instancias, sector, número de procesos y proyectos, migración, almacenamiento, módulos, personalización, integraciones, capacitación, acompañamiento y soporte. No se fija una tarifa nueva en esta revisión. La estimación técnica considera actividades y recursos, y el resultado comercial expresa importe en UF.

Preguntas de diagnóstico: ¿cómo llega una oportunidad y quién aprueba el alcance?, ¿cuántos proyectos/usuarios maneja la empresa?, ¿cómo vincula acuerdos, entregas y cambios?, ¿qué horas o recursos registra?, ¿qué información puede ver el cliente?, ¿cómo procesa cobros y conciliaciones?, ¿qué documentos, evidencia y reportes necesita?, ¿qué herramientas deben conectarse?, ¿qué requisitos de acceso, respaldo y soporte necesita?

Demostración recomendada con datos sintéticos: oportunidad, propuesta en UF, revisión de prospecto, confirmación, proyecto pendiente, validación de activación, etapa de entrega y aprobación, plan de cobros, reportes y portal cliente. Mostrar tesorería y pagos online según la certificación de sus recorridos. Medir tiempo de generación de propuestas, conversión comercial, avance por etapa, entregas a tiempo, cobranza pendiente, precisión de conciliación y horas reales/rentabilidad una vez incorporadas.

## 8. Fuentes y verificación

- [ISM-PROJECT, commit de revisión](https://github.com/ISM-WebDeveloper/ISM-PROJECT/tree/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8). README, AppRoutes, servicios, migraciones y tests.
- [Dominio oficial](https://control.ismdeveloper.cl/), Vercel despliegue `dpl_FrFWfNATU5q7agEKQxwyhMERPBZA`. Metadatos del dominio, las rutas HTTP y backend consultados el 17-12-2026.
- [Cierre de preproducción y migraciones financieras](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/docs/CIERRE_ROADMAP_VALIDACION_PREPRODUCCION.md), pruebas históricas.
- [Meeting, beta privada de diciembre](https://github.com/ISM-WebDeveloper/ISM-PROJECT/blob/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8/Integracion%20ISM%20Meeting/40_BETA_ONLINE_ISM_MEETING.md), capturas QA sintéticas del recorrido comercial y portal.
- [Modelo de horas de Lecasse](https://github.com/ISM-WebDeveloper/SistemaWebControlHorasBase/tree/602a87fc1019335c1efa553983062a87a82bf1b1), noviembre 2026.
- [Mercado Pago, pruebas de checkout](https://www.mercadopago.cl/developers/en/docs/checkout-pro-orders/integration-test-introduction?scope=prod), documentación de integración y archivos de ISM-PROJECT.
- [Catálogo maestro](CATALOGO_MAESTRO_ISM_FASE_01.md), [CareOps](ISM_CAREOPS_ANALISIS_Y_OFERTA_COMERCIAL.md) y [Stock](ISM_STOCK_ANALISIS_Y_OFERTA_COMERCIAL.md).
