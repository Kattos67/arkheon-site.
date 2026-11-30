# ARKHEON

Sitio estático bilingüe de ARKHEON. El código se guarda en GitHub. Cloudflare Pages lo publicará automáticamente en `thearkheon.com` después de conectar el repositorio y configurar el despliegue.

## Contenido

- Página principal bilingüe ES/EN con navegación móvil
- Preferencia de idioma guardada en el navegador
- Manifest y service worker para carga y acceso sin conexión
- Favicon e imagen Open Graph SVG
- Robots, sitemap y página 404
- Políticas de privacidad y términos
- Encabezados para Cloudflare Pages mediante `_headers`
- Despliegue automático al conectar el repositorio de GitHub con Cloudflare Pages

## Probar localmente

Abre `index.html` o sirve esta carpeta con Live Server o cualquier servidor HTTP estático.

## Publicar desde GitHub con Cloudflare Pages

1. Crea un repositorio en GitHub y sube el contenido de esta carpeta a la rama `main`.
2. En Cloudflare, abre **Workers & Pages → Create application → Pages → Connect to Git** y autoriza el acceso al repositorio.
3. Selecciona el repositorio y configura:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: déjalo vacío
   - Build output directory: `.`
4. Guarda la configuración y espera a que termine el primer despliegue. Los siguientes cambios en `main` se publicarán automáticamente.
5. En el proyecto Pages, abre **Custom domains** y añade tu dominio. Si el dominio ya está en esta cuenta de Cloudflare, sigue la verificación guiada para conectarlo.
6. Comprueba que el sitio abre con HTTPS y que funcionan las rutas `/`, `/privacy.html` y `/terms.html`.

No configures GitHub Pages para este repositorio: el alojamiento y el dominio los gestiona Cloudflare Pages. No hace falta un archivo `CNAME` en el repositorio; añade el dominio desde **Custom domains** en Cloudflare.

El proyecto no requiere compilación ni dependencias de Node.js. El sitio carga Tailwind CSS y Google Fonts desde sus CDN, por lo que esas funciones requieren conexión a Internet.

## Estado público

- DuleDat: todavía no está publicado; no hay fecha ni enlace público.
- Ukke: en desarrollo; no hay fecha de lanzamiento anunciada.
- El sitio web no muestra anuncios ni usa herramientas de analítica.
- Las aplicaciones PWA pueden incluir anuncios internos para apoyar su mantenimiento y desarrollo.
- La política de privacidad cubre el sitio web, no las futuras aplicaciones.
- Antes de anunciar una aplicación, añade sus enlaces confirmados y actualiza sus avisos de privacidad y términos si corresponde.
