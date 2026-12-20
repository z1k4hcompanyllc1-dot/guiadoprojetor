import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/artigos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(70),
      seoTitle: z.string().max(65).optional(),
      description: z.string().min(70).max(160),
      silo: z.enum(['projetor', 'mini-projetor', 'comparativo', 'marcas', 'duvidas', 'tela']),
      tipo: z.enum(['top', 'review', 'vs', 'guia']),
      keyword: z.string(),
      autor: z.string().default('felipe'),
      pubDate: z.coerce.date(),
      updated: z.coerce.date().optional(),
      historico: z.array(z.object({ data: z.coerce.date(), texto: z.string() })).default([]),
      hero: image().optional(),
      heroAlt: z.string().optional(),
      heroCredito: z.string().optional(),
      heroCreditoUrl: z.string().url().optional(),
      destaque: z.boolean().default(false),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      draft: z.boolean().default(false),
      revisao: z.number().optional(),
      revisadoEm: z.coerce.date().optional(),
    }),
});

export const collections = { artigos };
