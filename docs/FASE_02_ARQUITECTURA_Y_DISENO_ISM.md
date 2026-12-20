# ISM Developer Studio · Arquitectura y diseño de la web

**Fase 2 · Propuesta navegable del 19 de diciembre de 2026.** [Revisar en escritorio y móvil](../src/fase-2/revision.html) · [Abrir la portada](../src/fase-2/index.html) · [Explorar el mapa](../src/fase-2/index.html#mapa)

La barra de revisión permite saltar a una vista y comprobarla a 390 píxeles o a todo el ancho de la ventana. La barra pertenece al visor y queda fuera del diseño público. El prototipo abre directamente desde los archivos del proyecto. Los enlaces al cotizador, guía, portales, clientes y canales de contacto llevan a destinos reales.

![Portada propuesta en escritorio y móvil](../src/fase-2/vistas/portada.webp)

**Integración pública preparada para Git.** La [portada principal](../index.html), el [catálogo](../catalogo/index.html), los [casos de clientes](../casos/index.html) y el [mapa público](../mapa.html) se generan con las mismas vistas que el prototipo. El sitio conserva el formulario de WhatsApp, la confirmación de servicios, la galería anterior y las preferencias de privacidad. La presentación de ISM y las preguntas frecuentes se encuentran en [Sobre ISM](../empresa.html). El visor de revisión sigue siendo interno.

## 1. Decisión de arquitectura

**Dar dos entradas al catálogo.** Quien conoce el producto puede abrir su ficha desde Soluciones. Quien parte de una necesidad puede elegirla en «Encontrar mi solución». La misma ficha reúne el alcance, las condiciones y el siguiente paso. Las siglas técnicas se explican en el detalle.

La portada actual combina productos y proyectos de clientes en el portafolio. La propuesta separa esas funciones. **Soluciones** explica qué se puede contratar. **Servicios** reúne trabajos de desarrollo, mantenimiento y operación técnica. **Portafolio** muestra cómo se aplicó una solución en cada negocio.

## 2. Mapa y navegación

| Entrada | Destino del prototipo | Qué puede hacer el visitante |
|---|---|---|
| Inicio | [Portada](../src/fase-2/index.html#inicio) | Entender la oferta, ver clientes y explorar ISM-PROJECT. |
| Soluciones | [Catálogo](../src/fase-2/index.html#soluciones) | Elegir por necesidad, filtrar diez soluciones y consultar alcance y disponibilidad. |
| Servicios | [Sección de servicios](../src/fase-2/index.html#servicios) | Abrir una de seis líneas técnicas y cotizarla con la selección correspondiente. |
| Portafolio | [Casos](../src/fase-2/index.html#portafolio) | Filtrar seis proyectos y consultar la necesidad, solución principal y relaciones de cada caso. |
| Proceso | [Metodología](../src/fase-2/index.html#proceso) | Recorrer diagnóstico, arquitectura, diseño, desarrollo, entrega y continuidad. |
| Portal | [Accesos](../src/fase-2/index.html#portal) | Elegir entre revisar una propuesta y entrar a un proyecto activo. |
| Contacto | [Conversación](../src/fase-2/index.html#contacto) | Preparar un mensaje por correo o WhatsApp. Al entrar desde una solución se incluye su nombre. |
| Cotizar en UF | [Selector de cotización](../src/fase-2/index.html#cotizar) | Abrir una configuración o evaluar una solución que necesita revisión de alcance. |
| Orientación | [Encontrar mi solución](../src/fase-2/index.html#evaluar) | Elegir por objetivo o continuar con el diagnóstico de la guía actual. |

En escritorio, Soluciones abre las cinco familias y Portal despliega los dos tipos de acceso. En móvil, el menú conduce al catálogo con filtros para evitar diez opciones anidadas. Cotizar en UF permanece visible fuera del menú. El pie incluye el mapa completo y los accesos principales.

![Menú de soluciones y menú móvil](../src/fase-2/vistas/menu.webp)

## 3. Familias visibles y fichas

El [catálogo de fase 1](CATALOGO_MAESTRO_ISM_FASE_01.md) mantiene las veinte clasificaciones técnicas. Para la navegación se proponen cinco grupos según la tarea del visitante. Cada solución tiene una ubicación principal. Las relaciones entre módulos aparecen en el detalle.

| Necesidad | Fichas | Acción principal |
|---|---|---|
| Gestión y proyectos | [ISM-PROJECT](../src/fase-2/index.html#solucion/project), [MeetFlow](../src/fase-2/index.html#solucion/meet), [DocFlow](../src/fase-2/index.html#solucion/doc) | Evaluar la plataforma o el piloto. |
| Inventarios | [ISM Stock](../src/fase-2/index.html#solucion/stock) | Evaluar el piloto de bodega. |
| Salud y reservas | [CareOps](../src/fase-2/index.html#solucion/care), [BookingFlow](../src/fase-2/index.html#solucion/booking) | Diferenciar operación de salud y agenda general. |
| Ventas y cotización | [QuoteFlow](../src/fase-2/index.html#solucion/quote), [GuideFlow](../src/fase-2/index.html#solucion/guide) | Evaluar la adaptación o probar las herramientas de ISM. |
| Web y comercio | [SiteFlow](../src/fase-2/index.html#solucion/site), [CommerceFlow](../src/fase-2/index.html#solucion/commerce) | Consultar proyectos y abrir el cotizador. |

![Catálogo con la plataforma principal destacada](../src/fase-2/vistas/catalogo.webp)

ISM-PROJECT tiene una ubicación destacada en la vista completa. Se conserva ISM Stock como denominación de trabajo. OpsFlow queda como estudio interno, los pagos se dimensionan como integración y las capacidades incluidas se cuentan una sola vez.

**Ficha de solución.** Nombre y estado → problema que resuelve → acción comercial → público y clasificación → alcance inicial → límites y ampliaciones → casos → soluciones relacionadas → contacto contextual.

![Ficha de SiteFlow en escritorio y móvil](../src/fase-2/vistas/ficha.webp)

## 4. Orden de la portada

1. Encabezado con menú, portal y acceso en UF.
2. Portada con cuatro mensajes de selección manual. La transición dura 260 ms y respeta la preferencia de movimiento reducido.
3. Franja con los seis logotipos a color. Cada marca abre su caso.
4. ISM-PROJECT como plataforma principal.
5. Cinco familias por necesidad y enlace al catálogo completo.
6. Tres casos de rubros diferentes y enlace a los seis proyectos.
7. Orientación para quien todavía no sabe qué contratar.
8. Seis servicios técnicos con acceso al configurador.
9. Método de trabajo y acceso de clientes existentes.
10. Contacto, navegación secundaria y privacidad.

### Las cuatro portadas

Los indicadores se ubican a la derecha en escritorio y abajo en móvil. Se puede elegir una portada con un clic, deslizar en una pantalla táctil o usar las flechas del teclado al enfocar un indicador. El visor también ofrece acceso directo a cada mensaje.

| Vista | Mensaje y recorrido |
|---|---|
| [01 · Software de gestión](../src/fase-2/vistas/portada.webp) | Conserva los accesos a soluciones y proyectos, junto con los compromisos de trabajo a medida, respuesta y atención cercana. |
| [02 · Tiempo en familia](../src/fase-2/vistas/tiempo.webp) | Conserva la fotografía, el texto, los tres beneficios y la invitación a conocer las soluciones. |
| [03 · Gestión y datos](../src/fase-2/vistas/datos.webp) | Los títulos y párrafos de ambos lados empiezan a la misma altura. Las dos listas de beneficios se leen en vertical. La pizarra contiene datos ilustrativos. |
| [04 · Visibilidad en Google](../src/fase-2/vistas/web.webp) | Presenta el recorrido desde la búsqueda de un servicio hasta la solicitud de cotización por WhatsApp. El botón abre el cotizador en UF con SiteFlow seleccionado. |

«Sitio indexable en Google» describe la preparación técnica de la web para buscadores. La inclusión efectiva y la posición en los resultados dependen del buscador.

## 5. Recorridos para revisar

- **Sitio corporativo.** Soluciones → Web y comercio → SiteFlow → Constructora Proestakis → Cotizar en UF. El enlace conserva `producto=ism-presencia-digital`.
- **Atención de salud.** Portafolio → BadiaSalud → CareOps. SiteFlow explica la web y BookingFlow ilustra la alternativa de agenda general. La agenda sectorial ya forma parte de CareOps.
- **Comercio.** Portafolio → Maige Palace → CommerceFlow. La misma ficha explica la web y el catálogo. Se muestran imágenes del proyecto y se omite la demostración externa de la colección mientras su carga siga pendiente de validación.
- **Piloto.** Soluciones → Gestión y proyectos → MeetFlow → Evaluar piloto. Se explica el uso de datos ficticios y se prepara una consulta contextual. La ficha evita presentar una tarifa de producción.
- **Cliente actual.** Portal → Revisar propuesta o Entrar a mi proyecto. Los destinos conservan el perfil de acceso.

## 6. Alcance y criterios de revisión

El prototipo está en `src/fase-2/`, excluido del despliegue actual. Utiliza las imágenes y los iconos de ISM, Manrope con licencia local y ejemplos del portal de ISM-PROJECT. La vista de DocFlow contiene datos ficticios. No guarda mensajes, envía formularios ni modifica clientes, accesos o precios.

Se verificaron 45 vistas y estados en Chromium a 320, 390, 768, 1080 y 1440 píxeles. Se comprobaron el encabezado principal, las imágenes y el desbordamiento horizontal. Se recorrieron en 390 y 1440 píxeles los menús, el catálogo, los casos, los servicios, el portal y los enlaces de evaluación y cotización. La prueba llega hasta el enlace externo, sin enviar datos.

**Para decidir el paso a fase 3**, revisar si el visitante entiende la diferencia entre solución y servicio, localiza el caso de su rubro y reconoce cuándo puede cotizar o debe solicitar una evaluación. La aprobación visual permanece abierta.

**Continuidad técnica.** La integración genera rutas y metadatos propios. En fase 3, unificar el catálogo con las herramientas comerciales y conservar los identificadores y alias de la fase 1. Los fragmentos del prototipo solo sirven para navegar la propuesta. En fase 5, conectar los flujos de captación, revisar las tarifas en UF y comprobar la recepción de solicitudes con datos autorizados. Las herramientas actuales pueden seguir mostrando la nomenclatura histórica.
