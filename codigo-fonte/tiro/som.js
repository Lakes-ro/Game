// Som gerado na hora, sem arquivos. Batida, queda e gongo vieram do jogo de luta.
import { est } from "./estado.js";
let ac = null,
  geral = null;
export function acorda() {
  if (!est.som) return;
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      geral = ac.createDynamicsCompressor();
      geral.connect(ac.destination);
    }
    if (ac.state === "suspended") ac.resume();
  } catch {
    ac = null;
  }
}
const ok = () => est.som && ac?.state === "running";
const ruidos = {};
function chiado(dur, freq, vol, tipo = "lowpass", pan = 0) {
  if (!ok() || vol < 0.004) return;
  const b = (ruidos[dur] ||= (() => {
    const n = (ac.sampleRate * dur) | 0,
      r = ac.createBuffer(1, n, ac.sampleRate),
      d = r.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    return r;
  })());
  const s = ac.createBufferSource(),
    f = ac.createBiquadFilter(),
    g = ac.createGain();
  s.buffer = b;
  f.type = tipo;
  f.frequency.value = freq;
  g.gain.value = vol;
  let u = s.connect(f).connect(g);
  if (pan && ac.createStereoPanner) {
    const p = ac.createStereoPanner();
    p.pan.value = pan;
    u = u.connect(p);
  }
  u.connect(geral);
  s.start();
}
function tom(a, b, dur, vol, tipo = "sine", quando = 0) {
  if (!ok() || vol < 0.004) return;
  const t = ac.currentTime + quando,
    o = ac.createOscillator(),
    g = ac.createGain();
  o.type = tipo;
  o.frequency.setValueAtTime(a, t);
  o.frequency.exponentialRampToValueAtTime(b, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(geral);
  o.start(t);
  o.stop(t + dur);
}
export const som = {
  tiro([f, d, g], vol = 1, pan = 0) {
    chiado(d, f * (0.4 + 0.6 * vol), 0.75 * vol, "lowpass", pan);
    chiado(0.05, 3200, 0.3 * vol * vol, "highpass", pan);
    tom(g, 42, 0.11, 0.42 * vol, "triangle");
  },
  vazio: () => tom(1400, 900, 0.04, 0.08, "square"),
  recarga: () => {
    tom(700, 380, 0.05, 0.1, "square");
    tom(500, 900, 0.05, 0.08, "square", 0.22);
  },
  pronto: () => tom(900, 420, 0.06, 0.13, "square"),
  acerto: (cab) => {
    tom(cab ? 1900 : 1150, cab ? 1500 : 900, 0.06, cab ? 0.2 : 0.12, "triangle");
  },
  baque: () => {
    chiado(0.12, 640, 0.5);
    tom(140, 50, 0.14, 0.35);
  },
  vento: () => chiado(0.16, 900, 0.14, "bandpass"),
  batida: () => {
    chiado(0.12, 900, 0.6);
    tom(150, 45, 0.16, 0.5);
  },
  pulo: () => chiado(0.1, 500, 0.1),
  passo: (v) => chiado(0.05, 420, 0.1 * v),
  parede: (v) => chiado(0.05, 2400, 0.12 * v, "bandpass"),
  bum: (v) => {
    chiado(0.9, 420, 1.1 * v);
    tom(95, 28, 0.6, 0.8 * v);
  },
  cura: () => {
    tom(520, 780, 0.14, 0.14);
    tom(780, 1170, 0.18, 0.12, "sine", 0.1);
  },
  queda: () => {
    tom(90, 30, 0.4, 0.6);
    chiado(0.3, 260, 0.5);
  },
  gongo: () => [420, 633, 868].forEach((n, i) => tom(n, n * 0.99, 1.6, 0.13 / (i + 1))),
};
