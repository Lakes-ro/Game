// Armas: números de jogo e modelos 3D simples (cano aponta para +z, punho na origem).
import * as T from "three";
export const ARMAS = {
  fuzil: {
    nome: "Fuzil",
    dano: 15,
    cad: 7,
    pente: 30,
    recarga: 100,
    abre: 0.013,
    coice: 0.0075,
    zoom: 1.6,
    longe: 420,
    bala: 1,
    sp: 2.4,
    som: [1100, 0.34, 190],
    apoio: 5.2,
    cano: 9.6,
    ideal: 90,
  },
  sub: {
    nome: "Submetralhadora",
    dano: 10,
    cad: 4.5,
    pente: 34,
    recarga: 84,
    abre: 0.026,
    coice: 0.0045,
    zoom: 1.35,
    longe: 260,
    bala: 1,
    sp: 1.7,
    som: [1700, 0.24, 240],
    apoio: 3.6,
    cano: 6,
    ideal: 55,
  },
  escopeta: {
    nome: "Escopeta",
    dano: 9,
    cad: 46,
    pente: 7,
    recarga: 120,
    abre: 0.062,
    coice: 0.035,
    zoom: 1.25,
    longe: 130,
    bala: 9,
    sp: 1.8,
    som: [620, 0.6, 110],
    apoio: 5,
    cano: 10,
    ideal: 30,
  },
  precisao: {
    nome: "Precisão",
    dano: 82,
    cad: 74,
    pente: 5,
    recarga: 140,
    abre: 0.03,
    abreMira: 0.0006,
    coice: 0.03,
    zoom: 4.6,
    longe: 900,
    bala: 1,
    sp: 16,
    som: [800, 0.62, 90],
    apoio: 5.4,
    cano: 13,
    ideal: 140,
  },
  pistola: {
    nome: "Pistola",
    dano: 20,
    cad: 13,
    pente: 14,
    recarga: 64,
    abre: 0.014,
    coice: 0.012,
    zoom: 1.4,
    longe: 260,
    bala: 1,
    sp: 3,
    som: [1500, 0.3, 210],
    apoio: 0.2,
    cano: 3.6,
    ideal: 60,
  },
};
export const PRINCIPAIS = ["fuzil", "sub", "escopeta", "precisao"];
const preto = new T.MeshStandardMaterial({ color: 0x1b1e22, roughness: 0.42, metalness: 0.65 }),
  cinza = new T.MeshStandardMaterial({ color: 0x4a5058, roughness: 0.35, metalness: 0.85 }),
  pol = new T.MeshStandardMaterial({ color: 0x2c3036, roughness: 0.8 }),
  mad = new T.MeshStandardMaterial({ color: 0x6d4424, roughness: 0.6 }),
  verde = new T.MeshStandardMaterial({ color: 0x46503a, roughness: 0.75 });
const lente = new T.MeshStandardMaterial({ color: 0x0c2a4a, roughness: 0.05, metalness: 0.9 });
export function modelo(tipo) {
  const g = new T.Group();
  const cx = (m, w, h, d, x, y, z, rx = 0) => {
    const o = new T.Mesh(new T.BoxGeometry(w, h, d), m);
    o.position.set(x, y, z);
    o.rotation.x = rx;
    g.add(o);
    return o;
  };
  const cl = (m, r, l, y, z, r2 = r) => {
    const o = new T.Mesh(new T.CylinderGeometry(r2, r, l, 14).rotateX(Math.PI / 2), m);
    o.position.set(0, y, z);
    g.add(o);
    return o;
  };
  if (tipo === "pistola") {
    cx(cinza, 0.42, 0.55, 3, 0, 0.75, 1.25);
    cx(preto, 0.38, 0.3, 2.7, 0, 0.38, 1.1);
    cx(pol, 0.42, 1.5, 0.75, 0, -0.35, 0.05, 0.22);
    cl(preto, 0.13, 0.5, 0.78, 2.9);
    cx(preto, 0.1, 0.18, 0.14, 0, 1.1, 2.55);
    cx(preto, 0.28, 0.18, 0.14, 0, 1.1, -0.1);
  } else if (tipo === "sub") {
    cx(preto, 0.62, 1.05, 4.2, 0, 0.85, 1.2);
    cx(pol, 0.5, 1.45, 0.75, 0, -0.35, 0.05, 0.25);
    cx(preto, 0.42, 2.7, 0.7, 0, -0.75, 2.05, -0.12);
    cl(cinza, 0.16, 2.3, 0.95, 4.4);
    cl(preto, 0.27, 1, 0.95, 5.5);
    cx(pol, 0.4, 0.3, 2.6, 0, 1.0, -2.1);
    cx(pol, 0.45, 1.5, 0.4, 0, 0.5, -3.3);
    cx(preto, 0.36, 0.5, 0.9, 0, 1.6, 1.3);
    cx(lente, 0.26, 0.34, 0.06, 0, 1.62, 0.83);
  } else if (tipo === "escopeta") {
    cx(preto, 0.62, 1.1, 3.6, 0, 0.8, 0.9);
    cl(cinza, 0.24, 7.4, 1.1, 6.2);
    cl(preto, 0.22, 6.2, 0.55, 5.6);
    const b = cl(mad, 0.42, 2.7, 0.55, 5.2);
    b.scale.x = 0.9;
    cx(mad, 0.55, 1.4, 0.85, 0, -0.25, -0.35, 0.6);
    cx(mad, 0.55, 1.15, 3.4, 0, 0.1, -2.6, -0.14);
    cx(pol, 0.56, 1.4, 0.3, 0, -0.1, -4.3, -0.1);
  } else if (tipo === "precisao") {
    cx(verde, 0.62, 0.95, 6.4, 0, 0.6, 1.9);
    cx(verde, 0.55, 1.4, 0.8, 0, -0.25, -0.2, 0.4);
    cx(verde, 0.56, 1.3, 3.6, 0, 0.25, -2.9, -0.06);
    cx(pol, 0.58, 1.6, 0.3, 0, 0.15, -4.8);
    cl(cinza, 0.19, 8.4, 1, 8.6, 0.16);
    cl(preto, 0.3, 1.1, 1, 12.6);
    cl(preto, 0.32, 3.4, 1.95, 1.7);
    cl(preto, 0.5, 0.9, 1.95, 3.7, 0.36);
    cl(preto, 0.42, 0.7, 1.95, -0.2);
    cl(lente, 0.44, 0.05, 1.95, 4.17);
    cx(preto, 0.3, 0.5, 0.35, 0, 1.45, 0.9);
    cx(preto, 0.3, 0.5, 0.35, 0, 1.45, 2.6);
    cx(preto, 0.42, 1.2, 1.1, 0, -0.2, 2.1);
  } else {
    cx(preto, 0.6, 1.1, 4, 0, 0.8, 1.2);
    cx(pol, 0.48, 1.45, 0.75, 0, -0.35, 0, 0.3);
    cx(preto, 0.42, 2.2, 1, 0, -0.55, 2.2, -0.22);
    cx(pol, 0.66, 0.85, 3.4, 0, 0.95, 4.9);
    cl(cinza, 0.17, 3, 1, 7.9);
    cl(preto, 0.26, 0.9, 1, 9.3);
    cx(pol, 0.5, 0.45, 2.2, 0, 0.95, -1.8);
    cx(pol, 0.55, 1.7, 1.1, 0, 0.45, -3.3, -0.05);
    cx(preto, 0.3, 0.16, 5.6, 0, 1.43, 2.6);
    cx(preto, 0.42, 0.62, 1.2, 0, 1.8, 1.3);
    cx(lente, 0.3, 0.4, 0.05, 0, 1.82, 0.68);
    cx(preto, 0.12, 0.6, 0.14, 0, 1.75, 6.3);
  }
  g.traverse((o) => {
    if (o.isMesh) o.castShadow = true;
  });
  return g;
}
