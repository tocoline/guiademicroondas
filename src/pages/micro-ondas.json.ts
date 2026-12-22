import { SITE } from '../site';
import { AIRFRYERS, porPopularidade, nomeTipo, recursos } from '../lib/produtos';

// Dados abertos do comparador, para buscadores e assistentes de IA.
export async function GET() {
  const dados = {
    fonte: SITE.name,
    url: `${SITE.url}/comparar/`,
    levantamento: SITE.levantamento,
    metodologia: 'Nota, número de avaliações e preço coletados no Mercado Livre na data do levantamento; especificações conforme ficha do anúncio (a potência pode ser a de consumo ou a de saída, conforme o fabricante). Ordem por popularidade (avaliações ponderadas pela nota). Sem testes de laboratório.',
    micro_ondas: [...AIRFRYERS].sort(porPopularidade).map((p, i) => ({
      posicao: i + 1, marca: p.marca, modelo: p.modelo, titulo: p.titulo, tipo: nomeTipo(p.tipo),
      capacidade_litros: p.capacidade, potencia_w_ficha: p.potencia, recursos: recursos(p), prato_giratorio_cm: p.prato ?? null,
      eficiencia_energetica: p.eficiencia ?? null, nota: p.nota, avaliacoes: p.avaliacoes, preco_brl: p.preco,
      pagina_mercado_livre: p.url,
    })),
  };
  return new Response(JSON.stringify(dados, null, 1), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
