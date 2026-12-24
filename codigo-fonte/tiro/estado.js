// Estado salvo no aparelho. Lê também os lutadores do jogo de luta, se estiver no mesmo endereço.
import { elencoTiro, lerLutador } from "./dados.js";
import { opcao, numero } from "./dados.js";
import { PRINCIPAIS } from "./armas.js";
const CHAVE = "arena_de_tiro_v1",
  CHAVE_LUTA = "custom_fighter_studio_v3";
export const est = {
  versao: 3,
  exagero: false,
  elenco: [],
  p1: null,
  p2: null,
  lado: "p1",
  nivel: "normal",
  som: true,
  sangue: true,
  assist: true,
  auto: false,
  sens: 1,
  arma: "fuzil",
  modo: "sobrevivencia",
  recorde: 0,
};
export const porId = (n) => document.getElementById(n);
export const atual = () => est[est.lado];
let relogio = 0,
  rAviso = 0;
export function aviso(txt) {
  const e = porId("aviso");
  e.textContent = txt;
  e.classList.add("ver");
  clearTimeout(rAviso);
  rAviso = setTimeout(() => e.classList.remove("ver"), 2600);
}
export function gravaJa() {
  clearTimeout(relogio);
  relogio = 0;
  try {
    localStorage.setItem(CHAVE, JSON.stringify(est));
  } catch {
    aviso("Sem espaço para salvar neste navegador. Exporte seus lutadores.");
  }
}
export const salva = () => {
  relogio ||= setTimeout(gravaJa, 500);
};
addEventListener("pagehide", () => relogio && gravaJa());
export function padroes() {
  est.elenco = elencoTiro();
  est.p1 = structuredClone(est.elenco[0]);
  est.p2 = structuredClone(est.elenco[1]);
  est.lado = "p1";
}
// Dois em um: traz os lutadores salvos no jogo de luta que ainda não estão aqui.
export function mesclaElenco() {
  let novos = 0;
  try {
    const l = JSON.parse(localStorage.getItem(CHAVE_LUTA));
    for (const d of l?.elenco || []) {
      if (!d || String(d.id).startsWith("p_") || est.elenco.some((e) => e.id === d.id)) continue;
      const x = lerLutador(d);
      if (x) { est.elenco.push(x); novos++; }
    }
  } catch {}
  if (novos) salva();
  return novos;
}
export function carrega() {
  padroes();
  try {
    const n = JSON.parse(localStorage.getItem(CHAVE));
    if (n) {
      queueMicrotask(mesclaElenco);
      est.elenco = (n.elenco || []).map(lerLutador).filter(Boolean);
      est.p1 = lerLutador(n.p1) || est.p1;
      est.p2 = lerLutador(n.p2) || est.p2;
      est.nivel = opcao(n.nivel, ["parado", "facil", "normal", "dificil", "brutal"], "normal");
      est.modo = opcao(n.modo, ["sobrevivencia", "duelo", "todos"], "sobrevivencia");
      est.arma = opcao(n.arma, PRINCIPAIS, "fuzil");
      est.sens = numero(n.sens, 1, 0.3, 3);
      est.recorde = numero(n.recorde, 0, 0, 9999) | 0;
      est.exagero = n.exagero === true;
      est.auto = n.auto === true;
      for (const k of ["som", "sangue", "assist"]) est[k] = n[k] !== false;
      return;
    }
    const l = JSON.parse(localStorage.getItem(CHAVE_LUTA));
    for (const d of l?.elenco || []) {
      if (String(d?.id).startsWith("p_")) continue;
      const x = lerLutador(d);
      if (x) est.elenco.push(x);
    }
  } catch {}
}
