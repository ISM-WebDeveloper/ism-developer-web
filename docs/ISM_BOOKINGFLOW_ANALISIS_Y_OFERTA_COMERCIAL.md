# ISM BookingFlow — Agenda y reserva de horas online

ISM Developer Studio SpA · Revisión del 18 de diciembre de 2026

## 1. Decisión de producto

**ISM BookingFlow** es el nombre comercial propuesto para ISM Reservas. Su categoría funcional es **gestión de citas y disponibilidad** (*Appointment Scheduling and Booking*). Un profesional publica los horarios en que atiende y el cliente elige un servicio y solicita una hora. El profesional revisa la solicitud, confirma la atención y mantiene el calendario al día.

La categoría se entiende mejor en español en la portada y en la ficha. Usar «Agenda y reserva de horas online» como subtítulo. En el catálogo ISM, PMS identifica la gestión de proyectos y PM corresponde a la práctica profesional de salud. Para BookingFlow conviene usar el nombre funcional completo. Una referencia de mercado para la programación de citas, disponibilidad y páginas de reserva es [Microsoft Bookings](https://learn.microsoft.com/es-es/microsoft-365/bookings/bookings-overview).

**Estado comercial recomendado** — Implementación por proyecto a partir de una base de agenda existente. La web publica la oferta ISM Reservas y el caso BadiaSalud permite probar el recorrido público. La versión autónoma reutilizable en varios rubros sigue pendiente de validación en una segunda instalación. El alcance inicial de **una agenda y hasta diez servicios configurados** corresponde a la oferta del portafolio. Es una condición comercial de puesta en marcha.

## 2. Qué existe y dónde

| Evidencia | Capacidad observada | Límite para la oferta |
|---|---|---|
| [Portafolio de ISM](../assets/js/portafolio-foto-lecasse-v8.js) | Ficha `ism-reservas`, alias `tool-availability-agenda`, disponibilidad, bloqueos, gestión de estados y una agenda principal. | La URL propia de demostración figura vacía. El material corresponde a BadiaSalud. |
| [Base de agenda domiciliaria](https://github.com/ISM-WebDeveloper/agenda-salud-domiciliaria-base-v1.1-corregido/tree/5a90c432f16cd2ac69b15a61f87e4e6adfafdf27) | El antecedente local incluye personalización de marca, cobertura y servicios, reservas, espera, panel privado y datos de demostración en el navegador. | Mantiene campos de atención domiciliaria. El modo local y el panel conectado a Supabase tienen alcances distintos. |
| [BadiaSalud](https://www.badiasalud.cl/reservar) | Asistente por servicio, comuna, horario, contacto y revisión. El profesional confirma. El usuario puede pedir lista de espera. | Caso sectorial de CareOps, con su propio frontend. Se consultaron cupos públicos. Las altas se ensayaron en local. |
| [Maciel Gumera](https://macielgumera.com/es) | El código administra citas de 30 minutos en hora de Québec, evita tomar un intervalo ocupado y devuelve confirmación directa. Admite francés, inglés y español. | El 18/12 la portada consultada respondió 200 y no mostró la sección de agenda. La visibilidad depende de la configuración y de los cupos libres. La reserva directa queda como referencia de diseño. |
| [ISM-PROJECT](ISM_PROJECT_ANALISIS_Y_OFERTA_COMERCIAL.md) | Meeting vincula disponibilidad, solicitudes y reprogramación con reuniones comerciales y proyectos. | MeetFlow se ocupa de participantes, acuerdos y actas. Una agenda común exige definir la fuente de disponibilidad. |

La revisión de Vercel vinculó BadiaSalud con el [commit 1032276](https://github.com/ISM-WebDeveloper/enfermero-freelance-agenda/tree/10322760ecd0785f2cd3f447d249da0daf721ff9) y Maciel con el [commit 0860307](https://github.com/ISM-WebDeveloper/Maciel-Gumera-AssureSeller/tree/0860307ee7d2274eb1d133e027d402d8d54d9f38). En Maciel se revisaron `src/server/operations.ts`, `src/components/appointment.tsx`, la portada por idioma y `src/app/api/operations/route.ts`. El servidor comprueba que el cupo siga libre y futuro, asocia el identificador de la solicitud y controla reintentos. Las dos implementaciones usan modelos de datos distintos.

## 3. Experiencia del cliente y del profesional

| Momento | Flujo de referencia | Regla propuesta para BookingFlow |
|---|---|---|
| Selección | Catálogo con nombre, duración y valor de referencia. | Configurar servicios, duración visible, canal de atención y precio opcional. |
| Lugar | BadiaSalud pregunta por comuna antes de consultar horas. | Pedir cobertura y dirección solo si el servicio las requiere. Para una asesoría remota basta el canal y la zona horaria. |
| Horario | Consulta de días disponibles y horas libres. Se omiten bloques cerrados, ocupados y pasados. | Aplicar calendario del profesional, bloque de agenda y excepciones. Volver a validar el cupo al guardar. |
| Revisión | El resumen permite editar elecciones. Cambiar el servicio o la comuna invalida la hora anterior. | Mostrar la política de confirmación, los datos necesarios y el consentimiento antes del envío. |
| Recepción | El comprobante registra una referencia y el estado pendiente. | Mantener el cupo ocupado mientras el profesional revisa. Acordar cuándo vence una solicitud pendiente y quién la libera. |
| Operación | Panel de solicitudes con estados pendiente, confirmada, cancelada y realizada. Calendario mensual con ocupación, bloqueos y cierres. | Comprobar permisos y verificar que cancelar libere el cupo cuando la jornada siga abierta. |
| Espera | La persona deja su interés si falta cobertura o disponibilidad. | Mantener la espera fuera de las reservas confirmadas. Acordar responsable, orden de contacto y vigencia. |

### Dos políticas de confirmación

- **Solicitud con revisión** para atención en terreno, asesorías sujetas a evaluación y servicios que requieren coordinación. Es el flujo recomendado para el primer piloto y el que se probó con datos ficticios.
- **Confirmación directa** para atenciones estandarizadas. El antecedente de Maciel ofrece control de cupo y confirmación en pantalla. Para incluirlo en BookingFlow hay que validar sus estados, permisos, avisos y cancelaciones en el motor elegido.

### Duración publicada y tiempo reservado

El catálogo público mostró servicios de 30, 45 y 60 minutos. El asistente de referencia utiliza el tamaño de bloque de la agenda del profesional para calcular las horas y la función SQL usa ese mismo parámetro para determinar el término. Si falta la configuración se toma un bloque de 60 minutos. Un servicio de 45 minutos en un bloque de 60 ocupa la hora completa. Por ejemplo, una atención a las 10:00 deja el siguiente inicio a las 11:00. Los 15 minutos de diferencia pueden servir para preparación.

Para el piloto hay que acordar un bloque suficiente para todos los servicios y evitar ofrecer atenciones más largas que el tiempo reservado. Para la versión de duración variable hay que validar el intervalo completo de cada servicio, incluidos preparación y traslado, tanto al consultar como al guardar. [Cálculo de cupos](https://github.com/ISM-WebDeveloper/enfermero-freelance-agenda/blob/10322760ecd0785f2cd3f447d249da0daf721ff9/src/services/bookingAssistantService.js) y [función de registro](https://github.com/ISM-WebDeveloper/enfermero-freelance-agenda/blob/10322760ecd0785f2cd3f447d249da0daf721ff9/supabase/migrations/20260811012925_platform_manage_availability.sql).

## 4. Verificación realizada

**Consulta pública.** Se abrió [Reservar](https://www.badiasalud.cl/reservar) con Chromium. Se cargaron tres prestaciones, se eligió la primera y la comuna La Reina. En ese momento aparecieron 36 días con cupos y se abrieron las horas del primer día. La cifra cambia con el calendario. También respondió la página de [lista de espera](https://www.badiasalud.cl/lista-espera). La revisión pública se detuvo antes de introducir datos de contacto o crear una solicitud.

**Pruebas automáticas.** En una copia aislada del código de BadiaSalud correspondiente al despliegue, `npm test` completó **31 pruebas con 31 aprobadas**. Cubren calendario, selección, horas pasadas, bloqueos, cambios de servicio, consentimiento, persistencia, aislamiento, reintentos y sesión. Las pruebas de persistencia utilizan un esquema local mínimo con PGlite y las funciones SQL del repositorio. El calendario administrativo se visualizó mediante `preview-agenda.mjs` con datos sintéticos. [Pruebas de referencia](https://github.com/ISM-WebDeveloper/enfermero-freelance-agenda/tree/10322760ecd0785f2cd3f447d249da0daf721ff9/tests).

**Pruebas del asistente en navegador.** Se ejecutaron cinco recorridos con `preview-booking.mjs`, un servidor local que simula la agenda, el registro y las notificaciones. Se revisó el resultado visible y el número de registros de cada escenario.

| Escenario | Resultado observado |
|---|---|
| Cupo disponible | Una solicitud guardada, comprobante y estado pendiente de confirmación. |
| Agenda vacía, móvil de 390 px | Una inscripción en lista de espera y comprobante, sin desbordamiento horizontal. |
| Cupo ocupado al enviar | Cero registros nuevos. El asistente pidió elegir otra hora y comunicó que conservaba los datos. |
| Falla de notificación | Una solicitud guardada y aviso para contactar al profesional sin repetir la solicitud. |
| Respuesta perdida | Al reintentar se recuperó el recibo anterior. Se mantuvo un único registro. |

La prueba de conflicto simulado cubre la reacción de la interfaz. Queda pendiente el ensayo específico con dos conexiones simultáneas a PostgreSQL porque Docker estaba inactivo. También quedan por verificar la sesión administrativa autenticada, la entrega real de avisos y el ciclo de confirmación, cancelación y reapertura de hora en un entorno de ensayo conectado.

## 5. Posicionamiento en la familia ISM

| Necesidad | Recomendación comercial |
|---|---|
| Publicar horas para una barbería, consultoría, taller o atención individual | BookingFlow como solución de agenda. |
| Administrar profesionales de salud, prestaciones y cobertura por comuna | CareOps como sistema sectorial. BadiaSalud aporta el caso de referencia. |
| Coordinar participantes, actas y acuerdos de una oportunidad o proyecto | MeetFlow en el contexto de ISM-PROJECT. |
| Ofrecer reservas dentro de un sitio | SiteFlow como canal y BookingFlow como agenda. |
| Diagnosticar la necesidad y cotizar la implementación | GuideFlow recoge la necesidad de reservar y QuoteFlow permite configurar el alcance. El traspaso automático y la creación de una oportunidad requieren integración. |

**Decisión técnica propuesta.** Extraer de la experiencia BadiaSalud el catálogo, la disponibilidad, la solicitud y la espera como funciones reutilizables. Mantener en el perfil sectorial los campos específicos de salud, cobertura y atención. La agenda de Maciel sirve para evaluar el modo directo. Antes de compartir infraestructura, alinear las versiones SQL de CareOps y BadiaSalud y probar que cada organización acceda únicamente a sus horarios, reservas y contactos. [Revisión de CareOps](ISM_CAREOPS_ANALISIS_Y_OFERTA_COMERCIAL.md).

## 6. Oferta y cotización

| Modalidad propuesta | Alcance y condición |
|---|---|
| Agenda individual | Una agenda principal, hasta diez servicios configurados, disponibilidad, bloqueos, solicitud online y estados básicos. Incluir la espera si el negocio asigna a alguien para gestionarla. |
| Equipo | Ampliación por profesional, sucursal, recurso y permisos. Requiere ensayar agendas simultáneas, cobertura y reglas de asignación. |
| Integraciones | Recordatorios, calendario externo, abonos, reprogramación por el cliente y CRM según alcance. Cada integración exige pruebas de sincronización, fallos y reversión antes de ofrecerla. |

**Diferencia de precios que debe resolverse antes de publicar.** El portafolio contiene $349.000 de implementación, $34.990 mensuales y 15 a 25 días hábiles. El [cotizador público de ISM Reservas](https://ismdeveloper.cl/configurador/?producto=ism-reservas) mostró **8,87 UF** para un servicio y 15 actividades, todas marcadas para revisión. El [preset](../apps/configurador-servicios/src/platforms/ism/ismSolutionPresets.ts) aplica un factor de 0,23, incorpora roles, notificaciones y otras actividades. El precio mensual y los servicios de terceros requieren desglose propio.

La referencia en UF corresponde a la configuración observada. Falta conciliar tareas y cantidades con la ficha en pesos antes de aprobar un precio de implementación y otro de continuidad en UF. El valor de la prestación que el negocio muestra al reservar pertenece a su propio catálogo. [Análisis de QuoteFlow](ISM_QUOTEFLOW_ANALISIS_Y_OFERTA_COMERCIAL.md).

## 7. Roadmap de implementación

| Orden | Entrega | Criterio de aceptación |
|---|---|---|
| 1 | Definir la política de agenda y precio | Un negocio piloto confirma quién atiende, bloque, anticipación, zona horaria, cobertura, reglas de cancelación y alcance cotizado. |
| 2 | Preparar un perfil general | Un negocio fuera de salud publica servicios y horarios con su marca. El formulario pide únicamente datos pertinentes al servicio y conserva los enlaces históricos del catálogo. |
| 3 | Certificar reserva y administración | Dos sesiones disputan la misma hora y solo una la obtiene. Un reintento recupera el recibo. El administrador confirma y cancela. Se comprueban reapertura, permisos, espera y entrega del aviso en pruebas. |
| 4 | Pilotar y medir | Comparar solicitudes, horas confirmadas, cancelaciones, tiempo hasta confirmación y cupos recuperados desde la espera con una semana de referencia. |
| 5 | Ampliar por necesidad | Validar duraciones variables, traslados, confirmación directa, equipos, sincronización y pagos con casos por negocio. |

## 8. Guía para la venta

Abrir con una semana habitual de trabajo. Preguntar quién atiende, qué servicios requieren bloques distintos, qué sucede con cambios de última hora y cuánto tiempo se dedica a coordinar por mensajes. Aclarar si el cliente debe recibir confirmación inmediata o esperar la respuesta del profesional. Identificar las herramientas que ya ocupan horarios y si existen abonos o políticas de cancelación.

Demostrar el catálogo, una selección de hora y el resumen editable. Usar un entorno ficticio para registrar la solicitud y mostrar el comprobante. Enseñar qué ocurre con un cupo ocupado y con una agenda vacía. Cerrar con los servicios de la primera agenda, el responsable de confirmar y el costo en UF una vez validado.

**Texto propuesto para la ficha web**

> Tus clientes eligen un servicio y solicitan una hora desde tu sitio. Tú publicas los horarios disponibles, bloqueas los días en que no atiendes y confirmas cada solicitud desde tu agenda.
