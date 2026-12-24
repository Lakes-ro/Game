import {
  FrontSide,
  DoubleSide,
  RepeatWrapping,
  LinearFilter,
  LinearMipmapLinearFilter,
  NoColorSpace,
  SRGBColorSpace,
  Quaternion,
  Vector3,
  Matrix4,
  Euler,
  Group,
  Color,
  BufferAttribute,
  BufferGeometry,
  Mesh,
  SkinnedMesh,
  Bone,
  DataTexture,
  Skeleton,
  CapsuleGeometry,
  CylinderGeometry,
  CatmullRomCurve3,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  TextureLoader,
} from "three";
import { inflateSync } from "fflate";
var RECURSOS = window.RECURSOS;
var meta = RECURSOS.meta;
var escalaQ = meta.q;
var NV = meta.nb;
// Os dois jogos usam os mesmos dados: quem abrir primeiro descompacta e guarda para o outro.
var buffer = RECURSOS._buf || (RECURSOS._buf = (() => {
  let n = atob(RECURSOS.bin),
    e = new Uint8Array(n.length);
  for (let t = 0; t < n.length; t++) e[t] = n.charCodeAt(t);
  RECURSOS.bin = "";
  return inflateSync(e).buffer;
})());
var TIPOS_ARRAY = {
  int16: Int16Array,
  uint16: Uint16Array,
  uint8: Uint8Array,
  float32: Float32Array,
};
var temArr = (n) => n in meta.arr;
var arr = (n) => {
  let [e, t, i] = meta.arr[n];
  return new TIPOS_ARRAY[e](buffer, t, i);
};
var limita = (n, e, t) => Math.min(t, Math.max(e, n));
var mistura = (n, e, t) => n + (e - n) * t;
var suave = (n, e, t) => {
  let i = limita((t - n) / (e - n), 0, 1);
  return i * i * (3 - 2 * i);
};
var BASE = Float32Array.from(arr("base"), (n) => n * escalaQ);
var N_BASE = BASE.length / 3;
var VERT_DE_UV = arr("body.v");
var INDICE = arr("body.i");
var UV = Float32Array.from(arr("body.uv"), (n) => n / 65535);
var PELE_OSSO = arr("skin.i");
var PELE_PESO = arr("skin.w");
var TRI = new Uint16Array(INDICE.length);
for (let n = 0; n < INDICE.length; n++) TRI[n] = VERT_DE_UV[INDICE[n]];
var cacheAlvos = {};
function alvo(n) {
  if (cacheAlvos[n]) return cacheAlvos[n];
  if (!temArr("t." + n + ".i")) return null;
  let e = arr("t." + n + ".i"),
    t = arr("t." + n + ".d"),
    i = e.length,
    s = new Uint16Array(i),
    r = new Float32Array(i * 3);
  for (let a = 0, o = 0; a < i; a++) {
    o += e[a];
    s[a] = o;
  }
  for (let a = 0; a < 3; a++)
    for (let o = 0, l = 0; o < i; o++) {
      l = ((l + t[a * i + o]) << 16) >> 16;
      r[o * 3 + a] = l * escalaQ;
    }
  return (cacheAlvos[n] = {
    idx: s,
    d: r,
  });
}
function aplicaAlvo(n, e, t) {
  if (Math.abs(t) < 1e-4) return;
  let i = alvo(e);
  if (!i) return;
  let { idx: s, d: r } = i;
  for (let a = 0; a < s.length; a++) {
    let o = s[a] * 3;
    n[o] += r[a * 3] * t;
    n[o + 1] += r[a * 3 + 1] * t;
    n[o + 2] += r[a * 3 + 2] * t;
  }
}
var OSSOS = meta.bones;
var OSSO_ID = {};
OSSOS.forEach((n, e) => {
  OSSO_ID[n.n] = e;
});
var juntas = (n) =>
  OSSOS.map((e) => {
    let t = new Vector3();
    e.h.forEach((i) => {
      t.x += n[i * 3];
      t.y += n[i * 3 + 1];
      t.z += n[i * 3 + 2];
    });
    return t.divideScalar(e.h.length);
  });
var JUNTAS_BASE = juntas(BASE);
var junta = (n) => JUNTAS_BASE[OSSO_ID[n]];
function pesosDe(n) {
  let e = new Set(n.map((i) => OSSO_ID[i])),
    t = new Float32Array(NV);
  for (let i = 0; i < NV; i++) for (let s = 0; s < 4; s++) e.has(PELE_OSSO[i * 4 + s]) && (t[i] += PELE_PESO[i * 4 + s] / 255);
  return t;
}
var dedosDe = (n) => OSSOS.map((e) => e.n).filter((e) => /^(index|middle|ring|pinky|thumb)/.test(e) && e.endsWith(n));
var PESO = {
  arm: pesosDe(["upperarm_l", "lowerarm_l", "hand_l", ...dedosDe("_l"), "upperarm_r", "lowerarm_r", "hand_r", ...dedosDe("_r")]),
  hand: pesosDe(["hand_l", "hand_r", ...dedosDe("_l"), ...dedosDe("_r")]),
  finger: pesosDe([...dedosDe("_l"), ...dedosDe("_r")]),
  head: pesosDe(["head"]),
  neck: pesosDe(["neck_01", "head"]),
  leg: pesosDe(["thigh_l", "calf_l", "foot_l", "ball_l", "thigh_r", "calf_r", "foot_r", "ball_r"]),
  foot: pesosDe(["foot_l", "ball_l", "foot_r", "ball_r"]),
  clav: pesosDe([
    "clavicle_l",
    "upperarm_l",
    "lowerarm_l",
    "hand_l",
    ...dedosDe("_l"),
    "clavicle_r",
    "upperarm_r",
    "lowerarm_r",
    "hand_r",
    ...dedosDe("_r"),
  ]),
};
var VIZINHOS = (() => {
  let n = Array.from(
    {
      length: NV,
    },
    () => new Set(),
  );
  for (let s = 0; s < TRI.length; s += 3) {
    let r = TRI[s],
      a = TRI[s + 1],
      o = TRI[s + 2];
    n[r].add(a).add(o);
    n[a].add(r).add(o);
    n[o].add(r).add(a);
  }
  let e = new Uint32Array(NV + 1),
    t = 0;
  n.forEach((s, r) => {
    e[r] = t;
    t += s.size;
  });
  e[NV] = t;
  let i = new Uint16Array(t);
  t = 0;
  n.forEach((s) =>
    s.forEach((r) => {
      i[t++] = r;
    }),
  );
  return {
    start: e,
    list: i,
  };
})();
function normais(n, e, t) {
  let i = new Float32Array(t * 3);
  for (let s = 0; s < e.length; s += 3) {
    let r = e[s] * 3,
      a = e[s + 1] * 3,
      o = e[s + 2] * 3,
      l = n[a] - n[r],
      c = n[a + 1] - n[r + 1],
      h = n[a + 2] - n[r + 2],
      u = n[o] - n[r],
      d = n[o + 1] - n[r + 1],
      f = n[o + 2] - n[r + 2],
      p = c * f - h * d,
      v = h * u - l * f,
      m = l * d - c * u;
    for (let g of [r, a, o]) {
      i[g] += p;
      i[g + 1] += v;
      i[g + 2] += m;
    }
  }
  for (let s = 0; s < i.length; s += 3) {
    let r = Math.hypot(i[s], i[s + 1], i[s + 2]) || 1;
    i[s] /= r;
    i[s + 1] /= r;
    i[s + 2] /= r;
  }
  return i;
}
var NORMAIS_BASE = normais(BASE, TRI, NV);
var REF = {
  crotch: junta("thigh_l").y - 0.75,
  neck: junta("neck_01").y - 0.35,
  knee: junta("calf_l").y,
  ankle: junta("foot_l").y,
  sole: -8.17,
  waist: 1.9,
};
var PELOS = (() => {
  let n = new Float32Array(NV),
    e = new Float32Array(NV);
  for (let t = 0; t < NV; t++) {
    let i = Math.abs(BASE[t * 3]),
      s = BASE[t * 3 + 1],
      r = BASE[t * 3 + 2],
      a = i < 0.3 ? 6.83 : 6.62 + (i - 0.3) * 1.25,
      o = (Math.hypot(i / 0.33, (s - 6.6) / 0.13) - 1) * 0.12;
    n[t] = PESO.head[t] > 0.35 ? Math.min(a - s, o, r - 0.3, s - 6.02 + (r - 1) * 0.25, 1.72 - Math.abs(r)) : -1;
    let l = r > 0.25 ? 7.45 + (r - 0.25) * 0.62 : mistura(6.62, 7.45, suave(-0.35, 0.25, r));
    e[t] = PESO.head[t] > 0.5 ? s - l : -1;
  }
  return {
    beard: n,
    scalp: e,
  };
})();
var FAIXAS_ALTURA = [
  ["sola", -8.17],
  ["foot_l", 0],
  ["calf_l", 0],
  ["thigh_l", -0.75],
  ["spine_02", 0],
  ["neck_01", -0.35],
  ["head", 0],
];
var alturaFaixa = (n, e, [t, i]) => (t === "sola" ? e : n[OSSO_ID[t]].y + i);
var ALTURAS_BASE = FAIXAS_ALTURA.map((n) => alturaFaixa(JUNTAS_BASE, -8.17, n));
function zonasDoCorpo(n, e, t) {
  let i = FAIXAS_ALTURA.map((x) => alturaFaixa(e, t, x)),
    s = new Float32Array(NV * 3),
    r = new Float32Array(NV),
    a = new Float32Array(NV),
    o = e[OSSO_ID.upperarm_l],
    l = e[OSSO_ID.lowerarm_l],
    c = e[OSSO_ID.hand_l],
    h = JUNTAS_BASE[OSSO_ID.upperarm_l].x / o.x,
    u = e[OSSO_ID.spine_02].z - JUNTAS_BASE[OSSO_ID.spine_02].z,
    d = o.distanceTo(l),
    f = l.distanceTo(c),
    p = l.clone().sub(o).normalize(),
    v = c.clone().sub(l).normalize(),
    m = new Vector3(),
    g = new Vector3(),
    M = BRACO / (d + f);
  for (let x = 0; x < NV; x++) {
    let w = Math.abs(n[x * 3]),
      T = n[x * 3 + 1],
      _ = n[x * 3 + 2],
      b = 0;
    for (; b < i.length - 2 && T > i[b + 1];) b++;
    let P = ALTURAS_BASE[b] + ((T - i[b]) / (i[b + 1] - i[b])) * (ALTURAS_BASE[b + 1] - ALTURAS_BASE[b]);
    s[x * 3] = n[x * 3] * h;
    s[x * 3 + 1] = P;
    s[x * 3 + 2] = _ - u;
    m.set(w, T, _);
    let R = g.copy(m).sub(o).dot(p),
      I = g.copy(m).sub(l).dot(v),
      F = (I > 0 ? d + I : Math.min(R, d)) * M,
      B = (w - o.x) * h - Math.max(0, 4.45 - P) * 3;
    r[x] = mistura(B, F, suave(0.25, 0.75, PESO.arm[x]));
    let C = Math.max(0, REF.neck + 0.25 - P);
    a[x] = P > REF.neck + 0.75 ? -1 : Math.hypot(w * h * 1.05, _ - u > 0.1 ? C : C * 1.9);
  }
  let y = r.slice();
  for (let x = 0; x < 7; x++) {
    for (let w = 0; w < NV; w++)
      if (Math.abs(r[w]) < 1.1) {
        let T = 0,
          _ = VIZINHOS.start[w],
          b = VIZINHOS.start[w + 1];
        for (let P = _; P < b; P++) T += Math.max(-1.6, r[VIZINHOS.list[P]]);
        y[w] = mistura(r[w], T / (b - _), 0.6);
      }
    r.set(y);
  }
  return {
    C: s,
    arm: r,
    neck: a,
  };
}
var zonaAtual = null;
var canonico = BASE;
var BRACO = junta("upperarm_l").distanceTo(junta("lowerarm_l")) + junta("lowerarm_l").distanceTo(junta("hand_l"));
PESO.corpo = Float32Array.from(PESO.head, (n, e) => (1 - n) * (1 - PESO.hand[e]) * (1 - PESO.foot[e]) * (1 - PESO.neck[e] * 0.5));
function alisa(n, e, t) {
  let i =
      e ||
      Uint16Array.from(
        {
          length: NV,
        },
        (r, a) => a,
      ),
    s = new Float32Array(i.length * 3);
  for (let r = 0; r < t; r++) {
    for (let a = 0; a < i.length; a++) {
      let o = i[a],
        l = VIZINHOS.start[o],
        c = VIZINHOS.start[o + 1],
        h = 0,
        u = 0,
        d = 0;
      for (let p = l; p < c; p++) {
        let v = VIZINHOS.list[p] * 3;
        h += n[v];
        u += n[v + 1];
        d += n[v + 2];
      }
      let f = c - l;
      s[a * 3] = h / f;
      s[a * 3 + 1] = u / f;
      s[a * 3 + 2] = d / f;
    }
    for (let a = 0; a < i.length; a++) {
      let o = i[a] * 3;
      for (let l = 0; l < 3; l++) n[o + l] = mistura(n[o + l], s[a * 3 + l], 0.7);
    }
  }
}
var regiaoPeito = (n) => {
  let e = new Set();
  for (let t = 0; t < VERT_DE_UV.length; t++) {
    let i = UV[t * 2],
      s = 1 - UV[t * 2 + 1];
    (Math.hypot(i - 0.322, s - 0.302) < n || Math.hypot(i - 0.436, s - 0.302) < n) && e.add(VERT_DE_UV[t]);
  }
  return Uint16Array.from(e);
};
var PEITO_P = regiaoPeito(0.03);
var PEITO_G = regiaoPeito(0.07);
var PESO_PEITO = Float32Array.from(
  {
    length: NV,
  },
  () => 1,
);
for (let n = 0; n < VERT_DE_UV.length; n++) {
  let e = UV[n * 2],
    t = 1 - UV[n * 2 + 1],
    i = Math.min(Math.hypot(e - 0.322, t - 0.302), Math.hypot(e - 0.436, t - 0.302));
  PESO_PEITO[VERT_DE_UV[n]] = suave(0.05, 0.1, i);
}
var VIRILHA = Uint8Array.from(
  {
    length: NV,
  },
  (n, e) =>
    Math.abs(BASE[e * 3]) < 0.95 && BASE[e * 3 + 1] > REF.crotch - 0.7 && BASE[e * 3 + 1] < REF.crotch + 1.25 && PESO.arm[e] < 0.3 ? 1 : 0,
);
var VIRILHA_IDX = Uint16Array.from([...VIRILHA.keys()].filter((n) => VIRILHA[n]));
var carregador = new TextureLoader();
var cacheTex = {};
function textura(n, e = true) {
  if (!RECURSOS.img[n]) return null;
  if (!cacheTex[n]) {
    let t = carregador.load(RECURSOS.img[n]);
    t.colorSpace = e ? SRGBColorSpace : NoColorSpace;
    t.anisotropy = 8;
    cacheTex[n] = t;
  }
  return cacheTex[n];
}
function ruido(n, e, t, i) {
  let s = e,
    r = () => (s = (s * 16807) % 2147483647) / 2147483647,
    a = new Float32Array(n * n);
  for (let o = 0, l = i, c = 1; o < t; o++, l *= 2, c *= 0.5) {
    let h = Float32Array.from(
      {
        length: l * l,
      },
      r,
    );
    for (let u = 0; u < n; u++)
      for (let d = 0; d < n; d++) {
        let f = (d / n) * l,
          p = (u / n) * l,
          v = f | 0,
          m = p | 0,
          g = suave(0, 1, f - v),
          M = suave(0, 1, p - m),
          y = (v + 1) % l,
          x = (m + 1) % l;
        a[u * n + d] += c * mistura(mistura(h[m * l + v], h[m * l + y], g), mistura(h[x * l + v], h[x * l + y], g), M);
      }
  }
  return a;
}
function mapaNormal(n, e, t) {
  let i = new Uint8Array(n * n * 4);
  for (let r = 0; r < n; r++)
    for (let a = 0; a < n; a++) {
      let o = (d, f) => e[((f + n) % n) * n + ((d + n) % n)],
        l = (o(a - 1, r) - o(a + 1, r)) * t,
        c = (o(a, r - 1) - o(a, r + 1)) * t,
        h = Math.hypot(l, c, 1),
        u = (r * n + a) * 4;
      i[u] = ((l / h) * 0.5 + 0.5) * 255;
      i[u + 1] = ((c / h) * 0.5 + 0.5) * 255;
      i[u + 2] = ((1 / h) * 0.5 + 0.5) * 255;
      i[u + 3] = 255;
    }
  let s = new DataTexture(i, n, n);
  s.wrapS = s.wrapT = RepeatWrapping;
  s.generateMipmaps = true;
  s.minFilter = LinearMipmapLinearFilter;
  s.magFilter = LinearFilter;
  s.anisotropy = 8;
  s.needsUpdate = true;
  return s;
}
var MAPAS = {
  pores: mapaNormal(256, ruido(256, 7, 3, 64), 1.6),
};
{
  let e = new Float32Array(16384),
    t = ruido(256, 31, 4, 4),
    i = ruido(256, 11, 4, 24);
  for (let s = 0; s < 128; s++)
    for (let r = 0; r < 128; r++) {
      let a = (r / 128) * 16 * Math.PI,
        o = (s / 128) * 16 * Math.PI;
      e[s * 128 + r] = Math.abs(Math.sin(a)) * (Math.sin(a / 2 + o / 2) > 0 ? 1 : 0.55) + Math.abs(Math.sin(o)) * 0.5;
    }
  MAPAS.weave = mapaNormal(128, e, 0.7);
  MAPAS.wrinkle = mapaNormal(256, t, 5);
  MAPAS.leather = mapaNormal(256, i, 2.4);
}
function materialPele() {
  let n = new MeshPhysicalMaterial({
    roughness: 0.56,
    metalness: 0,
    normalMap: MAPAS.pores,
    specularIntensity: 0.6,
    clearcoat: 0.12,
    clearcoatRoughness: 0.45,
    bumpScale: 1.1,
  });
  n.normalScale.set(0.11, 0.11);
  let e = (n.userData.u = {
    uTint: {
      value: new Color(1, 1, 1),
    },
    uMedia: {
      value: new Color(1, 1, 1),
    },
    uCabelo: {
      value: new Color(0, 0, 0),
    },
    uCareca: {
      value: 0,
    },
    uRaspa: {
      value: 0,
    },
    uBarba: {
      value: 0,
    },
    uSuor: {
      value: 0.3,
    },
    uDano: {
      value: 0,
    },
  });
  n.normalMap.repeat.set(1, 1);
  n.onBeforeCompile = (t) => {
    Object.assign(t.uniforms, e);
    t.vertexShader = t.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
attribute vec3 pelo; attribute vec3 rosto; varying vec3 vPelo, vRosto;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
vPelo = pelo; vRosto = rosto;`,
      );
    t.fragmentShader = t.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vPelo, vRosto; uniform float uDano; uniform vec3 uTint, uMedia, uCabelo; uniform float uCareca, uRaspa, uBarba, uSuor;
        float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }`,
      )
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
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
        }`,
      )
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>".replace("#include", "#include"))
      .replace(
        "#include <opaque_fragment>",
        `
        // luz que atravessa a pele: avermelha as bordas de sombra
        float fr = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.5);
        outgoingLight += diffuseColor.rgb * vec3(.34, .09, .05) * fr * .55;
        #include <opaque_fragment>`,
      );
  };
  return n;
}
var ESTAMPAS = {
  liso: 0,
  listraLado: 1,
  listras: 2,
  camuflado: 3,
  duas: 4,
  raios: 5,
};
var TECIDOS = {
  algodao: {
    roughness: 0.92,
    n: "weave",
    rep: 40,
    s: 0.4,
    sheen: 0.12,
  },
  lycra: {
    roughness: 0.68,
    n: "weave",
    rep: 44,
    s: 0.25,
    sheen: 0.1,
  },
  cetim: {
    roughness: 0.56,
    n: "wrinkle",
    rep: 3,
    s: 0.26,
    sheen: 0.3,
  },
  couro: {
    roughness: 0.42,
    n: "leather",
    rep: 16,
    s: 0.22,
    sheen: 0,
  },
};
var OPCOES = {
  PATTERNS: Object.keys(ESTAMPAS),
  FABRICS: Object.keys(TECIDOS),
};
function materialCasca(n, e, t) {
  let i = TECIDOS[n.tecido] || TECIDOS.algodao,
    s = MAPAS[i.n].clone();
  s.repeat.set(i.rep, i.rep);
  s.needsUpdate = true;
  let r = new MeshPhysicalMaterial({
    color: 16777215,
    roughness: i.roughness,
    normalMap: s,
    side: DoubleSide,
    sheen: i.sheen,
    sheenRoughness: 0.5,
    sheenColor: new Color(n.cor).lerp(new Color(1, 1, 1), 0.4),
  });
  r.normalScale.set(i.s, i.s);
  r.polygonOffset = true;
  r.polygonOffsetFactor = -e;
  r.polygonOffsetUnits = -e;
  let a = {
    uCor: {
      value: new Color(n.cor),
    },
    uCor2: {
      value: new Color(n.cor2),
    },
    uEst: {
      value: ESTAMPAS[n.estampa] || 0,
    },
    uBanda: {
      value: t,
    },
    uSola: {
      value: n.tipo === "botas" ? 1 : 0,
    },
  };
  r.customProgramCacheKey = () => "casca";
  r.onBeforeCompile = (o) => {
    Object.assign(o.uniforms, a);
    o.vertexShader = o.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
attribute vec3 corte; attribute vec3 orig; varying vec3 vCorte; varying vec3 vOrig;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
vCorte = corte; vOrig = orig;`,
      );
    o.fragmentShader = o.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vCorte, vOrig; uniform vec3 uCor, uCor2; uniform float uEst, uBanda, uSola;
        float h3(vec3 p){ p = fract(p * .3183 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
          return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`,
      )
      .replace(
        "#include <map_fragment>",
        `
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
        diffuseColor.rgb = cc * mix(.55, 1., smoothstep(0., .05, kk));`,
      );
  };
  return r;
}
var abaixoVirilha = (n) => Math.max(0, REF.crotch - n);
var PERNA = REF.crotch - REF.ankle;
var ponto = (n) => [Math.abs(canonico[n * 3]), canonico[n * 3 + 1], canonico[n * 3 + 2]];
var CASCAS = {
  malha: {
    nome: "Camisa / regata / top",
    area: "cima",
    sm: 8,
    banda: 0.09,
    f(n, e) {
      let [, t] = ponto(n),
        i = mistura(4, 0.2, e.comprimento),
        s = mistura(-0.42, BRACO - 0.1, e.manga),
        r = mistura(0, 0.32, e.folga),
        a = suave(4.2, 1.2, t);
      return [
        0.05 + r * mistura(0.35, 1, a) * (PESO.arm[n] > 0.5 ? 0.7 : 1),
        s - zonaAtual.arm[n],
        PESO.arm[n] > 0.5 ? 1 : t - i,
        zonaAtual.neck[n] - mistura(0.62, 1.75, e.gola),
      ];
    },
  },
  baixo: {
    nome: "Short / calça",
    area: "baixo",
    sm: 5,
    banda: 0.1,
    f(n, e) {
      let [, t, i] = ponto(n),
        s = abaixoVirilha(t),
        r = mistura(0.35, PERNA - 0.25, e.comprimento);
      return [
        0.06 + e.folga * (0.06 + 0.42 * suave(-1.2, Math.min(r, 3.2), REF.crotch - t)),
        r - (REF.crotch - t) - (e.comprimento < 0.12 ? (Math.abs(canonico[n * 3]) - 0.9) * 0.9 : 0),
        PESO.arm[n] > 0.45 ? -1 : mistura(1.2, 2.5, e.cintura) - t,
        1,
      ];
    },
  },
  roupaBaixo: {
    oculta: true,
    area: "baixo",
    sm: 4,
    banda: 0.06,
    f(n) {
      let [e, t] = ponto(n);
      return [0.025, 0.5 - (REF.crotch - t) - (e - 0.8) * 1.1, PESO.arm[n] > 0.45 ? -1 : 1.25 - t, 1];
    },
  },
  colete: {
    nome: "Colete tático",
    area: "colete",
    sm: 10,
    banda: 0.1,
    f(n, e) {
      let [, t] = ponto(n);
      return [
        0.2 + 0.24 * e.folga,
        -0.36 - zonaAtual.arm[n],
        PESO.arm[n] > 0.5 ? 0.6 : t - mistura(3.4, 1.5, e.comprimento),
        zonaAtual.neck[n] - 1.05,
      ];
    },
  },
  topBase: {
    oculta: true,
    area: "cima",
    sm: 9,
    banda: 0.06,
    f(n) {
      return [0.03, -0.35 - zonaAtual.arm[n], PESO.arm[n] > 0.5 ? 1 : ponto(n)[1] - 3, zonaAtual.neck[n] - 1.35];
    },
  },
  faixas: {
    nome: "Faixas nas mãos",
    area: "maos",
    sm: 1,
    banda: 0.05,
    f(n, e) {
      return [
        0.045 + 0.02 * Math.sin(zonaAtual.arm[n] * 14),
        zonaAtual.arm[n] - (BRACO - mistura(0.5, 2.1, e.comprimento)),
        0.62 - PESO.finger[n],
        PESO.arm[n] - 0.5,
      ];
    },
  },
  luvaMMA: {
    nome: "Luvas de MMA",
    area: "maos",
    sm: 4,
    banda: 0.06,
    f(n) {
      return [
        0.07 + 0.16 * suave(BRACO + 0.15, BRACO + 0.7, zonaAtual.arm[n]),
        zonaAtual.arm[n] - (BRACO - 0.75),
        0.75 - PESO.finger[n],
        PESO.arm[n] - 0.5,
      ];
    },
  },
  cotoveleira: {
    nome: "Cotoveleiras",
    area: "braco",
    sm: 3,
    banda: 0.07,
    f(n) {
      let e = junta("upperarm_l").distanceTo(junta("lowerarm_l"));
      return [0.1, 0.62 - Math.abs(zonaAtual.arm[n] - e), PESO.arm[n] - 0.5, 1];
    },
  },
  munhequeira: {
    nome: "Munhequeiras",
    area: "braco",
    sm: 2,
    banda: 0.06,
    f(n) {
      return [0.09, 0.35 - Math.abs(zonaAtual.arm[n] - (BRACO - 0.45)), PESO.arm[n] - 0.5, 1];
    },
  },
  joelheira: {
    nome: "Joelheiras",
    area: "perna",
    sm: 3,
    banda: 0.08,
    f(n) {
      let [, e, t] = ponto(n);
      return [
        0.1 + 0.12 * suave(0.2, 0.9, t) * suave(0.8, 0.2, Math.abs(e - REF.knee)),
        0.95 - Math.abs(e - REF.knee),
        PESO.leg[n] - 0.5,
        1,
      ];
    },
  },
  caneleira: {
    nome: "Caneleiras",
    area: "perna",
    sm: 4,
    banda: 0.1,
    f(n) {
      let [, e] = ponto(n),
        t = NORMAIS_BASE[n * 3 + 2];
      return [0.08 + 0.3 * suave(-0.1, 0.8, t), e - (REF.ankle + 0.35), REF.knee - 0.35 - e, (t + 0.55) * 0.5];
    },
  },
  botas: {
    nome: "Botas de luta",
    area: "pes",
    sm: 14,
    banda: 0.12,
    f(n, e) {
      let [, t] = ponto(n);
      return [0.12 + 0.07 * suave(-7.2, -8, t), REF.ankle + mistura(0.4, 3.2, e.comprimento) - t, PESO.leg[n] - 0.5, 1];
    },
  },
  meias: {
    nome: "Meias",
    area: "pes",
    sm: 4,
    banda: 0.14,
    f(n, e) {
      let [, t] = ponto(n);
      return [0.04, REF.ankle + mistura(0.3, 3.4, e.comprimento) - t, PESO.leg[n] - 0.5, 1];
    },
  },
  cinturao: {
    nome: "Cinturão / faixa",
    area: "cintura",
    sm: 4,
    banda: 0.05,
    f(n) {
      let [e, t, i] = ponto(n);
      return [0.16 + 0.12 * suave(0.8, 0.2, e) * (i > 0 ? 1 : 0), 0.34 - Math.abs(t - 1.75), PESO.arm[n] > 0.4 ? -1 : 1, 1];
    },
  },
  faixaCabeca: {
    nome: "Faixa na cabeça",
    area: "cabeca",
    sm: 5,
    banda: 0.03,
    f(n) {
      let [, e, t] = ponto(n);
      return [0.07, 0.17 - Math.abs(e - (7.88 + (t - 1.3) * 0.16)), PESO.head[n] - 0.5, 1];
    },
  },
};
var PECAS_PRONTAS = {
  camiseta: {
    nome: "Camiseta larga",
    area: "cima",
    lisa: 1,
  },
  camisa: {
    nome: "Camisa listrada",
    area: "cima",
  },
  jaqueta: {
    nome: "Jaqueta",
    area: "cima",
  },
  paleto: {
    nome: "Paletó e gravata",
    area: "cima",
  },
  macacao: {
    nome: "Macacão",
    area: "tudo",
  },
  jeans: {
    nome: "Calça jeans",
    area: "baixo",
  },
  shortJeans: {
    nome: "Short jeans",
    area: "baixo",
  },
  saia: {
    nome: "Saia",
    area: "saia",
  },
  calcaSocial: {
    nome: "Calça social",
    area: "baixo",
    img: "paleto",
  },
  sapato: {
    nome: "Sapato",
    area: "pes",
  },
  sapatoSocial: {
    nome: "Sapato social",
    area: "pes",
  },
  chapeu: {
    nome: "Chapéu",
    area: "cabeca",
  },
};
var PECAS = {
  luvas: {
    nome: "Luvas de boxe",
    area: "maos",
  },
};
for (let n in CASCAS)
  CASCAS[n].oculta ||
    (PECAS[n] = {
      nome: CASCAS[n].nome,
      area: CASCAS[n].area,
      casca: true,
    });
for (let n in PECAS_PRONTAS)
  PECAS[n] = {
    nome: PECAS_PRONTAS[n].nome,
    area: PECAS_PRONTAS[n].area,
  };
function geometriaCasca(n, e, t, i, s) {
  let { P: r, N: a } = n,
    o = CASCAS[e],
    l = new Float32Array(NV * 3),
    c = new Float32Array(NV),
    h = new Uint8Array(NV);
  for (let m = 0; m < NV; m++) {
    let [g, M, y, x] = o.f(m, t);
    c[m] = g + i;
    l[m * 3] = M;
    l[m * 3 + 1] = y;
    l[m * 3 + 2] = x;
    h[m] = Math.min(M, y, x) > -0.02 ? 1 : 0;
  }
  if (n.coberto && o.sm > 1 && !(t.folga > 0.3 && e === "baixo"))
    for (let m = 0; m < NV; m++) Math.min(l[m * 3], l[m * 3 + 1], l[m * 3 + 2]) > 0.3 && (n.coberto[m] = 1);
  let u = [];
  for (let m = 0; m < TRI.length; m += 3) {
    let g = TRI[m],
      M = TRI[m + 1],
      y = TRI[m + 2];
    !(h[g] | h[M] | h[y]) || (s && s[g] && s[M] && s[y]) || u.push(INDICE[m], INDICE[m + 1], INDICE[m + 2]);
  }
  let d = new Uint8Array(NV);
  u.forEach((m) => {
    d[VERT_DE_UV[m]] = 1;
  });
  let f = r.slice(0, NV * 3),
    p = f.slice(),
    v = e === "botas" ? 34 : o.sm;
  for (let m = 0; m < v; m++) {
    for (let g = 0; g < NV; g++) {
      if (!d[g] || (m >= o.sm && PESO.foot[g] < 0.5)) continue;
      let M = 0,
        y = 0,
        x = 0,
        w = VIZINHOS.start[g],
        T = VIZINHOS.start[g + 1];
      for (let P = w; P < T; P++) {
        let R = VIZINHOS.list[P] * 3;
        M += f[R];
        y += f[R + 1];
        x += f[R + 2];
      }
      let _ = g * 3,
        b = T - w;
      p[_] = mistura(f[_], M / b, 0.6);
      p[_ + 1] = mistura(f[_ + 1], y / b, 0.6);
      p[_ + 2] = mistura(f[_ + 2], x / b, 0.6);
    }
    f.set(p);
  }
  for (let m = 0; m < NV; m++) {
    let g = m * 3,
      M = e === "botas" && PESO.foot[m] > 0.5 ? 1 : suave(-0.05, 0.5, Math.min(l[g], l[g + 1], l[g + 2]));
    for (let b = 0; b < 3; b++) f[g + b] = mistura(r[g + b], f[g + b], M);
    let y = f[g] - r[g],
      x = f[g + 1] - r[g + 1],
      w = f[g + 2] - r[g + 2],
      T = y * a[g] + x * a[g + 1] + w * a[g + 2],
      _ = c[m] + (e === "botas" ? 0 : Math.max(0, -T) * (n.coberto && n.coberto[m] ? 0.72 : 1));
    f[g] += a[g] * _;
    f[g + 1] += a[g + 1] * _;
    f[g + 2] += a[g + 2] * _;
    e === "botas" && (f[g + 1] = Math.max(f[g + 1], n.floor - 0.12));
  }
  return geometriaCorpo(f, normais(f, TRI, NV), u, {
    corte: [l, 3],
    orig: [canonico, 3],
  });
}
var NUV = VERT_DE_UV.length;
function expande(n, e) {
  let t = new Float32Array(NUV * e);
  for (let i = 0; i < NUV; i++) for (let s = 0; s < e; s++) t[i * e + s] = n[VERT_DE_UV[i] * e + s];
  return t;
}
var UV_OSSO = new Uint8Array(NUV * 4);
var UV_PESO = new Uint8Array(NUV * 4);
for (let n = 0; n < NUV; n++)
  for (let e = 0; e < 4; e++) {
    UV_OSSO[n * 4 + e] = PELE_OSSO[VERT_DE_UV[n] * 4 + e];
    UV_PESO[n * 4 + e] = PELE_PESO[VERT_DE_UV[n] * 4 + e];
  }
function geometriaCorpo(n, e, t, i = {}) {
  let s = new BufferGeometry();
  s.setAttribute("position", new BufferAttribute(expande(n, 3), 3));
  s.setAttribute("normal", new BufferAttribute(expande(e, 3), 3));
  s.setAttribute("uv", new BufferAttribute(UV, 2));
  s.setAttribute("skinIndex", new BufferAttribute(UV_OSSO, 4));
  s.setAttribute("skinWeight", new BufferAttribute(UV_PESO, 4, true));
  for (let r in i) s.setAttribute(r, new BufferAttribute(expande(...i[r]), i[r][1]));
  s.setIndex(t);
  return s;
}
var NOMES_EXPR = ["x.pisca", "x.raiva", "x.boca"];
var EXPR = NOMES_EXPR.map((n) => {
  let e = new Float32Array(N_BASE * 3);
  aplicaAlvo(e, n, 1);
  return e;
});
var cachePesos = {};
function pesosPeca(n) {
  if (cachePesos[n]) return cachePesos[n];
  let e = arr(`p.${n}.r`),
    t = arr(`p.${n}.w`),
    i = e.length / 3,
    s = new Uint8Array(i * 4),
    r = new Uint8Array(i * 4),
    a = new Float32Array(OSSOS.length);
  for (let o = 0; o < i; o++) {
    a.fill(0);
    for (let u = 0; u < 3; u++)
      for (let d = 0; d < 4; d++) a[PELE_OSSO[e[o * 3 + u] * 4 + d]] += Math.max(0, t[o * 3 + u]) * PELE_PESO[e[o * 3 + u] * 4 + d];
    let l = [...a.keys()].sort((u, d) => a[d] - a[u]).slice(0, 4),
      c = l.reduce((u, d) => u + a[d], 0) || 1,
      h = 255;
    l.forEach((u, d) => {
      s[o * 4 + d] = u;
      r[o * 4 + d] = Math.round((a[u] / c) * 255);
      h -= r[o * 4 + d];
    });
    r[o * 4] += h;
  }
  return (cachePesos[n] = [s, r]);
}
function geometriaPeca(n, e, { puff: t = 0, morph: i = false } = {}) {
  let s = arr(`p.${e}.r`),
    r = arr(`p.${e}.w`),
    a = arr(`p.${e}.o`),
    o = s.length / 3,
    l = meta.pecas[e].s,
    c = ["x", "y", "z"].map((y, x) => {
      let w = l[y];
      return w ? Math.abs(n[w[0] * 3 + x] - n[w[1] * 3 + x]) / w[2] : 1;
    }),
    h = new Float32Array(o * 3),
    u = new BufferGeometry(),
    d = arr(`p.${e}.i`);
  for (let y = 0; y < o; y++)
    for (let x = 0; x < 3; x++)
      h[y * 3 + x] =
        r[y * 3] * n[s[y * 3] * 3 + x] +
        r[y * 3 + 1] * n[s[y * 3 + 1] * 3 + x] +
        r[y * 3 + 2] * n[s[y * 3 + 2] * 3 + x] +
        a[y * 3 + x] * c[x];
  u.setAttribute("position", new BufferAttribute(h, 3));
  u.setAttribute("uv", new BufferAttribute(arr(`p.${e}.uv`), 2));
  let [f, p] = pesosPeca(e);
  u.setAttribute("skinIndex", new BufferAttribute(f, 4));
  u.setAttribute("skinWeight", new BufferAttribute(p, 4, true));
  u.setIndex(new BufferAttribute(d, 1));
  let v = new Map(),
    m = new Uint16Array(o);
  for (let y = 0; y < o; y++) {
    let x = `${s[y * 3]},${s[y * 3 + 1]},${s[y * 3 + 2]},${a[y * 3]},${a[y * 3 + 1]}`;
    v.has(x) || v.set(x, y);
    m[y] = v.get(x);
  }
  let g = new Uint16Array(d.length);
  for (let y = 0; y < d.length; y++) g[y] = m[d[y]];
  let M = normais(h, g, o);
  for (let y = 0; y < o; y++) if (m[y] !== y) for (let x = 0; x < 3; x++) M[y * 3 + x] = M[m[y] * 3 + x];
  if (t) for (let y = 0; y < h.length; y++) h[y] += M[y] * t;
  u.setAttribute("normal", new BufferAttribute(M, 3));
  i &&
    ((u.morphTargetsRelative = true),
    (u.morphAttributes.position = EXPR.map((y) => {
      let x = new Float32Array(o * 3);
      for (let w = 0; w < o; w++)
        for (let T = 0; T < 3; T++)
          x[w * 3 + T] = r[w * 3] * y[s[w * 3] * 3 + T] + r[w * 3 + 1] * y[s[w * 3 + 1] * 3 + T] + r[w * 3 + 2] * y[s[w * 3 + 2] * 3 + T];
      return new BufferAttribute(x, 3);
    })));
  return u;
}
var Vec3 = Vector3;
var Quat = Quaternion;
var CIMA = new Vec3(0, 1, 0);
var _ex = new Vec3(1, 0, 0);
var _ez = new Vec3(0, 0, 1);
var GRAU = Math.PI / 180;
var _m1 = new Matrix4();
var _m2 = new Matrix4();
function baseDe(n, e, t) {
  let i = e.clone().normalize(),
    s = t.clone().addScaledVector(i, -t.dot(i)).normalize();
  return n.makeBasis(s, i, new Vec3().crossVectors(s, i));
}
var giroEntre = (n, e, t, i) => new Quat().setFromRotationMatrix(baseDe(_m2, t, i).multiply(baseDe(_m1, n, e).transpose()));
var giro = (n, e, t) => new Quat().setFromEuler(new Euler(n * GRAU, e * GRAU, t * GRAU, "YXZ"));
function dobraMembro(n, e, t, i, s) {
  let r = e.clone().sub(n),
    a = r.length() || 0.001,
    o = limita(a, Math.abs(t - i) + 0.05, (t + i) * 0.998);
  r.divideScalar(a);
  let l = (t * t - i * i + o * o) / (2 * o),
    c = Math.sqrt(Math.max(0, t * t - l * l)),
    h = s.clone().addScaledVector(r, -s.dot(r));
  h.lengthSq() < 1e-6 && h.set(0, 0, 1);
  h.normalize();
  return {
    mid: n.clone().addScaledVector(r, l).addScaledVector(h, c),
    end: n.clone().addScaledVector(r, o),
  };
}
function geometriaGarra(n, e, t) {
  let i = new CatmullRomCurve3(
      Array.from(
        {
          length: 9,
        },
        (o, l) => {
          let c = l / 8;
          return new Vec3(0, (Math.sin(c * t) * n) / t, ((1 - Math.cos(c * t)) * n) / t);
        },
      ),
    ),
    s = new TubeGeometry(i, 16, 1, 12),
    r = s.attributes.position,
    a = new Vec3();
  for (let o = 0; o < r.count; o++) {
    let l = Math.floor(o / 13) / 16,
      c = i.getPointAt(l);
    a.fromBufferAttribute(r, o)
      .sub(c)
      .multiplyScalar(e * (1 - l) ** 0.8 + 0.004)
      .add(c);
    r.setXYZ(o, a.x, a.y, a.z);
  }
  s.computeVertexNormals();
  return s;
}
var _fio;
function texturaFio() {
  if (_fio) return _fio;
  let n = 256,
    e = new Uint8Array(n * n * 4),
    t = 5,
    i = () => (t = (t * 16807) % 2147483647) / 2147483647;
  for (let s = 0; s < 5200; s++) {
    let r = (i() * n) | 0,
      a = (i() * n) | 0,
      o = 80 + i() * 175;
    for (let [l, c, h] of [
      [0, 0, 1],
      [1, 0, 0.75],
      [0, 1, 0.75],
    ]) {
      let u = (((a + c) % n) * n + ((r + l) % n)) * 4;
      e[u] = e[u + 1] = e[u + 2] = Math.max(e[u], o * h);
      e[u + 3] = 255;
    }
  }
  _fio = new DataTexture(e, n, n);
  _fio.wrapS = _fio.wrapT = RepeatWrapping;
  _fio.magFilter = LinearFilter;
  _fio.minFilter = LinearFilter;
  _fio.needsUpdate = true;
  return _fio;
}
var CABELOS = {
  careca: "Careca",
  raspado: "Raspado",
  short04: "Curto baixo",
  short02: "Curto",
  short01: "Arrepiado",
  afro01: "Crespo",
  short03: "Tigela",
  bob01: "Chanel repicado",
  bob02: "Chanel liso",
  ponytail01: "Rabo de cavalo",
  braid01: "Trança",
  long01: "Longo",
};
var Lutador = class {
  constructor() {
    this.root = new Group();
    this.inner = new Group();
    this.root.add(this.inner);
    this.bones = OSSOS.map((e) => {
      let t = new Bone();
      t.name = e.n;
      return t;
    });
    OSSOS.forEach((e, t) => {
      e.p >= 0 ? this.bones[e.p].add(this.bones[t]) : this.inner.add(this.bones[t]);
    });
    this.skeleton = new Skeleton(
      this.bones,
      this.bones.map(() => new Matrix4()),
    );
    this.meshes = [];
    this.expr = [0, 0, 0];
    this.Qw = this.bones.map(() => new Quat());
    this.Pw = this.bones.map(() => new Vec3());
    this.Sw = this.bones.map(() => 1);
    this.skinMat = materialPele();
    this.strike = new Vec3();
  }
  clear(e) {
    this.meshes = this.meshes.filter((t) =>
      e && t.userData.kind !== e
        ? true
        : (t.removeFromParent(),
          t.geometry.dispose(),
          t.material !== this.skinMat &&
            (t.material.normalMap && t.material.normalMap.userData?.own && t.material.normalMap.dispose(), t.material.dispose()),
          false),
    );
  }
  mesh(e, t, i, s = {}) {
    let r = new SkinnedMesh(e, t);
    r.userData.kind = i;
    r.frustumCulled = false;
    r.castShadow = s.shadow !== false;
    r.receiveShadow = true;
    r.bind(s.skeleton || this.skeleton, new Matrix4());
    this.inner.add(r);
    this.meshes.push(r);
    e.morphAttributes.position && ((r.morphTargetInfluences = [0, 0, 0]), (r.userData.morph = true));
    s.order && (r.renderOrder = s.order);
    return r;
  }
  shape(e) {
    let t = BASE.slice(),
      i = e.sexo === "f" ? "female" : "male",
      s = e.musculo,
      r = e.gordura,
      a = (p) => ({
        min: Math.max(0, 1 - 2 * p),
        average: p > 1 ? 2 - 2 * p : 1 - Math.abs(2 * p - 1),
        max: Math.max(0, 2 * p - 1),
      }),
      o = a(s),
      l = a(r),
      c = {
        average: 1 - o.max,
        max: o.max,
      },
      h = {
        average: 1 - l.max,
        max: l.max,
      };
    aplicaAlvo(
      t,
      `${
        {
          europeu: "caucasian",
          africano: "african",
          asiatico: "asian",
        }[e.traco]
      }.${i}`,
      1,
    );
    for (let p in o) for (let v in l) aplicaAlvo(t, `u.${i}.${p}.${v}`, o[p] * l[v]);
    for (let p in c) {
      aplicaAlvo(t, `h.${i}.${p}.${e.altura < 0 ? "min" : "max"}`, c[p] * Math.abs(e.altura) * 0.45);
      aplicaAlvo(t, `prop.${i}.${p}`, c[p] * e.proporcao);
    }
    if (i === "female")
      for (let p in c) for (let v in h) aplicaAlvo(t, `cup.${p}.${v}.${e.busto < 0 ? "min" : "max"}`, c[p] * h[v] * Math.abs(e.busto));
    for (let p in e.d) aplicaAlvo(t, p + (e.d[p] < 0 ? "-" : "+"), Math.abs(e.d[p]));
    if (e.escultura)
      for (let p in e.escultura) {
        let v = +p,
          m = e.escultura[p];
        if (v < NV && !VIRILHA[v]) for (let g = 0; g < 3; g++) t[v * 3 + g] += m[g] / 1e3;
      }
    i === "female" && (alisa(t, PEITO_P, 40), alisa(t, PEITO_G, 16));
    alisa(t, VIRILHA_IDX, 14);
    let u = t.slice(0, NV * 3);
    alisa(u, null, 7);
    this.relevo = new Float32Array(NV);
    this.N = normais(t, TRI, NV);
    for (let p = 0; p < NV; p++) {
      let v = p * 3,
        m = PESO.corpo[p] * (i === "female" ? PESO_PEITO[p] : 1) * (VIRILHA[p] ? 0 : 1),
        g = t[v] - u[v],
        M = t[v + 1] - u[v + 1],
        y = t[v + 2] - u[v + 2],
        x = g * this.N[v] + M * this.N[v + 1] + y * this.N[v + 2];
      this.relevo[p] = x * m;
      let w = limita(x * e.definicao * 1.5 * m, -0.09, 0.09);
      t[v] += this.N[v] * w;
      t[v + 1] += this.N[v + 1] * w;
      t[v + 2] += this.N[v + 2] * w;
    }
    this.P = t;
    this.N = normais(t, TRI, NV);
    this.floor = 1 / 0;
    for (let p = 0; p < NV; p++) this.floor = Math.min(this.floor, t[p * 3 + 1]);
    let d = (this.J = juntas(t));
    this.skeleton.boneInverses.forEach((p, v) => p.makeTranslation(-d[v].x, -d[v].y, -d[v].z));
    OSSOS.forEach((p, v) => {
      this.bones[v].position.copy(d[v]);
      p.p >= 0 && this.bones[v].position.sub(d[p.p]);
    });
    let f = (p, v) => d[OSSO_ID[p]].distanceTo(d[OSSO_ID[v]]);
    this.len = {
      ua: f("upperarm_l", "lowerarm_l"),
      fa: f("lowerarm_l", "hand_l"),
      th: f("thigh_l", "calf_l"),
      sh: f("calf_l", "foot_l"),
    };
    this.ankle = d[OSSO_ID.foot_l].y - this.floor;
    this.zonas = zonasDoCorpo(t, d, this.floor);
    this.height = d[OSSO_ID.head].y + 1.55 - this.floor;
  }
  build(e, t) {
    this.def = e;
    (!t || t === "forma") && (this.shape(e), (t = null));
    let { P: i, N: s } = this;
    zonaAtual = this.zonas;
    canonico = zonaAtual.C;
    this.scaleBones(e);
    let r = this.dressing(e),
      a = new Uint8Array(NV),
      o = (x) => {
        temArr(`p.${x}.d`) &&
          arr(`p.${x}.d`).forEach((w) => {
            a[w] = 1;
          });
      };
    r.forEach((x) => {
      PECAS_PRONTAS[x.tipo] && o(x.tipo);
    });
    let l = r.find((x) => x.tipo === "luvas"),
      c = r.some((x) => x.tipo === "botas"),
      h = a.slice();
    if (l) for (let x = 0; x < NV; x++) PESO.hand[x] > 0.62 && (h[x] = 1);
    if (c) for (let x = 0; x < NV; x++) PESO.foot[x] > 0.7 && (h[x] = 1);
    this.clear();
    this.rigid &&
      this.rigid.forEach((x) => {
        x.removeFromParent();
        x.traverse((w) => {
          w.geometry?.dispose();
        });
      });
    this.rigid = [];
    this.luvas = {};
    this.extras = [];
    this.coberto = new Uint8Array(NV);
    r.forEach((x, w) => {
      if (x.tipo === "luvas") return this.boxingGloves(x);
      if (PECAS_PRONTAS[x.tipo]) return this.readyPiece(x, w);
      let T = a.some((R) => R) ? a : null,
        _ = geometriaCasca(this, x.tipo, x, x.base ? 0 : 0.028 * w, T),
        b = materialCasca(x, w + 1, x.semBarra ? 0 : CASCAS[x.tipo].banda);
      b.normalMap.userData = {
        own: true,
      };
      let P = this.mesh(_, b, "roupa");
      P.userData.peca = x.id;
    });
    for (let x = 0; x < NV; x++) this.coberto[x] && (h[x] = 1);
    let u = [];
    for (let x = 0; x < TRI.length; x += 3) {
      let w = TRI[x],
        T = TRI[x + 1],
        _ = TRI[x + 2];
      (h[w] && h[T] && h[_]) || u.push(INDICE[x], INDICE[x + 1], INDICE[x + 2]);
    }
    let d = new Float32Array(NV * 3);
    for (let x = 0; x < NV; x++) {
      d[x * 3] = PELOS.scalp[x];
      d[x * 3 + 1] = PELOS.beard[x];
      d[x * 3 + 2] = this.relevo[x] * (0.5 + e.definicao);
    }
    let f = geometriaCorpo(i, s, u, {
      pelo: [d, 3],
      rosto: [BASE, 3],
    });
    f.morphTargetsRelative = true;
    f.morphAttributes.position = EXPR.map((x) => new BufferAttribute(expande(x, 3), 3));
    let p = this.skinMat,
      v = p.userData.u,
      m = textura("pele." + e.pele);
    p.map !== m && ((p.map = m), (p.bumpMap = null), (p.needsUpdate = true));
    p.normalMap =
      this.pores ||
      (this.pores = (() => {
        let x = MAPAS.pores.clone();
        x.repeat.set(26, 26);
        x.needsUpdate = true;
        return x;
      })());
    let g = meta.media[e.pele];
    v.uMedia.value.setRGB(g[0] / 255, g[1] / 255, g[2] / 255, SRGBColorSpace);
    let M = e.tom;
    v.uTint.value
      .set(e.tinta)
      .lerp(new Color(1, 1, 1), 1 - e.tintaForca)
      .multiplyScalar(M < 0 ? 1 + M * 0.6 : 1 + M * 0.7)
      .multiply(new Color(1, 0.945, 0.9));
    v.uCabelo.value.set(e.cabelo.cor);
    v.uCareca.value = e.cabelo.tipo === "careca" || e.cabelo.tipo === "raspado" ? 1 : 0;
    v.uRaspa.value = e.cabelo.tipo === "careca" ? 0 : e.cabelo.tipo === "raspado" ? 0.75 : 0.9;
    v.uBarba.value = e.barba.tipo === "nenhuma" ? 0 : e.barba.tipo === "rala" ? 0.5 : 0.75;
    p.roughness = mistura(0.62, 0.34, e.suor);
    p.clearcoat = mistura(0.02, 0.5, e.suor);
    this.body = this.mesh(f, p, "pele");
    let y = (x) => new MeshPhysicalMaterial(x);
    this.mesh(
      geometriaPeca(i, "olhos"),
      y({
        map: textura("o." + e.olhos),
        roughness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        transparent: false,
        alphaTest: 0.2,
      }),
      "rosto",
      {
        shadow: false,
      },
    );
    this.mesh(
      geometriaPeca(i, "dentes", {
        morph: true,
      }),
      y({
        map: textura("dentes"),
        roughness: 0.35,
      }),
      "rosto",
      {
        shadow: false,
      },
    );
    this.mesh(
      geometriaPeca(i, "cilios", {
        morph: true,
      }),
      y({
        map: textura("cilios"),
        color: 789001,
        transparent: true,
        opacity: e.sexo === "f" ? 0.9 : 0.5,
        depthWrite: false,
        side: DoubleSide,
        roughness: 1,
      }),
      "rosto",
      {
        shadow: false,
        order: 3,
      },
    );
    e.sobrancelha !== "nenhuma" &&
      this.mesh(
        geometriaPeca(i, "s." + e.sobrancelha, {
          puff: 0.006,
          morph: true,
        }),
        y({
          map: textura("s." + e.sobrancelha),
          color: new Color(e.cabelo.cor).multiplyScalar(0.6),
          transparent: true,
          depthWrite: false,
          roughness: 0.9,
          polygonOffset: true,
          polygonOffsetFactor: -2,
        }),
        "rosto",
        {
          shadow: false,
          order: 2,
        },
      );
    this.hair(e);
    this.beard(e);
    this.garras(e);
    this.montaMembros(e);
    this.applyExpr();
  }
  dressing(e) {
    let t = e.roupas.filter((o) => PECAS[o.tipo] && !o.oculta),
      i = [],
      s = (o) => t.some((l) => PECAS[l.tipo].area === o || PECAS[l.tipo].area === "tudo"),
      r = (t.find((o) => o.tipo === "baixo" || o.tipo === "malha") || {}).cor || "#15171c",
      a = (o) => ({
        id: "_" + o,
        base: true,
        tipo: o,
        cor: r,
        cor2: "#0c0d10",
        estampa: "liso",
        tecido: "lycra",
      });
    s("baixo") || i.push(a("roupaBaixo"));
    e.sexo === "f" && !t.some((o) => ["camiseta", "camisa", "jaqueta", "paleto"].includes(o.tipo)) && i.push(a("topBase"));
    return i.concat(t);
  }
  readyPiece(e) {
    let t = PECAS_PRONTAS[e.tipo],
      i = t.img || e.tipo,
      s = textura("n." + i, false),
      r = new MeshPhysicalMaterial({
        map: t.lisa ? null : textura("r." + i),
        normalMap: s,
        roughness: e.tipo.startsWith("sapato") ? 0.35 : 0.88,
        side: DoubleSide,
        sheen: 0.15,
        color: t.lisa || e.tingir ? new Color(e.cor) : 16777215,
      });
    !t.lisa && e.tingir && r.color.multiplyScalar(1.5);
    let a = this.mesh(
      geometriaPeca(this.P, e.tipo, {
        puff: 0.03 + 0.12 * (e.folga ?? 0),
      }),
      r,
      "roupa",
    );
    a.userData.peca = e.id;
  }
  hair(e) {
    let t = e.cabelo.tipo;
    if (t === "careca" || t === "raspado") return;
    let i = new MeshPhysicalMaterial({
      map: textura("h." + t),
      color: new Color(e.cabelo.cor).multiplyScalar(1.5),
      alphaTest: t === "afro01" ? 0.12 : 0.4,
      side: DoubleSide,
      roughness: 0.6,
      specularIntensity: 0.45,
      sheen: 0.15,
      sheenRoughness: 0.4,
      sheenColor: new Color(e.cabelo.cor).lerp(new Color(1, 1, 1), 0.12),
      alphaToCoverage: true,
    });
    this.mesh(
      geometriaPeca(this.P, "h." + t, {
        puff: 0.02 * (e.cabelo.volume ?? 0) * 6,
      }),
      i,
      "cabelo",
    );
  }
  beard(e) {
    let t = {
      curta: 0.09,
      media: 0.2,
      longa: 0.42,
    }[e.barba.tipo];
    if (!t) return;
    let { P: i, N: s } = this,
      r = [],
      a = new Float32Array(NV * 3),
      o = 12;
    for (let l = 0; l < NV; l++) a[l * 3] = PELOS.beard[l];
    for (let l = 0; l < TRI.length; l += 3)
      Math.max(PELOS.beard[TRI[l]], PELOS.beard[TRI[l + 1]], PELOS.beard[TRI[l + 2]]) > 0 &&
        r.push(INDICE[l], INDICE[l + 1], INDICE[l + 2]);
    for (let l = 1; l <= o; l++) {
      let c = l / o,
        h = i.slice(0, NV * 3);
      for (let p = 0; p < NV; p++)
        if (PELOS.beard[p] > -0.3) {
          let v = c * t * suave(0, 0.25, PELOS.beard[p]),
            m = suave(6.6, 6.2, BASE[p * 3 + 1]) * suave(0.7, 1.2, BASE[p * 3 + 2]);
          h[p * 3] += s[p * 3] * v * 0.8;
          h[p * 3 + 1] += s[p * 3 + 1] * v * 0.6 - v * c * (0.5 + m * 1.4);
          h[p * 3 + 2] += s[p * 3 + 2] * v + v * m * 0.2;
        }
      let u = geometriaCorpo(h, s, r, {
          corte: [a, 3],
        }),
        d = new MeshStandardMaterial({
          color: new Color(e.cabelo.cor).multiplyScalar(0.7 + 0.5 * c),
          roughness: 0.85,
          side: DoubleSide,
        }),
        f = {
          uFio: {
            value: texturaFio(),
          },
          uH: {
            value: c,
          },
        };
      d.customProgramCacheKey = () => "barba";
      d.onBeforeCompile = (p) => {
        Object.assign(p.uniforms, f);
        p.vertexShader = p.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
attribute vec3 corte; varying float vK; varying vec2 vU;`,
          )
          .replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
vK = corte.x; vU = uv;`,
          );
        p.fragmentShader = p.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
uniform sampler2D uFio; uniform float uH; varying float vK; varying vec2 vU;`,
          )
          .replace(
            "#include <map_fragment>",
            "float fio = texture2D(uFio, vU * 21.0).r; if (vK < 0.015 || fio < .02 + uH * uH * .62) discard;",
          );
      };
      let camada = this.mesh(u, d, "cabelo", {
        shadow: false,
      });
      camada.userData.camada = true;
    }
  }
  attach(e, t) {
    this.bones[OSSO_ID[t]].add(e);
    this.rigid.push(e);
    e.traverse((i) => {
      i.isMesh && ((i.castShadow = i.receiveShadow = true), (i.frustumCulled = false));
    });
    return e;
  }
  boxingGloves(e) {
    let t = new MeshPhysicalMaterial({
      color: e.cor,
      roughness: 0.32,
      normalMap: MAPAS.leather,
      clearcoat: 0.35,
      clearcoatRoughness: 0.35,
    });
    t.normalScale.set(0.35, 0.35);
    let i = new MeshPhysicalMaterial({
        color: e.cor2,
        roughness: 0.6,
        normalMap: MAPAS.leather,
      }),
      s = mistura(0.85, 1.35, e.folga ?? 0.4) * (this.len.fa / 2.26);
    ["l", "r"].forEach((r) => {
      let a = r[0],
        o = this.J[OSSO_ID["hand_" + a]],
        l = this.J[OSSO_ID["middle_01_" + a]],
        c = this.J[OSSO_ID["lowerarm_" + a]],
        h = this.J[OSSO_ID["index_01_" + a]],
        u = this.J[OSSO_ID["pinky_01_" + a]],
        d = l.clone().sub(o).normalize(),
        f = h.clone().sub(u),
        p = o.clone().sub(c).normalize(),
        v = new Group();
      v.quaternion.setFromRotationMatrix(baseDe(new Matrix4(), d, f));
      v.scale.setScalar(s);
      let m = new SphereGeometry(1, 36, 28),
        g = m.attributes.position,
        M = new Vec3(),
        y = a === "l" ? -1 : 1;
      for (let _ = 0; _ < g.count; _++) {
        M.fromBufferAttribute(g, _);
        let b = (F, B) => Math.sign(F) * Math.abs(F) ** B,
          P = b(M.x, 0.82) * 0.62,
          R = b(M.y, 0.8) * 0.72,
          I = b(M.z, 0.85) * 0.56;
        if (R < -0.2) {
          let F = suave(-0.2, -0.75, R);
          P *= 1 - 0.38 * F;
          I *= 1 - 0.3 * F;
        }
        I += -y * 0.1 * suave(-0.3, 0.6, R);
        I * y > 0 && (I *= 1 - 0.18 * suave(0.6, 0, Math.abs(R - 0.1)));
        g.setXYZ(_, P, R + 0.72, I);
      }
      m.computeVertexNormals();
      v.add(new Mesh(m, t));
      let x = new Mesh(new CapsuleGeometry(0.21, 0.42, 8, 16), t);
      x.position.set(0.52, 0.62, y * 0.22);
      x.rotation.set(y * 0.35, 0, -0.18);
      v.add(x);
      let w = new Mesh(new CylinderGeometry(0.4, 0.46, 0.72, 28, 1), i);
      w.position.set(0, -0.22, 0);
      w.quaternion.setFromUnitVectors(CIMA, p.clone().applyQuaternion(v.quaternion.clone().invert()));
      v.add(w);
      let T = new Mesh(new TorusGeometry(0.42, 0.05, 10, 28), t);
      T.rotation.x = Math.PI / 2;
      T.position.y = 0.36;
      w.add(T);
      v.userData.peca = e.id;
      this.attach(v, "hand_" + a);
      this.luvas[a] = v;
    });
  }
  garras(e) {
    let t = e.extras;
    if (!t.garras) return;
    let i = new MeshPhysicalMaterial({
        color: t.cor,
        roughness: 0.4,
        clearcoat: 0.3,
      }),
      s = (r) => this.J[OSSO_ID[r]];
    for (let r of ["l", "r"])
      for (let a of ["index", "middle", "ring", "pinky"]) {
        let o = s(`${a}_03_${r}`)
            .clone()
            .sub(s(`${a}_02_${r}`))
            .normalize(),
          l = new Mesh(geometriaGarra(0.55 * t.tamanho, 0.06, 0.7), i);
        l.quaternion.setFromUnitVectors(CIMA, o);
        l.position.copy(o).multiplyScalar(0.12);
        this.attach(l, `${a}_03_${r}`);
      }
  }
  montaMembros(e) {
    let t = this.meshes.slice();
    (e.membros || []).forEach((i) => {
      let s = new Group();
      s.userData.membro = i.id;
      s.position.fromArray(i.pos);
      s.scale.setScalar(i.tam);
      s.quaternion.copy(giro(i.giro[0], i.giro[1], i.giro[2]));
      this.bones[OSSO_ID[i.osso]].add(s);
      this.rigid.push(s);
      let r = {
          m: i,
          G: s,
          golpe: 0,
        },
        a = i.lado === "d" ? "r" : "l",
        o = {
          braco: ["upperarm_" + a, "lowerarm_" + a, "hand_" + a, ...dedosDe("_" + a)],
          perna: ["thigh_" + a, "calf_" + a, "foot_" + a, "ball_" + a],
          cabeca: ["neck_01", "head"],
        }[i.tipo];
      if (o) {
        let l = new Set(o.map((d) => OSSO_ID[d])),
          c = OSSO_ID[o[0]],
          h = {};
        o.forEach((d) => {
          h[OSSO_ID[d]] = new Bone();
        });
        o.forEach((d) => {
          let f = OSSO_ID[d];
          if (f === c) {
            s.add(h[f]);
            return;
          }
          h[f].position.copy(this.J[f]).sub(this.J[OSSOS[f].p]);
          h[OSSOS[f].p].add(h[f]);
        });
        let u = new Skeleton(
          OSSOS.map((d, f) => h[f] || h[c]),
          this.skeleton.boneInverses.map((d, f) => (h[f] ? d : this.skeleton.boneInverses[c]).clone()),
        );
        r.B = h;
        r.s = a;
        r.ponta =
          h[
            OSSO_ID[
              {
                braco: "hand_" + a,
                perna: "foot_" + a,
                cabeca: "head",
              }[i.tipo]
            ]
          ];
        t.forEach((d) => {
          let f = d.geometry,
            p = f.attributes.skinIndex,
            v = f.attributes.skinWeight,
            m = new Float32Array(p.count),
            g = f.index.array,
            M = [];
          for (let _ = 0; _ < p.count; _++) for (let b = 0; b < 4; b++) l.has(p.array[_ * 4 + b]) && (m[_] += v.array[_ * 4 + b] / 255);
          for (let _ = 0; _ < g.length; _ += 3) m[g[_]] + m[g[_ + 1]] + m[g[_ + 2]] > 0.9 && M.push(g[_], g[_ + 1], g[_ + 2]);
          if (!M.length) return;
          let y = new BufferGeometry();
          for (let _ in f.attributes) y.setAttribute(_, f.attributes[_]);
          let x = f.attributes.position.array.slice(),
            w = this.J[c];
          for (let _ = 0; _ < m.length; _++)
            if (m[_] < 0.8) {
              let b = suave(0.8, 0.3, m[_]);
              x[_ * 3] = mistura(x[_ * 3], w.x, b);
              x[_ * 3 + 1] = mistura(x[_ * 3 + 1], w.y, b);
              x[_ * 3 + 2] = mistura(x[_ * 3 + 2], w.z, b);
            }
          y.setAttribute("position", new BufferAttribute(x, 3));
          y.setIndex(M);
          y.morphAttributes = f.morphAttributes;
          y.morphTargetsRelative = f.morphTargetsRelative;
          let T = this.mesh(y, d.material === this.skinMat && i.pintar ? this.peleCor(i.cor) : d.material, "membro", {
            skeleton: u,
            shadow: d.castShadow,
            order: d.renderOrder,
          });
          T.userData.membro = i.id;
        });
        i.tipo === "braco" && this.luvas[a] && h[OSSO_ID["hand_" + a]].add(this.luvas[a].clone());
      } else this.pecaRigida(i, s, r);
      s.traverse((l) => {
        l.isMesh && ((l.userData.membro = i.id), (l.frustumCulled = false), (l.castShadow = l.receiveShadow = true));
      });
      this.extras.push(r);
    });
  }
  peleCor(e) {
    let t = materialPele(),
      i = this.skinMat,
      s = t.userData.u,
      r = i.userData.u;
    t.map = i.map;
    t.normalMap = i.normalMap;
    t.roughness = i.roughness;
    t.clearcoat = i.clearcoat;
    for (let a in s) s[a].value = r[a].value?.clone ? r[a].value.clone() : r[a].value;
    s.uTint.value.set(e).multiplyScalar(1.5);
    return t;
  }
  pecaRigida(e, t, i) {
    let s = new MeshPhysicalMaterial({
      color: e.cor,
      roughness: 0.45,
      normalMap: MAPAS.leather,
      clearcoat: 0.25,
      side: e.tipo === "asa" ? DoubleSide : FrontSide,
    });
    s.normalScale.set(0.4, 0.4);
    let r = e.lado === "d" ? -1 : 1;
    if (e.tipo === "chifre") {
      let a = new Mesh(geometriaGarra(1.1 * e.compr, 0.17, 1.5), s);
      a.rotation.set(-0.15, Math.PI, -r * 0.42);
      t.add(a);
    } else if (e.tipo === "bola") {
      let a = new Mesh(
        new SphereGeometry(0.3, 28, 20),
        new MeshPhysicalMaterial({
          color: e.cor,
          roughness: 0.35,
          clearcoat: 0.5,
        }),
      );
      a.scale.z = e.compr;
      t.add(a);
    } else if (e.tipo === "cauda") {
      let a = new CylinderGeometry(1, 1, 1, 14, 28, false);
      i.cauda = new Mesh(a, s);
      i.rest = a.attributes.position.clone();
      i.len = 7 * e.compr;
      t.add(i.cauda);
    } else if (e.tipo === "asa") {
      let a = new Shape();
      a.moveTo(0, 0);
      a.quadraticCurveTo(0.5, 1.6, 1.6, 2.6);
      a.quadraticCurveTo(3.2, 3.5, 4.6, 3.4);
      a.quadraticCurveTo(5.8, 2.6, 6.2, 1.2);
      a.quadraticCurveTo(5.4, 0.2, 5.6, -1.4);
      a.quadraticCurveTo(4.5, -0.9, 3.8, -2.2);
      a.quadraticCurveTo(2.8, -1, 1.8, -1.7);
      a.quadraticCurveTo(1, -0.6, 0, -0.9);
      let o = new ShapeGeometry(a, 14),
        l = o.attributes.position;
      for (let u = 0; u < l.count; u++) l.setZ(u, -0.025 * (l.getX(u) - 1) ** 2);
      o.computeVertexNormals();
      let c = new Group(),
        h = new Group();
      h.add(new Mesh(o, s));
      h.scale.set(r * 0.95 * e.compr, 0.95, 1);
      c.add(h);
      t.add(c);
      i.asa = c;
      i.sinal = r;
      [
        [0, 0, 1.6, 2.6, 0.11],
        [1.6, 2.6, 4.6, 3.4, 0.08],
        [1.6, 2.6, 6.2, 1.2, 0.06],
        [1.6, 2.6, 5.6, -1.4, 0.06],
        [1.6, 2.6, 3.8, -2.2, 0.06],
        [1.6, 2.6, 1.8, -1.7, 0.05],
      ].forEach(([u, d, f, p, v]) => {
        let m = (g) => {
          let M = mistura(u, f, g);
          return new Vec3(M, mistura(d, p, g), -0.025 * (M - 1) ** 2);
        };
        h.add(new Mesh(new TubeGeometry(new CatmullRomCurve3([0, 0.33, 0.66, 1].map(m)), 10, v, 7), s));
      });
    }
  }
  poseMembros(e, t, i) {
    let s = this.J,
      r = this.len,
      a = r.ua + r.fa,
      o = r.th + r.sh,
      l = this.golpeAtual || {};
    this.extras.forEach((c, h) => {
      let { m: u, B: d, s: f } = c,
        p = h * 1.7,
        v = l.tipo === u.golpe ? l.ext : 0;
      c.ext = v;
      let m = this.Qw[OSSO_ID[u.osso]].clone().multiply(c.G.quaternion).invert(),
        g = new Vec3(0, 0, 1).applyQuaternion(m),
        M = f === "r" ? -1 : 1,
        y = Math.sin(t * 2.2 + p),
        x = (w, T, _, b, P, R, I, F) => {
          let { mid: B, end: C } = dobraMembro(new Vec3(), b, R, I, P),
            G = s[OSSO_ID[T]].clone().sub(s[OSSO_ID[w]]),
            X = s[OSSO_ID[_]].clone().sub(s[OSSO_ID[T]]),
            V = C.clone().sub(B),
            te = F || G.clone().cross(X),
            U = B.clone().cross(V);
          U.lengthSq() < 0.02 && (U = P.clone().cross(B).negate());
          let q = giroEntre(G, te, B, U),
            Z = giroEntre(X, te, V, U);
          d[OSSO_ID[w]].quaternion.copy(q);
          d[OSSO_ID[T]].quaternion.copy(q.clone().invert().multiply(Z));
          return Z;
        };
      if (u.tipo === "braco") {
        let w = new Vec3(0.2 * M, 0.02 + y * 0.03, 0.56 + y * 0.03).multiplyScalar(a).lerp(g.clone().multiplyScalar(a * 0.99), v);
        x("upperarm_" + f, "lowerarm_" + f, "hand_" + f, w, new Vec3(0.45 * M, -1, -0.2), r.ua, r.fa);
        this.fingers(f, u.aberta ? 0.15 : 1, (c.fing ||= Object.assign([], d)));
      } else if (u.tipo === "perna") {
        let w = new Vec3(0.05 * M, -0.93, 0.1 + Math.sin(t * 2 + p) * 0.05 + limita(i * 0.01, -0.1, 0.1))
            .multiplyScalar(o)
            .lerp(g.clone().multiplyScalar(o * 0.99), v),
          T = x("thigh_" + f, "calf_" + f, "foot_" + f, w, new Vec3(0, 0.2, 1), r.th, r.sh, new Vec3(1, 0, 0));
        d[OSSO_ID["foot_" + f]].quaternion.copy(T.invert()).slerp(new Quat(), 0.4 + 0.6 * v);
      } else if (u.tipo === "cabeca") {
        d[OSSO_ID.neck_01].quaternion.copy(giro(y * 4 + 38 * v, Math.sin(t * 0.9 + p) * 14 * (1 - v), 0));
        d[OSSO_ID.head].quaternion.copy(giro(-y * 3 - 12 * v, Math.sin(t * 0.7 + p) * 10 * (1 - v), 0));
      } else if (c.asa)
        c.asa.rotation.set(0.1, c.sinal * (0.55 + Math.sin(t * 3) * 0.16 + (this.air ? Math.sin(t * 16) * 0.5 : 0) - v * 0.9), 0);
      else if (c.cauda) {
        let w = c.cauda.geometry,
          T = c.rest,
          _ = w.attributes.position,
          b = [],
          P = c.len / 28,
          R = 0,
          I = 0,
          F = 0;
        for (let B = 0; B <= 28; B++) {
          let C = B / 28;
          b.push([R, I, F]);
          let G = mistura(-0.7, 0.75, C) + Math.sin(t * 2.4 - C * 3 + p) * 0.25 + v * C * 3.6,
            X = Math.sin(t * 1.9 - C * 4 + p) * 0.6 * C * (1 - v);
          R += Math.sin(X) * P;
          I += Math.sin(G) * P;
          F -= Math.cos(G) * Math.cos(X) * P;
        }
        for (let B = 0; B < _.count; B++) {
          let C = limita(0.5 - T.getY(B), 0, 1),
            G = Math.round(C * 28),
            X = b[G],
            V = b[Math.min(28, G + 1)],
            te = b[Math.max(0, G - 1)],
            U = V[1] - te[1],
            q = V[2] - te[2],
            Z = Math.hypot(U, q) || 1,
            xe = mistura(0.42, 0.05, C ** 0.8),
            Pe = T.getX(B) * xe,
            J = T.getZ(B) * xe;
          _.setXYZ(B, X[0] + Pe, X[1] - (q / Z) * J, X[2] + (U / Z) * J);
        }
        _.needsUpdate = true;
        w.computeVertexNormals();
        c.fim = b[28];
      }
    });
  }
  pontas() {
    let e = [];
    this.root.updateMatrixWorld(true);
    for (let t of this.extras)
      t.ext > 0.7 &&
        e.push(
          t.ponta
            ? t.ponta.getWorldPosition(new Vec3())
            : t.fim
              ? t.G.localToWorld(new Vec3(...t.fim))
              : t.G.localToWorld(new Vec3(0, 0.4, 0)),
        );
    return e;
  }
  pickMembro(e) {
    this.root.updateMatrixWorld(true);
    let t = this.meshes.filter((r) => r.userData.membro);
    t.forEach((r) => {
      r.boundingSphere = r.boundingBox = null;
    });
    this.extras.forEach((r) =>
      r.G.traverse((a) => {
        a.isMesh && t.push(a);
      }),
    );
    let i = e.intersectObjects(t, false)[0];
    if (!i) return null;
    let s = this.pick(e);
    return s && s.dist < i.distance - 0.3 ? null : i.object.userData.membro;
  }
  scaleBones(e) {
    let t = e.esc,
      i = e.falta,
      s = (a) => this.bones[OSSO_ID[a]],
      r = (a, o) => s(a).scale.setScalar(o);
    for (let a of ["l", "r"]) {
      let o = a === "l" ? "E" : "D";
      r("upperarm_" + a, i["braco" + o] > 1 ? 0.001 : t["braco" + o]);
      r("lowerarm_" + a, i["braco" + o] ? 0.001 : 1);
      r("hand_" + a, t.maos);
      r("thigh_" + a, i["perna" + o] > 1 ? 0.001 : 1);
      r("calf_" + a, i["perna" + o] ? 0.001 : 1);
      r("foot_" + a, t.pes);
    }
    i.cabeca ? s("head").scale.setScalar(0.001) : s("head").scale.set(t.cabeca, t.cabeca, t.cabeca * t.cabecaCompr);
  }
  sculpt(e, t, i, s, r, a, o) {
    let l = (e.escultura ||= {}),
      c = this.P,
      h = this.N,
      u = [c[t * 3], c[t * 3 + 1], c[t * 3 + 2]];
    for (let f of o && Math.abs(u[0]) > 0.03 ? [1, -1] : [1])
      for (let p = 0; p < NV; p++) {
        if (VIRILHA[p]) continue;
        let v = p * 3,
          m = Math.hypot(c[v] - u[0] * f, c[v + 1] - u[1], c[v + 2] - u[2]);
        if (m >= i) continue;
        let g = (1 - (m / i) ** 2) ** 2 * s,
          M;
        if (r === "alisar") {
          let x = 0,
            w = 0,
            T = 0,
            _ = VIZINHOS.start[p],
            b = VIZINHOS.start[p + 1];
          for (let I = _; I < b; I++) {
            let F = VIZINHOS.list[I] * 3;
            x += c[F];
            w += c[F + 1];
            T += c[F + 2];
          }
          let P = b - _,
            R = Math.min(0.9, g * 6);
          M = [(x / P - c[v]) * R, (w / P - c[v + 1]) * R, (T / P - c[v + 2]) * R];
        } else if (r === "mover") M = [a.x * f * g, a.y * g, a.z * g];
        else {
          let x = (r === "afundar" ? -1 : 1) * g;
          M = [h[v] * x, h[v + 1] * x, h[v + 2] * x];
        }
        let y = l[p] || [0, 0, 0];
        l[p] = y.map((x, w) => {
          let T = limita(x + M[w] * 1e3, -1e6, 1e6);
          c[v + w] += (T - x) / 1e3;
          return Math.round(T);
        });
      }
    this.N = normais(c, TRI, NV);
    let d = this.body.geometry;
    d.attributes.position.array.set(expande(c, 3));
    d.attributes.normal.array.set(expande(this.N, 3));
    d.attributes.position.needsUpdate = d.attributes.normal.needsUpdate = true;
  }
  pick(e) {
    this.root.updateMatrixWorld(true);
    let t = this.meshes.filter((s) => s.geometry.attributes.position.count === NUV && s.skeleton === this.skeleton);
    t.forEach((s) => {
      s.boundingSphere = null;
      s.boundingBox = null;
    });
    let i = e.intersectObjects(t, false)[0];
    return i
      ? {
          v: VERT_DE_UV[i.face.a],
          ponto: i.point,
          dist: i.distance,
          osso: OSSOS[PELE_OSSO[VERT_DE_UV[i.face.a] * 4]].n,
        }
      : null;
  }
  applyExpr() {
    this.meshes.forEach((e) => {
      (e.userData.morph || e === this.body) && (e.morphTargetInfluences = this.expr);
    });
  }
  pose(e, t, i, s = 0) {
    let { J: r, Qw: a, Pw: o, len: l, def: c } = this,
      h = t ? -1 : 1,
      u = c.esc,
      d = l.th + l.sh,
      f = l.ua + l.fa,
      p = (U, q, Z) => new Vec3(Z * h, q, U),
      v = (U, q) => {
        let Z = OSSO_ID[U];
        a[Z].copy(q);
      },
      m = (U) => {
        let q = OSSO_ID[U],
          Z = OSSOS[q].p;
        o[q].copy(r[q]).sub(r[Z]).multiplyScalar(this.Sw[Z]).applyQuaternion(a[Z]).add(o[Z]);
      };
    this.bones.forEach((U, q) => {
      let Z = OSSOS[q].p;
      this.Sw[q] = (Z >= 0 ? this.Sw[Z] : 1) * U.scale.x;
    });
    let g = giro(e.tomba, e.giro * h, 0),
      M = g.clone().multiply(giro(e.lean * 0.35, e.hipYaw * h, e.hipRoll * h)),
      y = this.floor,
      x = p(e.hipF * d, 0, e.hipL * d);
    x.y = y + this.ankle + e.hipH * d + (r[OSSO_ID.pelvis].y - r[OSSO_ID.thigh_l].y);
    let w = new Vec3(0, y, 0);
    x.sub(w).applyQuaternion(g).add(w);
    x.y += e.sobe * d;
    v("Root", new Quat());
    o[0].copy(r[0]);
    v("pelvis", M);
    o[OSSO_ID.pelvis].copy(x);
    let T = (U, q) => {
      m(U);
      v(
        U,
        g
          .clone()
          .multiply(
            giro(
              e.lean * mistura(0.35, 1, q),
              (e.hipYaw + (e.chestYaw - e.hipYaw) * q) * h,
              (e.hipRoll + (e.chestRoll - e.hipRoll) * q) * h,
            ),
          ),
      );
    };
    T("spine_01", 0.25);
    T("spine_02", 0.6);
    T("spine_03", 1);
    m("neck_01");
    m("head");
    let _ = g.clone().multiply(giro(e.headP, e.headY * h, e.headR * h));
    v("neck_01", a[OSSO_ID.spine_03].clone().slerp(_, 0.5));
    m("neck_01");
    m("head");
    v("head", _);
    let b = a[OSSO_ID.spine_03],
      P = g,
      R = (U, q, Z, xe, Pe, J, re) => {
        let _e = "clavicle_" + U,
          we = "upperarm_" + U,
          ae = "lowerarm_" + U,
          W = "hand_" + U,
          se = U === "l" ? 1 : -1;
        m(_e);
        re && o[OSSO_ID[_e]].add(new Vec3(0, -re, 0).applyQuaternion(b));
        let he = limita(q.u, -0.4, 1) * 16,
          Te = limita(q.f - 0.4, -0.3, 0.7) * 22,
          Ae = b.clone().multiply(giro(0, -se * Te, se * he));
        v(_e, Ae);
        m(we);
        let De = this.Sw[OSSO_ID[we]],
          Je = o[OSSO_ID[we]].clone(),
          et = p(q.f, q.u, q.l)
            .multiplyScalar(f * De)
            .applyQuaternion(P)
            .add(Je),
          { mid: Tt, end: _t } = dobraMembro(Je, et, l.ua * De, l.fa * De, Z.clone().applyQuaternion(P)),
          Ln = r[OSSO_ID[ae]].clone().sub(r[OSSO_ID[we]]),
          It = r[OSSO_ID[W]].clone().sub(r[OSSO_ID[ae]]),
          _n = Ln.clone().cross(It),
          rn = Tt.clone().sub(Je),
          vn = _t.clone().sub(Tt),
          O = rn.clone().cross(vn);
        O.lengthSq() < 1e-4 && O.copy(Z).applyQuaternion(P).cross(rn).negate();
        v(we, giroEntre(Ln, _n, rn, O));
        v(ae, giroEntre(It, _n, vn, O));
        o[OSSO_ID[ae]].copy(Tt);
        o[OSSO_ID[W]].copy(_t);
        let wn = r[OSSO_ID["middle_01_" + U]].clone().sub(r[OSSO_ID[W]]),
          Mt = new Quat().setFromUnitVectors(wn.clone().normalize(), It.clone().normalize());
        v(W, a[OSSO_ID[ae]].clone().multiply(new Quat().slerp(Mt, 0.75)));
        this.fingers(U, xe, J);
        let St = OSSO_ID["middle_01_" + U];
        m("middle_01_" + U);
        Pe && Pe.copy(o[St]);
        J && this.commit([_e, we, ae, W], J);
      },
      I = (U) => ({
        f: e[U + "F"],
        u: e[U + "U"],
        l: e[U + "L"],
      }),
      F = (U) => (t ? (U === "hE" ? "r" : "l") : U === "hE" ? "l" : "r"),
      B = p(-0.25, -1, 0.35),
      C = p(-0.25, -1, -0.35),
      G = {
        l: new Vec3(),
        r: new Vec3(),
      };
    R(F("hE"), I("hE"), B, e.mao, G[F("hE")]);
    R(F("hD"), I("hD"), C, e.mao, G[F("hD")]);
    let X = {
        l: new Vec3(),
        r: new Vec3(),
      },
      V = (U, q) => {
        let Z = "thigh_" + q,
          xe = "calf_" + q,
          Pe = "foot_" + q,
          J = "ball_" + q;
        m(Z);
        let re = o[OSSO_ID[Z]].clone(),
          _e = p(e[U + "F"] * d, 0, e[U + "L"] * d);
        _e.y = y + this.ankle * u.pes + e[U + "H"] * d + Math.sin(Math.max(0, e[U + "P"]) * GRAU) * 1.1;
        _e.sub(w).applyQuaternion(g).add(w);
        _e.y += e.sobe * d;
        let we = e[U + "Y"],
          ae = p(1, 0.05, Math.tan(limita(we, -60, 60) * GRAU) * 0.8).applyQuaternion(g),
          { mid: W, end: se } = dobraMembro(re, _e, l.th, l.sh, ae),
          he = r[OSSO_ID[xe]].clone().sub(r[OSSO_ID[Z]]),
          Te = r[OSSO_ID[Pe]].clone().sub(r[OSSO_ID[xe]]),
          Ae = new Vec3(1, 0, 0),
          De = W.clone().sub(re),
          Je = se.clone().sub(W),
          et = De.clone().cross(Je);
        et.lengthSq() < 0.15 && (et = ae.clone().cross(De).negate());
        v(Z, giroEntre(he, Ae, De, et));
        v(xe, giroEntre(Te, Ae, Je, et));
        o[OSSO_ID[xe]].copy(W);
        o[OSSO_ID[Pe]].copy(se);
        let Tt = g.clone().multiply(giro(e[U + "P"], we * h, 0));
        v(Pe, e[U + "T"] ? Tt.slerp(a[OSSO_ID[xe]].clone().multiply(giro(e[U + "P"], 0, 0)), e[U + "T"]) : Tt);
        v(J, a[OSSO_ID[Pe]].clone().multiply(giro(-Math.max(0, e[U + "P"]) * 0.75 * (1 - e[U + "T"]), 0, 0)));
        X[q].copy(se);
      },
      te = (U) => (t ? (U === "pE" ? "r" : "l") : U === "pE" ? "l" : "r");
    V("pE", te("pE"));
    V("pD", te("pD"));
    this.commit(
      OSSOS.map((U) => U.n).filter((U) => !/^(index|middle|ring|pinky|thumb)/.test(U)),
      this.bones,
    );
    this.bones[OSSO_ID.pelvis].position.copy(o[OSSO_ID.pelvis]).sub(r[0]);
    this.points = {
      hE: G[F("hE")],
      hD: G[F("hD")],
      pE: X[te("pE")],
      pD: X[te("pD")],
      cabeca: o[OSSO_ID.head].clone().add(new Vec3(0, 0.6, 1.2).applyQuaternion(_)),
    };
    this.expr[0] = e.pisca;
    this.expr[1] = e.raiva;
    this.expr[2] = e.boca;
    this.poseMembros(e, i, s);
  }
  commit(e, t) {
    let i = new Quat();
    e.forEach((s) => {
      let r = OSSO_ID[s],
        a = OSSOS[r].p;
      a < 0 || t[r].quaternion.copy(i.copy(this.Qw[a]).invert().multiply(this.Qw[r]));
    });
  }
  fingers(e, t, i = this.bones) {
    let s = this.J,
      r = s[OSSO_ID["index_01_" + e]],
      a = s[OSSO_ID["pinky_01_" + e]],
      o = s[OSSO_ID["hand_" + e]],
      l = r.clone().sub(a).normalize(),
      c = s[OSSO_ID["middle_01_" + e]].clone().sub(o),
      h = l.clone().cross(c).normalize(),
      u = h.y < 0 ? 1 : -1;
    ["index", "middle", "ring", "pinky"].forEach((m, g) =>
      [78, 95, 62].forEach((M, y) =>
        i[OSSO_ID[`${m}_0${y + 1}_${e}`]].quaternion.setFromAxisAngle(l, u * M * GRAU * (0.12 + 0.88 * t) * (1 - 0.03 * g)),
      ),
    );
    let d = s[OSSO_ID["thumb_01_" + e]],
      f = s[OSSO_ID["thumb_03_" + e]],
      p = f.clone().sub(d).normalize(),
      v = p
        .clone()
        .cross(h.clone().multiplyScalar(u).add(l.clone().multiplyScalar(-0.9)))
        .normalize();
    [18, 38, 55].forEach((m, g) => i[OSSO_ID[`thumb_0${g + 1}_${e}`]].quaternion.setFromAxisAngle(v, m * GRAU * t));
  }
};
export {
  RECURSOS,
  meta,
  escalaQ,
  NV,
  buffer,
  TIPOS_ARRAY,
  temArr,
  arr,
  limita,
  mistura,
  suave,
  BASE,
  N_BASE,
  VERT_DE_UV,
  INDICE,
  UV,
  PELE_OSSO,
  PELE_PESO,
  TRI,
  cacheAlvos,
  alvo,
  aplicaAlvo,
  OSSOS,
  OSSO_ID,
  juntas,
  JUNTAS_BASE,
  junta,
  pesosDe,
  dedosDe,
  PESO,
  VIZINHOS,
  normais,
  NORMAIS_BASE,
  REF,
  PELOS,
  FAIXAS_ALTURA,
  alturaFaixa,
  ALTURAS_BASE,
  zonasDoCorpo,
  zonaAtual,
  canonico,
  BRACO,
  alisa,
  regiaoPeito,
  PEITO_P,
  PEITO_G,
  PESO_PEITO,
  VIRILHA,
  VIRILHA_IDX,
  carregador,
  cacheTex,
  textura,
  ruido,
  mapaNormal,
  MAPAS,
  materialPele,
  ESTAMPAS,
  TECIDOS,
  OPCOES,
  materialCasca,
  abaixoVirilha,
  PERNA,
  ponto,
  CASCAS,
  PECAS_PRONTAS,
  PECAS,
  geometriaCasca,
  NUV,
  expande,
  UV_OSSO,
  UV_PESO,
  geometriaCorpo,
  NOMES_EXPR,
  EXPR,
  cachePesos,
  pesosPeca,
  geometriaPeca,
  Vec3,
  Quat,
  CIMA,
  _ex,
  _ez,
  GRAU,
  _m1,
  _m2,
  baseDe,
  giroEntre,
  giro,
  dobraMembro,
  geometriaGarra,
  _fio,
  texturaFio,
  CABELOS,
  Lutador,
};
