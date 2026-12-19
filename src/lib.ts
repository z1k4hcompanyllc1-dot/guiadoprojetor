import { getCollection, type CollectionEntry } from 'astro:content';
export const slugOf = (e: CollectionEntry<'artigos'>) => e.id.split('/').pop()!;
export const hrefOf = (e: CollectionEntry<'artigos'>) => `/${e.data.silo}/${slugOf(e)}/`;
export async function publicados() {
  const all = await getCollection('artigos', (e) => (!e.data.draft || process.env.MOSTRAR_RASCUNHOS === '1') && e.data.pubDate <= new Date());
  return all.sort((a, b) => +(b.data.updated ?? b.data.pubDate) - +(a.data.updated ?? a.data.pubDate));
}
export const minutosLeitura = (body = '') => Math.max(2, Math.round(body.split(/\s+/).length / 220));
