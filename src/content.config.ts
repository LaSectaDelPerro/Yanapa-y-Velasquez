import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Dónde se publica: cada programa, el Monitor o los análisis de la firma.
export const SECCIONES = {
  chaki: 'Chaki Nacional',
  mundo: 'Tedium Mundi',
  monitor: 'Monitor de leyes',
  firma: 'Análisis',
} as const;

// De qué trata: ejes temáticos comunes a todo el sitio.
export const EJES = {
  poder: 'Poder y leyes',
  ia: 'IA y educación',
  lenguaje: 'Lenguaje y discurso',
  economia: 'Economía y recursos',
  cultura: 'Cultura y sociedad',
} as const;
const eje = z.enum(['poder', 'ia', 'lenguaje', 'economia', 'cultura']).default('poder');

const articulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articulos' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    seccion: z.enum(['chaki', 'mundo', 'monitor', 'firma']),
    eje,
    autor: z.string(),
    fecha: z.coerce.date(),
    destacado: z.boolean().default(false),
    imagen: z.string().optional().nullable(),
    video: z.string().optional().nullable(),
    borrador: z.boolean().default(false),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/videos' }),
  schema: z.object({
    titulo: z.string(),
    programa: z.enum(['chaki', 'mundo']),
    eje,
    enlace: z.string(),
    fecha: z.coerce.date(),
    descripcion: z.string().optional().nullable(),
    miniatura: z.string().optional().nullable(),
  }),
});

const libros = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/libros' }),
  schema: z.object({
    titulo: z.string(),
    autores: z.string(),
    resumen: z.string(),
    portada: z.string().optional().nullable(),
    estado: z.enum(['venta', 'gratis', 'proximamente']),
    precio: z.string().optional().nullable(),
    enlace: z.string().optional().nullable(),
    pdf: z.string().optional().nullable(),
    muestra_pdf: z.string().optional().nullable(),
    boton: z.string().optional().nullable(),
    indice: z.array(z.string()).default([]),
    orden: z.number().default(99),
    regalo_suscripcion: z.boolean().default(false),
    donacion: z.boolean().default(false),
  }),
});

export const collections = { articulos, videos, libros };
