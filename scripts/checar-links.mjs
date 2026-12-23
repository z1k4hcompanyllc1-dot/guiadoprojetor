// Depois do build: lista artigos órfãos (menos de 2 links internos de entrada) e links internos quebrados.
import fs from 'node:fs'; import path from 'node:path';
const dist = 'dist'; const pags = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : f === 'index.html' && pags.push(p); } })(dist);
const url = (p) => '/' + path.relative(dist, path.dirname(p)).split(path.sep).join('/') + (p === path.join(dist, 'index.html') ? '' : '/');
const existe = new Set(pags.map((p) => url(p).replace('//', '/')));
const entrada = {}; const quebrados = [], ancoras = [], ids = {};
for (const p of pags) ids[url(p).replace('//', '/')] = new Set([...fs.readFileSync(p, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const p of pags) {
  const h = fs.readFileSync(p, 'utf8'); const de = url(p);
  const corpo = h.slice(h.indexOf('<article'), h.indexOf('</article>') + 1 || undefined);
  for (const m of corpo.matchAll(/href="(\/[^"#?]*)"/g)) {
    let alvo = m[1].endsWith('/') ? m[1] : m[1] + '/';
    if (/\.(xml|txt|png|jpg|webp|svg|ico)\/$/.test(alvo)) continue;
    if (!existe.has(alvo)) quebrados.push(`${de} -> ${m[1]}`);
    else if (alvo !== de) (entrada[alvo] ??= new Set()).add(de);
  }
}
for (const p of pags) { const de = url(p).replace('//', '/');
  for (const m of fs.readFileSync(p, 'utf8').matchAll(/href="(\/[^"#?]*)?#([^"]+)"/g)) { const alvo = m[1] || de, id = decodeURIComponent(m[2].replace(/&#38;|&amp;/g, '&')); if (ids[alvo] && !ids[alvo].has(id)) ancoras.push(`${de} -> ${m[1] || ''}#${id}`); }
}
const artigos = [...existe].filter((u) => u.split('/').length === 4);
const orfaos = artigos.filter((u) => (entrada[u]?.size ?? 0) < 2);
console.log(`Artigos: ${artigos.length} | órfãos (<2 links de entrada no texto): ${orfaos.length} | links quebrados: ${quebrados.length} | âncoras quebradas: ${ancoras.length}`);
orfaos.forEach((u) => console.log('  ÓRFÃO', u, entrada[u]?.size ?? 0));
quebrados.forEach((q) => console.log('  QUEBRADO', q));
ancoras.forEach((a) => console.log('  ÂNCORA', a));
