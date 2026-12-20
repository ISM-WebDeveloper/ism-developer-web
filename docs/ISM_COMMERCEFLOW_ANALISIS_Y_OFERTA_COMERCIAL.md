# ISM CommerceFlow — Catálogo online y comercio electrónico

ISM Developer Studio SpA · Revisión del 18 de diciembre de 2026 · Caso de referencia [Maige Palace](https://maige-palace.vercel.app/)

## 1. Decisión de producto

**ISM CommerceFlow** es el módulo para comercios que quieren publicar sus productos, mantener precios y disponibilidad al día y recibir consultas que ya identifican la selección del comprador. El nombre sustituye comercialmente a **ISM Boutique** y permite ofrecer la misma base a joyerías, tiendas de vestuario, accesorios o decoración. Boutique permanece como nombre técnico de la base. Maige Palace conserva su identidad de marca y figura como proyecto cliente.

**Recomendación comercial** — Usar «Catálogo online y comercio electrónico» como categoría de la familia y **«Catálogo online con venta asistida por WhatsApp»** en la oferta inicial. La tienda confirma manualmente las condiciones de la venta. Para aceptar compras completas en el sitio se requiere una fase adicional de pedidos, cobro y entrega.

| Concepto | Definición y función en CommerceFlow | Estado |
|---|---|---|
| Comercio digital B2C | Venta de un negocio al consumidor final. La vitrina dirige la consulta hacia la tienda. | Aplicación de referencia en joyería. |
| Comercio conversacional | El comprador elige en la web y acuerda con una persona disponibilidad, precio final y entrega. | Flujo inicial. El enlace prepara el mensaje de WhatsApp. |
| IMS · Inventory Management System | Gestión de inventario. La tienda mantiene existencias y comunica disponibilidad por producto o variante. | Cobertura básica. Los movimientos entre bodegas corresponden al alcance de StockFlow. |
| OMS · Order Management System | Gestión del ciclo de un pedido, desde el registro y la asignación de stock hasta su entrega o cancelación. | Evolución. Requiere identificar pedidos, responsables, estados y excepciones. |
| POS · Point of Sale | Punto de venta para registrar y cobrar en caja presencial. | Opción independiente si el comercio opera un local y requiere caja. |

La clasificación principal se expresa en lenguaje comercial. Reservar OMS para una versión que gestione el ciclo del pedido, siguiendo la [definición de gestión de pedidos de IBM](https://www.ibm.com/es-es/think/topics/order-management). Mostrar una suma de precios, guardar un contacto o abrir WhatsApp son operaciones distintas de registrar una venta.

## 2. Caso Maige Palace y alcance comprobado

La referencia es la [versión del proyecto Maige Palace](https://github.com/ISM-WebDeveloper/Maige-Palace/tree/6473c15e5156b47a92c4887552ae91e8bc12504b) asociada al despliegue consultado en Vercel. La portada de esta joyería presenta plata ley 925 y bisutería, separa aros y anillos y explica cómo acordar la compra. Es un buen caso para mostrar por qué importan la talla, el material, el código y la disponibilidad de una pieza.

| Evidencia | Qué permite afirmar | Qué queda pendiente |
|---|---|---|
| [Portada pública](https://maige-palace.vercel.app/) y sección de compra | La marca presenta colecciones y atención por WhatsApp. Indica confirmar disponibilidad y entrega antes de transferir. | Confirmar las condiciones vigentes directamente con la tienda antes de replicarlas en otro proyecto. |
| [Catálogo público](https://maige-palace.vercel.app/catalogo) | La página respondió HTTP 200. En escritorio y móvil apareció «No pudimos abrir la colección». La sección dinámica de portada tampoco cargó. | La petición a `boutique-public-catalog` falló por resolución DNS. La cantidad de productos reales, el stock y la actividad de ventas siguen sin verificarse. |
| [Tienda conectada](https://github.com/ISM-WebDeveloper/Maige-Palace/blob/6473c15e5156b47a92c4887552ae91e8bc12504b/src/pages/MaigeConnectedStore.tsx) | Búsqueda, categorías, filtros, orden, destacados, rebajas, detalle por enlace, selección de tallas y variantes, guía de medidas y consulta por WhatsApp. | Se comprobó el comportamiento de la interfaz con una respuesta local simulada. Las consultas reales al servidor requieren otra prueba. |
| [Rutas de Maige Palace](https://github.com/ISM-WebDeveloper/Maige-Palace/blob/6473c15e5156b47a92c4887552ae91e8bc12504b/src/app/router.tsx) | Inicio, colección y ficha pública. Acceso administrativo, panel, lista, creación y edición de productos. El panel resume activos, publicados, agotados y destacados. | El acceso autenticado actual queda sin probar. Las rutas de ventas y clientes de la base general están ausentes en esta implementación. |
| [Prueba histórica del 10 de septiembre](https://github.com/ISM-WebDeveloper/Maige-Palace/blob/6473c15e5156b47a92c4887552ae91e8bc12504b/docs/PRODUCTION_READINESS.md) | Se documentó el alta de un anillo de prueba, la imagen, publicación, destacado, ocultación, cambio de una unidad a cero y archivo. El informe dejó pendiente la carga real. | Es evidencia histórica. La revisión de diciembre no permite concluir si se completó la carga. |
| [ISM Boutique Base](https://github.com/ISM-WebDeveloper/ISM-Boutique-Base/blob/a5c77ca7295b87215179432de8d03a018e181602/src/app/router.tsx) | La base reutilizable sí dispone de vistas administrativas de ventas y clientes. | Probar permisos, reglas de reserva, registro de ventas y efecto en stock por comercio antes de incluirlos en un contrato. |

## 3. Pruebas y demostración comercial

Se trabajó en una copia temporal de la revisión `6473c15`. Pasaron **55 de 55 pruebas automatizadas** y la comprobación TypeScript con `npm run typecheck`. La prueba de interfaz usó el modo local y sustituyó en el navegador la respuesta del catálogo V2 por tres productos ficticios con imágenes del proyecto. Se revisaron la colección y las fichas en anchos de 390 y 1440 píxeles, sin desbordamiento horizontal en las vistas comprobadas.

| Acción del comprador | Resultado observado en la copia local |
|---|---|
| Elegir el anillo DEMO-01 en talla 14 y después en 16 | El enlace cambió la talla, mantuvo el código, el precio de $24.990 CLP y la dirección de la ficha. La talla 12, marcada sin disponibilidad, quedó fuera de la selección. |
| Seleccionar dos medidas de Aros Flor | Para 30 y 50 mm el mensaje incluyó los precios de oferta de $17.991 y $22.491 CLP y un total referencial de $40.482 CLP. Ambas medidas pertenecen al mismo producto. |
| Abrir la ficha agotada de Aros Luna | La ficha indicó «Agotado» y ofreció consultar alternativas por WhatsApp. |

Los nombres, precios, tallas y existencias anteriores son ilustrativos. Se inspeccionó el texto del enlace sin enviar mensajes, registrar compras, cambiar inventario ni realizar pagos. Los resultados corresponden al comportamiento del navegador con datos simulados. Tampoco acreditan que el servicio de datos, los permisos o la carga de imágenes estén operativos hoy.

**Antes de mostrar el sitio en vivo** — El navegador informó `ERR_NAME_NOT_RESOLVED` y una consulta DNS independiente tampoco resolvió el dominio del servicio desde el entorno de revisión. Es necesario confirmar el proyecto Supabase que corresponde al comercio, su estado y la URL configurada en el despliegue. El error por sí solo no identifica la causa. Repetir desde otra red y comprobar una respuesta válida de la función, las imágenes y una ficha publicada. Si solo hay una colección vacía, verificar la publicación con el responsable. Mantener las capturas de demostración hasta superar esta revisión.

## 4. Oferta por etapas

| Modalidad | Para quién | Qué se entrega y qué debe validarse |
|---|---|---|
| **Catálogo con venta asistida** | Una tienda que hoy responde consultas por redes o WhatsApp. | Un comercio, vitrina, categorías, fichas, imágenes, precios, disponibilidad básica, panel, base de datos y contacto directo. Carga inicial de hasta **30 productos** en el formato acordado. Precisar por rubro las imágenes por producto, variantes, ofertas y guía de medidas. |
| **Gestión de ventas** | Un equipo que necesita retomar conversaciones y registrar cierres. | Adaptación de ventas y clientes de la base Boutique. Probar permisos, reserva y liberación de unidades, venta manual y anulación. Cotizar esta ampliación según el flujo del negocio. |
| **Tienda con compra online** | Un comercio que necesita aceptar pedidos y cobrar en el sitio. | Desarrollo adicional de carrito multiproducto, pedido numerado, cálculo de entrega, pago integrado, preparación, retiro o despacho, cancelaciones y devoluciones. Probar cada proveedor y sus excepciones. |

**Condiciones de cotización.** Los 30 productos corresponden al trabajo de puesta en marcha. El equipo puede incorporar más productos desde el panel. Precisar quién redacta las fichas, prepara las fotos, actualiza existencias y responde las consultas. Cotizar por separado carga adicional, ERP, varias bodegas, pasarela, logística e integraciones externas.

El [portafolio de ISM](../assets/js/portafolio-foto-lecasse-v8.js) conserva valores de referencia de $349.000 de implementación, $29.990 mensuales y 20 a 30 días hábiles. El [cotizador consultado](https://ismdeveloper.cl/configurador/?producto=ism-boutique) entregó **9,83 UF preliminares** para su selección inicial de un servicio y 16 actividades. El [ajuste de la solución](../apps/configurador-servicios/src/platforms/ism/ismSolutionPresets.ts) usa `APP-01` con factor 0,23. Son referencias de fuentes diferentes. Falta acordar una tarifa única en UF, qué cubre la continuidad mensual y qué cargos cobra un tercero. Hasta entonces, excluir una tarifa cerrada de la presentación y emitir una propuesta por alcance. Los precios en CLP de las joyas pertenecen al comercio.

## 5. Arquitectura e integración con ISM

- **Marca y datos.** Mantener `ism-boutique` en el catálogo, los enlaces, el cotizador y los registros históricos. Usar ISM CommerceFlow como nombre comercial y `maige-palace` como proyecto de portafolio. Mostrar Maige Palace en Páginas web por su diseño y en CommerceFlow por el proceso de selección y consulta. Enlazar una sola ficha del caso.
- **Base compartida.** La documentación de Maige describe el servicio Boutique CORE, separación por empresa, proyecto e instancia, políticas de acceso por fila e imágenes privadas con enlaces temporales. Antes de ofrecer otra tienda, probar que su catálogo, sus usuarios, archivos y enlaces solo acceden a sus propios registros. Parametrizar marca, moneda, categorías, atributos y canal de atención. La reutilización de código no acredita capacidad para una cantidad determinada de comercios.
- **SiteFlow y GuideFlow.** SiteFlow presenta la marca y GuideFlow puede orientar la elección. CommerceFlow mantiene la ficha y su disponibilidad. El asistente debe consultar el catálogo vigente antes de informar un precio.
- **QuoteFlow y BookingFlow.** Si hay fabricación personalizada, derivar la especificación a QuoteFlow. Para una prueba presencial o asesoría, vincular BookingFlow. Distinguir la cita de una reserva de mercadería.
- **StockFlow e ISM-PROJECT.** Si el negocio posee varias bodegas, acordar una fuente única para las existencias y la sincronización. Evaluar enviar a ISM-PROJECT únicamente ventas confirmadas con identificadores estables. Son integraciones propuestas.
- **Pagos online.** Tratar el cobro como una integración transversal. Vincular cada intento de pago con el pedido, verificar la confirmación del proveedor y conciliar los montos. Un mensaje o una visita a la página de éxito no bastan para marcar una compra como pagada.

## 6. Plan de ejecución y criterios de aceptación

| Prioridad | Trabajo | Criterio para avanzar |
|---|---|---|
| 0 · Recuperar el caso público | Revisar DNS, proyecto, despliegue, función, publicación de productos y vigencia de imágenes. | Colección, categoría, ficha y enlace de WhatsApp operativos desde celular y escritorio con una pieza autorizada. Distinguir catálogo vacío de servicio caído. |
| 1 · Validar el catálogo reutilizable | Preparar tres fichas del comercio piloto, una disponible, una con variantes y una agotada. Ensayar con otro negocio aislado. | El administrador cambia precio y stock, la vista pública refleja el cambio y el mensaje coincide con la selección. Una tienda no ve datos privados de la otra. |
| 2 · Incorporar ventas asistidas | Activar el registro de clientes y ventas y definir cuándo reservar, descontar y devolver stock. | Dos operadores que intentan tomar la última unidad solo consiguen una reserva. Al anular o vencer, la unidad se libera una sola vez. |
| 3 · Registrar pedidos web | Desarrollar carrito, recálculo de precios en servidor, datos de entrega y estados de pedido y pago separados. | Reintentar una compra no duplica el pedido. Un cambio de precio requiere nueva aceptación. El total incluye el despacho. |
| 4 · Integrar cobro y entrega | Ensayar pago aprobado, rechazado, pendiente, aviso repetido, devolución y retiro o envío. | El cobro confirmado actualiza una sola venta. El equipo puede conciliar el monto y rastrear preparación, entrega y devolución. |

**Medición propuesta.** Separar vistas de ficha, clics de consulta, conversaciones recibidas, ventas confirmadas y pedidos pagados. Un clic es intención de contacto. Para calcular ventas sobre conversaciones se necesita que el equipo registre los cierres. En el piloto medir también diferencias de stock y consultas sin respuesta. No hay tasas de conversión verificadas para Maige Palace.

## 7. Guía comercial y texto para la web

**Titular** — Tu catálogo online, listo para vender por WhatsApp.

**Descripción** — Publica fotos, precios y disponibilidad en tu propia tienda. Tus clientes eligen el producto y la medida, y te escriben con los detalles de su selección. Tu equipo confirma la entrega y el pago. Si necesitas cobrar en la web, podemos incorporar pedidos y pagos online en una segunda etapa.

**Acciones** — «Evaluar mi catálogo» abre el [cotizador](https://ismdeveloper.cl/configurador/?producto=ism-boutique). «Ver el caso Maige Palace» muestra el recorrido documentado hasta que se revalide la colección pública.

**Preguntas de diagnóstico**

1. ¿Cuántos productos y variantes se publicarán? ¿Quién entregará las fotos y los precios?
2. ¿El cliente suele elegir una pieza, combinar varios artículos o solicitar un diseño especial?
3. ¿Quién actualiza el stock y qué sucede si dos personas quieren la última unidad?
4. ¿La compra se confirma por WhatsApp o debe quedar pagada en la web? ¿Qué proveedor usa el comercio?
5. ¿Ofrecen retiro, despacho o ambos? ¿Cómo calculan el costo y gestionan los cambios?
6. ¿Necesitan registrar clientes y ventas, operar una caja física o sincronizar varias bodegas?

**Demostración recomendada** — Empezar por la portada de Maige Palace, entrar en Anillos y mostrar cómo cambia el mensaje al seleccionar una talla. Comparar dos medidas de aros y abrir una pieza agotada. Cerrar con el paso de confirmación manual y pedir tres productos autorizados del interesado para definir el piloto. Utilizar las capturas locales identificadas como demostración mientras se resuelve el acceso a la colección pública.
