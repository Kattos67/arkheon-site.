# ARKHEON

DuleDat está disponible como PWA; Ukke y Namaked siguen en desarrollo.

Sitio estático preparado para Cloudflare Pages y el dominio `thearkheon.com`.

## Incluido

- Página principal bilingüe ES/EN
- Navegación móvil accesible
- Selector de idioma ES/EN durante la visita
- Formulario de contacto con Web3Forms (Access Key público en `index.html`)
- Manifest y service worker
- Favicon y metadatos Open Graph/Twitter con imagen PNG y SVG de respaldo
- Tailwind CSS compilado localmente para producción
- Robots, sitemap y página 404
- Políticas de privacidad y términos
- Configuración de encabezados para Cloudflare Pages

## Ejecutar localmente

Instala Node.js, ejecuta `npm install` y `npm run build:css`, y luego abre la carpeta con Live Server de VS Code o cualquier servidor HTTP estático.

## Publicar en Cloudflare Pages

1. Entra en Cloudflare con la cuenta que administra `thearkheon.com`.
2. Abre **Workers & Pages** y crea una aplicación **Pages**.
3. Antes de publicar, ejecuta `npm install` y `npm run build:css`.
4. Usa **Direct Upload** para subir esta carpeta.
5. Como alternativa, conecta un repositorio.
   - Framework: ninguno
   - Build command: `npm ci && npm run build:css`
   - Build output directory: `.`
6. En **Custom domains**, añade `thearkheon.com` y `www.thearkheon.com`.
7. Cloudflare emitirá y renovará HTTPS automáticamente.

AdSense está pausado en la página principal hasta configurar y verificar un CMP adecuado desde la cuenta de AdSense. Los anuncios en aplicaciones independientes requieren sus propias políticas y configuración de consentimiento.

## Debes confirmar

- [x] Añadir el enlace oficial de acceso a DuleDat: `https://duledat.thearkheon.com/`
- [ ] URL pública de Google Play para DuleDat.
- [ ] URL pública real de Ukke cuando se lance.
- [ ] PNG PWA de 192×192 y 512×512.
- [ ] Configurar el CMP en AdSense antes de volver a activar el script publicitario.
- [ ] Capturas y política propia de DuleDat.
- [ ] Nombre legal o responsable que deba aparecer en las políticas.
- [ ] Revisar textos legales si comienzas a recoger pagos o datos personales.
- [ ] Subir el sitio y verificar dominio, HTTPS, sitemap y robots.
- [ ] Ejecutar Lighthouse en móvil y escritorio.
