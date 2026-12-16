# ISM Meeting M4.2

## Vista previa

En ISMWebDeveloper, ejecuta `npm run dev:meeting` y abre [la demo local](http://127.0.0.1:4182/reuniones/). También se puede entrar desde el botón **Agendar reunión** en Contacto. Los horarios, el aviso, la verificación y los recibos de la demo son sintéticos. El comprobante queda en la memoria del proceso de prueba. Usa solo datos ficticios.

El servidor de desarrollo exige `ISM_MEETING_PREVIEW=1`, `HOST=127.0.0.1` y un entorno distinto de producción. La configuración de la vista se entrega por `/reuniones/config.json` cuando el servidor cumple esas condiciones. La vista y los dobles de prueba están excluidos de Vercel. Si falta el archivo de configuración o el servicio está cerrado, la interfaz muestra la agenda como no disponible.

## Conexión con M4.1

Para probar el cliente con un backend autorizado de loopback, iniciar `npm run dev` con `ISM_MEETING_PREVIEW=1`, `HOST=127.0.0.1`, un puerto local y `ISM_MEETING_PREVIEW_CONFIG` apuntando a un JSON fuera del repositorio. El JSON lleva estos campos.

| Campo | Uso local |
| --- | --- |
| `endpoint` | URL de loopback con puerto y ruta `/functions/v1/ism-meeting-public`. |
| `horizonDays` | Horizonte explícito del stack temporal, entre 1 y 90 días civiles. |
| `siteKey` | Clave pública del widget. Para una prueba con Cloudflare debe corresponder a un widget autorizado para el entorno. |
| `privacy.version`, `privacy.text` | Versión configurada en el stack y texto de prueba que se muestra antes de aceptar. |
| `demo` | `true` solo con el servidor de pruebas, que sirve el doble de Turnstile en loopback. |

Configurar en el servidor M4.1 el origen exacto de la vista local. El cliente llama al GET y al POST anónimos con `credentials: omit`. La lista entrega fechas civiles y horas UTC. La interfaz formatea en `America/Santiago`, distingue horas repetidas con su desfase y conserva exactamente `slot_start` y `slot_ref`. El formulario mantiene los datos en memoria. Para una respuesta incierta, conserva la clave UUID v4 del envío original. Si cambia la intención, crea una nueva. El cliente limpia el formulario al recibir el comprobante.

El widget externo usa la acción `ism_meeting_request` y el backend conserva la validación Siteverify. La acción, el hostname, el secreto y las decisiones de aceptación se comprueban en servidor. [Integración del widget](https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/)

El GET de M4.1 entrega únicamente horarios. En la vista local, un conflicto de versión vuelve a cargar `config.json` y exige aceptar el nuevo aviso. Si la fuente de configuración aún tiene la versión anterior, el envío sigue bloqueado. En M4.3, el controlador expone `Retry-After` a orígenes autorizados en las respuestas `429`. La interfaz usa el encabezado cuando está disponible y, en su ausencia, espera hasta 60 s para lecturas o 60 min para envíos.

## Pruebas

- `npm run validate` verifica el sitio actual, las APIs comerciales de prueba y la generación de assets.
- `npm run test:meeting` requiere `ISM_MEETING_PLAYWRIGHT` con la ruta al módulo Playwright y Chromium instalado. La suite usa un servidor HTTP sintético y puede guardar capturas en `ISM_MEETING_CAPTURE_DIR`.
- `npm run test:meeting:e2e` requiere además `ISM_MEETING_M41_ROOT`, `ISM_MEETING_M41_STACK`, `ISM_MEETING_M41_API_URL` y `ISM_MEETING_M41_WORKER_KEY`. Verifica el stack desechable por carpeta, etiqueta Docker y puerto local. Ejecuta el controlador real M4.1 contra PostgreSQL y PostgREST locales, con widget y Siteverify sintéticos. El test agrega un horario y una solicitud de prueba y vuelve a desactivar la política local. Pasar la llave sintética al proceso de prueba, fuera de HTML y capturas.

## Antes de cualquier publicación

- Revisar visualmente el flujo con ISM y aprobar anfitrión principal, anticipación, duración de la retención, horizonte y aviso versionado.
- Acordar la fuente del aviso y horizonte, CORS o proxy, CSP y cotas de tráfico. Verificar que la experiencia respeta `Retry-After` y las respuestas cuando el servicio se desactiva.
- Validar Turnstile con un widget real y sus hostnames de prueba, aprobar conservación y anonimización de datos personales y programar la conciliación de vencimientos.
- Revisar los seis fallos SQL heredados de M4.1 antes de cualquier despliegue. Coordinar pruebas reales controladas con autorización expresa. La vista actual está destinada al desarrollo local.
