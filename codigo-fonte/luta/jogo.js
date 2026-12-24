import * as THREE from 'three';
import { Pessoa, WARDROBE, HAIRS, lists } from './corpo.js';
import { criarCena } from './cena.js';
import { DETALHES, CHAVES, DEF0, PECA0, MODELOS, POSES, TIPOS, membro, membrosDe, elenco, novo, achar, peca, mix, uid } from './base.js';

const $ = (id) => document.getElementById(id), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* ========== Regras ========== */
const CHAVE = 'custom_fighter_studio_v3', ANTIGA = 'custom_fighter_studio_v1', CHAVE_TIRO = 'arena_de_tiro_v1';
const DENTRO = window.parent !== window && !!window.parent.__trocaJogo; // aberto dentro do 2 em 1
const W = 820, CHAO = 380, GRAV = 0.72, PASSO = 1000 / 60, K = 0.1875; // K: decímetros por ponto do jogo
const GOLPES = { punch: { t: 18, cd: 22, dmg: 10, kb: 6.5, sp: 15, stop: 4 }, extra: { t: 28, cd: 34, dmg: 15, kb: 9, sp: 22, stop: 7 }, rasteira: { t: 26, cd: 38, dmg: 12, kb: 3, sp: 18, stop: 6 }, agarrao: { t: 30, cd: 46, dmg: 18, kb: 7, sp: 20, stop: 8 }, forte: { t: 24, cd: 38, dmg: 22, kb: 12, sp: 20, stop: 10 }, special: { t: 46, cd: 56, dmg: 26, kb: 14, sp: 0, stop: 12 } };
// v: velocidade · a: vontade de atacar · p: pulos · le: chance de esquivar do golpe que vê chegando · pu: castiga golpe errado
// t: tempo de reação (quadros) · c: emenda combos · d: dano · esperto: controla a distância e escolhe o golpe certo
const RIVAL = { // b: chance de defender · ru: usa rasteira e agarrão contra quem defende
  parado: null,
  facil: { v: 0.5, a: 0.02, p: 0.005, le: 0, pu: 0, t: 30, c: 0.1, d: 0.85, b: 0, ru: 0 },
  normal: { v: 0.72, a: 0.05, p: 0.008, le: 0.15, pu: 0.25, t: 16, c: 0.35, d: 1, b: 0.2, ru: 0.2 },
  dificil: { v: 1, a: 0.14, p: 0.006, le: 0.35, pu: 0.75, t: 7, c: 0.8, d: 1.15, b: 0.4, ru: 0.6, esperto: true },
  brutal: { v: 1.12, a: 0.22, p: 0.006, le: 0.4, pu: 0.95, t: 3, c: 1, d: 1.35, b: 0.55, ru: 0.9, esperto: true }
};

/* ========== Dados seguros ========== */
const num = (v, d, a, b) => (typeof v !== 'boolean' && v !== null && v !== '' && Number.isFinite(+v) ? clamp(+v, a, b) : d);
const cor = (v, d) => (/^#[0-9a-f]{6}$/i.test(v) ? v : d), um = (v, l, d) => (l.includes(v) ? v : d), txt = (v, d) => (typeof v === 'string' ? v.slice(0, 40) : d);
const PELES = { m1: 'Clara (homem)', m2: 'Rosada (homem)', m3: 'Clara madura (homem)', m4: 'Negra (homem)', m5: 'Negra madura (homem)', f1: 'Clara (mulher)', f2: 'Dourada (mulher)', f3: 'Clara madura (mulher)', f4: 'Negra (mulher)', f5: 'Negra madura (mulher)' };
const OLHOS = { brown: 'Castanho', brownlight: 'Mel', blue: 'Azul', deepblue: 'Azul escuro', green: 'Verde', grey: 'Cinza' };
const LIM = { speed: [0.5, 20], jumpForce: [1, 30], maxHp: [10, 999], musculo: [0, 2.2], definicao: [0, 4], gordura: [0, 2.2], altura: [-1, 4], proporcao: [0, 2], busto: [-1, 1], tom: [-1, 1], tintaForca: [0, 1], suor: [0, 1] };
const LESC = { cabeca: [0.3, 4], cabecaCompr: [0.4, 4], bracoE: [0.3, 4], bracoD: [0.3, 4], maos: [0.3, 5], pes: [0.4, 4] };
const LADO = { l: ' esquerdo', r: ' direito' }, OSSOS = { head: 'Cabeça', spine_03: 'Peito e costas', spine_01: 'Barriga', pelvis: 'Quadril' };
for (const s of ['l', 'r']) for (const [k, t] of [['upperarm', 'Braço'], ['lowerarm', 'Antebraço'], ['hand', 'Mão'], ['thigh', 'Coxa'], ['calf', 'Canela'], ['foot', 'Pé']]) OSSOS[`${k}_${s}`] = t + (/[aã]$|ão$/.test(t) && t !== 'Pé' && !/ço$/.test(t) ? LADO[s].replace(/o$/, 'a') : LADO[s]);
const ossoDe = (n) => (OSSOS[n] ? n : /^neck|head/.test(n) ? 'head' : n === 'spine_02' || /^clavicle/.test(n) ? 'spine_03' : /^ball/.test(n) ? 'foot_' + n.slice(-1) : /_[lr]$/.test(n) ? 'hand_' + n.slice(-1) : 'pelvis');
function limpaMembro(m) {
  if (!m || typeof m !== 'object' || !Object.hasOwn(TIPOS, m.tipo)) return null;
  const v = (a, d, l) => [0, 1, 2].map((i) => num(Array.isArray(a) ? a[i] : null, d[i], -l, l)), b = membro(m.tipo, m.lado === 'd' ? 'd' : 'e');
  return { ...b, id: txt(m.id, '') || b.id, osso: Object.hasOwn(OSSOS, m.osso) ? m.osso : b.osso, pos: v(m.pos, b.pos, 12), giro: v(m.giro, b.giro, 180), tam: num(m.tam, 1, 0.1, 5), compr: num(m.compr, 1, 0.2, 5), golpe: um(m.golpe, ['none', 'punch', 'extra', 'special'], b.golpe), cor: cor(m.cor, b.cor), pintar: m.pintar === true, aberta: m.aberta === true };
}
function limpaPeca(r) {
  if (!r || typeof r !== 'object' || !Object.hasOwn(WARDROBE, r.tipo)) return null;
  const o = { id: txt(r.id, uid('r')) || uid('r'), tipo: r.tipo, cor: cor(r.cor, PECA0.cor), cor2: cor(r.cor2, PECA0.cor2), estampa: um(r.estampa, lists.PATTERNS, 'liso'), tecido: um(r.tecido, lists.FABRICS, 'algodao'), tingir: r.tingir === true, semBarra: r.semBarra === true, oculta: r.oculta === true };
  for (const k of ['manga', 'comprimento', 'gola', 'folga', 'cintura']) o[k] = num(r[k], PECA0[k], 0, 1);
  return o;
}
function limpa(c) {
  if (!c || typeof c !== 'object') return null;
  if (c.versao !== 3) return migra(c);
  const o = structuredClone(DEF0), x = (k) => (c[k] && typeof c[k] === 'object' ? c[k] : {});
  o.id = txt(c.id, '') || uid('c'); o.nome = txt(c.nome, DEF0.nome);
  for (const k in LIM) o[k] = num(c[k], DEF0[k], ...LIM[k]);
  o.sexo = um(c.sexo, ['m', 'f'], 'm'); o.traco = um(c.traco, ['europeu', 'africano', 'asiatico'], 'europeu'); o.pele = um(c.pele, Object.keys(PELES), 'm1'); o.tinta = cor(c.tinta, '#ffffff'); o.olhos = um(c.olhos, Object.keys(OLHOS), 'brown'); o.sobrancelha = um(c.sobrancelha, ['nenhuma', '001', '006', '010'], '006');
  o.cabelo = { tipo: um(x('cabelo').tipo, Object.keys(HAIRS), 'short02'), cor: cor(x('cabelo').cor, '#2a1a12'), volume: num(x('cabelo').volume, 0, 0, 1) };
  o.barba = { tipo: um(x('barba').tipo, ['nenhuma', 'rala', 'curta', 'media', 'longa'], 'nenhuma') };
  for (const k in LESC) o.esc[k] = num(x('esc')[k], 1, ...LESC[k]);
  for (const k in o.falta) { const v = x('falta')[k]; o.falta[k] = v === true ? 1 : num(v, 0, 0, 2) | 0; }
  o.extras.garras = x('extras').garras === true;
  o.membros = (Array.isArray(c.membros) ? c.membros.slice(0, 16).map(limpaMembro).filter(Boolean) : membrosDe(x('extras')));
  { const s = new Set(); o.membros.forEach((m) => { if (s.has(m.id)) m.id = uid('m'); s.add(m.id); }); }
  o.extras.cor = cor(x('extras').cor, DEF0.extras.cor); o.extras.tamanho = num(x('extras').tamanho, 1, 0.3, 5);
  o.d = {}; for (const k of CHAVES) { const v = num(x('d')[k], 0, -5, 5); if (v) o.d[k] = v; }
  o.roupas = (Array.isArray(c.roupas) ? c.roupas : []).slice(0, 14).map(limpaPeca).filter(Boolean);
  const seen = new Set(); o.roupas.forEach((r) => { if (seen.has(r.id)) r.id = uid('r'); seen.add(r.id); });
  o.escultura = {}; for (const k in x('escultura')) { const v = c.escultura[k]; if (/^\d{1,5}$/.test(k) && +k < 13380 && Array.isArray(v) && v.length === 3) o.escultura[k] = v.map((q) => Math.round(num(q, 0, -1e6, 1e6))); }
  return o;
}
// Personagens das versões 2D viram pessoas parecidas
function migra(c) {
  if (!Array.isArray(c.limbs) && !c.body) return null;
  const b = c.body || {}, f = b.kind === 'mulher', L = Array.isArray(c.limbs) ? c.limbs : [], g = (v, k = 1.4) => clamp(((+v || 1) - 1) * k, -1, 1), n = (t) => L.filter((l) => l?.type === t).length, livre = !b.kind || b.kind === 'livre';
  const m = /^#(..)(..)(..)$/.exec(cor(c.skinColor, '#d9a679')), lum = [1, 2, 3].reduce((s, i) => s + parseInt(m[i], 16), 0) / 765, escura = lum < 0.5;
  const cloth = cor(c.clothColor, '#1d4ed8'), ac = cor(c.accentColor, '#dc2626'), pants = cor(b.pantsColor, livre ? '#1f2937' : cloth), R = [];
  R.push(achar(b.bottom === 'calca' ? (f ? 'Legging' : 'Calça') : 'Short de luta', { cor: pants, cor2: ac }));
  const top = livre ? 'regata' : b.top; if (top === 'top' || (f && top === 'sem')) R.push(achar('Top esportivo', { cor: cloth, cor2: ac })); else if (top === 'regata') R.push(achar('Regata', { cor: cloth, cor2: ac })); else if (top === 'camiseta') R.push(achar('Camisa justa', { cor: cloth, cor2: ac }));
  if (b.hands === 'luvas') R.push(achar('Luvas de boxe', { cor: ac })); else if (b.hands === 'faixas') R.push(achar('Faixas nas mãos'));
  if (b.feet === 'bota') R.push(achar('Botas de luta', { cor: ac }));
  return novo({ nome: txt(c.name, 'Lutador'), speed: num(c.speed, 4.8, 0.5, 20), jumpForce: num(c.jumpForce, 14, 1, 30), maxHp: num(c.maxHp, 100, 10, 999), sexo: f ? 'f' : 'm', traco: escura ? 'africano' : 'europeu', pele: (f ? 'f' : 'm') + (escura ? 4 : 1), musculo: f ? 0.7 : 0.9, definicao: 0.8, busto: f ? 0.25 : 0, altura: g(b.height, 3),
    d: { ombroLargura: g(b.shoulders), peitoral: g(b.chest), cintura: g(b.waist), quadril: g(b.hips), bracoMusculo: g(b.arms), coxaMusculo: g(b.legs) }, esc: { cabeca: num(b.headSize, 1, 0.6, 1.8), cabecaCompr: num(b.headLong, 1, 0.8, 2), bracoE: num(b.leadArm, 1, 0.5, 1.9) },
    falta: { pernaE: b.oneLeg === true || (livre && n('leg') === 1), bracoE: livre && n('arm') === 1, bracoD: false }, extras: { bracos: n('arm') >= (livre ? 3 : 1), cauda: n('tail') > 0, asas: n('wing') > 0, garras: n('claw') > 0, cor: ac },
    cabelo: { tipo: { curto: 'short02', raspado: 'raspado', careca: 'careca', moicano: 'short01', longo: 'long01', rabo: 'ponytail01', coque: 'bob02', black: 'afro01' }[b.hair] || (f ? 'long01' : 'short04'), cor: cor(b.hairColor, '#2a1a12') }, barba: { tipo: b.beard ? 'media' : 'nenhuma' }, sobrancelha: f ? '001' : '006', roupas: R });
}

/* ========== Estado ========== */
const st = { versao: 3, exagero: false, elenco: [], p1: null, p2: null, lado: 'p1', nivel: 'normal', som: true, sangue: true };
let salvaT = 0;
const grava = () => { clearTimeout(salvaT); salvaT = 0; try { localStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e) { aviso('Sem espaço para salvar neste navegador. Exporte seus lutadores.'); } };
const salva = () => { if (!salvaT) salvaT = setTimeout(grava, 500); };
addEventListener('pagehide', () => salvaT && grava());
function padrao() { st.elenco = elenco(); st.p1 = structuredClone(st.elenco[0]); st.p2 = structuredClone(st.elenco[1]); st.lado = 'p1'; }
function carrega() {
  padrao();
  try {
    const s = JSON.parse(localStorage.getItem(CHAVE));
    if (s) { st.elenco = (s.elenco || []).map(limpa).filter(Boolean); st.p1 = limpa(s.p1) || st.p1; st.p2 = limpa(s.p2) || st.p2; st.lado = s.lado === 'p2' ? 'p2' : 'p1'; st.nivel = um(s.nivel, Object.keys(RIVAL), 'normal'); st.exagero = s.exagero === true; st.som = s.som !== false; st.sangue = s.sangue !== false; return; }
    const v = JSON.parse(localStorage.getItem(ANTIGA)); // traz o que a pessoa criou nas versões anteriores
    if (v) for (const c of [v.p1Def, v.p2Def, ...(v.roster || [])]) { if (!c || String(c.id).startsWith('preset_')) continue; const n = migra(c); if (n && !st.elenco.some((e) => e.nome === n.nome)) st.elenco.push(n); }
  } catch (e) { /* fica com os padrões */ }
}
// Dois em um: traz os lutadores salvos no jogo de tiro que ainda não estão aqui.
function mesclaElenco() {
  let novos = 0;
  try { const t = JSON.parse(localStorage.getItem(CHAVE_TIRO)); for (const c of t?.elenco || []) { if (!c || String(c.id).startsWith('p_') || st.elenco.some((e) => e.id === c.id)) continue; const n = limpa(c); if (n) { st.elenco.push(n); novos++; } } } catch (e) { /* nada a trazer */ }
  if (novos) salva();
  return novos;
}
const def = () => st[st.lado];
let avisoT; function aviso(t) { const e = $('aviso'); e.textContent = t; e.classList.add('ver'); clearTimeout(avisoT); avisoT = setTimeout(() => e.classList.remove('ver'), 2600); }

/* ========== Som ========== */
let au = null;
function acorda() { if (!st.som) return; try { au ||= new (window.AudioContext || window.webkitAudioContext)(); if (au.state === 'suspended') au.resume(); } catch (e) { au = null; } }
function ruido(dur, freq, vol, tipo = 'lowpass') { if (!st.som || au?.state !== 'running') return; const n = au.sampleRate * dur | 0, b = au.createBuffer(1, n, au.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = au.createBufferSource(), f = au.createBiquadFilter(), g = au.createGain(); s.buffer = b; f.type = tipo; f.frequency.value = freq; g.gain.value = vol; s.connect(f).connect(g).connect(au.destination); s.start(); }
function tom(a, b, dur, vol, tipo = 'sine') { if (!st.som || au?.state !== 'running') return; const t = au.currentTime, o = au.createOscillator(), g = au.createGain(); o.type = tipo; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(au.destination); o.start(t); o.stop(t + dur); }
const SOM = { vento: () => ruido(0.16, 900, 0.12, 'bandpass'), batida: (f) => { ruido(0.12, 520 + f * 60, 0.55); tom(150, 45, 0.16, 0.5); ruido(0.05, 2600, 0.18, 'highpass'); }, pulo: () => ruido(0.1, 500, 0.1), queda: () => { tom(90, 30, 0.4, 0.7); ruido(0.3, 260, 0.6); }, gongo: () => { [420, 633, 868].forEach((f, i) => tom(f, f * 0.99, 1.6, 0.13 / (i + 1))); } };

/* ========== Entrada ========== */
const keys = {}, toque = {}, SETAS = { ArrowLeft: 'KeyA', ArrowRight: 'KeyD', ArrowUp: 'KeyW', ArrowDown: 'KeyS', ShiftLeft: 'KeyQ', ShiftRight: 'KeyQ' };
const aperta = (c) => { keys[c] = true; toque[c] = 8; acorda(); };
const solta = () => { for (const k in keys) keys[k] = false; for (const k in toque) toque[k] = 0; document.querySelectorAll('.pad.on').forEach((b) => b.classList.remove('on')); };
addEventListener('keydown', (e) => {
  const t = e.target;
  if ((e.ctrlKey || e.metaKey) && e.code === 'KeyZ' && modo === 'editar' && !t.matches?.('input[type=text],textarea')) { e.preventDefault(); desfaz(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey || t.matches?.('input[type=text],input[type=number],textarea,select')) return;
  const s = /^Arrow/.test(e.code); if (s && t.matches?.('input')) return; if (s) e.preventDefault(); if (e.repeat) return;
  if (e.code === 'KeyP') setModo(modo === 'editar' ? 'luta' : 'editar'); else if (e.code === 'Enter' && venceu && modo === 'luta' && !t.matches?.('button')) reinicia(); else aperta(SETAS[e.code] || e.code);
});
addEventListener('keyup', (e) => { keys[SETAS[e.code] || e.code] = false; }); addEventListener('blur', solta);
// No celular a luta é jogada deitada: tela cheia e tela travada na horizontal (onde o aparelho deixar).
const TOQUE = matchMedia('(pointer: coarse)').matches;
let deitado = false;
async function deita(sim) {
  if (!TOQUE || deitado === sim) return; deitado = sim; const topo = DENTRO ? parent : window;
  try {
    if (sim && !topo.document.fullscreenElement && !topo.matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches) await topo.document.documentElement.requestFullscreen?.({ navigationUI: 'hide' });
  } catch (e) {}
  try { if (sim) await topo.screen.orientation?.lock?.('landscape'); else topo.screen.orientation?.unlock?.(); } catch (e) {}
  if (sim && innerHeight > innerWidth) setTimeout(() => { if (modo === 'luta' && innerHeight > innerWidth && !window.__oculto) aviso('Vire o celular para jogar deitado'); }, 700);
}
document.querySelectorAll('.pad').forEach((b) => {
  const c = b.dataset.key, off = () => { keys[c] = false; b.classList.remove('on'); };
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); aperta(c); b.classList.add('on'); if (modo === 'luta') deita(true); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => b.addEventListener(n, off)); b.addEventListener('contextmenu', (e) => e.preventDefault());
});

/* ========== Lutadores ========== */
let modo = 'luta', venceu = null, parada = 0, treme = 0, quadro = 0, p1, p2, lento = 0;
const gente = { p1: null, p2: null }, textos = [];
let C3;
const cria = (lado, x, dir) => { const m = st[lado].maxHp; return { lado, get def() { return st[lado]; }, get h3() { return gente[lado]; }, x, y: CHAO, vx: 0, vy: 0, dir, chao: true, hp: m, maxHp: m, rastro: m, sp: 0, golpe: null, gt: 0, cd: 0, acertou: false, dor: 0, dorBaixo: false, fase: 0, amp: 0, ko: 0, combo: 2, comboT: 0, recuo: 0, caido: 0, defende: false, esq: 0, esqCd: 0, carga: 0, segura: 0, pose: null, pisca: 60 + Math.random() * 120 }; };
function reinicia() { p1 = cria('p1', W / 2 - 95, 1); p2 = cria('p2', W / 2 + 95, -1); venceu = null; parada = treme = lento = 0; textos.length = 0; C3.limpa(); for (const f of [p1, p2]) anima(f, true); if (modo === 'luta') for (let i = 0; i < 150; i++) camera(); SOM.gongo(); }
function vidaMax() { for (const f of [p1, p2]) { const m = f.def.maxHp; if (m !== f.maxHp) { f.hp = f.hp / f.maxHp * m; f.rastro = f.hp; f.maxHp = m; } } }

const lados = (f) => (f.dir === 1 ? { E: 'E', D: 'D' } : { E: 'D', D: 'E' }); // na guarda espelhada, a frente é o outro lado
function nomeGolpe(f) {
  const d = f.def.falta, l = lados(f), semE = d['braco' + l.E], semD = d['braco' + l.D], solto = f.def.membros.some((m) => m.golpe === f.golpe), semPernas = d.pernaE && d.pernaD;
  if (semPernas && f.golpe !== 'punch') return solto ? 'jab' : 'cabecada';
  if (f.golpe === 'rasteira' || f.golpe === 'agarrao' || f.golpe === 'forte') return f.golpe;
  if (f.golpe === 'special') return 'especial';
  if (f.golpe === 'extra') return f.chao ? 'chute' : 'aereo';
  if (semE && semD) return solto ? 'jab' : 'cabecada';
  const n = ['jab', 'cruzado', 'gancho'][f.combo];
  return n === 'jab' && semE ? 'cruzado' : n !== 'jab' && semD ? 'jab' : n;
}
function bate(f, tipo, livre) {
  if (f.gt > 0 || f.cd > 0 || f.dor > 0 || f.esq > 0) return false;
  if ((tipo === 'rasteira' || tipo === 'agarrao') && !f.chao) return false;
  f.defende = false; f.carga = 0;
  if (tipo === 'special' && !livre) { if (f.sp < 100) return false; f.sp = 0; }
  if (tipo === 'punch') { f.combo = f.comboT > 0 ? (f.combo + 1) % 3 : 0; f.comboT = 50; }
  f.golpe = tipo; f.acertou = false; f.gt = GOLPES[tipo].t; f.cd = GOLPES[tipo].cd; SOM.vento(); return true;
}
const fase = (f) => 1 - f.gt / GOLPES[f.golpe].t;
const estica = (f) => { if (!f.golpe || f.gt <= 0) return 0; const p = fase(f); return p < 0.24 ? 0 : p < 0.42 ? 1 - (1 - (p - 0.24) / 0.18) ** 2 : p < 0.6 ? 1 : 1 - smooth(0.6, 1, p); };
const trocaPernas = (p) => { const o = { ...p, hipYaw: -p.hipYaw * 0.6, chestYaw: -p.chestYaw * 0.5 }; for (const k of 'FHLYPT') { o['pE' + k] = p['pD' + k] * (k === 'L' || k === 'Y' ? -1 : 1); o['pD' + k] = p['pE' + k] * (k === 'L' || k === 'Y' ? -1 : 1); } return o; };

const semPernas = (f, p) => { const i = f.def.falta.pernaE > 1 && f.def.falta.pernaD > 1; p.hipH = i ? 0.02 : 0.46; p.hipF = 0; p.pEF = 0.1; p.pDF = -0.05; p.pEH = p.pDH = 0; p.sobe = f.chao ? Math.abs(Math.sin(f.fase)) * 0.12 * f.amp : 0; }; // sem pernas: apoia no quadril ou nos joelhos e pula
function alvo(f) {
  const d = f.def.falta, l = lados(f), semFrente = d['perna' + l.E], semTras = d['perna' + l.D], nenhuma = semFrente && semTras, uma = (semFrente || semTras) && !nenhuma;
  if (f.hp <= 0) return f.ko < 0.38 ? POSES.quedaA : POSES.queda;
  if (f.caido > 0) { const c = f.caido; return c > 58 ? mix(POSES.dorAlto, POSES.quedaA, smooth(76, 62, c)) : c > 22 ? mix(POSES.quedaA, POSES.queda, smooth(58, 46, c)) : mix(POSES.guarda, POSES.queda, smooth(0, 22, c)); } // cai e levanta
  if (f.esq > 0) return POSES.esquiva;
  if (f.carga > 0 && f.gt <= 0) { const p = mix(POSES.guarda, POSES.forteP, smooth(0, 14, f.carga)); p.hipH += Math.sin(quadro * 0.9) * 0.004 * (f.carga > 30 ? 1 : 0); return p; }
  if (f.defende && f.chao && f.gt <= 0 && f.dor <= 0) return POSES.defesa;
  const base = f.chao ? POSES.guarda : POSES.salto; let p;
  if (f.gt > 0) {
    const n = nomeGolpe(f), t = fase(f), prep = POSES[n + 'P']; let g = POSES[n], pr = prep;
    if ((n === 'chute' || n === 'aereo' || n === 'especial') && semTras) { g = trocaPernas(g); pr = trocaPernas(pr); }
    p = t < 0.24 ? mix(base, pr, smooth(0, 0.2, t)) : t < 0.6 ? mix(pr, g, estica(f)) : mix(base, g, estica(f));
    if (uma && (n === 'chute' || n === 'especial')) p.sobe += 0.22 * estica(f);
    if (nenhuma) { semPernas(f, p); p.hipF = 0.75 * estica(f); p.sobe += 0.45 * estica(f); } // dá o bote
    return p;
  }
  if (f.dor > 0) p = { ...(f.dorBaixo ? POSES.dorBaixo : POSES.dorAlto) };
  else if (!f.chao) p = { ...POSES.salto };
  else if (venceu === f && modo === 'luta' && quadro - fimQ > 70) { p = { ...POSES.vitoria }; const b = Math.sin(quadro * 0.12); p.hEU += b * 0.05; p.hDU += b * 0.05; p.hipH -= Math.abs(b) * 0.012; }
  else {
    p = { ...POSES.guarda }; const t = quadro * 0.085 + (f.lado === 'p2' ? 2 : 0), b = Math.sin(t), c = Math.cos(t * 0.5); // respira e balança
    p.hipH += b * 0.012; p.hipF += c * 0.02; p.hEU += b * 0.02; p.hDU -= b * 0.015; p.hEF += c * 0.03; p.chestYaw += c * 3; p.headY += c * 2;
    const s = Math.sin(f.fase), k = Math.cos(f.fase), a = f.amp;
    p.pEF += s * 0.17 * a; p.pEH += Math.max(0, k) * 0.13 * a; p.pDF -= s * 0.17 * a; p.pDH += Math.max(0, -k) * 0.13 * a; p.hipH -= Math.abs(s) * 0.02 * a; p.pEP += Math.max(0, k) * 14 * a; p.chestYaw += s * 5 * a;
  }
  if (nenhuma) semPernas(f, p);
  if (uma) { // uma perna só: apoia no centro e anda pulando
    const s = semFrente ? 'pD' : 'pE', o = semFrente ? 'pE' : 'pD';
    if (f.chao) { p[s + 'F'] = p.hipF + 0.02; p[s + 'L'] = semFrente ? -0.05 : 0.05; p[s + 'P'] = 6; p.sobe += Math.abs(Math.sin(f.fase)) * 0.1 * f.amp; p.hipH = Math.min(p.hipH, 0.93); }
    p[s + 'H'] = f.chao ? 0 : p[s + 'H']; p[o + 'F'] = p.hipF + 0.12; p[o + 'H'] = 0.32; p[o + 'L'] = semFrente ? 0.12 : -0.12;
  }
  return p;
}
const T1 = new THREE.Vector3();
function anima(f, ja) {
  const h = f.h3; if (!h) return;
  const a = alvo(f), v = ja || !f.pose ? 1 : f.hp <= 0 || f.caido > 22 ? 0.16 : f.caido > 0 ? 0.25 : f.gt > 0 ? 0.62 : f.esq > 0 || f.defende ? 0.45 : f.dor > 0 ? 0.42 : 0.2;
  f.pose = v === 1 ? { ...a } : mix(f.pose, a, v);
  if (--f.pisca < 0) f.pisca = 90 + Math.random() * 160;
  const p = { ...f.pose }; if (f.pisca < 7) p.pisca = Math.max(p.pisca, Math.sin(f.pisca / 7 * Math.PI));
  if (f.golpe === 'special' && f.gt > 0) p.giro = -360 * smooth(0.06, 0.44, fase(f)) * (fase(f) < 0.999 ? 1 : 0), p.sobe += Math.sin(clamp(fase(f) / 0.6, 0, 1) * Math.PI) * 0.12;
  h.golpeAtual = { tipo: f.golpe, ext: estica(f) }; h.air = !f.chao; h.pose(p, f.dir === -1, quadro / 60, f.vx); coloca(f);
}
function coloca(f) { const h = f.h3; h.root.position.set((f.x - W / 2) * K, (CHAO - f.y) * K - h.floor, f.lado === 'p1' ? 0.35 : -0.35); h.root.rotation.y = f.dir * Math.PI / 2; }
const pontoGolpe = (f) => { const n = nomeGolpe(f), P = f.h3.points, d = f.def.falta, l = lados(f); return n === 'jab' ? P.hE : n === 'cabecada' ? P.cabeca : n === 'agarrao' ? P.hD : n === 'chute' || n === 'aereo' || n === 'especial' || n === 'rasteira' ? (d['perna' + l.D] ? P.pE : P.pD) : P.hD; };

let fimQ = 0;
function acerta(f, o) {
  if (f.acertou || f.hp <= 0 || o.hp <= 0 || !f.golpe || estica(f) < 0.72) return;
  const q = pontoGolpe(f), px = q.z / K, py = f.y - (q.y - f.h3.floor) / K, alt = o.h3.height / K, dx = (o.x - f.x) * f.dir;
  const folga = f.golpe === 'special' ? 20 : 13;
  const pega = (a, b) => a > -6 && a + folga >= dx - 13 && a - folga <= dx + 40 && b + 14 >= o.y - alt && b - 14 <= o.y;
  let ok = dx >= -6 && px + folga >= dx - 13 && py + 12 >= o.y - alt && py - 12 <= o.y, batY = py;
  if (!ok) for (const w of f.h3.pontas()) { const a = (w.x / K + W / 2 - f.x) * f.dir, b = CHAO - w.y / K; if (pega(a, b)) { ok = true; batY = b; break; } }
  const tipo = f.golpe;
  if (tipo === 'agarrao') ok = dx > -6 && dx < 60 && Math.abs(o.y - f.y) < 24; // agarra quem está colado
  if (tipo === 'rasteira' && !o.chao) ok = false; // pulou por cima
  if (!ok || o.caido > 0 || o.esq > 6) return;
  const g = GOLPES[tipo], defendeu = o.defende && o.chao && o.dor <= 0 && o.dir === -f.dir && tipo !== 'rasteira' && tipo !== 'agarrao', derruba = !defendeu && (tipo === 'rasteira' || tipo === 'agarrao' || tipo === 'forte');
  let dano = Math.round(g.dmg * (f === p2 && RIVAL[st.nivel] ? RIVAL[st.nivel].d : 1));
  if (defendeu) { // segurou na guarda: pouco dano, recua um pouco e enche a barra
    dano = Math.max(1, Math.round(dano * 0.15)); f.acertou = true; o.hp = Math.max(0, o.hp - dano); o.vx = f.dir * g.kb * 0.45; o.sp = Math.min(100, o.sp + 6); f.cd += 6; parada = 3; SOM.batida(1);
    textos.push({ t: 'defendeu', p: new THREE.Vector3((o.x - W / 2) * K, (CHAO - o.y + alt) * K + 1.2, 0), v: 40 }); if (o.hp > 0) return;
  }
  f.acertou = true; o.hp = Math.max(0, o.hp - (defendeu ? 0 : dano)); o.dor = derruba ? 78 : tipo === 'punch' ? 16 : 24; o.caido = derruba ? 78 : 0; o.defende = false; o.carga = 0;
  if (tipo === 'agarrao') { o.vy = -7.5; o.chao = false; o.vx = f.dir * g.kb; } o.dorBaixo = f.golpe === 'rasteira' || (f.golpe !== 'punch' ? py > o.y - alt * 0.68 : f.combo === 1 && Math.random() < 0.4);
  o.gt = 0; o.golpe = null; o.recuo = 0; o.vx = f.dir * g.kb; f.sp = Math.min(100, f.sp + g.sp); o.sp = Math.min(100, o.sp + 8); parada = g.stop; treme = g.stop * 0.09;
  T1.set((o.x - W / 2) * K - f.dir * 1.5, clamp((CHAO - batY) * K, (CHAO - o.y) * K + 2, (CHAO - o.y + alt) * K - 1), 1.4); C3.impacto(T1, f.dir, g.stop / 3); SOM.batida(g.stop); if (st.sangue && !o.dorBaixo && (o.hp < o.maxHp * 0.75 || g.dmg > 12)) { T1.y = Math.min(T1.y, (CHAO - o.y + alt) * K - 2.2); C3.sangra(T1, f.dir, 4 + g.stop + (o.hp <= 0 ? 14 : 0)); }
  textos.push({ t: '-' + dano, p: new THREE.Vector3(T1.x, (CHAO - o.y + alt) * K + 1.2, 0), v: 48 });
  if (derruba && o.hp > 0) { setTimeout(SOM.queda, tipo === 'agarrao' ? 450 : 150); textos.push({ t: { rasteira: 'Rasteira!', agarrao: 'Arremesso!', forte: 'Derrubou!' }[tipo], p: new THREE.Vector3((o.x - W / 2) * K, (CHAO - o.y + alt) * K + 3.4, 0), v: 55 }); }
  if (o.hp <= 0) { venceu = f; fimQ = quadro; parada = 10; lento = 70; o.vy = -5.5; o.vx = f.dir * 5; o.chao = false; setTimeout(SOM.queda, 700); setTimeout(SOM.gongo, 900); }
}
const pula = (f) => { f.vy = -f.def.jumpForce; f.chao = false; SOM.pulo(); };
function esquiva(f) { if (f.esqCd > 0 || f.gt > 0 || f.dor > 0 || !f.chao) return false; f.esq = 16; f.esqCd = 40; f.defende = false; f.carga = 0; SOM.vento(); return true; }
function jogador() {
  if (p1.dor > 0 || p1.esq > 0) { p1.defende = false; return; }
  // segurar J carrega o soco forte; soltar com a carga cheia dispara
  if (keys.KeyJ) { if (++p1.segura > 16 && p1.gt <= 0 && p1.cd <= 0 && p1.chao) p1.carga++; } else { if (p1.carga >= 30 && bate(p1, 'forte')) toque.KeyJ = 0; p1.segura = 0; p1.carga = 0; }
  p1.defende = !!keys.KeyS && p1.chao && p1.gt <= 0 && p1.carga <= 0;
  if (toque.KeyQ && esquiva(p1)) { toque.KeyQ = 0; return; }
  // J e K quase juntos: se um golpe acabou de começar, vira agarrão
  if (toque.KeyJ && toque.KeyK && (p1.golpe === 'punch' || p1.golpe === 'extra') && fase(p1) < 0.33 && !p1.acertou) { p1.gt = p1.cd = 0; p1.golpe = null; }
  if (toque.KeyI || (toque.KeyJ && toque.KeyK)) { if (bate(p1, 'agarrao')) { toque.KeyI = toque.KeyJ = toque.KeyK = 0; return; } }
  if (toque.KeyU || (keys.KeyS && toque.KeyK)) { if (bate(p1, 'rasteira')) { toque.KeyU = toque.KeyK = 0; return; } }
  if (p1.defende || p1.carga > 0) { p1.vx *= 0.6; if (p1.gt <= 0) p1.dir = p2.x >= p1.x ? 1 : -1; return; }
  const d = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0); if (d) p1.vx = d * p1.def.speed * (d === p1.dir ? 1 : 0.8); else p1.vx *= 0.75;
  if (p1.gt <= 0) p1.dir = p2.x >= p1.x ? 1 : -1;
  if ((keys.KeyW || toque.KeyW) && p1.chao) { toque.KeyW = 0; pula(p1); }
  for (const [c, t] of [['KeyL', 'special'], ['KeyK', 'extra'], ['KeyJ', 'punch']]) if ((c === 'KeyJ' ? toque[c] : keys[c] || toque[c]) && bate(p1, t) && c === 'KeyL') toque[c] = 0;
}
// Rival: nos níveis espertos ele mantém a distância, foge do golpe que vê chegando,
// entra para castigar quando o jogador erra e emenda sequências.
const IA = { viu: 0, plano: 0, alvo: 70 };
function rival() {
  p2.defende = IA.def > 0 && p2.chao && p2.gt <= 0 && p2.dor <= 0; if (IA.def > 0) IA.def--;
  if (p2.dor > 0 || p2.esq > 0) { IA.viu = 0; IA.def = 0; return; }
  const n = RIVAL[st.nivel], dx = p1.x - p2.x, ad = Math.abs(dx), lado = Math.sign(dx) || 1;
  if (p2.gt <= 0) p2.dir = lado;
  if (!n) { p2.vx *= 0.72; return; }
  const vel = p2.def.speed * n.v, ataca = (t) => bate(p2, t);
  const escolhe = () => (p2.sp >= 100 && ad < 88 ? 'special' : ad > 60 ? 'extra' : Math.random() < 0.7 ? 'punch' : 'extra');
  if (!n.esperto) { // fácil e normal
    if (p2.recuo > 0) { p2.recuo--; p2.vx = -lado * vel * 0.75; } else if (ad > 62) p2.vx = lado * vel;
    else { p2.vx *= 0.72; if (Math.random() < 0.012) p2.recuo = 22; else if (p2.comboT > 28 && p2.combo < 2 && p2.gt <= 0 && Math.random() < n.a * 4 * n.c) ataca('punch'); else if (Math.random() < n.a) ataca(escolhe()); }
    if (p1.gt > 0 && ad < 70 && Math.random() < n.le / 20) p2.recuo = 12;
    if (p1.gt > 0 && ad < 80 && Math.random() < n.b / 12) IA.def = 20;
    if (p1.defende && ad < 58 && Math.random() < n.ru / 25) ataca(Math.random() < 0.5 ? 'rasteira' : 'agarrao');
    if (p2.chao && Math.random() < n.p) pula(p2);
    return;
  }
  // 1. viu o jogador armar um golpe: decide uma vez se esquiva, depois do tempo de reação
  if (p1.gt > 0 && p1.golpe && !IA.viu) { const r = Math.random(), baixo = p1.golpe === 'rasteira' || p1.golpe === 'agarrao'; IA.viu = { em: quadro + n.t, foge: r < n.le || (baixo && r < n.le + n.b), def: !baixo && r >= n.le && r < n.le + n.b, esq: Math.random() < 0.5 }; }
  if (!p1.golpe) IA.viu = 0;
  const alcanceDele = p1.golpe === 'special' ? 100 : 80;
  if (IA.viu && quadro >= IA.viu.em && ad < alcanceDele && p2.gt <= 0) {
    if (IA.viu.def) { IA.def = 14; p2.vx *= 0.6; return; }
    if (IA.viu.foge) { if (IA.viu.esq && esquiva(p2)) return; p2.vx = -lado * vel * 1.5; return; }
  }
  // quem fica parado defendendo leva rasteira ou agarrão
  if (p1.defende && ad < 58 && p2.gt <= 0 && Math.random() < n.ru * 0.25) { ataca(Math.random() < 0.5 ? 'rasteira' : 'agarrao'); return; }
  if (p1.caido > 0) { p2.vx = ad < 70 ? -lado * vel * 0.6 : p2.vx * 0.7; return; } // espera ele levantar
  // 2. o jogador errou e está se recuperando: entra e castiga
  const aberto = p1.gt <= 0 && p1.cd > 3 && p1.dor <= 0;
  if (aberto && ad < 115 && Math.random() < n.pu) { if (ad > 56) p2.vx = lado * vel * 1.45; else ataca(p1.cd > 14 && Math.random() < 0.3 ? 'forte' : escolhe()); return; }
  if (p1.dor > 0 && ad < 70) { ataca(p2.comboT > 0 && Math.random() < n.c ? 'punch' : escolhe()); return; } // emenda enquanto ele sente
  // 3. sequência de socos já começada
  if (p2.comboT > 0 && p2.combo < 2 && p2.gt <= 0 && ad < 64 && Math.random() < n.c) { ataca('punch'); return; }
  // 4. jogador no ar vindo: sai da frente ou recebe com chute
  if (!p1.chao && ad < 90) { if (ad < 66 && Math.random() < 0.35) ataca('extra'); else p2.vx = -lado * vel; return; }
  // 5. distância: fica na beira do alcance e entra de repente
  if (--IA.plano <= 0) { IA.plano = 18 + Math.random() * 40; IA.alvo = Math.random() < 0.6 ? 74 + Math.random() * 18 : 52; }
  if (ad > IA.alvo + 6) p2.vx = lado * vel; else if (ad < IA.alvo - 10 && IA.alvo > 60) p2.vx = -lado * vel * 0.8; else p2.vx *= 0.7;
  if (ad < 62 && Math.random() < n.a) ataca(escolhe());
  else if (ad < 90 && p1.gt <= 0 && Math.random() < n.a * 0.35) { IA.alvo = 50; IA.plano = 25; }
  if (p2.chao && Math.random() < n.p) pula(p2);
}
function tempos(f) { if (f.cd > 0) f.cd--; if (f.dor > 0) f.dor--; if (f.caido > 0) f.caido--; if (f.esq > 0) f.esq--; if (f.esqCd > 0) f.esqCd--; if (f.comboT > 0) f.comboT--; if (f.gt > 0 && --f.gt === 0) f.golpe = null; }
function move(f) {
  tempos(f);
  if (venceu && f.chao) f.vx *= 0.86; else if (f.dor > 0) f.vx *= 0.92; if (f.hp <= 0) f.ko = Math.min(1, f.ko + 0.022);
  if (f.dor <= 0) f.rastro = Math.max(f.hp, f.rastro - f.maxHp * 0.012);
  if (f.esq > 0) { if (f.esq > 5) f.vx = -f.dir * f.def.speed * 2.1; else f.vx *= 0.6; }
  if (f.caido > 0 && f.chao) f.vx *= 0.85;
  if (f.gt > 0 && f.chao) { f.vx *= 0.8; const t = fase(f); if (t > 0.2 && t < 0.42) f.x += f.dir * ({ special: 3.4, extra: 0.5, agarrao: 2, rasteira: 1.4, forte: 2.4 }[f.golpe] || 0.9); }
  f.vy += GRAV; f.x += f.vx; f.y += f.vy; if (f.y >= CHAO) { f.y = CHAO; f.vy = 0; f.chao = true; }
  const anda = Math.abs(f.vx) > 0.5 && f.chao && f.dor <= 0 && f.hp > 0 && f.esq <= 0; f.amp += ((anda ? 1 : 0) - f.amp) * 0.22; if (anda) f.fase += 0.2 * Math.sign(f.vx * f.dir); f.x = clamp(f.x, 40, W - 40);
}
function separa() { if (p1.hp <= 0 || p2.hp <= 0 || Math.abs(p1.y - p2.y) > 70) return; const d = p2.x - p1.x, e = 46 - Math.abs(d); if (e <= 0) return; const s = (d || p1.dir) > 0 ? 1 : -1, q = Math.min(e / 2, 4); p1.x = clamp(p1.x - s * q, 40, W - 40); p2.x = clamp(p2.x + s * q, 40, W - 40); }

function passo() {
  quadro++; camera(); C3.passo(); treme *= 0.86; textos.forEach((t) => { t.v--; t.p.y += 0.045; }); while (textos[0]?.v <= 0) textos.shift();
  if (modo === 'editar') {
    const f = ed; tempos(f); for (const [c, t] of [['KeyJ', 'punch'], ['KeyK', 'extra'], ['KeyL', 'special'], ['KeyU', 'rasteira'], ['KeyI', 'agarrao'], ['KeyO', 'forte']]) if (toque[c] && f.gt <= 0) { f.dir = 1; bate(f, t, true); toque[c] = 0; }
  } else {
    if (parada > 0) { parada--; return; }
    if (lento > 0) { lento--; if (lento % 3) return; }
    if (!venceu) { (window.__bot || jogador)(); rival(); }
    move(p1); move(p2); separa(); anima(p1); anima(p2); if (!venceu) { acerta(p1, p2); acerta(p2, p1); }
  }
  for (const k in toque) if (toque[k] > 0) toque[k]--;
}

/* ========== Câmera ========== */
const olho = new THREE.Vector3(0, 12, 60), mira = new THREE.Vector3(0, 9, 0), orb = { a: 0.35, b: 0.06, d: 46, y: 9, x: 0 }, orbA = { ...orb };
function camera() {
  const c = C3.cam, asp = c.aspect, tan = Math.tan(c.fov * Math.PI / 360);
  if (modo === 'editar') {
    for (const k in orb) orbA[k] += (orb[k] - orbA[k]) * 0.22; const { a, b, d, y } = orbA; mira.set(0, y, 0); olho.set(Math.sin(a) * Math.cos(b) * d, y + Math.sin(b) * d, Math.cos(a) * Math.cos(b) * d); olho.y = Math.max(0.8, olho.y); c.position.copy(olho); c.lookAt(mira); return;
  }
  const dist = Math.abs(p1.x - p2.x) * K, alto = Math.max(CHAO - p1.y, CHAO - p2.y) * K, larg = dist + (venceu ? 48 : 27), alt = Math.max(venceu ? 31 : 24, alto + 24), d = Math.max(alt / 2 / tan, larg / 2 / tan / asp), mx = ((p1.x + p2.x) / 2 - W / 2) * K;
  T1.set(mx, (venceu ? 11 : 9) + alto * 0.42, 0); mira.lerp(T1, 0.09); T1.set(mx * 0.9, 11 + alto * 0.35, d); olho.lerp(T1, 0.07);
  const t = calma.matches ? 0 : treme; c.position.set(olho.x + (Math.random() - 0.5) * t, olho.y + (Math.random() - 0.5) * t, olho.z); c.lookAt(mira);
}
const calma = matchMedia('(prefers-reduced-motion: reduce)');

/* ========== Tela ========== */
const cv = $('jogo'); let dpr = Math.min(matchMedia('(pointer: coarse)').matches ? 1.5 : 2, devicePixelRatio || 1); // deitado a tela fica maior: 1,5x no celular mantém a luta lisa
function tamanho() { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; C3.r.setPixelRatio(dpr); C3.r.setSize(w, h, false); C3.cam.aspect = w / h; C3.cam.updateProjectionMatrix(); }
const memo = {}; function hud(id, v, barra) { if (memo[id] === v) return; memo[id] = v; if (barra) $(id).style.transform = `scaleX(${v})`; else $(id).textContent = v; }
function placar() {
  for (const f of [p1, p2]) { const u = f.h3.skinMat.userData.u.uDano, a = modo === 'luta' && st.sangue ? 1 - f.hp / f.maxHp : 0; u.value += (a - u.value) * 0.08; if (!a) u.value = 0; }
  for (const f of [p1, p2]) { const l = f.lado; hud(l + '-nome', f.def.nome); hud(l + '-num', String(Math.ceil(f.hp))); hud(l + '-hp', f.hp / f.maxHp, 1); hud(l + '-ras', f.rastro / f.maxHp, 1); hud(l + '-sp', f.sp / 100, 1); $(l + '-sp').classList.toggle('cheio', f.sp >= 100); }
  const fim = modo === 'luta' && venceu && quadro - fimQ > 60; $('fim').hidden = !fim; if (fim) hud('fim-nome', `${venceu.def.nome || 'Lutador'} venceu!`);
  const box = $('danos'); while (box.children.length < textos.length) box.append(document.createElement('b')); while (box.children.length > textos.length) box.lastChild.remove();
  textos.forEach((t, i) => { const e = box.children[i]; T1.copy(t.p).project(C3.cam); e.textContent = t.t; e.style.transform = `translate(${(T1.x * 0.5 + 0.5) * cv.clientWidth}px, ${Math.max(22, (0.5 - T1.y * 0.5) * cv.clientHeight)}px) translate(-50%,-50%)`; e.style.opacity = Math.min(1, t.v / 18); });
}
let ant = 0, acum = 0, media = 16, medidos = 0;
function laco(t) {
  requestAnimationFrame(laco); const dt = t - ant; ant = t; if (document.hidden || window.__oculto) return;
  acum += clamp(dt, 0, 100); if (window.__trava) acum = 0; while (acum >= PASSO) { passo(); acum -= PASSO; }
  if (modo === 'editar') editorQuadro();
  C3.r.render(C3.s, C3.cam); placar();
  if (dt < 200) { media = media * 0.95 + dt * 0.05; if (++medidos > 90 && !window.__fixo && media > 27 && dpr > 0.7) { dpr = Math.max(0.7, dpr * 0.8); medidos = 0; media = 16; if (dpr < 1 && C3.key.shadow.mapSize.x > 1024) { C3.key.shadow.mapSize.set(1024, 1024); C3.key.shadow.map?.dispose(); C3.key.shadow.map = null; } tamanho(); } } // celular mais simples: baixa a resolução sozinho
}

/* ========== Edição ========== */
let ed, posEd = 'parado', pend = false, ultB = 0; const hist = [];
const guardaHist = () => { const s = JSON.stringify(def()); if (hist.at(-1)?.s !== s) hist.push({ lado: st.lado, s }); if (hist.length > 40) hist.shift(); $('desfazer').disabled = !hist.length; };
function desfaz() { const h = hist.pop(); $('desfazer').disabled = !hist.length; if (!h) return; st.lado = h.lado; st[h.lado] = JSON.parse(h.s); remonta(); painel(); vidaMax(); salva(); }
function editorQuadro() {
  if (esc && pincel.modo !== 'mover') { const h = mirar(esc.e); if (h) esculpe(esc.e, h); } // segurar parado continua esculpindo
  if (pend && performance.now() - ultB > 70) { pend = false; monta(st.lado); ultB = performance.now(); }
  const f = ed, h = f.h3;
  if (f.gt > 0) { anima(f); h.root.rotation.y = 0; } else { const a = posEd === 'guarda' ? alvo(f) : { ...POSES.parado, hipH: 0.985 + Math.sin(quadro * 0.05) * 0.002, chestYaw: Math.sin(quadro * 0.025) * 1.2 }; if (posEd !== 'guarda' && f.def.falta.pernaE && f.def.falta.pernaD) semPernas(f, a); else if (posEd !== 'guarda' && (f.def.falta.pernaE || f.def.falta.pernaD)) { const s = f.def.falta.pernaE ? 'pD' : 'pE'; a[s + 'F'] = 0; a[s + 'L'] *= 0.35; } f.pose = f.pose ? mix(f.pose, a, 0.2) : a; h.golpeAtual = {}; h.pose(f.pose, false, quadro / 60, 0); }
  h.root.position.set(0, -h.floor, 0); h.root.rotation.y = 0;
}
// Se algo der errado ao montar, volta ao último lutador que funcionou em vez de sumir com ele
const bom = {};
function monta(l) {
  try { gente[l].build(st[l]); bom[l] = JSON.stringify(st[l]); }
  catch (e) { console.error(e); if (bom[l]) { st[l] = JSON.parse(bom[l]); gente[l].build(st[l]); setTimeout(painel); } aviso('Essa mudança deu erro e foi desfeita.'); }
}
function remonta(tudo) { monta(st.lado); if (tudo) for (const l of ['p1', 'p2']) monta(l); if (modo === 'editar') novoEd(); else { anima(p1, true); anima(p2, true); } }
function novoEd() { ed = cria(st.lado, W / 2, 1); gente.p1.root.visible = st.lado === 'p1'; gente.p2.root.visible = st.lado === 'p2'; }
function setModo(m) {
  if (m === modo) return; modo = m; solta(); if (m === 'editar') deita(false); document.body.classList.toggle('editando', m === 'editar'); $('modo').textContent = m === 'editar' ? 'Voltar à luta' : 'Personalizar';
  if (m === 'editar') { novoEd(); Object.assign(orbA, orb); textos.length = 0; } else { gente.p1.root.visible = gente.p2.root.visible = true; anel.visible = false; if (pend) { pend = false; monta(st.lado); } anima(p1, true); anima(p2, true); }
}
const FOCO = { corpo: [46, 9], rosto: [11.5, 0], cabelo: [13, 0], roupas: [46, 9], extras: [54, 9], esculpir: [40, 9], geral: [46, 9] };
function foca(aba) { const [d, y] = FOCO[aba] || FOCO.geral, alto = gente[st.lado].height; orb.d = d; orb.y = y || alto - 1.2; if (C3.cam.aspect < 1.2) orb.d *= 1.05; }
const muda = () => { setModo('editar'); pend = true; salva(); };

/* girar, aproximar e esculpir na tela */
const dedos = new Map(), raio = new THREE.Raycaster(), pt = new THREE.Vector2(), anel = new THREE.Mesh(new THREE.TorusGeometry(1, 0.025, 8, 48), new THREE.MeshBasicMaterial({ color: 0xfde047, depthTest: false, transparent: true, opacity: 0.9 })); anel.renderOrder = 99; anel.visible = false;
const pincel = { modo: 'puxar', raio: 1.1, forca: 0.5, espelho: true }; let esc = null, pinca = 0, arr = null, mexeu = false, membroSel = null;
const mirar = (e) => { const r = cv.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); raio.setFromCamera(pt, C3.cam); return gente[st.lado].pick(raio); };
function esculpe(e, h) {
  const P = gente[st.lado], sc = pincel.modo === 'mover' ? 1 : 0.05 * pincel.forca; let dir = null;
  if (pincel.modo === 'mover') { const k = 2 * orbA.d * Math.tan(C3.cam.fov * Math.PI / 360) / cv.clientHeight; dir = new THREE.Vector3((e.clientX - esc.x) * k, -(e.clientY - esc.y) * k, 0).applyQuaternion(C3.cam.quaternion).applyQuaternion(P.bones.find((b) => b.name === esc.osso).getWorldQuaternion(new THREE.Quaternion()).invert()); esc.x = e.clientX; esc.y = e.clientY; }
  P.sculpt(def(), pincel.modo === 'mover' ? esc.v : h.v, pincel.raio, sc, pincel.modo, dir, pincel.espelho); esc.mexeu = true;
}
cv.addEventListener('pointerdown', (e) => {
  document.activeElement?.blur?.(); acorda(); if (modo === 'luta') { deita(true); if (venceu && quadro - fimQ > 70) reinicia(); return; }
  dedos.set(e.pointerId, [e.clientX, e.clientY]); cv.setPointerCapture(e.pointerId);
  if (abaAtual === 'extras' && dedos.size === 1) { mirar(e); const m = gente[st.lado].pickMembro(raio); if (m) { guardaHist(); arr = m; if (membroSel !== m) { membroSel = m; painel(); } return; } }
  if (abaAtual === 'esculpir' && dedos.size === 1) { const h = mirar(e); if (h) { guardaHist(); esc = { v: h.v, osso: h.osso, x: e.clientX, y: e.clientY, e: { clientX: e.clientX, clientY: e.clientY } }; if (pincel.modo !== 'mover') esculpe(e, h); } } else esc = null;
});
cv.addEventListener('pointermove', (e) => {
  if (modo !== 'editar') return;
  if (abaAtual === 'esculpir' && (e.pointerType === 'mouse' || esc)) { const h = mirar(e); anel.visible = !!h; if (h) { anel.position.copy(h.ponto); anel.scale.setScalar(pincel.raio); anel.quaternion.copy(C3.cam.quaternion); } if (esc) { if (pincel.modo === 'mover') esculpe(e, h); else esc.e = { clientX: e.clientX, clientY: e.clientY }; return; } }
  if (arr) { const h = mirar(e), m = def().membros.find((x) => x.id === arr); if (h && m) { const o = ossoDe(h.osso), B = gente[st.lado].bones.find((b) => b.name === o); m.osso = o; m.pos = B.worldToLocal(h.ponto.clone()).toArray().map((q) => +clamp(q, -12, 12).toFixed(3)); mexeu = true; muda(); } return; }
  const a = dedos.get(e.pointerId); if (!a) return;
  if (dedos.size === 2) { dedos.set(e.pointerId, [e.clientX, e.clientY]); const [p, q] = [...dedos.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (pinca) orb.d = clamp(orb.d * pinca / d, 7, 220); pinca = d; return; }
  orb.a -= (e.clientX - a[0]) * 0.009; const dy = e.clientY - a[1]; if (e.shiftKey || orb.d < 24) orb.y = clamp(orb.y + dy * orb.d * 0.0011, 1, 24); else orb.b = clamp(orb.b + dy * 0.005, -0.25, 0.9); dedos.set(e.pointerId, [e.clientX, e.clientY]);
});
const fimDedo = (e) => { dedos.delete(e.pointerId); pinca = 0; if (esc?.mexeu) { muda(); }  esc = null; if (arr && mexeu) painel(); arr = null; mexeu = false; };
cv.addEventListener('pointerup', fimDedo); cv.addEventListener('pointercancel', fimDedo); cv.addEventListener('pointerleave', () => { anel.visible = false; });
cv.addEventListener('wheel', (e) => { if (modo !== 'editar') return; e.preventDefault(); orb.d = clamp(orb.d * (1 + e.deltaY * 0.001), 7, 220); }, { passive: false });

/* ========== Painel ========== */
const el = (t, p = {}, ...c) => { const e = document.createElement(t); for (const k in p) if (k.startsWith('on')) e.addEventListener(k.slice(2), p[k]); else if (k in e && k !== 'list') e[k] = p[k]; else e.setAttribute(k, p[k]); e.append(...c.filter((x) => x != null)); return e; };
const pega = (o, c) => c.split('.').reduce((a, k) => a?.[k], o), poe = (o, c, v) => { const k = c.split('.'), u = k.pop(); k.reduce((a, q) => (a[q] ||= {}), o)[u] = v; };
let gravando = false; const inicio = () => { if (!gravando) { guardaHist(); gravando = true; } }, termino = () => { gravando = false; };
function regua(o, c, nome, a = -1, b = 1, depois = muda) {
  if (st.exagero && c.startsWith('d.')) { a = -4; b = 4; } const at = pega(o, c) ?? 0; a = Math.min(a, at); b = Math.max(b, at);
  const ini = pega(o, c) ?? 0, zero = a < 0, f = (v) => (zero ? (v > 0 ? '+' : '') + Math.round(v * 100) : Math.round(v * 100) + '%'), out = el('output', {}, f(ini));
  const i = el('input', { type: 'range', min: a, max: b, step: 0.01, value: ini, oninput: () => { inicio(); poe(o, c, +i.value); out.textContent = f(+i.value); depois(); }, onchange: termino });
  if (zero) i.addEventListener('dblclick', () => { i.value = 0; i.dispatchEvent(new Event('input')); termino(); });
  return el('label', {}, el('span', { className: 'val' }, nome, out), i);
}
const giro = (o, i, nome) => { const v = { a: o.giro[i] / 100 }; const r = regua(v, 'a', nome, -1.8, 1.8, () => { o.giro[i] = Math.round(v.a * 100); muda(); }); return r; };
const corDe = (o, c, nome, depois = muda) => el('label', {}, nome, el('input', { type: 'color', value: pega(o, c), oninput: (e) => { inicio(); poe(o, c, e.target.value); depois(); }, onchange: termino }));
const lista = (o, c, nome, op, depois = muda) => { const s = el('select', { onchange: () => { guardaHist(); poe(o, c, s.value); depois(); } }, ...Object.entries(op).map(([v, t]) => new Option(t, v))); s.value = pega(o, c); return el('label', {}, nome, s); };
const marca = (o, c, nome, depois = muda) => el('label', { className: 'marca' }, el('input', { type: 'checkbox', checked: !!pega(o, c), onchange: (e) => { guardaHist(); poe(o, c, e.target.checked); depois(); } }), nome);
const numero = (o, c, nome, passo) => el('label', {}, nome, el('input', { type: 'number', inputMode: 'decimal', step: passo, min: LIM[c][0], max: LIM[c][1], value: pega(o, c), oninput: (e) => { if (e.target.value !== '') { poe(o, c, num(e.target.value, pega(o, c), ...LIM[c])); vidaMax(); salva(); } }, onchange: (e) => { e.target.value = pega(o, c); } }));
const g2 = (...c) => el('div', { className: 'g2' }, ...c), h2 = (t) => el('h2', {}, t), dica = (t) => el('p', { className: 'dica' }, t), bot = (t, f, c = '') => el('button', { className: c, onclick: f }, t);
const seguro = (t, f, c = 'perigo') => { let q = 0; const b = bot(t, () => { if (q) { clearTimeout(q); q = 0; b.textContent = t; f(); } else { b.textContent = 'Toque de novo'; q = setTimeout(() => { q = 0; b.textContent = t; }, 2500); } }, c); return b; };
const bloco = (t, aberto, ...c) => el('details', { open: aberto }, el('summary', {}, t), ...c);

const ABAS = { geral: 'Lutador', corpo: 'Corpo', rosto: 'Rosto', cabelo: 'Pele e cabelo', roupas: 'Roupas', extras: 'Membros', esculpir: 'Esculpir' };
let abaAtual = 'geral', pecaSel = null;
function troca(novoDef) { guardaHist(); st[st.lado] = novoDef; pecaSel = null; remonta(); vidaMax(); salva(); painel(); }

const exag = () => marca(st, 'exagero', 'Sem limites (modo zoeira)', () => { salva(); painel(); });
const PAG = {
  geral(d) {
    const sel = el('select', { onchange: () => { const c = st.elenco.find((x) => x.id === sel.value); if (c) troca(structuredClone(c)); } }), no = st.elenco.some((c) => c.id === d.id);
    if (!no) sel.append(new Option('(ainda não salvo)', '')); st.elenco.forEach((c) => sel.append(new Option(c.nome, c.id))); sel.value = no ? d.id : '';
    return [g2(el('label', {}, 'Lutador salvo', sel), el('label', {}, 'Nome', el('input', { type: 'text', value: d.nome, maxLength: 40, autocomplete: 'off', oninput: (e) => { d.nome = e.target.value; salva(); } }))),
      el('div', { className: 'linha' }, bot('Salvar no elenco', () => { d.nome = d.nome.trim() || 'Lutador'; const i = st.elenco.findIndex((c) => c.nome === d.nome); d.id = i >= 0 ? st.elenco[i].id : uid('c'); if (i >= 0) st.elenco[i] = structuredClone(d); else st.elenco.push(structuredClone(d)); salva(); painel(); aviso(`"${d.nome}" salvo no elenco`); }, 'forte'), no ? seguro('Excluir do elenco', () => { st.elenco = st.elenco.filter((c) => c.id !== d.id); salva(); painel(); }) : null),
      h2('Começar do zero'), el('div', { className: 'linha' }, bot('Homem musculoso', () => troca(novo({ musculo: 0.95, definicao: 0.9, roupas: [achar('Short de luta')] }))), bot('Mulher encorpada', () => troca(novo({ sexo: 'f', pele: 'f1', musculo: 0.7, gordura: 0.62, busto: 0.35, sobrancelha: '001', cabelo: { tipo: 'long01', cor: '#3a2114' }, d: { quadril: 0.5, gluteo: 0.45, coxaMusculo: 0.3, cintura: -0.25 }, roupas: [achar('Top esportivo'), achar('Legging')] }))), bot('Sorteio', () => troca(sorteia()))),
      h2('Força na luta'), el('div', { className: 'g3' }, numero(d, 'speed', 'Velocidade', 0.2), numero(d, 'jumpForce', 'Pulo', 0.5), numero(d, 'maxHp', 'Vida máx.', 10)),
      h2('Salvar, exportar e importar'), el('div', { className: 'linha' }, bot('Baixar tudo', baixa), bot('Abrir arquivo', () => $('arquivo').click()), seguro('Restaurar padrões', () => { padrao(); hist.length = 0; remonta(true); reinicia(); if (modo === 'editar') novoEd(); painel(); salva(); aviso('Padrões restaurados'); }, '')),
      dica('Tudo é salvo sozinho neste navegador. Baixe o arquivo para guardar uma cópia ou levar para outro aparelho.')];
  },
  corpo(d) {
    const X = st.exagero; return [exag(), g2(lista(d, 'sexo', 'Corpo', { m: 'Homem', f: 'Mulher' }, () => { d.pele = d.sexo + d.pele[1]; muda(); painel(); }), lista(d, 'traco', 'Traços', { europeu: 'Europeus', africano: 'Africanos', asiatico: 'Asiáticos' })),
      g2(regua(d, 'musculo', 'Músculos', 0, X ? 2.2 : 1), regua(d, 'definicao', 'Definição', 0, X ? 4 : 1.5), regua(d, 'gordura', 'Peso', 0, X ? 2.2 : 1), regua(d, 'altura', 'Altura', -1, X ? 4 : 1), regua(d, 'proporcao', 'Proporção atlética', 0, X ? 2 : 1), d.sexo === 'f' ? regua(d, 'busto', 'Busto') : null),
      ...DETALHES.corpo.map(([t, l], i) => bloco(t, i === 0, g2(...l.map(([k, n]) => regua(d, 'd.' + k, n))))), dica('Dois cliques em um controle o devolvem ao zero.')];
  },
  rosto(d) { return [exag()].concat(DETALHES.rosto.map(([t, l], i) => bloco(t, i < 2, g2(...l.map(([k, n]) => regua(d, 'd.' + k, n)))))); },
  cabelo(d) {
    return [h2('Pele'), g2(lista(d, 'pele', 'Tipo de pele', PELES), regua(d, 'tom', 'Mais escura / mais clara'), corDe(d, 'tinta', 'Cor por cima'), regua(d, 'tintaForca', 'Força da cor', 0, 1), regua(d, 'suor', 'Suor', 0, 1), lista(d, 'olhos', 'Olhos', OLHOS)),
      h2('Cabelo e pelos'), g2(lista(d, 'cabelo.tipo', 'Corte', HAIRS), corDe(d, 'cabelo.cor', 'Cor'), regua(d, 'cabelo.volume', 'Volume', 0, 1), lista(d, 'barba.tipo', 'Barba', { nenhuma: 'Sem barba', rala: 'Por fazer', curta: 'Curta', media: 'Média', longa: 'Longa' }), lista(d, 'sobrancelha', 'Sobrancelha', { '001': 'Fina', '006': 'Média', '010': 'Grossa', nenhuma: 'Sem' }))];
  },
  roupas(d) {
    const sel = d.roupas.find((r) => r.id === pecaSel) || d.roupas[0]; pecaSel = sel?.id; const re = () => { muda(); painel(); };
    const ul = el('ul', { className: 'pecas' }, ...d.roupas.map((r, i) => el('li', { className: r === sel ? 'on' : '' }, el('button', { className: 'nome', onclick: () => { pecaSel = r.id; painel(); } }, el('i', { style: `background:${r.cor}` }), WARDROBE[r.tipo].nome), el('button', { title: r.oculta ? 'Vestir' : 'Tirar', onclick: () => { guardaHist(); r.oculta = !r.oculta; re(); } }, r.oculta ? 'Vestir' : 'Tirar'), el('button', { title: 'Colocar por cima', disabled: i === d.roupas.length - 1, onclick: () => { guardaHist(); [d.roupas[i], d.roupas[i + 1]] = [d.roupas[i + 1], d.roupas[i]]; re(); } }, '↓'), el('button', { title: 'Remover', className: 'perigo', onclick: () => { guardaHist(); d.roupas.splice(i, 1); re(); } }, '✕'))));
    const out = [h2('Peças vestidas'), d.roupas.length ? ul : dica('Nenhuma peça. O lutador fica com a roupa de baixo.')];
    if (d.roupas.length) out.push(dica('Quem está mais abaixo na lista fica por cima no corpo.'));
    if (sel) {
      const casca = WARDROBE[sel.tipo].casca, c = [];
      if (casca || sel.tipo === 'luvas' || sel.tipo === 'camiseta') c.push(corDe(sel, 'cor', 'Cor')); if (casca || sel.tipo === 'luvas') c.push(corDe(sel, 'cor2', 'Cor da barra e detalhes'));
      if (casca) c.push(lista(sel, 'estampa', 'Estampa', { liso: 'Lisa', listraLado: 'Faixa lateral', listras: 'Listras', camuflado: 'Camuflado', duas: 'Duas cores', raios: 'Raios' }), lista(sel, 'tecido', 'Tecido', { algodao: 'Algodão', lycra: 'Lycra', cetim: 'Cetim', couro: 'Couro' }));
      if (sel.tipo === 'malha') c.push(regua(sel, 'manga', 'Manga', 0, 1), regua(sel, 'comprimento', 'Comprimento', 0, 1), regua(sel, 'gola', 'Decote', 0, 1), regua(sel, 'folga', 'Folga', 0, 1));
      if (sel.tipo === 'baixo') c.push(regua(sel, 'comprimento', 'Comprimento', 0, 1), regua(sel, 'cintura', 'Altura da cintura', 0, 1), regua(sel, 'folga', 'Folga', 0, 1));
      if (['botas', 'meias', 'faixas'].includes(sel.tipo)) c.push(regua(sel, 'comprimento', 'Altura', 0, 1)); if (sel.tipo === 'luvas') c.push(regua(sel, 'folga', 'Tamanho', 0, 1));
      if (!casca && sel.tipo !== 'luvas') c.push(regua(sel, 'folga', 'Folga', 0, 1));
      out.push(el('div', { className: 'caixa' }, el('strong', {}, WARDROBE[sel.tipo].nome), g2(...c), casca ? marca(sel, 'semBarra', 'Sem barra colorida') : null, !casca && !['luvas', 'camiseta'].includes(sel.tipo) ? marca(sel, 'tingir', 'Tingir', re) : null, sel.tingir && !casca ? corDe(sel, 'cor', 'Cor da tinta') : null, bot('Duplicar peça', () => { guardaHist(); const n = { ...sel, id: uid('r') }; d.roupas.push(n); pecaSel = n.id; re(); })));
    }
    out.push(h2('Adicionar peça'), ...MODELOS.map(([t, l], i) => bloco(t, i < 2, el('div', { className: 'linha' }, ...l.map(([n]) => bot('+ ' + n, () => { if (d.roupas.length >= 14) return aviso('Limite de 14 peças.'); guardaHist(); const p = achar(n); d.roupas.push(p); pecaSel = p.id; re(); }))))));
    return out;
  },
  extras(d) {
    const L = d.membros, sel = L.find((m) => m.id === membroSel) || L[0], re = () => { muda(); painel(); }; membroSel = sel?.id;
    const nome = (m) => TIPOS[m.tipo][0], falta = (k, t, op) => lista(d.falta, k, t, op, () => { d.falta[k] = +d.falta[k]; re(); });
    const poeNovo = (t) => { if (L.length >= 16) return aviso('Limite de 16 membros.'); guardaHist(); const e = L.filter((m) => m.tipo === t && m.lado === 'e').length, m = membro(t, e > L.filter((q) => q.tipo === t && q.lado === 'd').length ? 'd' : 'e'), n = L.filter((q) => q.tipo === t && q.lado === m.lado).length; if (n) { if (['braco', 'asa'].includes(t)) m.pos[1] -= 0.75 * n; else m.pos[2] -= 0.5 * n; } L.push(m); membroSel = m.id; re(); };
    const out = [h2('Adicionar um membro'), el('div', { className: 'linha' }, ...Object.keys(TIPOS).map((t) => bot('+ ' + TIPOS[t][0], () => poeNovo(t))))];
    if (L.length) out.push(dica('Arraste o membro na tela para grudar em outro lugar do corpo.'), el('ul', { className: 'pecas' }, ...L.map((m, i) => el('li', { className: m === sel ? 'on' : '' }, el('button', { className: 'nome', onclick: () => { membroSel = m.id; painel(); } }, `${i + 1}. ${nome(m)}`), el('button', { className: 'perigo', title: 'Remover', onclick: () => { guardaHist(); L.splice(i, 1); re(); } }, '✕')))));
    if (sel) {
      const corpo = ['braco', 'perna', 'cabeca'].includes(sel.tipo);
      out.push(el('div', { className: 'caixa' }, el('strong', {}, nome(sel)),
        g2(regua(sel, 'tam', 'Tamanho', 0.1, 5), corpo ? null : regua(sel, 'compr', 'Comprimento', 0.2, 5), lista(sel, 'osso', 'Preso em', OSSOS), lista(sel, 'golpe', 'Usar no golpe', { none: 'Nenhum', punch: 'Golpe 1 (J)', extra: 'Golpe 2 (K)', special: 'Especial (L)' }), ['bola', 'cauda'].includes(sel.tipo) || sel.tipo === 'cabeca' ? null : lista(sel, 'lado', 'Lado', { e: 'Esquerdo', d: 'Direito' }),
          regua(sel, 'pos.0', 'Para o lado', -6, 6), regua(sel, 'pos.1', 'Para cima', -6, 6), regua(sel, 'pos.2', 'Para a frente', -6, 6), giro(sel, 0, 'Inclinar'), giro(sel, 1, 'Virar'), giro(sel, 2, 'Tombar'), !corpo || sel.pintar ? corDe(sel, 'cor', 'Cor') : null),
        corpo ? marca(sel, 'pintar', 'Pintar de outra cor', re) : null, sel.tipo === 'braco' ? marca(sel, 'aberta', 'Mão aberta') : null,
        el('div', { className: 'linha' }, bot('Duplicar', () => { if (L.length >= 16) return aviso('Limite de 16 membros.'); guardaHist(); const n = { ...structuredClone(sel), id: uid('m') }; n.pos[1] -= 0.6; L.push(n); membroSel = n.id; re(); }), bot('Copiar para o outro lado', () => { if (L.length >= 16) return aviso('Limite de 16 membros.'); guardaHist(); const n = { ...structuredClone(sel), id: uid('m'), lado: sel.lado === 'e' ? 'd' : 'e', osso: sel.osso.replace(/_([lr])$/, (_, s) => (s === 'l' ? '_r' : '_l')) }; n.pos[0] *= -1; n.giro[1] *= -1; n.giro[2] *= -1; L.push(n); membroSel = n.id; re(); }))));
    }
    const br = { 0: 'Inteiro', 1: 'Sem antebraço', 2: 'Sem o braço todo' }, pe = { 0: 'Inteira', 1: 'Sem canela', 2: 'Sem a perna toda' };
    out.push(h2('Partes originais do corpo'), g2(falta('bracoE', 'Braço esquerdo', br), falta('bracoD', 'Braço direito', br), falta('pernaE', 'Perna esquerda', pe), falta('pernaD', 'Perna direita', pe), falta('cabeca', 'Cabeça', { 0: 'Com cabeça', 1: 'Sem cabeça' })),
      h2('Tamanho de cada parte'), g2(...[['cabeca', 'Cabeça'], ['cabecaCompr', 'Cabeça comprida'], ['bracoE', 'Braço esquerdo'], ['bracoD', 'Braço direito'], ['maos', 'Mãos'], ['pes', 'Pés']].map(([k, t]) => regua(d, 'esc.' + k, t, ...LESC[k]))),
      h2('Garras nos dedos'), marca(d, 'extras.garras', 'Garras', re)); if (d.extras.garras) out.push(g2(corDe(d, 'extras.cor', 'Cor'), regua(d, 'extras.tamanho', 'Tamanho', 0.3, 5)));
    return out;
  },
  esculpir(d) {
    const nada = () => {}, n = Object.keys(d.escultura || {}).length;
    return [dica('Segure ou arraste em cima do corpo para esculpir: enquanto segurar, continua. Arraste fora dele para girar. Use a roda do mouse ou dois dedos para aproximar.'), el('div', { className: 'seg4' }, ...Object.entries({ puxar: 'Puxar', afundar: 'Afundar', alisar: 'Alisar', mover: 'Mover' }).map(([k, t]) => el('button', { 'aria-pressed': pincel.modo === k, onclick: () => { pincel.modo = k; painel(); } }, t))),
      dica({ puxar: 'Puxar: faz a pele crescer para fora.', afundar: 'Afundar: empurra a pele para dentro.', alisar: 'Alisar: suaviza pontas, dobras e calombos, sem criar volume.', mover: 'Mover: agarra a região e leva para onde você arrastar.' }[pincel.modo]),
      g2(regua(pincel, 'raio', 'Tamanho do pincel', 0.2, 10, nada), regua(pincel, 'forca', 'Força', 0.05, 10, nada)), marca(pincel, 'espelho', 'Esculpir os dois lados iguais', nada),
      el('div', { className: 'linha' }, n ? seguro('Apagar escultura', () => { guardaHist(); d.escultura = {}; muda(); painel(); }) : null), dica('A escultura não age na região da virilha.')];
  }
};
function painel() {
  document.querySelectorAll('[data-lado]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lado === st.lado));
  $('abas').replaceChildren(...Object.entries(ABAS).map(([k, t]) => el('button', { role: 'tab', 'aria-selected': k === abaAtual, onclick: () => { abaAtual = k; anel.visible = false; if (k !== 'geral') setModo('editar'); foca(k); painel(); } }, t)));
  const p = $('pagina'), aberto = [...p.querySelectorAll('details')].map((x) => [x.firstChild.textContent, x.open]), mesma = p.dataset.aba === abaAtual; p.replaceChildren(...PAG[abaAtual](def()).filter(Boolean)); p.dataset.aba = abaAtual;
  if (mesma) p.querySelectorAll('details').forEach((x) => { const a = aberto.find((q) => q[0] === x.firstChild.textContent); if (a) x.open = a[1]; });
}
function sorteia() {
  const R = Math.random, e = (l) => l[R() * l.length | 0], f = R() < 0.5, hx = () => '#' + new THREE.Color().setHSL(R(), 0.65, 0.3 + R() * 0.2).getHexString(), n = 1 + (R() * 5 | 0), cab = f ? ['bob01', 'bob02', 'ponytail01', 'braid01', 'long01', 'afro01'] : ['short01', 'short02', 'short03', 'short04', 'afro01', 'careca', 'raspado'];
  const d = {}; CHAVES.forEach((k) => { if (R() < 0.6 && k !== 'orelhaPonta' && k !== 'barriga') d[k] = +((R() - 0.5) * 0.9).toFixed(2); });
  return novo({ nome: f ? e(['Iara', 'Rita', 'Lia', 'Joana', 'Nara', 'Yumi']) : e(['Caio', 'Tito', 'Igor', 'Otto', 'Davi', 'Kenji']), sexo: f ? 'f' : 'm', traco: n > 3 ? 'africano' : e(['europeu', 'asiatico', 'europeu']), pele: (f ? 'f' : 'm') + n, tom: (R() - 0.6) * 0.4, musculo: 0.45 + R() * 0.55, definicao: 0.3 + R(), gordura: 0.3 + R() * 0.45, altura: R() * 1.4 - 0.7, busto: f ? R() * 0.6 : 0, d, olhos: e(Object.keys(OLHOS)), cabelo: { tipo: e(cab), cor: e(['#17100d', '#2a1a12', '#5a3218', '#8a5a2b', '#7a1f12']) }, barba: { tipo: f ? 'nenhuma' : e(['nenhuma', 'rala', 'curta', 'media']) }, sobrancelha: f ? '001' : '006', roupas: [achar(e(['Short de luta', 'Bermuda', 'Legging', 'Short curto', 'Calça']), { cor: hx(), cor2: hx() }), f || R() < 0.4 ? achar(e(['Top esportivo', 'Regata', 'Camisa justa']), { cor: hx(), cor2: hx() }) : null, achar(e(['Luvas de boxe', 'Luvas de MMA', 'Faixas nas mãos'])), R() < 0.6 ? achar(e(['Botas de luta', 'Caneleiras', 'Joelheiras'])) : null].filter(Boolean) });
}
function baixa() { const a = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify({ versao: 3, elenco: st.elenco, p1: st.p1, p2: st.p2 })], { type: 'application/json' })), download: 'lutadores.json' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
$('arquivo').addEventListener('change', async (e) => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; let j; try { j = JSON.parse(await f.text()); } catch (x) { return aviso('Arquivo inválido.'); }
  const l = (j?.elenco || j?.roster || []), el2 = (Array.isArray(l) ? l : []).map(limpa).filter(Boolean), a = limpa(j?.p1 || j?.p1Def), b = limpa(j?.p2 || j?.p2Def); if (!a && !b && !el2.length) return aviso('Nenhum lutador encontrado no arquivo.');
  if (a) st.p1 = a; if (b) st.p2 = b; if (el2.length) st.elenco = el2; hist.length = 0; remonta(true); reinicia(); if (modo === 'editar') novoEd(); painel(); salva(); aviso('Lutadores importados');
});

/* ========== Botões e início ========== */
$('modo').addEventListener('click', (e) => { e.currentTarget.blur(); setModo(modo === 'editar' ? 'luta' : 'editar'); }); $('reiniciar').addEventListener('click', (e) => { e.currentTarget.blur(); acorda(); reinicia(); });
$('desfazer').addEventListener('click', desfaz); $('pose').addEventListener('click', (e) => { posEd = posEd === 'parado' ? 'guarda' : 'parado'; e.currentTarget.textContent = posEd === 'parado' ? 'Ver em guarda' : 'Ver parado'; });
document.querySelectorAll('[data-testa]').forEach((b) => b.addEventListener('click', () => aperta(b.dataset.testa)));
document.querySelectorAll('[data-lado]').forEach((b) => b.addEventListener('click', () => { st.lado = b.dataset.lado; pecaSel = null; if (modo === 'editar') { if (pend) { pend = false; for (const l of ['p1', 'p2']) monta(l); } novoEd(); } painel(); salva(); }));
const somT = () => { $('som').textContent = st.som ? 'Som ligado' : 'Som desligado'; }; $('som').addEventListener('click', (e) => { e.currentTarget.blur(); st.som = !st.som; somT(); acorda(); salva(); });
const sangT = () => { $('sangue').textContent = st.sangue ? 'Sangue ligado' : 'Sangue desligado'; }; $('sangue').addEventListener('click', (e) => { e.currentTarget.blur(); st.sangue = !st.sangue; if (!st.sangue) C3.limpa(); sangT(); salva(); });
$('nivel').addEventListener('change', (e) => { st.nivel = e.target.value; e.target.blur(); salva(); });
let inst = DENTRO ? parent.__convite || null : null; if (inst) $('instalar').hidden = false;
(DENTRO ? parent : window).addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); inst = e; $('instalar').hidden = false; }); $('instalar').addEventListener('click', async () => { if (!inst) return; inst.prompt(); await inst.userChoice; inst = null; $('instalar').hidden = true; if (DENTRO) parent.__convite = null; });
if (DENTRO) { $('trocar-jogo').hidden = false; $('trocar-jogo').addEventListener('click', () => parent.__trocaJogo('tiro')); }
// Chamado pelo 2 em 1 ao mostrar (true) ou esconder (false) este jogo.
window.__ativo = (sim) => { window.__oculto = !sim; solta(); if (!sim) deitado = false; if (sim) { ant = performance.now(); acum = 0; if (mesclaElenco() && abaAtual === 'geral') painel(); } };
if (!DENTRO && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register(location.pathname.includes('/luta/') ? '../service-worker.js' : './service-worker.js').catch(() => {});

export function comeca() {
  try { C3 = criarCena(cv); } catch (e) { $('carga').textContent = 'Este aparelho ou navegador não consegue mostrar 3D (WebGL desligado). Tente no Chrome atualizado.'; return; }
  carrega(); mesclaElenco(); C3.s.add(anel); for (const l of ['p1', 'p2']) { gente[l] = new Pessoa(); C3.s.add(gente[l].root); monta(l); }
  $('nivel').value = st.nivel; somT(); sangT(); tamanho(); new ResizeObserver(tamanho).observe(cv); reinicia(); painel(); $('desfazer').disabled = true; $('carga').remove(); document.body.classList.add('pronto'); ant = performance.now(); requestAnimationFrame(laco);
  if (DENTRO) parent.__pronto?.('luta');
}
window.__jogo = { st, gente, aperta, keys, toque, RIVAL, IA, get quadro() { return quadro; }, get cam() { return C3.cam; }, orb, passo, setModo, painel, bate, muda, limpa, migra, reinicia, get p1() { return p1; }, get p2() { return p2; }, get venceu() { return venceu; }, aba(k) { abaAtual = k; setModo('editar'); foca(k); painel(); } };
// deixa o aviso de carregamento aparecer antes do trabalho pesado
requestAnimationFrame(() => setTimeout(comeca, 30));
