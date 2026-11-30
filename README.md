# ARKHEON

Sitio estático bilingüe de ARKHEON. El código se guarda en GitHub y Cloudflare Pages lo publica automáticamente en `thearkheon.com`.

## Contenido

- Página principal bilingüe ES/EN
- Manifest y service worker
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

## Antes y después de publicar

- [ ] URL pública real de DuleDat.
- [ ] URL pública de Google Play para DuleDat.
- [ ] URL pública real de Ukke cuando se lance.
- [ ] Verificar los enlaces, el contenido y las políticas antes de hacer público el repositorio.
- [ ] Confirmar en Cloudflare Pages que el dominio personalizado y HTTPS funcionan.
- [ ] Probar la página de inicio, los enlaces legales, `robots.txt` y el sitemap en el dominio publicado.
- [ ] Ejecutar Lighthouse en móvil y escritorio.
