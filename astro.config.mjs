// @ts-check
import { defineConfig } from 'astro/config';

// Si el sitio se muda a un dominio propio (ej. chakinacional.com),
// cambiar `site` por ese dominio y `base` por '/'.
export default defineConfig({
  site: 'https://lasectadelperro.github.io',
  base: '/Yanapa-y-Velasquez',
  trailingSlash: 'ignore',
  prefetch: { prefetchAll: true },
});
