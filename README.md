# ARKHEON

DuleDat está disponible como PWA; Ukke y Namaked están en desarrollo.

Sitio estático publicado en Cloudflare Pages bajo `thearkheon.com`.

`index.html` es la fuente de publicación. `Downloads\arkheon-web.html` es una copia de vista previa y no actualiza el sitio en producción.

## Incluido

- Página principal bilingüe ES/EN
- Navegación móvil accesible
- Selector de idioma ES/EN durante la visita
- Formulario de contacto con Web3Forms (Access Key público en `index.html`)
- Manifest y service worker
- Favicon e imagen Open Graph SVG
- Robots, sitemap y página 404
- Políticas de privacidad y términos
- Configuración de encabezados para Cloudflare Pages

## Ejecutar localmente

Abre la carpeta `arkheon-site` con Live Server de VS Code o cualquier servidor HTTP estático.

## Publicar en Cloudflare Pages

1. Entra en Cloudflare con la cuenta que administra `thearkheon.com`.
2. Abre **Workers & Pages** y selecciona el proyecto Pages que sirve el dominio actual; no crees otro proyecto.
3. Publica el contenido de esta carpeta (`arkheon-site`) en el entorno de producción mediante **Direct Upload**. Mantén la configuración de dominios y DNS actual.
4. Comprueba `https://thearkheon.com`, `https://www.thearkheon.com`, los enlaces de aplicaciones y el formulario de contacto después de cada publicación.

Si Pages está conectado a Git, publica los cambios desde la rama de producción configurada en ese proyecto en lugar de subirlos manualmente.

## Debes confirmar

- [ ] Confirmar una URL de acceso funcional para DuleDat y añadirla al sitio.
- [ ] URL pública de Google Play para DuleDat.
- [ ] URL pública real de Ukke cuando se lance.
- [ ] PNG PWA de 192×192 y 512×512.
- [ ] Imagen Open Graph JPG/PNG de 1200×630 si tu plataforma no admite SVG.
- [ ] Capturas y política propia de DuleDat.
- [ ] Nombre legal o responsable que deba aparecer en las políticas.
- [ ] Revisar textos legales si comienzas a recoger pagos o datos personales.
- [ ] Publicar la versión actualizada desde esta carpeta y verificar dominio, HTTPS, sitemap y robots.
- [ ] Ejecutar Lighthouse en móvil y escritorio.
