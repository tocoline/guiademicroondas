// Tabela de referência de tempo e potência no micro-ondas.
// Valores de referência para um micro-ondas doméstico de 20 a 34 L com cerca de 800 a 1.000 W de potência de saída,
// em potência alta (100%) salvo indicação. Aparelhos mais fracos pedem mais tempo; mais fortes, menos.
// Usada pela calculadora, pelos artigos de tempo/potência e pelo llms.txt: mantenha tudo consistente.
export type Tempo = {
  slug: string;
  nome: string;
  grupo: 'Reaquecer' | 'Descongelar' | 'Pipoca e lanches' | 'Arroz, massas e grãos' | 'Ovos' | 'Legumes e batatas' | 'Doces' | 'Derreter e aquecer líquidos';
  potencia: [number, number]; // % da potência (100 = alta)
  min: [number, number]; // minutos (pode ter decimal: 1,5 = 1 min 30 s)
  mexer: string;
  dica: string;
  recipiente?: string;
  carne?: boolean; // conferir temperatura interna
  interna?: number; // °C no centro, quando se aplica
};

export const TEMPOS: Tempo[] = [
  { slug: 'prato-feito', nome: 'Prato de comida (1 porção)', grupo: 'Reaquecer', potencia: [100, 100], min: [1.5, 3], mexer: 'Mexa ou vire na metade do tempo.', dica: 'Espalhe a comida pelas bordas e deixe o centro mais vazio: aquece por igual. Cubra com tampa própria para micro-ondas.', recipiente: 'Prato de vidro, porcelana ou louça sem detalhes metálicos.', interna: 74 },
  { slug: 'arroz-reaquecer', nome: 'Arroz (1 xícara, reaquecer)', grupo: 'Reaquecer', potencia: [100, 100], min: [1, 2], mexer: 'Mexa na metade.', dica: 'Borrife 1 colher (sopa) de água e cubra: o vapor deixa o arroz soltinho de novo.', recipiente: 'Tigela de vidro com tampa entreaberta.' },
  { slug: 'feijao-reaquecer', nome: 'Feijão ou sopa (1 concha)', grupo: 'Reaquecer', potencia: [100, 100], min: [1, 2], mexer: 'Mexa na metade e ao final.', dica: 'Líquidos espirram: use tampa anti-respingo e um recipiente mais fundo.', recipiente: 'Tigela funda de vidro ou louça.' },
  { slug: 'pizza-reaquecer', nome: 'Pizza (1 fatia)', grupo: 'Reaquecer', potencia: [100, 100], min: [0.5, 1], mexer: 'Não precisa.', dica: 'Coloque um copo com um pouco de água ao lado: a massa amolece menos. Para crocância, prefira forno ou air fryer.' },
  { slug: 'lasanha-reaquecer', nome: 'Lasanha ou escondidinho (1 porção, reaquecer)', grupo: 'Reaquecer', potencia: [70, 70], min: [3, 5], mexer: 'Gire o prato na metade se o seu não for giratório.', dica: 'Potência média-alta aquece o centro sem ressecar as bordas. Cubra e deixe descansar 1 minuto.', recipiente: 'Prato ou refratário de vidro, coberto.', interna: 74 },
  { slug: 'pao-reaquecer', nome: 'Pão francês (amolecido)', grupo: 'Reaquecer', potencia: [100, 100], min: [0.25, 0.5], mexer: 'Não precisa.', dica: 'Envolva em papel-toalha levemente úmido. Coma na hora: depois de esfriar, endurece.' },
  { slug: 'marmita-reaquecer', nome: 'Marmita de geladeira (1 porção, cerca de 400 g)', grupo: 'Reaquecer', potencia: [100, 100], min: [2, 4], mexer: 'Mexa ou vire na metade.', dica: 'Abra a tampa ou deixe entreaberta e espalhe a comida. Pare quando estiver bem quente por igual, inclusive no centro.', recipiente: 'Pote de vidro sem a tampa plástica fechada, ou prato de louça.', interna: 74 },
  { slug: 'marmita-descongelar', nome: 'Marmita congelada (1 porção, cerca de 400 g, descongelar)', grupo: 'Descongelar', potencia: [30, 30], min: [5, 8], mexer: 'Separe e mexa a cada 2 a 3 minutos.', dica: 'Depois de descongelar, reaqueça na potência alta até ficar bem quente no centro. Ou deixe na geladeira na noite anterior.', recipiente: 'Pote de vidro com a tampa aberta ou prato de louça.' },
  { slug: 'carne-moida-descongelar', nome: 'Carne moída (500 g, descongelar)', grupo: 'Descongelar', potencia: [30, 30], min: [8, 12], mexer: 'Vire e separe as partes já descongeladas a cada 3 minutos.', dica: 'Use a função descongelar se o seu tiver. Cozinhe logo em seguida: não volte ao freezer.', carne: true },
  { slug: 'frango-descongelar', nome: 'Frango em pedaços (500 g, descongelar)', grupo: 'Descongelar', potencia: [30, 30], min: [8, 12], mexer: 'Vire a cada 3 a 4 minutos e afaste os pedaços.', dica: 'As pontas finas descongelam primeiro: cubra-as com um pouquinho de papel-alumínio liso só se o manual permitir. Cozinhe em seguida.', carne: true },
  { slug: 'pao-descongelar', nome: 'Pão congelado (2 unidades, descongelar)', grupo: 'Descongelar', potencia: [30, 30], min: [1, 2], mexer: 'Vire na metade.', dica: 'Embrulhe em papel-toalha. Para casca crocante, finalize no forno ou na air fryer.' },
  { slug: 'bacon', nome: 'Bacon em fatias (100 g, 4 a 6 fatias)', grupo: 'Pipoca e lanches', potencia: [100, 100], min: [3, 5], mexer: 'Confira a cada 1 minuto depois de 2 minutos.', dica: 'Fatias lado a lado entre folhas de papel-toalha, num prato de louça. Fica mais crocante depois de 1 minuto fora. A gordura fica muito quente.', recipiente: 'Prato de louça ou bandeja própria para bacon, com papel-toalha por cima e por baixo.' },
  { slug: 'pipoca-pacote', nome: 'Pipoca de pacote', grupo: 'Pipoca e lanches', potencia: [100, 100], min: [2, 4], mexer: 'Não abra no meio.', dica: 'Pare quando o intervalo entre os estouros passar de 2 segundos. A tecla "pipoca" nem sempre acerta: fique por perto.' },
  { slug: 'pipoca-pipoqueira', nome: 'Pipoca de milho na pipoqueira de silicone', grupo: 'Pipoca e lanches', potencia: [100, 100], min: [3, 4], mexer: 'Não abra no meio.', dica: 'Use a quantidade de milho indicada pela pipoqueira (em geral 1/3 a 1/2 xícara). Pare quando os estouros espaçarem.', recipiente: 'Pipoqueira de silicone própria para micro-ondas.' },
  { slug: 'cuscuz', nome: 'Cuscuz de milho (1 xícara de flocão)', grupo: 'Arroz, massas e grãos', potencia: [100, 100], min: [2, 4], mexer: 'Não precisa mexer; confira a partir de 2 minutos.', dica: 'Hidrate o flocão com água e sal por 10 minutos antes. Cubra para o vapor cozinhar.', recipiente: 'Tigela de vidro com tampa ou prato por cima.' },
  { slug: 'arroz-cru', nome: 'Arroz branco cru (1 xícara + 2 de água)', grupo: 'Arroz, massas e grãos', potencia: [100, 100], min: [12, 15], mexer: 'Mexa uma vez na metade.', dica: 'Use recipiente grande (a água ferve e sobe). Deixe descansar 5 minutos tampado no fim.', recipiente: 'Refratário de vidro de pelo menos 2 litros, tampa entreaberta.' },
  { slug: 'arroz-integral', nome: 'Arroz integral cru (1 xícara + 2,5 de água)', grupo: 'Arroz, massas e grãos', potencia: [100, 100], min: [20, 25], mexer: 'Mexa a cada 7 a 8 minutos.', dica: 'Precisa de mais água e mais tempo que o branco. Descanse 5 minutos tampado no fim.', recipiente: 'Refratário de vidro de pelo menos 2 litros, tampa entreaberta.' },
  { slug: 'macarrao-cru', nome: 'Macarrão comum cru (100 g + cerca de 500 ml de água)', grupo: 'Arroz, massas e grãos', potencia: [100, 100], min: [9, 13], mexer: 'Mexa a cada 3 minutos para não grudar.', dica: 'Ponto de partida: o tempo da embalagem mais 3 a 4 minutos (a água começa fria). A água deve cobrir o macarrão com folga; use recipiente fundo para não transbordar.', recipiente: 'Tigela funda de vidro ou caçarola própria para micro-ondas, sem tampa ou com tampa entreaberta.' },
  { slug: 'miojo', nome: 'Macarrão instantâneo (1 pacote + 500 ml de água)', grupo: 'Arroz, massas e grãos', potencia: [100, 100], min: [3, 5], mexer: 'Mexa na metade para soltar.', dica: 'Recipiente fundo, para não transbordar. Tempere depois de pronto.', recipiente: 'Tigela funda de vidro ou louça.' },
  { slug: 'ovo-mexido', nome: 'Ovo mexido (2 ovos)', grupo: 'Ovos', potencia: [100, 100], min: [1.5, 2], mexer: 'Mexa a cada 30 segundos.', dica: 'Tire quando ainda estiver um pouco úmido: termina de cozinhar fora.', recipiente: 'Caneca ou tigela untada.' },
  { slug: 'omelete', nome: 'Omelete (2 ovos, na omeleteira)', grupo: 'Ovos', potencia: [100, 100], min: [1.5, 2.5], mexer: 'Não precisa.', dica: 'Fure a gema se houver gema inteira. Nunca coloque ovo com casca no micro-ondas.', recipiente: 'Omeleteira própria para micro-ondas.' },
  { slug: 'ovo-poche', nome: 'Ovo pochê (1 ovo na caneca com água)', grupo: 'Ovos', potencia: [50, 50], min: [1, 1.5], mexer: 'Confira de 15 em 15 segundos.', dica: 'Fure a gema com um palito e cubra a caneca com um pires. Risco de estourar: use potência média.', recipiente: 'Caneca com cerca de 1/2 xícara de água.' },
  { slug: 'ovo-prato', nome: 'Ovo "frito" no prato (1 ovo)', grupo: 'Ovos', potencia: [50, 50], min: [1, 1.5], mexer: 'Confira de 15 em 15 segundos.', dica: 'Unte o prato, fure a gema e cubra. Não doura como na frigideira.', recipiente: 'Prato raso de louça untado, com tampa.' },
  { slug: 'batata-inteira', nome: 'Batata inglesa média inteira', grupo: 'Legumes e batatas', potencia: [100, 100], min: [5, 8], mexer: 'Vire na metade.', dica: 'Fure com um garfo em vários pontos antes. Está pronta quando o garfo entra macio.' },
  { slug: 'batata-doce', nome: 'Batata-doce média inteira', grupo: 'Legumes e batatas', potencia: [100, 100], min: [5, 8], mexer: 'Vire na metade.', dica: 'Fure com garfo e envolva em papel-toalha úmido para não ressecar.' },
  { slug: 'legumes-vapor', nome: 'Legumes no vapor (300 g, brócolis, cenoura)', grupo: 'Legumes e batatas', potencia: [100, 100], min: [3, 5], mexer: 'Mexa na metade.', dica: 'Coloque 2 colheres (sopa) de água e tampe. Cenoura em rodelas finas leva mais tempo que brócolis.', recipiente: 'Refratário de vidro com tampa entreaberta.' },
  { slug: 'milho-espiga', nome: 'Milho verde na espiga (1 espiga)', grupo: 'Legumes e batatas', potencia: [100, 100], min: [3, 5], mexer: 'Vire na metade.', dica: 'Cozinhe com a palha, ou envolto em papel-toalha úmido sem a palha.' },
  { slug: 'pudim', nome: 'Pudim de leite condensado (1 lata, forma com furo)', grupo: 'Doces', potencia: [50, 50], min: [10, 14], mexer: 'Não abra no meio; confira a partir de 10 minutos.', dica: 'Está pronto quando as bordas estão firmes e o centro ainda treme levemente: termina de firmar ao esfriar. Passou do ponto, fica com furinhos.', recipiente: 'Forma de pudim com furo central própria para micro-ondas, coberta com tampa ou prato.' },
  { slug: 'calda-caramelo', nome: 'Calda de caramelo (1 xícara de açúcar + 3 colheres de água)', grupo: 'Doces', potencia: [100, 100], min: [3, 5], mexer: 'Não mexa; confira a cor a cada 30 segundos depois de 3 minutos.', dica: 'Tire quando ficar dourada: escurece mais fora do micro-ondas. Açúcar derretido passa de 150 °C e queima a pele: use luvas e não toque.', recipiente: 'Forma ou tigela de vidro resistente ao calor (não use plástico fino para a calda).' },
  { slug: 'bolo-caneca', nome: 'Bolo de caneca', grupo: 'Doces', potencia: [100, 100], min: [1.5, 2.5], mexer: 'Não abra no meio.', dica: 'Encha só até a metade da caneca: o bolo cresce muito. Confira a partir de 1 minuto e meio.', recipiente: 'Caneca grande de louça, sem detalhes metálicos.' },
  { slug: 'brigadeiro', nome: 'Brigadeiro (1 lata de leite condensado)', grupo: 'Doces', potencia: [100, 100], min: [4, 6], mexer: 'Mexa a cada 1 minuto.', dica: 'Use tigela bem grande: ferve e sobe. Está pronto quando desgruda do fundo ao mexer.', recipiente: 'Tigela de vidro grande (2 litros ou mais).' },
  { slug: 'leite', nome: 'Leite (1 xícara, 200 ml)', grupo: 'Derreter e aquecer líquidos', potencia: [100, 100], min: [1, 1.5], mexer: 'Mexa na metade e antes de beber.', dica: 'Pare antes de ferver para não derramar. Não aqueça mamadeira no micro-ondas: forma pontos muito quentes.' },
  { slug: 'agua', nome: 'Água (1 xícara, 200 ml)', grupo: 'Derreter e aquecer líquidos', potencia: [100, 100], min: [1.5, 2], mexer: 'Não deixe passar do tempo.', dica: 'Água aquecida demais pode "explodir" ao ser mexida (superaquecimento). Não passe do tempo e espere alguns segundos antes de tirar.' },
  { slug: 'manteiga', nome: 'Manteiga (50 g, derreter)', grupo: 'Derreter e aquecer líquidos', potencia: [50, 50], min: [0.5, 1], mexer: 'Mexa a cada 20 segundos.', dica: 'Cubra: a manteiga espirra.' },
  { slug: 'chocolate', nome: 'Chocolate (100 g, derreter)', grupo: 'Derreter e aquecer líquidos', potencia: [50, 50], min: [1.5, 2.5], mexer: 'Mexa a cada 30 segundos.', dica: 'Pare quando ainda houver pedacinhos: eles derretem ao mexer. Chocolate passa do ponto e empelota rápido.' },
  { slug: 'vapor-limpeza', nome: 'Água com limão ou vinagre (1 xícara, limpeza a vapor)', grupo: 'Limpeza', potencia: [100, 100], min: [3, 5], mexer: 'Depois, deixe a porta fechada por 5 minutos.', dica: 'Ponha um palito de madeira na tigela para evitar fervura repentina e retire com luva.', recipiente: 'Tigela de vidro própria para micro-ondas.' },
];

export const GRUPOS = [...new Set(TEMPOS.map((t) => t.grupo))];
const n = (x: number) => x.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
export const fmtFaixa = (a: [number, number], un: string) => (a[0] === a[1] ? `${n(a[0])} ${un}` : `${n(a[0])} a ${n(a[1])} ${un}`);
/** Potência em texto: "Alta (100%)", "Média (50%)", "Descongelar (30%)". */
export const fmtPot = (a: [number, number]) => {
  const p = a[0];
  const nome = p >= 90 ? 'Alta' : p >= 60 ? 'Média-alta' : p >= 40 ? 'Média' : 'Baixa / descongelar';
  return `${nome} (${p}%)`;
};
/** Minutos decimais em texto: 1,5 -> "1 min 30 s"; 0,5 -> "30 s". */
export const fmtMin = (x: number) => {
  const tot = Math.round(x * 60); const m = Math.floor(tot / 60); const s = tot % 60;
  return m ? (s ? `${m} min ${s} s` : `${m} min`) : `${s} s`;
};
export const fmtFaixaMin = (a: [number, number]) => (a[0] === a[1] ? fmtMin(a[0]) : `${fmtMin(a[0])} a ${fmtMin(a[1])}`);
