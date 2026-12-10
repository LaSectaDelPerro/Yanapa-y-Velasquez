# Yanapa & Velázquez

Web de la firma Yanapa & Velázquez y de sus programas Chaki Nacional y Tedium Mundi.
Dirección: https://lasectadelperro.github.io/Yanapa-y-Velasquez/

## Cómo editar sin tocar código

1. Entrar a **https://lasectadelperro.github.io/Yanapa-y-Velasquez/admin/**
2. Elegir **Sign in with Token** y pegar el token de GitHub (ver abajo). Solo se hace una vez por navegador.
3. Ahí se suben artículos, videos y libros, y se editan los datos del sitio, las redes, las fotos y las conexiones (MailerLite, Formspree, correo, WhatsApp).
4. Al guardar, el sitio se vuelve a publicar solo en uno o dos minutos.

### Token para el panel

En GitHub: foto de perfil → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.
- Repository access: Only select repositories → `Yanapa-y-Velasquez`
- Permissions → Repository permissions → Contents: **Read and write**

Quien tenga el token puede editar el sitio: guárdalo en un lugar seguro.

## Conexiones

- **Newsletter:** pegar el código HTML del formulario incrustado de MailerLite en Datos del sitio.
- **Contacto:** poner el código de Formspree en Datos del sitio para activar el formulario.

## Técnico

Astro 7, sin servidor. Cada cambio en `main` se publica en GitHub Pages con `.github/workflows/deploy.yml`.
Para un dominio propio, cambiar `site` y `base` en `astro.config.mjs` y `site_url`/`display_url` en `public/admin/config.yml`.
