# ARKHEON

DuleDat está disponible como PWA; Ukke sigue en desarrollo.

Sitio estático preparado para Cloudflare Pages y el dominio `thearkheon.com`.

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
2. Abre **Workers & Pages** y crea una aplicación **Pages**.
3. Usa **Direct Upload** para subir esta carpeta por primera vez.
4. Como alternativa, conecta un repositorio.
   - Framework: ninguno
   - Build command: vacío
   - Build output directory: `.`
5. En **Custom domains**, añade `thearkheon.com` y `www.thearkheon.com`.
6. Cloudflare emitirá y renovará HTTPS automáticamente.

No hay anuncios ni redes publicitarias configuradas.

## Debes confirmar

- [ ] Añadir el enlace oficial de acceso a DuleDat cuando se confirme.
- [ ] URL pública de Google Play para DuleDat.
- [ ] URL pública real de Ukke cuando se lance.
- [ ] PNG PWA de 192×192 y 512×512.
- [ ] Imagen Open Graph JPG/PNG de 1200×630 si tu plataforma no admite SVG.
- [ ] Capturas y política propia de DuleDat.
- [ ] Nombre legal o responsable que deba aparecer en las políticas.
- [ ] Revisar textos legales si comienzas a recoger pagos o datos personales.
- [ ] Subir el sitio y verificar dominio, HTTPS, sitemap y robots.
- [ ] Ejecutar Lighthouse en móvil y escritorio.
