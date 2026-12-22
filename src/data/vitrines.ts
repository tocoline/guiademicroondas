// Vitrines da loja (/loja/<slug>/). Cada vitrine junta uma ou mais categorias de produtos
// coletadas no Mercado Livre (campo `cat` em produtos.json).
export type Vitrine = {
  slug: string;
  nome: string;
  titulo: string;
  icone: string;
  cats: string[];
  meta: string;
  intro: string;
  dicas: string[];
  artigos: string[]; // URLs de artigos do guia relacionados
  aviso?: string;
};

export const VITRINES: Vitrine[] = [
  {
    slug: 'micro-ondas-compacto',
    nome: 'Micro-ondas compacto (20 a 23 L)',
    titulo: 'Micro-ondas compacto de 20 a 23 litros',
    icone: '📦',
    cats: ['compacto'],
    meta: 'Micro-ondas compactos de 20 a 23 litros mais vendidos no Mercado Livre: para 1 a 3 pessoas e cozinhas pequenas, com preço, nota e avaliações.',
    intro: 'Os de 20 litros são os mais vendidos do Brasil: ocupam pouco espaço, custam menos e resolvem o dia a dia de quem reaquece, descongela e faz pipoca. A limitação é o prato menor, que não comporta travessas grandes.',
    dicas: [
      '20 litros serve bem para 1 a 3 pessoas, principalmente para reaquecer.',
      'Meça o espaço da bancada e deixe folga para ventilação atrás e dos lados.',
      'Confira o diâmetro do prato giratório se você usa pratos grandes.',
      'Confira a voltagem (127 V ou 220 V) antes de comprar.',
    ],
    artigos: ['/comparativos/melhor-micro-ondas-20-litros/', '/dicas/tamanho-ideal-de-micro-ondas/', '/comparativos/melhor-micro-ondas-2027/'],
  },
  {
    slug: 'micro-ondas-grande',
    nome: 'Micro-ondas grande (27 a 34 L)',
    titulo: 'Micro-ondas de 27 a 34 litros',
    icone: '🍲',
    cats: ['medio', 'grande'],
    meta: 'Micro-ondas de 27 a 34 litros mais vendidos no Mercado Livre: para família, travessas e pratos grandes, com preço, nota e avaliações.',
    intro: 'De 30 a 34 litros cabem travessas, refratários e o prato da família inteira. É o tamanho mais indicado para quem cozinha no micro-ondas, não só reaquece.',
    dicas: [
      'Para 3 ou mais pessoas, 30 a 34 litros dá folga para travessas.',
      'Confira as medidas externas: alguns modelos de 34 L passam de 50 cm de largura.',
      'Programas prontos e descongelamento por peso ajudam no dia a dia.',
      'Acabamento espelhado é bonito, mas marca mais dedos.',
    ],
    artigos: ['/comparativos/melhor-micro-ondas-30-litros/', '/comparativos/melhor-micro-ondas-2027/', '/marcas-e-modelos/micro-ondas-electrolux-ou-brastemp/'],
  },
  {
    slug: 'micro-ondas-de-embutir',
    nome: 'Micro-ondas de embutir',
    titulo: 'Micro-ondas de embutir',
    icone: '🗄️',
    cats: ['embutir'],
    meta: 'Micro-ondas de embutir mais vendidos no Mercado Livre: Electrolux, Brastemp, Consul e Philco, com preço, nota e avaliações.',
    intro: 'Os modelos de embutir ficam dentro do armário planejado e liberam a bancada. Exigem nicho com as medidas e a ventilação indicadas pelo fabricante, e tomada própria.',
    dicas: [
      'Confira as medidas do nicho e a ventilação exigida no manual antes de comprar.',
      'Combine a cor e o acabamento com o forno e o cooktop.',
      'Deixe uma tomada exclusiva, acessível, perto do nicho.',
      'Modelos de embutir custam mais que os de bancada de mesma capacidade.',
    ],
    artigos: ['/comparativos/melhor-micro-ondas-de-embutir/', '/comparativos/melhor-micro-ondas-30-litros/'],
  },
  {
    slug: 'micro-ondas-combinado',
    nome: 'Micro-ondas com grill e air fryer',
    titulo: 'Micro-ondas com grill e com air fryer',
    icone: '🔥',
    cats: ['combo'],
    meta: 'Micro-ondas com grill e com função air fryer mais vendidos no Mercado Livre: Brastemp, Philco e Panasonic, com preço, nota e avaliações.',
    intro: 'Os modelos combinados juntam o micro-ondas com um grill (que doura e gratina) ou com a função air fryer (ar quente que deixa crocante). Economizam espaço, mas custam mais.',
    dicas: [
      'Grill doura e gratina; air fryer deixa crocante por circulação de ar quente.',
      'Na função air fryer, use os acessórios do fabricante e recipientes próprios para forno.',
      'Compare o preço com o de um micro-ondas simples mais uma airfryer separada.',
      'Veja a capacidade útil da função air fryer no manual: costuma ser menor que a de uma airfryer de cesto.',
    ],
    artigos: ['/comparativos/micro-ondas-com-air-fryer-vale-a-pena/', '/comparativos/micro-ondas-ou-air-fryer/'],
  },
  {
    slug: 'pipoqueira',
    nome: 'Pipoqueira de silicone',
    titulo: 'Pipoqueira de silicone para micro-ondas',
    icone: '🍿',
    cats: ['pipoqueira'],
    meta: 'Pipoqueiras de silicone para micro-ondas mais vendidas no Mercado Livre: pipoca de milho comum, sem óleo ou com pouco óleo.',
    intro: 'A pipoqueira de silicone faz pipoca de milho comum no micro-ondas, sem o pacote pronto. É dobrável, vai à lava-louças na maioria dos modelos e sai bem mais barata por porção.',
    dicas: [
      'Use a quantidade de milho indicada pelo fabricante (em geral, 1/3 a 1/2 xícara).',
      'Pare quando o intervalo entre os estouros passar de 2 segundos.',
      'Use luva: o silicone e o vapor ficam muito quentes.',
      'Prefira modelos de silicone alimentar, livres de BPA.',
    ],
    artigos: ['/receitas/pipoca-no-micro-ondas/', '/acessorios/acessorios-para-micro-ondas/'],
  },
  {
    slug: 'tampa-para-micro-ondas',
    nome: 'Tampa e capa para micro-ondas',
    titulo: 'Tampa anti-respingo e capa para micro-ondas',
    icone: '🛡️',
    cats: ['tampa', 'capa'],
    meta: 'Tampas anti-respingo para micro-ondas e capas protetoras mais vendidas no Mercado Livre: menos sujeira e limpeza mais fácil.',
    intro: 'A tampa anti-respingo é o acessório que mais poupa limpeza: segura os respingos de molho e gordura e deixa o vapor sair. Custa pouco e dura anos.',
    dicas: [
      'Prefira tampas próprias para micro-ondas, livres de BPA e com saída de vapor.',
      'Confira o diâmetro: precisa cobrir o prato e caber girando.',
      'Não use tampa de plástico comum que não indique uso em micro-ondas.',
      'Lave depois de cada uso para não acumular gordura.',
    ],
    artigos: ['/limpeza/como-limpar-micro-ondas/', '/acessorios/acessorios-para-micro-ondas/'],
  },
  {
    slug: 'omeleteira',
    nome: 'Omeleteira e forma para ovos',
    titulo: 'Omeleteira e forma para ovos de micro-ondas',
    icone: '🍳',
    cats: ['omeleteira'],
    meta: 'Omeleteiras e formas para ovos de micro-ondas mais vendidas no Mercado Livre: café da manhã rápido, sem frigideira.',
    intro: 'Formas próprias para ovos e omeletes no micro-ondas deixam o preparo rápido e sem sujeira. Ovo mexido e omelete dão certo; ovo inteiro na casca, nunca.',
    dicas: [
      'Fure a gema antes de levar ao micro-ondas.',
      'Use potência média e intervalos curtos para não espirrar.',
      'Prefira formas livres de BPA, próprias para micro-ondas.',
      'Nunca coloque ovo com casca: pode explodir.',
    ],
    artigos: ['/receitas/ovo-no-micro-ondas/', '/acessorios/acessorios-para-micro-ondas/'],
  },
  {
    slug: 'potes-de-vidro',
    nome: 'Potes de vidro para micro-ondas',
    titulo: 'Potes de vidro herméticos para micro-ondas',
    icone: '🫙',
    cats: ['potes-vidro'],
    meta: 'Kits de potes de vidro herméticos mais vendidos no Mercado Livre: marmita, freezer e micro-ondas sem plástico.',
    intro: 'Pote de vidro vai do freezer ao micro-ondas (sem a tampa) sem soltar cheiro nem manchar. É a forma mais segura de esquentar marmita.',
    dicas: [
      'Retire ou abra a tampa antes de aquecer: a tampa plástica não deve ir fechada.',
      'Vidro borossilicato aguenta melhor a variação de temperatura.',
      'Evite choque térmico: não leve do freezer direto para potência alta.',
      'Confira se o pote cabe no prato do seu micro-ondas girando.',
    ],
    artigos: ['/guia-de-alimentos/pode-colocar-plastico-no-micro-ondas/', '/guia-de-alimentos/o-que-nao-pode-colocar-no-micro-ondas/'],
  },
  {
    slug: 'formas-e-panelas',
    nome: 'Formas e panelas para micro-ondas',
    titulo: 'Forma de pudim e panela (caçarola) para micro-ondas',
    icone: '🍮',
    cats: ['forma-pudim', 'cacarola', 'forma-silicone'],
    meta: 'Formas de pudim e caçarolas a vapor próprias para micro-ondas mais vendidas no Mercado Livre: pudim, macarrão, arroz e legumes sem panela no fogão.',
    intro: 'Forma de pudim com furo central e caçarola com tampa e cesto fazem o micro-ondas render muito mais: pudim, macarrão, arroz e legumes no vapor saem sem sujar o fogão. São de plástico próprio para micro-ondas e custam pouco.',
    dicas: [
      'Confira no anúncio se é própria para micro-ondas e livre de BPA.',
      'Forma de pudim com furo central cozinha por igual: o centro não fica cru.',
      'Caçarola precisa ser funda: água de macarrão e arroz ferve e sobe.',
      'Meça o diâmetro: precisa caber no prato girando.',
    ],
    artigos: ['/receitas/pudim-no-micro-ondas/', '/receitas/macarrao-no-micro-ondas/', '/acessorios/acessorios-para-micro-ondas/'],
  },
  {
    slug: 'esterilizador-de-mamadeira',
    nome: 'Esterilizador de mamadeira para micro-ondas',
    titulo: 'Esterilizador de mamadeira a vapor para micro-ondas',
    icone: '🍼',
    cats: ['esterilizador'],
    meta: 'Esterilizadores de mamadeira a vapor para micro-ondas mais vendidos no Mercado Livre: Neopan, Buba e Philips Avent, com preço, nota e avaliações.',
    intro: 'O esterilizador a vapor para micro-ondas higieniza mamadeiras, bicos e chupetas em poucos minutos usando só água. É diferente de esquentar o leite: o leite da mamadeira não deve ser aquecido no micro-ondas.',
    dicas: [
      'Siga a quantidade de água e o tempo do manual do esterilizador, conforme a potência do seu micro-ondas.',
      'Confira se as mamadeiras e bicos aguentam esterilização a vapor.',
      'Retire com cuidado: o vapor e a água saem muito quentes.',
      'Esterilizar não substitui lavar: lave as peças antes.',
    ],
    artigos: ['/guia-de-alimentos/mamadeira-no-micro-ondas/'],
  },
];

// Qual vitrine mostrar em cada categoria de artigo do guia.
export const VITRINE_POR_CATEGORIA: Record<string, string[]> = {
  comparativos: ['micro-ondas-grande', 'micro-ondas-compacto', 'micro-ondas-de-embutir'],
  'marcas-e-modelos': ['micro-ondas-grande', 'micro-ondas-compacto', 'micro-ondas-combinado'],
  'tempo-e-potencia': ['tampa-para-micro-ondas', 'potes-de-vidro', 'micro-ondas-grande'],
  receitas: ['formas-e-panelas', 'pipoqueira', 'omeleteira', 'tampa-para-micro-ondas'],
  'guia-de-alimentos': ['potes-de-vidro', 'tampa-para-micro-ondas'],
  acessorios: ['tampa-para-micro-ondas', 'pipoqueira', 'potes-de-vidro'],
  limpeza: ['tampa-para-micro-ondas', 'micro-ondas-compacto'],
  problemas: ['micro-ondas-compacto', 'micro-ondas-grande'],
  dicas: ['micro-ondas-grande', 'micro-ondas-compacto', 'potes-de-vidro'],
};
