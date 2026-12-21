# Demos de las soluciones ISM

Revisión del 21 de diciembre de 2026 · 10 soluciones · 2 demos públicas · 3 accesos con credenciales · 5 sin enlace de demo.

El botón **Ver demo** abre en otra pestaña la herramienta pública o el ingreso a la aplicación, según la ficha. Los sitios de clientes siguen en el portafolio.

## Demos disponibles

| Ficha | Destino público en Vercel | Prueba realizada |
| --- | --- | --- |
| [ISM QuoteFlow](../soluciones/ism-quoteflow/index.html) | [Cotizador en UF](https://ism-developer-web.vercel.app/configurador/) | Respondió con HTTP 200. Al buscar «sitio web» apareció el servicio con sus 23 actividades. |
| [ISM GuideFlow](../soluciones/ism-guideflow/index.html) | [Guía web](https://ism-developer-web.vercel.app/guia-web/) | Respondió con HTTP 200. «Comenzar» abrió la selección de objetivos, paso 1 de 8. |

Ambas herramientas ya están alojadas en el proyecto de Vercel de la web. Las fichas usan las rutas del mismo sitio para funcionar también en local y en el dominio propio. Las pruebas no enviaron consultas ni cotizaciones.

## Tres accesos conectados de forma provisional

Se verificó que los tres botones abren un formulario de ingreso. El sitio todavía no entrega credenciales temporales. La verificación se hizo sin iniciar sesión.

| Solución | Destino actual | Recorrido guiado propuesto para una cuenta de prueba |
| --- | --- | --- |
| [ISM Stock](ISM_STOCK_ANALISIS_Y_OFERTA_COMERCIAL.md) | [CIP](https://cip-suizcorp.vercel.app/) pide usuario y contraseña. | Abrir dos bodegas ficticias, registrar un traslado y comprobar los saldos, el responsable y el historial del movimiento. |
| [ISM CareOps](ISM_CAREOPS_ANALISIS_Y_OFERTA_COMERCIAL.md) | [CareOps](https://ism-care-ops.vercel.app/platform/login) abre la administración global. Para la prueba se necesita un perfil de profesional independiente de esa administración. | Elegir prestación, comuna y hora en una agenda de prueba. Revisar la solicitud desde la vista del profesional sin ocupar cupos reales. |
| [ISM-PROJECT](ISM_PROJECT_ANALISIS_Y_OFERTA_COMERCIAL.md) | [ISM-PROJECT](https://ism-proyect.vercel.app/login) abre el selector de acceso. | Seguir una propuesta ficticia hasta su proyecto, asignar una tarea y revisar la entrega y el cobro desde las vistas de equipo y cliente. |

### Próxima etapa propuesta

El visitante completa un formulario breve con su correo, la solución que quiere probar y el problema que busca resolver. Tras verificar el correo, recibe un enlace temporal a una cuenta de prueba con datos ficticios. Dentro de la aplicación puede iniciar, omitir o repetir el recorrido guiado de la tabla. Conviene probar primero el flujo con Stock y medir cuántas personas completan el traslado de ejemplo.

## Cinco soluciones sin enlace de demo

| Solución | Qué hay hoy | Qué debe poder probar el visitante antes de conectar la demo |
| --- | --- | --- |
| [ISM BookingFlow](ISM_BOOKINGFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | Hay antecedentes de agenda y reservas. Falta un acceso independiente de los sitios de clientes. | Elegir un servicio, comprobar los horarios disponibles, solicitar una cita y ver el estado de la solicitud en una agenda de ejemplo. |
| [ISM CommerceFlow](ISM_COMMERCEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | [Boutique Base](https://ism-boutique-base.vercel.app/) mostró «Servicio temporalmente no disponible». Maige Palace es un caso de cliente. | Recuperar el catálogo de prueba, seleccionar una variante, comprobar disponibilidad y previsualizar el pedido sin contactar a una tienda real. |
| [ISM DocFlow](ISM_DOCFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | El piloto usa el portal de ISM-PROJECT. Falta un recorrido público de revisión. | Revisar dos versiones de un archivo de ejemplo, dejar una observación y comprobar qué versión quedó aprobada y por quién. |
| [ISM MeetFlow](ISM_MEETFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | La agenda y el piloto de actas están vinculados a ISM-PROJECT. El formulario de agenda por sí solo no cubre el flujo. | Abrir una reunión ficticia, revisar el acta y convertir un acuerdo en una tarea con responsable, plazo y seguimiento. |
| [ISM SiteFlow](ISM_SITEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md) | Hay sitios publicados en el portafolio. Falta un sitio de demostración propio. | Recorrer un sitio de marca ficticia desde el celular, consultar un servicio y previsualizar una solicitud de contacto sin enviarla. |

## Orden de trabajo sugerido

1. **Stock, CareOps e ISM-PROJECT.** Empezar por Stock para definir cómo entrar, probar una acción y restablecer los datos. Reutilizar ese criterio en los otros dos productos por suscripción.
2. **DocFlow, MeetFlow y BookingFlow.** Reutilizar el proyecto de ejemplo para documentos y reuniones. Aprovechar la agenda de prueba de CareOps para demostrar una reserva fuera del ámbito de salud.
3. **CommerceFlow y SiteFlow.** Usar una misma marca ficticia para demostrar la diferencia entre un sitio de servicios y un catálogo con selección de productos.

Para dar de alta cada enlace, verificar la URL estable en Vercel desde una sesión anónima, completar el recorrido en escritorio y móvil y comprobar que los datos se puedan reiniciar sin afectar a clientes. Después, conectar el botón en la ficha y actualizar este catastro con la URL y el resultado de la prueba.
