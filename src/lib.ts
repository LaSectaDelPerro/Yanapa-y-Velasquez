import { getCollection } from 'astro:content';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (p = '') => `${base}/${p.replace(/^\//, '')}`;
// Imagen subida desde el panel (/imagenes/..) o enlace completo.
export const img = (p?: string | null) => (!p ? '' : p.startsWith('http') ? p : url(p));

export const fecha = (d: Date) =>
  d.toLocaleDateString('es-BO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const minutos = (txt = '') => Math.max(1, Math.round(txt.split(/\s+/).length / 220));

export async function publicados() {
  const all = await getCollection('articulos', ({ data }) => !data.borrador);
  return all.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}

export async function videos(programa?: string) {
  const all = await getCollection('videos', ({ data }) => !programa || data.programa === programa);
  return all.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}

export const REDES: Record<string, string> = { tiktok: 'TikTok', youtube: 'YouTube', facebook: 'Facebook', instagram: 'Instagram', x: 'X', linkedin: 'LinkedIn' };
export const listaRedes = (o: Record<string, string>) => Object.entries(o).filter(([, v]) => v).map(([k, v]) => [REDES[k] ?? k, v]);

// Reconoce la plataforma y, si es YouTube, arma la miniatura y el reproductor.
export function infoVideo(u: string) {
  const s = u.toLowerCase();
  const plataforma = s.includes('tiktok') ? 'TikTok' : s.includes('youtu') ? 'YouTube' : s.includes('facebook') || s.includes('fb.watch') ? 'Facebook' : s.includes('instagram') ? 'Instagram' : 'Video';
  const m = u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return { plataforma, yt: m ? m[1] : '' };
}

// Acepta "nombre", "nombre.substack.com" o la URL completa.
export function substackUrl(v: string) {
  if (!v) return '';
  let s = v.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  if (!s.includes('.')) s = `${s}.substack.com`;
  return `https://${s}`;
}

export async function libros() {
  const all = await getCollection('libros');
  return all.sort((a, b) => a.data.orden - b.data.orden || a.data.titulo.localeCompare(b.data.titulo));
}
export const etiquetaLibro = (d: any) => d.estado === 'proximamente' ? 'Próximamente' : d.estado === 'gratis' ? 'Gratis' : d.precio || 'A la venta';

// MailerLite: acepta el código HTML del formulario incrustado o directamente su dirección de envío.
export function mailerliteAction(v: string) {
  const s = (v || '').trim();
  if (!s) return '';
  const m = s.match(/https:\/\/assets\.mailerlite\.com\/jsonp\/\d+\/forms\/\d+\/subscribe/);
  return m ? m[0] : '';
}
