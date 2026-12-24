// Faíscas, sangue, riscos de bala, furos, clarões e explosões. Faíscas e sangue vieram do jogo de luta.
import * as T from "three";
const tela = (n, f) => {
  const c = document.createElement("canvas");
  c.width = c.height = n;
  f(c.getContext("2d"));
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
};
const V = new T.Vector3(),
  Q = new T.Quaternion(),
  M4 = new T.Matrix4(),
  S = new T.Vector3(),
  Z = new T.Vector3(0, 0, 1),
  cor = new T.Color();
export function criaEfeitos(cena) {
  const brilho = tela(128, (g) => {
    const k = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    k.addColorStop(0, "rgba(255,255,255,1)");
    k.addColorStop(0.16, "rgba(255,236,190,.85)");
    k.addColorStop(0.45, "rgba(255,160,60,.22)");
    k.addColorStop(1, "rgba(255,110,30,0)");
    g.fillStyle = k;
    g.fillRect(0, 0, 128, 128);
  });
  const fumaca = tela(64, (g) => {
    const k = g.createRadialGradient(32, 32, 2, 32, 32, 32);
    k.addColorStop(0, "rgba(255,255,255,.8)");
    k.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = k;
    g.fillRect(0, 0, 64, 64);
  });
  const pinga = tela(128, (g) => {
    g.fillStyle = "#fff";
    g.beginPath();
    g.arc(64, 64, 26, 0, 7);
    g.fill();
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * 6.28,
        r = 26 + Math.random() * 30;
      g.beginPath();
      g.ellipse(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 2 + Math.random() * 6, 2 + Math.random() * 4, a, 0, 7);
      g.fill();
    }
  });
  const furoT = tela(64, (g) => {
    const k = g.createRadialGradient(32, 32, 3, 32, 32, 30);
    k.addColorStop(0, "rgba(0,0,0,1)");
    k.addColorStop(0.26, "rgba(15,13,12,.95)");
    k.addColorStop(0.36, "rgba(150,145,135,.6)");
    k.addColorStop(1, "rgba(120,115,105,0)");
    g.fillStyle = k;
    g.fillRect(0, 0, 64, 64);
  });

  const pontos = (n, mat) => {
    const p = new Float32Array(n * 3).fill(-999),
      v = new Float32Array(n * 3),
      t = new Float32Array(n),
      g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(p, 3));
    const o = new T.Points(g, mat);
    o.frustumCulled = false;
    cena.add(o);
    return { n, p, v, t, g, i: 0 };
  };
  const fa = pontos(
    240,
    new T.PointsMaterial({ map: brilho, size: 0.95, transparent: true, depthWrite: false, blending: T.AdditiveBlending, color: 0xffd9a0 }),
  );
  const po = pontos(
    160,
    new T.PointsMaterial({ map: fumaca, size: 2.2, transparent: true, depthWrite: false, color: 0xb9b2a6, opacity: 0.5 }),
  );
  const sa = pontos(
    220,
    new T.PointsMaterial({
      map: tela(64, (g) => {
        g.fillStyle = "#fff";
        g.beginPath();
        g.arc(32, 32, 22, 0, 7);
        g.fill();
      }),
      color: 0x7a0508,
      size: 0.42,
      transparent: true,
      alphaTest: 0.3,
    }),
  );
  const poe = (l, x, y, z, vx, vy, vz, t) => {
    const i = l.i++ % l.n;
    l.p.set([x, y, z], i * 3);
    l.v.set([vx, vy, vz], i * 3);
    l.t[i] = t;
  };

  const instancia = (geo, mat, n) => {
    const m = new T.InstancedMesh(geo, mat, n);
    m.count = 0;
    m.frustumCulled = false;
    cena.add(m);
    return { m, n, i: 0 };
  };
  const plano = new T.PlaneGeometry(1, 1);
  const manchas = instancia(
    plano,
    new T.MeshStandardMaterial({
      map: pinga,
      color: 0x5c0608,
      transparent: true,
      depthWrite: false,
      roughness: 0.35,
      polygonOffset: true,
      polygonOffsetFactor: -4,
    }),
    120,
  );
  const furos = instancia(
    plano,
    new T.MeshBasicMaterial({ map: furoT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }),
    90,
  );
  const cola = (l, x, y, z, n, s) => {
    const k = l.i++ % l.n;
    Q.setFromUnitVectors(Z, n);
    l.m.setMatrixAt(
      k,
      M4.compose(
        V.set(x, y, z).addScaledVector(n, 0.03 + (k % 40) * 0.0008),
        Q.multiply(new T.Quaternion().setFromAxisAngle(Z, Math.random() * 6.28)),
        S.set(s, s, 1),
      ),
    );
    l.m.count = Math.min(l.n, l.i);
    l.m.instanceMatrix.needsUpdate = true;
  };

  // riscos das balas
  const NR = 48,
    risco = new T.InstancedMesh(
      new T.BoxGeometry(0.11, 0.11, 1),
      new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false }),
      NR,
    );
  risco.frustumCulled = false;
  cena.add(risco);
  const rs = Array.from({ length: NR }, () => ({ v: 0, a: new T.Vector3(), d: new T.Vector3(), l: 0, x: 0 }));
  let ri = 0;
  for (let i = 0; i < NR; i++) {
    risco.setMatrixAt(i, M4.makeScale(0, 0, 0));
    risco.setColorAt(i, cor.set(0xffe0a0));
  }

  const sprites = Array.from({ length: 14 }, () => {
    const s = new T.Sprite(new T.SpriteMaterial({ map: brilho, blending: T.AdditiveBlending, depthWrite: false, opacity: 0, fog: false }));
    s.visible = false;
    cena.add(s);
    return { s, v: 0, k: 0.6, c: 1 };
  });
  let si = 0;
  const clarao = (p, tam, k = 0.55, cresce = 1) => {
    const o = sprites[si++ % sprites.length];
    o.s.position.copy(p);
    o.s.scale.setScalar(tam);
    o.s.material.rotation = Math.random() * 6;
    o.v = 1;
    o.k = k;
    o.c = cresce;
    o.s.visible = true;
  };
  const luz = new T.PointLight(0xffb060, 0, 90, 1.6);
  cena.add(luz); // uma só luz, sempre ligada, para não recompilar materiais

  return {
    tiro(p) {
      clarao(p, 4.2 + Math.random() * 2.2, 0.5);
      luz.position.copy(p);
      luz.intensity = 260;
    },
    risco(a, b, c = 0xffe0a0) {
      const r = rs[ri % NR];
      r.a.copy(a);
      r.d.subVectors(b, a);
      r.l = r.d.length();
      r.d.divideScalar(r.l || 1);
      r.x = 0;
      r.v = r.l > 6 ? 1 : 0;
      risco.setColorAt(ri++ % NR, cor.set(c));
      risco.instanceColor.needsUpdate = true;
    },
    parede(p, n) {
      for (let i = 0; i < 5; i++)
        poe(
          fa,
          p.x,
          p.y,
          p.z,
          n.x * 0.4 + (Math.random() - 0.5) * 0.6,
          n.y * 0.4 + Math.random() * 0.4,
          n.z * 0.4 + (Math.random() - 0.5) * 0.6,
          8 + Math.random() * 10,
        );
      for (let i = 0; i < 2; i++)
        poe(
          po,
          p.x,
          p.y,
          p.z,
          n.x * 0.1 + (Math.random() - 0.5) * 0.08,
          0.05 + Math.random() * 0.06,
          n.z * 0.1 + (Math.random() - 0.5) * 0.08,
          24,
        );
      cola(furos, p.x, p.y, p.z, n, 0.85 + Math.random() * 0.4);
    },
    impacto(p, k = 1) {
      for (let i = 0; i < 6 + k * 6; i++) {
        const a = Math.random() * 6.28,
          r = 0.1 + Math.random() * 0.4;
        poe(fa, p.x, p.y, p.z, Math.cos(a) * r, 0.1 + Math.random() * 0.4, Math.sin(a) * r, 12 + Math.random() * 14);
      }
      clarao(p, 3 + k * 2, 0.6);
    },
    sangra(p, d, n) {
      for (let i = 0; i < n; i++)
        poe(
          sa,
          p.x,
          p.y,
          p.z,
          d.x * Math.random() * 0.55 + (Math.random() - 0.5) * 0.25,
          0.02 + Math.random() * 0.26,
          d.z * Math.random() * 0.55 + (Math.random() - 0.5) * 0.25,
          200,
        );
    },
    explode(p) {
      clarao(p, 52, 0.84, 1.03);
      clarao(p, 30, 0.88, 1.05);
      luz.position.copy(p).y += 4;
      luz.intensity = 2600;
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * 6.28,
          r = 0.3 + Math.random() * 1.3;
        poe(fa, p.x, p.y + 1, p.z, Math.cos(a) * r, 0.2 + Math.random() * 1.2, Math.sin(a) * r, 24 + Math.random() * 26);
      }
      for (let i = 0; i < 44; i++)
        poe(
          po,
          p.x + (Math.random() - 0.5) * 12,
          p.y + Math.random() * 8,
          p.z + (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 0.4,
          0.08 + Math.random() * 0.25,
          (Math.random() - 0.5) * 0.4,
          50 + Math.random() * 40,
        );
    },
    limpa() {
      manchas.i = furos.i = manchas.m.count = furos.m.count = 0;
      for (const l of [fa, po, sa]) {
        l.t.fill(0);
        l.p.fill(-999);
        l.g.attributes.position.needsUpdate = true;
      }
    },
    passo(chaoEm) {
      for (const [l, g] of [
        [fa, 0.026],
        [sa, 0.022],
        [po, -0.0005],
      ]) {
        for (let i = 0; i < l.n; i++) {
          if (l.t[i] <= 0) continue;
          const k = i * 3;
          l.v[k + 1] -= g;
          l.p[k] += l.v[k];
          l.p[k + 1] += l.v[k + 1];
          l.p[k + 2] += l.v[k + 2];
          if (l === sa) {
            const h = chaoEm(l.p[k], l.p[k + 2], l.p[k + 1] + 1);
            if (l.p[k + 1] < h + 0.05) {
              if (i % 2) cola(manchas, l.p[k], h, l.p[k + 2], V.set(0, 1, 0).clone(), 0.7 + Math.random() * 1.6);
              l.t[i] = 0;
            }
          } else if (l.p[k + 1] < 0.05) l.p[k + 1] = 0.05;
          if (l.t[i] > 0) l.t[i]--;
          if (l.t[i] <= 0) l.p[k + 1] = -999;
        }
        l.g.attributes.position.needsUpdate = true;
      }
      for (const o of sprites)
        if (o.v > 0) {
          o.v *= o.k;
          o.s.material.opacity = o.v;
          o.s.scale.multiplyScalar(o.c);
          if (o.v < 0.03) {
            o.v = 0;
            o.s.visible = false;
          }
        }
      luz.intensity = luz.intensity < 2 ? 0 : luz.intensity * 0.68;
      for (let i = 0; i < NR; i++) {
        const r = rs[i];
        if (!r.v) continue;
        r.x += 32;
        const a = Math.min(r.l, Math.max(0, r.x - 34)),
          b = Math.min(r.l, r.x);
        if (a >= r.l) {
          r.v = 0;
          risco.setMatrixAt(i, M4.makeScale(0, 0, 0));
        } else
          risco.setMatrixAt(
            i,
            M4.compose(V.copy(r.a).addScaledVector(r.d, (a + b) / 2), Q.setFromUnitVectors(Z, r.d), S.set(1, 1, Math.max(0.1, b - a))),
          );
      }
      risco.instanceMatrix.needsUpdate = true;
    },
  };
}
