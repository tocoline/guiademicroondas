// Glossário de termos de micro-ondas (página /glossario/ e JSON-LD DefinedTermSet).
export type Termo = { termo: string; def: string; link?: string };
export const slugTermo = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const GLOSSARIO: Termo[] = [
  { termo: 'Micro-ondas', def: 'Eletrodoméstico que aquece os alimentos com ondas eletromagnéticas que fazem as moléculas de água vibrar e gerar calor. Aquece rápido, mas não doura nem deixa crocante (a não ser modelos com grill ou função air fryer).', link: '/comparativos/melhor-micro-ondas-2027/' },
  { termo: 'Magnetron', def: 'Peça que gera as micro-ondas dentro do aparelho. Trabalha com alta tensão: por isso o micro-ondas nunca deve ser aberto em casa, mesmo desligado.', link: '/problemas/micro-ondas-nao-esquenta/' },
  { termo: 'Potência de saída', def: 'Energia que realmente chega à comida, em watts (W). É o número que importa para receitas e tempos. Costuma ser de 60% a 75% da potência de consumo.', link: '/tempo-e-potencia/potencia-do-micro-ondas/' },
  { termo: 'Potência de consumo', def: 'Energia que o aparelho puxa da tomada, em watts (W). É a usada para calcular a conta de luz e aparece na etiqueta.', link: '/dicas/quanto-gasta-um-micro-ondas/' },
  { termo: 'Níveis de potência', def: 'Ajuste (em geral de 10% a 100%) que faz o magnetron ligar e desligar em ciclos. Potência média ou baixa aquece mais devagar e por igual: ideal para descongelar, derreter e cozinhar alimentos delicados.', link: '/tempo-e-potencia/potencia-do-micro-ondas/' },
  { termo: 'Inverter', def: 'Tecnologia que regula a potência de forma contínua, em vez de ligar e desligar o magnetron. Aquece de modo mais uniforme em potências baixas.' },
  { termo: 'Prato giratório', def: 'Prato de vidro que gira sobre um anel com rodinhas para distribuir o aquecimento. Seu diâmetro define o tamanho máximo dos pratos e travessas.', link: '/problemas/prato-do-micro-ondas-nao-gira/' },
  { termo: 'Grill', def: 'Resistência no teto do micro-ondas que doura e gratina, como um forno. Usada sozinha ou combinada com as micro-ondas.', link: '/comparativos/micro-ondas-com-air-fryer-vale-a-pena/' },
  { termo: 'Função air fryer', def: 'Recurso de alguns micro-ondas combinados que circula ar quente com ventilador, como uma airfryer, para deixar alimentos crocantes.', link: '/comparativos/micro-ondas-com-air-fryer-vale-a-pena/' },
  { termo: 'Descongelamento por peso', def: 'Função que calcula sozinha o tempo e a potência de descongelamento a partir do tipo de alimento e do peso informado.', link: '/tempo-e-potencia/tabela-de-tempo-no-micro-ondas/' },
  { termo: 'Tira odor', def: 'Programa que liga o ventilador (e, em alguns modelos, aquece levemente) para ajudar a eliminar cheiros da cavidade.', link: '/limpeza/como-limpar-micro-ondas/' },
  { termo: 'Limpa fácil', def: 'Revestimento interno ou pintura que facilita tirar respingos com um pano úmido.', link: '/limpeza/como-limpar-micro-ondas/' },
  { termo: 'Micro-ondas de embutir', def: 'Modelo feito para ficar dentro de um nicho de armário planejado, com ventilação e medidas próprias indicadas pelo fabricante.', link: '/comparativos/melhor-micro-ondas-de-embutir/' },
  { termo: 'Superaquecimento da água', def: 'Fenômeno em que a água passa de 100 °C sem formar bolhas e ferve de repente ao ser mexida, podendo queimar. Evite aquecer água por tempo demais.', link: '/guia-de-alimentos/o-que-nao-pode-colocar-no-micro-ondas/' },
  { termo: 'Faísca (arco elétrico)', def: 'Clarão com estalo causado por metal, bordas douradas, papel-alumínio amassado ou sujeira queimada na tampa da guia de ondas. Desligue na hora.', link: '/problemas/micro-ondas-soltando-faisca/' },
  { termo: 'Guia de ondas (mica)', def: 'Placa, geralmente de mica, na parede interna que protege a saída das micro-ondas. Gordura acumulada nela pode causar faísca.', link: '/problemas/micro-ondas-soltando-faisca/' },
  { termo: 'Selo Procel / eficiência energética', def: 'Classificação do Inmetro que indica a eficiência do aparelho (A é a mais eficiente). Aparece na etiqueta e na ficha técnica.', link: '/dicas/quanto-gasta-um-micro-ondas/' },
];
