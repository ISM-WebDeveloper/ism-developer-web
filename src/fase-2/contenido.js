// Contenido comercial compartido por el visor y las páginas públicas.
const recurso = path => globalThis.archivosISM?.[path] ?? path;
const familias = [
  ['gestion','Gestión y proyectos','layers'],
  ['stock','Inventarios','boxes'],
  ['salud','Salud y reservas','calendar-days'],
  ['ventas','Ventas y cotización','calculator'],
  ['web','Web y comercio','globe']
];

const soluciones = {
  project: {
    nombre:'ISM-PROJECT', familia:'gestion', icono:'panels-top-left', tipo:'Plataforma empresarial',
    titulo:'Gestión empresarial para servicios y proyectos',
    resumen:'Conecta clientes, propuestas, proyectos y cobros en un mismo espacio de trabajo.',
    para:'Para equipos que necesitan seguir un servicio desde la primera conversación hasta la entrega y el cobro.',
    clase:'CRM · Gestión de clientes y oportunidades / PMS · Gestión de proyectos',
    base:['Clientes, contactos, oportunidades y propuestas comerciales.','Etapas, responsables, avances y acciones pendientes.','Portales de propuestas y proyectos, documentos y cobros.'],
    limite:'Definimos qué procesos activar y qué datos migrar. La gestión de horas y las integraciones financieras requieren revisión por empresa.',
    imagen:'ism-project-dashboard-notebook-demo', estado:'Implementación a medida',
    relacionados:['quote','meet','doc'], herramienta:['Ver accesos al portal','#portal']
  },
  care: {
    nombre:'ISM CareOps', familia:'salud', icono:'heart-pulse', tipo:'Sistema especializado',
    titulo:'Gestión de servicios de salud',
    resumen:'Organiza prestaciones, cobertura y solicitudes de atención para profesionales de salud.',
    para:'Para profesionales que atienden a domicilio y necesitan saber qué servicio se solicita, dónde y en qué horario.',
    clase:'PM · Gestión de la práctica profesional de salud',
    base:['Prestaciones con duración y precio.','Cobertura por comuna y horarios por profesional.','Revisión de reservas y lista de espera.'],
    limite:'BadiaSalud es el primer caso. La operación de centros con varios profesionales y la ampliación de cuentas requieren validación.',
    imagen:'badia-nurse-shield-procedimientos-javier',estado:'Caso en funcionamiento',
    relacionados:['booking','site']
  },
  stock: {
    nombre:'ISM Stock', familia:'stock', icono:'boxes', tipo:'Sistema especializado',
    titulo:'Inventarios y bodegas periféricas',
    resumen:'Controla entradas, salidas y existencias por bodega, con un responsable por movimiento.',
    para:'Para empresas con insumos o herramientas distribuidos entre bodegas, sedes y obras.',
    clase:'IMS · Gestión de inventarios / WMS · Funciones iniciales de almacén',
    base:['Usuarios y permisos de operación y supervisión.','Recepciones sujetas a revisión y entregas de bodega.','Consulta de saldos, alertas e historial de movimientos.'],
    limite:'El piloto CIP es la referencia técnica. Antes de implantar, validamos los saldos, los permisos y las necesidades de exportación. Los informes Excel y PDF siguen pendientes.',
    imagen:'ism-stock-operacion-demo',estado:'Piloto',relacionados:['project','doc']
  },
  quote: {
    nombre:'ISM QuoteFlow',familia:'ventas',icono:'calculator',titulo:'Configuración de precios y cotizaciones',
    resumen:'Convierte servicios, cantidades y opciones en una estimación que tu equipo puede revisar.',
    para:'Para empresas que cotizan servicios configurables y necesitan aplicar criterios de precio consistentes.',
    clase:'CPQ · Configuración, precios y cotización',
    base:['Catálogo de servicios y actividades.','Alcance editable, reglas y cantidades.','Estimaciones en UF y exportación a PDF o Excel.'],
    limite:'Puedes probar el cotizador de ISM. Implementarlo con tu propio catálogo requiere definir servicios, reglas y precios.',
    imagen:'ism-configurador-ejecutivo-monitor-demo',estado:'Demostración disponible',relacionados:['guide','project'],
    herramienta:['Probar el cotizador','https://ismdeveloper.cl/configurador/']
  },
  guide: {
    nombre:'ISM GuideFlow',familia:'ventas',icono:'compass',titulo:'Diagnóstico y orientación comercial',
    resumen:'Ayuda a cada visitante a identificar su necesidad y preparar una consulta para ventas.',
    para:'Para equipos que necesitan ordenar los primeros contactos y recomendar soluciones según las respuestas.',
    clase:'Venta guiada y calificación inicial de oportunidades',
    base:['Preguntas por necesidad y nivel de avance.','Recomendaciones que el visitante puede revisar.','Resumen y preparación de la solicitud comercial.'],
    limite:'La guía pública de ISM es una referencia. Para tu negocio acordamos las preguntas, reglas de recomendación y conexión con tu CRM.',
    imagen:'ism-asistente-inicio-demo',estado:'Demostración disponible',relacionados:['quote','site'],
    herramienta:['Probar la guía','https://ismdeveloper.cl/guia-web/']
  },
  booking: {
    nombre:'ISM BookingFlow',familia:'salud',icono:'calendar-check',titulo:'Agenda y reserva de horas online',
    resumen:'Publica horarios para que tus clientes elijan un servicio y soliciten una hora.',
    para:'Para profesionales y negocios de servicios que coordinan sus citas por mensajes o teléfono.',
    clase:'Gestión de citas y disponibilidad',
    base:['Una agenda con hasta diez servicios configurados.','Horarios disponibles y bloqueos.','Solicitud de hora y revisión por el profesional.'],
    limite:'Revisamos duración, reglas de confirmación y cancelaciones. Equipos, pagos y calendarios externos se dimensionan por separado. BadiaSalud ilustra el recorrido dentro de CareOps.',
    imagen:'agenda-disponibilidad-dia-activo',estado:'Alcance inicial',relacionados:['care','site'],preset:'ism-reservas'
  },
  commerce: {
    nombre:'ISM CommerceFlow',familia:'web',icono:'shopping-bag',titulo:'Catálogo online y comercio electrónico',
    resumen:'Presenta productos, precios y variantes para que el cliente consulte su selección por WhatsApp.',
    para:'Para tiendas que necesitan mantener su colección al día y cerrar la venta con atención directa.',
    clase:'Comercio conversacional / IMS · Inventario básico',
    base:['Catálogo con categorías, imágenes y precios.','Panel de productos y disponibilidad básica.','Carga inicial de hasta 30 productos y consultas por WhatsApp.'],
    limite:'La tienda confirma disponibilidad, pago y entrega. El carrito, el pago integrado y el despacho requieren una ampliación.',
    imagen:'maige-palace-categorias-escena',estado:'Alcance inicial',relacionados:['site','stock'],preset:'ism-boutique'
  },
  meet: {
    nombre:'ISM MeetFlow',familia:'gestion',icono:'users-round',titulo:'Reuniones, actas y acuerdos',
    resumen:'Convierte las decisiones de una reunión en tareas con responsable y plazo.',
    para:'Para equipos que necesitan saber qué se acordó con un cliente y quién debe dar el siguiente paso.',
    clase:'Gestión de reuniones vinculada a proyectos',
    base:['Agenda, invitados, confirmaciones y cambios de horario.','Prueba de actas con revisión y aprobación interna.','Selección de compromisos para registrar como acciones.'],
    limite:'Las pruebas de actas usaron datos ficticios. El piloto debe validar una reunión real, su PDF privado y el cierre de una tarea. La transcripción automática y el envío al cliente quedan fuera del alcance inicial.',
    vista:'reunion.webp',descripcion:'Ilustración de una reunión de proyecto en ISM',estado:'Piloto',relacionados:['project','doc']
  },
  doc: {
    nombre:'ISM DocFlow',familia:'gestion',icono:'files',titulo:'Gestión documental electrónica',
    resumen:'Identifica el documento pendiente, la versión que se revisó y quién la aprobó.',
    para:'Para empresas que intercambian entregables y necesitan conservar el historial de cambios de cada cliente.',
    clase:'DMS · Sistema de gestión documental electrónica',
    base:['Solicitudes de antecedentes y archivos por etapa.','Versiones, observaciones y revisión del cliente.','Conformidad del informe de entrega.'],
    limite:'El piloto se basa en el portal de ISM-PROJECT. La ficha documental unificada, las búsquedas entre proyectos y la firma certificada requieren desarrollo y validación.',
    vista:'expediente.png',descripcion:'Solicitud de documentos en el portal de ISM-PROJECT con datos ficticios',estado:'Piloto',relacionados:['project','meet']
  },
  site: {
    nombre:'ISM SiteFlow',familia:'web',icono:'panels-top-left',titulo:'Presencia digital y desarrollo de páginas web',
    resumen:'Muestra tus servicios y facilita que tus clientes te contacten desde el celular o computador.',
    para:'Para profesionales y empresas que quieren explicar su oferta, mostrar proyectos y recibir consultas en un canal propio.',
    clase:'Desarrollo web y SEO inicial · Optimización para buscadores',
    base:['Portada, navegación y tres secciones de contenido en la configuración inicial.','Servicios, formulario de contacto, WhatsApp, redes y ubicación.','Diseño adaptable, optimización inicial para buscadores y publicación.'],
    limite:'El plazo de referencia es de 10 a 15 días hábiles. Idiomas, edición mediante un gestor de contenidos (CMS), reservas o venta online se evalúan según el proyecto.',
    imagen:'proestakis-web-principal',estado:'Disponible',relacionados:['commerce','booking','guide'],preset:'ism-presencia-digital'
  }
};

// La primera relación determina la acción principal de cada caso.
const casos = {
  proestakis:{proyecto:'constructora-proestakis',nombre:'Constructora Proestakis',marca:'grupo-proestakis',rubro:'Construcción',sol:['site'],foto:'proestakis-web-principal',otra:'proestakis-web-renovacion',
    titulo:'De la idea de una ampliación a la solicitud de obra',
    texto:'Una familia en Antofagasta puede explorar servicios, revisar la cobertura y describir la obra que quiere realizar.',
    resultado:'El formulario organiza el servicio, la comuna y los antecedentes antes de abrir WhatsApp. La constructora prepara el presupuesto después de revisar la consulta.',
    url:'https://constructora-proestakis.vercel.app/'},
  badiasalud:{proyecto:'badiasalud',nombre:'BadiaSalud',marca:'badia-salud',rubro:'Salud a domicilio',sol:['care','site','booking'],foto:'badia-nurse-shield-sitio',otra:'badia-nurse-shield-procedimientos-javier',
    titulo:'De la consulta a la reserva de atención a domicilio',
    texto:'El paciente puede revisar los procedimientos y la cobertura antes de solicitar una atención de enfermería.',
    resultado:'La web explica el servicio. CareOps organiza prestaciones, comunas y agenda. BookingFlow es la alternativa para reservas generales fuera de salud. La agenda se considera una sola vez.',
    url:'https://www.badiasalud.cl/'},
  maige:{proyecto:'maige-palace',miniatura:'maige-palace-categorias-escena',nombre:'Maige Palace',marca:'maig-palace',rubro:'Joyería',sol:['commerce','site'],foto:'maige-palace-inicio-escena',otra:'maige-palace-categorias-escena',
    titulo:'Una vitrina de joyería con atención por WhatsApp',
    texto:'La marca presenta sus colecciones de aros y anillos y explica cómo consultar por una pieza.',
    resultado:'CommerceFlow gestiona la colección. La presentación de marca comparte la misma portada. La tienda confirma el pago y la entrega. Las imágenes corresponden al proyecto. La colección en vivo está pendiente de revalidación.'},
  lecasse:{proyecto:'lecasse-it-services',nombre:'Lecasse IT Services',marca:'lecasse',rubro:'Tecnología',sol:['site'],foto:'lecasse-oficina-infraestructura',otra:'lecasse-servidores-software',
    titulo:'Servicios técnicos organizados por necesidad',
    texto:'Una empresa puede consultar soluciones de infraestructura, respaldo, nube y seguridad en un mismo sitio.',
    resultado:'Los accesos por especialidad conducen a información técnica y a un formulario para solicitar asesoría.',
    url:'https://www.lecasse.cl/'},
  maciel:{proyecto:'maciel-gumera',nombre:'Maciel Gumera',marca:'maciel-gumera',rubro:'Seguros y asesoría',sol:['site'],foto:'maciel-gumera-inicio-escena',otra:'maciel-gumera-servicios-escena',
    titulo:'Asesoría en seguros para tres públicos en Québec',
    texto:'El sitio presenta seguros de vida, seguros de viaje y ahorro en francés, inglés y español.',
    resultado:'El visitante puede elegir idioma, revisar los requisitos de un servicio y contactar a la asesora. La traducción se dimensiona por separado.',
    url:'https://macielgumera.com/es'},
  siempre:{proyecto:'siempre-contigo',nombre:'Siempre Contigo',marca:'siempre-contigo',rubro:'Cuidado y acompañamiento',sol:['site'],foto:'siempre-contigo-inicio-escena',otra:'siempre-contigo-contacto-escena',
    titulo:'Una forma cercana de solicitar acompañamiento',
    texto:'Las familias pueden conocer los servicios y elegir el canal que les resulte más cómodo.',
    resultado:'La web facilita el contacto directo por WhatsApp y permite preparar una consulta por correo. El correo corporativo se configuró como servicio complementario.',
    url:'https://www.siemprecontigo.cl/'}
};

const servicios = [
  ['Desarrollo e implementación','desarrollo-implementacion','code-xml','Desarrollo a medida, integraciones y automatización de procesos.','desarrollo'],
  ['Mantenimiento y evolución','mantenimiento-evolucion','wrench','Correcciones y nuevas funciones para una plataforma existente.','mantenimiento'],
  ['Monitoreo y observabilidad','monitoreo-observabilidad','activity','Indicadores de disponibilidad, alertas y revisión del rendimiento.','monitoreo'],
  ['Respaldo y continuidad','respaldo-continuidad','database-backup','Copias de seguridad y planificación de la recuperación del servicio.','respaldo'],
  ['Ciberseguridad y protección','ciberseguridad-proteccion','shield-check','Revisión de accesos, configuración y medidas de protección.','ciberseguridad'],
  ['Soporte y gestión','soporte-gestion','headphones','Atención de incidencias y acompañamiento al equipo que usa el sistema.','soporte']
];

const pasos = [
  ['Diagnóstico','Revisamos cómo trabaja tu equipo y qué necesita resolver.'],
  ['Arquitectura','Acordamos el alcance, las integraciones y la estimación en UF.'],
  ['Diseño','Probamos las pantallas y el recorrido antes de desarrollar.'],
  ['Desarrollo','Construimos las funciones y revisamos contigo cada avance.'],
  ['Entrega','Validamos los flujos, publicamos y explicamos cómo operar.'],
  ['Continuidad','Acordamos soporte, mantenimiento y próximas mejoras.']
];

const destacados = [
  {
    id:'gestion', foto:'ignaciodesarrollador',
    titulo:'Software de gestión', acento:'para tu empresa.',
    texto:'Centraliza clientes, proyectos y operaciones con software a medida y procesos automatizados.',
    beneficios:[['settings','Soluciones a medida'],['clock-3','Respuesta en 48 hrs hábiles'],['messages-square','Atención cercana']],
    acciones:[['#soluciones','Explorar soluciones'],['#portafolio','Ver proyectos']]
  },
  {
    id:'tiempo', foto:'ISM_Hero02_Fondo_Familia',
    titulo:'Digitaliza tu negocio.', acento:'Recupera tu tiempo.',
    texto:'Automatiza procesos, respuestas y tareas repetitivas para dedicar más tiempo a quienes nos importan.',
    beneficios:[['clock-3','Más tiempo con tu familia'],['sparkles','Menos estrés'],['workflow','Menos tareas manuales']],
    acciones:[['#soluciones','Conoce nuestras soluciones']]
  },
  {
    id:'datos', foto:'hero-gestion-mensual',
    titulo:'Ordena tu gestión.', acento:'Crece con rumbo.',
    texto:'Reúne tus clientes, ventas y procesos en un solo lugar para direccionar la evolución de tu negocio.',
    beneficios:[['database','Datos en un solo lugar'],['calendar-check','Seguimiento mensual']],
    derecha:{
      titulo:'Decide con datos.', acento:'Y obtén resultados.',
      texto:'Compara tus resultados y descubre dónde enfocar tu tiempo para dar el próximo paso.',
      beneficios:[['target','Metas claras'],['trending-up','Decisiones informadas']]
    }
  },
  {
    id:'web', foto:'hero-visibilidad-web',
    titulo:'Convierte búsquedas', acento:'en nuevos clientes.',
    texto:'Diseñamos tu sitio web para que quienes buscan tus servicios en Google puedan ver tu trabajo y pedirte una cotización por WhatsApp.',
    beneficios:[['target','SEO inicial'],['search','Sitio indexable en Google'],['messages-square','Contacto directo']],
    acciones:[['https://ismdeveloper.cl/configurador/?producto='+soluciones.site.preset,'Cotizar mi sitio web en UF']]
  }
];
