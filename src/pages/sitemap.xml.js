// Mapa del sitio para Google: todas las páginas públicas, generado en cada publicación.
import { publicados, libros } from '../lib';
import { EJES } from '../content.config';
export async function GET(context) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const abs = (p) => new URL(base + p, context.site).href;
  const fijas = ['', 'consultoria/', 'monitor/', 'chaki-nacional/', 'tedium-mundi/', 'libros/', 'nosotros/', 'contacto/', 'privacidad/', 'terminos/', 'aviso-legal/'];
  const arts = (await publicados()).map((a) => [`articulos/${a.id}/`, a.data.fecha]);
  const libs = (await libros()).map((l) => [`libros/${l.id}/`]);
  const ejes = Object.keys(EJES).map((e) => [`eje/${e}/`]);
  const todas = [...fijas.map((p) => [p]), ...arts, ...libs, ...ejes];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${todas
    .map(([p, f]) => `  <url><loc>${abs(p)}</loc>${f ? `<lastmod>${new Date(f).toISOString().slice(0, 10)}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
