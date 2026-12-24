// Personagens, campos do editor e poses
export const DETALHES = {
  corpo: [
    ['Ombros e braços', [['ombroLargura', 'Largura dos ombros'], ['ombroMusculo', 'Músculo dos ombros'], ['bracoMusculo', 'Bíceps e tríceps'], ['bracoGrossura', 'Grossura do braço'], ['antebraco', 'Antebraço'], ['bracoCompr', 'Comprimento do braço'], ['antebracoCompr', 'Comprimento do antebraço'], ['mao', 'Tamanho das mãos']]],
    ['Tronco', [['peitoral', 'Peitoral'], ['costas', 'Costas (dorsal)'], ['troncoV', 'Tronco em V'], ['troncoFundo', 'Profundidade do tronco'], ['troncoAltura', 'Altura do tronco'], ['cintura', 'Cintura'], ['abdomen', 'Abdômen'], ['barriga', 'Barriga'], ['pescocoGrossura', 'Grossura do pescoço'], ['pescocoAltura', 'Altura do pescoço']]],
    ['Quadril e pernas', [['quadril', 'Quadril'], ['gluteo', 'Glúteos'], ['coxaMusculo', 'Músculo da coxa'], ['coxaGrossura', 'Grossura da coxa'], ['panturrilha', 'Panturrilha'], ['coxaCompr', 'Comprimento da coxa'], ['canelaCompr', 'Comprimento da canela'], ['pe', 'Tamanho dos pés']]]
  ],
  rosto: [
    ['Formato', [['rostoIdade', 'Idade'], ['rostoLargura', 'Largura'], ['rostoAltura', 'Altura'], ['rostoQuadrado', 'Oval / quadrado'], ['rostoGordura', 'Rosto cheio'], ['testa', 'Testa'], ['macas', 'Maçãs do rosto'], ['bochecha', 'Bochechas']]],
    ['Queixo', [['mandibula', 'Mandíbula'], ['queixoLargura', 'Largura do queixo'], ['queixoAltura', 'Altura do queixo'], ['queixoFrente', 'Queixo para a frente']]],
    ['Nariz e boca', [['narizLargura', 'Largura do nariz'], ['narizCompr', 'Comprimento do nariz'], ['narizFrente', 'Nariz para a frente'], ['narizOsso', 'Osso do nariz'], ['narizPonta', 'Ponta do nariz'], ['bocaLargura', 'Largura da boca'], ['labioCima', 'Lábio de cima'], ['labioBaixo', 'Lábio de baixo']]],
    ['Olhos e orelhas', [['olhoTamanho', 'Tamanho dos olhos'], ['olhoAbertura', 'Abertura dos olhos'], ['olhoDistancia', 'Distância dos olhos'], ['olhoCanto', 'Canto dos olhos'], ['sobrancelhaAltura', 'Altura da sobrancelha'], ['sobrancelhaAngulo', 'Ângulo da sobrancelha'], ['orelhaTamanho', 'Tamanho das orelhas'], ['orelhaAbano', 'Orelhas de abano'], ['orelhaPonta', 'Orelha pontuda']]]
  ]
};
export const CHAVES = Object.values(DETALHES).flat().flatMap((g) => g[1].map((x) => x[0]));

let n = 0;
export const uid = (p) => p + Date.now().toString(36) + (n++).toString(36) + Math.random().toString(36).slice(2, 5);
export const PECA0 = { cor: '#1f2937', cor2: '#e5e7eb', estampa: 'liso', tecido: 'algodao', manga: 0.2, comprimento: 0.5, gola: 0.2, folga: 0.2, cintura: 0.35, tingir: false, semBarra: false, oculta: false };
export const peca = (tipo, o = {}) => ({ ...PECA0, id: uid('r'), tipo, ...o });
// Atalhos do guarda-roupa: nome, tipo e ajustes
export const MODELOS = [
  ['Partes de cima', [['Regata', 'malha', { manga: 0.055, comprimento: 0.9, gola: 0.5, folga: 0.15 }], ['Camisa justa', 'malha', { manga: 0.4, comprimento: 0.95, gola: 0.15, folga: 0.05, tecido: 'lycra' }], ['Manga longa', 'malha', { manga: 1, comprimento: 0.95, gola: 0.1, folga: 0.05, tecido: 'lycra' }], ['Top esportivo', 'malha', { manga: 0.035, comprimento: 0.3, gola: 0.42, folga: 0, tecido: 'lycra' }], ['Camiseta larga', 'camiseta', { cor: '#d1d5db' }], ['Camisa listrada', 'camisa', {}], ['Jaqueta', 'jaqueta', {}], ['Paletó e gravata', 'paleto', {}], ['Macacão', 'macacao', {}]]],
  ['Partes de baixo', [['Short de luta', 'baixo', { comprimento: 0.24, cintura: 0.4, folga: 0.55, tecido: 'cetim', estampa: 'listraLado' }], ['Short curto', 'baixo', { comprimento: 0.13, cintura: 0.35, folga: 0, tecido: 'lycra' }], ['Bermuda', 'baixo', { comprimento: 0.47, cintura: 0.35, folga: 0.6 }], ['Legging', 'baixo', { comprimento: 0.97, cintura: 0.5, folga: 0, tecido: 'lycra' }], ['Calça', 'baixo', { comprimento: 1, cintura: 0.4, folga: 0.35 }], ['Calça jeans', 'jeans', {}], ['Short jeans', 'shortJeans', {}], ['Saia', 'saia', {}], ['Calça social', 'calcaSocial', {}]]],
  ['Mãos e braços', [['Luvas de boxe', 'luvas', { cor: '#b91c1c', folga: 0.4 }], ['Luvas de MMA', 'luvaMMA', { cor: '#111318', cor2: '#b91c1c', tecido: 'couro' }], ['Faixas nas mãos', 'faixas', { cor: '#e7e2d6', cor2: '#cfc8b6', comprimento: 0.5 }], ['Munhequeiras', 'munhequeira', { cor: '#111318' }], ['Cotoveleiras', 'cotoveleira', { cor: '#111318' }]]],
  ['Pernas e pés', [['Botas de luta', 'botas', { cor: '#111318', comprimento: 0.45, tecido: 'couro' }], ['Caneleiras', 'caneleira', { cor: '#111318', tecido: 'couro' }], ['Joelheiras', 'joelheira', { cor: '#111318' }], ['Meias', 'meias', { cor: '#f3f4f6', cor2: '#1f2937', comprimento: 0.4 }], ['Sapato', 'sapato', {}], ['Sapato social', 'sapatoSocial', {}]]],
  ['Acessórios', [['Cinturão', 'cinturao', { cor: '#111318', cor2: '#d4a017', tecido: 'couro' }], ['Faixa na cabeça', 'faixaCabeca', { cor: '#b91c1c' }], ['Chapéu', 'chapeu', {}]]]
];
export const achar = (nome, o) => { for (const [, l] of MODELOS) for (const [nm, t, p] of l) if (nm === nome) return peca(t, { ...p, ...o }); };

export const DEF0 = {
  versao: 3, nome: 'Novo lutador', speed: 4.8, jumpForce: 14, maxHp: 100, sexo: 'm', traco: 'europeu', musculo: 0.7, definicao: 0.5, gordura: 0.45, altura: 0.1, proporcao: 0.6, busto: 0,
  pele: 'm1', tom: 0, tinta: '#ffffff', tintaForca: 0, suor: 0.35, olhos: 'brown', sobrancelha: '006',
  cabelo: { tipo: 'short02', cor: '#2a1a12', volume: 0 }, barba: { tipo: 'nenhuma' },
  esc: { cabeca: 1, cabecaCompr: 1, bracoE: 1, bracoD: 1, maos: 1, pes: 1 }, falta: { bracoE: 0, bracoD: 0, pernaE: 0, pernaD: 0, cabeca: 0 },
  extras: { garras: false, cor: '#3b2a24', tamanho: 1 }
};
// Membros soltos: onde cada tipo nasce (osso, posição e giro do lado esquerdo)
export const TIPOS = {
  braco: ['Braço', 'spine_03', [1.3, 1.0, 0.25], [0, 0, 0]], perna: ['Perna', 'pelvis', [0.75, -0.3, -0.45], [0, 0, 0]], cabeca: ['Cabeça', 'spine_03', [1.15, 2.6, 0], [0, 0, -16]],
  cauda: ['Cauda', 'pelvis', [0, 0.35, -0.75], [0, 0, 0]], asa: ['Asa', 'spine_03', [0.45, 1.1, -0.75], [0, 0, 0]], chifre: ['Chifre', 'head', [0.45, 1.12, 0.62], [0, 0, 0]], bola: ['Bola (nariz de palhaço)', 'head', [0, 0, 1.62], [0, 0, 0]]
};
export const membro = (tipo, lado = 'e', o = {}) => { const [, osso, p, g] = TIPOS[tipo], s = lado === 'd' ? -1 : 1; return { id: uid('m'), tipo, lado, osso, pos: [p[0] * s, p[1], p[2]], giro: [g[0], g[1] * s, g[2] * s], tam: 1, compr: 1, golpe: { braco: 'punch', perna: 'extra', cabeca: 'none', cauda: 'extra' }[tipo] || 'none', cor: { bola: '#d01818', braco: '#c99472', perna: '#c99472', cabeca: '#c99472' }[tipo] || '#3b2a24', pintar: false, aberta: false, ...o }; };
export const membrosDe = (x = {}) => { const c = x.cor ? { cor: x.cor } : {}, t = { tam: x.tamanho || 1, ...c }, l = []; if (x.bracos) for (const s of ['e', 'd']) l.push(membro('braco', s, { pos: [s === 'e' ? 1.3 : -1.3, 0.75, 0.25], golpe: s === 'e' ? 'special' : 'punch' })); if (x.cauda) l.push(membro('cauda', 'e', t)); if (x.asas) l.push(membro('asa', 'e', t), membro('asa', 'd', t)); if (x.chifres) l.push(membro('chifre', 'e', t), membro('chifre', 'd', t)); return l; };
export const novo = (o = {}) => {
  const d = structuredClone(DEF0);
  for (const k in o) d[k] = o[k] && typeof o[k] === 'object' && !Array.isArray(o[k]) && d[k] ? { ...d[k], ...o[k] } : o[k];
  d.membros = o.membros || membrosDe(o.extras); d.id = o.id || uid('c'); d.d = o.d || {}; d.roupas = o.roupas || []; return d;
};
export const elenco = () => [
  novo({ id: 'p_bruno', nome: 'Bruno Touro', definicao: 0.9, musculo: 1, gordura: 0.42, altura: 0.25, proporcao: 0.9, speed: 4.6, jumpForce: 13.5, maxHp: 110, d: { peitoral: 0.5, ombroMusculo: 0.5, bracoMusculo: 0.5, costas: 0.4, troncoV: 0.5, abdomen: 0.5, mandibula: 0.4, antebraco: 0.4 }, cabelo: { tipo: 'short02', cor: '#2a1a12' }, barba: { tipo: 'curta' }, pele: 'm1', tom: -0.12,
    roupas: [achar('Short de luta', { cor: '#14161b', cor2: '#c81e1e' }), achar('Luvas de boxe', { cor: '#b01818', cor2: '#14161b' }), achar('Botas de luta', { cor: '#14161b', cor2: '#c81e1e' })] }),
  novo({ id: 'p_dandara', nome: 'Dandara Fúria', sexo: 'f', traco: 'africano', pele: 'f4', musculo: 0.72, gordura: 0.6, altura: 0.2, proporcao: 0.8, busto: 0.35, speed: 5, jumpForce: 14.5, d: { quadril: 0.45, gluteo: 0.4, coxaMusculo: 0.4, cintura: -0.3, abdomen: 0.4, ombroMusculo: 0.3 }, cabelo: { tipo: 'afro01', cor: '#17100d', volume: 0.6 }, sobrancelha: '001', suor: 0.45,
    roupas: [achar('Legging', { cor: '#4c1d95', cor2: '#eab308' }), achar('Top esportivo', { cor: '#d98a06', cor2: '#15803d' }), achar('Faixas nas mãos')] }),
  novo({ id: 'p_ravi', nome: 'Ravi Aço', definicao: 1, traco: 'africano', pele: 'm4', musculo: 0.92, gordura: 0.38, altura: 0.45, proporcao: 0.9, maxHp: 105, d: { troncoV: 0.5, abdomen: 0.6, peitoral: 0.3 }, cabelo: { tipo: 'raspado', cor: '#0e0b0a' }, barba: { tipo: 'rala' },
    roupas: [achar('Regata', { cor: '#d8dade', cor2: '#9ca3af' }), achar('Bermuda', { cor: '#1c3b2a', cor2: '#0f1f17', estampa: 'camuflado' }), achar('Luvas de MMA', { cor2: '#eab308' }), achar('Caneleiras')] }),
  novo({ id: 'p_marina', nome: 'Marina Trovão', sexo: 'f', pele: 'f1', musculo: 0.75, gordura: 0.52, altura: 0.1, proporcao: 0.8, busto: 0.25, speed: 5.2, jumpForce: 14.5, maxHp: 95, olhos: 'green', d: { quadril: 0.35, gluteo: 0.4, coxaMusculo: 0.5, cintura: -0.3, abdomen: 0.4 }, cabelo: { tipo: 'ponytail01', cor: '#6d2f16' }, sobrancelha: '001',
    roupas: [achar('Short de luta', { cor: '#14161b', cor2: '#0e9fb5', folga: 0.35, comprimento: 0.19 }), achar('Top esportivo', { cor: '#0e9fb5', cor2: '#14161b' }), achar('Luvas de MMA', { cor2: '#0e9fb5' }), achar('Joelheiras')] }),
  novo({ id: 'p_cabeca', nome: 'Cabeça Comprida', pele: 'm2', musculo: 0.8, gordura: 0.4, altura: -0.1, esc: { cabeca: 1.12, cabecaCompr: 1.55 }, cabelo: { tipo: 'short04', cor: '#7f1d1d' }, d: { queixoAltura: 0.5, narizFrente: 0.4 }, roupas: [achar('Regata', { cor: '#1d4ed8' }), achar('Short de luta', { cor: '#1f2937', cor2: '#ef4444' }), achar('Faixas nas mãos')] }),
  novo({ id: 'p_4bracos', nome: '4 Braços + 1 Perna', definicao: 0.9, pele: 'm5', traco: 'africano', musculo: 1, gordura: 0.45, altura: 0.3, jumpForce: 15, speed: 5.2, maxHp: 110, extras: { bracos: true }, falta: { pernaE: true }, cabelo: { tipo: 'careca', cor: '#17100d' }, barba: { tipo: 'media' }, d: { coxaMusculo: 0.8, panturrilha: 0.6, peitoral: 0.4 }, roupas: [achar('Short de luta', { cor: '#065f46', cor2: '#f59e0b' }), achar('Faixas nas mãos'), achar('Cinturão')] }),
  novo({ id: 'p_cauda', nome: 'Cauda + Braço Gigante', sexo: 'f', pele: 'f3', musculo: 0.85, gordura: 0.5, altura: 0.2, busto: 0.1, speed: 4.5, maxHp: 115, esc: { bracoE: 1.4 }, extras: { cauda: true, garras: true, cor: '#7a1d4f', tamanho: 1 }, cabelo: { tipo: 'long01', cor: '#3b1a6b' }, sobrancelha: '001', olhos: 'grey', roupas: [achar('Regata', { cor: '#5b21b6', cor2: '#ec4899' }), achar('Short curto', { cor: '#1e1b4b' }), achar('Botas de luta', { comprimento: 0.8 })] })
];

/* Poses. E/D = lado da frente e lado de trás na guarda (canhoto espelha sozinho).
   Mãos: F frente, U acima do ombro, L para o lado, em comprimentos de braço.
   Pés: F frente, H altura do tornozelo, L lado, Y ponta do pé, P calcanhar alto (+) ou ponta alta (−), T acompanha a canela. */
const B = { hipF: 0, hipL: 0, hipH: 0.915, hipYaw: -38, hipRoll: 0, lean: 9, chestYaw: -46, chestRoll: 0, headP: 6, headY: -8, headR: 0, tomba: 0, giro: 0, sobe: 0,
  hEF: 0.52, hEU: 0.06, hEL: -0.2, hDF: 0.40, hDU: 0.1, hDL: 0.16, pEF: 0.27, pEH: 0, pEL: 0.12, pEY: -14, pEP: 0, pET: 0, pDF: -0.3, pDH: 0, pDL: -0.14, pDY: -48, pDP: 18, pDT: 0, mao: 1, golpeBraco: 0, pisca: 0, raiva: 0.55, boca: 0 };
const P = (o, b = B) => ({ ...b, ...o });
export const POSES = {
  guarda: B,
  salto: P({ hipH: 1.02, lean: 14, pEF: 0.24, pEH: 0.46, pEP: 25, pDF: -0.2, pDH: 0.26, pDP: 50, hDF: 0.3, hDU: -0.1 }),
  jabP: P({ hipF: -0.04, chestYaw: -36, hEF: 0.36, hEU: 0 }),
  jab: P({ hipF: 0.13, hipH: 0.9, lean: 13, hipYaw: -50, chestYaw: -64, headY: -6, hEF: 1.0, hEU: 0.1, hEL: -0.13, hDF: 0.34, hDU: 0.12, hDL: 0.24, pEF: 0.44, pDP: 32, raiva: 1, boca: 0.25, golpeBraco: 1 }),
  cruzadoP: P({ hipF: -0.03, hipH: 0.9, chestYaw: -62, hDF: 0.24, hDU: -0.02, hDL: 0 }),
  cruzado: P({ hipF: 0.2, hipH: 0.88, lean: 18, hipYaw: 18, chestYaw: 44, headY: 4, hDF: 1.0, hDU: 0.08, hDL: 0.16, hEF: 0.3, hEU: 0.08, hEL: -0.12, pEF: 0.42, pDF: -0.28, pDY: 10, pDP: 52, raiva: 1, boca: 0.45, golpeBraco: 1 }),
  ganchoP: P({ hipF: 0.06, hipH: 0.76, lean: 26, chestYaw: -66, chestRoll: -8, hDF: 0.22, hDU: -0.5, hDL: -0.02 }),
  gancho: P({ hipF: 0.24, hipH: 0.97, lean: -4, hipYaw: 26, chestYaw: 48, headP: -4, hDF: 0.66, hDU: 0.34, hDL: 0.14, hEF: 0.28, hEU: 0.04, pEF: 0.4, pDF: -0.16, pDY: 20, pDP: 55, raiva: 1, boca: 0.6, golpeBraco: 1 }),
  chuteP: P({ hipF: 0.05, hipYaw: 4, chestYaw: -20, lean: 0, pEF: 0.12, pEY: -50, pDF: 0.22, pDH: 0.6, pDL: -0.34, pDY: 20, pDP: 40, pDT: 1 }),
  chute: P({ hipF: 0.14, hipH: 0.95, hipYaw: 66, hipRoll: -14, chestYaw: 26, chestRoll: -26, lean: -16, headP: 8, headY: 6, pEF: 0.1, pEY: 90, pEP: 14, pDF: 1.16, pDH: 1.02, pDL: 0.06, pDY: 60, pDP: 58, pDT: 1, hDF: -0.35, hDU: -0.42, hDL: -0.3, hEF: 0.38, hEU: 0.06, raiva: 1, boca: 0.6 }),
  aereoP: P({ hipH: 1.04, hipYaw: -10, lean: 14, pEF: 0.18, pEH: 0.5, pDF: 0.1, pDH: 0.55, pDT: 1, pDP: 30 }),
  aereo: P({ hipH: 1.06, hipYaw: 20, chestYaw: 0, lean: -14, pEF: 0.05, pEH: 0.52, pEP: 40, pET: 0.6, pDF: 0.98, pDH: 0.66, pDL: 0, pDT: 1, pDP: -20, hDF: -0.25, hDU: -0.35, hDL: -0.3, hEF: 0.42, hEU: 0, raiva: 1, boca: 0.7 }),
  cabecadaP: P({ lean: -14, headP: -20 }),
  cabecada: P({ hipF: 0.24, hipH: 0.84, lean: 46, headP: 34, chestYaw: 0, hipYaw: 0, pEF: 0.4, raiva: 1, boca: 0.5 }),
  especialP: P({ hipF: -0.08, hipH: 0.74, lean: 24, chestYaw: -80, hipYaw: -60, hEF: 0.25, hEU: -0.3, hDF: 0.1, hDU: -0.45, raiva: 1 }),
  especial: P({ hipF: 0.3, hipH: 1.0, hipYaw: 70, hipRoll: -20, chestYaw: 34, chestRoll: -30, lean: -14, pEF: 0.18, pEH: 0.12, pEY: 70, pEP: 45, pDF: 1.3, pDH: 1.0, pDL: 0, pDT: 1, pDP: 58, hDF: -0.4, hDU: -0.2, hDL: -0.5, hEF: 0.3, hEU: 0.05, raiva: 1, boca: 1 }),
  dorAlto: P({ hipF: -0.12, lean: -20, chestYaw: -20, headP: -34, headY: 24, headR: 10, hEF: 0.42, hEU: -0.22, hDF: 0.25, hDU: -0.4, hDL: -0.1, pDF: -0.4, raiva: 1, pisca: 1, boca: 0.8, mao: 0.6 }),
  dorBaixo: P({ hipF: -0.22, hipH: 0.84, lean: 40, chestYaw: -30, headP: 38, hEF: 0.42, hEU: -0.55, hEL: -0.2, hDF: 0.36, hDU: -0.6, hDL: 0.2, pDF: -0.4, raiva: 1, pisca: 1, boca: 1, mao: 0.7 }),
  quedaA: P({ tomba: -42, sobe: 0.16, lean: -14, headP: -10, hipYaw: -10, chestYaw: -10, hEF: 0.4, hEU: 0.2, hEL: 0.3, hDF: 0.35, hDU: 0.25, hDL: -0.3, pEF: 0.3, pEH: 0.2, pDF: 0.02, pDH: 0.05, pDP: 0, mao: 0.2, raiva: 0.6, pisca: 1, boca: 0.8 }),
  queda: P({ tomba: -88, sobe: 0.13, lean: 0, hipH: 0.96, headP: 4, headY: 34, hipYaw: -8, chestYaw: -4, hEF: 0.02, hEU: 0.1, hEL: 0.95, hDF: 0.02, hDU: -0.55, hDL: -0.72, pEF: 0.12, pEH: 0.16, pEL: 0.18, pEY: 20, pDF: -0.06, pDH: 0.02, pDL: -0.2, pDY: -30, pDP: 10, mao: 0.25, raiva: 0, pisca: 1, boca: 0.35 }),
  defesa: P({ hipH: 0.88, lean: 15, headP: 18, headY: -4, chestYaw: -30, hEF: 0.3, hEU: 0.25, hEL: -0.04, hDF: 0.27, hDU: 0.21, hDL: 0.07, raiva: 0.8 }),
  esquiva: P({ hipF: -0.18, hipH: 0.86, lean: -16, headP: -12, chestYaw: -50, hEF: 0.3, hEU: 0.18, hDF: 0.22, hDU: 0.15, pEF: 0.12, pDF: -0.42, pDP: 30, raiva: 0.7 }),
  rasteiraP: P({ hipH: 0.55, lean: 30, chestYaw: -10, hipYaw: -10, hEF: 0.45, hEU: -0.55, hDF: 0.25, hDU: -0.55, pEF: 0.25, pDF: -0.25, pDP: 20 }),
  rasteira: P({ hipF: -0.05, hipH: 0.42, lean: 36, hipYaw: 10, chestYaw: 0, headP: 10, hEF: 0.5, hEU: -0.62, hEL: -0.1, hDF: 0.05, hDU: -0.65, hDL: 0.12, pEF: -0.1, pEH: 0, pEY: -40, pDF: 1.0, pDH: 0.02, pDL: 0.04, pDY: 10, pDP: -6, pDT: 1, raiva: 1, boca: 0.5 }),
  agarraoP: P({ hipF: 0.04, lean: 12, chestYaw: -10, hipYaw: -20, hEF: 0.55, hEU: 0.05, hEL: -0.1, hDF: 0.5, hDU: 0.05, hDL: 0.1, mao: 0.3 }),
  agarrao: P({ hipF: 0.24, hipH: 0.84, lean: 20, chestYaw: 20, hipYaw: 10, headP: 10, hEF: 0.92, hEU: 0.14, hEL: -0.04, hDF: 0.9, hDU: 0.12, hDL: 0.12, pEF: 0.45, pDF: -0.32, pDP: 40, mao: 0.9, raiva: 1, boca: 0.6 }),
  forteP: P({ hipF: -0.1, hipH: 0.82, lean: 6, chestYaw: -95, hipYaw: -70, headY: -12, hEF: 0.38, hEU: 0.12, hDF: -0.05, hDU: 0.02, hDL: -0.12, pEF: 0.35, pDF: -0.4, pDP: 30, raiva: 1, boca: 0.2 }),
  forte: P({ hipF: 0.3, hipH: 0.86, lean: 24, hipYaw: 30, chestYaw: 62, headY: 6, hDF: 1.02, hDU: 0.1, hDL: 0.18, hEF: 0.25, hEU: 0.05, hEL: -0.15, pEF: 0.5, pDF: -0.26, pDY: 20, pDP: 60, raiva: 1, boca: 0.8, golpeBraco: 1 }),
  vitoria: P({ hipH: 0.975, lean: -3, hipYaw: 10, chestYaw: 10, headP: -8, headY: 14, hEF: 0.1, hEU: 0.94, hEL: 0.3, hDF: 0.1, hDU: 0.92, hDL: -0.3, pEF: 0.05, pEL: 0.19, pEY: 12, pDF: -0.05, pDL: -0.19, pDY: -12, pDP: 0, raiva: 0.4, boca: 0.9 }),
  parado: P({ hipH: 0.985, lean: 0, hipYaw: 0, chestYaw: 0, headP: 0, headY: 0, hEF: 0.12, hEU: -0.86, hEL: 0.36, hDF: 0.12, hDU: -0.86, hDL: -0.36, pEF: 0.02, pEL: 0.15, pEY: 10, pDF: -0.02, pDL: -0.15, pDY: -10, pDP: 0, mao: 0.35, raiva: 0, boca: 0 })
};
export const mix = (a, b, t) => { const o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * t; return o; };
