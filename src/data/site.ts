import prontos from './produtos.json';
import faltando from './produtos-faltando.json';
// duas listas: o que falta preencher (link/foto) e o que já está pronto. O site lê as duas.
const produtosData = { produtos: [...faltando.produtos, ...prontos.produtos] };
export const SITE = {
  name: 'Guia do Projetor',
  url: 'https://guiadoprojetor.com.br',
  tagline: 'O guia honesto para escolher projetor sem cair no "4K falso" e nos lúmens inflados.',
  description: 'Melhores projetores por faixa de preço, mini projetores, comparativos e dúvidas resolvidas. Resolução nativa e brilho real, sem número de anúncio.',
  locale: 'pt_BR',
  // TODO (Felipe): criar um ID de rastreamento próprio no Amazon Associados (ex.: guiadoprojetor-20) e trocar aqui
  amazonTag: 'pixelsetup-20',
  social: { instagram: '', pinterest: '', youtube: '', x: '' },
};

export const SILOS = {
  projetor: { nome: 'Melhores projetores', curto: 'Projetores', emoji: '📽️', desc: 'Os melhores projetores por faixa de preço e por uso: filme, futebol, game, sala clara e escura.' },
  'mini-projetor': { nome: 'Mini projetor', curto: 'Mini', emoji: '🔦', desc: 'Mini projetores portáteis e baratos: o que entregam de verdade e quais evitar.' },
  comparativo: { nome: 'Comparativos', curto: 'Comparativos', emoji: '⚖️', desc: 'Um contra o outro, lado a lado: qual projetor vale mais o seu dinheiro.' },
  marcas: { nome: 'Marcas de projetor', curto: 'Marcas', emoji: '🏷️', desc: 'Epson, BenQ, LG, Samsung, XGIMI, Magcubic e outras: o que cada marca faz bem e mal.' },
  duvidas: { nome: 'Dúvidas e problemas', curto: 'Dúvidas', emoji: '❓', desc: 'Como conectar no celular, lúmens, 4K nativo, tela, distância e defeitos comuns.' },
  tela: { nome: 'Telas e acessórios', curto: 'Telas', emoji: '🖼️', desc: 'Telas, suportes, parede pintada e caixas de som para o seu projetor.' },
} as const;
export type SiloId = keyof typeof SILOS;

export const AUTORES = {
  felipe: {
    nome: 'Felipe Alves',
    bio: 'Aqui é o Felipe, de Nova Viçosa (BA). Criei o Guia do Projetor depois de ver muita gente comprar projetor "4K de 9.000 lúmens" e receber uma imagem fraca em 720p. Antes de indicar qualquer modelo eu leio a ficha técnica do fabricante, confiro a resolução nativa e o brilho ANSI e leio as reclamações de quem comprou. Se um projetor não vale o preço, eu falo.',
    foto: '/img/felipe-alves.jpg',
    links: [] as string[],
  },
};
export const AUTOR_PADRAO = 'felipe';
export type AutorId = keyof typeof AUTORES;

export const FERRAMENTAS = [
  { href: '/calculadora-distancia-projetor/', titulo: 'Calculadora de distância e tamanho de tela', desc: 'Diga a distância da parede e veja o tamanho da imagem (ou o contrário).', icone: '📏' },
  { href: '/detector-4k-falso/', titulo: 'Detector de 4K falso e lúmens inflados', desc: 'Cole o que o anúncio promete e veja o que o projetor entrega de verdade.', icone: '🕵️' },
  { href: '/simulador-sala-clara-escura/', titulo: 'Simulador de sala clara e escura', desc: 'Veja como a imagem fica com a luz acesa, apagada ou de dia.', icone: '💡' },
  { href: '/tabela-de-projetores/', titulo: 'Tabela aberta de projetores', desc: 'Resolução nativa, brilho e distância de cada modelo, com fonte.', icone: '📊' },
];

// o "+" separa modelos: HY300 Pro+ não pode receber link nem foto do HY300 Pro
const norm = (t: string) => (t || '').replace(/\+/g, 'plus').toLowerCase().normalize('NFKD').replace(/[^\w]/g, '');
export const produtoInfo = (nome?: string) => (produtosData.produtos as { nome: string; link: string; foto: string; semAmazon?: string }[]).find((p) => norm(p.nome) === norm(nome || ''));
const comTag = (u: string) => (/[?&]tag=/.test(u) ? u : u + (u.includes('?') ? '&' : '?') + 'tag=' + SITE.amazonTag);
// verdade quando não há link do produto: o botão abre a busca da Amazon, e o texto tem de dizer isso
export const ehBusca = (asin?: string, busca?: string) => !/^https?:\/\//.test(produtoInfo(busca)?.link?.trim() || '') && !/^[A-Z0-9]{10}$/.test(asin || '') || /amazon\.com\.br\/s\?/.test(produtoInfo(busca)?.link || '');
export const amazonUrl = (asin: string, busca?: string) =>
  /^https?:\/\//.test(produtoInfo(busca)?.link?.trim() || '') ? comTag(produtoInfo(busca)!.link.trim()) :
  /^[A-Z0-9]{10}$/.test(asin || '')
    ? `https://www.amazon.com.br/dp/${asin}?tag=${SITE.amazonTag}`
    : `https://www.amazon.com.br/s?k=${encodeURIComponent(busca || asin || '')}&tag=${SITE.amazonTag}`;
