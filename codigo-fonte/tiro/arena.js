// Arena: cenário, colisão, raio de tiro e caminho dos rivais.
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export const LADO = 210; // metade do lado da arena (1 unidade ~ 10,7 cm)
export const RINGUE = 6; // altura do ringue no centro
const CEL = 6,
  N = Math.ceil((LADO * 2) / CEL);

const acaso = (() => {
  let n = 99;
  return () => (n = (n * 16807) % 2147483647) / 2147483647;
})();
function tela(w, h, pinta) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  pinta(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  return t;
}
const mancha = (g, w, h, n, cor) => {
  for (let i = 0; i < n; i++) {
    const x = acaso() * w,
      y = acaso() * h,
      r = 10 + acaso() * w * 0.12,
      k = g.createRadialGradient(x, y, 0, x, y, r);
    k.addColorStop(0, `rgba(${cor},${0.05 + acaso() * 0.13})`);
    k.addColorStop(1, `rgba(${cor},0)`);
    g.fillStyle = k;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
};

export const caixas = []; // colisão: {x0,x1,y0,y1,z0,z1}
const solida = (x, y, z, w, h, d) => caixas.push({ x0: x - w / 2, x1: x + w / 2, y0: y, y1: y + h, z0: z - d / 2, z1: z + d / 2 });

export function montaArena(cena, renderer) {
  const pm = new T.PMREMGenerator(renderer);
  cena.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  cena.environmentIntensity = 0.42;
  const nevoa = 0x9fb0c4;
  cena.fog = new T.Fog(nevoa, 260, 900);

  const sol = new T.DirectionalLight(0xffe2b8, 3.1);
  sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -95, right: 95, top: 95, bottom: -95, near: 10, far: 420 });
  sol.shadow.bias = -0.0006;
  sol.shadow.normalBias = 0.12;
  cena.add(sol, sol.target, new T.HemisphereLight(0xb9d2f5, 0x5a5148, 1.05));

  // céu de fim de tarde com prédios ao fundo
  const ceu = tela(2048, 512, (g, w, h) => {
    const k = g.createLinearGradient(0, 0, 0, h);
    k.addColorStop(0, "#3f6ea8");
    k.addColorStop(0.45, "#8fb0d0");
    k.addColorStop(0.72, "#f0c79a");
    k.addColorStop(0.8, "#d9b394");
    k.addColorStop(1, "#8b95a3");
    g.fillStyle = k;
    g.fillRect(0, 0, w, h);
    g.filter = "blur(9px)";
    for (let i = 0; i < 46; i++) {
      g.fillStyle = `rgba(255,${(225 + acaso() * 30) | 0},${(205 + acaso() * 40) | 0},${0.1 + acaso() * 0.2})`;
      const x = acaso() * w,
        y = 90 + acaso() * 210,
        a = 60 + acaso() * 150,
        b = 6 + acaso() * 16;
      for (const k of [-w, 0, w]) {
        g.beginPath();
        g.ellipse(x + k, y, a, b, 0, 0, 7);
        g.fill();
      }
    }
    g.filter = "none";
    for (let c = 0; c < 2; c++)
      for (let x = 0; x < w;) {
        const l = 24 + acaso() * 62,
          a = (c ? 26 : 50) + acaso() * (c ? 46 : 74),
          y = 402;
        g.fillStyle = c ? "#5d6b7d" : "#8593a5";
        g.fillRect(x, y - a, l, a + 110);
        if (c)
          for (let j = y - a + 6; j < y; j += 9)
            for (let i = x + 4; i < x + l - 5; i += 8)
              if (acaso() < 0.3) {
                g.fillStyle = "rgba(255,214,140,.75)";
                g.fillRect(i, j, 3, 4);
              }
        x += l + (acaso() < 0.3 ? 14 : 0);
      }
  });
  const domo = new T.Mesh(
    new T.CylinderGeometry(820, 820, 620, 48, 1, true),
    new T.MeshBasicMaterial({ map: ceu, side: T.BackSide, fog: false }),
  );
  domo.position.y = 178;
  const tampa = new T.Mesh(new T.CircleGeometry(822, 32).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: 0x3f6ea8, fog: false }));
  tampa.position.y = 487;
  cena.add(domo, tampa);

  const chao = tela(1024, 1024, (g, w, h) => {
    g.fillStyle = "#85878a";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = `rgba(${acaso() > 0.5 ? "30,32,36" : "235,232,225"},${acaso() * 0.09})`;
      g.fillRect(acaso() * w, acaso() * h, acaso() * 4 + 1, acaso() * 4 + 1);
    }
    mancha(g, w, h, 34, "45,40,36");
    mancha(g, w, h, 16, "210,205,190");
    g.strokeStyle = "rgba(40,42,46,.65)";
    g.lineWidth = 4;
    for (let i = 0; i <= 4; i++) {
      g.beginPath();
      g.moveTo(i * 256, 0);
      g.lineTo(i * 256, h);
      g.moveTo(0, i * 256);
      g.lineTo(w, i * 256);
      g.stroke();
    }
    g.lineWidth = 1.5;
    g.strokeStyle = "rgba(35,35,38,.5)";
    for (let i = 0; i < 14; i++) {
      let x = acaso() * w,
        y = acaso() * h;
      g.beginPath();
      g.moveTo(x, y);
      for (let j = 0; j < 9; j++) g.lineTo((x += (acaso() - 0.5) * 46), (y += (acaso() - 0.5) * 46));
      g.stroke();
    }
  });
  chao.repeat.set(6, 6);
  const piso = new T.Mesh(
    new T.PlaneGeometry(1700, 1700).rotateX(-Math.PI / 2),
    new T.MeshStandardMaterial({ map: chao, roughness: 0.94 }),
  );
  chao.repeat.set(1700 / 105, 1700 / 105);
  piso.receiveShadow = true;
  cena.add(piso);

  // materiais e peças juntadas por material: poucas chamadas de desenho no celular
  const grupos = new Map();
  const junta = (mat, geo, x, y, z, ry = 0) => {
    geo = geo.index ? geo.toNonIndexed() : geo;
    geo.rotateY(ry).translate(x, y, z);
    (grupos.get(mat) || grupos.set(mat, []).get(mat)).push(geo);
  };
  const bloco = (w, h, d, esc) => {
    // caixa com textura em tamanho real
    const g = new T.BoxGeometry(w, h, d),
      uv = g.attributes.uv,
      n = g.attributes.normal;
    if (esc)
      for (let i = 0; i < uv.count; i++) {
        const nx = Math.abs(n.getX(i)) > 0.5,
          ny = Math.abs(n.getY(i)) > 0.5;
        uv.setXY(i, (uv.getX(i) * (nx ? d : w)) / esc, (uv.getY(i) * (ny ? d : h)) / esc);
      }
    return g;
  };
  const M = (o) => new T.MeshStandardMaterial({ roughness: 0.8, ...o });
  const chapa = (cor) =>
    M({
      roughness: 0.62,
      metalness: 0.25,
      map: tela(512, 256, (g, w, h) => {
        g.fillStyle = cor;
        g.fillRect(0, 0, w, h);
        for (let x = 0; x < w; x += 32) {
          const k = g.createLinearGradient(x, 0, x + 32, 0);
          k.addColorStop(0, "rgba(0,0,0,.42)");
          k.addColorStop(0.25, "rgba(255,255,255,.16)");
          k.addColorStop(0.6, "rgba(255,255,255,.04)");
          k.addColorStop(1, "rgba(0,0,0,.3)");
          g.fillStyle = k;
          g.fillRect(x, 12, 32, h - 24);
        }
        g.fillStyle = "rgba(0,0,0,.35)";
        g.fillRect(0, 0, w, 9);
        g.fillRect(0, h - 9, w, 9);
        mancha(g, w, h, 12, "82,44,22");
        for (let i = 0; i < 40; i++) {
          g.fillStyle = `rgba(96,52,26,${acaso() * 0.4})`;
          g.fillRect(acaso() * w, acaso() * h, 2, 8 + acaso() * 44);
        }
      }),
    });
  const cores = [chapa("#a83a2a"), chapa("#24618f"), chapa("#c08a24"), chapa("#3c7a55")];
  const madeira = M({
    map: tela(256, 256, (g, w, h) => {
      g.fillStyle = "#a5794a";
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) {
        g.fillStyle = `rgba(${acaso() > 0.5 ? "70,40,18" : "220,170,110"},.16)`;
        g.fillRect(0, i * 43, w, 41);
        g.fillStyle = "rgba(40,22,10,.7)";
        g.fillRect(0, i * 43 + 40, w, 3);
      }
      for (let i = 0; i < 260; i++) {
        g.fillStyle = `rgba(60,34,16,${acaso() * 0.22})`;
        g.fillRect(acaso() * w, acaso() * h, 20 + acaso() * 70, 1);
      }
      g.strokeStyle = "#7c5630";
      g.lineWidth = 26;
      g.strokeRect(13, 13, w - 26, h - 26);
      g.beginPath();
      g.moveTo(20, h - 20);
      g.lineTo(w - 20, 20);
      g.stroke();
      g.strokeStyle = "rgba(30,16,8,.55)";
      g.lineWidth = 2;
      g.strokeRect(26, 26, w - 52, h - 52);
    }),
  });
  const concreto = M({
    roughness: 0.95,
    map: tela(256, 256, (g, w, h) => {
      g.fillStyle = "#a3a5a6";
      g.fillRect(0, 0, w, h);
      mancha(g, w, h, 24, "60,58,55");
      for (let i = 0; i < 1500; i++) {
        g.fillStyle = `rgba(${acaso() > 0.5 ? "20,20,20" : "255,255,255"},${acaso() * 0.12})`;
        g.fillRect(acaso() * w, acaso() * h, 2, 2);
      }
    }),
  });
  const faixa = M({
    map: tela(256, 64, (g, w, h) => {
      g.fillStyle = "#e0a91c";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#1b1c1f";
      for (let x = -64; x < w; x += 64) {
        g.beginPath();
        g.moveTo(x, h);
        g.lineTo(x + 32, h);
        g.lineTo(x + 96, 0);
        g.lineTo(x + 64, 0);
        g.fill();
      }
    }),
  });
  const metal = M({ color: 0x59616c, metalness: 0.8, roughness: 0.4 });
  const escuro = M({ color: 0x1d2126, roughness: 0.75 });

  const conteiner = (x, z, cor, deitado, y = 0) => {
    const [w, d] = deitado ? [54, 22] : [22, 54];
    junta(cores[cor], bloco(w, 23, d, 0), x, y + 11.5, z);
    for (const [a, b] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      junta(escuro, new T.BoxGeometry(1.6, 23.4, 1.6), x + a * (w / 2 - 0.6), y + 11.7, z + b * (d / 2 - 0.6));
    solida(x, y, z, w, 23.4, d);
  };
  const caixote = (x, z, s, y = 0, r = 0) => {
    junta(madeira, bloco(s, s, s, 0), x, y + s / 2, z, r);
    solida(x, y, z, s, s, s);
  };
  const barreira = (x, z, w, d) => {
    junta(concreto, bloco(w, 8.5, d, 30), x, 4.25, z);
    junta(faixa, bloco(w + 0.12, 1.5, d + 0.12, 12), x, 7.4, z);
    solida(x, 0, z, w, 8.5, d);
  };
  const tambor = (x, z, cor) => {
    junta(cor, new T.CylinderGeometry(2.7, 2.7, 8.4, 18), x, 4.2, z);
    for (const y of [0.4, 2.9, 5.6, 8.2]) junta(escuro, new T.CylinderGeometry(2.82, 2.82, 0.3, 18), x, y, z);
    solida(x, 0, z, 5, 8.4, 5);
  };

  // muros
  for (const [x, z, w, d] of [
    [0, -LADO - 3, LADO * 2 + 12, 6],
    [0, LADO + 3, LADO * 2 + 12, 6],
    [-LADO - 3, 0, 6, LADO * 2],
    [LADO + 3, 0, 6, LADO * 2],
  ]) {
    junta(concreto, bloco(w, 30, d, 44), x, 15, z);
    junta(faixa, bloco(w + 0.2, 2.2, d + 0.2, 18), x, 13, z);
    junta(metal, new T.BoxGeometry(w, 1.2, d + 1.4), x, 30.4, z);
    solida(x, 0, z, w, 80, d);
  }
  // o ringue do jogo de luta, no centro
  const lona = tela(1024, 1024, (g, w, h) => {
    g.fillStyle = "#66707e";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3600; i++) {
      g.fillStyle = `rgba(${acaso() > 0.5 ? "20,24,32" : "235,238,245"},${acaso() * 0.05})`;
      g.fillRect(acaso() * w, acaso() * h, acaso() * 60 + 4, acaso() * 3 + 1);
    }
    mancha(g, w, h, 20, "40,34,34");
    g.strokeStyle = "rgba(20,40,90,.55)";
    g.lineWidth = 16;
    g.beginPath();
    g.arc(w / 2, h / 2, 300, 0, 7);
    g.stroke();
    g.lineWidth = 5;
    g.beginPath();
    g.arc(w / 2, h / 2, 264, 0, 7);
    g.stroke();
  });
  const R = 27,
    saia = M({ color: 0x151b2b });
  junta(M({ map: lona, roughness: 0.93 }), new T.PlaneGeometry(R * 2, R * 2).rotateX(-Math.PI / 2), 0, RINGUE + 0.02, 0);
  junta(saia, new T.BoxGeometry(R * 2, RINGUE, R * 2), 0, RINGUE / 2, 0);
  solida(0, 0, 0, R * 2, RINGUE, R * 2);
  const vermelho = new T.MeshStandardMaterial({ color: 0xb01818, roughness: 0.5 }),
    azul = new T.MeshStandardMaterial({ color: 0x1d3fae, roughness: 0.5 }),
    branco = new T.MeshStandardMaterial({ color: 0xe8e7ea, roughness: 0.55 });
  for (const [a, b] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]) {
    junta(metal, new T.CylinderGeometry(0.7, 0.7, 15, 14), a * (R - 1.5), RINGUE + 7.5, b * (R - 1.5));
    junta(a * b > 0 ? vermelho : azul, new T.BoxGeometry(2.2, 10, 2.2), a * (R - 3), RINGUE + 8, b * (R - 3), Math.PI / 4);
    solida(a * (R - 1.8), RINGUE, b * (R - 1.8), 3.4, 15, 3.4);
  }
  for (const s of [-1, 1]) {
    [
      [4.4, vermelho],
      [7.4, branco],
      [10.4, branco],
      [13.2, azul],
    ].forEach(([y, m]) => junta(m, new T.CylinderGeometry(0.24, 0.24, R * 2 - 3, 8).rotateX(Math.PI / 2), s * (R - 1.5), RINGUE + y, 0));
    solida(s * (R - 1.5), RINGUE, 0, 0.8, 13.6, R * 2);
    for (let i = 0; i < 4; i++) {
      // escadas
      const h = RINGUE - (i + 1) * 1.2,
        z = s * (R + 1.5 + i * 3);
      junta(metal, new T.BoxGeometry(20, h, 3), 0, h / 2, z);
      solida(0, 0, z, 20, h, 3);
    }
  }
  // cobertura, espelhada para os dois lados ficarem iguais
  for (const s of [1, -1]) {
    conteiner(s * 95, s * 52, s > 0 ? 0 : 1, false);
    conteiner(s * 95, s * 110, 2, false);
    conteiner(s * 95, s * 80, s > 0 ? 1 : 0, false, 23.4);
    conteiner(s * 40, s * 150, s > 0 ? 3 : 2, true);
    conteiner(-s * 70, s * 92, s > 0 ? 1 : 0, true);
    conteiner(-s * 150, s * 40, 3, false);
    conteiner(-s * 172, s * 150, s > 0 ? 2 : 3, true);
    barreira(s * 62, 0, 4, 26);
    barreira(0, s * 62, 30, 4);
    barreira(s * 130, -s * 20, 26, 4);
    barreira(-s * 24, s * 118, 4, 26);
    barreira(s * 160, s * 80, 4, 30);
    barreira(-s * 120, s * 150, 30, 4);
    barreira(s * 40, s * 185, 4, 22);
    caixote(s * 52, s * 52, 10);
    caixote(s * 62.5, s * 50, 7.5);
    caixote(s * 53, s * 51, 7, 10);
    caixote(-s * 48, s * 50, 8);
    caixote(s * 150, -s * 60, 10);
    caixote(s * 150, -s * 71, 8);
    caixote(-s * 100, s * 118, 9);
    caixote(-s * 150, s * 108, 10);
    caixote(-s * 160, s * 104, 7.5);
    caixote(s * 78, s * 172, 10);
    caixote(s * 88, s * 175, 8);
    caixote(s * 180, s * 30, 9);
    caixote(s * 122, s * 135, 8.5);
    tambor(s * 34, s * 100, vermelho);
    tambor(s * 40, s * 103, azul);
    tambor(-s * 110, s * 62, vermelho);
    tambor(s * 118, s * 10, azul);
    tambor(-s * 196, s * 80, vermelho);
    tambor(s * 185, s * 160, azul);
    tambor(s * 179, s * 163, vermelho);
    for (const x of [-140, 140]) {
      junta(metal, new T.CylinderGeometry(0.9, 1.3, 74, 10), x, 37, s * (LADO + 9));
      junta(escuro, new T.BoxGeometry(18, 7, 2), x, 74, s * (LADO + 8));
    }
  }
  for (const [mat, lista] of grupos) {
    const m = new T.Mesh(mergeGeometries(lista), mat);
    m.castShadow = m.receiveShadow = true;
    m.matrixAutoUpdate = false;
    cena.add(m);
  }
  montaGrade();
  const dirSol = new T.Vector3(0.52, 0.78, 0.36).normalize();
  return {
    sol,
    segue(p) {
      // sombra acompanha a câmera, em passos para não tremer
      const q = 4;
      sol.target.position.set(Math.round(p.x / q) * q, 0, Math.round(p.z / q) * q);
      sol.position.copy(sol.target.position).addScaledVector(dirSol, 200);
    },
  };
}

// ---------- colisão ----------
export const RAIO = 2.3,
  DEGRAU = 1.7;
const toca = (c, x, z, r) => x + r > c.x0 && x - r < c.x1 && z + r > c.z0 && z - r < c.z1;
export function altura(x, z, y, r = RAIO * 0.7) {
  // chão mais alto que dá para pisar
  let h = 0;
  for (const c of caixas) if (c.y1 > h && c.y1 <= y + DEGRAU && toca(c, x, z, r)) h = c.y1;
  return h;
}
const barra = (x, z, y, alto) => caixas.some((c) => c.y1 > y + DEGRAU && c.y0 < y + alto && toca(c, x, z, RAIO));
export function anda(o, dx, dz, alto) {
  // devolve true se bateu em algo
  let bateu = false;
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / 1.5));
  for (let i = 0; i < n; i++) {
    if (!barra(o.x + dx / n, o.z, o.y, alto)) o.x += dx / n;
    else bateu = true;
    if (!barra(o.x, o.z + dz / n, o.y, alto)) o.z += dz / n;
    else bateu = true;
  }
  const L = LADO - RAIO;
  o.x = Math.max(-L, Math.min(L, o.x));
  o.z = Math.max(-L, Math.min(L, o.z));
  return bateu;
}
export function teto(x, z, y, alto) {
  let t = Infinity;
  for (const c of caixas) if (c.y0 >= y + alto - 1 && c.y0 < t && toca(c, x, z, RAIO * 0.7)) t = c.y0;
  return t;
}
const _n = new T.Vector3();
export function raioArena(o, d, max = 900) {
  // {t, n} do primeiro obstáculo
  let best = max,
    eixo = 0,
    sinal = 0;
  if (d.y < -1e-6) {
    const t = -o.y / d.y;
    if (t >= 0 && t < best) {
      best = t;
      eixo = 1;
      sinal = 1;
    }
  }
  for (const c of caixas) {
    let a = 0,
      b = best,
      e = -1,
      s = 0;
    for (let k = 0; k < 3; k++) {
      const p = k === 0 ? o.x : k === 1 ? o.y : o.z,
        v = k === 0 ? d.x : k === 1 ? d.y : d.z;
      const lo = k === 0 ? c.x0 : k === 1 ? c.y0 : c.z0,
        hi = k === 0 ? c.x1 : k === 1 ? c.y1 : c.z1;
      if (Math.abs(v) < 1e-7) {
        if (p < lo || p > hi) {
          a = 1;
          b = 0;
          break;
        }
        continue;
      }
      let t0 = (lo - p) / v,
        t1 = (hi - p) / v,
        g = -1;
      if (t0 > t1) {
        [t0, t1] = [t1, t0];
        g = 1;
      }
      if (t0 > a) {
        a = t0;
        e = k;
        s = g;
      }
      if (t1 < b) b = t1;
      if (a > b) break;
    }
    if (a <= b && e >= 0 && a < best) {
      best = a;
      eixo = e;
      sinal = s;
    }
  }
  return { t: best, bateu: best < max, n: _n.set(eixo === 0 ? sinal : 0, eixo === 1 ? sinal : 0, eixo === 2 ? sinal : 0) };
}
const _d = new T.Vector3();
export const livre = (a, b) => {
  _d.subVectors(b, a);
  const l = _d.length();
  return raioArena(a, _d.divideScalar(l || 1), l).t >= l - 0.01;
};

// ---------- caminho ----------
const chaoCel = new Float32Array(N * N); // altura andável, ou NaN
const cel = (v) => Math.max(0, Math.min(N - 1, Math.floor((v + LADO) / CEL)));
const centro = (i) => (i + 0.5) * CEL - LADO;
function montaGrade() {
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const x = centro(i),
        z = centro(j),
        h = Math.max(0, ...caixas.filter((c) => c.y1 <= RINGUE + 0.1 && toca(c, x, z, 0.1)).map((c) => c.y1));
      chaoCel[j * N + i] = caixas.some((c) => c.y1 > h + 3.4 && c.y0 < h + 14 && toca(c, x, z, RAIO + 0.5)) ? NaN : h;
    }
}
export function campo(x, z, sai = new Uint16Array(N * N)) {
  // distância de cada célula até (x,z)
  sai.fill(65535);
  const fila = new Int32Array(N * N);
  let a = 0,
    b = 0;
  let s = cel(z) * N + cel(x);
  if (Number.isNaN(chaoCel[s])) s = pertoLivre(x, z);
  sai[s] = 0;
  fila[b++] = s;
  while (a < b) {
    const c = fila[a++],
      i = c % N,
      j = (c / N) | 0;
    for (const [u, v] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const p = i + u,
        q = j + v;
      if (p < 0 || q < 0 || p >= N || q >= N) continue;
      const k = q * N + p;
      if (sai[k] !== 65535 || Number.isNaN(chaoCel[k]) || chaoCel[c] - chaoCel[k] > 3.5) continue; // subir só por degrau
      sai[k] = sai[c] + 1;
      fila[b++] = k;
    }
  }
  return sai;
}
function pertoLivre(x, z) {
  let m = 1e9,
    s = 0;
  for (let k = 0; k < N * N; k++)
    if (!Number.isNaN(chaoCel[k])) {
      const d = (centro(k % N) - x) ** 2 + (centro((k / N) | 0) - z) ** 2;
      if (d < m) {
        m = d;
        s = k;
      }
    }
  return s;
}
export function rumo(f, x, z, sai) {
  // direção para descer o campo
  const i = cel(x),
    j = cel(z);
  let m = f[j * N + i],
    p = i,
    q = j;
  for (let v = -1; v <= 1; v++)
    for (let u = -1; u <= 1; u++) {
      const a = i + u,
        b = j + v;
      if (a < 0 || b < 0 || a >= N || b >= N) continue;
      if (u && v && (f[j * N + a] === 65535 || f[b * N + i] === 65535)) continue;
      const k = f[b * N + a] + (u && v ? 0.4 : 0);
      if (k < m) {
        m = k;
        p = a;
        q = b;
      }
    }
  sai.x = centro(p) - x;
  sai.z = centro(q) - z;
  const l = Math.hypot(sai.x, sai.z);
  if (l > 0.01) {
    sai.x /= l;
    sai.z /= l;
  }
  return sai;
}
export function pontoLivre(longeDe = [], min = 110) {
  // lugar para nascer
  let melhor = null,
    md = -1;
  for (let t = 0; t < 40; t++) {
    const k = (Math.random() * N * N) | 0;
    if (chaoCel[k] !== 0) continue;
    const x = centro(k % N),
      z = centro((k / N) | 0),
      d = Math.min(999, ...longeDe.map((p) => Math.hypot(p.x - x, p.z - z)));
    if (barra(x, z, 0, 15)) continue;
    if (d > min) return { x, z };
    if (d > md) {
      md = d;
      melhor = { x, z };
    }
  }
  return melhor || { x: 0, z: 90 };
}
