// Entrada: toque (alavanca + botões), teclado e mouse. Tudo vira o mesmo objeto `ent`.
import { est, porId } from "./estado.js";
import { acorda } from "./som.js";
export const ent = {
  mx: 0,
  mz: 0,
  dx: 0,
  dy: 0,
  tiro: false,
  mira: false,
  pula: 0,
  chuta: 0,
  forca: false,
  toqueForca: 0,
  defende: false,
  esquiva: 0,
  rasteira: 0,
  agarrao: 0,
  granada: 0,
  recarrega: 0,
  troca: 0,
  toque: matchMedia("(pointer: coarse)").matches,
};
const teclas = {};
let jogando = () => false,
  pausa = () => {};
const ESPERA = 8; // quadros em que um toque adiantado ainda vale, como no jogo de luta
export function solta() {
  ent.forca = ent.defende = false;
  for (const k in teclas) teclas[k] = false;
  Object.assign(ent, { mx: 0, mz: 0, dx: 0, dy: 0, tiro: false, mira: false, pula: 0, chuta: 0, granada: 0, recarrega: 0, troca: 0 });
  jx = jz = 0;
  dedoJ = null;
  const p = porId("pino");
  if (p) p.style.transform = "";
  porId("alavanca")?.classList.remove("on");
  document.querySelectorAll(".bt.on").forEach((b) => b.classList.remove("on"));
}
let dedoJ = null,
  jx = 0,
  jz = 0,
  ox = 0,
  oy = 0;
export const pulso = (k) => {
  ent[k] = ESPERA;
};
export const travado = () => document.pointerLockElement === porId("jogo");
export function ligaControles(o) {
  jogando = o.jogando;
  pausa = o.pausa;
  const cv = porId("jogo"),
    zona = porId("toque"),
    alav = porId("alavanca"),
    pino = porId("pino");
  const ACAO = {
    Space: "pula",
    ShiftLeft: "esquiva",
    ShiftRight: "esquiva",
    KeyV: "rasteira",
    KeyE: "agarrao",
    KeyG: "granada",
    KeyL: "granada",
    KeyR: "recarrega",
    KeyQ: "troca",
    Digit1: "troca",
    Digit2: "troca",
  };
  addEventListener("keydown", (e) => {
    if (e.target.matches?.("input,select,textarea") || e.ctrlKey || e.metaKey) return;
    if (e.code === "Escape" || e.code === "KeyP") {
      if (!e.repeat) pausa();
      return;
    }
    if (!jogando()) return;
    if (/^Arrow|Space/.test(e.code)) e.preventDefault();
    if (e.repeat) return;
    teclas[e.code] = true;
    acorda();
    if (e.code === "KeyJ") ent.tiro = true;
    else if (e.code === "KeyF" || e.code === "KeyK") ((ent.forca = true), pulso("toqueForca"));
    else if (e.code === "KeyC") ent.defende = true;
    else if (ACAO[e.code]) pulso(ACAO[e.code]);
  });
  addEventListener("keyup", (e) => {
    teclas[e.code] = false;
    if (e.code === "KeyJ") ent.tiro = false;
    if (e.code === "KeyF" || e.code === "KeyK") ent.forca = false;
    if (e.code === "KeyC") ent.defende = false;
  });
  addEventListener("blur", solta);
  // mouse
  cv.addEventListener("mousedown", (e) => {
    if (!jogando() || ent.toque) return;
    acorda();
    if (!travado()) {
      try {
        cv.requestPointerLock()?.catch?.(() => {});
      } catch {}
    }
    if (e.button === 0) ent.tiro = true;
    if (e.button === 2) ent.mira = true;
  });
  addEventListener("mouseup", (e) => {
    if (ent.toque) return;
    if (e.button === 0) ent.tiro = false;
    if (e.button === 2) ent.mira = false;
  });
  cv.addEventListener("contextmenu", (e) => e.preventDefault());
  addEventListener("mousemove", (e) => {
    if (jogando() && !ent.toque && (travado() || e.buttons)) {
      ent.dx += e.movementX * 0.0024;
      ent.dy += e.movementY * 0.0024;
    }
  });
  cv.addEventListener("wheel", () => jogando() && !ent.troca && pulso("troca"), { passive: true });
  document.addEventListener("pointerlockchange", () => {
    if (!travado() && jogando() && !ent.toque) pausa(true);
  });
  // toque
  addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType === "touch") {
        ent.toque = true;
        document.body.classList.add("toque");
      }
    },
    true,
  );
  const olhares = new Map();
  const gira = (id, e) => {
    const p = olhares.get(id);
    if (!p) return;
    const k = 3.4 / Math.max(520, Math.min(innerWidth, 1000));
    ent.dx += (e.clientX - p[0]) * k;
    ent.dy += (e.clientY - p[1]) * k;
    p[0] = e.clientX;
    p[1] = e.clientY;
  };
  zona.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    acorda();
    zona.setPointerCapture(e.pointerId);
    if (dedoJ === null && e.clientX < innerWidth * 0.42 && e.clientY > innerHeight * 0.28) {
      dedoJ = e.pointerId;
      ox = e.clientX;
      oy = e.clientY;
      alav.style.left = ox + "px";
      alav.style.top = oy + "px";
      alav.classList.add("on");
    } else olhares.set(e.pointerId, [e.clientX, e.clientY]);
  });
  zona.addEventListener("pointermove", (e) => {
    if (e.pointerId === dedoJ) {
      let x = e.clientX - ox,
        y = e.clientY - oy;
      const l = Math.hypot(x, y),
        R = 52;
      if (l > R) {
        x *= R / l;
        y *= R / l;
      }
      pino.style.transform = `translate(${x}px,${y}px)`;
      const f = Math.min(1, l / R),
        g = f < 0.16 ? 0 : Math.min(1, (f - 0.16) / 0.6) / (l || 1);
      jx = (e.clientX - ox) * g;
      jz = -(e.clientY - oy) * g;
    } else gira(e.pointerId, e);
  });
  const fim = (e) => {
    if (e.pointerId === dedoJ) {
      dedoJ = null;
      jx = jz = 0;
      pino.style.transform = "";
      alav.classList.remove("on");
      alav.style.left = alav.style.top = "";
    }
    olhares.delete(e.pointerId);
  };
  zona.addEventListener("pointerup", fim);
  zona.addEventListener("pointercancel", fim);
  porId("arma").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    acorda();
    pulso("troca");
  });
  document.querySelectorAll(".bt[data-a]").forEach((b) => {
    const a = b.dataset.a,
      segura = a === "tiro",
      gir = a === "tiro" || a === "mira" || a === "pula";
    b.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      acorda();
      b.setPointerCapture(e.pointerId);
      b.classList.add("on");
      if (gir) olhares.set(e.pointerId, [e.clientX, e.clientY]); // arrastar o botão também mira
      if (segura) ent.tiro = true;
      else if (a === "forca") ((ent.forca = true), pulso("toqueForca"));
      else if (a === "defende") ent.defende = true;
      else if (a === "mira") ent.mira = !ent.mira;
      else pulso(a);
    });
    b.addEventListener("pointermove", (e) => gira(e.pointerId, e));
    const s = (e) => {
      olhares.delete(e.pointerId);
      b.classList.remove("on");
      if (segura) ent.tiro = false;
      if (a === "forca" || a === "defende") ent[a] = false;
    };
    b.addEventListener("pointerup", s);
    b.addEventListener("pointercancel", s);
    b.addEventListener("contextmenu", (e) => e.preventDefault());
  });
}
export function leMovimento() {
  let x = (teclas.KeyD || teclas.ArrowRight ? 1 : 0) - (teclas.KeyA || teclas.ArrowLeft ? 1 : 0),
    z = (teclas.KeyW || teclas.ArrowUp ? 1 : 0) - (teclas.KeyS || teclas.ArrowDown ? 1 : 0);
  if (dedoJ !== null) {
    x = jx;
    z = jz;
  }
  const l = Math.hypot(x, z);
  if (l > 1) {
    x /= l;
    z /= l;
  }
  ent.mx = x;
  ent.mz = z;
  for (const k of ["pula", "chuta", "toqueForca", "esquiva", "rasteira", "agarrao", "granada", "recarrega", "troca"])
    if (ent[k] > 0) ent[k]--;
}
export const sens = () => est.sens;
