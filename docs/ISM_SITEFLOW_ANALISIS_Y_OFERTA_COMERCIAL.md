# ISM SiteFlow — Presencia digital y desarrollo de páginas web

ISM Developer Studio SpA · Revisión del 18 y 19 de diciembre de 2026 · Décima solución del catálogo de fase 1

## 1. Decisión de producto

**ISM SiteFlow** es el nombre comercial propuesto para ISM Presencia Digital. Desarrolla el sitio de una marca para que un visitante pueda entender su oferta, comprobar su experiencia y elegir cómo iniciar una conversación. Puede contratarse de manera independiente o formar parte de una implementación más amplia.

**Pregunta de venta** — ¿Qué consulta quieres recibir desde tu página web?

| Concepto | Aplicación en SiteFlow |
|---|---|
| Desarrollo web y presencia digital | Categoría principal. Estructura, identidad visual, contenido, navegación, contacto y publicación. |
| Diseño adaptable | Una misma propuesta debe poder consultarse y utilizarse desde computador y teléfono. Se comprueban ambos recorridos. |
| UX y UI | Experiencia de usuario e interfaz de usuario. El orden de la información, los controles y los textos deben facilitar la decisión del visitante. |
| SEO · Search Engine Optimization | Optimización inicial para buscadores. Se revisan títulos, descripciones, encabezados, enlaces e indexabilidad. El alcance no garantiza posiciones, tráfico ni ventas. |
| CMS · Content Management System | Sistema de gestión de contenidos. Solo se clasifica como CMS una entrega en la que el cliente dispone de herramientas para gestionar y publicar contenidos. La carga inicial realizada por ISM no acredita un CMS. |
| Identificador | Mantener `ism-presencia-digital` en portafolio, enlaces y cotizador. El servicio de referencia es `WEB-01`, sitio web profesional. |

La oferta inicial está disponible bajo el nombre histórico. SiteFlow agrupa páginas de presentación, sitios corporativos y webs de servicios en una sola ficha. Sus diferencias se expresan como alcance, idiomas y funcionalidades adicionales.

## 2. Qué muestran los proyectos de ISM

Se contrastaron los casos declarados en el [portafolio](../assets/js/portafolio-foto-lecasse-v8.js) con los sitios públicos. Los cinco primeros son las referencias comerciales vinculadas directamente al identificador histórico. Maige Palace ilustra el límite con CommerceFlow.

| Caso | Recorrido comprobado | Uso comercial y límite |
|---|---|---|
| [Constructora Proestakis](https://constructora-proestakis.vercel.app/) | La portada identifica ampliaciones, renovación y construcción en Antofagasta. «Solicitar cotización» abre una sección con servicio, comuna, datos y descripción del proyecto. | Una consulta de obra llega mejor contextualizada. La acción prepara un contacto por WhatsApp. El cálculo de un presupuesto sería otro alcance. |
| [Lecasse IT Services](https://www.lecasse.cl/) | El visitante puede explorar infraestructura, respaldo, nube y seguridad. Se abrió la sección de servicios en escritorio y el contacto de asesoría en móvil. | Caso de empresa que debe explicar una oferta técnica a compradores empresariales. El sitio público es independiente del registro interno de horas. |
| [Siempre Contigo](https://www.siemprecontigo.cl/) | Servicios de acompañamiento y contacto por WhatsApp o formulario que permite continuar por correo. | Ejemplo de contacto cercano. El portafolio registra correo corporativo como servicio complementario. Se debe comprobar por separado la entrega de mensajes. |
| [Maciel Gumera](https://macielgumera.com/es) | Portadas en [español](https://macielgumera.com/es), [francés](https://macielgumera.com/fr) e [inglés](https://macielgumera.com/en). Se comprobaron servicios y navegación móvil hacia contacto. | El multilingüismo es una capacidad demostrable por proyecto. Acordar idiomas, traducción, revisión y mantenimiento. Comprobar la disponibilidad de la agenda antes de ofrecerla como demostración. |
| [BadiaSalud](https://www.badiasalud.cl/) | La portada presenta enfermería a domicilio. El enlace de reserva abrió la [selección de procedimientos](https://www.badiasalud.cl/reservar) en el teléfono. | SiteFlow presenta los servicios. CareOps aporta la operación de salud y la agenda sectorial. Mantener una referencia al mismo caso en ambas fichas. |
| [Maige Palace](https://maige-palace.vercel.app/) | La portada de joyería cargó. La colección dinámica volvió a informar un error en [el catálogo](https://maige-palace.vercel.app/catalogo). | Usar la portada como ejemplo de identidad visual. Reservar el catálogo administrable y la venta asistida para CommerceFlow. Revalidar la colección antes de una demostración en vivo. |

### Verificación realizada

Se revisaron las seis portadas en Chromium con anchos de **1440 y 390 píxeles**. Las doce aperturas respondieron HTTP 200. En las vistas comprobadas hubo un encabezado principal visible y una descripción de página, sin desplazamiento horizontal del documento. Se encontraron enlaces canónicos en cuatro de las seis portadas. Revisar la dirección canónica definitiva de Proestakis y Lecasse al actualizar esos sitios.

Se abrieron destinos de navegación y se inspeccionaron formularios sin completarlos ni contactar a terceros. El formulario de Proestakis, los contactos de Siempre Contigo, Lecasse y Maciel, y la entrada a la agenda de BadiaSalud se comprobaron también en móvil. Las capturas documentan el estado observado. Quedan fuera de esta revisión la entrega efectiva del correo, el envío de WhatsApp, la creación de una reserva, la administración privada, las métricas de conversión y una auditoría completa de rendimiento o accesibilidad.

## 3. Alcance inicial y límites de cotización

La [configuración de ISM Presencia Digital](../apps/configurador-servicios/src/platforms/ism/ismSolutionPresets.ts) permite ajustar las cantidades del servicio WEB-01. En la selección pública revisada había tres secciones estándar de contenido, una sección de servicios y un formulario. Tres secciones no equivalen a tres páginas internas.

| Incluido en la configuración revisada | Acordar o dimensionar por separado |
|---|---|
| Una marca, levantamiento inicial, diseño visual, portada, navegación móvil y pie de página. | Rediseño de identidad, fotografía, producción de video, redacción extensa y traducciones. |
| Secciones de contenido y servicios, carga inicial acotada de textos e imágenes. | Páginas internas, galería, casos, testimonios, preguntas frecuentes, blog y administración de contenidos. |
| Formulario básico de contacto por correo, WhatsApp, redes y ubicación. | Correo corporativo, automatización, seguimiento en CRM, campañas, formularios con lógica compleja y datos privados. |
| Revisión adaptable, SEO inicial, optimización y accesibilidad básica, una ronda consolidada de ajustes, publicación segura y configuración de dominio. | Compra y renovación de dominio, alojamiento, licencias, analítica, mantención y otros costos recurrentes según propuesta. |

### Regla de alcance único

La primera pregunta es qué debe suceder después de la visita. Si otra solución ya incluye una portada, un formulario o una ficha, identificar el componente compartido una sola vez en la propuesta. Añadir únicamente el trabajo adicional, como una nueva página editorial, idiomas o integración específica.

| Necesidad del cliente | Recomendación |
|---|---|
| Presentar servicios y recibir consultas | SiteFlow con el canal de contacto adecuado. Un enlace de WhatsApp basta cuando el equipo gestiona la conversación. |
| Publicar o editar contenido sin pedir cambios a ISM | Ampliar SiteFlow con CMS. Definir permisos, tipos de contenido y proceso de publicación. |
| Consultar disponibilidad, elegir una hora y gestionar reservas | BookingFlow o CareOps si se trata de la operación sectorial de salud. Un enlace a una agenda ya existente se dimensiona como enlace o integración. |
| Cambiar precios, disponibilidad y variantes de productos | CommerceFlow. Mostrar servicios con textos o fotografías no exige inventario. |
| Ayudar a elegir una solución o estimar el precio según opciones | GuideFlow para orientación y QuoteFlow para cálculo. Un formulario que recoge antecedentes no realiza esas funciones. |
| Gestionar oportunidades y proyectos, reuniones o documentos | Evaluar ISM-PROJECT, MeetFlow o DocFlow según el proceso posterior. Diseñar la integración cuando se requiera compartir información. |

## 4. Precio y plazo de referencia

Se abrió el [cotizador con la solución precargada](https://ismdeveloper.cl/configurador/?producto=ism-presencia-digital) en escritorio y móvil. La aplicación mostró catálogo técnico 2.3, un servicio y 18 actividades seleccionadas sujetas a revisión técnica.

| Prueba | Resultado observado |
|---|---|
| Configuración inicial con tres secciones estándar y un formulario | **6,24 UF** en ambos tamaños de pantalla. |
| Cambiar únicamente de tres a cuatro secciones estándar | **6,50 UF** en escritorio. La diferencia de 0,26 UF corresponde a este ejemplo. |
| Volver a tres secciones | El total volvió a **6,24 UF**. No se envió una cotización. |

El portafolio actual conserva **$249.000 CLP de implementación, $19.990 CLP al mes y 10 a 15 días hábiles**. El configurador calcula una estimación en UF. Antes de actualizar los precios públicos, acordar una referencia común, el alcance de la mantención y qué servicios se pagan a terceros. No sumar las dos referencias de implementación ni presentar la mensualidad como incluida en el valor de la configuración. La oferta final debe indicar implementación, continuidad, opcionales, costos externos y vigencia de la propuesta.

El plazo es orientativo para la versión inicial. Confirmar al acordar textos, imágenes, accesos al dominio, traducciones y persona responsable de aprobar el sitio.

## 5. Cómo entregar y comprobar el sitio

| Paso | Trabajo | Criterio de aceptación |
|---|---|---|
| 1. Objetivo y contenidos | Definir público, oferta principal, zona de atención, contacto y responsable de los materiales. | El cliente valida el mapa de páginas y distingue qué contenido entrega él y cuál prepara ISM. |
| 2. Diseño y navegación | Priorizar la propuesta de valor, servicios, prueba de experiencia y llamada a la acción. | Desde un teléfono y un computador se entiende qué ofrece la empresa y se llega al canal acordado. |
| 3. Desarrollo y revisión | Cargar el contenido, ajustar imágenes, validar formularios y comprobar navegación con teclado, etiquetas, contraste y enlaces. | Revisar, como mínimo, una pantalla estrecha y una de escritorio. Comprobar también estados de error y éxito. Registrar las correcciones y su resolución. |
| 4. Publicación | Confirmar dominio, conexión segura, redirecciones, idioma, metadatos, indexabilidad y enlaces externos. | La dirección final abre el sitio correcto. El equipo comprueba la recepción de una consulta de prueba autorizada y la experiencia móvil. |
| 5. Entrega y continuidad | Documentar responsables de contenidos, cuentas, renovaciones y soporte. | El cliente conoce qué puede modificar, qué necesita solicitar y cuáles son los costos recurrentes. Si hay CMS, probar edición y publicación con una cuenta del cliente. |

## 6. Guía comercial

**Titular** — Una página web que explica tus servicios y facilita el contacto.

**Descripción** — Diseñamos y desarrollamos el sitio de tu empresa para que tus clientes encuentren lo que necesitan, vean ejemplos de tu trabajo y puedan hacer una consulta desde su celular o computador.

**Acciones sugeridas** — [Evaluar mi sitio en UF](https://ismdeveloper.cl/configurador/?producto=ism-presencia-digital) y [ver proyectos web](https://ismdeveloper.cl/portafolio.html?proyecto=ism-presencia-digital).

### Preguntas para definir el alcance

1. ¿Qué servicio necesitas presentar primero y qué consulta te gustaría recibir?
2. ¿A quién atiendes, en qué lugares y en qué idiomas?
3. ¿Qué preguntas repites hoy cuando alguien te escribe por redes sociales?
4. ¿Tienes textos, fotografías, marca y ejemplos de trabajos que podamos publicar?
5. ¿Quieres recibir un mensaje o necesitas que el visitante reserve, compre o calcule una cotización?
6. ¿Quién actualizará la información? ¿Con qué frecuencia y qué permisos necesita?
7. ¿Quién administra el dominio y el correo actual? ¿Qué debe seguir funcionando durante la publicación?

### Objeciones habituales

| Pregunta | Respuesta comercial |
|---|---|
| «Ya tenemos Instagram, ¿qué aporta el sitio?» | Permite reunir servicios, cobertura y ejemplos en una dirección que puedes compartir en redes, correo y propuestas. |
| «¿Puedo cambiar las fotos yo mismo?» | Podemos incluir edición de contenido. Primero definamos qué secciones cambiarán y quién podrá publicarlas. |
| «¿Necesito una tienda para mostrar mis servicios?» | Para una lista de servicios con consultas suele bastar SiteFlow. Si vas a gestionar productos, precios y existencias, conviene evaluar CommerceFlow. |
| «¿Cuántos clientes me va a traer?» | Podemos medir visitas a los servicios, clics de contacto y consultas recibidas si se acuerda analítica. Las ventas dependen también de la demanda y de la respuesta comercial. |

**Cierre de la conversación** — «Elijamos un servicio y la consulta que quieres recibir. Con eso podemos ordenar la portada, definir qué contenidos faltan y preparar una estimación en UF».

## 7. Entrega de fase 1

La [presentación comercial de SiteFlow](https://chatgpt.com/space/page_b69a55c45d6081918c3de254eb13305a) utiliza seis referencias visuales. La [colección de diagnósticos y presentaciones](CATALOGO_MAESTRO_ISM_FASE_01.md#7-cierre-de-la-fase-1) conserva diez ofertas y deja OpsFlow como estudio interno. El paso siguiente de la [hoja de ruta](ROADMAP_EVOLUCION_COMERCIAL_ISM.md) es diseñar las vistas de inicio, catálogo y detalle con estos límites de alcance.
