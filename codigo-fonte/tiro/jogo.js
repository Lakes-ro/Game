// Arena de Tiro: partida, câmera, rivais e telas.
import * as T from "three";
import { Lutador, OSSO_ID } from "./corpo.js";
import { misturaPose, POSES } from "./dados.js";
import { montaArena, caixas, anda, altura, teto, raioArena, livre, campo, rumo, pontoLivre, LADO, RINGUE, RAIO } from "./arena.js";
import { ARMAS, PRINCIPAIS, modelo } from "./armas.js";
import { est, porId, aviso, salva, carrega, mesclaElenco } from "./estado.js";
import { som, acorda } from "./som.js";
import { criaEfeitos } from "./efeitos.js";
import { ent, ligaControles, leMovimento, solta, pulso } from "./controles.js";
import { poseAlvo, seguraArma, chuteExt, GOLPES, DUR_CAIDO, maosOcupadas } from "./poses.js";
import { preparaLod, usaLod } from "./lod.js";
import * as Ed from "./editor.js";

const DENTRO = window.parent !== window && !!window.parent.__trocaJogo;
const PASSO = 1000 / 60,
  GRAV = 0.032,
  limita = (n, a, b) => Math.min(b, Math.max(a, n)),
  sorte = (l) => l[(Math.random() * l.length) | 0];
const angulo = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const canvas = porId("jogo"),
  menosMovimento = matchMedia("(prefers-reduced-motion: reduce)");
let R,
  cena,
  cam,
  mundo,
  fx,
  tela = "carga",
  tempo = 0,
  partida = null,
  eu = null,
  vivos = [],
  granadas = [],
  kits = [],
  danos = [],
  tremor = 0,
  escala = 1,
  // no celular a tela já é densa: 1,5x (1,25x nos aparelhos com pouca memória) basta e pesa bem menos que 2x ou 3x
  qual = Math.min(matchMedia("(pointer: coarse)").matches ? ((navigator.deviceMemory || 8) <= 4 ? 1.25 : 1.5) : 2, devicePixelRatio || 1);
const CEL = matchMedia("(pointer: coarse)").matches;
let sombraQ = 0;
const gente = {},
  montado = {}; // corpos prontos: p1, p2, b1, b2
const olho = { yaw: Math.PI, pitch: 0, dist: 24, zoom: 1, fov: 62, lado: 3.4 };
const V1 = new T.Vector3(),
  V2 = new T.Vector3(),
  V3 = new T.Vector3(),
  V4 = new T.Vector3(),
  DIR = new T.Vector3();

// ---------- corpos ----------
function monta(k, def = est[k]) {
  const j = JSON.stringify(def);
  if (montado[k] === j) return;
  if (!gente[k]) {
    const l = (gente[k] = new Lutador());
    l.root.visible = false;
    cena.add(l.root);
    l.armas = {};
    for (const a in ARMAS) {
      const m = modelo(a);
      m.visible = false;
      l.root.add(m);
      l.armas[a] = m;
    }
  }
  try {
    gente[k].build(def);
    montado[k] = j;
  } catch (e) {
    console.error(e);
    if (montado[k]) {
      const v = JSON.parse(montado[k]);
      est[k] = v;
      gente[k].build(v);
      setTimeout(Ed.painel);
    }
    aviso("Essa mudança deu erro e foi desfeita.");
  }
  preparaLod(gente[k]);
}
const poeArma = (e) => {
  for (const a in e.h3.armas) e.h3.armas[a].visible = a === e.arma && e.hp > 0 && !e.semArma;
};

function novo(corpo, def, o) {
  return {
    corpo,
    def,
    h3: gente[corpo],
    x: 0,
    y: 0,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    yaw: 0,
    pitch: 0,
    chao: true,
    hp: def.maxHp,
    maxHp: def.maxHp,
    rastro: def.maxHp,
    sp: 0,
    dor: 0,
    ko: 0,
    fase: 0,
    fase0: Math.random() * 6,
    amp: 0,
    gt: 0,
    cd: 0,
    chutou: false,
    lanca: 0,
    golpe: "extra",
    caido: 0,
    defende: false,
    esq: 0,
    esqCd: 0,
    carga: 0,
    arma: "fuzil",
    outra: "pistola",
    pente: {},
    espera: 0,
    recarga: 0,
    coice: 0,
    abre: 0,
    abaixa: 0,
    mira: false,
    abates: 0,
    mortes: 0,
    pose: null,
    pisca: 90,
    morreu: 0,
    dano: 1,
    ia: null,
    ...o,
  };
}
function nasce(e, x, z, yaw) {
  Object.assign(e, {
    x,
    z,
    y: altura(x, z, 1),
    vx: 0,
    vy: 0,
    vz: 0,
    yaw,
    pitch: 0,
    hp: e.maxHp,
    rastro: e.maxHp,
    ko: 0,
    dor: 0,
    gt: 0,
    cd: 0,
    lanca: 0,
    golpe: "extra",
    caido: 0,
    defende: false,
    esq: 0,
    esqCd: 0,
    carga: 0,
    recarga: 0,
    espera: 20,
    pose: null,
    chao: true,
    morreu: 0,
    vence: false,
    escudo: 70,
  });
  for (const a in ARMAS) e.pente[a] = ARMAS[a].pente;
  e.h3.root.visible = true;
  poeArma(e);
}

// ---------- pose e caixa de acerto ----------
const COSTAS = new T.Quaternion().setFromEuler(new T.Euler(Math.PI / 2, 0.45, 0, "YXZ"));
function veste(e, ja) {
  const h = e.h3,
    l = poseAlvo(e, tempo),
    arma = ARMAS[e.arma];
  const k =
    ja || !e.pose
      ? 1
      : e.hp <= 0
        ? 0.13
        : e.caido > 22
          ? 0.16
          : e.caido > 0
            ? 0.25
            : e.gt > 0
              ? 0.62
              : e.esq > 0 || e.defende
                ? 0.45
                : e.chao
                  ? 0.34
                  : 0.2;
  const armado = e.hp > 0 && !e.vence && !e.semArma,
    guarda = armado && !maosOcupadas(e);
  if (guarda) seguraArma(e, l, arma);
  const m = k === 1 ? { ...l } : misturaPose(e.pose, l, k);
  if (guarda)
    for (const c of ["hDF", "hDU", "hDL", "hEF", "hEU", "hEL"]) m[c] = e.pose && !ja ? e.pose[c] + (l[c] - e.pose[c]) * 0.6 : l[c];
  e.pose = m;
  const r = { ...m };
  if (--e.pisca < 0) e.pisca = 90 + Math.random() * 160;
  if (e.pisca < 7) r.pisca = Math.max(r.pisca, Math.sin((e.pisca / 7) * Math.PI));
  h.golpeAtual =
    e.gt > 0
      ? { tipo: e.golpe === "forte" || e.golpe === "agarrao" ? "punch" : "extra", ext: chuteExt(e) }
      : e.lanca > 0
        ? { tipo: "special", ext: Math.sin((e.lanca / 26) * Math.PI) }
        : { tipo: "punch", ext: Math.min(1, e.coice) };
  h.air = !e.chao;
  h.pose(r, false, tempo / 60, 0);
  h.root.position.set(e.x, e.y - h.floor, e.z);
  h.root.rotation.y = e.yaw;
  if (guarda) {
    const g = h.armas[e.arma],
      p = h.points.hD,
      pt = e.pitch - e.abaixa * 0.75;
    g.position.set(p.x + 0.12, p.y + 0.1, p.z - 0.1 - e.coice * 0.35);
    g.rotation.set(-pt + e.coice * -0.05, 0, 0);
    if (e.recarga > 0) g.rotation.z = -0.35 * Math.sin((1 - e.recarga / arma.recarga) * Math.PI);
  } else if (armado) {
    // arma nas costas, presa ao tronco
    const g = h.armas[e.arma],
      b = OSSO_ID.spine_03,
      q = h.Qw[b];
    g.quaternion.copy(q).multiply(COSTAS);
    g.position.set(-0.9, 1.1, -1.75).applyQuaternion(q).add(h.Pw[b]);
  }
  const s = est.sangue && tela !== "menu" ? 1 - e.hp / e.maxHp : 0,
    u = h.skinMat.userData.u.uDano;
  u.value += (s - u.value) * 0.1;
}
const doCorpo = (e, v, sai) => {
  const c = Math.cos(e.yaw),
    s = Math.sin(e.yaw);
  return sai.set(e.x + v.x * c + v.z * s, e.y - e.h3.floor + v.y, e.z - v.x * s + v.z * c);
};
const cabeca = (e, sai) => {
  const h = e.h3,
    k = h.Sw[OSSO_ID.head];
  V4.copy(h.Pw[OSSO_ID.head]);
  V4.y += 0.62 * k;
  V4.z += 0.25 * k;
  return doCorpo(e, V4, sai);
};
const peito = (e, sai) => doCorpo(e, e.h3.Pw[OSSO_ID.spine_03], sai);
const RAY = new T.Ray(),
  H1 = new T.Vector3(),
  H2 = new T.Vector3(),
  PR = new T.Vector3();
function acertaCorpo(e, o, d, max) {
  // {t, parte} ou null
  RAY.origin.copy(o);
  RAY.direction.copy(d);
  if (RAY.distanceSqToPoint(V1.set(e.x, e.y + e.h3.height / 2, e.z)) > (e.h3.height * 0.75) ** 2) return null;
  let m = null;
  const P = e.h3.Pw,
    teste = (a, b, r, parte) => {
      const q = RAY.distanceSqToSegment(a, b, PR);
      if (q < r * r) {
        const t = Math.max(0, PR.sub(o).dot(d) - Math.sqrt(r * r - q));
        if (t < max && t > 0 && (!m || t < m.t)) m = { t, parte };
      }
    };
  if (!e.def.falta.cabeca) {
    cabeca(e, H1);
    teste(H1, H2.copy(H1).setY(H1.y + 0.01), 1.12 * e.h3.Sw[OSSO_ID.head], "cabeca");
  }
  doCorpo(e, P[OSSO_ID.pelvis], H1);
  doCorpo(e, P[OSSO_ID.neck_01], H2);
  teste(H1, H2, 1.75, "corpo");
  for (const l of ["l", "r"]) {
    doCorpo(e, P[OSSO_ID["thigh_" + l]], H1);
    doCorpo(e, P[OSSO_ID["foot_" + l]], H2);
    teste(H1, H2, 0.85, "perna");
  }
  return m;
}

// ---------- combate ----------
const inimigos = (a, b) => a !== b && a.time !== b.time;
function abertura(e) {
  const a = ARMAS[e.arma],
    v = Math.min(1, Math.hypot(e.vx, e.vz));
  return (
    (e.mira ? (a.abreMira ?? a.abre * 0.42) : a.abre) * (1 + v * (e.mira ? 0.35 : 0.9) + (e.chao ? 0 : 1.6)) + e.abre * (e.mira ? 0.5 : 1)
  );
}
function atira(e, olhoP, dir, pula) {
  const a = ARMAS[e.arma];
  if (e.espera > 0 || e.recarga > 0 || e.lanca > 0 || e.hp <= 0 || e.esq > 0 || maosOcupadas(e)) return false;
  if (e.pente[e.arma] <= 0) {
    recarrega(e);
    return false;
  }
  e.pente[e.arma]--;
  e.espera += a.cad;
  e.coice = 1;
  e.escudo = 0;
  const g = e.h3.armas[e.arma],
    boca = g.localToWorld(new T.Vector3(0, 1, a.cano)),
    ab = abertura(e),
    pan = eu && e !== eu ? limita(-Math.sin(Math.atan2(e.x - eu.x, e.z - eu.z) - olho.yaw), -0.8, 0.8) : 0;
  fx.tiro(boca);
  som.tiro(a.som, e === eu ? 0.9 : limita(1.1 - Math.hypot(e.x - eu.x, e.z - eu.z) / 260, 0.12, 0.7), pan);
  const soma = new Map();
  for (let i = 0; i < a.bala; i++) {
    const r = ab * Math.sqrt(Math.random()),
      t = Math.random() * 6.283;
    V2.set(-dir.z, 0, dir.x).normalize();
    V3.crossVectors(V2, dir);
    const d = DIR.clone()
        .copy(dir)
        .addScaledVector(V2, Math.cos(t) * r)
        .addScaledVector(V3, Math.sin(t) * r)
        .normalize(),
      o = olhoP.clone().addScaledVector(d, pula);
    const w = raioArena(o, d, 1200),
      n = w.n.clone();
    let max = w.t,
      alvo = null,
      parte = "";
    for (const q of vivos)
      if (inimigos(e, q) && q.hp > 0 && q.esq <= 6) {
        const h = acertaCorpo(q, o, d, max);
        if (h) {
          max = h.t;
          alvo = q;
          parte = h.parte;
        }
      }
    let p = o.clone().addScaledVector(d, max),
      nor = n;
    V1.subVectors(p, boca);
    const l = V1.length();
    V1.divideScalar(l || 1); // o cano pode estar atrás de um muro
    const m = raioArena(boca, V1, l - 0.6);
    if (m.bateu) {
      p = boca.clone().addScaledVector(V1, m.t);
      nor = m.n.clone();
      alvo = null;
    }
    if (a.bala === 1 || i % 2 === 0) fx.risco(boca, p, e === eu ? 0xffe6a8 : 0xff9a6a);
    if (alvo) {
      const dist = Math.hypot(p.x - e.x, p.z - e.z),
        q = limita(1.25 - dist / a.longe, 0.35, 1),
        s = soma.get(alvo) || { d: 0, cab: false };
      s.d += a.dano * q * (parte === "cabeca" ? 2 : parte === "perna" ? 0.75 : 1);
      s.cab ||= parte === "cabeca";
      s.p = p;
      s.dir = d;
      soma.set(alvo, s);
    } else if (w.t < 1100 || m.bateu) {
      if (i < 5) fx.parede(p, nor);
      if (eu && p.distanceTo(V1.set(eu.x, eu.y + 8, eu.z)) < 40 && e !== eu) som.parede(1);
    }
  }
  for (const [q, s] of soma) {
    fere(q, s.d, e, s.p, s.dir, s.cab, a.nome);
    e.sp = Math.min(100, e.sp + a.sp * (a.bala > 1 ? s.d / a.dano : 1) * (s.cab ? 1.6 : 1));
  }
  e.abre = Math.min(a.abre * 1.6 + 0.012, e.abre + a.coice * 0.55);
  if (e === eu) {
    olho.pitch += a.coice * (e.mira ? 0.7 : 1) * (0.8 + Math.random() * 0.4);
    olho.yaw += a.coice * (Math.random() - 0.5) * 0.7;
    tremor = Math.min(0.5, tremor + a.coice * 7);
  }
  if (e.pente[e.arma] <= 0) recarrega(e);
  return true;
}
function recarrega(e) {
  const a = ARMAS[e.arma];
  if (e.recarga > 0 || e.pente[e.arma] >= a.pente || e.lanca > 0) return;
  e.recarga = a.recarga;
  if (e === eu) som.recarga();
}
function troca(e, para) {
  if (para) ((e.outra = e.arma), (e.arma = para));
  else [e.arma, e.outra] = [e.outra, e.arma];
  e.recarga = 0;
  e.espera = 14;
  e.abre = 0;
  poeArma(e);
  if (e === eu) som.pronto();
}
function fere(e, dano, de, p, dir, cab, como, golpe) {
  if (e.hp <= 0 || partida?.fase !== "jogo") return;
  dano *= de?.dano ?? 1;
  if (e.escudo > 0) dano *= 0.2;
  const defendeu =
    e.defende && !(golpe === GOLPES.rasteira || golpe === GOLPES.agarrao) && dir.x * Math.sin(e.yaw) + dir.z * Math.cos(e.yaw) < -0.25;
  if (defendeu) dano *= golpe ? 0.15 : 0.4; // de frente, os braços seguram golpes e parte dos tiros
  if (e.caido > 0) dano *= 0.5;
  dano = Math.max(1, Math.round(dano));
  e.hp = Math.max(0, e.hp - dano);
  e.dor = 14;
  e.sp = Math.min(100, e.sp + dano * 0.2);
  if (e.ia && de) {
    e.ia.alvo = de;
    e.ia.alerta = 180;
  }
  e.vx += dir.x * 0.02 * dano;
  e.vz += dir.z * 0.02 * dano;
  if (defendeu) {
    e.sp = Math.min(100, e.sp + 6);
    som.batida();
    if (de === eu || e === eu) danos.push({ t: "defendeu", p: cabeca(e, new T.Vector3()).setY(e.y + e.h3.height + 5), v: 40, m: true });
  } else {
    e.carga = 0;
    if (golpe?.derruba && e.hp > 0) {
      e.caido = DUR_CAIDO;
      e.defende = false;
      e.recarga = e.gt = e.lanca = 0;
      setTimeout(som.queda, golpe === GOLPES.agarrao ? 450 : 150);
      if (de === eu || e === eu)
        danos.push({ t: golpe.derruba, p: cabeca(e, new T.Vector3()).setY(e.y + e.h3.height + 5), v: 55, m: true });
    }
  }
  if (est.sangue && !defendeu) fx.sangra(p, dir, 3 + Math.min(12, dano / 4) + (e.hp <= 0 ? 12 : 0));
  else fx.impacto(p, 0.3);
  if (de === eu && e !== eu) {
    danos.push({ t: dano, p: cabeca(e, new T.Vector3()).setY(e.y + e.h3.height + 1), v: 46, c: cab });
    som.acerto(cab);
    marca(e.hp <= 0 ? "fim" : cab ? "cab" : "ok");
  }
  if (e === eu) {
    som.baque();
    tremor = Math.min(0.9, tremor + 0.12 + dano * 0.012);
    dorTela = Math.min(1, dorTela + 0.25 + dano / 60);
    if (de && de !== eu) {
      setaDe = { x: de.x, z: de.z, v: 60 };
    }
  }
  if (e.hp <= 0) morre(e, de, como, cab, dir);
}
function morre(e, de, como, cab, dir) {
  e.morreu = tempo;
  e.mortes++;
  e.vy = 0.34;
  e.vx = dir.x * 0.55;
  e.vz = dir.z * 0.55;
  e.chao = false;
  e.gt = e.caido = e.esq = e.carga = 0;
  e.defende = false;
  e.mira = false;
  poeArma(e);
  e.yaw = Math.atan2(-dir.x, -dir.z);
  setTimeout(som.queda, 420);
  if (de && de !== e) de.abates++;
  noticia(de && de !== e ? de.def.nome : "", e.def.nome, como + (cab ? " na cabeça" : ""), de === eu, e === eu);
  if (e === eu) ent.mira = false;
  partida.caiu(e, de);
}
function bate(e, tipo = "extra") {
  if (e.gt > 0 || e.cd > 0 || e.hp <= 0 || e.lanca > 0 || e.caido > 0 || e.esq > 0) return false;
  if ((tipo === "rasteira" || tipo === "agarrao") && !e.chao) return false;
  e.golpe = tipo;
  e.impulso = 1;
  e.gt = GOLPES[tipo].t;
  e.cd = GOLPES[tipo].cd;
  e.chutou = false;
  e.defende = false;
  e.recarga = e.carga = 0;
  som.vento();
  return true;
}
function esquiva(e, x, z) {
  if (e.esqCd > 0 || e.gt > 0 || e.hp <= 0 || e.caido > 0 || e.lanca > 0 || !e.chao) return false;
  const l = Math.hypot(x, z);
  if (l < 0.1)
    ((x = -Math.sin(e.yaw)), (z = -Math.cos(e.yaw))); // parado: pula para trás, como no jogo de luta
  else ((x /= l), (z /= l));
  e.esq = 16;
  e.esqCd = 46;
  e.esqX = x;
  e.esqZ = z;
  e.defende = false;
  e.carga = 0;
  som.vento();
  return true;
}
function passoGolpe(e) {
  if (e.gt <= 0) return;
  const g = GOLPES[e.golpe],
    x = 1 - e.gt / g.t;
  if (x > 0.12 && x < 0.55 && e.chao) {
    const k = g.avanca * (e.impulso || 1);
    anda(e, Math.sin(e.yaw) * k, Math.cos(e.yaw) * k, 14);
  }
  if (!e.chutou && chuteExt(e) > 0.7)
    for (const q of vivos) {
      if (!inimigos(e, q) || q.hp <= 0 || q.caido > 0 || q.esq > 6 || Math.abs(q.y - e.y) > 12) continue;
      if (!q.chao && (e.golpe === "rasteira" || e.golpe === "agarrao")) continue;
      const dx = q.x - e.x,
        dz = q.z - e.z,
        d = Math.hypot(dx, dz) || 0.01;
      if (d > g.alcance * Math.max(1, e.h3.height / 17) || Math.abs(angulo(Math.atan2(dx, dz) - e.yaw)) > 1) continue;
      e.chutou = true;
      e.sp = Math.min(100, e.sp + g.sp);
      V1.set(q.x, q.y + q.h3.height * (e.golpe === "rasteira" ? 0.15 : 0.6), q.z);
      fx.impacto(V1, 1.6);
      som.batida();
      if (e === eu) tremor = Math.max(tremor, 0.35);
      const defesa = q.defende;
      fere(q, g.dano, e, V1.clone(), V2.set(dx / d, 0, dz / d).clone(), false, g.nome, g);
      const k = defesa && q.defende ? 0.45 : 1;
      q.vx += (dx / d) * g.kb * k;
      q.vz += (dz / d) * g.kb * k;
      if (k === 1) {
        q.vy = g.sobe;
        q.chao = false;
      }
      break;
    }
  e.gt--;
}
function lanca(e, dir) {
  if (e.sp < 100 || e.lanca > 0 || e.hp <= 0 || e.gt > 0 || e.caido > 0 || e.esq > 0) return;
  e.sp = 0;
  e.lanca = 26;
  e.recarga = 0;
  e.dirG = dir.clone();
  som.vento();
}
const geoG = new T.SphereGeometry(0.75, 14, 10),
  matG = new T.MeshStandardMaterial({ color: 0x2f3a24, roughness: 0.5, emissive: 0xff3010, emissiveIntensity: 0 });
function soltaGranada(e) {
  const m = new T.Mesh(geoG, matG.clone());
  m.castShadow = true;
  cabeca(e, m.position);
  m.position.x += Math.cos(e.yaw) * 1.5;
  m.position.z -= Math.sin(e.yaw) * 1.5;
  cena.add(m);
  const d = e.dirG;
  granadas.push({ m, v: new T.Vector3(d.x * 1.75, d.y * 1.75 + 0.42, d.z * 1.75), t: 88, e });
}
function passoGranadas() {
  granadas = granadas.filter((g) => {
    g.v.y -= GRAV;
    const l = g.v.length(),
      d = V1.copy(g.v).divideScalar(l || 1),
      w = raioArena(g.m.position, d, l + 0.8);
    if (w.bateu) {
      g.m.position.addScaledVector(d, Math.max(0, w.t - 0.8));
      g.v.addScaledVector(w.n, -1.45 * g.v.dot(w.n)).multiplyScalar(0.62);
    } else g.m.position.add(g.v);
    g.m.rotation.x += l * 0.3;
    g.m.material.emissiveIntensity = g.t % 12 < 5 ? 2.2 : 0;
    if (--g.t > 0) return true;
    const p = g.m.position.clone();
    cena.remove(g.m);
    g.m.material.dispose();
    fx.explode(p);
    const dj = Math.hypot(p.x - eu.x, p.z - eu.z);
    som.bum(limita(1.2 - dj / 240, 0.25, 1));
    tremor = Math.min(1.6, tremor + limita(1.6 - dj / 70, 0, 1.4));
    p.y += 1;
    for (const q of vivos) {
      if (q.hp <= 0 || (q !== g.e && !inimigos(g.e, q))) continue;
      peito(q, V2);
      const r = V2.distanceTo(p);
      if (r > 34 || !livre(p, V2)) continue;
      const f = 1 - r / 34;
      V3.subVectors(V2, p).normalize();
      fere(q, 130 * f * (q === g.e ? 0.4 : 1), g.e, V2.clone(), V3.clone(), false, "Granada");
      q.vx += V3.x * f;
      q.vz += V3.z * f;
      q.vy = 0.5 * f;
      q.chao = false;
    }
    return false;
  });
}

// ---------- kits de vida ----------
function criaKits() {
  for (const [x, z] of [
    [0, 0],
    [130, -110],
    [-130, 118],
    [178, 92],
    [-178, -92],
  ]) {
    const g = new T.Group(),
      b = new T.Mesh(new T.BoxGeometry(4, 2.8, 2.6), new T.MeshStandardMaterial({ color: 0xf2f3f4, roughness: 0.5 })),
      c = new T.MeshStandardMaterial({ color: 0xd01c1c, emissive: 0xd01c1c, emissiveIntensity: 0.5 });
    g.add(b);
    for (const s of [1, -1])
      g.add(
        new T.Mesh(new T.BoxGeometry(1.7, 0.55, 0.1), c).translateZ(s * 1.32),
        new T.Mesh(new T.BoxGeometry(0.55, 1.7, 0.1), c).translateZ(s * 1.32),
      );
    b.castShadow = true;
    const y = altura(x, z, RINGUE);
    g.position.set(x, y + 2.6, z);
    g.visible = false;
    cena.add(g);
    kits.push({ g, x, y, z, t: 0 });
  }
}
function passoKits() {
  for (const k of kits) {
    if (k.t > 0) {
      if (--k.t === 0) k.g.visible = true;
      continue;
    }
    k.g.rotation.y += 0.025;
    k.g.position.y = k.y + 2.6 + Math.sin(tempo * 0.05) * 0.3;
    for (const e of vivos)
      if (e.hp > 0 && e.hp < e.maxHp && Math.hypot(e.x - k.x, e.z - k.z) < 5 && Math.abs(e.y - k.y) < 8) {
        e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.5);
        k.t = 1300;
        k.g.visible = false;
        if (e === eu) {
          som.cura();
          aviso("Vida recuperada");
        }
        break;
      }
  }
}

// ---------- movimento ----------
function passoCorpo(e) {
  if (e.espera > 0) e.espera--;
  if (e.escudo > 0) e.escudo--;
  if (e.cd > 0) e.cd--;
  if (e.dor > 0) e.dor--;
  if (e.esqCd > 0) e.esqCd--;
  if (e.caido > 0) {
    e.caido--;
    if (e.chao && e.caido < 62) {
      // deitado, o corpo ocupa o espaço atrás dos pés: afasta da parede para a cabeça não entrar nela
      const s = Math.sin(e.yaw),
        c = Math.cos(e.yaw),
        k = e.h3.height * 0.8;
      V1.set(e.x, e.y + 2, e.z);
      V2.set(e.x - s * k, e.y + 2, e.z - c * k);
      if (!livre(V1, V2)) anda(e, s * 0.9, c * 0.9, 14);
    }
    if (e.chao) {
      e.vx *= 0.88;
      e.vz *= 0.88;
    }
  }
  if (e.esq > 0) {
    const v = e.def.speed * 0.165 * (e.esq > 5 ? 2.1 : 0.9);
    e.vx = e.esqX * v;
    e.vz = e.esqZ * v;
    e.esq--;
  }
  if (e.recarga > 0 && --e.recarga <= 0) {
    e.recarga = 0;
    e.pente[e.arma] = ARMAS[e.arma].pente;
    if (e === eu) som.pronto();
  }
  if (e.lanca > 0 && --e.lanca === 12) soltaGranada(e);
  e.coice *= 0.78;
  e.abre *= 0.93;
  if (e.dor <= 0) e.rastro = Math.max(e.hp, e.rastro - e.maxHp * 0.012);
  if (e.rastro < e.hp) e.rastro = e.hp;
  if (e.hp <= 0) {
    e.ko = Math.min(1, e.ko + 0.022);
    if (e.chao) {
      e.vx *= 0.86;
      e.vz *= 0.86;
    }
  }
  passoGolpe(e);
  const alto = Math.max(8, e.h3.height * 0.92);
  if (e.vx || e.vz) e.bateu = anda(e, e.vx, e.vz, Math.min(alto, 21));
  else e.bateu = false;
  e.vy -= GRAV;
  const antes = e.y;
  let y = e.y + e.vy;
  const t = teto(e.x, e.z, e.y, alto);
  if (y + alto > t && e.vy > 0) {
    y = Math.min(y, t - alto);
    e.vy = 0;
  }
  const h = altura(e.x, e.z, Math.max(antes, y));
  if (y <= h || (e.chao && e.vy <= 0 && y - h < 1.9)) {
    if (!e.chao && e.vy < -0.3 && e === eu) {
      som.passo(2);
      tremor = Math.max(tremor, 0.1);
    }
    y = e.chao || e.hp <= 0 ? antes + (h - antes) * 0.45 : h;
    if (Math.abs(y - h) < 0.02) y = h;
    e.vy = 0;
    e.chao = true;
  } else e.chao = false;
  e.y = y;
  const v = Math.hypot(e.vx, e.vz),
    corre = v > 0.06 && e.chao && e.hp > 0;
  e.amp += ((corre ? 1 : 0) - e.amp) * 0.2;
  if (corre) {
    const a = e.fase;
    e.fase += limita(0.12 + v * 0.13, 0, 0.36);
    if (Math.floor(a / Math.PI) !== Math.floor(e.fase / Math.PI))
      som.passo(e === eu ? 1 : limita(0.9 - Math.hypot(e.x - eu.x, e.z - eu.z) / 90, 0, 0.8));
  }
}
const pula = (e) => {
  e.vy = e.def.jumpForce * 0.0635;
  e.chao = false;
  if (e === eu) som.pulo();
};
const veloz = (e) =>
  e.def.speed *
  0.165 *
  (e.defende || e.carga > 12 ? 0.35 : e.mira ? 0.55 : 1) *
  (e.dor > 0 ? 0.75 : 1) *
  (e.def.falta.pernaE || e.def.falta.pernaD ? 0.8 : 1);
function empurra() {
  // corpos não se atravessam
  for (let i = 0; i < vivos.length; i++)
    for (let j = i + 1; j < vivos.length; j++) {
      const a = vivos[i],
        b = vivos[j];
      if (a.hp <= 0 || b.hp <= 0 || Math.abs(a.y - b.y) > 12) continue;
      const dx = b.x - a.x,
        dz = b.z - a.z,
        d = Math.hypot(dx, dz) || 0.01;
      if (d < 4.4) {
        const k = (4.4 - d) / 2 / d;
        anda(a, -dx * k, -dz * k, 14);
        anda(b, dx * k, dz * k, 14);
      }
    }
}
function passoEu() {
  leMovimento();
  const e = eu;
  if (e.hp <= 0) {
    e.vx *= 0.97;
    e.vz *= 0.97;
    return;
  }
  if (partida.fase !== "jogo") {
    e.vx *= 0.7;
    e.vz *= 0.7;
    e.yaw = olho.yaw;
    e.pitch = olho.pitch;
    return;
  }
  if (e.caido > 0) {
    e.carga = 0;
    return;
  }
  e.mira = ent.mira && e.recarga <= 0 && !maosOcupadas(e);
  e.defende = ent.defende && e.chao && e.gt <= 0 && e.esq <= 0;
  // botão do chute: toque chuta, segurar e soltar dá o soco forte
  if ((ent.forca || ent.toqueForca) && !e.defende) {
    if (e.gt <= 0 && e.cd <= 0 && e.esq <= 0) {
      e.carga++;
      ent.toqueForca = 0;
    }
  } else if (e.carga > 0) {
    const forte = e.carga >= 30;
    e.carga = 0;
    bate(e, forte ? "forte" : "extra");
  }
  if (ent.esquiva) {
    const s = Math.sin(olho.yaw),
      c = Math.cos(olho.yaw);
    if (esquiva(e, s * ent.mz - c * ent.mx, c * ent.mz + s * ent.mx)) ent.esquiva = 0;
  }
  if (ent.agarrao && e.gt <= 0 && e.cd <= 0) {
    // o agarrão sempre funciona: puxa a mira para o rival mais perto à frente e avança até ele
    let alvo = null,
      melhor = 40;
    for (const q of vivos) {
      if (q === e || q.hp <= 0 || !inimigos(e, q) || Math.abs(q.y - e.y) > 12) continue;
      const d = Math.hypot(q.x - e.x, q.z - e.z);
      if (d < melhor && Math.abs(angulo(Math.atan2(q.x - e.x, q.z - e.z) - olho.yaw)) < 1.3) ((melhor = d), (alvo = q));
    }
    if (bate(e, "agarrao")) {
      ent.agarrao = 0;
      if (alvo) {
        olho.yaw = e.yaw = Math.atan2(alvo.x - e.x, alvo.z - e.z);
        e.impulso = limita((melhor - 8) / (GOLPES.agarrao.avanca * GOLPES.agarrao.t * 0.43), 1, 5);
      } else if (ent.agarrao === 0 && !agarraDica++) aviso("Agarrão: chegue perto de um rival e toque");
    }
  }
  if (ent.rasteira && bate(e, "rasteira")) ent.rasteira = 0;
  if (e.esq > 0) {
    e.pitch = olho.pitch;
    return;
  }
  const v = veloz(e),
    s = Math.sin(olho.yaw),
    c = Math.cos(olho.yaw),
    k = e.chao ? 0.28 : 0.07;
  e.vx += ((s * ent.mz - c * ent.mx) * v - e.vx) * k;
  e.vz += ((c * ent.mz + s * ent.mx) * v - e.vz) * k;
  if (Math.hypot(e.vx, e.vz) < 0.01) e.vx = e.vz = 0;
  e.yaw += angulo(olho.yaw - e.yaw) * 0.6;
  e.pitch = olho.pitch;
  if (ent.pula && e.chao) {
    ent.pula = 0;
    pula(e);
  }
  if (ent.chuta && e.gt <= 0 && e.cd <= 0) {
    ent.chuta = 0;
    bate(e);
  }
  if (ent.granada) {
    if (e.sp >= 100) {
      ent.granada = 0;
      frente(DIR);
      lanca(e, DIR);
    } else if (ent.granada === 7) aviso(`Granada em ${Math.floor(e.sp)}% — enche acertando tiros e golpes`);
  }
  if (ent.recarrega) {
    ent.recarrega = 0;
    recarrega(e);
  }
  if (ent.troca) {
    ent.troca = 0;
    troca(e);
  }
  const quer = ent.tiro || (est.auto && naMira);
  if (quer && e.gt <= 0) {
    frente(DIR);
    const d = DIR.clone();
    atira(e, cam.position, d, V1.set(e.x, cam.position.y, e.z).sub(cam.position).dot(d) + 1.5);
  }
  const parado = e.vx === 0 && !quer && !e.mira;
  e.abaixa += ((parado && tempo - (e.ultimo || 0) > 90 ? 0.35 : 0) - e.abaixa) * 0.12;
  if (!parado) e.ultimo = tempo;
}

// ---------- rivais ----------
// foge: esquiva quando está na mira; defende: braços erguidos contra golpes; quebra: rasteira ou agarrão em quem defende
const NIVEL = {
  parado: { v: 0, reage: 1e9, erro: 0, gira: 0.05, dano: 0, pausa: 60, bate: 0, foge: 0, defende: 0, quebra: 0, forte: 0 },
  facil: { v: 0.5, reage: 46, erro: 0.085, gira: 0.05, dano: 0.28, pausa: 60, bate: 0.02, foge: 0, defende: 0, quebra: 0, forte: 0 },
  normal: {
    v: 0.68,
    reage: 30,
    erro: 0.05,
    gira: 0.085,
    dano: 0.42,
    pausa: 38,
    bate: 0.04,
    foge: 0.006,
    defende: 0.2,
    quebra: 0.2,
    forte: 0.15,
  },
  dificil: {
    v: 0.9,
    reage: 17,
    erro: 0.027,
    gira: 0.14,
    dano: 0.7,
    pausa: 22,
    bate: 0.07,
    foge: 0.016,
    defende: 0.4,
    quebra: 0.6,
    forte: 0.3,
  },
  brutal: {
    v: 1.08,
    reage: 9,
    erro: 0.018,
    gira: 0.2,
    dano: 0.95,
    pausa: 14,
    bate: 0.11,
    foge: 0.03,
    defende: 0.55,
    quebra: 0.9,
    forte: 0.4,
  },
};
const novaIA = () => ({
  alvo: null,
  ve: 0,
  lado: Math.random() < 0.5 ? -1 : 1,
  troca: 0,
  rajada: 8,
  pausa: 30,
  erro: Math.random() * 99,
  preso: 0,
  alerta: 0,
  k: (Math.random() * 12) | 0,
  visto: false,
});
const campos = new Map(),
  RM = { x: 0, z: 0 };
function campoDe(o) {
  let c = campos.get(o);
  if (!c || tempo - c.t > 24) {
    c = { t: tempo, f: campo(o.x, o.z, c?.f) };
    campos.set(o, c);
  }
  return c.f;
}
function passoIA(e) {
  const n = NIVEL[est.nivel],
    ia = e.ia;
  if (e.hp <= 0) {
    e.vx *= 0.97;
    e.vz *= 0.97;
    return;
  }
  if (partida.fase !== "jogo") {
    e.vx *= 0.8;
    e.vz *= 0.8;
    return;
  }
  if ((tempo + ia.k) % 10 === 0 || !ia.alvo || ia.alvo.hp <= 0) {
    let m = 1e9,
      a = null,
      vis = false;
    cabeca(e, V1);
    for (const q of vivos) {
      if (!inimigos(e, q) || q.hp <= 0) continue;
      const d = Math.hypot(q.x - e.x, q.z - e.z),
        v = d < 330 && livre(V1, peito(q, V2));
      const c = d + (v ? 0 : 130) - (ia.alvo === q && ia.alerta > 0 ? 60 : 0);
      if (c < m) {
        m = c;
        a = q;
        vis = v;
      }
    }
    ia.alvo = a;
    ia.visto = vis;
  }
  if (ia.alerta > 0) ia.alerta--;
  const q = ia.alvo;
  if (!q) {
    e.vx *= 0.8;
    e.vz *= 0.8;
    return;
  }
  if (est.nivel === "parado") {
    e.vx *= 0.8;
    e.vz *= 0.8;
    e.yaw += angulo(Math.atan2(q.x - e.x, q.z - e.z) - e.yaw) * 0.05;
    e.pitch *= 0.9;
    e.abaixa = 0.3;
    return;
  }
  if (e.caido > 0 || e.esq > 0) {
    e.defende = false;
    ia.def = 0;
    return;
  }
  ia.ve = ia.visto ? ia.ve + 1 : Math.max(0, ia.ve - 2);
  const dx = q.x - e.x,
    dz = q.z - e.z,
    d = Math.hypot(dx, dz),
    a = ARMAS[e.arma],
    vel = veloz(e) * n.v * 1.15;
  let mx = 0,
    mz = 0;
  const fraco =
    e.hp < e.maxHp * 0.35 &&
    kits.filter((k) => k.t <= 0).sort((p, r) => Math.hypot(p.x - e.x, p.z - e.z) - Math.hypot(r.x - e.x, r.z - e.z))[0];
  if (--ia.troca <= 0) {
    ia.troca = 35 + Math.random() * 70;
    ia.lado = Math.random() < 0.18 ? 0 : -ia.lado || 1;
  }
  if (fraco && Math.hypot(fraco.x - e.x, fraco.z - e.z) < 190) {
    rumo(campoDe(fraco), e.x, e.z, RM);
    mx = RM.x;
    mz = RM.z;
  } else if (!ia.visto || d > a.ideal * 1.5) {
    rumo(campoDe(q), e.x, e.z, RM);
    mx = RM.x;
    mz = RM.z;
    if (ia.visto) {
      mx += (dz / d) * ia.lado * 0.5;
      mz -= (dx / d) * ia.lado * 0.5;
    }
  } else {
    const f = d < a.ideal * 0.55 ? -0.8 : d > a.ideal ? 0.6 : 0;
    mx = (dx / d) * f + (dz / d) * ia.lado;
    mz = (dz / d) * f - (dx / d) * ia.lado;
  }
  const l = Math.hypot(mx, mz) || 1;
  mx /= l;
  mz /= l;
  e.vx += (mx * vel - e.vx) * 0.16;
  e.vz += (mz * vel - e.vz) * 0.16;
  if (e.bateu) {
    if (++ia.preso === 14) ia.lado = -ia.lado || 1;
    if (ia.preso > 26 && e.chao) {
      pula(e);
      ia.preso = 0;
    }
  } else if (ia.preso > 0) ia.preso--;
  // mira com atraso e tremida
  const er = n.erro * (1 + Math.min(1, Math.hypot(q.vx, q.vz)) * 0.8) * (ia.ve < 90 ? 1.5 - ia.ve / 180 : 1);
  ia.erro += 0.035;
  let ty = Math.atan2(dx, dz),
    tp = 0;
  if (ia.visto) {
    peito(q, V2);
    cabeca(e, V1);
    tp = Math.atan2(V2.y + 0.4 - V1.y, d);
    ty += Math.sin(ia.erro) * er + Math.sin(ia.erro * 2.7) * er * 0.5;
    tp += Math.cos(ia.erro * 1.3) * er * 0.6;
  } else if (ia.alerta <= 0) ty = Math.atan2(mx, mz);
  e.yaw += angulo(ty - e.yaw) * n.gira * (ia.visto ? 1.6 : 1);
  e.pitch += (tp - e.pitch) * n.gira * 1.6;
  e.mira = false;
  e.abaixa += ((ia.visto ? 0 : 0.3) - e.abaixa) * 0.1;
  if (!ia.visto) {
    if (e.pente[e.arma] < a.pente * 0.5) recarrega(e);
    return;
  }
  const naMiraDele = Math.abs(angulo(Math.atan2(-dx, -dz) - q.yaw)) < 0.12;
  if (naMiraDele && q.coice > 0.4 && Math.random() < n.foge) {
    esquiva(e, (dz / d) * (ia.lado || 1), (-dx / d) * (ia.lado || 1));
    return;
  }
  // golpe chegando: decide uma vez só se defende ou esquiva (rasteira e agarrão não se defendem)
  if (q.gt > 0 && d < 17 && ia.viu !== q.gt + tempo) {
    if (Math.random() < n.defende) {
      if (q.golpe === "rasteira" || q.golpe === "agarrao") esquiva(e, -dx, -dz);
      else ia.def = 18;
    }
    ia.viu = q.gt + tempo;
  }
  ia.def = Math.max(0, (ia.def || 0) - 1);
  e.defende = ia.def > 0 && e.chao && e.gt <= 0;
  if (e.defende) return;
  if (d < 13 && q.caido <= 0 && Math.random() < n.bate * (q.defende ? 2 : 1)) {
    const r = Math.random();
    bate(
      e,
      q.defende && r < n.quebra
        ? r < n.quebra / 2
          ? "rasteira"
          : "agarrao"
        : r < n.forte
          ? Math.random() < 0.5
            ? "forte"
            : Math.random() < 0.5
              ? "rasteira"
              : "agarrao"
          : "extra",
    );
  }
  if (q.caido > 0 && est.nivel !== "brutal" && est.nivel !== "dificil") return; // dá tempo de levantar
  if (e.sp >= 100 && d > 45 && d < 120 && Math.random() < 0.012 && ia.ve > n.reage) {
    V3.set(Math.sin(e.yaw), limita(d / 260, 0.05, 0.5), Math.cos(e.yaw));
    lanca(e, V3.normalize());
  }
  if (ia.ve < n.reage || e.gt > 0 || Math.abs(angulo(Math.atan2(dx, dz) - e.yaw)) > 0.32) return;
  if (ia.pausa > 0) {
    ia.pausa--;
    return;
  }
  cabeca(e, V1);
  DIR.set(Math.sin(e.yaw) * Math.cos(e.pitch), Math.sin(e.pitch), Math.cos(e.yaw) * Math.cos(e.pitch));
  if (atira(e, V1.clone(), DIR.clone(), 0) && --ia.rajada <= 0) {
    ia.rajada = a.cad > 20 ? 1 : 3 + ((Math.random() * 7) | 0);
    ia.pausa = n.pausa * (0.6 + Math.random() * 0.9);
  }
}

// ---------- modos ----------
const conta = (n) => (n === 1 ? "1 abate" : n + " abates");
const MODOS = { sobrevivencia: "Sobrevivência", duelo: "Duelo 1 contra 1", todos: "Todos contra todos" };
const DICA_MODO = {
  sobrevivencia: "Ondas de rivais cada vez mais fortes. Aguente o máximo que puder.",
  duelo: "Você contra o Rival (P2). Vence quem ganhar 3 rounds.",
  todos: "Quatro na arena, cada um por si. Vence quem fizer 10 abates.",
};
const armaRival = () => sorte(["fuzil", "sub", "sub", "escopeta", "fuzil", "precisao", "pistola"]);
function anuncia(t, s = "", dur = 110) {
  porId("anuncio").innerHTML = "";
  const b = document.createElement("strong");
  b.textContent = t;
  porId("anuncio").append(b, s);
  porId("anuncio").classList.add("ver");
  quandoAnuncio = dur;
}
let quandoAnuncio = 0;
function criaPartida(modo) {
  const p = { modo, fase: "espera", conta: 100, onda: 0, faltam: 0, abates: 0, tempo: 0, rounds: [0, 0], depois: 0, acao: null };
  const daqui = (t, f) => {
      p.depois = t;
      p.acao = f;
    },
    rivais = () => vivos.filter((e) => e !== eu);
  const centroYaw = (o) => Math.atan2(-o.x, -o.z),
    poeEu = (x, z) => {
      nasce(eu, x, z, centroYaw({ x, z }));
      olho.yaw = eu.yaw;
      olho.pitch = -0.04;
    };
  const poeBot = (e) => {
    const o = pontoLivre(
      vivos.filter((q) => q !== e && q.hp > 0 && q.time !== e.time),
      modo === "todos" ? 110 : 130,
    );
    e.arma = armaRival();
    e.outra = "pistola";
    e.ia = novaIA();
    nasce(e, o.x, o.z, centroYaw(o));
  };
  const onda = () => {
    p.onda++;
    p.faltam = 2 + p.onda;
    p.fase = "jogo";
    anuncia("Onda " + p.onda, `${p.faltam} rivais`);
    som.gongo();
    if (p.onda > 1) {
      eu.hp = Math.min(eu.maxHp, eu.hp + eu.maxHp * 0.4);
    }
    const n = Math.min(3, p.faltam, 1 + p.onda);
    rivais().forEach((e, i) => {
      e.hp = 0;
      e.h3.root.visible = false;
      if (i < n) chega(e);
    });
  };
  const chega = (e) => {
    if (p.faltam <= 0) return;
    p.faltam--;
    e.maxHp = Math.round(e.def.maxHp * Math.min(1.5, 0.45 + p.onda * 0.07));
    e.dano = NIVEL[est.nivel].dano * Math.min(1.4, 0.65 + p.onda * 0.06);
    poeBot(e);
  };
  const round = () => {
    granadas.forEach((g) => (cena.remove(g.m), g.m.material.dispose()));
    granadas = [];
    fx.limpa();
    const s = Math.random() < 0.5 ? 1 : -1;
    poeEu(-s * 8, s * 185);
    const e = rivais()[0];
    e.arma = armaRival();
    e.ia = novaIA();
    nasce(e, s * 8, -s * 185, centroYaw({ x: s * 8, z: -s * 185 }));
    p.fase = "espera";
    p.conta = 90;
    anuncia("Round " + (p.rounds[0] + p.rounds[1] + 1), `${p.rounds[0]} a ${p.rounds[1]}`, 90);
  };
  p.comeca = () => {
    if (modo === "duelo") round();
    else {
      poeEu(modo === "todos" ? 185 : -8, modo === "todos" ? -20 : 185);
      if (modo === "todos") {
        rivais().forEach(poeBot);
        anuncia("Todos contra todos", "Primeiro a 10 abates");
      } else {
        rivais().forEach((e) => {
          e.hp = 0;
          e.h3.root.visible = false;
        });
        anuncia("Prepare-se", "Sobreviva às ondas");
      }
    }
  };
  p.caiu = (e, de) => {
    if (modo === "sobrevivencia") {
      if (e === eu) {
        p.fase = "fim";
        const rec = p.onda > est.recorde;
        if (rec) {
          est.recorde = p.onda;
          salva();
        }
        daqui(130, () => encerra(false, `Você chegou à onda ${p.onda}`, rec ? "Novo recorde!" : `Recorde: onda ${est.recorde}`));
        return;
      }
      p.abates++;
      e.volta = p.faltam > 0 ? 110 : 0;
      if (p.faltam <= 0 && rivais().every((q) => q.hp <= 0 && !q.volta)) {
        p.fase = "entre";
        anuncia("Onda vencida", "A próxima já vem");
        daqui(210, onda);
      }
    } else if (modo === "duelo") {
      const g = e === eu ? 1 : 0;
      p.rounds[g]++;
      p.fase = "entre";
      const o = g ? rivais()[0] : eu;
      const fim = p.rounds[g] >= 3;
      if (fim) {
        p.fase = "fim";
        setTimeout(() => {
          if (partida === p) {
            o.vence = true;
            poeArma(o);
            o.semArma = true;
            poeArma(o);
          }
        }, 900);
      }
      anuncia(g ? "Você caiu" : "Rival eliminado", `${p.rounds[0]} a ${p.rounds[1]}`);
      daqui(fim ? 230 : 170, () => (fim ? encerra(!g, `${o.def.nome} venceu!`, `${p.rounds[0]} a ${p.rounds[1]}`) : round()));
    } else {
      if (de && de.abates >= 10) {
        p.fase = "fim";
        daqui(150, () => {
          const l = [...vivos].sort((a, b) => b.abates - a.abates);
          encerra(de === eu, `${de.def.nome} venceu!`, l.map((q) => `${q.def.nome}: ${q.abates}`).join(" · "));
        });
        return;
      }
      e.volta = 150;
      if (e === eu) anuncia("Você caiu", "Voltando em instantes", 120);
    }
  };
  p.passo = () => {
    p.tempo++;
    if (p.depois > 0 && --p.depois === 0) {
      const f = p.acao;
      p.acao = null;
      f();
      return;
    }
    if (p.fase === "espera" && --p.conta <= 0) {
      if (modo === "sobrevivencia") onda();
      else {
        p.fase = "jogo";
        som.gongo();
      }
    }
    if (p.fase === "jogo")
      for (const e of vivos)
        if (e.volta > 0 && --e.volta === 0) {
          if (modo === "sobrevivencia") chega(e);
          else if (e === eu) {
            const o = pontoLivre(vivos.filter((q) => q !== eu && q.hp > 0));
            poeEu(o.x, o.z);
          } else poeBot(e);
        }
  };
  p.placar = () =>
    modo === "sobrevivencia"
      ? !p.onda
        ? ["Sobrevivência", "Prepare-se"]
        : [`Onda ${Math.max(1, p.onda)}`, `${p.faltam + rivais().filter((e) => e.hp > 0).length} restantes · ${conta(p.abates)}`]
      : modo === "duelo"
        ? [`${p.rounds[0]} × ${p.rounds[1]}`, "Primeiro a 3"]
        : [conta(eu.abates), `Líder: ${Math.max(...vivos.map((e) => e.abates))} de 10`];
  return p;
}
const espera = () =>
  new Promise((r) => {
    let f = false;
    const ok = () => {
      if (!f) {
        f = true;
        r();
      }
    };
    requestAnimationFrame(() => setTimeout(ok, 0));
    setTimeout(ok, 120);
  });
async function comeca() {
  if (tela === "monta") return;
  acorda();
  vaiPara("monta");
  cheia();
  const modo = est.modo,
    corpos = modo === "duelo" ? ["p1", "p2"] : ["p1", "p2", "b1", "b2"];
  const outros = est.elenco.filter((d) => d.nome !== est.p1.nome && d.nome !== est.p2.nome).sort(() => Math.random() - 0.5);
  const defs = {
    p1: est.p1,
    p2: est.p2,
    b1: montado.b1 ? JSON.parse(montado.b1) : outros[0] || est.p2,
    b2: montado.b2 ? JSON.parse(montado.b2) : outros[1] || outros[0] || est.p1,
  };
  for (let i = 0; i < corpos.length; i++) {
    porId("carga-txt").textContent = `Preparando a arena… ${i + 1} de ${corpos.length}`;
    await espera();
    monta(corpos[i], defs[corpos[i]]);
  }
  for (const k in gente) gente[k].root.visible = false;
  vivos = corpos.map((k, i) =>
    novo(k, defs[k], { time: i === 0 ? 0 : modo === "todos" ? i : 1, dano: i ? NIVEL[est.nivel].dano : 1, ia: i ? novaIA() : null }),
  );
  eu = vivos[0];
  eu.arma = est.arma;
  eu.outra = "pistola";
  campos.clear();
  danos = [];
  granadas.forEach((g) => (cena.remove(g.m), g.m.material.dispose()));
  granadas = [];
  fx.limpa();
  kits.forEach((k) => {
    k.t = 0;
    k.g.visible = true;
  });
  porId("noticias").replaceChildren();
  dorTela = 0;
  partida = criaPartida(modo);
  partida.comeca();
  vivos.forEach((e) => veste(e, true));
  solta();
  poeCamera(1);
  for (const e of vivos) e.h3.root.visible = true;
  try {
    R.compile(cena, cam);
  } catch {}
  for (const e of vivos) if (e.hp <= 0) e.h3.root.visible = false;
  vaiPara("jogo");
  if (!ent.toque)
    try {
      canvas.requestPointerLock()?.catch?.(() => {});
    } catch {}
}
function encerra(venceu, t, s) {
  porId("fim-t").textContent = t;
  porId("fim-s").textContent = s;
  porId("fim-c").textContent = venceu ? "Vitória" : partida.modo === "sobrevivencia" ? "Fim de jogo" : "Derrota";
  vaiPara("fim");
  if (document.pointerLockElement) document.exitPointerLock();
}
function pausa(auto) {
  if (tela === "jogo") {
    vaiPara("pausa");
    if (document.pointerLockElement) document.exitPointerLock();
  } else if (tela === "pausa" && !auto) continua();
}
function continua() {
  vaiPara("jogo");
  if (!ent.toque)
    try {
      canvas.requestPointerLock()?.catch?.(() => {});
    } catch {}
}
async function cheia() {
  if (!ent.toque) return;
  const topo = DENTRO ? parent : window; // dentro do 2 em 1, a tela cheia é da página toda
  try {
    if (!topo.document.fullscreenElement && !topo.matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches)
      await topo.document.documentElement.requestFullscreen?.({ navigationUI: "hide" });
  } catch {}
  try {
    await topo.screen.orientation?.lock?.("landscape");
  } catch {}
}
function vaiPara(t) {
  const era = tela;
  tela = t;
  document.body.dataset.tela = t;
  solta();
  if (t === "menu" || t === "editor") {
    partida = null;
    granadas.forEach((g) => (cena.remove(g.m), g.m.material.dispose()));
    granadas = [];
    kits.forEach((k) => (k.g.visible = false));
    danos = [];
    fx.limpa();
    mostra();
  }
  if (era === "editor" && t !== "editor") {
    Ed.fecha();
    est.lado = "p1";
    salva();
    mostra();
  }
  if (t === "editor") Ed.abre();
  if (t === "menu") menu();
  ajusta();
  trava(t === "jogo");
}
let wl = null;
async function trava(l) {
  try {
    if (l) wl ||= await navigator.wakeLock?.request("screen");
    else {
      await wl?.release();
      wl = null;
    }
  } catch {
    wl = null;
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (tela === "jogo") pausa(true);
    wl = null;
  }
});

// ---------- câmera ----------
const frente = (s) => s.set(Math.sin(olho.yaw) * Math.cos(olho.pitch), Math.sin(olho.pitch), Math.cos(olho.yaw) * Math.cos(olho.pitch));
let naMira = null,
  dorTela = 0,
  setaDe = null;
function olha(dt) {
  // a cada quadro desenhado, para a mira responder na hora
  const z = olho.zoom;
  let f = est.sens / Math.max(1, z * 0.85);
  naMira = null;
  let perto = null,
    m = ent.toque ? 0.085 / z : 0.03;
  if (partida && eu.hp > 0) {
    frente(DIR);
    for (const q of vivos) {
      if (!inimigos(eu, q) || q.hp <= 0) continue;
      peito(q, V1);
      V2.subVectors(V1, cam.position);
      const d = V2.length();
      V2.divideScalar(d);
      const a = Math.acos(limita(V2.dot(DIR), -1, 1)),
        ap = Math.max(0, a - 3 / d);
      if (ap < m && d < 340 && livre(cabeca(eu, V3), V1)) {
        m = ap;
        perto = { q, p: V1.clone(), d };
      }
    }
    if (perto) {
      const h = acertaCorpo(perto.q, cam.position, DIR, 900);
      if (h) naMira = perto.q;
    }
    if (perto && est.assist && ent.toque) {
      f *= 0.62;
      if (ent.tiro || ent.mira || ent.dx || ent.dy) {
        V2.subVectors(perto.p, cam.position);
        const k = Math.min(1, dt / 16) * (ent.tiro ? 0.075 : 0.035);
        olho.yaw += angulo(Math.atan2(V2.x, V2.z) - olho.yaw) * k;
        olho.pitch += (Math.atan2(V2.y, Math.hypot(V2.x, V2.z)) - olho.pitch) * k;
      }
    }
  }
  olho.yaw = angulo(olho.yaw - ent.dx * f);
  olho.pitch = limita(olho.pitch - ent.dy * f, -1.1, 1.1);
  ent.dx = ent.dy = 0;
}
function poeCamera(k) {
  const e = eu,
    a = ARMAS[e.arma],
    mira = e.mira && e.hp > 0,
    luneta = mira && e.arma === "precisao",
    h = e.h3.height;
  olho.zoom += ((mira ? a.zoom : 1) - olho.zoom) * (k === 1 ? 1 : 0.22);
  olho.lado += ((mira ? 4 : 4.4) - olho.lado) * k;
  const alvoD = e.hp <= 0 ? 34 : mira ? 15.5 : 24;
  frente(DIR);
  V1.set(e.x, e.y + h * (e.hp <= 0 ? 0.6 : 0.95), e.z);
  const lx = -Math.cos(olho.yaw),
    lz = Math.sin(olho.yaw);
  V2.set(lx, 0, lz);
  let w = raioArena(V1, V2, olho.lado + 1.2);
  const lado = Math.min(olho.lado, w.t - 1.2);
  V3.copy(V1).addScaledVector(V2, lado);
  V2.copy(DIR).negate();
  w = raioArena(V3, V2, alvoD + 1.4);
  const d = Math.max(1.5, Math.min(alvoD, w.t - 1.4));
  olho.dist = d < olho.dist ? d : olho.dist + (d - olho.dist) * (k === 1 ? 1 : 0.12);
  if (luneta && olho.zoom > 2.6) cabeca(e, cam.position).addScaledVector(DIR, 1.5);
  else cam.position.copy(V3).addScaledVector(DIR, -olho.dist);
  cam.position.y = Math.max(0.8, cam.position.y);
  const sh = menosMovimento.matches ? 0 : tremor;
  cam.position.x += (Math.random() - 0.5) * sh;
  cam.position.y += (Math.random() - 0.5) * sh;
  cam.lookAt(V2.copy(cam.position).add(DIR));
  const base = cam.aspect < 1 ? 78 : 60,
    fov = (2 * Math.atan(Math.tan((base * Math.PI) / 360) / olho.zoom) * 180) / Math.PI;
  if (Math.abs(cam.fov - fov) > 0.01) {
    cam.fov = fov;
    cam.updateProjectionMatrix();
  }
  const lun = luneta && olho.zoom > 2.6;
  document.body.classList.toggle("luneta", lun);
  e.h3.root.visible = !lun && olho.dist > 5;
}
function mostra() {
  for (const k in gente) gente[k].root.visible = false;
  const l = tela === "editor" ? est.lado : "p1";
  if (!gente[l]) return;
  vitrine = novo(l, est[l], { y: RINGUE, arma: est.arma, abaixa: 0.55 });
  gente[l].root.visible = true;
}
let vitrine = null,
  poseEd = "parado";
function passoVitrine() {
  const e = vitrine;
  if (!e) return;
  e.def = est[e.corpo];
  e.arma = est.arma;
  e.semArma = tela === "editor" && poseEd === "parado";
  e.yaw = 0;
  e.pitch = 0;
  poeArma(e);
  if (tela === "editor") Ed.passoEditor();
  if (e.gt > 0) e.gt--;
  e.coice *= 0.78;
  if (e.semArma && e.gt <= 0) {
    const h = e.h3,
      l = { ...POSES.parado, hipH: 0.985 + Math.sin(tempo * 0.05) * 0.002, chestYaw: Math.sin(tempo * 0.025) * 1.2 },
      f = e.def.falta;
    if (f.pernaE && f.pernaD) {
      l.hipH = f.pernaE > 1 && f.pernaD > 1 ? 0.02 : 0.46;
      l.pEH = l.pDH = 0;
    } else if (f.pernaE || f.pernaD) {
      const i = f.pernaE ? "pD" : "pE";
      l[i + "F"] = 0;
      l[i + "L"] *= 0.35;
    }
    e.pose = e.pose ? misturaPose(e.pose, l, 0.2) : l;
    h.golpeAtual = {};
    h.pose(e.pose, false, tempo / 60, 0);
    h.root.position.set(0, RINGUE - h.floor, 0);
    h.root.rotation.y = 0;
    h.skinMat.userData.u.uDano.value = 0;
  } else veste(e);
}

// ---------- tela ----------
const cache = {};
function poe(id, v, barra) {
  if (cache[id] === v) return;
  cache[id] = v;
  const e = porId(id);
  if (barra) e.style.transform = `scaleX(${v})`;
  else e.textContent = v;
}
let marcaT = 0;
function marca(c) {
  const e = porId("acerto");
  e.className = c;
  marcaT = c === "fim" ? 22 : 11;
}
function noticia(a, b, como, bom, ruim) {
  const d = document.createElement("div");
  d.className = bom ? "bom" : ruim ? "ruim" : "";
  const x = document.createElement("b"),
    y = document.createElement("b"),
    z = document.createElement("span");
  x.textContent = a;
  y.textContent = b;
  z.textContent = como;
  d.append(...(a ? [x] : []), z, y);
  porId("noticias").append(d);
  while (porId("noticias").children.length > 4) porId("noticias").firstChild.remove();
  setTimeout(() => d.remove(), 5200);
}
const etiquetas = new Map(),
  ultimo = new Map();
let agarraDica = 0;
function estilo(id, k, v) {
  const c = id + k;
  if (ultimo.get(c) === v) return;
  ultimo.set(c, v);
  const el = porId(id);
  if (k.startsWith("class:")) el.classList.toggle(k.slice(6), v);
  else if (k === "hidden") el.hidden = v;
  else if (k === "n") el.dataset.n = v;
  else if (k[0] === "-") el.style.setProperty(k, v);
  else el.style[k] = v;
}
function hud() {
  const e = eu,
    a = ARMAS[e.arma];
  poe("eu-nome", e.def.nome);
  poe("eu-num", String(Math.ceil(e.hp)));
  poe("eu-hp", e.hp / e.maxHp, 1);
  poe("eu-ras", e.rastro / e.maxHp, 1);
  poe("eu-sp", e.sp / 100, 1);
  const pronta = e.sp >= 100;
  estilo("eu-sp", "class:cheio", pronta);
  estilo("bt-granada", "class:pronta", pronta);
  estilo("bt-granada", "--c", Math.floor(e.sp) + "%");
  estilo("bt-granada", "n", pronta ? "Granada" : Math.floor(e.sp / 10) * 10 + "%");
  const perto = e.hp > 0 && vivos.some((q) => q !== e && q.hp > 0 && inimigos(e, q) && Math.hypot(q.x - e.x, q.z - e.z) < 40);
  estilo("bt-agarrao", "class:perto", perto);
  estilo("bt-forca", "--c", Math.round(limita(((e.carga - 8) / 22) * 100, 0, 100)) + "%");
  poe("arma-nome", a.nome);
  poe("arma-bala", e.recarga > 0 ? "···" : String(e.pente[e.arma]));
  poe("arma-pente", "/ " + a.pente);
  poe("arma-outra", ARMAS[e.outra].nome);
  estilo("recarga", "width", e.recarga > 0 ? `${Math.round((1 - e.recarga / a.recarga) * 100)}%` : "0");
  estilo("bt-mira", "class:ativa", !!ent.mira);
  const [p1, p2] = partida.placar();
  poe("placar-t", p1);
  poe("placar-s", p2);
  const ab = e.hp > 0 ? limita((Math.tan(abertura(e)) / Math.tan((cam.fov * Math.PI) / 360)) * (alt / 2), 3, 90) : 0;
  estilo("mirinha", "--g", ab.toFixed(0) + "px");
  estilo("mirinha", "class:alvo", !!naMira);
  estilo("mirinha", "hidden", e.hp <= 0);
  estilo("acerto", "opacity", marcaT > 0 ? "1" : "0");
  estilo("dor", "opacity", Math.max(dorTela * 0.85, e.hp > 0 && e.hp < e.maxHp * 0.3 ? 0.3 + Math.sin(tempo * 0.1) * 0.12 : 0).toFixed(2));
  const st = porId("seta");
  if (setaDe?.v > 0) {
    const an = angulo(olho.yaw - Math.atan2(setaDe.x - e.x, setaDe.z - e.z));
    ultimo.delete("setaopacity");
    st.style.opacity = Math.min(1, setaDe.v / 20);
    st.style.transform = `rotate(${an.toFixed(2)}rad)`;
  } else estilo("seta", "opacity", "0");
  // nomes e vida em cima dos rivais à vista
  for (const q of vivos) {
    if (q === e) continue;
    let n = etiquetas.get(q.corpo);
    if (!n) {
      n = document.createElement("div");
      n.className = "etq";
      n.innerHTML = "<span></span><i><b></b></i>";
      porId("danos").before(n);
      etiquetas.set(q.corpo, n);
    }
    cabeca(q, V1).y += 2.6;
    if (((tempo + q.fase0 * 2) | 0) % 8 === 0 || q.vista === undefined) q.vista = q.hp > 0 && livre(cam.position, cabeca(q, V2));
    V1.project(cam);
    const ver = q.vista && q.hp > 0 && V1.z < 1 && Math.abs(V1.x) < 1.1;
    n.hidden = !ver;
    if (ver) {
      n.firstChild.textContent = q.def.nome;
      n.style.transform = `translate(${(V1.x * 0.5 + 0.5) * larg}px,${(0.5 - V1.y * 0.5) * alt}px) translate(-50%,-100%)`;
      n.lastChild.firstChild.style.width = (q.hp / q.maxHp) * 100 + "%";
    }
  }
  for (const [k, n] of etiquetas) if (!vivos.some((q) => q.corpo === k)) n.hidden = true;
  const c = porId("danos");
  while (c.children.length < danos.length) c.append(document.createElement("b"));
  while (c.children.length > danos.length) c.lastChild.remove();
  danos.forEach((d, i) => {
    const s = c.children[i];
    V1.copy(d.p).project(cam);
    s.textContent = d.t;
    s.className = d.m ? "msg" : d.c ? "cab" : "";
    s.style.transform = `translate(${(V1.x * 0.5 + 0.5) * larg}px,${(0.5 - V1.y * 0.5) * alt}px) translate(-50%,-50%)`;
    s.style.opacity = V1.z < 1 ? Math.min(1, d.v / 18) : 0;
  });
  radar();
}
let mapa = null;
const rc = porId("radar"),
  rg = rc.getContext("2d");
function radar() {
  if (!mapa) {
    mapa = document.createElement("canvas");
    mapa.width = mapa.height = 420;
    const g = mapa.getContext("2d");
    g.fillStyle = "rgba(20,26,36,.55)";
    g.fillRect(0, 0, 420, 420);
    for (const b of caixas) {
      if (b.y0 > 1) continue;
      g.fillStyle = b.y1 > 12 ? "#aeb9c8" : "#77859a";
      g.fillRect(b.x0 + LADO, b.z0 + LADO, b.x1 - b.x0, b.z1 - b.z0);
    }
  }
  const n = rc.width,
    m = n / 2,
    k = m / 105;
  rg.clearRect(0, 0, n, n);
  rg.save();
  rg.beginPath();
  rg.arc(m, m, m - 1, 0, 7);
  rg.clip();
  rg.fillStyle = "rgba(8,11,17,.6)";
  rg.fillRect(0, 0, n, n);
  rg.translate(m, m);
  rg.rotate(olho.yaw + Math.PI);
  rg.scale(k, k);
  rg.drawImage(mapa, -LADO - eu.x, -LADO - eu.z);
  for (const c of kits)
    if (c.g.visible) {
      rg.fillStyle = "#4ade80";
      rg.fillRect(c.x - eu.x - 4, c.z - eu.z - 4, 8, 8);
    }
  for (const q of vivos) {
    if (q === eu || q.hp <= 0 || !(q.vista || tempo - (q.ultimoTiro || -999) < 60 || partida.modo === "sobrevivencia")) continue;
    rg.fillStyle = "#ff4d4d";
    rg.beginPath();
    rg.arc(q.x - eu.x, q.z - eu.z, 5.5, 0, 7);
    rg.fill();
  }
  rg.restore();
  rg.fillStyle = "#fde047";
  rg.beginPath();
  rg.moveTo(m, m - 8);
  rg.lineTo(m + 6, m + 6);
  rg.lineTo(m - 6, m + 6);
  rg.fill();
}
function menu() {
  const f = (id, l, k, d) =>
    porId(id).replaceChildren(
      ...Object.entries(l).map(([v, t]) => {
        const b = document.createElement("button");
        b.textContent = t;
        b.setAttribute("aria-pressed", est[k] === v);
        b.onclick = () => {
          est[k] = v;
          salva();
          menu();
          if (d) som.pronto();
        };
        return b;
      }),
    );
  f("m-modo", MODOS, "modo");
  f("m-nivel", { parado: "Treino", facil: "Fácil", normal: "Normal", dificil: "Difícil", brutal: "Muito difícil" }, "nivel");
  f("m-arma", Object.fromEntries(PRINCIPAIS.map((a) => [a, ARMAS[a].nome])), "arma", 1);
  porId("m-dica").textContent = DICA_MODO[est.modo] + (est.modo === "sobrevivencia" && est.recorde ? ` Recorde: onda ${est.recorde}.` : "");
  const a = ARMAS[est.arma];
  porId("m-num").replaceChildren(
    ...[
      ["Dano", (a.dano * a.bala) / 90],
      ["Cadência", 5 / a.cad],
      ["Alcance", a.longe / 600],
      ["Pente", a.pente / 34],
    ].map(([n, v]) => {
      const d = document.createElement("div");
      d.innerHTML = `<span>${n}</span><i><b style="width:${limita(v, 0.06, 1) * 100}%"></b></i>`;
      return d;
    }),
  );
  porId("m-nome").textContent = est.p1.nome;
  const s = porId("m-elenco");
  const tem = est.elenco.some((e) => e.id === est.p1.id);
  s.replaceChildren(...(tem ? [] : [new Option(est.p1.nome, "")]), ...est.elenco.map((e) => new Option(e.nome, e.id)));
  s.value = tem ? est.p1.id : "";
  const r = porId("m-rival");
  const tr = est.elenco.some((e) => e.id === est.p2.id);
  r.replaceChildren(...(tr ? [] : [new Option(est.p2.nome, "")]), ...est.elenco.map((e) => new Option(e.nome, e.id)));
  r.value = tr ? est.p2.id : "";
  porId("m-rival-l").hidden = est.modo !== "duelo";
}
function opcoes() {
  document.querySelectorAll("[data-op]").forEach((i) => {
    const k = i.dataset.op;
    if (i.type === "checkbox") i.checked = est[k];
    else i.value = est[k];
  });
}
let larg = innerWidth,
  alt = innerHeight;
function ajusta() {
  const w = innerWidth,
    h = innerHeight;
  if (!w || !h) return;
  larg = w;
  alt = h;
  R.setPixelRatio(qual * escala);
  R.setSize(w, h, false);
  cam.aspect = w / h;
  cam.clearViewOffset();
  if (tela === "menu" || tela === "editor" || tela === "carga") {
    cam.fov = w < h ? (tela === "editor" ? 50 : 42) : 26;
    if (w >= h) cam.setViewOffset(w, h, Math.round(w * (tela === "editor" ? 0.23 : -0.24)), 0, w, h);
    else cam.setViewOffset(w, h, 0, Math.round(h * 0.24), w, h);
  }
  cam.updateProjectionMatrix();
}

// ---------- laço ----------
function passo() {
  tempo++;
  tremor *= 0.86;
  dorTela *= 0.95;
  if (marcaT > 0) marcaT--;
  if (setaDe) setaDe.v--;
  if (quandoAnuncio > 0 && --quandoAnuncio === 0) porId("anuncio").classList.remove("ver");
  if (tela === "menu" || tela === "editor") {
    passoVitrine();
    return;
  }
  if ((tela !== "jogo" && tela !== "fim") || !partida) return;
  if (tela === "jogo") {
    partida.passo();
    if (tela !== "jogo") return;
  }
  passoEu();
  for (const e of vivos) if (e.ia && e.h3.root.visible) passoIA(e);
  empurra();
  for (const e of vivos) {
    if (e !== eu && !e.h3.root.visible) continue;
    passoCorpo(e);
    veste(e);
    if (e !== eu && e.hp <= 0 && partida.modo === "sobrevivencia" && tempo - e.morreu > 100) e.h3.root.visible = false;
  }
  passoGranadas();
  passoKits();
  fx.passo((x, z, y) => altura(x, z, y, 0.1));
  danos.forEach((d) => {
    d.v--;
    d.p.y += 0.05;
  });
  danos = danos.filter((d) => d.v > 0);
  poeCamera(0.2);
}
let antes = 0,
  sobra = 0,
  media = 16,
  cont = 0;
function desenha() {
  if (tela === "menu" || tela === "editor" || (tela === "monta" && !partida)) {
    if (tela === "menu") {
      Ed.alvo.a = 0.42 + Math.sin(tempo * 0.004) * 0.35;
      Ed.alvo.b = 0.05;
      const h = gente.p1.height;
      Ed.alvo.d = Math.max(46, h * 2.75);
      Ed.alvo.y = Math.max(8.4, h * 0.5);
    }
    Ed.camera(cam);
    for (const k in gente) usaLod(gente[k], 0);
  } else if (partida)
    for (const e of vivos)
      usaLod(
        e.h3,
        e === eu
          ? escala < 0.8
            ? 1
            : 0
          : Math.hypot(e.x - cam.position.x, e.z - cam.position.z) * (1 / olho.zoom) > (CEL ? (escala < 0.8 ? 18 : 32) : escala < 0.8 ? 25 : 55)
            ? 1
            : 0,
      );
  mundo.segue(partida && eu ? eu : { x: 0, z: 0 });
  if (!CEL || ++sombraQ % (escala < 0.75 ? 3 : 2) === 0 || tela !== "jogo") R.shadowMap.needsUpdate = true;
  R.render(cena, cam);
  if (partida && eu && (tela === "jogo" || tela === "fim")) hud();
}
function quadro(t) {
  requestAnimationFrame(quadro);
  const e = t - antes;
  antes = t;
  if (document.hidden || window.__oculto || tela === "carga") return;
  const dt = limita(e, 0, 100);
  if (tela === "jogo") olha(dt);
  sobra += dt;
  let passou = false;
  while (sobra >= PASSO - 2) {
    // a folga de 2 ms evita pular um passo por causa da oscilação normal do relógio a 60 Hz
    passo();
    sobra -= PASSO;
    passou = true;
  }
  // em telas de 90/120 Hz não redesenha quadros em que nada andou
  if (!passou && tela === "jogo" && dt < PASSO * 0.75) return;
  desenha();
  if (e < 200 && tela === "jogo") {
    media = media * 0.95 + e * 0.05;
    if (++cont > 60 && !window.__fixo && media > 21 && escala > 0.5) {
      escala *= 0.86;
      cont = 0;
      media = 16;
      if (escala < 0.8 && mundo.sol.shadow.mapSize.x > 1024) {
        mundo.sol.shadow.mapSize.set(1024, 1024);
        mundo.sol.shadow.map?.dispose();
        mundo.sol.shadow.map = null;
      }
      ajusta();
    }
  }
}

// ---------- início ----------
function liga() {
  const cl = (id, f) =>
    porId(id).addEventListener("click", (e) => {
      e.currentTarget.blur();
      acorda();
      f();
    });
  cl("jogar", comeca);
  cl("m-editar", () => {
    est.lado = "p1";
    vaiPara("editor");
  });
  cl("ed-volta", () => vaiPara("menu"));
  cl("m-opcoes", () => {
    opcoes();
    porId("opcoes").showModal();
  });
  cl("p-opcoes", () => {
    opcoes();
    porId("opcoes").showModal();
  });
  cl("op-fecha", () => porId("opcoes").close());
  cl("p-continua", continua);
  cl("p-sai", () => vaiPara("menu"));
  cl("p-reinicia", comeca);
  cl("f-denovo", comeca);
  cl("f-menu", () => vaiPara("menu"));
  cl("bt-pausa", () => pausa());
  cl("m-sorteio", () => {
    est.lado = "p1";
    Ed.trocaSorteio();
    menu();
  });
  porId("m-elenco").onchange = (e) => {
    const d = est.elenco.find((q) => q.id === e.target.value);
    if (d) {
      est.p1 = structuredClone(d);
      monta("p1");
      mostra();
      salva();
      menu();
    }
  };
  porId("m-rival").onchange = (e) => {
    const d = est.elenco.find((q) => q.id === e.target.value);
    if (d) {
      est.p2 = structuredClone(d);
      salva();
      menu();
    }
  };
  document.querySelectorAll("[data-op]").forEach((i) =>
    i.addEventListener("input", () => {
      est[i.dataset.op] = i.type === "checkbox" ? i.checked : +i.value;
      if (i.dataset.op === "sangue" && !est.sangue) fx.limpa();
      salva();
    }),
  );
  porId("pose").addEventListener("click", (e) => {
    poseEd = poseEd === "parado" ? "arma" : "parado";
    e.currentTarget.textContent = poseEd === "parado" ? "Ver com arma" : "Ver sem arma";
  });
  document.querySelectorAll("[data-golpe]").forEach((b) =>
    b.addEventListener("click", () => {
      if (vitrine.gt > 0) return;
      vitrine.golpe = b.dataset.golpe;
      vitrine.gt = GOLPES[vitrine.golpe].t;
    }),
  );
  let convite = DENTRO ? parent.__convite || null : null;
  if (convite) porId("instalar").hidden = false;
  (DENTRO ? parent : window).addEventListener("beforeinstallprompt", (n) => {
    n.preventDefault();
    convite = n;
    porId("instalar").hidden = false;
  });
  if (DENTRO) {
    for (const id of ["trocar-jogo", "p-trocar"]) porId(id).hidden = false;
    cl("trocar-jogo", () => parent.__trocaJogo("luta"));
    cl("p-trocar", () => parent.__trocaJogo("luta"));
  }
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    instalado = matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches || navigator.standalone;
  if (ios && !instalado) porId("instalar").hidden = false;
  cl("instalar", async () => {
    if (convite) {
      convite.prompt();
      await convite.userChoice;
      convite = null;
      porId("instalar").hidden = true;
    } else porId("ajuda-ios").showModal();
  });
  cl("ios-fecha", () => porId("ajuda-ios").close());
  (DENTRO ? parent : window).addEventListener("appinstalled", () => (porId("instalar").hidden = true));
  addEventListener("resize", ajusta);
  if (!DENTRO && "serviceWorker" in navigator && location.protocol.startsWith("http"))
    navigator.serviceWorker.register("../service-worker.js", { scope: "../" }).catch(() => {});
}
async function inicia() {
  try {
    R = new T.WebGLRenderer({ canvas, preserveDrawingBuffer: !!window.__fixo, antialias: !CEL && qual < 2, powerPreference: "high-performance" });
  } catch {
    porId("carga-txt").textContent = "Este aparelho ou navegador não consegue mostrar 3D (WebGL desligado). Tente no Chrome atualizado.";
    return;
  }
  R.toneMapping = T.ACESFilmicToneMapping;
  R.toneMappingExposure = 0.92;
  R.shadowMap.enabled = true;
  R.shadowMap.autoUpdate = false; // a sombra é refeita em quadros alternados no celular
  cena = new T.Scene();
  cam = new T.PerspectiveCamera(60, 16 / 9, 0.5, 2000);
  mundo = montaArena(cena, R);
  if (CEL) mundo.sol.shadow.mapSize.set(1024, 1024);
  fx = criaEfeitos(cena);
  criaKits();
  carrega();
  cena.add(Ed.anel);
  document.body.classList.toggle("toque", ent.toque);
  await espera();
  monta("p1");
  Ed.ligaEditor({
    gente,
    canvas,
    cam,
    editando: () => tela === "editor",
    monta: (k) => {
      if (k === "p1" || tela === "editor") monta(k);
    },
    mostra,
  });
  ligaControles({ jogando: () => tela === "jogo", pausa });
  liga();
  vaiPara("menu");
  antes = performance.now();
  requestAnimationFrame(quadro);
  if (DENTRO) parent.__pronto?.("tiro");
}
// Chamado pelo 2 em 1 ao mostrar (true) ou esconder (false) este jogo.
window.__ativo = (sim) => {
  window.__oculto = !sim;
  solta();
  if (!sim) {
    if (tela === "jogo") pausa(true);
    if (document.pointerLockElement) document.exitPointerLock();
    trava(false);
    return;
  }
  antes = performance.now();
  sobra = 0;
  if (mesclaElenco() && tela === "menu") menu();
};
window.__tiro = {
  est,
  gente,
  ent,
  olho,
  pulso,
  passo,
  desenha,
  olha,
  comeca,
  vaiPara,
  monta,
  get tela() {
    return tela;
  },
  get partida() {
    return partida;
  },
  get eu() {
    return eu;
  },
  get vivos() {
    return vivos;
  },
  get R() {
    return R;
  },
  get cam() {
    return cam;
  },
  get kits() {
    return kits;
  },
  fere,
  nasce,
  livre,
  peito,
  cabeca,
  atira,
  Ed,
};
requestAnimationFrame(() => setTimeout(inicia, 30));
