// Versões leves da malha para personagens distantes: agrupa vértices vizinhos e troca só a lista de triângulos.
import { BufferAttribute } from "three";
export function preparaLod(lut) {
  const cab = lut.J.at(-1) && lut.bones.findIndex((b) => b.name === "head");
  for (const m of lut.meshes) {
    const g = m.geometry;
    if (g.userData.lod || !g.index) continue;
    const cheio = g.index.array,
      n = cheio.length,
      p = g.attributes.position.array,
      si = g.attributes.skinIndex.array;
    if (n < 2400) {
      g.userData.lod = [
        [0, n],
        [0, n],
      ];
      continue;
    }
    const mapa = new Map(),
      rep = new Int32Array(p.length / 3).fill(-1),
      leve = [];
    const de = (v) => {
      if (rep[v] >= 0) return rep[v];
      const c = si[v * 4] === cab ? 0.13 : 0.4,
        k = `${si[v * 4]},${Math.round(p[v * 3] / c)},${Math.round(p[v * 3 + 1] / c)},${Math.round(p[v * 3 + 2] / c)}`;
      if (!mapa.has(k)) mapa.set(k, v);
      return (rep[v] = mapa.get(k));
    };
    for (let i = 0; i < n; i += 3) {
      const a = de(cheio[i]),
        b = de(cheio[i + 1]),
        c = de(cheio[i + 2]);
      if (a !== b && b !== c && a !== c) leve.push(a, b, c);
    }
    const tudo = new cheio.constructor(n + leve.length);
    tudo.set(cheio);
    tudo.set(leve, n);
    g.setIndex(new BufferAttribute(tudo, 1));
    g.userData.lod = [
      [0, n],
      [n, leve.length],
    ];
    g.setDrawRange(0, n);
  }
  lut.nivelLod = 0;
}
export function usaLod(lut, k) {
  if (lut.nivelLod === k) return;
  lut.nivelLod = k;
  for (const m of lut.meshes) {
    const l = m.geometry.userData.lod;
    if (l) m.geometry.setDrawRange(...l[k]);
    if (m.userData.camada) m.visible = !k;
  }
}
