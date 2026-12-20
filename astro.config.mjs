// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs'; import path from 'node:path';

// data real de cada artigo (updated ou pubDate) para o <lastmod> do sitemap; páginas sem data ficam sem lastmod
const lerDatas = () => { const m = new Map(); const raiz = 'src/content/artigos'; if (!fs.existsSync(raiz)) return m;
  for (const silo of fs.readdirSync(raiz)) { const dir = path.join(raiz, silo); if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mdx') || x.endsWith('.md'))) { const t = fs.readFileSync(path.join(dir, f), 'utf8').split('---')[1] || '';
      if (/^draft:\s*true/m.test(t)) continue; const d = (t.match(/^updated:\s*["']?([\d-]+)/m) || t.match(/^pubDate:\s*["']?([\d-]+)/m) || [])[1]; if (d) m.set(`/${silo}/${f.replace(/\.mdx?$/, '')}/`, new Date(d + 'T12:00:00Z').toISOString()); } }
  return m; };
const DATAS = lerDatas();

export default defineConfig({
  site: 'https://guiadoprojetor.com.br',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({ filter: (p) => !p.includes('/ir/'), serialize: (item) => { const d = DATAS.get(new URL(item.url).pathname); if (d) item.lastmod = d; else delete item.lastmod; return item; } })],
  build: { inlineStylesheets: 'auto' },
  image: { layout: 'constrained' },
});
