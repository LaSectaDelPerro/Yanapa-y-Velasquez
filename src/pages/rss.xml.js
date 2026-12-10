import rss from '@astrojs/rss';
import sitio from '../data/sitio.json';
import { publicados } from '../lib';
export async function GET(context) {
  const posts = await publicados();
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: sitio.firma,
    description: sitio.descripcion,
    site: context.site + base.replace(/^\//, ''),
    items: posts.map((p) => ({ title: p.data.titulo, description: p.data.resumen, pubDate: p.data.fecha, link: `${base}/articulos/${p.id}/` })),
  });
}
