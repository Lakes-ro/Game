import * as THREE from 'three';
import { inflateSync } from 'fflate';

/* ===== Dados ===== */
const R = window.RECURSOS, M = R.meta, Q = M.q, NB = M.nb;
// Os dois jogos usam os mesmos dados: quem abrir primeiro descompacta e guarda para o outro.
const bin = R._buf || (R._buf = (() => {
  const s = atob(R.bin), u = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  R.bin = '';
  return inflateSync(u).buffer;
})());
const TYPES = { int16: Int16Array, uint16: Uint16Array, uint8: Uint8Array, float32: Float32Array };
const has = (n) => n in M.arr;
const arr = (n) => { const [t, o, l] = M.arr[n]; return new TYPES[t](bin, o, l); };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

const BASE = Float32Array.from(arr('base'), (v) => v * Q), NV = BASE.length / 3;
const bodyV = arr('body.v'), bodyI = arr('body.i');
const bodyUV = Float32Array.from(arr('body.uv'), (v) => v / 65535);
const skinI = arr('skin.i'), skinW = arr('skin.w');
const triV = new Uint16Array(bodyI.length);
for (let i = 0; i < bodyI.length; i++) triV[i] = bodyV[bodyI[i]];

const targetCache = {};
function target(name) {
  if (targetCache[name]) return targetCache[name];
  if (!has('t.' + name + '.i')) return null;
  const di = arr('t.' + name + '.i'), dd = arr('t.' + name + '.d'), n = di.length;
  const idx = new Uint16Array(n), d = new Float32Array(n * 3);
  for (let i = 0, a = 0; i < n; i++) { a += di[i]; idx[i] = a; }
  for (let k = 0; k < 3; k++) for (let i = 0, a = 0; i < n; i++) { a = (a + dd[k * n + i]) << 16 >> 16; d[i * 3 + k] = a * Q; }
  return (targetCache[name] = { idx, d });
}
function addTarget(P, name, w) {
  if (Math.abs(w) < 1e-4) return;
  const t = target(name);
  if (!t) return;
  const { idx, d } = t;
  for (let i = 0; i < idx.length; i++) { const v = idx[i] * 3; P[v] += d[i * 3] * w; P[v + 1] += d[i * 3 + 1] * w; P[v + 2] += d[i * 3 + 2] * w; }
}

/* ===== Esqueleto ===== */
export const BONES = M.bones, BI = {};
BONES.forEach((b, i) => { BI[b.n] = i; });
const jointsOf = (P) => BONES.map((b) => {
  const c = new THREE.Vector3();
  b.h.forEach((v) => { c.x += P[v * 3]; c.y += P[v * 3 + 1]; c.z += P[v * 3 + 2]; });
  return c.divideScalar(b.h.length);
});
const J0 = jointsOf(BASE), j0 = (n) => J0[BI[n]];
function weightOf(names) {
  const set = new Set(names.map((n) => BI[n])), w = new Float32Array(NB);
  for (let v = 0; v < NB; v++) for (let k = 0; k < 4; k++) if (set.has(skinI[v * 4 + k])) w[v] += skinW[v * 4 + k] / 255;
  return w;
}
const fingers = (s) => BONES.map((b) => b.n).filter((n) => /^(index|middle|ring|pinky|thumb)/.test(n) && n.endsWith(s));
const W = {
  arm: weightOf(['upperarm_l', 'lowerarm_l', 'hand_l', ...fingers('_l'), 'upperarm_r', 'lowerarm_r', 'hand_r', ...fingers('_r')]),
  hand: weightOf(['hand_l', 'hand_r', ...fingers('_l'), ...fingers('_r')]),
  finger: weightOf([...fingers('_l'), ...fingers('_r')]),
  head: weightOf(['head']), neck: weightOf(['neck_01', 'head']),
  leg: weightOf(['thigh_l', 'calf_l', 'foot_l', 'ball_l', 'thigh_r', 'calf_r', 'foot_r', 'ball_r']),
  foot: weightOf(['foot_l', 'ball_l', 'foot_r', 'ball_r']),
  clav: weightOf(['clavicle_l', 'upperarm_l', 'lowerarm_l', 'hand_l', ...fingers('_l'), 'clavicle_r', 'upperarm_r', 'lowerarm_r', 'hand_r', ...fingers('_r')])
};

/* ===== Vizinhança e normais ===== */
const NEI = (() => {
  const sets = Array.from({ length: NB }, () => new Set());
  for (let i = 0; i < triV.length; i += 3) { const a = triV[i], b = triV[i + 1], c = triV[i + 2]; sets[a].add(b).add(c); sets[b].add(a).add(c); sets[c].add(a).add(b); }
  const start = new Uint32Array(NB + 1); let n = 0;
  sets.forEach((s, i) => { start[i] = n; n += s.size; });
  start[NB] = n;
  const list = new Uint16Array(n); n = 0;
  sets.forEach((s) => s.forEach((v) => { list[n++] = v; }));
  return { start, list };
})();
function normalsOf(P, tri, n) {
  const N = new Float32Array(n * 3);
  for (let i = 0; i < tri.length; i += 3) {
    const a = tri[i] * 3, b = tri[i + 1] * 3, c = tri[i + 2] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    for (const q of [a, b, c]) { N[q] += x; N[q + 1] += y; N[q + 2] += z; }
  }
  for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l; }
  return N;
}

/* ===== Mapa do corpo: onde cada roupa começa e termina (em decímetros do corpo neutro) ===== */
const N0 = normalsOf(BASE, triV, NB);
const Y = { crotch: j0('thigh_l').y - 0.75, neck: j0('neck_01').y - 0.35, knee: j0('calf_l').y, ankle: j0('foot_l').y, sole: -8.17, waist: 1.9 };
const faceZ = (() => { // barba e couro cabeludo: fixos no rosto neutro
  const beard = new Float32Array(NB), scalp = new Float32Array(NB);
  for (let v = 0; v < NB; v++) {
    const x = Math.abs(BASE[v * 3]), y = BASE[v * 3 + 1], z = BASE[v * 3 + 2];
    const top = x < 0.3 ? 6.83 : 6.62 + (x - 0.3) * 1.25, lips = (Math.hypot(x / 0.33, (y - 6.6) / 0.13) - 1) * 0.12;
    beard[v] = W.head[v] > 0.35 ? Math.min(top - y, lips, z - 0.3, (y - 6.02) + (z - 1.0) * 0.25, 1.72 - Math.abs(z)) : -1;
    const line = z > 0.25 ? 7.45 + (z - 0.25) * 0.62 : lerp(6.62, 7.45, smooth(-0.35, 0.25, z));
    scalp[v] = W.head[v] > 0.5 ? y - line : -1;
  }
  return { beard, scalp };
})();
// Coordenadas da roupa: leva cada ponto do corpo deformado para a régua do corpo neutro
const ANCH = [['sola', -8.17], ['foot_l', 0], ['calf_l', 0], ['thigh_l', -0.75], ['spine_02', 0], ['neck_01', -0.35], ['head', 0]];
const yOf = (J, floor, [n, d]) => (n === 'sola' ? floor : J[BI[n]].y + d);
const anch0 = ANCH.map((a) => yOf(J0, -8.17, a));
function zones(P, J, floor) {
  const an = ANCH.map((a) => yOf(J, floor, a)), C = new Float32Array(NB * 3), arm = new Float32Array(NB), neck = new Float32Array(NB);
  const s = J[BI.upperarm_l], e = J[BI.lowerarm_l], h = J[BI.hand_l], kx = J0[BI.upperarm_l].x / s.x, z0 = J[BI.spine_02].z - J0[BI.spine_02].z;
  const L1 = s.distanceTo(e), L2 = e.distanceTo(h), d1 = e.clone().sub(s).normalize(), d2 = h.clone().sub(e).normalize(), p = new THREE.Vector3(), q = new THREE.Vector3(), ka = ARM_LEN / (L1 + L2);
  for (let v = 0; v < NB; v++) {
    const x = Math.abs(P[v * 3]), y = P[v * 3 + 1], z = P[v * 3 + 2];
    let k = 0; while (k < an.length - 2 && y > an[k + 1]) k++;
    const Y1 = anch0[k] + (y - an[k]) / (an[k + 1] - an[k]) * (anch0[k + 1] - anch0[k]);
    C[v * 3] = P[v * 3] * kx; C[v * 3 + 1] = Y1; C[v * 3 + 2] = z - z0;
    p.set(x, y, z);
    const t1 = q.copy(p).sub(s).dot(d1), t2 = q.copy(p).sub(e).dot(d2), onArm = (t2 > 0 ? L1 + t2 : Math.min(t1, L1)) * ka;
    const torso = (x - s.x) * kx - Math.max(0, 4.45 - Y1) * 3;
    arm[v] = lerp(torso, onArm, smooth(0.25, 0.75, W.arm[v]));
    const drop = Math.max(0, Y.neck + 0.25 - Y1);
    neck[v] = Y1 > Y.neck + 0.75 ? -1 : Math.hypot(x * kx * 1.05, z - z0 > 0.1 ? drop : drop * 1.9);
  }
  const T = arm.slice(); // contorno macio nas mangas e alças
  for (let it = 0; it < 7; it++) { for (let v = 0; v < NB; v++) if (Math.abs(arm[v]) < 1.1) { let s = 0; const a = NEI.start[v], b = NEI.start[v + 1]; for (let k = a; k < b; k++) s += Math.max(-1.6, arm[NEI.list[k]]); T[v] = lerp(arm[v], s / (b - a), 0.6); } arm.set(T); }
  return { C, arm, neck };
}
let Z = null, CC = BASE; // régua da pessoa que está sendo montada
export const ARM_LEN = j0('upperarm_l').distanceTo(j0('lowerarm_l')) + j0('lowerarm_l').distanceTo(j0('hand_l'));

W.corpo = Float32Array.from(W.head, (h, v) => (1 - h) * (1 - W.hand[v]) * (1 - W.foot[v]) * (1 - W.neck[v] * 0.5));
function relax(P, only, times) { // alisa pontos (todos, ou só um grupo)
  const list = only || Uint16Array.from({ length: NB }, (_, i) => i), T = new Float32Array(list.length * 3);
  for (let it = 0; it < times; it++) {
    for (let j = 0; j < list.length; j++) { const v = list[j], s = NEI.start[v], e = NEI.start[v + 1]; let x = 0, y = 0, z = 0; for (let k = s; k < e; k++) { const n = NEI.list[k] * 3; x += P[n]; y += P[n + 1]; z += P[n + 2]; } const m = e - s; T[j * 3] = x / m; T[j * 3 + 1] = y / m; T[j * 3 + 2] = z / m; }
    for (let j = 0; j < list.length; j++) { const v = list[j] * 3; for (let a = 0; a < 3; a++) P[v + a] = lerp(P[v + a], T[j * 3 + a], 0.7); }
  }
}
const zonaUV = (raio) => { const o = new Set(); for (let i = 0; i < bodyV.length; i++) { const u = bodyUV[i * 2], w = 1 - bodyUV[i * 2 + 1]; if (Math.hypot(u - 0.322, w - 0.302) < raio || Math.hypot(u - 0.436, w - 0.302) < raio) o.add(bodyV[i]); } return Uint16Array.from(o); };
const BUSTO = zonaUV(0.03), BUSTO2 = zonaUV(0.07);
const SEM_REALCE = Float32Array.from({ length: NB }, () => 1);
for (let i = 0; i < bodyV.length; i++) { const u = bodyUV[i * 2], w = 1 - bodyUV[i * 2 + 1], d = Math.min(Math.hypot(u - 0.322, w - 0.302), Math.hypot(u - 0.436, w - 0.302)); SEM_REALCE[bodyV[i]] = smooth(0.05, 0.1, d); }
// A escultura não age na virilha
export const TRAVA = Uint8Array.from({ length: NB }, (_, v) => (Math.abs(BASE[v * 3]) < 0.95 && BASE[v * 3 + 1] > Y.crotch - 0.7 && BASE[v * 3 + 1] < Y.crotch + 1.25 && W.arm[v] < 0.3 ? 1 : 0));

const LISO = Uint16Array.from([...TRAVA.keys()].filter((v) => TRAVA[v]));

/* ===== Texturas ===== */
const loader = new THREE.TextureLoader(), texCache = {};
export function tex(name, srgb = true) {
  if (!R.img[name]) return null;
  if (!texCache[name]) {
    const t = loader.load(R.img[name]);
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.anisotropy = 8;
    texCache[name] = t;
  }
  return texCache[name];
}
function noiseField(n, seed, octaves, freq) { // ruído que se repete sem emenda
  let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const out = new Float32Array(n * n);
  for (let o = 0, f = freq, amp = 1; o < octaves; o++, f *= 2, amp *= 0.5) {
    const g = Float32Array.from({ length: f * f }, rnd);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const fx = x / n * f, fy = y / n * f, x0 = fx | 0, y0 = fy | 0, tx = smooth(0, 1, fx - x0), ty = smooth(0, 1, fy - y0), x1 = (x0 + 1) % f, y1 = (y0 + 1) % f;
      out[y * n + x] += amp * lerp(lerp(g[y0 * f + x0], g[y0 * f + x1], tx), lerp(g[y1 * f + x0], g[y1 * f + x1], tx), ty);
    }
  }
  return out;
}
export function normalTex(n, height, strength) {
  const d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const h = (a, b) => height[((b + n) % n) * n + (a + n) % n];
    const nx = (h(x - 1, y) - h(x + 1, y)) * strength, ny = (h(x, y - 1) - h(x, y + 1)) * strength, l = Math.hypot(nx, ny, 1), i = (y * n + x) * 4;
    d[i] = (nx / l * 0.5 + 0.5) * 255; d[i + 1] = (ny / l * 0.5 + 0.5) * 255; d[i + 2] = (1 / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  const t = new THREE.DataTexture(d, n, n);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 8; t.needsUpdate = true;
  return t;
}
export const NOISE = { pores: normalTex(256, noiseField(256, 7, 3, 64), 1.6) };
{
  const n = 128, wv = new Float32Array(n * n), wr = noiseField(256, 31, 4, 4), le = noiseField(256, 11, 4, 24);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n * 16 * Math.PI, v = y / n * 16 * Math.PI; wv[y * n + x] = Math.abs(Math.sin(u)) * (Math.sin(u / 2 + v / 2) > 0 ? 1 : 0.55) + Math.abs(Math.sin(v)) * 0.5; }
  NOISE.weave = normalTex(n, wv, 0.7);
  NOISE.wrinkle = normalTex(256, wr, 5);
  NOISE.leather = normalTex(256, le, 2.4);
}

/* ===== Materiais ===== */
function skinMaterial() {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.56, metalness: 0, normalMap: NOISE.pores, specularIntensity: 0.6, clearcoat: 0.12, clearcoatRoughness: 0.45, bumpScale: 1.1 });
  m.normalScale.set(0.11, 0.11);
  const u = (m.userData.u = { uTint: { value: new THREE.Color(1, 1, 1) }, uMedia: { value: new THREE.Color(1, 1, 1) }, uCabelo: { value: new THREE.Color(0, 0, 0) }, uCareca: { value: 0 }, uRaspa: { value: 0 }, uBarba: { value: 0 }, uSuor: { value: 0.3 }, uDano: { value: 0 } });
  m.normalMap.repeat.set(1, 1);
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 pelo; attribute vec3 rosto; varying vec3 vPelo, vRosto;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPelo = pelo; vRosto = rosto;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vPelo, vRosto; uniform float uDano; uniform vec3 uTint, uMedia, uCabelo; uniform float uCareca, uRaspa, uBarba, uSuor;
        float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        float couro = smoothstep(-0.10, 0.12, vPelo.x), barba = smoothstep(0.0, 0.16, vPelo.y);
        float lum = dot(diffuseColor.rgb, vec3(.33)) / max(.001, dot(uMedia, vec3(.33)));
        diffuseColor.rgb = mix(diffuseColor.rgb, uMedia * clamp(mix(1.0, lum, .16), .8, 1.1), couro * uCareca);
        float grao = hh(floor(vMapUv * 1500.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, uCabelo, couro * uRaspa * (.55 + .4 * grao));
        diffuseColor.rgb = mix(diffuseColor.rgb, uCabelo * .8 + uMedia * .06, barba * uBarba * (.55 + .45 * grao));
        float vale = clamp(-vPelo.z * 9.0, -.35, 1.0);
        diffuseColor.rgb *= uTint * mix(vec3(1.), vec3(.62, .46, .42), max(0., vale)) * (1. + max(0., -vale) * .22);
        if (uDano > .01 && vRosto.y > 5.9 && vRosto.z > .6) { // roxos e sangue no rosto
          vec3 q = vRosto; float r1 = hh(floor(q.xy * 90.)), d1 = smoothstep(.36, .08, length((q.xy - vec2(.36, 7.22)) * vec2(1., 1.25))), d2 = smoothstep(.34, .05, length(q.xy - vec2(-.52, 6.92)));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.62, .26, .36), (d1 * smoothstep(.3, .8, uDano) + d2 * smoothstep(.45, 1., uDano)) * .8);
          float o1 = sin(q.y * 17.) * .018, w = .05 + .012 * r1;
          float nariz = smoothstep(w, w * .45, abs(q.x - .1 - o1)) * step(q.y, 6.86) * step(6.22, q.y) * smoothstep(6.86 - 1.1 * smoothstep(.35, .95, uDano), 6.9 - 1.0 * smoothstep(.35, .95, uDano), q.y) * step(.35, uDano);
          float corte = smoothstep(.035, .01, abs(q.y - 7.5 - (q.x - .4) * .35)) * smoothstep(.15, .1, abs(q.x - .44)) * step(.5, uDano);
          float desce = smoothstep(.034, .014, abs(q.x - .55 - sin(q.y * 11.) * .025)) * step(q.y, 7.54) * step(max(6.3, 7.5 - 1.2 * smoothstep(.5, 1., uDano)), q.y) * step(.5, uDano);
          float labio = smoothstep(.07, .02, length((q.xy - vec2(-.16, 6.52)) * vec2(1., 1.3))) * step(.6, uDano);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .006, .008), clamp(max(max(nariz, corte), max(desce, labio)), 0., 1.) * .92);
        }`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>'.replace('#include', '#include'))
      .replace('#include <opaque_fragment>', `
        // luz que atravessa a pele: avermelha as bordas de sombra
        float fr = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.5);
        outgoingLight += diffuseColor.rgb * vec3(.34, .09, .05) * fr * .55;
        #include <opaque_fragment>`);
  };
  return m;
}
const PATTERNS = { liso: 0, listraLado: 1, listras: 2, camuflado: 3, duas: 4, raios: 5 };
const FABRICS = { algodao: { roughness: 0.92, n: 'weave', rep: 40, s: 0.4, sheen: 0.12 }, lycra: { roughness: 0.68, n: 'weave', rep: 44, s: 0.25, sheen: 0.1 }, cetim: { roughness: 0.56, n: 'wrinkle', rep: 3, s: 0.26, sheen: 0.3 }, couro: { roughness: 0.42, n: 'leather', rep: 16, s: 0.22, sheen: 0 } };
export const lists = { PATTERNS: Object.keys(PATTERNS), FABRICS: Object.keys(FABRICS) };

function shellMaterial(item, layer, band) {
  const f = FABRICS[item.tecido] || FABRICS.algodao;
  const nm = NOISE[f.n].clone(); nm.repeat.set(f.rep, f.rep); nm.needsUpdate = true;
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: f.roughness, normalMap: nm, side: THREE.DoubleSide, sheen: f.sheen, sheenRoughness: 0.5, sheenColor: new THREE.Color(item.cor).lerp(new THREE.Color(1, 1, 1), 0.4) });
  m.normalScale.set(f.s, f.s);
  m.polygonOffset = true; m.polygonOffsetFactor = -layer; m.polygonOffsetUnits = -layer;
  const u = { uCor: { value: new THREE.Color(item.cor) }, uCor2: { value: new THREE.Color(item.cor2) }, uEst: { value: PATTERNS[item.estampa] || 0 }, uBanda: { value: band }, uSola: { value: item.tipo === 'botas' ? 1 : 0 } };
  m.customProgramCacheKey = () => 'casca';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 corte; attribute vec3 orig; varying vec3 vCorte; varying vec3 vOrig;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCorte = corte; vOrig = orig;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vCorte, vOrig; uniform vec3 uCor, uCor2; uniform float uEst, uBanda, uSola;
        float h3(vec3 p){ p = fract(p * .3183 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
          return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <map_fragment>', `
        float kk = min(vCorte.x, min(vCorte.y, vCorte.z));
        if (kk < 0.0) discard;
        vec3 cc = uCor;
        if (uEst > .5 && uEst < 1.5) { float d = vOrig.z - (vOrig.y < 0. ? mix(.1, .0, clamp(-vOrig.y / 8., 0., 1.)) : .1); if (abs(d) < .22 && abs(vOrig.x) > .8) cc = uCor2; }
        else if (uEst < 2.5 && uEst > 1.5) { if (fract(vOrig.y * .9) > .62) cc = uCor2; }
        else if (uEst < 3.5 && uEst > 2.5) { float a = n3(vOrig * 1.6) + .4 * n3(vOrig * 4.), b = n3(vOrig * 1.9 + 9.) + .4 * n3(vOrig * 4.5 + 3.); cc = a > .8 ? uCor2 : b > .82 ? uCor * .42 : uCor; }
        else if (uEst < 4.5 && uEst > 3.5) { if (vOrig.x > 0.) cc = uCor2; }
        else if (uEst > 4.5) { float z = abs(fract(vOrig.y * .55) - .5) * 2.; if (abs(vOrig.z * .6 - z * .6 - .1) < .16 && abs(vOrig.x) > .7) cc = uCor2; }
        if (kk < uBanda) cc = uCor2;
        if (uSola > .5 && vOrig.y < -7.86) cc = vec3(.02);
        diffuseColor.rgb = cc * mix(.55, 1., smoothstep(0., .05, kk));`);
  };
  return m;
}

/* ===== Peças do guarda-roupa =====
   As "cascas" nascem da própria pele: cada função diz, por ponto do corpo, quanto afastar
   e até onde a peça vai. Por isso acompanham qualquer corpo. */
const legDrop = (y) => Math.max(0, Y.crotch - y), LEG = Y.crotch - Y.ankle;
const P0 = (v) => [Math.abs(CC[v * 3]), CC[v * 3 + 1], CC[v * 3 + 2]];
const SHELLS = {
  malha: { nome: 'Camisa / regata / top', area: 'cima', sm: 8, banda: 0.09, f(v, o) {
    const [, y] = P0(v), hem = lerp(4.0, 0.2, o.comprimento), slv = lerp(-0.42, ARM_LEN - 0.1, o.manga), free = lerp(0.0, 0.32, o.folga);
    const low = smooth(4.2, 1.2, y);
    return [0.05 + free * lerp(0.35, 1, low) * (W.arm[v] > 0.5 ? 0.7 : 1), slv - Z.arm[v], W.arm[v] > 0.5 ? 1 : y - hem, Z.neck[v] - lerp(0.62, 1.75, o.gola)];
  } },
  baixo: { nome: 'Short / calça', area: 'baixo', sm: 5, banda: 0.1, f(v, o) {
    const [, y, z] = P0(v), d = legDrop(y), len = lerp(0.35, LEG - 0.25, o.comprimento), free = o.folga;
    const flare = free * (0.06 + 0.42 * smooth(-1.2, Math.min(len, 3.2), Y.crotch - y));
    return [0.06 + flare, len - (Y.crotch - y) - (o.comprimento < 0.12 ? (Math.abs(CC[v * 3]) - 0.9) * 0.9 : 0), W.arm[v] > 0.45 ? -1 : lerp(1.2, 2.5, o.cintura) - y, 1];
  } },
  roupaBaixo: { oculta: true, area: 'baixo', sm: 4, banda: 0.06, f(v) { const [x, y] = P0(v); return [0.025, 0.5 - (Y.crotch - y) - (x - 0.8) * 1.1, W.arm[v] > 0.45 ? -1 : 1.25 - y, 1]; } },
  topBase: { oculta: true, area: 'cima', sm: 9, banda: 0.06, f(v) { return [0.03, -0.35 - Z.arm[v], W.arm[v] > 0.5 ? 1 : P0(v)[1] - 3.0, Z.neck[v] - 1.35]; } },
  faixas: { nome: 'Faixas nas mãos', area: 'maos', sm: 1, banda: 0.05, f(v, o) { return [0.045 + 0.02 * Math.sin(Z.arm[v] * 14), Z.arm[v] - (ARM_LEN - lerp(0.5, 2.1, o.comprimento)), 0.62 - W.finger[v], W.arm[v] - 0.5]; } },
  luvaMMA: { nome: 'Luvas de MMA', area: 'maos', sm: 4, banda: 0.06, f(v) { const back = smooth(ARM_LEN + 0.15, ARM_LEN + 0.7, Z.arm[v]); return [0.07 + 0.16 * back, Z.arm[v] - (ARM_LEN - 0.75), 0.75 - W.finger[v], W.arm[v] - 0.5]; } },
  cotoveleira: { nome: 'Cotoveleiras', area: 'braco', sm: 3, banda: 0.07, f(v) { const c = j0('upperarm_l').distanceTo(j0('lowerarm_l')); return [0.1, 0.62 - Math.abs(Z.arm[v] - c), W.arm[v] - 0.5, 1]; } },
  munhequeira: { nome: 'Munhequeiras', area: 'braco', sm: 2, banda: 0.06, f(v) { return [0.09, 0.35 - Math.abs(Z.arm[v] - (ARM_LEN - 0.45)), W.arm[v] - 0.5, 1]; } },
  joelheira: { nome: 'Joelheiras', area: 'perna', sm: 3, banda: 0.08, f(v) { const [, y, z] = P0(v); return [0.1 + 0.12 * smooth(0.2, 0.9, z) * smooth(0.8, 0.2, Math.abs(y - Y.knee)), 0.95 - Math.abs(y - Y.knee), W.leg[v] - 0.5, 1]; } },
  caneleira: { nome: 'Caneleiras', area: 'perna', sm: 4, banda: 0.1, f(v) { const [, y] = P0(v), f = N0[v * 3 + 2]; return [0.08 + 0.3 * smooth(-0.1, 0.8, f), y - (Y.ankle + 0.35), Y.knee - 0.35 - y, (f + 0.55) * 0.5]; } },
  botas: { nome: 'Botas de luta', area: 'pes', sm: 14, banda: 0.12, f(v, o) { const [, y] = P0(v); return [0.12 + 0.07 * smooth(-7.2, -8, y), Y.ankle + lerp(0.4, 3.2, o.comprimento) - y, W.leg[v] - 0.5, 1]; } },
  meias: { nome: 'Meias', area: 'pes', sm: 4, banda: 0.14, f(v, o) { const [, y] = P0(v); return [0.04, Y.ankle + lerp(0.3, 3.4, o.comprimento) - y, W.leg[v] - 0.5, 1]; } },
  cinturao: { nome: 'Cinturão / faixa', area: 'cintura', sm: 4, banda: 0.05, f(v) { const [x, y, z] = P0(v); return [0.16 + 0.12 * smooth(0.8, 0.2, x) * (z > 0 ? 1 : 0), 0.34 - Math.abs(y - 1.75), W.arm[v] > 0.4 ? -1 : 1, 1]; } },
  faixaCabeca: { nome: 'Faixa na cabeça', area: 'cabeca', sm: 5, banda: 0.03, f(v) { const [, y, z] = P0(v); return [0.07, 0.17 - Math.abs(y - (7.88 + (z - 1.3) * 0.16)), W.head[v] - 0.5, 1]; } }
};
const PIECES = {
  camiseta: { nome: 'Camiseta larga', area: 'cima', lisa: 1 }, camisa: { nome: 'Camisa listrada', area: 'cima' }, jaqueta: { nome: 'Jaqueta', area: 'cima' }, paleto: { nome: 'Paletó e gravata', area: 'cima' },
  macacao: { nome: 'Macacão', area: 'tudo' }, jeans: { nome: 'Calça jeans', area: 'baixo' }, shortJeans: { nome: 'Short jeans', area: 'baixo' }, saia: { nome: 'Saia', area: 'saia' }, calcaSocial: { nome: 'Calça social', area: 'baixo', img: 'paleto' },
  sapato: { nome: 'Sapato', area: 'pes' }, sapatoSocial: { nome: 'Sapato social', area: 'pes' }, chapeu: { nome: 'Chapéu', area: 'cabeca' }
};
export const WARDROBE = { luvas: { nome: 'Luvas de boxe', area: 'maos' } };
for (const k in SHELLS) if (!SHELLS[k].oculta) WARDROBE[k] = { nome: SHELLS[k].nome, area: SHELLS[k].area, casca: true };
for (const k in PIECES) WARDROBE[k] = { nome: PIECES[k].nome, area: PIECES[k].area };

function shellGeometry(H, kind, item, extraOff, hidden) {
  const { P, N } = H, def = SHELLS[kind], cut = new Float32Array(NB * 3), off = new Float32Array(NB), keep = new Uint8Array(NB);
  for (let v = 0; v < NB; v++) {
    const [o, a, b, c] = def.f(v, item);
    off[v] = o + extraOff; cut[v * 3] = a; cut[v * 3 + 1] = b; cut[v * 3 + 2] = c;
    keep[v] = Math.min(a, b, c) > -0.02 ? 1 : 0;
  }
  if (H.coberto && def.sm > 1 && !(item.folga > 0.3 && kind === 'baixo')) for (let v = 0; v < NB; v++) if (Math.min(cut[v * 3], cut[v * 3 + 1], cut[v * 3 + 2]) > 0.3) H.coberto[v] = 1;
  const index = [];
  for (let i = 0; i < triV.length; i += 3) {
    const a = triV[i], b = triV[i + 1], c = triV[i + 2];
    if (!(keep[a] | keep[b] | keep[c]) || (hidden && hidden[a] && hidden[b] && hidden[c])) continue;
    index.push(bodyI[i], bodyI[i + 1], bodyI[i + 2]);
  }
  // alisa: o tecido estica por cima dos relevos em vez de copiar cada detalhe da pele
  const near = new Uint8Array(NB); index.forEach((i) => { near[bodyV[i]] = 1; });
  let S = P.slice(0, NB * 3); const T = S.slice();
  const smN = kind === 'botas' ? 34 : def.sm;
  for (let it = 0; it < smN; it++) {
    for (let v = 0; v < NB; v++) {
      if (!near[v] || (it >= def.sm && W.foot[v] < 0.5)) continue;
      let x = 0, y = 0, z = 0; const s = NEI.start[v], e = NEI.start[v + 1];
      for (let k = s; k < e; k++) { const n = NEI.list[k] * 3; x += S[n]; y += S[n + 1]; z += S[n + 2]; }
      const i = v * 3, m = e - s; T[i] = lerp(S[i], x / m, 0.6); T[i + 1] = lerp(S[i + 1], y / m, 0.6); T[i + 2] = lerp(S[i + 2], z / m, 0.6);
    }
    S.set(T);
  }
  for (let v = 0; v < NB; v++) {
    const i = v * 3, rim = kind === 'botas' && W.foot[v] > 0.5 ? 1 : smooth(-0.05, 0.5, Math.min(cut[i], cut[i + 1], cut[i + 2])); // na barra o tecido encosta na pele
    for (let a = 0; a < 3; a++) S[i + a] = lerp(P[i + a], S[i + a], rim);
    const dx = S[i] - P[i], dy = S[i + 1] - P[i + 1], dz = S[i + 2] - P[i + 2], out = dx * N[i] + dy * N[i + 1] + dz * N[i + 2];
    const push = off[v] + (kind === 'botas' ? 0 : Math.max(0, -out) * (H.coberto && H.coberto[v] ? 0.72 : 1)); // nunca afunda na pele
    S[i] += N[i] * push; S[i + 1] += N[i + 1] * push; S[i + 2] += N[i + 2] * push;
    if (kind === 'botas') S[i + 1] = Math.max(S[i + 1], H.floor - 0.12);
  }
  return bodyGeometry(S, normalsOf(S, triV, NB), index, { corte: [cut, 3], orig: [CC, 3] });
}

const USED = bodyV.length;
function spread(src, size) { const o = new Float32Array(USED * size); for (let i = 0; i < USED; i++) for (let k = 0; k < size; k++) o[i * size + k] = src[bodyV[i] * size + k]; return o; }
const bodySkinI = new Uint8Array(USED * 4), bodySkinW = new Uint8Array(USED * 4);
for (let i = 0; i < USED; i++) for (let k = 0; k < 4; k++) { bodySkinI[i * 4 + k] = skinI[bodyV[i] * 4 + k]; bodySkinW[i * 4 + k] = skinW[bodyV[i] * 4 + k]; }
function bodyGeometry(P, N, index, extra = {}) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(spread(P, 3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(spread(N, 3), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(bodyUV, 2));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(bodySkinI, 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(bodySkinW, 4, true));
  for (const k in extra) g.setAttribute(k, new THREE.BufferAttribute(spread(...extra[k]), extra[k][1]));
  g.setIndex(index);
  return g;
}

/* Peças prontas: cada ponto é preso a três pontos do corpo */
const EXPR = ['x.pisca', 'x.raiva', 'x.boca'];
const exprDense = EXPR.map((n) => { const d = new Float32Array(NV * 3); addTarget(d, n, 1); return d; });
const pieceSkin = {};
function skinFor(name) {
  if (pieceSkin[name]) return pieceSkin[name];
  const r = arr(`p.${name}.r`), w = arr(`p.${name}.w`), n = r.length / 3, I = new Uint8Array(n * 4), S = new Uint8Array(n * 4), acc = new Float32Array(BONES.length);
  for (let i = 0; i < n; i++) {
    acc.fill(0);
    for (let k = 0; k < 3; k++) for (let j = 0; j < 4; j++) acc[skinI[r[i * 3 + k] * 4 + j]] += Math.max(0, w[i * 3 + k]) * skinW[r[i * 3 + k] * 4 + j];
    const top = [...acc.keys()].sort((a, b) => acc[b] - acc[a]).slice(0, 4), sum = top.reduce((s, b) => s + acc[b], 0) || 1; let left = 255;
    top.forEach((b, j) => { I[i * 4 + j] = b; S[i * 4 + j] = Math.round(acc[b] / sum * 255); left -= S[i * 4 + j]; });
    S[i * 4] += left;
  }
  return (pieceSkin[name] = [I, S]);
}
function pieceGeometry(P, name, { puff = 0, morph = false } = {}) {
  const r = arr(`p.${name}.r`), w = arr(`p.${name}.w`), o = arr(`p.${name}.o`), n = r.length / 3, sc = M.pecas[name].s;
  const f = ['x', 'y', 'z'].map((a, k) => { const s = sc[a]; return s ? Math.abs(P[s[0] * 3 + k] - P[s[1] * 3 + k]) / s[2] : 1; });
  const pos = new Float32Array(n * 3), g = new THREE.BufferGeometry(), idx = arr(`p.${name}.i`);
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = w[i * 3] * P[r[i * 3] * 3 + k] + w[i * 3 + 1] * P[r[i * 3 + 1] * 3 + k] + w[i * 3 + 2] * P[r[i * 3 + 2] * 3 + k] + o[i * 3 + k] * f[k];
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(arr(`p.${name}.uv`), 2));
  const [I, S] = skinFor(name);
  g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(S, 4, true));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  // normais unindo as costuras
  const key = new Map(), id = new Uint16Array(n);
  for (let i = 0; i < n; i++) { const k = `${r[i * 3]},${r[i * 3 + 1]},${r[i * 3 + 2]},${o[i * 3]},${o[i * 3 + 1]}`; if (!key.has(k)) key.set(k, i); id[i] = key.get(k); }
  const wi = new Uint16Array(idx.length); for (let i = 0; i < idx.length; i++) wi[i] = id[idx[i]];
  const Nn = normalsOf(pos, wi, n); for (let i = 0; i < n; i++) if (id[i] !== i) for (let k = 0; k < 3; k++) Nn[i * 3 + k] = Nn[id[i] * 3 + k];
  if (puff) for (let i = 0; i < pos.length; i++) pos[i] += Nn[i] * puff;
  g.setAttribute('normal', new THREE.BufferAttribute(Nn, 3));
  if (morph) {
    g.morphTargetsRelative = true;
    g.morphAttributes.position = exprDense.map((D) => { const d = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) d[i * 3 + k] = w[i * 3] * D[r[i * 3] * 3 + k] + w[i * 3 + 1] * D[r[i * 3 + 1] * 3 + k] + w[i * 3 + 2] * D[r[i * 3 + 2] * 3 + k]; return new THREE.BufferAttribute(d, 3); });
  }
  return g;
}

/* ===== Matemática da pose ===== */
const V3 = THREE.Vector3, QT = THREE.Quaternion, UP = new V3(0, 1, 0), RIGHT = new V3(1, 0, 0), FWD = new V3(0, 0, 1);
const D2R = Math.PI / 180, mA = new THREE.Matrix4(), mB = new THREE.Matrix4();
function frame(m, d, n) { const y = d.clone().normalize(), x = n.clone().addScaledVector(y, -n.dot(y)).normalize(); return m.makeBasis(x, y, new V3().crossVectors(x, y)); }
const align = (d0, n0, d1, n1) => new QT().setFromRotationMatrix(frame(mB, d1, n1).multiply(frame(mA, d0, n0).transpose()));
const euler = (p, y, r) => new QT().setFromEuler(new THREE.Euler(p * D2R, y * D2R, r * D2R, 'YXZ'));
function twoBone(a, t, l1, l2, pole) { // junta do meio e ponta
  const dir = t.clone().sub(a), raw = dir.length() || 1e-3, d = clamp(raw, Math.abs(l1 - l2) + 0.05, (l1 + l2) * 0.998);
  dir.divideScalar(raw);
  const al = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - al * al));
  const p = pole.clone().addScaledVector(dir, -pole.dot(dir)); if (p.lengthSq() < 1e-6) p.set(0, 0, 1); p.normalize();
  return { mid: a.clone().addScaledVector(dir, al).addScaledVector(p, h), end: a.clone().addScaledVector(dir, d) };
}

function cone(len, r0, bend) { // chifre / garra curva
  const c = new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => { const t = i / 8; return new V3(0, Math.sin(t * bend) * len / bend, (1 - Math.cos(t * bend)) * len / bend); }));
  const g = new THREE.TubeGeometry(c, 16, 1, 12), p = g.attributes.position, v = new V3();
  for (let i = 0; i < p.count; i++) { const t = Math.floor(i / 13) / 16, o = c.getPointAt(t); v.fromBufferAttribute(p, i).sub(o).multiplyScalar(r0 * (1 - t) ** 0.8 + 0.004).add(o); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
}

/* ===== Uma pessoa ===== */
let fur;
function furTexture() {
  if (fur) return fur;
  const n = 256, d = new Uint8Array(n * n * 4); let s = 5; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 5200; k++) { const x = rnd() * n | 0, y = rnd() * n | 0, h = 80 + rnd() * 175; for (const [a, b, m] of [[0, 0, 1], [1, 0, 0.75], [0, 1, 0.75]]) { const i = (((y + b) % n) * n + (x + a) % n) * 4; d[i] = d[i + 1] = d[i + 2] = Math.max(d[i], h * m); d[i + 3] = 255; } }
  fur = new THREE.DataTexture(d, n, n); fur.wrapS = fur.wrapT = THREE.RepeatWrapping; fur.magFilter = THREE.LinearFilter; fur.minFilter = THREE.LinearFilter; fur.needsUpdate = true;
  return fur;
}

export const HAIRS = { careca: 'Careca', raspado: 'Raspado', short04: 'Curto baixo', short02: 'Curto', short01: 'Arrepiado', afro01: 'Crespo', short03: 'Tigela', bob01: 'Chanel repicado', bob02: 'Chanel liso', ponytail01: 'Rabo de cavalo', braid01: 'Trança', long01: 'Longo' };

export class Pessoa {
  constructor() {
    this.root = new THREE.Group(); this.inner = new THREE.Group(); this.root.add(this.inner);
    this.bones = BONES.map((b) => { const o = new THREE.Bone(); o.name = b.n; return o; });
    BONES.forEach((b, i) => { if (b.p >= 0) this.bones[b.p].add(this.bones[i]); else this.inner.add(this.bones[i]); });
    this.skeleton = new THREE.Skeleton(this.bones, this.bones.map(() => new THREE.Matrix4()));
    this.meshes = []; this.expr = [0, 0, 0]; this.Qw = this.bones.map(() => new QT()); this.Pw = this.bones.map(() => new V3()); this.Sw = this.bones.map(() => 1);
    this.skinMat = skinMaterial();
    this.strike = new V3();
  }

  clear(kind) {
    this.meshes = this.meshes.filter((m) => {
      if (kind && m.userData.kind !== kind) return true;
      m.removeFromParent(); m.geometry.dispose();
      if (m.material !== this.skinMat) { if (m.material.normalMap && m.material.normalMap.userData?.own) m.material.normalMap.dispose(); m.material.dispose(); }
      return false;
    });
  }
  mesh(g, mat, kind, o = {}) {
    const m = new THREE.SkinnedMesh(g, mat);
    m.userData.kind = kind; m.frustumCulled = false; m.castShadow = o.shadow !== false; m.receiveShadow = true;
    m.bind(o.skeleton || this.skeleton, new THREE.Matrix4());
    this.inner.add(m); this.meshes.push(m);
    if (g.morphAttributes.position) { m.morphTargetInfluences = [0, 0, 0]; m.userData.morph = true; }
    if (o.order) m.renderOrder = o.order;
    return m;
  }

  // Forma do corpo: soma as deformações escolhidas
  shape(def) {
    const P = BASE.slice(), g = def.sexo === 'f' ? 'female' : 'male', mu = def.musculo, ga = def.gordura;
    const tri = (x) => ({ min: Math.max(0, 1 - 2 * x), average: x > 1 ? 2 - 2 * x : 1 - Math.abs(2 * x - 1), max: Math.max(0, 2 * x - 1) }); // acima de 1 exagera
    const m = tri(mu), w = tri(ga), top = { average: 1 - m.max, max: m.max }, wt = { average: 1 - w.max, max: w.max };
    addTarget(P, `${{ europeu: 'caucasian', africano: 'african', asiatico: 'asian' }[def.traco]}.${g}`, 1);
    for (const a in m) for (const b in w) addTarget(P, `u.${g}.${a}.${b}`, m[a] * w[b]);
    for (const a in top) { addTarget(P, `h.${g}.${a}.${def.altura < 0 ? 'min' : 'max'}`, top[a] * Math.abs(def.altura) * 0.45); addTarget(P, `prop.${g}.${a}`, top[a] * def.proporcao); }
    if (g === 'female') for (const a in top) for (const b in wt) addTarget(P, `cup.${a}.${b}.${def.busto < 0 ? 'min' : 'max'}`, top[a] * wt[b] * Math.abs(def.busto));
    for (const k in def.d) addTarget(P, k + (def.d[k] < 0 ? '-' : '+'), Math.abs(def.d[k]));
    if (def.escultura) for (const k in def.escultura) { const v = +k, d = def.escultura[k]; if (v < NB && !TRAVA[v]) for (let a = 0; a < 3; a++) P[v * 3 + a] += d[a] / 1000; }
    if (g === 'female') { relax(P, BUSTO, 40); relax(P, BUSTO2, 16); }
    relax(P, LISO, 14);
    const S = P.slice(0, NB * 3); relax(S, null, 7);
    this.relevo = new Float32Array(NB);
    this.N = normalsOf(P, triV, NB);
    for (let v = 0; v < NB; v++) { // realça os músculos e guarda os vales para sombrear
      const i = v * 3, k = W.corpo[v] * (g === 'female' ? SEM_REALCE[v] : 1) * (TRAVA[v] ? 0 : 1), dx = P[i] - S[i], dy = P[i + 1] - S[i + 1], dz = P[i + 2] - S[i + 2], h = dx * this.N[i] + dy * this.N[i + 1] + dz * this.N[i + 2];
      this.relevo[v] = h * k;
      const q = clamp(h * def.definicao * 1.5 * k, -0.09, 0.09); P[i] += this.N[i] * q; P[i + 1] += this.N[i + 1] * q; P[i + 2] += this.N[i + 2] * q;
    }
    this.P = P;
    this.N = normalsOf(P, triV, NB);
    this.floor = Infinity; for (let v = 0; v < NB; v++) this.floor = Math.min(this.floor, P[v * 3 + 1]);
    const J = (this.J = jointsOf(P));
    this.skeleton.boneInverses.forEach((im, i) => im.makeTranslation(-J[i].x, -J[i].y, -J[i].z));
    BONES.forEach((b, i) => { this.bones[i].position.copy(J[i]); if (b.p >= 0) this.bones[i].position.sub(J[b.p]); });
    const L = (a, b) => J[BI[a]].distanceTo(J[BI[b]]);
    this.len = { ua: L('upperarm_l', 'lowerarm_l'), fa: L('lowerarm_l', 'hand_l'), th: L('thigh_l', 'calf_l'), sh: L('calf_l', 'foot_l') };
    this.ankle = J[BI.foot_l].y - this.floor;
    this.zonas = zones(P, J, this.floor);
    this.height = J[BI.head].y + 1.55 - this.floor;
  }

  build(def, only) {
    this.def = def;
    if (!only || only === 'forma') { this.shape(def); only = null; }
    const { P, N } = this;
    Z = this.zonas; CC = Z.C;
    this.scaleBones(def);
    const list = this.dressing(def), hidden = new Uint8Array(NB); // pele escondida por baixo das peças prontas
    const hide = (name) => { if (has(`p.${name}.d`)) arr(`p.${name}.d`).forEach((v) => { hidden[v] = 1; }); };
    list.forEach((r) => { if (PIECES[r.tipo]) hide(r.tipo); });
    const luvas = list.find((r) => r.tipo === 'luvas'), bota = list.some((r) => r.tipo === 'botas');
    const hiddenBody = hidden.slice();
    if (luvas) for (let v = 0; v < NB; v++) if (W.hand[v] > 0.62) hiddenBody[v] = 1;
    if (bota) for (let v = 0; v < NB; v++) if (W.foot[v] > 0.7) hiddenBody[v] = 1;
    this.clear();
    if (this.rigid) this.rigid.forEach((o) => { o.removeFromParent(); o.traverse((c) => { c.geometry?.dispose(); }); });
    this.rigid = []; this.luvas = {}; this.extras = [];

    this.coberto = new Uint8Array(NB);
    /* roupas, da mais interna para a mais externa */
    list.forEach((r, i) => {
      if (r.tipo === 'luvas') return this.boxingGloves(r);
      if (PIECES[r.tipo]) return this.readyPiece(r, i);
      const under = hidden.some((x) => x) ? hidden : null;
      const geo = shellGeometry(this, r.tipo, r, r.base ? 0 : 0.028 * i, under);
      const mat = shellMaterial(r, i + 1, r.semBarra ? 0 : SHELLS[r.tipo].banda);
      mat.normalMap.userData = { own: true };
      const mesh = this.mesh(geo, mat, 'roupa');
      mesh.userData.peca = r.id;
    });

    /* pele */
    for (let v = 0; v < NB; v++) if (this.coberto[v]) hiddenBody[v] = 1;
    const index = [];
    for (let i = 0; i < triV.length; i += 3) {
      const a = triV[i], b = triV[i + 1], c = triV[i + 2];
      if (!(hiddenBody[a] && hiddenBody[b] && hiddenBody[c])) index.push(bodyI[i], bodyI[i + 1], bodyI[i + 2]);
    }
    const pelo = new Float32Array(NB * 3); for (let v = 0; v < NB; v++) { pelo[v * 3] = faceZ.scalp[v]; pelo[v * 3 + 1] = faceZ.beard[v]; pelo[v * 3 + 2] = this.relevo[v] * (0.5 + def.definicao); }
    const g = bodyGeometry(P, N, index, { pelo: [pelo, 3], rosto: [BASE, 3] });
    g.morphTargetsRelative = true;
    g.morphAttributes.position = exprDense.map((D) => new THREE.BufferAttribute(spread(D, 3), 3));
    const sm = this.skinMat, u = sm.userData.u, map = tex('pele.' + def.pele);
    if (sm.map !== map) { sm.map = map; sm.bumpMap = null; sm.needsUpdate = true; }
    sm.normalMap = this.pores || (this.pores = (() => { const t = NOISE.pores.clone(); t.repeat.set(26, 26); t.needsUpdate = true; return t; })());
    const media = M.media[def.pele];
    u.uMedia.value.setRGB(media[0] / 255, media[1] / 255, media[2] / 255, THREE.SRGBColorSpace);
    const t = def.tom; u.uTint.value.set(def.tinta).lerp(new THREE.Color(1, 1, 1), 1 - def.tintaForca).multiplyScalar(t < 0 ? 1 + t * 0.6 : 1 + t * 0.7).multiply(new THREE.Color(1, 0.945, 0.9));
    u.uCabelo.value.set(def.cabelo.cor); u.uCareca.value = def.cabelo.tipo === 'careca' || def.cabelo.tipo === 'raspado' ? 1 : 0.0; u.uRaspa.value = def.cabelo.tipo === 'careca' ? 0 : def.cabelo.tipo === 'raspado' ? 0.75 : 0.9;
    u.uBarba.value = def.barba.tipo === 'nenhuma' ? 0 : def.barba.tipo === 'rala' ? 0.5 : 0.75;
    sm.roughness = lerp(0.62, 0.34, def.suor); sm.clearcoat = lerp(0.02, 0.5, def.suor);
    this.body = this.mesh(g, sm, 'pele');

    /* rosto */
    const std = (o) => new THREE.MeshPhysicalMaterial(o);
    this.mesh(pieceGeometry(P, 'olhos'), std({ map: tex('o.' + def.olhos), roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03, transparent: false, alphaTest: 0.2 }), 'rosto', { shadow: false });
    this.mesh(pieceGeometry(P, 'dentes', { morph: true }), std({ map: tex('dentes'), roughness: 0.35 }), 'rosto', { shadow: false });
    this.mesh(pieceGeometry(P, 'cilios', { morph: true }), std({ map: tex('cilios'), color: 0x0c0a09, transparent: true, opacity: def.sexo === 'f' ? 0.9 : 0.5, depthWrite: false, side: THREE.DoubleSide, roughness: 1 }), 'rosto', { shadow: false, order: 3 });
    if (def.sobrancelha !== 'nenhuma') this.mesh(pieceGeometry(P, 's.' + def.sobrancelha, { puff: 0.006, morph: true }), std({ map: tex('s.' + def.sobrancelha), color: new THREE.Color(def.cabelo.cor).multiplyScalar(0.6), transparent: true, depthWrite: false, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2 }), 'rosto', { shadow: false, order: 2 });
    this.hair(def);
    this.beard(def);

    this.garras(def);
    this.montaMembros(def);
    this.applyExpr();
  }

  // Lista de peças em ordem; garante roupa de baixo sempre
  dressing(def) {
    const L = def.roupas.filter((r) => WARDROBE[r.tipo] && !r.oculta), out = [];
    const area = (a) => L.some((r) => WARDROBE[r.tipo].area === a || WARDROBE[r.tipo].area === 'tudo');
    const cor = (L.find((r) => r.tipo === 'baixo' || r.tipo === 'malha') || {}).cor || '#15171c';
    const base = (tipo) => ({ id: '_' + tipo, base: true, tipo, cor, cor2: '#0c0d10', estampa: 'liso', tecido: 'lycra' });
    if (!area('baixo')) out.push(base('roupaBaixo'));
    if (def.sexo === 'f' && !L.some((r) => ['camiseta', 'camisa', 'jaqueta', 'paleto'].includes(r.tipo))) out.push(base('topBase'));
    return out.concat(L);
  }

  readyPiece(r) {
    const p = PIECES[r.tipo], im = p.img || r.tipo, n = tex('n.' + im, false);
    const mat = new THREE.MeshPhysicalMaterial({ map: p.lisa ? null : tex('r.' + im), normalMap: n, roughness: r.tipo.startsWith('sapato') ? 0.35 : 0.88, side: THREE.DoubleSide, sheen: 0.15, color: p.lisa || r.tingir ? new THREE.Color(r.cor) : 0xffffff });
    if (!p.lisa && r.tingir) mat.color.multiplyScalar(1.5);
    const m = this.mesh(pieceGeometry(this.P, r.tipo, { puff: 0.03 + 0.12 * (r.folga ?? 0) }), mat, 'roupa');
    m.userData.peca = r.id;
  }

  hair(def) {
    const t = def.cabelo.tipo;
    if (t === 'careca' || t === 'raspado') return;
    const mat = new THREE.MeshPhysicalMaterial({ map: tex('h.' + t), color: new THREE.Color(def.cabelo.cor).multiplyScalar(1.5), alphaTest: t === 'afro01' ? 0.12 : 0.4, side: THREE.DoubleSide, roughness: 0.6, specularIntensity: 0.45, sheen: 0.15, sheenRoughness: 0.4, sheenColor: new THREE.Color(def.cabelo.cor).lerp(new THREE.Color(1, 1, 1), 0.12), alphaToCoverage: true });
    this.mesh(pieceGeometry(this.P, 'h.' + t, { puff: 0.02 * (def.cabelo.volume ?? 0) * 6 }), mat, 'cabelo');
  }

  beard(def) { // camadas finas com fios, como pelo de verdade
    const len = { curta: 0.09, media: 0.2, longa: 0.42 }[def.barba.tipo];
    if (!len) return;
    const { P, N } = this, idx = [], cut = new Float32Array(NB * 3), LAYERS = 12;
    for (let v = 0; v < NB; v++) { cut[v * 3] = faceZ.beard[v]; }
    for (let i = 0; i < triV.length; i += 3) if (Math.max(faceZ.beard[triV[i]], faceZ.beard[triV[i + 1]], faceZ.beard[triV[i + 2]]) > 0) idx.push(bodyI[i], bodyI[i + 1], bodyI[i + 2]);
    for (let l = 1; l <= LAYERS; l++) {
      const h = l / LAYERS, S = P.slice(0, NB * 3);
      for (let v = 0; v < NB; v++) if (faceZ.beard[v] > -0.3) {
        const k = h * len * smooth(0, 0.25, faceZ.beard[v]), chin = smooth(6.6, 6.2, BASE[v * 3 + 1]) * smooth(0.7, 1.2, BASE[v * 3 + 2]);
        S[v * 3] += N[v * 3] * k * 0.8; S[v * 3 + 1] += N[v * 3 + 1] * k * 0.6 - k * h * (0.5 + chin * 1.4); S[v * 3 + 2] += N[v * 3 + 2] * k + k * chin * 0.2;
      }
      const g = bodyGeometry(S, N, idx, { corte: [cut, 3] });
      const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(def.cabelo.cor).multiplyScalar(0.7 + 0.5 * h), roughness: 0.85, side: THREE.DoubleSide });
      const uf = { uFio: { value: furTexture() }, uH: { value: h } };
      m.customProgramCacheKey = () => 'barba';
      m.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, uf);
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 corte; varying float vK; varying vec2 vU;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = corte.x; vU = uv;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uFio; uniform float uH; varying float vK; varying vec2 vU;').replace('#include <map_fragment>', 'float fio = texture2D(uFio, vU * 21.0).r; if (vK < 0.015 || fio < .02 + uH * uH * .62) discard;');
      };
      this.mesh(g, m, 'cabelo', { shadow: false });
    }
  }

  attach(obj, bone) { this.bones[BI[bone]].add(obj); this.rigid.push(obj); obj.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; } }); return obj; }

  boxingGloves(r) {
    const leather = new THREE.MeshPhysicalMaterial({ color: r.cor, roughness: 0.32, normalMap: NOISE.leather, clearcoat: 0.35, clearcoatRoughness: 0.35 }); leather.normalScale.set(0.35, 0.35);
    const cuff = new THREE.MeshPhysicalMaterial({ color: r.cor2, roughness: 0.6, normalMap: NOISE.leather });
    const size = lerp(0.85, 1.35, r.folga ?? 0.4) * (this.len.fa / 2.26);
    ['l', 'r'].forEach((s) => {
      const side = s[0], hand = this.J[BI['hand_' + side]], mid = this.J[BI['middle_01_' + side]], elbow = this.J[BI['lowerarm_' + side]], idx = this.J[BI['index_01_' + side]], pk = this.J[BI['pinky_01_' + side]];
      const fwd = mid.clone().sub(hand).normalize(), across = idx.clone().sub(pk), arm = hand.clone().sub(elbow).normalize();
      const G = new THREE.Group();
      G.quaternion.setFromRotationMatrix(frame(new THREE.Matrix4(), fwd, across)); // y: para os nós dos dedos, x: para o polegar
      G.scale.setScalar(size);
      const ball = new THREE.SphereGeometry(1, 36, 28), p = ball.attributes.position, v = new V3(), pz = side === 'l' ? -1 : 1;
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const sq = (x, e) => Math.sign(x) * Math.abs(x) ** e;
        let x = sq(v.x, 0.82) * 0.62, y = sq(v.y, 0.8) * 0.72, z = sq(v.z, 0.85) * 0.56;
        if (y < -0.2) { const k = smooth(-0.2, -0.75, y); x *= 1 - 0.38 * k; z *= 1 - 0.3 * k; }
        z += -pz * 0.1 * smooth(-0.3, 0.6, y);
        if (z * pz > 0) z *= 1 - 0.18 * smooth(0.6, 0, Math.abs(y - 0.1)); // vinco da palma
        p.setXYZ(i, x, y + 0.72, z);
      }
      ball.computeVertexNormals(); G.add(new THREE.Mesh(ball, leather));
      const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.42, 8, 16), leather); th.position.set(0.52, 0.62, pz * 0.22); th.rotation.set(pz * 0.35, 0, -0.18); G.add(th);
      const cf = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.46, 0.72, 28, 1), cuff);
      cf.position.set(0, -0.22, 0); cf.quaternion.setFromUnitVectors(UP, arm.clone().applyQuaternion(G.quaternion.clone().invert())); G.add(cf);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 10, 28), leather); rim.rotation.x = Math.PI / 2; rim.position.y = 0.36; cf.add(rim);
      G.userData.peca = r.id;
      this.attach(G, 'hand_' + side); this.luvas[side] = G;
    });
  }

  garras(def) {
    const x = def.extras; if (!x.garras) return;
    const mat = new THREE.MeshPhysicalMaterial({ color: x.cor, roughness: 0.4, clearcoat: 0.3 }), J = (n) => this.J[BI[n]];
    for (const s of ['l', 'r']) for (const f of ['index', 'middle', 'ring', 'pinky']) {
      const d = J(`${f}_03_${s}`).clone().sub(J(`${f}_02_${s}`)).normalize(), m = new THREE.Mesh(cone(0.55 * x.tamanho, 0.06, 0.7), mat);
      m.quaternion.setFromUnitVectors(UP, d); m.position.copy(d).multiplyScalar(0.12); this.attach(m, `${f}_03_${s}`);
    }
  }

  /* Membros soltos: cada um é preso a um osso, com posição, giro, tamanho e cor próprios.
     Braço, perna e cabeça são cópias da parte real do corpo, com as roupas que ela veste. */
  montaMembros(def) {
    const base = this.meshes.slice();
    (def.membros || []).forEach((m) => {
      const G = new THREE.Group(); G.userData.membro = m.id; G.position.fromArray(m.pos); G.scale.setScalar(m.tam);
      G.quaternion.copy(euler(m.giro[0], m.giro[1], m.giro[2])); this.bones[BI[m.osso]].add(G); this.rigid.push(G);
      const X = { m, G, golpe: 0 }, s = m.lado === 'd' ? 'r' : 'l';
      const conj = { braco: ['upperarm_' + s, 'lowerarm_' + s, 'hand_' + s, ...fingers('_' + s)], perna: ['thigh_' + s, 'calf_' + s, 'foot_' + s, 'ball_' + s], cabeca: ['neck_01', 'head'] }[m.tipo];
      if (conj) {
        const set = new Set(conj.map((n) => BI[n])), root = BI[conj[0]], B = {};
        conj.forEach((n) => { B[BI[n]] = new THREE.Bone(); });
        conj.forEach((n) => { const i2 = BI[n]; if (i2 === root) { G.add(B[i2]); return; } B[i2].position.copy(this.J[i2]).sub(this.J[BONES[i2].p]); B[BONES[i2].p].add(B[i2]); });
        const sk = new THREE.Skeleton(BONES.map((_, k) => B[k] || B[root]), this.skeleton.boneInverses.map((q, k) => (B[k] ? q : this.skeleton.boneInverses[root]).clone()));
        X.B = B; X.s = s; X.ponta = B[BI[{ braco: 'hand_' + s, perna: 'foot_' + s, cabeca: 'head' }[m.tipo]]];
        base.forEach((o) => {
          const g = o.geometry, I = g.attributes.skinIndex, S = g.attributes.skinWeight, w = new Float32Array(I.count), idx = g.index.array, out = [];
          for (let v = 0; v < I.count; v++) for (let k = 0; k < 4; k++) if (set.has(I.array[v * 4 + k])) w[v] += S.array[v * 4 + k] / 255;
          for (let k = 0; k < idx.length; k += 3) if (w[idx[k]] + w[idx[k + 1]] + w[idx[k + 2]] > 0.9) out.push(idx[k], idx[k + 1], idx[k + 2]);
          if (!out.length) return;
          const h = new THREE.BufferGeometry(); for (const a in g.attributes) h.setAttribute(a, g.attributes[a]);
          const pp = g.attributes.position.array.slice(), c0 = this.J[root]; // fecha a emenda em volta da junta
          for (let v = 0; v < w.length; v++) if (w[v] < 0.8) { const t = smooth(0.8, 0.3, w[v]); pp[v * 3] = lerp(pp[v * 3], c0.x, t); pp[v * 3 + 1] = lerp(pp[v * 3 + 1], c0.y, t); pp[v * 3 + 2] = lerp(pp[v * 3 + 2], c0.z, t); }
          h.setAttribute('position', new THREE.BufferAttribute(pp, 3)); h.setIndex(out); h.morphAttributes = g.morphAttributes; h.morphTargetsRelative = g.morphTargetsRelative;
          const c = this.mesh(h, o.material === this.skinMat && m.pintar ? this.peleCor(m.cor) : o.material, 'membro', { skeleton: sk, shadow: o.castShadow, order: o.renderOrder }); c.userData.membro = m.id;
        });
        if (m.tipo === 'braco' && this.luvas[s]) B[BI['hand_' + s]].add(this.luvas[s].clone());
      } else this.pecaRigida(m, G, X);
      G.traverse((o) => { if (o.isMesh) { o.userData.membro = m.id; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; } });
      this.extras.push(X);
    });
  }
  peleCor(c) {
    const m = skinMaterial(), a = this.skinMat, u = m.userData.u, v = a.userData.u; m.map = a.map; m.normalMap = a.normalMap; m.roughness = a.roughness; m.clearcoat = a.clearcoat;
    for (const k in u) u[k].value = v[k].value?.clone ? v[k].value.clone() : v[k].value; u.uTint.value.set(c).multiplyScalar(1.5); return m;
  }
  pecaRigida(m, G, X) {
    const mat = new THREE.MeshPhysicalMaterial({ color: m.cor, roughness: 0.45, normalMap: NOISE.leather, clearcoat: 0.25, side: m.tipo === 'asa' ? THREE.DoubleSide : THREE.FrontSide }); mat.normalScale.set(0.4, 0.4);
    const s = m.lado === 'd' ? -1 : 1;
    if (m.tipo === 'chifre') { const o = new THREE.Mesh(cone(1.1 * m.compr, 0.17, 1.5), mat); o.rotation.set(-0.15, Math.PI, -s * 0.42); G.add(o); }
    else if (m.tipo === 'bola') { const o = new THREE.Mesh(new THREE.SphereGeometry(0.3, 28, 20), new THREE.MeshPhysicalMaterial({ color: m.cor, roughness: 0.35, clearcoat: 0.5 })); o.scale.z = m.compr; G.add(o); }
    else if (m.tipo === 'cauda') { const g = new THREE.CylinderGeometry(1, 1, 1, 14, 28, false); X.cauda = new THREE.Mesh(g, mat); X.rest = g.attributes.position.clone(); X.len = 7 * m.compr; G.add(X.cauda); }
    else if (m.tipo === 'asa') {
      const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(0.5, 1.6, 1.6, 2.6); sh.quadraticCurveTo(3.2, 3.5, 4.6, 3.4); sh.quadraticCurveTo(5.8, 2.6, 6.2, 1.2); sh.quadraticCurveTo(5.4, 0.2, 5.6, -1.4); sh.quadraticCurveTo(4.5, -0.9, 3.8, -2.2); sh.quadraticCurveTo(2.8, -1, 1.8, -1.7); sh.quadraticCurveTo(1.0, -0.6, 0, -0.9);
      const g = new THREE.ShapeGeometry(sh, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -0.025 * (p.getX(i) - 1) ** 2); g.computeVertexNormals();
      const H = new THREE.Group(), K = new THREE.Group(); K.add(new THREE.Mesh(g, mat)); K.scale.set(s * 0.95 * m.compr, 0.95, 1); H.add(K); G.add(H); X.asa = H; X.sinal = s;
      [[0, 0, 1.6, 2.6, 0.11], [1.6, 2.6, 4.6, 3.4, 0.08], [1.6, 2.6, 6.2, 1.2, 0.06], [1.6, 2.6, 5.6, -1.4, 0.06], [1.6, 2.6, 3.8, -2.2, 0.06], [1.6, 2.6, 1.8, -1.7, 0.05]].forEach(([a, b, c, d, r]) => { const pt = (t) => { const q = lerp(a, c, t); return new V3(q, lerp(b, d, t), -0.025 * (q - 1) ** 2); }; K.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([0, 0.33, 0.66, 1].map(pt)), 10, r, 7), mat)); });
    }
  }
  poseMembros(p, time, vx) {
    const J = this.J, len = this.len, A = len.ua + len.fa, L = len.th + len.sh, w = this.golpeAtual || {};
    this.extras.forEach((X, n) => {
      const { m, B, s } = X, f = n * 1.7, e = w.tipo === m.golpe ? w.ext : 0; X.ext = e;
      const inv = this.Qw[BI[m.osso]].clone().multiply(X.G.quaternion).invert(), frente = new V3(0, 0, 1).applyQuaternion(inv), sg = s === 'r' ? -1 : 1, bal = Math.sin(time * 2.2 + f);
      const osso = (a, b, c, alvo, pole, l1, l2, eixo) => {
        const { mid, end } = twoBone(new V3(), alvo, l1, l2, pole), r1 = J[BI[b]].clone().sub(J[BI[a]]), r2 = J[BI[c]].clone().sub(J[BI[b]]), d2 = end.clone().sub(mid), n0 = eixo || r1.clone().cross(r2); let n1 = mid.clone().cross(d2);
        if (n1.lengthSq() < 0.02) n1 = pole.clone().cross(mid).negate();
        const q1 = align(r1, n0, mid, n1), q2 = align(r2, n0, d2, n1); B[BI[a]].quaternion.copy(q1); B[BI[b]].quaternion.copy(q1.clone().invert().multiply(q2)); return q2;
      };
      if (m.tipo === 'braco') {
        const g = new V3(0.2 * sg, 0.02 + bal * 0.03, 0.56 + bal * 0.03).multiplyScalar(A).lerp(frente.clone().multiplyScalar(A * 0.99), e);
        osso('upperarm_' + s, 'lowerarm_' + s, 'hand_' + s, g, new V3(0.45 * sg, -1, -0.2), len.ua, len.fa); this.fingers(s, m.aberta ? 0.15 : 1, X.fing ||= Object.assign([], B));
      } else if (m.tipo === 'perna') {
        const g = new V3(0.05 * sg, -0.93, 0.1 + Math.sin(time * 2 + f) * 0.05 + clamp(vx * 0.01, -0.1, 0.1)).multiplyScalar(L).lerp(frente.clone().multiplyScalar(L * 0.99), e);
        const q2 = osso('thigh_' + s, 'calf_' + s, 'foot_' + s, g, new V3(0, 0.2, 1), len.th, len.sh, new V3(1, 0, 0)); B[BI['foot_' + s]].quaternion.copy(q2.invert()).slerp(new QT(), 0.4 + 0.6 * e);
      } else if (m.tipo === 'cabeca') {
        B[BI.neck_01].quaternion.copy(euler(bal * 4 + 38 * e, Math.sin(time * 0.9 + f) * 14 * (1 - e), 0)); B[BI.head].quaternion.copy(euler(-bal * 3 - 12 * e, Math.sin(time * 0.7 + f) * 10 * (1 - e), 0));
      } else if (X.asa) X.asa.rotation.set(0.1, X.sinal * (0.55 + Math.sin(time * 3) * 0.16 + (this.air ? Math.sin(time * 16) * 0.5 : 0) - e * 0.9), 0);
      else if (X.cauda) {
        const g = X.cauda.geometry, r = X.rest, q = g.attributes.position, c = [], St = X.len / 28; let x = 0, y = 0, z = 0;
        for (let i = 0; i <= 28; i++) { const t = i / 28; c.push([x, y, z]); const a = lerp(-0.7, 0.75, t) + Math.sin(time * 2.4 - t * 3 + f) * 0.25 + e * t * 3.6, b = Math.sin(time * 1.9 - t * 4 + f) * 0.6 * t * (1 - e); x += Math.sin(b) * St; y += Math.sin(a) * St; z -= Math.cos(a) * Math.cos(b) * St; }
        for (let i = 0; i < q.count; i++) { const t = clamp(0.5 - r.getY(i), 0, 1), k = Math.round(t * 28), o = c[k], a = c[Math.min(28, k + 1)], b = c[Math.max(0, k - 1)], ay = a[1] - b[1], az = a[2] - b[2], l = Math.hypot(ay, az) || 1, rad = lerp(0.42, 0.05, t ** 0.8), u = r.getX(i) * rad, v = r.getZ(i) * rad; q.setXYZ(i, o[0] + u, o[1] - az / l * v, o[2] + ay / l * v); }
        q.needsUpdate = true; g.computeVertexNormals(); X.fim = c[28];
      }
    });
  }
  // Pontas dos membros soltos que estão batendo agora (posição no mundo)
  pontas() {
    const out = []; this.root.updateMatrixWorld(true);
    for (const X of this.extras) if (X.ext > 0.7) out.push(X.ponta ? X.ponta.getWorldPosition(new V3()) : X.fim ? X.G.localToWorld(new V3(...X.fim)) : X.G.localToWorld(new V3(0, 0.4, 0)));
    return out;
  }
  pickMembro(ray) {
    this.root.updateMatrixWorld(true); const l = this.meshes.filter((m) => m.userData.membro); l.forEach((m) => { m.boundingSphere = m.boundingBox = null; });
    this.extras.forEach((X) => X.G.traverse((o) => { if (o.isMesh) l.push(o); })); const h = ray.intersectObjects(l, false)[0]; if (!h) return null;
    const corpo = this.pick(ray); return corpo && corpo.dist < h.distance - 0.3 ? null : h.object.userData.membro;
  }

  scaleBones(def) {
    const e = def.esc, f = def.falta, B = (n) => this.bones[BI[n]], one = (n, s) => B(n).scale.setScalar(s);
    for (const s of ['l', 'r']) {
      const S = s === 'l' ? 'E' : 'D';
      one('upperarm_' + s, f['braco' + S] > 1 ? 0.001 : e['braco' + S]); one('lowerarm_' + s, f['braco' + S] ? 0.001 : 1); one('hand_' + s, e.maos);
      one('thigh_' + s, f['perna' + S] > 1 ? 0.001 : 1); one('calf_' + s, f['perna' + S] ? 0.001 : 1); one('foot_' + s, e.pes);
    }
    if (f.cabeca) B('head').scale.setScalar(0.001); else B('head').scale.set(e.cabeca, e.cabeca, e.cabeca * e.cabecaCompr);
  }

  /* Escultura: mexe nos pontos perto de v. modo: puxar, afundar, alisar ou mover (dir no espaço do corpo) */
  sculpt(def, v0, raio, forca, modo, dir, espelhar) {
    const E = (def.escultura ||= {}), P = this.P, N = this.N, c = [P[v0 * 3], P[v0 * 3 + 1], P[v0 * 3 + 2]];
    for (const s of espelhar && Math.abs(c[0]) > 0.03 ? [1, -1] : [1]) for (let v = 0; v < NB; v++) {
      if (TRAVA[v]) continue;
      const i = v * 3, d = Math.hypot(P[i] - c[0] * s, P[i + 1] - c[1], P[i + 2] - c[2]);
      if (d >= raio) continue;
      const w = (1 - (d / raio) ** 2) ** 2 * forca; let m;
      if (modo === 'alisar') { let x = 0, y = 0, z = 0; const a = NEI.start[v], b = NEI.start[v + 1]; for (let k = a; k < b; k++) { const n = NEI.list[k] * 3; x += P[n]; y += P[n + 1]; z += P[n + 2]; } const q = b - a, f = Math.min(0.9, w * 6); m = [(x / q - P[i]) * f, (y / q - P[i + 1]) * f, (z / q - P[i + 2]) * f]; }
      else if (modo === 'mover') m = [dir.x * s * w, dir.y * w, dir.z * w];
      else { const k = (modo === 'afundar' ? -1 : 1) * w; m = [N[i] * k, N[i + 1] * k, N[i + 2] * k]; }
      const o = E[v] || [0, 0, 0]; E[v] = o.map((q, k) => { const n = clamp(q + m[k] * 1000, -1e6, 1e6); P[i + k] += (n - q) / 1000; return Math.round(n); });
    }
    this.N = normalsOf(P, triV, NB);
    const g = this.body.geometry; g.attributes.position.array.set(spread(P, 3)); g.attributes.normal.array.set(spread(this.N, 3)); g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
  }
  // Ponto do corpo sob o cursor (na pele ou nas roupas que nascem dela)
  pick(ray) {
    this.root.updateMatrixWorld(true);
    const list = this.meshes.filter((m) => m.geometry.attributes.position.count === USED && m.skeleton === this.skeleton); list.forEach((m) => { m.boundingSphere = null; m.boundingBox = null; });
    const h = ray.intersectObjects(list, false)[0];
    return h ? { v: bodyV[h.face.a], ponto: h.point, dist: h.distance, osso: BONES[skinI[bodyV[h.face.a] * 4]].n } : null;
  }

  applyExpr() { this.meshes.forEach((m) => { if (m.userData.morph || m === this.body) m.morphTargetInfluences = this.expr; }); }

  /* Aplica uma pose. p usa medidas relativas ao tamanho dos braços e das pernas.
     espelho: troca esquerda e direita para o peito ficar sempre virado para a câmera. */
  pose(p, espelho, time, vx = 0) {
    const { J, Qw, Pw, len, def } = this, s = espelho ? -1 : 1, e = def.esc;
    const L = len.th + len.sh, A = len.ua + len.fa;
    const v = (f, u, l) => new V3(l * s, u, f);
    const setQ = (n, q) => { const i = BI[n]; Qw[i].copy(q); };
    const place = (n) => { const i = BI[n], b = BONES[i].p; Pw[i].copy(J[i]).sub(J[b]).multiplyScalar(this.Sw[b]).applyQuaternion(Qw[b]).add(Pw[b]); };
    this.bones.forEach((b, i) => { const par = BONES[i].p; this.Sw[i] = (par >= 0 ? this.Sw[par] : 1) * b.scale.x; });
    const whole = euler(p.tomba, p.giro * s, 0); // corpo inteiro: queda e giro
    const hipQ = whole.clone().multiply(euler(p.lean * 0.35, p.hipYaw * s, p.hipRoll * s));
    const ground = this.floor;
    const hip = v(p.hipF * L, 0, p.hipL * L); hip.y = ground + this.ankle + p.hipH * L + (J[BI.pelvis].y - J[BI.thigh_l].y);
    const pivot = new V3(0, ground, 0); hip.sub(pivot).applyQuaternion(whole).add(pivot); hip.y += p.sobe * L;
    setQ('Root', new QT()); Pw[0].copy(J[0]);
    setQ('pelvis', hipQ); Pw[BI.pelvis].copy(hip);
    const spine = (n, k) => { place(n); setQ(n, whole.clone().multiply(euler(p.lean * lerp(0.35, 1, k), (p.hipYaw + (p.chestYaw - p.hipYaw) * k) * s, (p.hipRoll + (p.chestRoll - p.hipRoll) * k) * s))); };
    spine('spine_01', 0.25); spine('spine_02', 0.6); spine('spine_03', 1);
    place('neck_01'); place('head');
    const look = whole.clone().multiply(euler(p.headP, p.headY * s, p.headR * s));
    setQ('neck_01', Qw[BI.spine_03].clone().slerp(look, 0.5)); place('neck_01'); place('head'); setQ('head', look);

    const chestQ = Qw[BI.spine_03], bodyQ = whole;
    const doArm = (side, tgt, pole, curl, out, bonesOut, dy) => {
      const cl = 'clavicle_' + side, ua = 'upperarm_' + side, la = 'lowerarm_' + side, ha = 'hand_' + side, sg = side === 'l' ? 1 : -1;
      place(cl); if (dy) Pw[BI[cl]].add(new V3(0, -dy, 0).applyQuaternion(chestQ));
      const reachUp = clamp(tgt.u, -0.4, 1) * 16, reachF = clamp(tgt.f - 0.4, -0.3, 0.7) * 22;
      const cq = chestQ.clone().multiply(euler(0, -sg * reachF, sg * reachUp)); setQ(cl, cq); place(ua);
      const S = this.Sw[BI[ua]], a = Pw[BI[ua]].clone();
      const t = v(tgt.f, tgt.u, tgt.l).multiplyScalar(A * S).applyQuaternion(bodyQ).add(a);
      const { mid, end } = twoBone(a, t, len.ua * S, len.fa * S, pole.clone().applyQuaternion(bodyQ));
      const r1 = J[BI[la]].clone().sub(J[BI[ua]]), r2 = J[BI[ha]].clone().sub(J[BI[la]]), n0 = r1.clone().cross(r2), d1 = mid.clone().sub(a), d2 = end.clone().sub(mid), n1 = d1.clone().cross(d2);
      if (n1.lengthSq() < 1e-4) n1.copy(pole).applyQuaternion(bodyQ).cross(d1).negate();
      setQ(ua, align(r1, n0, d1, n1)); setQ(la, align(r2, n0, d2, n1)); Pw[BI[la]].copy(mid); Pw[BI[ha]].copy(end);
      // punho alinhado com o antebraço
      const rh = J[BI['middle_01_' + side]].clone().sub(J[BI[ha]]), fix = new QT().setFromUnitVectors(rh.clone().normalize(), r2.clone().normalize());
      setQ(ha, Qw[BI[la]].clone().multiply(new QT().slerp(fix, 0.75)));
      this.fingers(side, curl, bonesOut);
      const i3 = BI['middle_01_' + side]; place('middle_01_' + side); out && out.copy(Pw[i3]);
      if (bonesOut) this.commit([cl, ua, la, ha], bonesOut);
    };
    const arm = (k) => ({ f: p[k + 'F'], u: p[k + 'U'], l: p[k + 'L'] });
    const phys = (k) => (espelho ? (k === 'hE' ? 'r' : 'l') : k === 'hE' ? 'l' : 'r');
    const poleE = v(-0.25, -1, 0.35), poleD = v(-0.25, -1, -0.35);
    const fist = { l: new V3(), r: new V3() };
    doArm(phys('hE'), arm('hE'), poleE, p.mao, fist[phys('hE')]);
    doArm(phys('hD'), arm('hD'), poleD, p.mao, fist[phys('hD')]);

    const foot = { l: new V3(), r: new V3() };
    const doLeg = (k, side) => {
      const th = 'thigh_' + side, ca = 'calf_' + side, fo = 'foot_' + side, ba = 'ball_' + side;
      place(th); const a = Pw[BI[th]].clone();
      const t = v(p[k + 'F'] * L, 0, p[k + 'L'] * L); t.y = ground + this.ankle * e.pes + p[k + 'H'] * L + Math.sin(Math.max(0, p[k + 'P']) * D2R) * 1.1;
      t.sub(pivot).applyQuaternion(whole).add(pivot); t.y += p.sobe * L;
      const yaw = p[k + 'Y'], pole = v(1, 0.05, Math.tan(clamp(yaw, -60, 60) * D2R) * 0.8).applyQuaternion(whole);
      const { mid, end } = twoBone(a, t, len.th, len.sh, pole);
      const r1 = J[BI[ca]].clone().sub(J[BI[th]]), r2 = J[BI[fo]].clone().sub(J[BI[ca]]), n0 = new V3(1, 0, 0), d1 = mid.clone().sub(a), d2 = end.clone().sub(mid);
      let n1 = d1.clone().cross(d2); if (n1.lengthSq() < 0.15) n1 = pole.clone().cross(d1).negate(); // joelho dobra para a frente
      setQ(th, align(r1, n0, d1, n1)); setQ(ca, align(r2, n0, d2, n1)); Pw[BI[ca]].copy(mid); Pw[BI[fo]].copy(end);
      const flat = whole.clone().multiply(euler(p[k + 'P'], yaw * s, 0));
      setQ(fo, p[k + 'T'] ? flat.slerp(Qw[BI[ca]].clone().multiply(euler(p[k + 'P'], 0, 0)), p[k + 'T']) : flat);
      setQ(ba, Qw[BI[fo]].clone().multiply(euler(-Math.max(0, p[k + 'P']) * 0.75 * (1 - p[k + 'T']), 0, 0)));
      foot[side].copy(end);
    };
    const pl = (k) => (espelho ? (k === 'pE' ? 'r' : 'l') : k === 'pE' ? 'l' : 'r');
    doLeg('pE', pl('pE')); doLeg('pD', pl('pD'));
    this.commit(BONES.map((b) => b.n).filter((n) => !/^(index|middle|ring|pinky|thumb)/.test(n)), this.bones);
    this.bones[BI.pelvis].position.copy(Pw[BI.pelvis]).sub(J[0]);
    this.points = { hE: fist[phys('hE')], hD: fist[phys('hD')], pE: foot[pl('pE')], pD: foot[pl('pD')], cabeca: Pw[BI.head].clone().add(new V3(0, 0.6, 1.2).applyQuaternion(look)) };
    this.expr[0] = p.pisca; this.expr[1] = p.raiva; this.expr[2] = p.boca;
    this.poseMembros(p, time, vx);
  }
  commit(names, out) {
    const q = new QT();
    names.forEach((n) => { const i = BI[n], p = BONES[i].p; if (p < 0) return; out[i].quaternion.copy(q.copy(this.Qw[p]).invert().multiply(this.Qw[i])); });
  }
  fingers(side, curl, out = this.bones) {
    const J = this.J, a = J[BI['index_01_' + side]], b = J[BI['pinky_01_' + side]], h = J[BI['hand_' + side]];
    const axis = a.clone().sub(b).normalize(), fwd = J[BI['middle_01_' + side]].clone().sub(h), palm = axis.clone().cross(fwd).normalize(); const sg = palm.y < 0 ? 1 : -1; // palma olha para baixo no corpo neutro
    ['index', 'middle', 'ring', 'pinky'].forEach((f, k) => [78, 95, 62].forEach((deg, j) => out[BI[`${f}_0${j + 1}_${side}`]].quaternion.setFromAxisAngle(axis, sg * deg * D2R * (0.12 + 0.88 * curl) * (1 - 0.03 * k))));
    const t1 = J[BI['thumb_01_' + side]], t3 = J[BI['thumb_03_' + side]], td = t3.clone().sub(t1).normalize(), ta = td.clone().cross(palm.clone().multiplyScalar(sg).add(axis.clone().multiplyScalar(-0.9))).normalize();
    [18, 38, 55].forEach((deg, j) => out[BI[`thumb_0${j + 1}_${side}`]].quaternion.setFromAxisAngle(ta, deg * D2R * curl));
  }
}
export { PIECES, SHELLS, tex as textura };
