# ISM QuoteFlow — Diagnóstico técnico y oferta comercial

**ISM Developer Studio SpA · 17 de diciembre de 2026**  
Revisión individual de la solución modular de configuración, precios y cotizaciones.

## 1. Identidad y propuesta de valor

**Nombre comercial propuesto:** ISM QuoteFlow.  
**Nombre histórico:** ISM Configurador / Configurador de Servicios ISM.  
**Denominación en español:** sistema de configuración, precios y cotizaciones.

> Permite configurar servicios y productos a partir de catálogos, reglas y cantidades, calcular su precio estimado y generar una propuesta de alcance revisable por la empresa y su cliente.

El producto se orienta a empresas cuyos servicios dependen de módulos, unidades, materiales, actividades, condiciones, combinaciones o complejidad. Ejemplos: servicios tecnológicos, consultoría, ingeniería, mantenimiento, instalaciones, productos configurables, capacitación y paquetes empresariales.

**Clasificación principal: CPQ**, Configure, Price, Quote (configuración, precios y cotización).

| Componente | Propósito | Alcance recuperado |
|---|---|---|
| Configure | Selección de servicios, opciones y unidades | Catálogo jerárquico, actividades obligatorias/opcionales, cantidades, búsqueda, preset por solución y advertencias. |
| Price | Aplicación de tarifas y reglas de cálculo | Precio referencial en UF, factor global, contingencia única y actualización por selección/cantidad. |
| Quote | Generación y gestión de la propuesta | Resumen, revisión previa, exportación PDF/XLSX y petición comercial por correo. |

Relación funcional con CRM para la oportunidad y el cliente y con PSA/PMS para transferir el alcance contratado a la ejecución. ISM-PROJECT ya incorpora alcance de oportunidad con catálogo versionado y controles de valoración. El intercambio automático de peticiones del configurador público permanece por implementar o certificar. La oferta se presenta como CPQ inicial, con evolución hacia CPQ empresarial y quote-to-cash (cotización a contratación y cobro) mediante integraciones.

Referencias de clasificación: [Salesforce, CPQ](https://www.salesforce.com/sales/cpq/what-is-cpq/), [Oracle, CPQ](https://www.oracle.com/cx/sales/cpq/).

## 2. Origen y estado comprobado

| Fecha / activo | Hallazgo |
|---|---|
| 04-08-2026 | [ConfiguradorServicios, commit 56c4c414](https://github.com/ISM-WebDeveloper/ConfiguradorServicios/tree/56c4c41412c7f1dc85fc618f689a059d2196dd97), descrito como cotizador automático de servicios. Código con catálogos IBM, Microsoft, Linux, VMware, Veeam, redes, hardware, gestión/ingeniería y monitoreo. Exportadores y lector de catálogo. |
| Agosto 2026 | `apps/configurador-servicios/FASE_01_IMPLEMENTACION.md` documenta una copia independiente del producto anterior y adaptación a ISM. Las cifras antiguas (282 actividades) corresponden al corte inicial. |
| Integración web | `docs/INTEGRACION_CONFIGURADOR_ISM.md` registra configuración React/Vite dentro del mismo dominio, ruta `/configurador/`, acceso desde tarjetas de servicios y compilación estática. |
| 16-12-2026 | GitHub main de la web y checkout local coinciden en `0dc30b43f808e89bf3eae7de6b07fa41c69caceb`, Vercel `dpl_675AGPZwhNL8PUYtMZD1kjpb9iNd` READY en producción (ism-developer-web). |
| 17-12-2026 | [Configurador público](https://ismdeveloper.cl/configurador/?producto=ism-configurador) HTTP 200; render sin errores JavaScript en prueba de navegador. Interfaz muestra precio en UF. Se cambió una cantidad, se verificó el precio y se descargaron XLSX y PDF. |

El paquete declara versión 0.1.0; la metadata visible usa 0.4.0 · Catálogo 2.3. Son identificadores de referencias diferentes que deben armonizarse para la oferta comercial.

El producto está publicado y el recorrido de configuración, valoración y exportación se comprobó en vivo. El funcionamiento completo del envío por correo, la integración automática a ISM-PROJECT y la operación de un cliente empresarial separado requieren prueba.

## 3. Catálogo actual del configurador web

Fuente: `apps/configurador-servicios/catalog/Catalogo_Tecnico_Servicios_ISM_Developer_v2_3_Simplificado_LIMPIO.xlsx`. SHA-256 de la planilla coincide con `AUDITORIA_IMPORTACION_ISM.json` (0fbe8c99…). El generador `generateIsmCatalog.mjs` valida el archivo y produce un catálogo TypeScript para el frontend y un snapshot JavaScript para el backend de la guía. El navegador utiliza los datos generados, sin lectura del Excel en producción.

| Línea | Servicios | Actividades |
|---|---:|---:|
| Desarrollo e implementación | 3 | 51 |
| Mantenimiento y evolución | 4 | 55 |
| Monitoreo y observabilidad | 3 | 30 |
| Respaldo y continuidad | 3 | 29 |
| Ciberseguridad | 4 | 46 |
| Soporte y gestión | 4 | 44 |
| **Total** | **21** | **255** |

133 actividades obligatorias, 122 opcionales, 116 con regla de cantidad. La auditoría de valores por defecto confirma cero opcionales auto-seleccionadas en el catálogo genérico y cero cantidades iniciales mayores que uno. Los presets, elegidos por producto, pueden precargar opciones y cantidades concretas. Las cifras del README de 254 y el documento histórico de 282 no representan el catálogo auditado actual.

Guía de mantenimiento: códigos estables de servicio y actividad, unidad, alcances, dependencias, exclusiones, estado de validación, tarifa, reglas de combinación y versión. La planilla actual incluye estimaciones preliminares y necesita calibración continua.

## 4. Funciones verificadas

| Capacidad | Estado y evidencia |
|---|---|
| Navegación por línea de servicio | Implementada; selector de línea y filtro de servicios/actividades. |
| Preset de producto | Implementado; `ismSolutionPresets.ts` contiene ocho configuraciones y aliases actuales. La ruta `?producto=ism-configurador` precarga un alcance. |
| Catálogo y reglas seleccionables | Implementado; servicios, obligatorias, opcionales y cantidades por unidad. |
| Advertencias comerciales | Implementadas por reglas específicas (redundancias, alternativas y actividades preliminares). Varias reglas advierten para revisión humana; no todas impiden seleccionar combinaciones. |
| Valor estimado en UF | Verificado en el navegador. El precio se recalcula al cambiar la selección/cantidad. |
| Persistencia | Guardar, recuperar y limpiar configuración mediante localStorage por motor (clave v2.4 en código). Esto facilita continuar en el mismo navegador; no es un expediente comercial multiusuario. |
| Exportación Excel y PDF | Verificada en vivo. Modal de revisión y descarga de ambos archivos; el importe coincide con la configuración. |
| Solicitud comercial | Implementada en `ConfiguratorPrequoteModal.tsx` y `api/configurador-cotizacion.js`, con contacto, consentimiento, Turnstile y Resend. Envío real no ejecutado. |
| Seguridad del endpoint | Validación de campos, sanitización, límites del cuerpo JSON, método, verificación Turnstile con acción y hostname. Las pruebas de límites pasaron sin conexiones externas. |
| Cotización registrada, versiones y aprobaciones | ISM-PROJECT cuenta con alcance de oportunidad, valorización y versiones. El cotizador público prioriza el resumen y correo; no se comprobó registro persistente de propuesta, seguimiento ni conversión automática a oportunidad. |
| Multiempresa | Motor estándar reutilizable por plataforma/catálogo. Configuración autónoma por empresa, edición administrativa, usuarios, aislamiento e historial de cada instancia requieren desarrollo/validación. |

## 5. Validación funcional del configurador publicado

Prueba con navegador Chromium en contexto nuevo, sin datos de clientes, el 17 de diciembre de 2026. Ruta `https://ismdeveloper.cl/configurador/?producto=ism-configurador`.

- Resultado inicial: **10,99 UF**, 16 actividades seleccionadas, un servicio, nivel básico. El propio sistema identifica las 16 actividades como de validación pendiente.
- Al modificar la cantidad del rol de dos a tres, el precio pasó a **11,19 UF**. Al restaurar la cantidad a dos, volvió a 10,99 UF.
- Excel exportado: 481.273 bytes, dos hojas (Resumen y Detalle técnico), precio 10,99 UF. PDF exportado: 199.895 bytes, cuatro páginas, precio 10,99 UF. Ambos se generaron desde el navegador después de la revisión previa.
- La exportación principal presenta el precio en UF y el alcance. Las observaciones textuales de actividades aún incluyen la etiqueta “Estado de HH: Preliminar”; conviene adecuar las etiquetas comerciales para expresar el estado de validación, manteniendo información técnica en la versión interna.
- No se enviaron solicitudes comerciales ni se intentó resolver Turnstile. Las pruebas usaron selección de producto, cambios locales, exportación y lectura de archivos.

Pruebas automatizadas ejecutadas:

| Comando | Resultado |
|---|---|
| `npm run test:configurator-exports` | Aprobado. |
| `npm run audit:configurator-defaults` | Aprobado, 21 servicios/255 actividades. |
| `npm run test:request-limits` | 19 comprobaciones aprobadas, sin red externa. |
| `npm run test:guide-calibration` | Casos de salud/agenda, comercio/tienda, digitalización y contrato de correo aprobados. |

Los importes anteriores son ejemplos referenciales de prueba de la herramienta pública, sin compromisos comerciales.

## 6. Valorización y control comercial

El usuario previamente estableció presentar **precio en UF al cliente**. En el diseño actual el estimador usa internamente HH base por actividad, cantidad, factor global de ejecución, tarifa y una contingencia sobre el total. Los valores vigentes de la auditoría del catálogo web son 0,70 UF/HH y 20% de contingencia; se registran como parámetros internos de cálculo observados, sujetos a calibración y aprobación.

```
Σ actividad seleccionada × unidades × esfuerzo base
             × factor global × tarifa UF
             + contingencia aplicada una vez
             = importe estimado en UF
```

El precio visible se presenta en UF, la configuración indica actividades y cantidades, y las exportaciones contienen el alcance. Una cotización formal debe fijar versión de catálogo, vigencia, cantidades verificadas, reglas aplicadas, moneda, impuestos según condiciones, incluidos/excluidos, condiciones de pago, responsables y estado de aprobación.

### Hallazgo técnico prioritario

`api/configurador-cotizacion.js` normaliza el objeto que recibe del navegador, incluida la selección y los totales de horas. El correo calcula el valor a partir de `configuration.totals.commercialHours` multiplicado por la tarifa del catálogo disponible en backend. El código revisado no reconstruye toda la selección desde IDs/versiones autorizadas antes de emitir ese correo. La petición es correctamente presentada como referencial, por lo que la prioridad para un CPQ empresarial es un cálculo autoritativo de servidor basado en catálogo versionado, códigos, unidades y reglas aprobadas.

El backend de GuideFlow (`api/pre-cotizacion.js`) calcula su propia estimación a partir del snapshot. Ambos caminos deben converger en una única definición de valoración si ofrecen el mismo producto. La posibilidad de override operativo de tarifa en GuideFlow exige gobernanza para evitar valores distintos, y el factor de ejecución debe estar sujeto a roles y límites comerciales al formalizar la propuesta.

## 7. Relación con el núcleo CPQ de ISM-PROJECT

El sistema principal ya contiene catálogo de servicios, alcance de oportunidades y valoraciones persistentes. `opportunity-scope.service.ts` consulta alcance, servicios, ítems y valorización vigente; configura el alcance mediante RPC con la versión esperada de la oportunidad y permite una revisión explícita de catálogo. `docs/34_FASE_4A9_2_SELECCION_OPORTUNIDAD_CATALOGO.md` registra conservación de referencias históricas y eventos de auditoría.

Consulta de metadatos no personales del catálogo de producción de ISM-PROJECT el 17-12-2026:

| Fuente | Versión | Líneas | Servicios | Actividades |
|---|---:|---:|---:|---:|
| Configurador público y snapshot GuideFlow | 2.3 | 6 | 21 | 255 |
| ISM-PROJECT, catálogo activo | 2.6 | 6 | 22 | 264 |

El catálogo v2.6 se activó mediante migraciones de noviembre y conserva versiones anteriores. El documento de v2.5 acredita una revisión de desglose WEB, con trazabilidad de cambios y reglas. El cotejo confirma que hoy las dos aplicaciones utilizan catálogos con diferentes versiones y cantidades. Se requiere comparar productos, actividades, reglas y selección antes de sincronizar. Los presupuestos o acuerdos históricos mantienen su versión y sus importes.

### Arquitectura objetivo

```
           Catálogo maestro versionado
           productos / actividades / reglas
                        |
      Motor CPQ de valorización y validación
          /                             \
 Configurador público              ISM-PROJECT
 estimación + solicitud            cotización formal
          \                             /
      Registro de solicitud y oportunidad
                   |
           aprobación / contrato
                   |
         baseline / proyecto / cobros
```

GuideFlow precalifica necesidades. QuoteFlow construye el alcance y precio. ISM-PROJECT administra oportunidad, propuesta formal, contratación y ejecución. QuoteFlow autónomo puede disponer de su propio registro de clientes y cotizaciones mínimo, con integración opcional al CRM. Se propone una interfaz por organización para sincronizar catálogos aprobados, cotizaciones y estados, con IDs estables, revisión de diferencias, trazabilidad e idempotencia del ingreso.

La reutilización de `standardPlatformEngine.ts` facilita definir catálogos por rubro. Un producto comercial multiempresa debe parametrizar marca, usuarios/roles, monedas, catálogo, estructura de precios, documentos, condiciones, aprobaciones y permisos por organización. El acceso actual al configurador es público y orientado al catálogo ISM.

## 8. Oferta y funcionalidades futuras

| Modalidad | Público y capacidades propuestas |
|---|---|
| QuoteFlow Web | Configurador público de servicios o productos, catálogo parametrizado, selección y cantidades, precio calculado, PDF/XLSX y solicitud comercial. |
| QuoteFlow Profesional | Backoffice de catálogos, clientes, cotizaciones guardadas, numeración, vigencia, permisos, versiones y aprobaciones, PDF comercial con marca. |
| QuoteFlow Integrado | Conexión con ISM-PROJECT u otro CRM, oportunidades, acuerdos, contratos, pagos y seguimiento de propuestas. |

Las dos últimas modalidades requieren completar y certificar el alcance modular. El precio de la implementación y continuidad de QuoteFlow se cotiza en UF de acuerdo con cantidad de catálogos/productos, complejidad de reglas, usuarios, documentos, niveles de acceso, integraciones, migración, volumen y soporte. No se establece una tarifa nueva aprobada. Para terceros, evaluar moneda y modelo de precios (por unidad, paquete, suscripción, cantidad o precio fijo), impuestos y descuentos con reglas claras y gobernadas.

## 9. Roadmap y criterios de aceptación

| Fase | Entregable | Cierre verificable |
|---|---|---|
| 0. Alinear catálogos | Inventario de v2.3 y v2.6, correspondencia de códigos, reglas y alcances, política de versión. | Coincidencia de catálogo aprobado para casos compartidos y conservación de referencias históricas. |
| 1. Motor CPQ | Cálculo autoritativo de servidor, validación de IDs y cantidades, restricciones de incompatibilidad/redundancia y precio reproducible. | Mismo importe en pantalla, servidor, XLSX y PDF; pruebas de cantidades, reglas, límites, redondeo, manipulación y selección. |
| 2. Configuración por empresa | Catálogo editable, identidad, precios/monedas, roles, plantillas y publicación de versiones controlada. | Instancias o datos segregados y creación de un segundo catálogo real de prueba sin modificar código del motor. |
| 3. Cotización profesional | Persistencia de prospecto, solicitud, número de cotización, vigencia, versión, aprobaciones, cambios y propuesta comercial. | Historial reproducible, estados, permisos y archivo formal; retry no duplica la cotización. |
| 4. Integración comercial | Enlace público/GuideFlow a CRM ISM-PROJECT, revisión de alcance, aprobación y transferencia a baseline contractual. | Una solicitud sintética llega una sola vez como oportunidad y queda trazable hasta un proyecto de prueba. |
| 5. Ampliación | Precios por reglas, paquetes y escalas, descuentos, monedas, suscripciones y adaptadores externos. | Casos de negocio completos por segmento, pruebas de integración y métricas comerciales. |

Probar también la solicitud por correo en un entorno de prueba, resolución de Turnstile, error recuperable de entrega, privacidad del contenido, exportación sin valores internos de esfuerzo y coherencia de los documentos. Medir latencia del cálculo, tiempo de elaboración de cotización, errores de configuración, tasa de conversión y diferencia entre referencia y precio aprobado.

## 10. Guía comercial

Preguntas: ¿qué se cotiza?, ¿cuántos servicios/productos y variantes existen?, ¿qué unidades cambian el precio?, ¿hay elementos incompatibles u obligatorios?, ¿qué descuentos o reglas dependen del volumen?, ¿quién puede editar el catálogo?, ¿quién valida una propuesta?, ¿se necesita enviar cotización automática o pasar a un ejecutivo?, ¿qué CRM y sistema de pagos se utilizan?, ¿qué información debe mostrar el PDF?, ¿qué moneda, impuestos y vigencia se requiere?, ¿qué volumen y usuarios prevén?

Demostración: cargar catálogo, configurar un servicio, cambiar una cantidad, observar variación en precio, revisar alcance, exportar PDF y XLSX y mostrar el recorrido a solicitud sin enviar una comunicación real durante la demostración técnica. Posteriormente mostrar la conversión a ISM-PROJECT cuando se certifique la integración.

## 11. Fuentes

- [ConfiguradorServicios, commit original de referencia](https://github.com/ISM-WebDeveloper/ConfiguradorServicios/tree/56c4c41412c7f1dc85fc618f689a059d2196dd97).
- [ISM Configurador público](https://ismdeveloper.cl/configurador/?producto=ism-configurador), verificado el 17-12-2026.
- [Repositorio web, revisión 0dc30b4](https://github.com/ISM-WebDeveloper/ism-developer-web/tree/0dc30b43f808e89bf3eae7de6b07fa41c69caceb), `apps/configurador-servicios`, `api/configurador-cotizacion.js`, `api/pre-cotizacion.js` y pruebas.
- [ISM-PROJECT, catálogo y alcance de oportunidad](https://github.com/ISM-WebDeveloper/ISM-PROJECT/tree/b04b7dd6e1231866a8a51f7b4487f93e6ef567a8), `docs/CATALOGO_V25_20261009.md`, migraciones de v2.6 y servicios de catálogo/alcance.
- [Diagnóstico de ISM-PROJECT](ISM_PROJECT_ANALISIS_Y_OFERTA_COMERCIAL.md) y [catálogo maestro](CATALOGO_MAESTRO_ISM_FASE_01.md).
