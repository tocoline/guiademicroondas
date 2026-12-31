import dados from '../data/produtos.json';
import { VITRINES, VITRINE_POR_CATEGORIA, type Vitrine } from '../data/vitrines';

export type ProdutoML = {
  id: string;
  cat: string;
  titulo: string;
  marca: string;
  img: string;
  link: string; // link de afiliado (meli.la)
  url: string; // página do produto no Mercado Livre
  nota: number | null;
  avaliacoes: number | null;
  preco?: number | null; // preço como referência
  indisponivel?: boolean; // sem estoque no último levantamento: some do site
  conferido?: string; // data do levantamento (AAAA-MM-DD)
  analise?: string; // página de análise no site
  // Só micro-ondas:
  modelo?: string;
  capacidade?: number | null; // litros
  potencia?: number | null; // watts (como aparece na ficha do anúncio)
  tipo?: 'bancada' | 'embutir' | 'combo';
  grill?: boolean;
  airfryer?: boolean;
  espelhado?: boolean;
  prato?: number | null; // diâmetro do prato giratório, cm
  eficiencia?: string | null; // selo Procel/Inmetro (A, B...)
};

// Só entram produtos que já têm link de afiliado.
export const PRODUTOS: ProdutoML[] = (dados as ProdutoML[]).filter((p) => p.link && p.img && !p.indisponivel);
export const AIRFRYERS = PRODUTOS.filter((p) => p.tipo);
/** Alias com nome do nicho: todos os micro-ondas com link. */
export const MICROONDAS = AIRFRYERS;
export const produto = (id: string) => PRODUTOS.find((p) => p.id === id);
/** Busca um produto pelo modelo (ex.: "MTO30"). */
export const porModelo = (m: string) => AIRFRYERS.find((p) => (p.modelo ?? '').toLowerCase() === m.toLowerCase());

export const vitrine = (slug: string) => VITRINES.find((v) => v.slug === slug);

/** Produtos de uma vitrine, mantendo a ordem de relevância do Mercado Livre e intercalando as categorias. */
export function produtosDaVitrine(v: Vitrine | string, n = 999): ProdutoML[] {
  const vt = typeof v === 'string' ? vitrine(v) : v;
  if (!vt) return [];
  const listas = vt.cats.map((c) => PRODUTOS.filter((p) => p.cat === c).sort(porPopularidade));
  const out: ProdutoML[] = [];
  for (let i = 0; out.length < n && listas.some((l) => i < l.length); i++)
    for (const l of listas) if (l[i] && out.length < n) out.push(l[i]);
  return out;
}

/** Ordena por "popularidade": avaliações ponderadas pela nota. */
export const porPopularidade = (a: ProdutoML, b: ProdutoML) => score(b) - score(a);
const score = (p: ProdutoML) => (p.avaliacoes ?? 0) * Math.pow(Math.max((p.nota ?? 4) - 3.5, 0.1), 2);

/** Produtos mais bem avaliados (nota alta com muitas avaliações) de toda a loja, um por categoria. */
export function maisVendidos(n = 12): ProdutoML[] {
  const visto = new Set<string>();
  return [...PRODUTOS]
    .filter((p) => (p.avaliacoes ?? 0) >= 50 && (p.nota ?? 0) >= 4.5)
    .sort(porPopularidade)
    .filter((p) => (visto.has(p.cat) ? false : (visto.add(p.cat), true)))
    .slice(0, n);
}

/** Micro-ondas mais populares (todas as categorias). */
export const airfryersPopulares = (n = 12) => [...AIRFRYERS].sort(porPopularidade).slice(0, n);

export const vitrinesDaCategoria = (categoria: string) =>
  (VITRINE_POR_CATEGORIA[categoria] ?? ['micro-ondas-grande']).map(vitrine).filter(Boolean) as Vitrine[];

export const fmtAval = (n: number | null | undefined) => (n == null ? '' : n >= 1000 ? `${(n / 1000).toFixed(1).replace('.', ',').replace(',0', '')} mil` : String(n));
export const fmtPreco = (n: number | null | undefined) => (n == null ? '' : n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }));
export const fmtNum = (n: number | null | undefined, d = 1) => (n == null ? '—' : n.toLocaleString('pt-BR', { maximumFractionDigits: d }));
export const precoPorLitro = (p: ProdutoML) => (p.preco && p.capacidade ? p.preco / p.capacidade : null);
export const fmtData = (iso?: string) => (iso ? new Date(iso + 'T12:00:00Z').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }) : '');
export const nomeTipo = (t?: string) => ({ bancada: 'Bancada', embutir: 'De embutir', combo: 'Combinado (grill/air fryer)' } as Record<string, string>)[t ?? ''] ?? '';
/** Recursos de destaque de um micro-ondas, para chips e tabelas. */
export const recursos = (p: ProdutoML) => [p.airfryer ? 'Air fryer' : p.grill ? 'Grill' : '', p.tipo === 'embutir' ? 'Embutir' : '', p.espelhado ? 'Espelhado' : ''].filter(Boolean);

/** Nome curto e limpo para tabelas (marca + modelo + capacidade). */
export function nomeCurto(p: ProdutoML): string {
  if (!p.tipo) return p.titulo;
  const mod = p.modelo && !/^\d{6,}$/.test(p.modelo) ? ` ${p.modelo}` : '';
  return `${p.marca}${mod} ${fmtNum(p.capacidade)} L`;
}

// Escolhe a vitrine mais relacionada a um texto (nome de produto, palavra-chave ou tags do artigo).
const REGRAS: [RegExp, string][] = [
  [/mamadeira|esteriliz/i, 'esterilizador-de-mamadeira'],
  [/pudim|forma de bolo|silicone|bolo na forma|ca[çc]arola|macarr[aã]o|panela/i, 'formas-e-panelas'],
  [/pipoca|pipoqueira|milho/i, 'pipoqueira'],
  [/tampa|respingo|sujeira|limpar|limpeza|cheiro/i, 'tampa-para-micro-ondas'],
  [/ovo|omelete/i, 'omeleteira'],
  [/pote|vidro|marmita|pl[aá]stico|isopor|recipiente|congelar|descongelar/i, 'potes-de-vidro'],
  [/embutir|planejad/i, 'micro-ondas-de-embutir'],
  [/grill|air ?fryer|combinado|4 em 1/i, 'micro-ondas-combinado'],
  [/20 ?l|pequeno|compacto|solteiro|kitnet/i, 'micro-ondas-compacto'],
  [/melhor|comparativo|electrolux|brastemp|consul|philco|panasonic|midea|lg|energia|tamanho|30 ?l|32 ?l|34 ?l/i, 'micro-ondas-grande'],
];
export function vitrinePorTexto(texto: string): Vitrine | undefined {
  for (const [re, slug] of REGRAS) if (re.test(texto)) { const v = vitrine(slug); if (v && produtosDaVitrine(v).length) return v; }
  return undefined;
}

/** Produto com mais avaliações (nota ≥ 4,5) de uma vitrine. */
export function maisAvaliadoDaVitrine(v: Vitrine): ProdutoML | undefined {
  const ps = produtosDaVitrine(v);
  return [...ps].filter((p) => (p.nota ?? 0) >= 4.5).sort((a, b) => (b.avaliacoes ?? 0) - (a.avaliacoes ?? 0))[0] ?? ps[0];
}
