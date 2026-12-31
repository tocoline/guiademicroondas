/**
 * Gera as capas ilustradas dos artigos (1200x675 WebP), a imagem padrão de compartilhamento (og-default.png, 1200x630)
 * e o logo (logo.png, 512x512).
 * Uso: NODE_PATH=$(npm root -g) node scripts/gerar-capas.cjs [slug ...]   (precisa de playwright e python3 com Pillow)
 * Sem argumentos, gera todas. Com slugs, só as indicadas. Substitua por fotos reais em public/img/capas/<slug>.webp quando tiver.
 */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'public/img/capas');
fs.mkdirSync(OUT, { recursive: true });

const NOMES = {
  comparativos: 'Comparativo', 'marcas-e-modelos': 'Marcas e modelos', 'tempo-e-potencia': 'Tempo e potência', receitas: 'Receita',
  'guia-de-alimentos': 'Pode ou não pode', acessorios: 'Acessórios', limpeza: 'Limpeza', problemas: 'Problemas e soluções', dicas: 'Dicas',
};
const COR = {
  comparativos: '#FACC15', 'marcas-e-modelos': '#38BDF8', 'tempo-e-potencia': '#5EE0A0', receitas: '#FDBA74', 'guia-de-alimentos': '#22C55E',
  acessorios: '#C4B5FD', limpeza: '#7DD3FC', problemas: '#F87171', dicas: '#FDE047',
};

// Micro-ondas de bancada (x, y = canto superior esquerdo, s = escala). conteudo = SVG desenhado dentro da porta (coordenadas locais).
const mo = (x, y, s = 1, visor = '1:30', conteudo = '', embutir = false) => `<g transform="translate(${x} ${y}) scale(${s})">
  ${embutir ? '<rect x="-40" y="-40" width="740" height="500" rx="10" fill="#6B4F3A"/><rect x="-20" y="-20" width="700" height="460" rx="6" fill="#4A3628"/>' : '<ellipse cx="330" cy="430" rx="360" ry="22" fill="#000" opacity=".35"/>'}
  <rect x="0" y="0" width="660" height="420" rx="28" fill="url(#corpo)"/>
  <rect x="30" y="30" width="440" height="360" rx="16" fill="#1B2733"/>
  <rect x="50" y="50" width="400" height="320" rx="10" fill="url(#luz)"/>
  <ellipse cx="250" cy="335" rx="160" ry="22" fill="#E5E9EE" opacity=".85"/>
  ${conteudo}
  <rect x="490" y="30" width="146" height="360" rx="12" fill="#D3DCE5"/>
  <rect x="505" y="48" width="116" height="56" rx="8" fill="#0E1620"/>
  <text x="563" y="88" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="32" font-weight="700" fill="#5EE0A0">${visor}</text>
  ${Array.from({ length: 9 }, (_, i) => `<rect x="${508 + (i % 3) * 38}" y="${124 + Math.floor(i / 3) * 42}" width="30" height="30" rx="6" fill="#B5C2CF"/>`).join('')}
  <rect x="508" y="254" width="106" height="36" rx="8" fill="#1D6FE0"/>
  <rect x="505" y="310" width="116" height="60" rx="10" fill="#C3CDD8"/>
</g>`;
const tigela = (x, y, cor = '#E8B45A', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 0 Q0 90 110 0 Z" fill="#F7F3EE"/><path d="M-110 0 Q0 -26 110 0" fill="${cor}"/></g>`;
const vapor = (x, y) => `<g fill="none" stroke="#FFF4DE" stroke-width="10" stroke-linecap="round" opacity=".8">${[0, 1, 2].map((i) => `<path d="M${x + i * 40} ${y} c -16 -26 16 -44 0 -70 s 16 -44 0 -70"/>`).join('')}</g>`;
const pipocas = (x, y, n = 12) => Array.from({ length: n }, (_, i) => `<circle cx="${x + (i % 6) * 34 + (i > 5 ? 17 : 0)}" cy="${y - (i > 5 ? 26 : 0) - (i % 2) * 8}" r="${18 + (i % 3) * 3}" fill="#FFF6E0" stroke="#F2D9A6" stroke-width="3"/>`).join('');
const ovo = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="70" ry="52" fill="#fff"/><circle cx="6" cy="-4" r="26" fill="#FBBF24"/></g>`;
const relogio = (x, y) => `<g transform="translate(${x} ${y})"><circle r="95" fill="#F0F7FF"/><circle r="95" fill="none" stroke="#38BDF8" stroke-width="14"/><path d="M0 0 V-58 M0 0 L42 24" stroke="#0E2236" stroke-width="12" stroke-linecap="round"/><circle r="10" fill="#0E2236"/></g>`;
const placa = (x, y, ok) => `<g transform="translate(${x} ${y})"><circle r="70" fill="${ok ? '#22C55E' : '#EF4444'}"/>${ok ? '<path d="M-30 0 l20 22 l42 -46" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M-26 -26 l52 52 M26 -26 l-52 52" stroke="#fff" stroke-width="16" stroke-linecap="round"/>'}</g>`;
const esponja = (x, y) => `<g transform="translate(${x} ${y}) rotate(-12)"><rect width="190" height="80" rx="16" fill="#FACC15"/><rect y="56" width="190" height="34" rx="12" fill="#22C55E"/></g>${[[x - 30, y - 50, 26], [x + 40, y - 90, 18], [x + 150, y - 60, 30], [x + 210, y - 120, 16]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#E0F2FE" opacity=".85" stroke="#fff" stroke-width="3"/>`).join('')}`;
const raio = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M20 -120 L-60 20 H0 L-20 120 L60 -20 H0 Z" fill="#FACC15" stroke="#FFF7ED" stroke-width="8" stroke-linejoin="round"/></g>`;
const coracao = (x, y) => `<g transform="translate(${x} ${y}) scale(1.4)"><path d="M0 30 C -60 -10 -50 -70 0 -40 C 50 -70 60 -10 0 30 Z" fill="#EF4444"/></g>`;
const trofeu = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-70 -110 H70 V-50 Q70 10 0 20 Q-70 10 -70 -50 Z" fill="#FACC15"/><path d="M-70 -90 q-50 0 -40 40 q10 30 40 30 M70 -90 q50 0 40 40 q-10 30 -40 30" stroke="#FACC15" stroke-width="12" fill="none"/><rect x="-14" y="20" width="28" height="40" fill="#FACC15"/><rect x="-60" y="58" width="120" height="26" rx="8" fill="#B45309"/></g>`;
const pote = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="-40" width="180" height="100" rx="18" fill="#DBEAFE" opacity=".85" stroke="#fff" stroke-width="5"/><rect x="-98" y="-58" width="196" height="26" rx="10" fill="#1D6FE0"/></g>`;
const marmitaAl = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-120 -30 H120 L100 50 H-100 Z" fill="#D1D5DB" stroke="#9CA3AF" stroke-width="6"/><path d="M-130 -40 H130" stroke="#E5E7EB" stroke-width="12" stroke-linecap="round"/></g>`;
const isopor = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-120" y="-30" width="240" height="90" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="5"/><path d="M-120 -30 L-100 -80 H100 L120 -30" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="5"/></g>`;
const plastico = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-100" y="-40" width="200" height="100" rx="14" fill="#FDE68A" opacity=".75" stroke="#F59E0B" stroke-width="5"/><rect x="-108" y="-58" width="216" height="24" rx="8" fill="#F97316"/></g>`;
const omeleteira = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="110" ry="40" fill="#F472B6"/><ellipse rx="80" ry="24" fill="#FDE68A"/></g>`;
const pipoqueira = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-70 -60 L70 -60 L90 70 L-90 70 Z" fill="#EF4444"/>${pipocas(-80, -70, 8)}</g>`;
const tampa = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-130 30 Q0 -120 130 30 Z" fill="#BFDBFE" opacity=".75" stroke="#fff" stroke-width="5"/><rect x="-20" y="-64" width="40" height="18" rx="9" fill="#1D6FE0"/></g>`;
const lampada = (x, y) => `<g transform="translate(${x} ${y})"><circle r="70" fill="#FDE047"/><rect x="-30" y="60" width="60" height="40" rx="8" fill="#94A3B8"/></g>`;

function arte(slug, cat) {
  const s = slug;
  const T = tigela(250, 320);
  const M = (visor = '1:30', dentro = T) => mo(800, 380, 0.85, visor, dentro);   // micro-ondas padrão (x 800–1361)
  const P = (visor = '0:00', dentro = '') => mo(760, 420, 0.75, visor, dentro); // menor, com objeto à direita (x 760–1255)
  if (s === 'micro-ondas-em-cima-da-geladeira') return `<g><rect x="1040" y="330" width="330" height="478" rx="22" fill="#E2E8F0"/><rect x="1040" y="330" width="330" height="478" rx="22" fill="none" stroke="#94A3B8" stroke-width="6"/><path d="M1040 500 H1370" stroke="#94A3B8" stroke-width="6"/><rect x="1330" y="380" width="14" height="80" rx="7" fill="#94A3B8"/><rect x="1330" y="540" width="14" height="110" rx="7" fill="#94A3B8"/></g>` + mo(1060, 175, 0.44, '1:30', T) + `<g fill="none" stroke="#F87171" stroke-width="10" stroke-linecap="round" opacity=".9"><path d="M1010 230 c-20 -20 -20 -40 0 -60"/><path d="M1400 230 c20 -20 20 -40 0 -60"/></g>` + placa(860, 330, false).replace('r="70"', 'r="62"');
  if (s === 'tomada-para-micro-ondas') return P('', '') + `<g transform="translate(1440 620)"><rect x="-95" y="-95" width="190" height="190" rx="36" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="6"/><circle r="66" fill="#E2E8F0"/><circle cx="-26" cy="-8" r="11" fill="#334155"/><circle cx="26" cy="-8" r="11" fill="#334155"/><circle cx="0" cy="28" r="11" fill="#334155"/></g><g transform="translate(1470 300)"><rect x="-50" y="-40" width="100" height="90" rx="18" fill="#E5E7EB"/><rect x="-30" y="-92" width="16" height="56" rx="6" fill="#9CA3AF"/><rect x="14" y="-92" width="16" height="56" rx="6" fill="#9CA3AF"/><rect x="-8" y="-82" width="16" height="46" rx="6" fill="#9CA3AF"/><path d="M0 50 q0 50 -50 70" stroke="#E5E7EB" stroke-width="16" fill="none" stroke-linecap="round"/><text x="0" y="22" text-anchor="middle" font-family="Inter,Arial" font-size="34" font-weight="900" fill="#0E2236">20A</text></g>`;
  if (s === 'micro-ondas-queimando-fusivel') return M('', '') + `<g transform="translate(1400 250) rotate(-20)"><rect x="-120" y="-34" width="240" height="68" rx="34" fill="#BAE6FD" opacity=".55" stroke="#F8FAFC" stroke-width="6"/><rect x="-140" y="-38" width="50" height="76" rx="10" fill="#CBD5E1"/><rect x="90" y="-38" width="50" height="76" rx="10" fill="#CBD5E1"/><path d="M-90 0 q20 -18 40 0 q10 10 20 -6 M30 4 q16 -16 26 2 q14 16 34 -6" stroke="#475569" stroke-width="7" fill="none" stroke-linecap="round"/></g>` + raio(1500, 150, 0.5);
  if (s === 'vale-a-pena-consertar-micro-ondas') return M('Err', '') + `<g transform="translate(1460 270) rotate(40)"><rect x="-16" y="-20" width="32" height="200" rx="14" fill="#94A3B8"/><path d="M-62 -80 a62 62 0 1 0 124 0 l-30 0 l0 30 l-64 0 l0 -30 Z" fill="#CBD5E1"/></g><g transform="translate(1500 500)"><circle r="54" fill="#22C55E"/><text y="20" text-anchor="middle" font-family="Inter,Arial" font-size="56" font-weight="900" fill="#fff">?</text></g>`;
  if (s === 'micro-ondas-apitando') return M('BIP') + `<g transform="translate(1440 250)" fill="none" stroke="#FACC15" stroke-width="14" stroke-linecap="round"><path d="M-40 -50 q30 50 0 100"/><path d="M0 -80 q50 80 0 160"/><path d="M40 -110 q70 110 0 220"/></g><g font-family="Inter,Arial" font-weight="900" fill="#FDE047"><text x="1515" y="210" font-size="40">bip</text><text x="1515" y="330" font-size="34">bip</text></g>`;
  if (s === 'como-usar-micro-ondas-pela-primeira-vez') return P('1:00', `<g transform="translate(250 300)"><path d="M-50 -60 H50 L40 30 H-40 Z" fill="#F8FAFC"/><path d="M50 -40 q40 0 34 30 q-6 24 -40 22" stroke="#F8FAFC" stroke-width="12" fill="none"/><ellipse cy="-60" rx="50" ry="10" fill="#BAE6FD"/></g>`) + `<g transform="translate(1440 620)"><rect x="-110" y="-150" width="220" height="290" rx="18" fill="#F8FAFC"/><rect x="-80" y="-110" width="160" height="16" rx="8" fill="#38BDF8"/>${[0, 1, 2, 3].map((i) => `<path d="M-74 ${-56 + i * 50} l14 16 l28 -30" stroke="#22C55E" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="-14" y="${-62 + i * 50}" width="90" height="14" rx="7" fill="#CBD5E1"/>`).join('')}</g>`;
  if (s === 'derreter-chocolate-no-micro-ondas') return M('50%', tigela(250, 320, '#5B3A29') + `<g fill="#3F2417">${[[200, 300], [240, 296], [285, 302]].map(([a, b]) => `<rect x="${a}" y="${b}" width="26" height="16" rx="4" transform="rotate(-14 ${a} ${b})"/>`).join('')}</g>`) + `<g transform="translate(1470 250) rotate(-16)"><rect x="-90" y="-60" width="180" height="120" rx="10" fill="#5B3A29"/>${[0, 1, 2].map((i) => [0, 1].map((j) => `<rect x="${-80 + i * 56}" y="${-50 + j * 54}" width="48" height="46" rx="6" fill="#7C4A2D"/>`).join('')).join('')}<path d="M-90 30 q30 40 10 80" stroke="#5B3A29" stroke-width="22" fill="none" stroke-linecap="round"/></g>`;
  if (s === 'esquentar-agua-no-micro-ondas') return P('2:00', `<g transform="translate(250 300)"><path d="M-55 -70 H55 L45 30 H-45 Z" fill="#F8FAFC"/><path d="M55 -50 q44 0 38 32 q-6 26 -44 24" stroke="#F8FAFC" stroke-width="12" fill="none"/><ellipse cy="-70" rx="55" ry="11" fill="#7DD3FC"/></g>`) + `<g transform="translate(1430 700)"><path d="M-80 -90 H80 L66 80 H-66 Z" fill="#F8FAFC"/><path d="M80 -60 q60 0 52 46 q-8 36 -60 32" stroke="#F8FAFC" stroke-width="16" fill="none"/><ellipse cy="-90" rx="80" ry="16" fill="#38BDF8"/></g>` + `<g fill="#7DD3FC">${[[1380, 560, 14], [1430, 520, 18], [1490, 545, 12], [1410, 470, 10], [1470, 480, 15]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}</g>` + `<g transform="translate(1520 260)"><path d="M0 -70 L66 50 H-66 Z" fill="#FACC15" stroke="#FFF7ED" stroke-width="6" stroke-linejoin="round"/><rect x="-7" y="-28" width="14" height="46" rx="6" fill="#0E1620"/><circle cy="34" r="8" fill="#0E1620"/></g>`;
  if (s === 'micro-ondas-mata-bacterias') return M('2:00', T + `<path d="M140 320 Q250 160 360 320 Z" fill="#BFDBFE" opacity=".55" stroke="#fff" stroke-width="5"/><rect x="235" y="222" width="30" height="14" rx="7" fill="#1D6FE0"/>`) + `<g transform="translate(1470 300) rotate(30)"><rect x="-40" y="-110" width="80" height="120" rx="16" fill="#F8FAFC"/><rect x="-28" y="-94" width="56" height="34" rx="6" fill="#0E1620"/><text x="0" y="-68" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="24" font-weight="700" fill="#5EE0A0">74°</text><rect x="-6" y="10" width="12" height="190" rx="6" fill="#CBD5E1"/></g>`;
  if (s === 'suporte-para-micro-ondas') return `<rect x="760" y="120" width="40" height="688" fill="#1E3A52"/><g fill="#94A3B8"><rect x="800" y="560" width="620" height="22" rx="6"/><path d="M800 582 L1000 760 L1020 740 L830 582 Z"/><rect x="800" y="560" width="22" height="220" rx="6"/></g>` + mo(840, 210, 0.82, '1:30', T).replace('<ellipse cx="330" cy="430" rx="360" ry="22" fill="#000" opacity=".35"/>', '') + `<g fill="#334155">${[[820, 590], [820, 740]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="9"/>`).join('')}</g>`;
  if (s === 'micro-ondas-inverter-vale-a-pena') return M('50%') + `<g transform="translate(1330 150)" fill="none" stroke-width="12" stroke-linecap="round"><path d="M0 60 h40 v-80 h40 v80 h40 v-80 h40 v80 h40" stroke="#94A3B8"/><path d="M0 170 C 40 130, 80 130, 120 170 S 200 210, 240 170" stroke="#5EE0A0"/></g>`;
  if (s === 'micro-ondas-medidas') return M('') + `<g stroke="#38BDF8" stroke-width="8" fill="#38BDF8"><path d="M800 330 H1361" /><path d="M800 315 v30 M1361 315 v30"/><path d="M1400 380 V737"/><path d="M1385 380 h30 M1385 737 h30"/></g><text x="1080" y="310" text-anchor="middle" font-family="Inter,Arial" font-size="40" font-weight="800" fill="#7DD3FC">45 cm</text><text x="1430" y="570" font-family="Inter,Arial" font-size="40" font-weight="800" fill="#7DD3FC">26</text>`;
  if (s === 'micro-ondas-desligando-sozinho') return M('', '') + `<g transform="translate(1460 260)"><rect x="-18" y="-90" width="36" height="140" rx="18" fill="#F8FAFC"/><circle cy="70" r="40" fill="#EF4444"/><rect x="-8" y="-40" width="16" height="110" fill="#EF4444"/></g>`;
  if (s === 'beterraba-no-micro-ondas') return M('8:00', `<rect x="120" y="270" width="260" height="70" rx="16" fill="#DBEAFE" opacity=".9" stroke="#fff" stroke-width="5"/>${[[195, 268], [300, 268]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="44" fill="#9F1239"/><path d="M${a} ${b - 44} q-6 -30 -20 -40 M${a} ${b - 44} q10 -30 26 -36" stroke="#4D7C0F" stroke-width="8" fill="none"/>`).join('')}`) + vapor(990, 560);
  if (s === 'milho-no-micro-ondas') return M('4:00', `<ellipse cx="250" cy="320" rx="170" ry="30" fill="#F8FAFC"/><g transform="translate(250 290) rotate(-8)"><ellipse rx="130" ry="34" fill="#FACC15"/>${Array.from({ length: 10 }, (_, i) => `<line x1="${-110 + i * 24}" y1="-30" x2="${-110 + i * 24}" y2="30" stroke="#EAB308" stroke-width="4"/>`).join('')}<path d="M110 -20 q60 -10 70 30 q-40 10 -70 -10" fill="#84CC16"/></g>`);
  if (s === 'feijao-no-micro-ondas') return M('2:00', tigela(250, 320, '#5B3A29') + `${[[200, 312], [240, 308], [285, 314], [320, 310]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="10" ry="6" fill="#3F2417"/>`).join('')}`) + vapor(990, 560);
  if (s === 'mamadeira-no-micro-ondas') return P('', '') + `<g transform="translate(1400 600)"><rect x="-55" y="-60" width="110" height="200" rx="26" fill="#F8FAFC" opacity=".9" stroke="#CBD5E1" stroke-width="5"/><rect x="-55" y="40" width="110" height="100" rx="20" fill="#FEF3C7"/><rect x="-62" y="-90" width="124" height="36" rx="10" fill="#38BDF8"/><path d="M-26 -90 Q0 -170 26 -90 Z" fill="#FCD34D"/></g>` + placa(1540, 300, false).replace('r="70"', 'r="52"');
  if (s === 'pode-colocar-silicone-no-micro-ondas') return P() + `<g transform="translate(1400 700)"><path d="M-120 -40 H120 L100 50 H-100 Z" fill="#EF4444"/><ellipse cy="-40" rx="120" ry="22" fill="#F87171"/><ellipse cy="-40" rx="34" ry="8" fill="#0E2236"/></g>` + placa(1460, 260, true);
  if (s === 'bolo-no-micro-ondas') return M('7:00', `<path d="M140 330 L160 230 H340 L360 330 Z" fill="#5B3A29"/><ellipse cx="250" cy="230" rx="90" ry="18" fill="#7C4A2D"/><ellipse cx="250" cy="230" rx="24" ry="6" fill="#2A1A10"/><path d="M175 232 q10 26 20 0 q10 30 20 0 q10 22 20 0 M265 232 q10 26 20 0 q10 30 20 0" fill="#3B2314"/>`);
  if (s === 'micro-ondas-enferrujado') return M('Err', `${[[120, 110, 16], [180, 160, 10], [380, 120, 20], [340, 200, 12], [90, 230, 14], [420, 260, 9]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#B45309" opacity=".9"/><circle cx="${a + 4}" cy="${b + 3}" r="${r * 0.5}" fill="#7C2D12"/>`).join('')}`) + placa(1460, 260, false);
  if (s === 'micro-ondas-com-cheiro-de-queimado') return M('', tigela(250, 320, '#3F2A1E')) + `<g fill="#94A3B8" opacity=".75">${[[1000, 330, 46], [1060, 270, 58], [1140, 220, 70], [1240, 190, 60]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}</g>` + placa(1470, 300, false).replace('r="70"', 'r="56"');
  if (s === 'pao-de-queijo-no-micro-ondas') return M('0:30', `<ellipse cx="250" cy="320" rx="170" ry="30" fill="#F8FAFC"/>${[[180, 292], [250, 282], [320, 292], [215, 262], [285, 262]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="34" fill="#F2C46A" stroke="#D99A2B" stroke-width="5"/>`).join('')}`);
  if (s === 'frango-no-micro-ondas') return M('10:00', `<rect x="120" y="270" width="260" height="70" rx="16" fill="#DBEAFE" opacity=".9" stroke="#fff" stroke-width="5"/>${[[170, 280], [240, 274], [310, 280]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="38" ry="20" fill="#F5E1C8" stroke="#E8C9A0" stroke-width="4"/>`).join('')}`) + vapor(990, 560);
  if (s === 'abobora-no-micro-ondas') return P('7:00', tigela(250, 320, '#F59E0B')) + `<g transform="translate(1420 690)"><ellipse rx="130" ry="95" fill="#F97316"/><path d="M-60 -85 Q-80 0 -60 85 M0 -95 V95 M60 -85 Q80 0 60 85" stroke="#C2410C" stroke-width="8" fill="none"/><rect x="-10" y="-125" width="20" height="40" rx="6" fill="#4D7C0F"/></g>`;
  if (s === 'pode-colocar-porcelana-no-micro-ondas') return P() + `<g transform="translate(1400 720)"><ellipse rx="140" ry="30" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="4"/><path d="M-60 -10 L-50 -110 H50 L60 -10 Z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="4"/><path d="M58 -90 q50 0 40 40 q-8 26 -44 26" stroke="#F8FAFC" stroke-width="14" fill="none"/></g>` + placa(1460, 260, true);
  if (s === 'pode-colocar-papel-no-micro-ondas') return P() + `<g transform="translate(1420 620)"><rect x="-70" y="-120" width="140" height="220" rx="16" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="4"/><ellipse cy="-120" rx="70" ry="22" fill="#E2E8F0"/><ellipse cy="-120" rx="24" ry="8" fill="#94A3B8"/><path d="M70 60 h70 v60 h-70" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="4"/></g>` + `<g transform="translate(1530 260)"><circle r="56" fill="#FACC15"/><text y="22" text-anchor="middle" font-family="Inter,Arial" font-size="68" font-weight="900" fill="#0E1620">?</text></g>`;
  if (s === 'micro-ondas-barato-e-bom') return M('R$') + `<g transform="translate(1420 260) rotate(18)"><path d="M-80 -60 H60 L110 0 L60 60 H-80 Z" fill="#22C55E"/><circle cx="-50" cy="0" r="12" fill="#0E2236"/><text x="20" y="18" text-anchor="middle" font-family="Inter,Arial" font-size="52" font-weight="900" fill="#fff">R$</text></g>`;
  if (s === 'micro-ondas-nao-liga') return M('', '') + `<g transform="translate(1440 260)"><rect x="-40" y="-30" width="80" height="90" rx="14" fill="#E5E7EB"/><rect x="-24" y="-80" width="14" height="56" rx="5" fill="#9CA3AF"/><rect x="10" y="-80" width="14" height="56" rx="5" fill="#9CA3AF"/><path d="M0 60 q0 60 -60 90 q-60 30 -40 90" stroke="#E5E7EB" stroke-width="14" fill="none" stroke-linecap="round"/></g>` + placa(1560, 420, false).replace('r="70"', 'r="46"');
  if (s === 'macarrao-no-micro-ondas') return M('10:00', tigela(250, 320, '#FBBF24') + `<g fill="none" stroke="#F59E0B" stroke-width="7" stroke-linecap="round">${[0, 1, 2, 3, 4].map((i) => `<path d="M${170 + i * 40} 318 q10 -30 20 0 t20 0"/>`).join('')}</g>`) + vapor(990, 560);
  if (s === 'pudim-no-micro-ondas') return M('12:00', `<path d="M160 330 L185 240 H315 L340 330 Z" fill="#F6C46A"/><path d="M185 240 H315 L305 262 Q250 280 195 262 Z" fill="#8B4513"/><ellipse cx="250" cy="240" rx="26" ry="8" fill="#2A1A10"/>`);
  if (s === 'bacon-no-micro-ondas') return M('3:00', `<ellipse cx="250" cy="320" rx="170" ry="30" fill="#F8FAFC"/>${[0, 1, 2].map((i) => `<path d="M${130 + i * 80} 312 q20 -24 40 0 t40 0" stroke="#B91C1C" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M${130 + i * 80} 312 q20 -24 40 0 t40 0" stroke="#FCA5A5" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}`);
  if (s === 'como-esquentar-marmita-no-micro-ondas') return P('2:00') + pote(1420, 720, 0.9) + relogio(1460, 260);
  if (s === 'micro-ondas-com-grill-vale-a-pena') return M('GRILL', T + `<path d="M80 80 ${Array.from({ length: 9 }, (_, i) => `L${110 + i * 36} ${i % 2 ? 80 : 104}`).join(' ')}" stroke="#EF4444" stroke-width="10" fill="none" stroke-linejoin="round"/><g fill="#FDBA74" opacity=".55">${[0, 1, 2, 3].map((i) => `<rect x="${140 + i * 70}" y="120" width="10" height="${110 - i * 10}" rx="5"/>`).join('')}</g>`) + trofeu(1450, 250);
  if (['micro-ondas-philco-ou-mondial', 'micro-ondas-philco-ou-britania', 'micro-ondas-brastemp-ou-consul'].includes(s)) return mo(730, 480, 0.58, '1:00', T) + mo(1150, 480, 0.58, '2:00', T) + `<g transform="translate(1135 330)"><circle r="70" fill="#FACC15"/><text y="22" text-anchor="middle" font-family="Inter,Arial" font-size="60" font-weight="900" fill="#0E1620">ou</text></g>`;
  if (s === 'melhor-marca-de-micro-ondas') return mo(730, 600, 0.42, '1:00') + mo(1000, 520, 0.5, '2:00') + mo(1285, 600, 0.42, '3:00') + trofeu(1250, 250);
  if (['micro-ondas-panasonic-e-bom', 'micro-ondas-philco-e-bom', 'micro-ondas-lg-e-bom', 'micro-ondas-midea-e-bom', 'micro-ondas-consul-e-bom', 'micro-ondas-mondial-e-bom', 'micro-ondas-britania-e-bom'].includes(s)) return M(s.includes('mondial') ? '34L' : s.includes('britania') ? '33L' : s.includes('panasonic') ? '21L' : s.includes('philco') ? '42L' : s.includes('lg') ? '30L' : s.includes('consul') ? '32L' : '35L') + placa(1460, 260, true);
  if (s === 'micro-ondas-embutido-no-armario') return `<rect x="770" y="190" width="780" height="555" rx="14" fill="#A16207"/><rect x="785" y="225" width="735" height="505" rx="8" fill="#0B1824"/>` + mo(800, 340, 0.85, '1:30', T) + `<g stroke="#38BDF8" stroke-width="12" stroke-linecap="round" fill="none"><path d="M1160 310 v-60 m-22 22 l22 -22 l22 22"/><path d="M1400 520 h60 m-22 -22 l22 22 l-22 22"/></g>`;
  if (s.includes('ou-air-fryer') || s.includes('com-air-fryer')) return mo(760, 420, 0.75, 'AIR') + `<g transform="translate(1290 470) scale(.6)"><path d="M10 90 Q10 20 90 15 L350 15 Q430 20 430 90 L440 520 Q440 548 410 548 L30 548 Q0 548 0 520 Z" fill="#2B3440"/><rect x="85" y="45" width="270" height="105" rx="26" fill="#0E1620"/><text x="220" y="115" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="46" font-weight="700" fill="#FF8A3D">200°</text></g>`;
  if (s.includes('embutir')) return mo(840, 360, 0.85, '1:30', T, true) + trofeu(1440, 230);
  if (cat === 'comparativos' || cat === 'marcas-e-modelos') return M() + trofeu(1450, 250);
  if (s.includes('vidro')) return P() + pote(1420, 720, 0.9) + placa(1460, 260, true);
  if (s.includes('bolo')) return M('2:00', `<rect x="200" y="230" width="100" height="110" rx="12" fill="#F8FAFC"/><path d="M300 260 q40 0 40 30 t-40 30" fill="none" stroke="#F8FAFC" stroke-width="12"/><ellipse cx="250" cy="228" rx="52" ry="18" fill="#5B3A29"/>`);
  if (s.includes('batata') || s.includes('legumes')) return M('5:00', tigela(250, 320, s.includes('legumes') ? '#4ADE80' : '#F2B33D')) + vapor(990, 560);
  if (s.includes('esquentar')) return M('2:00') + relogio(1460, 250);
  if (s.includes('barulho')) return M('Err') + `<g transform="translate(1460 260)" fill="none" stroke="#FACC15" stroke-width="14" stroke-linecap="round"><path d="M-40 -50 q30 50 0 100"/><path d="M0 -80 q50 80 0 160"/><path d="M40 -110 q70 110 0 220"/></g>`;
  if (s.includes('disjuntor') || s.includes('127-ou-220')) return M('Err', '') + raio(1460, 260);
  if (s.includes('pipoca')) return M('POP', pipocas(150, 320));
  if (s.includes('cuscuz') || s.includes('arroz')) return M('3:00', tigela(250, 320, s.includes('cuscuz') ? '#FCD34D' : '#F8FAFC')) + vapor(990, 560);
  if (s.includes('ovo')) return P('1:00') + ovo(1420, 700);
  if (s.includes('brigadeiro')) return M('5:00', tigela(250, 320, '#5B3A29')) + vapor(990, 560);
  if (s.includes('descongelar')) return M('30%', `<rect x="170" y="290" width="160" height="50" rx="10" fill="#BAE6FD"/>`);
  if (s.includes('potencia') || cat === 'tempo-e-potencia') return M('100%') + relogio(1460, 250);
  if (s.includes('aluminio')) return P() + marmitaAl(1420, 720) + placa(1460, 260, false);
  if (s.includes('isopor')) return P() + isopor(1420, 720) + placa(1460, 260, false);
  if (s.includes('plastico')) return P() + plastico(1420, 720) + placa(1460, 260, false);
  if (cat === 'guia-de-alimentos') return M('0:00') + placa(1460, 260, false);
  if (cat === 'acessorios') return mo(760, 460, 0.6, '1:30', '') + tampa(1330, 560) + pipoqueira(1460, 735) + pote(1290, 760, 0.6);
  if (cat === 'limpeza') return P() + esponja(1300, 700);
  if (s.includes('faisca')) return M('Err', raio(250, 200, 0.9));
  if (s.includes('prato')) return M() + `<g transform="translate(1460 260)"><circle r="80" fill="none" stroke="#FACC15" stroke-width="16" stroke-dasharray="320 120"/><path d="M60 -70 l30 0 l-10 30" stroke="#FACC15" stroke-width="14" fill="none" stroke-linecap="round"/></g>`;
  if (cat === 'problemas') return M('Err', '') + placa(1460, 260, false);
  if (s.includes('saude')) return M() + coracao(1460, 280);
  if (s.includes('gasta') || s.includes('energia')) return M() + raio(1460, 260);
  if (s.includes('tamanho')) return mo(760, 560, 0.45, '1:00') + mo(1080, 440, 0.72, '1:30', T);
  return M() + lampada(1460, 250);
}

const pagina = (titulo, cat, slug, w, h) => `<!doctype html><html><head><meta charset="utf-8"><style>
  body{margin:0;width:${w}px;height:${h}px;overflow:hidden;font-family:"Inter","Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif}
  .wrap{position:relative;width:100%;height:100%;background:radial-gradient(ellipse at 72% 45%,#173A5C 0%,#0E2236 55%,#081420 100%)}
  svg{position:absolute;inset:0}
  .txt{position:absolute;left:64px;top:64px;width:${Math.round(w * 0.42)}px;color:#fff}
  .pill{display:inline-block;background:${COR[cat] || '#F97316'};color:#0E1620;font-weight:800;font-size:${Math.round(w / 56)}px;letter-spacing:.06em;text-transform:uppercase;padding:8px 18px;border-radius:999px}
  h1{font-size:${titulo.length > 60 ? Math.round(w / 21) : Math.round(w / 18)}px;line-height:1.08;margin:22px 0 0;font-weight:850;letter-spacing:-.01em;text-shadow:0 2px 20px rgba(0,0,0,.4)}
  .marca{position:absolute;left:64px;bottom:44px;color:#DCEBFF;font-weight:700;font-size:${Math.round(w / 52)}px;letter-spacing:.08em}
  .marca b{color:#5EA2FF}
</style></head><body><div class="wrap">
<svg viewBox="0 0 1600 900" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="corpo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEF2F6"/><stop offset="1" stop-color="#B9C4CF"/></linearGradient>
  <radialGradient id="luz" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#FFD27A"/><stop offset="1" stop-color="#F59E0B" stop-opacity=".55"/></radialGradient>
  <radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#5EA2FF" stop-opacity=".35"/><stop offset="1" stop-color="#5EA2FF" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="1060" cy="520" rx="560" ry="360" fill="url(#halo)"/>
  <rect x="0" y="808" width="1600" height="92" fill="#2B3947"/><rect x="0" y="808" width="1600" height="7" fill="#55687C"/>
  ${arte(slug, cat)}
</svg>
${titulo ? `<div class="txt"><span class="pill">${NOMES[cat] || 'Guia'}</span><h1>${titulo}</h1></div>` : ''}
<div class="marca">GUIA DE <b>MICRO-ONDAS</b></div>
</div></body></html>`;

const tituloCurto = (t) => t.replace(/:.*$/, '').replace(/\?.*$/, '?').replace(/\s*\(.*?\)\s*/g, ' ').trim();

(async () => {
  const dir = path.join(ROOT, 'src/content/artigos');
  const so = process.argv.slice(2);
  const itens = fs.readdirSync(dir).filter((f) => f.endsWith('.mdx')).map((f) => {
    const s = fs.readFileSync(path.join(dir, f), 'utf8');
    return { slug: f.replace('.mdx', ''), cat: (s.match(/^categoria: (.+)$/m) || [])[1], titulo: (s.match(/^title: "(.+)"$/m) || [])[1] };
  }).filter((it) => !so.length || so.includes(it.slug));
  const b = await chromium.launch();
  const conv = (png, out, size, fmt) => execFileSync('python3', ['-c', `from PIL import Image; im=Image.open('${png}').convert('RGB'); im=im.resize((${size}), Image.LANCZOS); im.save('${out}','${fmt}'${fmt === 'WEBP' ? ',quality=82,method=6' : ''})`]);
  for (const it of itens) {
    const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
    await p.setContent(pagina(tituloCurto(it.titulo), it.cat, it.slug, 1600, 900));
    const png = path.join(OUT, it.slug + '.png');
    await p.screenshot({ path: png });
    conv(png, path.join(OUT, it.slug + '.webp'), '1200,675', 'WEBP');
    fs.unlinkSync(png); await p.close();
    console.log('ok', it.slug);
  }
  if (!so.length) {
    // Imagem padrão de compartilhamento (1200x630)
    const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
    await p.setContent(pagina('Compare os micro-ondas mais vendidos e acerte no preparo', 'comparativos', 'og', 1200, 630));
    const png = path.join(ROOT, 'public/img/og-tmp.png');
    await p.screenshot({ path: png }); conv(png, path.join(ROOT, 'public/img/og-default.png'), '1200,630', 'PNG'); fs.unlinkSync(png); await p.close();
    // Logo 512x512
    const l = await b.newPage({ viewport: { width: 512, height: 512 } });
    await l.setContent(`<html><body style="margin:0">${fs.readFileSync(path.join(ROOT, 'public/favicon.svg'), 'utf8').replace('<svg ', '<svg width="512" height="512" ')}</body></html>`);
    await l.screenshot({ path: path.join(ROOT, 'public/img/logo.png'), omitBackground: true }); await l.close();
    console.log('ok og-default + logo');
  }
  await b.close();
})();
