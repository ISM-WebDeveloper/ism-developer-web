# ISM Stock — diagnóstico técnico y oferta comercial

**ISM Developer Studio SpA · 17 de diciembre de 2026**  
Revisión individual del catálogo de soluciones modulares. Nombre comercial pendiente de confirmación.

## 1. Identidad y propuesta de valor

**Nombre de trabajo:** ISM Stock.  
**Nombre recomendado:** ISM StockFlow.  
**Denominación comercial:** sistema de gestión de inventarios y bodegas periféricas.

Centraliza las existencias de insumos, materiales y herramientas distribuidos en bodegas, obras, sedes y unidades operativas. Permite conocer cuánto queda, registrar quién recibe o entrega productos y consultar el historial de movimientos.

La oportunidad original se orientaba a bodegas periféricas hospitalarias. El mismo motor puede configurarse para construcción, mantenimiento, servicios técnicos, logística interna e instituciones con depósitos distribuidos. La propuesta es reutilizar un único núcleo de inventarios y configurar empresas, proyectos, bodegas, usuarios y permisos de forma independiente.

| Clasificación | Denominación | Alcance |
|---|---|---|
| **IMS** | Inventory Management System, sistema de gestión de inventarios | Clasificación principal: catálogo, saldos, movimientos, alertas y trazabilidad. |
| **WMS** | Warehouse Management System, sistema de gestión de almacenes | Cobertura inicial: bodegas, ubicaciones, recepción y entrega. WMS avanzado sujeto a evolución. |
| EAM | Enterprise Asset Management, gestión de activos empresariales | Afinidad parcial por herramientas identificables, préstamos y estados. |
| CMMS | Computerized Maintenance Management System, sistema computarizado de gestión de mantenimiento | Afinidad parcial por mantenimiento de herramientas. |
| ERP | Enterprise Resource Planning, planificación de recursos empresariales | Integración futura de compras, costos y recursos empresariales. |

Referencias funcionales de mercado: [SAP, gestión de inventarios](https://www.sap.com/resources/inventory-management), [SAP, WMS](https://www.sap.com/resources/what-is-a-warehouse-management-system-wms), [Oracle, WMS](https://www.oracle.com/scm/logistics/warehouse-management/what-is-warehouse-management/).

### Evaluación del nombre

| Nombre | Evaluación |
|---|---|
| **ISM StockFlow** | Recomendado. Conserva el concepto conocido Stock, comunica el flujo de entradas y salidas y mantiene coherencia con DocFlow. |
| ISM Stock | Identidad histórica breve y fácilmente reconocible. |
| ISM InventoryFlow | Precisión internacional, con una denominación más extensa para el mercado hispanohablante. |
| ISM WarehouseFlow | Adecuado si el producto llega a cubrir operaciones WMS más amplias. |

Validar la selección definitiva y disponibilidad marcaria y de dominio antes del cambio público.

## 2. Origen y evolución recuperados

| Fecha | Proyecto y evidencia | Hallazgo |
|---|---|---|
| 22-06-2026 | [GBP6CApp, commit cba808c](https://github.com/ISM-WebDeveloper/GBP6CApp/tree/cba808c706bdd317f3f2082c2d28316ea1bd03b5) | Primer commit denominado “Sistema CIP Stock Hospitalario”. Descripción de bodega periférica Hospital Félix Bulnes. Prototipo React/TypeScript, datos de interfaz y roles. |
| Junio-julio | Copia local histórica `Desarrollo/ISM_Proyects/ISM Control Stock base` | Base reutilizable derivada del prototipo, con modificaciones locales. |
| 31-07-2026 | [CipSuizcorp, commit 3dc17fab](https://github.com/ISM-WebDeveloper/CipSuizcorp/tree/3dc17fab0ce8a9f57172ceb62dca60f390a01015) | Evolución con autenticación, control por proyecto, Supabase, movimientos, herramientas e importación Excel. Último commit revisado: reparación del importador. |
| 15-07-2026 | Manual de usuario local de CipSuizcorp | Capturas de recorridos de trabajador y supervisor, recepción, entrega, préstamo, devolución y mantenimiento. |
| Agosto-septiembre | [ISMGestionControl, commit 5049bff](https://github.com/ISM-WebDeveloper/ISMGestionControl/tree/5049bff6b4850f697948b11583f6259fa248a5e6) | Evolución del CORE operacional a un entorno de administración y configuración de productos. |

El nombre histórico CIPControlTrock buscado por el usuario coincide conceptualmente con los proyectos recuperados bajo CIP Stock, GBP6CApp, ISM Control Stock base y CipSuizcorp. No se identificó un repositorio con esa grafía exacta. La descripción del prototipo acredita el origen conceptual hospitalario. El uso efectivo por el hospital o una contratación comercial no se comprobó.

## 3. Estado actual verificado

| Componente | Evidencia | Estado al 17-12-2026 |
|---|---|---|
| GBP6CApp | Vercel `gbp-6-c-app`, despliegue READY el 22 de junio, `dpl_373CozooPQaxEUx6PJU6JGkRiqGu` | Prototipo histórico. |
| CipSuizcorp | [Acceso público](https://cip-suizcorp.vercel.app/), Vercel `dpl_2RPsnYP96Q6PYTpnkCBKGjPfnqdi`, commit 3dc17fab | HTTP 200. Se renderiza el acceso seguro y el pie “Versión piloto 1.0 · Ambiente de prueba”. |
| ISM Gestión Control | [Acceso público](https://ism-gestion-control.vercel.app/), commit 5049bff | HTTP 200 con página en blanco. Consola: “Faltan variables de entorno de Supabase”. Se reprodujo el error en dos consultas. |
| Backend real | Revisión de código, esquema SQL y documentación histórica | No se comprobó acceso autenticado, datos de producción, permisos actuales ni ejecución de transacciones en diciembre. |

El estado READY de Vercel acredita un despliegue generado. El funcionamiento de cada recorrido requiere comprobar la configuración, autenticación y base de datos. El README de CipSuizcorp declara la aplicación en 0.0.0 y objetivo estable 1.0.0 tras auditoría y pruebas. El changelog SQL 1.0.0 de julio corresponde a la versión del esquema y el motor. El nuevo producto se clasifica como **base funcional recuperada y piloto publicado, pendiente de recertificación**.

## 4. Alcance recuperado

La revisión se realizó sobre código versionado y documentación, sin ingresar a datos privados de clientes.

| Capacidad | Evidencia encontrada | Condición |
|---|---|---|
| Usuarios y espacios operativos | `src/App.tsx`, rutas protegidas, selección de proyecto y roles; esquema de usuarios, empresas y proyectos | Implementada en código, pendiente prueba autenticada. |
| Catálogo y existencias | `inventarioService`, `vw_stock_actual`, productos, categorías, bodegas y ubicaciones | Implementada en código. |
| Ingresos/recepción | `RecepcionProducto.tsx`, `fn_registrar_recepcion`, `fn_validar_recepcion`, `fn_rechazar_recepcion` | Implementada, incluye validación de supervisor. |
| Egresos/entrega | `EntregaProducto.tsx`, `fn_registrar_entrega`, `fn_validar_stock_disponible` | Implementada, valida cantidad positiva y saldo. Requiere prueba de concurrencia actual. |
| Alertas, historial y bitácora | Pantallas por rol, servicios y tablas de auditoría | Implementadas en código. |
| Evidencias | Carga de adjuntos posterior al movimiento | Implementada. Ante error de carga, el movimiento persiste y se informa el fallo. Requiere definir reintentos y estado de evidencia. |
| Importación Excel | `database/11_Importador_Excel_Transaccional.sql`, prevalidación, límite de 5.000 registros por importación y comprobación del archivo | Implementada en código. Requiere prueba de carga y conciliación. |
| Exportación PDF y Excel | `src/pages/admin/ReportesAdmin.tsx` en CIP y Gestión Control | Botones deshabilitados. Prioridad de implementación. |
| Reportería | Vistas de inventario, histórico, PACC/consumo y reportes administrativos | Parcial, requiere conciliación con movimientos y exportación. |
| Herramientas serializadas | Esquema, manual histórico y módulo `src/modules/herramientas` de Gestión Control | Registro, préstamo, devolución, mantenimiento e historial en código. |
| Traslados y conteos físicos | Estructura y referencias del inventario | Validar recorrido efectivo. Se incluyen en evolución hasta confirmar controles y UI. |
| Lotes y vencimientos | Modelo SQL con lotes | Confirmar aplicación operativa antes de ofrecerla a hospitales. |
| Picking, packing, despacho, RFID, offline | Requerimientos comerciales potenciales | Evolución. |

El Excel histórico `ReporteInventario-20260626-100430.xlsx` demuestra que existe un archivo de referencia de inventario, pero no acredita una exportación desde la versión actual. El importador y la exportación son funciones independientes.

### Usuarios y recorridos

- **Trabajador u operador:** selecciona su proyecto, busca artículos, registra recepciones y entregas, genera alertas y consulta historial.
- **Supervisor:** visualiza inventario, valida o rechaza recepciones, revisa alertas, historial y reportes.
- **Administrador:** administra usuarios, inventario global, movimientos, alertas, bitácora, importación Excel y seguimiento de consumo/PACC.

### Criterios de control

Recepción con estado, cantidad y responsable. Entrega con destinatario y validación transaccional del saldo disponible. Registro histórico de fecha, objeto, operación, origen/destino y actor según el movimiento. La política de aprobación de ingresos y efectos sobre stock se verificará con pruebas de aceptación. Los adjuntos deben poder recuperarse o reintentarse cuando falle la carga sin duplicar el movimiento.

## 5. Núcleo técnico y reutilización

La arquitectura recomendada utiliza una aplicación de inventario configurable sobre un backend común, con alcance de acceso explícito por empresa y proyecto, almacenamiento privado para evidencias y operaciones transaccionales de PostgreSQL.

```
Empresa / instancia
  Proyecto o sede
    Bodega periférica
      Ubicación
        Producto / lote / herramienta serializada
        Existencias y movimientos
  Usuarios, roles, permisos y auditoría
```

El esquema CIP incluye empresas, usuarios, roles, proyectos, sucursales, bodegas, ubicaciones, centros de gestión, categorías, productos, existencias, recepciones, movimientos, lotes, herramientas, préstamos, devoluciones, mantenimiento y alertas. Los consumibles se gestionan por cantidades y las herramientas por identidad individual y estado.

La documentación histórica de Gestión Control aporta una base para reutilización:

- `docs/ARCHITECTURE.md` describe el núcleo operacional y autorización por contexto.
- `docs/PRODUCTION_READINESS.md` registra el cierre de seguridad de agosto y pruebas locales adversariales de RLS, evidencias privadas y concurrencia. En un ensayo histórico, dos salidas concurrentes con saldo uno resultaron en una aceptada y otra rechazada, dejando saldo cero.
- `docs/PROJECT_STATE.md` al 9 de septiembre documenta app 0.11.0, 23/23 migraciones, 58 tablas con RLS, 124 políticas públicas del esquema, 42 RPC autenticadas y cero ejecuciones anónimas habilitadas en ese corte. El repositorio posterior incorpora migraciones adicionales de Boutique. Estos indicadores describen aquella revisión, no el esquema remoto actual.
- El código posterior incluye módulo de herramientas y páginas operacionales. Varios directorios modulares se mantienen como estructura inicial.

**Relación de producto propuesta:** ISM-PROJECT es la plataforma empresarial principal. ISM Stock es su solución modular de inventarios. Gestión Control puede concentrar la configuración de instancias y reutilizar su CORE. El seguimiento de pendientes entre Stock e ISM-PROJECT queda por validar. CommerceFlow podrá consumir inventario mediante interfaces definidas, y DocFlow vincular documentación y evidencias con autorización. Estas integraciones requieren validar los contratos técnicos antes de comercializarlas.

## 6. Roadmap de producto

| Etapa | Alcance | Criterio de cierre |
|---|---|---|
| 0. Recuperación | Confirmar versiones, base de datos, variables de entorno, almacenamiento y correspondencia de migraciones; ejecutar con datos sintéticos. | Inicio de sesión y navegación para tres roles; recuperación reproducible y trazabilidad del entorno. |
| 1. IMS piloto | Catálogo, stock inicial, ubicación, recepción/aprobación, entrega, historial, alertas y usuarios; importar Excel y exportar CSV/XLSX y PDF. | Stock conciliado; exportaciones respetan filtros, permisos y totales; concurrencia sin stock negativo, evidencia reintentable. |
| 2. Multi-bodega | Traslados atómicos, conteos cíclicos, ajustes con aprobación, mínimos/reposición, código de barras o QR, lotes y vencimientos. | Movimientos entre ubicaciones conciliados y prueba con bodegas independientes. |
| 3. Herramientas | Préstamo, devolución, custodia, mantenimiento, evidencia y estado por número de serie. | Cada herramienta tiene historial, estado y custodio verificables. |
| 4. Integración empresarial | Compras, costos, ERP, CommerceFlow y DocFlow según necesidad. Dashboard de indicadores y conectividad. | Contratos de integración y reconciliación entre fuentes. |
| 5. WMS ampliado | Picking, packing, despacho, reglas de almacenamiento, terminales y operación sin conexión donde proceda. | Validación de procesos logísticos completos y pruebas de carga. |

### Validación del piloto

- Crear dos empresas/proyectos sintéticos con usuarios de cada rol y comprobar aislamiento de lectura, escritura, RPC, exportación y adjuntos.
- Ejecutar inventario inicial, recepción validada y rechazada, entregas concurrentes, devoluciones y ajustes autorizados. Conciliar saldo inicial + ingresos - egresos ± ajustes con saldo final.
- Importar un Excel válido, un archivo inválido, un duplicado y un caso en el límite documentado. Validar atomicidad y errores accionables.
- Exportar XLSX/CSV por fecha, proyecto, bodega, artículo y categoría, con totales coincidentes con la vista. PDF de reporte por período e inventario de corte. Incluir fecha de emisión y responsable.
- Probar cargas de evidencia válidas, fallidas y reintentos, más navegación móvil, permisos y recuperación de seguridad.
- Definir niveles de desempeño y probar capacidades con volúmenes y usuarios representativos del primer contrato.

## 7. Oferta comercial modular propuesta

| Paquete | Público y alcance | Estado |
|---|---|---|
| Base periférica | Una empresa, hasta tres bodegas como referencia de la oferta web actual; catálogo, usuarios, entradas, salidas, alertas, historial, importación y exportación. | Cotizable después de recertificar y completar exportaciones. |
| Multi-bodega | Empresas con depósitos distribuidos; traslados, conteos, mínimos, códigos y reportes consolidados. | Alcance ampliado a implementar/validar. |
| Integración empresarial | Operaciones con herramientas serializadas, compras, ERP, procesos y conectividad. | Proyecto personalizado por integración. |

Modelo de ingresos propuesto: implementación en UF, continuidad mensual en UF y ampliaciones según usuarios, bodegas, volumen, migración inicial, funcionalidades, integraciones y nivel de soporte. La oferta pública existente indicaba $699.000 de implementación, $69.990 de continuidad y 30–45 días; son antecedentes del catálogo, no una nueva tarifa aprobada. El cotizador debe expresar la valorización en UF tras recalibrar alcance, costos y plazos. Evitar comprometer exportación, capacidad ilimitada o WMS completo hasta cumplir los cierres correspondientes.

### Guía de venta

Preguntar cuántas bodegas operan, qué tipo de stock manejan, quién recibe y retira, quién aprueba, qué sistemas o planillas utilizan, cómo identifican los artículos, si existen herramientas serializadas, cuál es el volumen de movimientos, si necesitan lotes/vencimientos, qué reportes requieren y con qué propósito, si hay conectividad permanente y qué integraciones necesita la empresa.

Demostrar la operación con datos sintéticos: crear artículo, recibir, validar, ver saldo, entregar, consultar historial, generar una alerta y exportar el período una vez implementado. Para hospitales, incorporar la evaluación de lotes, vencimientos y requisitos específicos de insumos. El alcance inicial es inventario operativo de insumos y herramientas.

**Indicadores de adopción y valor a medir con cada piloto:** precisión de inventario físico, porcentaje de movimientos registrados, tiempo de conciliación, quiebres de stock, tiempos de recepción/entrega y herramientas con custodio identificado. Establecer línea base y metas con el cliente.

## 8. Fuentes de evidencia

- [GBP6CApp, repositorio y commit original](https://github.com/ISM-WebDeveloper/GBP6CApp/tree/cba808c706bdd317f3f2082c2d28316ea1bd03b5), junio 2026.
- [CipSuizcorp, revisión del repositorio](https://github.com/ISM-WebDeveloper/CipSuizcorp/tree/3dc17fab0ce8a9f57172ceb62dca60f390a01015), julio 2026; README, `src/App.tsx`, páginas por rol, servicios y SQL.
- [ISM Gestión Control, repositorio](https://github.com/ISM-WebDeveloper/ISMGestionControl/tree/5049bff6b4850f697948b11583f6259fa248a5e6), septiembre 2026; `docs/ARCHITECTURE.md`, `docs/PRODUCTION_READINESS.md`, `docs/PROJECT_STATE.md`, módulo herramientas y reportes.
- [Piloto CIP publicado](https://cip-suizcorp.vercel.app/) y [Gestión Control publicado](https://ism-gestion-control.vercel.app/), verificados el 17 de diciembre de 2026.
- Manual de usuario de CipSuizcorp, capturas locales del 15 de julio de 2026.
- Sitio actual ISM, ficha comercial Stock y recursos ilustrativos `assets/img/portfolio/ism-stock-*-demo.webp`.
