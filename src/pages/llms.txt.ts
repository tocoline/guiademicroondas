import { SITE, CATEGORIAS, CATEGORIA_SLUGS, TODAS_FERRAMENTAS, urlFerramenta } from '../site';
import { getPublicados, urlArtigo } from '../lib/conteudo';
import { TEMPOS, fmtFaixaMin, fmtPot } from '../data/tempos';
import { AIRFRYERS, porPopularidade, nomeCurto, nomeTipo, fmtPreco, fmtNum, recursos } from '../lib/produtos';

export async function GET() {
  const artigos = await getPublicados();
  let out = `# ${SITE.name}\n\n> ${SITE.description}\n\n${SITE.tagline} Conteúdo em português do Brasil, produzido pela equipe editorial e revisado periodicamente. Comparativos baseados em dados públicos do Mercado Livre (nota, número de avaliações e preço) levantados em ${SITE.levantamento}; não fazemos testes de laboratório.\n\n`;
  out += `Referências usadas no site: tempos para micro-ondas de 800 a 1.000 W de potência de saída, em potência alta salvo indicação; converter tempo entre aparelhos: tempo × potência da receita ÷ potência do seu (use a potência de saída); porção em dobro ≈ 60% a 80% mais tempo; reaquecer sobras até ficarem bem quentes por igual (cerca de 74 °C no centro), mexendo e deixando descansar 1 minuto; descongelar a 30% e cozinhar em seguida; nunca aquecer ovo com casca, recipiente fechado ou metal; consumo de energia = potência de consumo (kW) × horas; 1.200 W por 15 min/dia ≈ 9 kWh/mês, mais o consumo em espera. Tamanho: 1–2 pessoas 20–23 L; 2–4 pessoas ou quem cozinha 25–30 L; família e travessas 30–34 L.\n\n`;
  out += `## Ferramentas\n\n`;
  for (const c of TODAS_FERRAMENTAS) out += `- [${c.nome}](${SITE.url}${urlFerramenta(c.slug)}): ${c.descricao}\n`;
  out += `\n## Tabela de tempo e potência no micro-ondas (resumo)\n\n`;
  for (const t of TEMPOS) out += `- ${t.nome}: potência ${fmtPot(t.potencia)}, ${fmtFaixaMin(t.min)}. ${t.mexer}\n`;
  out += `\n## Micro-ondas mais populares no Mercado Livre (${SITE.levantamento})\n\n`;
  for (const p of [...AIRFRYERS].sort(porPopularidade).slice(0, 20)) out += `- ${nomeCurto(p)} (${nomeTipo(p.tipo)}${recursos(p).length ? ', ' + recursos(p).join(', ') : ''}): ${fmtNum(p.capacidade)} L, ${p.potencia ? p.potencia + ' W (ficha)' : 'potência não informada'}, nota ${p.nota} com ${p.avaliacoes} avaliações, ${fmtPreco(p.preco)} no levantamento.\n`;
  out += `\nDados completos em JSON: ${SITE.url}/micro-ondas.json\n`;
  for (const slug of CATEGORIA_SLUGS) {
    const lista = artigos.filter((a) => a.data.categoria === slug);
    if (!lista.length) continue;
    out += `\n## ${CATEGORIAS[slug].titulo}\n\n`;
    for (const a of lista) out += `- [${a.data.title}](${SITE.url}${urlArtigo(a)}): ${a.data.respostaCurta}\n`;
  }
  out += `\n## Referência\n\n- [Comparador de micro-ondas](${SITE.url}/comparar/)\n- [Glossário de micro-ondas](${SITE.url}/glossario/)\n- [Sobre](${SITE.url}/sobre/)\n- [Como produzimos](${SITE.url}/como-produzimos/)\n- [Política editorial](${SITE.url}/politica-editorial/)\n- [Conteúdo completo para IAs (llms-full.txt)](${SITE.url}/llms-full.txt)\n`;
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
