# Diretrizes editoriais — Guia de Micro-ondas

Regras para todo conteúdo novo. Atualizado em 22/12/2026.

## Escolha dos temas
- Priorize **as perguntas mais feitas no Google que o site ainda não responde**.
- Fonte das perguntas: autocomplete do Google em pt-BR
  (`https://suggestqueries.google.com/complete/search?client=firefox&hl=pt-BR&gl=br&ie=utf-8&oe=utf-8&q=<termo>`),
  com prefixos como "como", "quanto", "por que o micro-ondas", "pode colocar", "quanto tempo", "qual o melhor".
- Antes de escrever, confira no `sitemap-0.xml` e em `src/content/artigos/` se o tema já existe. Se existir um guia curto, prefira um artigo novo e aprofundado com intenção de busca diferente, com link para o guia existente.
- As variações do autocomplete viram **FAQ** do artigo (ex.: "pode colocar papel alumínio no micro-ondas electrolux").

## Tamanho e profundidade
- **1.200 a 2.500 palavras** na página (corpo + caixas de produto + FAQ), sempre que o assunto justificar. Temas simples podem ser menores; não encha linguiça.
- Estrutura: resposta curta no topo, resumo, explicação do porquê, passo a passo, tabelas, erros comuns e mitos, comparativo de produtos, FAQ.
- Tempos e potências sempre de `src/data/tempos.ts` (o mesmo valor em todas as páginas; referência: micro-ondas de 800 a 1.000 W de saída). Reaquecer até ficar bem quente por igual (cerca de 74 °C no centro). Energia: potência de consumo × horas.
- Potência nas fichas do Mercado Livre mistura consumo e saída: chame de "potência (ficha)" e não faça afirmações fortes com base nela.

## Comparativos reais e produtos de afiliado
- Todo produto citado precisa ser **conferido no dia** no Mercado Livre: disponibilidade, nota, número de avaliações e preço.
- Produto **indisponível** sai do artigo e de `src/data/produtos.json`; procure substituto com estoque.
- Comparativos mostram **preço no levantamento**, sempre como **preço de referência**. **Nunca escreva datas de preço no texto** ("Preço em 24/12", "conferido em dezembro de 2026", "no levantamento de..."): elas envelhecem o artigo. Use "Preço (referência)" nas specs e um aviso de que o preço muda e deve ser conferido no anúncio. A data real de atualização fica só no campo `atualizado`.
- Links novos saem do **Gerador de links da Central de Afiliados** (barra "Afiliados" → Compartilhar), etiqueta **duckcwb**. Só links `meli.la` contam comissão.
- Ao gerar um link novo, cadastre o produto em `src/data/produtos.json` (id, cat, título, marca, img, link, url, nota, avaliações, preço, conferido; nos micro-ondas também modelo, capacidade, potência, tipo e recursos).
- Nunca invente especificações: use só o que está no anúncio ou na ficha do fabricante, citando "segundo o anúncio" quando for o caso.

## Segurança e honestidade
- Callout de perigo sempre que houver calor, eletricidade, fumaça ou segurança de alimentos.
- Saúde: só afirmações com base em fontes confiáveis, sem promessas.
- Não prometer resultado de produto; deixar claro que o ranking cruza vendas e avaliações e que não houve teste em laboratório.
- Links de afiliado identificados ("podemos receber comissão, sem custo extra para você").

## Publicação
- `npm run build` sem erros, checagem de links internos e capa gerada (gere em uma cópia e copie só as capas novas, para não alterar as existentes).
- Atualize `docs/pauta-editorial.md` com o que foi publicado.
