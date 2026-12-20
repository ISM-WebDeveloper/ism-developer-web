# ISM CareOps — Diagnóstico del producto y propuesta comercial

**Revisión del 17 de diciembre de 2026 · Fase 1 del catálogo ISM-PROJECT**

## 1. Decisión de producto

ISM CareOps es una solución vertical para administrar la agenda, las solicitudes de atención y las operaciones administrativas de profesionales independientes de salud. Su propuesta combina un motor tecnológico común, cuentas independientes y gestión central de ISM. BadiaSalud es el primer caso publicado comprobado y la referencia para incorporar nuevas especialidades.

Se recomienda conservar la marca **ISM CareOps**, ya utilizada por el repositorio y el panel central publicados. La denominación funcional comercial será **Sistema de gestión de servicios de salud y reservas**. CareOps pertenece a la oferta modular de ISM-PROJECT. Su backend y panel central cuentan con arquitectura propia; cualquier enlace futuro al sistema empresarial ISM-PROJECT se definirá como una integración.

La meta inicial es atender diez o más profesionales independientes mediante el mismo motor y base de datos lógica. La condición actual de v1 es una cuenta freelancer con un profesional principal. Esta organización permite plantear diez cuentas de un profesional cada una. El número de cuentas productivas, el rendimiento y la capacidad bajo carga permanecen por medir.

## 2. Clasificación y nomenclatura comercial

| Concepto | Aplicación a CareOps |
|---|---|
| PM · Practice Management | Gestión administrativa de servicios profesionales de salud. Clasificación funcional descriptiva, con foco en agenda y coordinación. |
| Appointment Scheduling & Booking | Sistema de agenda, disponibilidad, solicitudes de atención y reservas. Es el núcleo operativo de la oferta. |
| CRM · Customer Relationship Management | Relación con contactos y pacientes dentro del alcance administrativo autorizado. La gestión CRM completa requiere definir sus funciones y acceso. |
| PSA · Professional Services Automation | Relación con la organización de servicios, disponibilidad y ejecución administrativa de profesionales independientes. |
| FSM · Field Service Management | Evolución potencial de planificación de visitas y desplazamientos de servicios domiciliarios. |
| SaaS multiempresa | Modelo de entrega propuesto con cuentas independientes, infraestructura compartida y administración central. |

La gestión clínica, las fichas clínicas electrónicas, la prescripción, el diagnóstico y las integraciones sanitarias especializadas corresponden a futuros alcances que requerirían una evaluación independiente. La nomenclatura PM se utiliza para describir el ámbito de práctica profesional. El catálogo ISM reserva PMS para gestión de proyectos.

Referencias de terminología: [Quest Diagnostics — Practice Management (PM)](https://www.questdiagnostics.com/content/dam/corporate/restricted/documents/qps_qecs/Quanum%20Practice%20Management%20%28PM%29%20Brochure.PDF) y [Veradigm — Practice Management](https://veradigm.com/practice-management/).

## 3. Estado técnico y comercial comprobado

### 3.1 Plataforma central ISM CareOps

| Evidencia | Resultado |
|---|---|
| Repositorio privado `ISM-WebDeveloper/ISM-CareOps` | Rama `master`, commit `8f3acf08106e498bf959ae85f52a185200818101`, 13/08/2026. |
| Versión | Changelog 1.0.0 con administración central multi-tenant y backend compartido. |
| CI | GitHub Actions registró ejecución exitosa para ese commit el 13/08/2026. |
| Despliegue | Vercel identificó `ism-care-ops` en READY, producción, para el mismo commit. |
| Acceso verificado | [Inicio de sesión de la plataforma](https://ism-care-ops.vercel.app/platform/login), HTTP 200 y formulario de administración visible el 17/12/2026. |
| Backend versionado | 24 migraciones SQL y 10 archivos de pruebas SQL. El changelog registra certificación local de pruebas 002–010, contrato frontend-backend con 24 RPC, tres Edge Functions administrativas y seis tablas directas. |
| Alcance pendiente de comprobar | Sesión administrativa autenticada actual, cantidad de cuentas reales, conciliación del esquema alojado y carga simultánea de diez o más cuentas. |

Según el código de la plataforma y su changelog, existen funciones de alta y administración de cuentas, profesional principal, dominios, usuarios, membresías, servicios, comunas, configuración de agenda y disponibilidad, gestión de reservas y lista de espera. La administración incluye control de rol de plataforma, MFA TOTP, readiness de activación y bitácora auditable. La certificación de agosto es un antecedente documentado de la versión 1.0.0 y la visita de diciembre comprueba el acceso público, no una sesión autenticada.

Fuente: [repositorio ISM-CareOps en el commit verificado](https://github.com/ISM-WebDeveloper/ISM-CareOps/tree/8f3acf08106e498bf959ae85f52a185200818101), `README.md`, `CHANGELOG.md`, CI, `src/pages/platform/`, `src/services/platformService.js` y `supabase/migrations/`.

### 3.2 Caso publicado BadiaSalud

| Evidencia | Resultado |
|---|---|
| Caso | Enfermería a domicilio en Santiago a cargo de Javier Badilla. |
| Repositorio privado `enfermero-freelance-agenda` | Rama `master`, commit `10322760ecd0785f2cd3f447d249da0daf721ff9`, 05/11/2026. |
| Despliegue | Vercel producción READY para ese commit. |
| Acceso público | Portada, `/reservar`, `/lista-espera` y `/admin/login` respondieron HTTP 200 y renderizaron sus interfaces el 17/12/2026. |
| Catálogo público | El asistente de reserva cargó tres procedimientos reales publicados. Las consultas públicas observadas al backend respondieron 200. |
| Operación privada | El código contiene dashboard, agenda, procedimientos, solicitudes, lista de espera, configuración y autenticación. El último commit incorpora calendario mensual interactivo. |
| Verificación pendiente | Sesión privada, agenda con cupos reales durante el piloto, creación de una solicitud de prueba y confirmación o cancelación de extremo a extremo. |

La reserva pública utiliza cinco etapas: servicio, comuna, horario, datos y revisión. Dispone de revisión editable, precio referencial, confirmación por parte del profesional y alternativa de lista de espera. La documentación de septiembre acredita la implementación y publicación del nuevo contrato de reserva con autorización de contacto versionada y recuperación idempotente de la solicitud. No se generaron reservas, datos de pacientes ni comunicaciones durante la revisión de diciembre.

Fuentes: [BadiaSalud](https://www.badiasalud.cl/), [asistente de reserva](https://www.badiasalud.cl/reservar), [lista de espera](https://www.badiasalud.cl/lista-espera), [repo BadiaSalud en el commit verificado](https://github.com/ISM-WebDeveloper/enfermero-freelance-agenda/tree/10322760ecd0785f2cd3f447d249da0daf721ff9), documentos `docs/INTEGRACION_ASISTENTE_BADIA.md`, `docs/RESERVAS_IDEMPOTENCIA_CONSENTIMIENTO.md`, `docs/PLAN_BADIA_SALUD_NIVEL_2.md` y `docs/CERTIFICACION_FASE_4.md`.

### 3.3 Estado del backend compartido y deuda de consolidación

La documentación de CareOps identifica su repositorio como fuente de verdad del Supabase compartido, mientras las aplicaciones cliente mantienen sus interfaces en repositorios independientes. Sin embargo, el repositorio de BadiaSalud contiene 27 migraciones, tres posteriores a las 24 de CareOps.

| Migración presente en BadiaSalud | Propósito según la documentación |
|---|---|
| `20260921131049_booking_idempotency_contact_consent.sql` | Reintentos de reserva y lista de espera, recibo mínimo y autorización de contacto versionada. |
| `20260923150000_badia_single_professional_schedule.sql` | Contexto de la agenda dedicada y profesional principal. |
| `20260925175523_fix_availability_tenant_trigger_order.sql` | Corrección del orden de triggers de cuenta y profesional para agenda. |

Los documentos de septiembre registran la aplicación de estos cambios al backend alojado y pruebas controladas. El listado actual de proyectos Supabase accesibles en esta sesión mostraba los entornos ISM-PROJECT y su preproducción. El backend de CareOps no apareció en esa conexión, de modo que su esquema remoto vigente, políticas, historial de migraciones y métricas requieren comprobación posterior con el acceso apropiado. No se deduce ausencia del backend a partir de ese listado. La web de BadiaSalud sí respondió a sus consultas públicas.

La primera tarea técnica será reconciliar las tres migraciones adicionales, verificar sus dependencias y reconstruir un único backend de CareOps en un entorno aislado. Debe conservarse la compatibilidad con la app de BadiaSalud. La documentación también registra dos pendientes relevantes: garantías de reserva en clientes que aún usan contratos antiguos y una cola duradera de notificaciones para resolver fallos entre registro y envío.

## 4. Arquitectura objetivo

### Cuentas independientes sobre un motor común

| Capa | Responsabilidad |
|---|---|
| ISM CareOps central | Administración de altas, cuentas, dominios, usuarios, estados, soporte y supervisión operativa. |
| Frontend configurable del profesional | Marca, dominio, oferta, horarios, cobertura, precios y portal de reservas. La plantilla común se propone para facilitar incorporaciones repetibles. |
| Panel del profesional | Administra sus prestaciones, horarios, solicitudes y lista de espera, con los permisos correspondientes a su cuenta. |
| Motor común | Resolución de cuenta por dominio, catálogo, disponibilidad, reservas, lista de espera, validación de reglas y notificaciones. |
| PostgreSQL/Supabase | Cuentas, membresías, dominios, profesionales y entidades operativas aisladas por `tenant_id`. Servicios y datos privados pertenecen a su cuenta. |

La versión recuperada ya incluye tablas de cuentas, membresías, administradores globales y dominios; políticas RLS y funciones públicas controladas. El modelo objetivo conserva ese criterio. Las futuras incorporaciones deben disponer de configuración de marca y prestaciones con perfiles por rubro, incluida la parametrización de campos específicos por servicio. Las interfaces de clientes actualmente son independientes. La plantilla única configurable permitirá reutilizar también el frontend cuando se generalice su comportamiento.

El directorio público unificado de profesionales es una evolución comercial opcional. Compartir el motor y la administración permite operar con sitios individuales desde el inicio. Un directorio agregaría búsqueda por rubro, comuna y disponibilidad, con reglas sobre identidad, autorización de publicación y derivación de solicitudes.

### Funcionalidades por especialidad

| Rubro | Parametrización de la misma base de agenda |
|---|---|
| Enfermería a domicilio | Procedimientos, cobertura por comuna, duración y condiciones de preparación. Caso BadiaSalud publicado. |
| Kinesiología | Tipos de sesión, duración, atención domiciliaria o en consulta, recurrencia opcional. |
| Masajes y bienestar | Catálogo de sesiones, horarios, precios y ubicación o cobertura. |
| Terapias y otros profesionales | Prestaciones, reglas de atención, disponibilidad y datos mínimos necesarios por servicio. |

El alta de cada especialidad requerirá confirmar los datos y requisitos necesarios para reservar, las prestaciones que puede ofrecer el profesional y las reglas de atención. La lógica y la interfaz podrán reutilizarse mediante configuración de cuenta.

## 5. Funcionalidades actuales, evolución y validaciones

| Capacidad | Estado de referencia | Próxima evolución o prueba |
|---|---|---|
| Multicuenta | Versionada y certificada históricamente, un profesional principal por cuenta. | Ensayo aislado de 10 o más cuentas, alta repetible y accesos cruzados. |
| Marca y dominio | Administración multiempresa y resolución por dominio documentadas. | Plantilla común configurable y dominio nuevo de prueba. |
| Catálogo y precios | Cargaron tres prestaciones públicas en BadiaSalud. | Tipos de prestaciones por especialidad, promociones y precios parametrizados. |
| Agenda | Calendario mensual y bloques disponibles en código publicado. | Duración variable, tiempo de traslado, anticipación, vencimiento de solicitudes y conflictos. |
| Reserva y espera | Asistente publicado y reforzado mediante migraciones de septiembre. | Comprobar idempotencia, consentimiento y concurrencia con el backend consolidado. |
| Administración | Interfaz central publicada, funciones documentadas en v1. | Prueba autenticada de alta, activación, roles y desactivación de una cuenta ficticia. |
| Notificaciones | Protección de entregas duplicadas documentada. | Cola transaccional, reintentos, seguimiento y recordatorios configurables. |
| Indicadores | Dashboard y reportes básicos del panel. | Indicadores de conversión, reservas, ocupación, demanda por zona y lista de espera con datos autorizados. |
| Centro multiprofesional | Evolución: varias agendas dentro de una cuenta. | Modelar permisos, profesionales, recursos, sucursales y concurrencia. |
| Directorio común | Evolución comercial. | Perfiles autorizados, filtros y comportamiento de derivación por cuenta. |
| Cobros y pagos digitales | Evolución por definir. | Integración de pagos, condiciones comerciales, conciliación y política de devoluciones. |

## 6. Seguridad, privacidad y confiabilidad del motor

- Identidad por cuenta y membresías de usuario con RLS, incluyendo consultas, eventos, archivos y todas las operaciones públicas. La cuenta se resuelve desde el contexto autorizado, y los IDs deben mantener consistencia entre profesional, servicio y reserva.
- Reservas protegidas por validación transaccional del servidor y comprobación de solapamientos. Probar solicitudes simultáneas al mismo intervalo y horarios de distintas cuentas. Los intervalos temporales y restricciones de exclusión de PostgreSQL pueden ser parte de la evaluación del motor.
- Reintento idempotente y constancia de autorización de contacto versionada. Las comunicaciones deberán tener control de envío único, reintento seguro y registro sin datos innecesarios.
- Gestión central con rol autorizado, MFA, auditoría, cuentas configuradas y acceso profesional acotado. La administración no debe exponer información de pacientes en análisis de uso o informes comerciales.
- En Chile la Ley 21.719 entró en vigencia el 1 de diciembre de 2026. El eventual tratamiento de datos de salud y las responsabilidades de ISM y de cada profesional requieren revisión de privacidad y del contrato de prestación tecnológica antes de ampliar el servicio. El alcance propuesto es administrativo con datos mínimos necesarios para reservar.

Referencias técnicas: [Supabase, Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security), [PostgreSQL, tipos de rango y restricciones](https://www.postgresql.org/docs/current/rangetypes.html). Referencia normativa: [Biblioteca del Congreso Nacional, Ley 21.719 y entrada en vigor](https://www.bcn.cl/balance-legislativo/detalle/ficha_LEY_21719_2024-12-13), [texto legal](https://www.bcn.cl/leychile/Navegar/imprimir?idNorma=1209272).

## 7. Propuesta comercial

CareOps podría ofrecer la puesta en marcha de una agenda profesional como servicio, con un precio de implementación referencial en UF y una continuidad mensual por cuenta. La estructura debe reflejar la reutilización de la plataforma, evitando reproducir el desarrollo completo en cada alta.

| Oferta | Alcance comercial objetivo |
|---|---|
| CareOps Independiente | Una cuenta y un profesional principal, identidad propia, catálogo, cobertura, agenda, reservas y lista de espera. Es el modelo más cercano a v1. |
| CareOps Centro | Evolución para varios profesionales dentro de la misma organización, con agendas, permisos y administración conjunta. |
| CareOps Red | Evolución con directorio público común y búsqueda por especialidad, zona y disponibilidad, manteniendo cuentas independientes. |

Componentes de la cotización: implementación y configuración inicial, personalización, dominios, continuidad administrada, soporte e incorporaciones opcionales (notificaciones, pagos, integraciones, sucursales). Los importes y los límites se definirán con el cotizador ISM en UF una vez calibrada la operación compartida. Se medirá el costo técnico por cuenta y el consumo de infraestructura y notificaciones para calcular el margen. El objetivo de diez cuentas es una hipótesis operativa y comercial de dimensionamiento.

Proceso de venta recomendado: diagnóstico de actividad y agenda, verificación de servicios y cobertura, demostración basada en BadiaSalud, propuesta del alcance, alta y configuración, pruebas con el profesional y seguimiento operativo.

## 8. Roadmap específico de CareOps

| Hito | Entrega | Criterio de cierre |
|---|---|---|
| C0 — Recuperación y diagnóstico | Repositorios, versiones, despliegues y pruebas documentadas. | Estado confirmado y pendientes identificados. Análisis actual completado. |
| C1 — Consolidación | Alinear las tres migraciones posteriores y los contratos de reserva; reconstruir localmente el backend. | Pruebas de migración y regresión de Badia aprobadas; esquema canónico reproducible. |
| C2 — Cuenta piloto | Parametrizar una segunda cuenta de prueba, con otra especialidad, marca y reglas. | Alta, acceso, agenda, reservas y ausencia de acceso cruzado comprobados. |
| C3 — Escalamiento | Pruebas con diez o más cuentas ficticias, incluyendo reservas simultáneas y notificaciones. | Se reproduce el aislamiento, el control de solapamientos, la idempotencia, la recuperación de fallos y el rendimiento acordado. |
| C4 — Comercialización | Ficha de producto, demo con datos ficticios, alcance contratado, precios en UF y soporte. | Oferta basada en capacidades aprobadas y procedimiento de alta documentado. |
| C5 — Evolución | Centro multiprofesional, directorio, pagos y ampliaciones específicas. | Priorización según demanda, costos y validación técnica/privacidad. |

La siguiente ejecución recomendada es C1. Primero recuperar y reconciliar el backend compartido en desarrollo local. Después probar una segunda cuenta con una especialidad distinta antes de dimensionar diez o más. Toda operación en el backend productivo o su despliegue requerirá el alcance y autorización correspondiente.

## 9. Fuentes y trazabilidad

- [ISM CareOps, commit 8f3acf0](https://github.com/ISM-WebDeveloper/ISM-CareOps/tree/8f3acf08106e498bf959ae85f52a185200818101), repositorio privado. README, CHANGELOG, código del panel, migraciones y pruebas.
- [BadiaSalud, commit 1032276](https://github.com/ISM-WebDeveloper/enfermero-freelance-agenda/tree/10322760ecd0785f2cd3f447d249da0daf721ff9), repositorio privado. Documentación de asistente, consentimiento, agenda y versiones.
- [CareOps, administración central](https://ism-care-ops.vercel.app/platform/login) y [BadiaSalud](https://www.badiasalud.cl/), accesos verificados el 17/12/2026.
- [Catálogo maestro ISM](CATALOGO_MAESTRO_ISM_FASE_01.md), posición de CareOps como solución vertical de la oferta ISM.
