// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://guiadoprojetor.com.br',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({ filter: (p) => !p.includes('/ir/') })],
  build: { inlineStylesheets: 'auto' },
  image: { layout: 'constrained' },
});
