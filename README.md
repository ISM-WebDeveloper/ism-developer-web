# ISM Developer Web · v2.0.0

Sitio oficial, portafolio interactivo y configurador de servicios de ISM Developer.

## Publicación

La aplicación principal es un sitio estático multipágina y el configurador compilado se publica desde `configurador/`.

```text
index.html                 Portada principal
catalogo/                  Familias y fichas de soluciones
casos/                     Proyectos de clientes y filtros
empresa.html               Sobre ISM, tecnologías y preguntas frecuentes
portal.html                Accesos a propuestas y proyectos
cotizar.html               Opciones de cotización en UF
orientacion.html           Orientación por necesidad
mapa.html                  Mapa del sitio
portafolio.html            Portafolio detallado
privacidad.html            Política de privacidad
servicios.html             Redirección compatible a #servicios
configurador/              Build público del configurador
assets/                    CSS, JavaScript, imágenes e iconos públicos
manifest.webmanifest       Manifest del sitio
robots.txt                 Directivas para buscadores
sitemap.xml                Sitemap público
vercel.json                Cabeceras, CSP y caché de producción
.vercelignore              Excluye fuentes y documentación del despliegue
```

El código fuente del configurador permanece en `apps/configurador-servicios/` para desarrollo y reconstrucción, pero `.vercelignore` evita publicarlo como recurso estático.

La portada y las fichas se generan con `npm run build:assets`. La plantilla pública está en `src/index.home.html`. Los datos, vistas, estilos y controles compartidos con el visor están en `src/fase-2/`. El formulario y la integración pública usan `publico.js` y `publico.css`. El visor `src/fase-2/revision.html` permanece local.

Al publicar por Git, incluye las fuentes y los resultados generados, incluidos los archivos nuevos de `assets/`, `catalogo/`, `casos/` y la raíz. La comprobación `npm run validate` verifica que coincidan. Si cambia el contenido de los datos estructurados, el generador indica el hash SHA-256 que debe sustituirse en la política de `vercel.json`.

## Desarrollo local

```powershell
npm run dev
```

Servidor local: `http://127.0.0.1:4173`.

## Auditoría

En un checkout nuevo, instala primero la cadena bloqueada del configurador; también se utiliza para regenerar los assets compactados de la portada:

```powershell
npm run configurator:install
```

```powershell
npm run validate
```

Ejecuta validación de sintaxis y referencias, consistencia de assets generados, exportaciones, presupuesto de rendimiento, seguridad/privacidad, accesibilidad y compatibilidad moderna. Si cambian los CSS, JavaScript o HTML fuente de la portada, ejecuta antes `npm run build:assets`.
