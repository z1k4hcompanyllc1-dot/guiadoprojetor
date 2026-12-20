// Avisa Bing/Yandex (IndexNow) das URLs do sitemap. Uso: node scripts_indexnow.mjs
const key='137a4b2c44cc89475ef391e4cbf332a2', host='guiadoprojetor.com.br';
const xml=await (await fetch('https://'+host+'/sitemap-0.xml')).text();
const urlList=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const r=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({host,key,keyLocation:'https://'+host+'/'+key+'.txt',urlList})});
console.log(r.status, urlList.length,'URLs');
