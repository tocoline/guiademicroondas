export const SITE = {
  name: 'Guia de Micro-ondas',
  tagline: 'Compare, escolha e use seu micro-ondas do jeito certo.',
  url: 'https://guiademicroondas.com.br',
  description:
    'Guia brasileiro de micro-ondas: comparativos dos mais vendidos, tabela de tempo e potência, o que pode e não pode colocar, receitas, limpeza, problemas e calculadoras gratuitas.',
  locale: 'pt_BR',
  email: 'contato@guiademicroondas.com.br',
  // Google Analytics 4 (ID de medição, ex.: G-XXXXXXXXXX). Vazio = não carrega.
  gaId: 'G-Y3FXXM2ZX7',
  // AdSense (ex.: ca-pub-XXXXXXXXXXXXXXXX). Vazio = não carrega.
  adsenseClient: 'ca-pub-7489608946923439',
  // Verificação do Search Console por meta tag (opcional; prefira verificar por DNS).
  googleVerification: '',
  // Data do último levantamento de preços, notas e avaliações no Mercado Livre.
  levantamento: '2026-12-22',
};

export const AUTORES = {
  'equipe-editorial': {
    nome: 'Equipe Editorial Guia de Micro-ondas',
    bio: 'Equipe responsável pela pesquisa, redação e revisão dos conteúdos do Guia de Micro-ondas. Os textos se baseiam em manuais e fichas técnicas dos fabricantes, orientações de segurança de alimentos e dados públicos do Mercado Livre (vendas, notas e avaliações), e são revisados periodicamente.',
  },
} as const;
export type AutorSlug = keyof typeof AUTORES;

export const CATEGORIAS = {
  comparativos: {
    meta: 'Comparativos de micro-ondas: os mais vendidos e mais bem avaliados por tamanho, marca, tipo e preço, com tabela de especificações e preço do dia.',
    nome: 'Comparativos',
    titulo: 'Comparativos de micro-ondas',
    icone: '🏆',
    descricao: 'Melhores micro-ondas por tamanho, preço, tipo e marca, com tabela de especificações, notas e preços do levantamento.',
    intro: 'Rankings montados com dados reais do Mercado Livre (vendas, nota e número de avaliações) e com as especificações dos fabricantes: capacidade, potência, tipo de instalação e funções. Não inventamos testes nem notas.',
  },
  'marcas-e-modelos': {
    meta: 'Electrolux, Brastemp, Consul, Philco, Panasonic, Midea, LG: qual marca de micro-ondas é melhor, com comparação de modelos e preços.',
    nome: 'Marcas e Modelos',
    titulo: 'Marcas e modelos de micro-ondas',
    icone: '🏷️',
    descricao: 'Electrolux, Brastemp, Consul, Philco, Panasonic, Midea e LG: diferenças, linhas e qual modelo escolher.',
    intro: 'Cada marca tem linhas para públicos diferentes: do compacto de 20 litros ao de embutir de 34 litros. Aqui comparamos marca contra marca e modelo contra modelo, com as especificações lado a lado.',
  },
  'tempo-e-potencia': {
    meta: 'Tabela de tempo e potência no micro-ondas para reaquecer, descongelar, pipoca, legumes, arroz, ovos e doces, com dicas para acertar.',
    nome: 'Tempo e Potência',
    titulo: 'Tempo e potência no micro-ondas',
    icone: '⏱️',
    descricao: 'Quanto tempo e qual potência para cada alimento, com tabela e calculadora.',
    intro: 'Tempo e potência variam com a quantidade, o recipiente e a potência real do aparelho. Nossas tabelas trazem faixas de referência e como ajustar para o seu micro-ondas.',
  },
  receitas: {
    meta: 'Receitas de micro-ondas rápidas e que dão certo: pipoca, cuscuz, arroz, ovos, legumes no vapor, bolo de caneca, brigadeiro e mais.',
    nome: 'Receitas',
    titulo: 'Receitas no micro-ondas',
    icone: '🍿',
    descricao: 'Pipoca, cuscuz, arroz, ovos, legumes, bolo de caneca e brigadeiro, com tempo, potência e o truque de cada um.',
    intro: 'Receitas pensadas para o micro-ondas: recipiente certo, potência, quanto tempo e quando mexer, para o resultado sair por igual e sem transbordar.',
  },
  'guia-de-alimentos': {
    meta: 'O que pode e o que não pode colocar no micro-ondas: papel-alumínio, plástico, isopor, vidro, porcelana, ovo, água e mais.',
    nome: 'O que pode e não pode',
    titulo: 'O que pode e não pode no micro-ondas',
    icone: '✅',
    descricao: 'Alumínio, plástico, isopor, vidro, porcelana, ovo e água: o que é seguro colocar.',
    intro: 'Metal faz faísca, alguns plásticos deformam e liberam substâncias, e certos alimentos explodem. Veja o que é seguro, em que condições e por quê.',
  },
  acessorios: {
    meta: 'Acessórios para micro-ondas que valem a pena: tampa anti-respingo, pipoqueira de silicone, omeleteira, potes de vidro e capa.',
    nome: 'Acessórios',
    titulo: 'Acessórios para micro-ondas',
    icone: '🧰',
    descricao: 'Tampa anti-respingo, pipoqueira, omeleteira, potes de vidro e capa: o que vale e o que é dispensável.',
    intro: 'Acessórios baratos deixam o micro-ondas mais limpo e versátil. Mostramos os mais vendidos e os cuidados com o material de cada um.',
  },
  limpeza: {
    meta: 'Como limpar micro-ondas: sujeira grudada, gordura, cheiro, manchas amarelas e prato giratório, sem estragar o aparelho.',
    nome: 'Limpeza',
    titulo: 'Limpeza e conservação do micro-ondas',
    icone: '🧽',
    descricao: 'Como limpar por dentro e por fora, tirar cheiro e gordura sem danificar o aparelho.',
    intro: 'Sujeira acumulada absorve energia, gera cheiro e pode até causar faísca. Estes guias mostram a limpeza do dia a dia e a pesada, sempre com o aparelho desligado.',
  },
  problemas: {
    meta: 'Problemas no micro-ondas: não esquenta, faísca, prato não gira, barulho, liga sozinho, porta não fecha e cheiro de queimado.',
    nome: 'Problemas e Soluções',
    titulo: 'Problemas e soluções no micro-ondas',
    icone: '🩺',
    descricao: 'Não esquenta, faísca, prato parado, barulho e cheiro: causas e o que fazer.',
    intro: 'Muitos problemas têm causa simples: recipiente errado, sujeira ou prato mal encaixado. Quando o defeito é interno, o caminho é a assistência técnica: o micro-ondas guarda alta tensão mesmo desligado.',
  },
  dicas: {
    meta: 'Dicas de micro-ondas: consumo de energia, tamanho ideal, potência, saúde, segurança, voltagem e como usar melhor.',
    nome: 'Dicas',
    titulo: 'Dicas para usar melhor o micro-ondas',
    icone: '💡',
    descricao: 'Energia, tamanho ideal, potência, saúde, segurança e uso no dia a dia.',
    intro: 'Quanto gasta de energia, qual tamanho comprar, se faz mal à saúde e como usar com segurança: respostas diretas, com base em dados técnicos e fontes confiáveis.',
  },
} as const;

export type CategoriaSlug = keyof typeof CATEGORIAS;
export const CATEGORIA_SLUGS = Object.keys(CATEGORIAS) as CategoriaSlug[];

/** Itens do menu principal. */
export const MENU: { nome: string; href: string }[] = [
  { nome: 'Início', href: '/' },
  { nome: '⚖️ Comparador', href: '/comparar/' },
  { nome: 'Comparativos', href: '/comparativos/' },
  { nome: 'Marcas', href: '/marcas-e-modelos/' },
  { nome: 'Tempo e Potência', href: '/tempo-e-potencia/' },
  { nome: 'Receitas', href: '/receitas/' },
  { nome: 'Pode ou não pode', href: '/guia-de-alimentos/' },
  { nome: 'Acessórios', href: '/acessorios/' },
  { nome: 'Limpeza', href: '/limpeza/' },
  { nome: 'Problemas', href: '/problemas/' },
  { nome: 'Dicas', href: '/dicas/' },
  { nome: 'Calculadoras', href: '/calculadoras/' },
  { nome: '🛒 Loja', href: '/loja/' },
];

export type Ferramenta = { slug: string; nome: string; curto: string; descricao: string; icone: string };
export const CALCULADORAS: Ferramenta[] = [
  { slug: 'tempo-no-micro-ondas', icone: '⏱️', nome: 'Calculadora de tempo no micro-ondas', curto: 'Quanto tempo no micro-ondas?', descricao: 'Escolha o alimento, a quantidade e a potência do seu aparelho e veja tempo, potência e quando mexer.' },
  { slug: 'conversor-de-potencia', icone: '🔁', nome: 'Conversor de potência', curto: 'Adaptar o tempo de uma receita', descricao: 'Receita feita para outro micro-ondas? Converte o tempo para a potência do seu.' },
  { slug: 'tamanho-ideal', icone: '👨‍👩‍👧', nome: 'Calculadora de tamanho ideal', curto: 'Quantos litros eu preciso?', descricao: 'Indica a capacidade ideal pelo número de pessoas, pelo uso e pelo espaço da cozinha.' },
  { slug: 'consumo-de-energia', icone: '⚡', nome: 'Calculadora de consumo de energia', curto: 'Quanto gasta por mês?', descricao: 'Calcula kWh e custo em reais pela potência, tempo de uso e tarifa da sua cidade.' },
];

export const FERRAMENTAS_EXTRAS: Ferramenta[] = [
  { slug: 'comparador', icone: '⚖️', nome: 'Comparador de micro-ondas', curto: 'Comparar modelos lado a lado', descricao: 'Filtre por tamanho, tipo, marca e preço e compare os micro-ondas mais vendidos.' },
];

export const TODAS_FERRAMENTAS = [...CALCULADORAS, ...FERRAMENTAS_EXTRAS];
/** Endereço de cada ferramenta (o comparador mora em /comparar/). */
export const urlFerramenta = (slug: string) => (slug === 'comparador' ? '/comparar/' : `/calculadoras/${slug}/`);
