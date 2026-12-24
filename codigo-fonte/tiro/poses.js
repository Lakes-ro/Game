// Movimento do corpo com arma. Usa as poses do jogo de luta (chute, queda, vitória) e monta as novas em cima delas.
import { Vector3 } from "three";
import { POSES, GUARDA, misturaPose } from "./dados.js";
import { OSSO_ID } from "./corpo.js";
const suave = (a, b, t) => {
  const i = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return i * i * (3 - 2 * i);
};
const limita = (n, a, b) => Math.min(b, Math.max(a, n)),
  G = 180 / Math.PI;
const FIRME = {
  ...GUARDA,
  hipH: 0.93,
  hipYaw: -26,
  chestYaw: -40,
  lean: 7,
  headY: 0,
  headP: 0,
  pEF: 0.2,
  pEL: 0.13,
  pEY: -4,
  pDF: -0.22,
  pDL: -0.14,
  pDY: -42,
  pDP: 14,
  mao: 0.86,
  raiva: 0.35,
};
// Golpes de perto do jogo de luta: duração, espera, dano e empurrão adaptados às distâncias daqui.
export const GOLPES = {
  extra: { nome: "Chute", t: 28, cd: 40, dano: 38, kb: 0.9, sobe: 0.3, sp: 22, alcance: 12.5, avanca: 0.28 },
  rasteira: { nome: "Rasteira", t: 30, cd: 46, dano: 30, kb: 0.35, sobe: 0.12, sp: 18, alcance: 13.5, avanca: 0.95, derruba: "Rasteira!" },
  agarrao: { nome: "Arremesso", t: 30, cd: 50, dano: 45, kb: 1.15, sobe: 0.55, sp: 20, alcance: 11.5, avanca: 0.4, derruba: "Arremesso!" },
  forte: { nome: "Soco forte", t: 24, cd: 42, dano: 55, kb: 1.3, sobe: 0.25, sp: 20, alcance: 13, avanca: 0.55, derruba: "Derrubou!" },
};
export const DUR_CAIDO = 78;
// Nestes momentos as mãos estão ocupadas e a arma vai para as costas.
export const maosOcupadas = (e) => e.caido > 0 || e.defende || e.carga > 12 || (e.gt > 0 && e.golpe !== "extra");
export const chuteExt = (e) => {
  if (e.gt <= 0) return 0;
  const t = 1 - e.gt / GOLPES[e.golpe].t;
  return t < 0.24 ? 0 : t < 0.42 ? 1 - (1 - (t - 0.24) / 0.18) ** 2 : t < 0.6 ? 1 : 1 - suave(0.6, 1, t);
};
const espelha = (n) => {
  const e = { ...n, hipYaw: -n.hipYaw * 0.6, chestYaw: -n.chestYaw * 0.5 };
  for (const t of "FHLYPT") {
    const k = t === "L" || t === "Y" ? -1 : 1;
    e["pE" + t] = n["pD" + t] * k;
    e["pD" + t] = n["pE" + t] * k;
  }
  return e;
};

export function poseAlvo(e, tempo) {
  const f = e.def.falta,
    semE = f.pernaE,
    semD = f.pernaD,
    duas = semE && semD,
    uma = (semE || semD) && !duas;
  if (e.hp <= 0) return e.ko < 0.38 ? POSES.quedaA : POSES.queda;
  if (e.vence) {
    const l = { ...POSES.vitoria },
      c = Math.sin(tempo * 0.12);
    l.hEU += c * 0.05;
    l.hDU += c * 0.05;
    return l;
  }
  if (e.caido > 0) {
    const c = e.caido;
    return c > 58
      ? misturaPose(POSES.dorAlto, POSES.quedaA, suave(76, 62, c))
      : c > 22
        ? misturaPose(POSES.quedaA, POSES.queda, suave(58, 46, c))
        : misturaPose(POSES.guarda, POSES.queda, suave(0, 22, c));
  }
  let l = { ...FIRME };
  const y = Math.cos(e.yaw),
    s = Math.sin(e.yaw),
    vf = (e.vx * s + e.vz * y) / 0.9,
    vl = (e.vx * y - e.vz * s) / 0.9,
    v = limita(Math.hypot(vf, vl), 0, 1.4),
    a = e.amp;
  if (!e.chao) {
    const p = POSES.salto;
    for (const k of ["hipH", "pEF", "pEH", "pEP", "pDF", "pDH", "pDP"]) l[k] = p[k];
  } else {
    const c = tempo * 0.06 + e.fase0,
      h = Math.sin(c);
    l.hipH += h * 0.006 * (1 - a);
    const S = Math.sin(e.fase),
      C = Math.cos(e.fase),
      F = limita(vf, -1.2, 1.4),
      L = limita(vl, -1.2, 1.2),
      k = a;
    l.pEF += (S * 0.42 * F - 0.13 * Math.abs(F)) * k;
    l.pDF += (-S * 0.42 * F + 0.16 * Math.abs(F)) * k;
    l.pEL += S * 0.26 * L * k;
    l.pDL += -S * 0.26 * L * k;
    l.pEH += Math.max(0, C) * 0.27 * v * k;
    l.pDH += Math.max(0, -C) * 0.27 * v * k;
    l.pEP += Math.max(0, C) * 34 * v * k;
    l.pDP += Math.max(0, -C) * 34 * v * k - 8 * k;
    l.pDY += 26 * k;
    l.hipYaw += (12 + limita(vl, -1, 1) * 14) * k;
    l.hipH -= (0.03 - 0.035 * Math.abs(S)) * v * k;
    l.lean += 7 * F * k;
    l.chestYaw += S * 3 * k;
  }
  if (e.gt > 0) {
    const nome = e.golpe !== "extra" ? e.golpe : e.chao ? "chute" : "aereo";
    let p = POSES[nome + "P"],
      b = POSES[nome];
    if (semD && e.golpe === "extra") {
      p = espelha(p);
      b = espelha(b);
    }
    const t = 1 - e.gt / GOLPES[e.golpe].t,
      x = chuteExt(e),
      o = l;
    l = t < 0.24 ? misturaPose(o, p, suave(0, 0.2, t)) : t < 0.6 ? misturaPose(p, b, x) : misturaPose(o, b, x);
    if (uma && e.golpe === "extra") l.sobe += 0.22 * x;
  } else if (e.esq > 0) {
    // mergulha para o lado em que está esquivando
    const p = {
      ...POSES.esquiva,
      hipH: 0.7,
      lean: 6 + 26 * limita(vf, -1, 1),
      hipRoll: -16 * limita(vl, -1, 1),
      chestRoll: -26 * limita(vl, -1, 1),
    };
    l = misturaPose(l, p, Math.sin(Math.min(1, e.esq / 13) * Math.PI * 0.5));
  } else if (e.defende || e.carga > 12) {
    const p = e.defende ? POSES.defesa : POSES.forteP;
    for (const k in p) if (!/^p[ED]/.test(k)) l[k] = p[k];
    if (e.carga > 30) l.hipH += Math.sin(tempo * 0.9) * 0.004;
  } else {
    l.lean += -e.pitch * G * 0.32;
    if (e.dor > 0) {
      const k = e.dor / 14;
      l.lean -= 11 * k;
      l.headR = 8 * k;
      l.pisca = l.boca = k;
    }
    l.headP = -e.pitch * G * 0.8;
  }
  if (duas) {
    l.hipH = f.pernaE > 1 && f.pernaD > 1 ? 0.02 : 0.46;
    l.hipF = 0;
    l.pEF = 0.1;
    l.pDF = -0.05;
    l.pEH = l.pDH = 0;
    l.sobe = e.chao ? Math.abs(Math.sin(e.fase)) * 0.12 * a + 0.4 * chuteExt(e) : 0;
  } else if (uma) {
    const c = semE ? "pD" : "pE",
      h = semE ? "pE" : "pD";
    if (e.chao && e.gt <= 0) {
      l[c + "F"] = l.hipF + 0.02;
      l[c + "L"] = semE ? -0.05 : 0.05;
      l[c + "P"] = 6;
      l[c + "H"] = 0;
      l.sobe += Math.abs(Math.sin(e.fase)) * 0.12 * a;
      l.hipH = Math.min(l.hipH, 0.93);
    }
    l[h + "F"] = l.hipF + 0.12;
    l[h + "H"] = 0.32;
    l[h + "L"] = semE ? 0.12 : -0.12;
  }
  return l;
}

const A = new Vector3(),
  B = new Vector3(),
  O = new Vector3();
// Punho e apoio em volta do ombro, girados pela mira; depois viram alvo das duas mãos.
export function seguraArma(e, l, arma) {
  const h = e.h3,
    P = h.Pw,
    len = h.len.ua + h.len.fa,
    od = P[OSSO_ID.upperarm_r],
    oe = P[OSSO_ID.upperarm_l];
  if (!od.lengthSq()) return;
  const pistola = e.arma === "pistola",
    k = len / 5.2,
    ab = e.abaixa,
    pt = e.pitch - ab * 0.75,
    c = Math.cos(pt),
    s = Math.sin(pt),
    rec = e.coice;
  O.set((od.x + oe.x) / 2, (od.y + oe.y) / 2, (od.z + oe.z) / 2);
  const roda = (v, x, y, z) => v.set(x, y * c + z * s, z * c - y * s).add(O);
  if (pistola) roda(A, -0.35 * k, 0.15 * k - ab * 1.2, (4.3 - rec * 1.1) * k);
  else roda(A, -1.35 * k, (-0.75 - ab * 0.9) * k, (2.5 - rec * 0.9) * k);
  if (pistola) roda(B, 0.15 * k, -0.15 * k - ab * 1.2, (4.15 - rec * 1.1) * k);
  else roda(B, -0.95 * k, (-0.55 - ab * 0.9) * k + 0.15, (2.5 - rec * 0.9) * k + arma.apoio - 0.7);
  if (e.recarga > 0) {
    const t = Math.sin(Math.min(1, (1 - e.recarga / arma.recarga) * 1.02) * Math.PI);
    B.y -= 2.4 * t;
    B.z -= 1.7 * t;
  }
  if (e.lanca > 0) {
    const t = 1 - e.lanca / 26;
    B.set(oe.x + 0.8, oe.y + (t < 0.5 ? 2.2 : 1.4), oe.z + (t < 0.5 ? -1.6 : 4.4));
  }
  const mao = (n, alvo, o, lado) => {
    const q = len * (h.Sw[OSSO_ID["upperarm_" + lado]] || 1);
    l[n + "F"] = (alvo.z - o.z) / q;
    l[n + "U"] = (alvo.y - o.y) / q;
    l[n + "L"] = (alvo.x - o.x) / q;
  };
  mao("hD", A, od, "r");
  mao("hE", B, oe, "l");
}
