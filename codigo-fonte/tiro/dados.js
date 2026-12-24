import { OPCOES, PECAS, CABELOS } from "./corpo.js";
var MEDIDAS = {
  corpo: [
    [
      "Ombros e braços",
      [
        ["ombroLargura", "Largura dos ombros"],
        ["ombroMusculo", "Músculo dos ombros"],
        ["bracoMusculo", "Bíceps e tríceps"],
        ["bracoGrossura", "Grossura do braço"],
        ["antebraco", "Antebraço"],
        ["bracoCompr", "Comprimento do braço"],
        ["antebracoCompr", "Comprimento do antebraço"],
        ["mao", "Tamanho das mãos"],
      ],
    ],
    [
      "Tronco",
      [
        ["peitoral", "Peitoral"],
        ["costas", "Costas (dorsal)"],
        ["troncoV", "Tronco em V"],
        ["troncoFundo", "Profundidade do tronco"],
        ["troncoAltura", "Altura do tronco"],
        ["cintura", "Cintura"],
        ["abdomen", "Abdômen"],
        ["barriga", "Barriga"],
        ["pescocoGrossura", "Grossura do pescoço"],
        ["pescocoAltura", "Altura do pescoço"],
      ],
    ],
    [
      "Quadril e pernas",
      [
        ["quadril", "Quadril"],
        ["gluteo", "Glúteos"],
        ["coxaMusculo", "Músculo da coxa"],
        ["coxaGrossura", "Grossura da coxa"],
        ["panturrilha", "Panturrilha"],
        ["coxaCompr", "Comprimento da coxa"],
        ["canelaCompr", "Comprimento da canela"],
        ["pe", "Tamanho dos pés"],
      ],
    ],
  ],
  rosto: [
    [
      "Formato",
      [
        ["rostoIdade", "Idade"],
        ["rostoLargura", "Largura"],
        ["rostoAltura", "Altura"],
        ["rostoQuadrado", "Oval / quadrado"],
        ["rostoGordura", "Rosto cheio"],
        ["testa", "Testa"],
        ["macas", "Maçãs do rosto"],
        ["bochecha", "Bochechas"],
      ],
    ],
    [
      "Queixo",
      [
        ["mandibula", "Mandíbula"],
        ["queixoLargura", "Largura do queixo"],
        ["queixoAltura", "Altura do queixo"],
        ["queixoFrente", "Queixo para a frente"],
      ],
    ],
    [
      "Nariz e boca",
      [
        ["narizLargura", "Largura do nariz"],
        ["narizCompr", "Comprimento do nariz"],
        ["narizFrente", "Nariz para a frente"],
        ["narizOsso", "Osso do nariz"],
        ["narizPonta", "Ponta do nariz"],
        ["bocaLargura", "Largura da boca"],
        ["labioCima", "Lábio de cima"],
        ["labioBaixo", "Lábio de baixo"],
      ],
    ],
    [
      "Olhos e orelhas",
      [
        ["olhoTamanho", "Tamanho dos olhos"],
        ["olhoAbertura", "Abertura dos olhos"],
        ["olhoDistancia", "Distância dos olhos"],
        ["olhoCanto", "Canto dos olhos"],
        ["sobrancelhaAltura", "Altura da sobrancelha"],
        ["sobrancelhaAngulo", "Ângulo da sobrancelha"],
        ["orelhaTamanho", "Tamanho das orelhas"],
        ["orelhaAbano", "Orelhas de abano"],
        ["orelhaPonta", "Orelha pontuda"],
      ],
    ],
  ],
};
var NOMES_MEDIDAS = Object.values(MEDIDAS)
  .flat()
  .flatMap((n) => n[1].map((e) => e[0]));
var contador = 0;
var novoId = (n) => n + Date.now().toString(36) + (contador++).toString(36) + Math.random().toString(36).slice(2, 5);
var PECA_PADRAO = {
  cor: "#1f2937",
  cor2: "#e5e7eb",
  estampa: "liso",
  tecido: "algodao",
  manga: 0.2,
  comprimento: 0.5,
  gola: 0.2,
  folga: 0.2,
  cintura: 0.35,
  tingir: false,
  semBarra: false,
  oculta: false,
};
var novaPeca = (n, e = {}) => ({
  ...PECA_PADRAO,
  id: novoId("r"),
  tipo: n,
  ...e,
});
var GUARDA_ROUPA = [
  [
    "Partes de cima",
    [
      ["Colete tático", "colete", { cor: "#23272b", cor2: "#0f1113", comprimento: 0.6, folga: 0.4, semBarra: true, tecido: "couro" }],
      [
        "Regata",
        "malha",
        {
          manga: 0.055,
          comprimento: 0.9,
          gola: 0.5,
          folga: 0.15,
        },
      ],
      [
        "Camisa justa",
        "malha",
        {
          manga: 0.4,
          comprimento: 0.95,
          gola: 0.15,
          folga: 0.05,
          tecido: "lycra",
        },
      ],
      [
        "Manga longa",
        "malha",
        {
          manga: 1,
          comprimento: 0.95,
          gola: 0.1,
          folga: 0.05,
          tecido: "lycra",
        },
      ],
      [
        "Top esportivo",
        "malha",
        {
          manga: 0.035,
          comprimento: 0.3,
          gola: 0.42,
          folga: 0,
          tecido: "lycra",
        },
      ],
      [
        "Camiseta larga",
        "camiseta",
        {
          cor: "#d1d5db",
        },
      ],
      ["Camisa listrada", "camisa", {}],
      ["Jaqueta", "jaqueta", {}],
      ["Paletó e gravata", "paleto", {}],
      ["Macacão", "macacao", {}],
    ],
  ],
  [
    "Partes de baixo",
    [
      [
        "Short de luta",
        "baixo",
        {
          comprimento: 0.24,
          cintura: 0.4,
          folga: 0.55,
          tecido: "cetim",
          estampa: "listraLado",
        },
      ],
      [
        "Short curto",
        "baixo",
        {
          comprimento: 0.13,
          cintura: 0.35,
          folga: 0,
          tecido: "lycra",
        },
      ],
      [
        "Bermuda",
        "baixo",
        {
          comprimento: 0.47,
          cintura: 0.35,
          folga: 0.6,
        },
      ],
      [
        "Legging",
        "baixo",
        {
          comprimento: 0.97,
          cintura: 0.5,
          folga: 0,
          tecido: "lycra",
        },
      ],
      [
        "Calça",
        "baixo",
        {
          comprimento: 1,
          cintura: 0.4,
          folga: 0.35,
        },
      ],
      ["Calça jeans", "jeans", {}],
      ["Short jeans", "shortJeans", {}],
      ["Saia", "saia", {}],
      ["Calça social", "calcaSocial", {}],
    ],
  ],
  [
    "Mãos e braços",
    [
      [
        "Luvas de boxe",
        "luvas",
        {
          cor: "#b91c1c",
          folga: 0.4,
        },
      ],
      [
        "Luvas de MMA",
        "luvaMMA",
        {
          cor: "#111318",
          cor2: "#b91c1c",
          tecido: "couro",
        },
      ],
      [
        "Faixas nas mãos",
        "faixas",
        {
          cor: "#e7e2d6",
          cor2: "#cfc8b6",
          comprimento: 0.5,
        },
      ],
      [
        "Munhequeiras",
        "munhequeira",
        {
          cor: "#111318",
        },
      ],
      [
        "Cotoveleiras",
        "cotoveleira",
        {
          cor: "#111318",
        },
      ],
    ],
  ],
  [
    "Pernas e pés",
    [
      [
        "Botas de luta",
        "botas",
        {
          cor: "#111318",
          comprimento: 0.45,
          tecido: "couro",
        },
      ],
      [
        "Caneleiras",
        "caneleira",
        {
          cor: "#111318",
          tecido: "couro",
        },
      ],
      [
        "Joelheiras",
        "joelheira",
        {
          cor: "#111318",
        },
      ],
      [
        "Meias",
        "meias",
        {
          cor: "#f3f4f6",
          cor2: "#1f2937",
          comprimento: 0.4,
        },
      ],
      ["Sapato", "sapato", {}],
      ["Sapato social", "sapatoSocial", {}],
    ],
  ],
  [
    "Acessórios",
    [
      [
        "Cinturão",
        "cinturao",
        {
          cor: "#111318",
          cor2: "#d4a017",
          tecido: "couro",
        },
      ],
      [
        "Faixa na cabeça",
        "faixaCabeca",
        {
          cor: "#b91c1c",
        },
      ],
      ["Chapéu", "chapeu", {}],
    ],
  ],
];
var peca = (n, e) => {
  for (let [, t] of GUARDA_ROUPA)
    for (let [i, s, r] of t)
      if (i === n)
        return novaPeca(s, {
          ...r,
          ...e,
        });
};
var PADRAO = {
  versao: 3,
  nome: "Novo lutador",
  speed: 4.8,
  jumpForce: 14,
  maxHp: 100,
  sexo: "m",
  traco: "europeu",
  musculo: 0.7,
  definicao: 0.5,
  gordura: 0.45,
  altura: 0.1,
  proporcao: 0.6,
  busto: 0,
  pele: "m1",
  tom: 0,
  tinta: "#ffffff",
  tintaForca: 0,
  suor: 0.35,
  olhos: "brown",
  sobrancelha: "006",
  cabelo: {
    tipo: "short02",
    cor: "#2a1a12",
    volume: 0,
  },
  barba: {
    tipo: "nenhuma",
  },
  esc: {
    cabeca: 1,
    cabecaCompr: 1,
    bracoE: 1,
    bracoD: 1,
    maos: 1,
    pes: 1,
  },
  falta: {
    bracoE: 0,
    bracoD: 0,
    pernaE: 0,
    pernaD: 0,
    cabeca: 0,
  },
  extras: {
    garras: false,
    cor: "#3b2a24",
    tamanho: 1,
  },
};
var MEMBROS = {
  braco: ["Braço", "spine_03", [1.3, 1, 0.25], [0, 0, 0]],
  perna: ["Perna", "pelvis", [0.75, -0.3, -0.45], [0, 0, 0]],
  cabeca: ["Cabeça", "spine_03", [1.15, 2.6, 0], [0, 0, -16]],
  cauda: ["Cauda", "pelvis", [0, 0.35, -0.75], [0, 0, 0]],
  asa: ["Asa", "spine_03", [0.45, 1.1, -0.75], [0, 0, 0]],
  chifre: ["Chifre", "head", [0.45, 1.12, 0.62], [0, 0, 0]],
  bola: ["Bola (nariz de palhaço)", "head", [0, 0, 1.62], [0, 0, 0]],
};
var novoMembro = (n, e = "e", t = {}) => {
  let [, i, s, r] = MEMBROS[n],
    a = e === "d" ? -1 : 1;
  return {
    id: novoId("m"),
    tipo: n,
    lado: e,
    osso: i,
    pos: [s[0] * a, s[1], s[2]],
    giro: [r[0], r[1] * a, r[2] * a],
    tam: 1,
    compr: 1,
    golpe:
      {
        braco: "punch",
        perna: "extra",
        cabeca: "none",
        cauda: "extra",
      }[n] || "none",
    cor:
      {
        bola: "#d01818",
        braco: "#c99472",
        perna: "#c99472",
        cabeca: "#c99472",
      }[n] || "#3b2a24",
    pintar: false,
    aberta: false,
    ...t,
  };
};
var membrosDeExtras = (n = {}) => {
  let e = n.cor
      ? {
          cor: n.cor,
        }
      : {},
    t = {
      tam: n.tamanho || 1,
      ...e,
    },
    i = [];
  if (n.bracos)
    for (let s of ["e", "d"])
      i.push(
        novoMembro("braco", s, {
          pos: [s === "e" ? 1.3 : -1.3, 0.75, 0.25],
          golpe: s === "e" ? "special" : "punch",
        }),
      );
  n.cauda && i.push(novoMembro("cauda", "e", t));
  n.asas && i.push(novoMembro("asa", "e", t), novoMembro("asa", "d", t));
  n.chifres && i.push(novoMembro("chifre", "e", t), novoMembro("chifre", "d", t));
  return i;
};
var lutador = (n = {}) => {
  let e = structuredClone(PADRAO);
  for (let t in n)
    e[t] =
      n[t] && typeof n[t] == "object" && !Array.isArray(n[t]) && e[t]
        ? {
            ...e[t],
            ...n[t],
          }
        : n[t];
  e.membros = n.membros || membrosDeExtras(n.extras);
  e.id = n.id || novoId("c");
  e.d = n.d || {};
  e.roupas = n.roupas || [];
  return e;
};
// Roupa de combate para os mesmos lutadores do jogo de luta.
var FARDAS = {
  p_bruno: () => [
    peca("Calça", { cor: "#4a5138", cor2: "#2c3122", estampa: "camuflado", comprimento: 0.84 }),
    peca("Regata", { cor: "#15171a", cor2: "#15171a" }),
    peca("Botas de luta", { cor: "#1c1a17", cor2: "#0e0d0c", comprimento: 0.35 }),
    peca("Luvas de MMA", { cor2: "#c81e1e" }),
    peca("Colete tático", { cor: "#2b3026", cor2: "#c81e1e", semBarra: true }),
  ],
  p_dandara: () => [
    peca("Legging", { cor: "#3b1f63", cor2: "#eab308" }),
    peca("Top esportivo", { cor: "#d98a06", cor2: "#15803d" }),
    peca("Botas de luta", { cor: "#17131d", cor2: "#eab308", comprimento: 0.5 }),
    peca("Luvas de MMA", { cor2: "#eab308" }),
    peca("Colete tático", { cor: "#241a35", cor2: "#eab308", semBarra: true }),
  ],
  p_ravi: () => [
    peca("Calça", { cor: "#1c3b2a", cor2: "#0f1f17", estampa: "camuflado", comprimento: 0.84 }),
    peca("Camisa justa", { cor: "#d8dade", cor2: "#9ca3af", folga: 0.45 }),
    peca("Botas de luta", { cor: "#2a2118" }),
    peca("Luvas de MMA", { cor2: "#eab308" }),
    peca("Joelheiras"),
  ],
  p_marina: () => [
    peca("Calça", { cor: "#1b2530", cor2: "#0e9fb5", estampa: "listraLado", folga: 0.15, comprimento: 0.84 }),
    peca("Regata", { cor: "#0e9fb5", cor2: "#14161b" }),
    peca("Botas de luta", { cor: "#111318" }),
    peca("Luvas de MMA", { cor2: "#0e9fb5" }),
    peca("Colete tático", { cor: "#14202a", cor2: "#0e9fb5", semBarra: true }),
  ],
  p_cabeca: () => [
    peca("Bermuda", { cor: "#1f2937", cor2: "#ef4444" }),
    peca("Regata", { cor: "#1d4ed8" }),
    peca("Botas de luta", { cor2: "#ef4444" }),
    peca("Colete tático", { cor: "#1b2333", cor2: "#ef4444", semBarra: true }),
  ],
  p_4bracos: () => [
    peca("Bermuda", { cor: "#065f46", cor2: "#f59e0b" }),
    peca("Botas de luta", { cor2: "#f59e0b" }),
    peca("Faixas nas mãos"),
    peca("Cinturão"),
  ],
  p_cauda: () => [
    peca("Calça", { cor: "#1e1b4b", comprimento: 0.84 }),
    peca("Regata", { cor: "#5b21b6", cor2: "#ec4899" }),
    peca("Botas de luta", { comprimento: 0.8, cor2: "#ec4899" }),
  ],
};
var elencoTiro = () => elencoPadrao().map((l) => ({ ...l, roupas: FARDAS[l.id]?.() || l.roupas }));
var elencoPadrao = () => [
  lutador({
    id: "p_bruno",
    nome: "Bruno Touro",
    definicao: 0.9,
    musculo: 1,
    gordura: 0.42,
    altura: 0.25,
    proporcao: 0.9,
    speed: 4.6,
    jumpForce: 13.5,
    maxHp: 110,
    d: {
      peitoral: 0.5,
      ombroMusculo: 0.5,
      bracoMusculo: 0.5,
      costas: 0.4,
      troncoV: 0.5,
      abdomen: 0.5,
      mandibula: 0.4,
      antebraco: 0.4,
    },
    cabelo: {
      tipo: "short02",
      cor: "#2a1a12",
    },
    barba: {
      tipo: "curta",
    },
    pele: "m1",
    tom: -0.12,
    roupas: [
      peca("Short de luta", {
        cor: "#14161b",
        cor2: "#c81e1e",
      }),
      peca("Luvas de boxe", {
        cor: "#b01818",
        cor2: "#14161b",
      }),
      peca("Botas de luta", {
        cor: "#14161b",
        cor2: "#c81e1e",
      }),
    ],
  }),
  lutador({
    id: "p_dandara",
    nome: "Dandara Fúria",
    sexo: "f",
    traco: "africano",
    pele: "f4",
    musculo: 0.72,
    gordura: 0.6,
    altura: 0.2,
    proporcao: 0.8,
    busto: 0.35,
    speed: 5,
    jumpForce: 14.5,
    d: {
      quadril: 0.45,
      gluteo: 0.4,
      coxaMusculo: 0.4,
      cintura: -0.3,
      abdomen: 0.4,
      ombroMusculo: 0.3,
    },
    cabelo: {
      tipo: "afro01",
      cor: "#17100d",
      volume: 0.6,
    },
    sobrancelha: "001",
    suor: 0.45,
    roupas: [
      peca("Legging", {
        cor: "#4c1d95",
        cor2: "#eab308",
      }),
      peca("Top esportivo", {
        cor: "#d98a06",
        cor2: "#15803d",
      }),
      peca("Faixas nas mãos"),
    ],
  }),
  lutador({
    id: "p_ravi",
    nome: "Ravi Aço",
    definicao: 1,
    traco: "africano",
    pele: "m4",
    musculo: 0.92,
    gordura: 0.38,
    altura: 0.45,
    proporcao: 0.9,
    maxHp: 105,
    d: {
      troncoV: 0.5,
      abdomen: 0.6,
      peitoral: 0.3,
    },
    cabelo: {
      tipo: "raspado",
      cor: "#0e0b0a",
    },
    barba: {
      tipo: "rala",
    },
    roupas: [
      peca("Regata", {
        cor: "#d8dade",
        cor2: "#9ca3af",
      }),
      peca("Bermuda", {
        cor: "#1c3b2a",
        cor2: "#0f1f17",
        estampa: "camuflado",
      }),
      peca("Luvas de MMA", {
        cor2: "#eab308",
      }),
      peca("Caneleiras"),
    ],
  }),
  lutador({
    id: "p_marina",
    nome: "Marina Trovão",
    sexo: "f",
    pele: "f1",
    musculo: 0.75,
    gordura: 0.52,
    altura: 0.1,
    proporcao: 0.8,
    busto: 0.25,
    speed: 5.2,
    jumpForce: 14.5,
    maxHp: 95,
    olhos: "green",
    d: {
      quadril: 0.35,
      gluteo: 0.4,
      coxaMusculo: 0.5,
      cintura: -0.3,
      abdomen: 0.4,
    },
    cabelo: {
      tipo: "ponytail01",
      cor: "#6d2f16",
    },
    sobrancelha: "001",
    roupas: [
      peca("Short de luta", {
        cor: "#14161b",
        cor2: "#0e9fb5",
        folga: 0.35,
        comprimento: 0.19,
      }),
      peca("Top esportivo", {
        cor: "#0e9fb5",
        cor2: "#14161b",
      }),
      peca("Luvas de MMA", {
        cor2: "#0e9fb5",
      }),
      peca("Joelheiras"),
    ],
  }),
  lutador({
    id: "p_cabeca",
    nome: "Cabeça Comprida",
    pele: "m2",
    musculo: 0.8,
    gordura: 0.4,
    altura: -0.1,
    esc: {
      cabeca: 1.12,
      cabecaCompr: 1.55,
    },
    cabelo: {
      tipo: "short04",
      cor: "#7f1d1d",
    },
    d: {
      queixoAltura: 0.5,
      narizFrente: 0.4,
    },
    roupas: [
      peca("Regata", {
        cor: "#1d4ed8",
      }),
      peca("Short de luta", {
        cor: "#1f2937",
        cor2: "#ef4444",
      }),
      peca("Faixas nas mãos"),
    ],
  }),
  lutador({
    id: "p_4bracos",
    nome: "4 Braços + 1 Perna",
    definicao: 0.9,
    pele: "m5",
    traco: "africano",
    musculo: 1,
    gordura: 0.45,
    altura: 0.3,
    jumpForce: 15,
    speed: 5.2,
    maxHp: 110,
    extras: {
      bracos: true,
    },
    falta: {
      pernaE: true,
    },
    cabelo: {
      tipo: "careca",
      cor: "#17100d",
    },
    barba: {
      tipo: "media",
    },
    d: {
      coxaMusculo: 0.8,
      panturrilha: 0.6,
      peitoral: 0.4,
    },
    roupas: [
      peca("Short de luta", {
        cor: "#065f46",
        cor2: "#f59e0b",
      }),
      peca("Faixas nas mãos"),
      peca("Cinturão"),
    ],
  }),
  lutador({
    id: "p_cauda",
    nome: "Cauda + Braço Gigante",
    sexo: "f",
    pele: "f3",
    musculo: 0.85,
    gordura: 0.5,
    altura: 0.2,
    busto: 0.1,
    speed: 4.5,
    maxHp: 115,
    esc: {
      bracoE: 1.4,
    },
    extras: {
      cauda: true,
      garras: true,
      cor: "#7a1d4f",
      tamanho: 1,
    },
    cabelo: {
      tipo: "long01",
      cor: "#3b1a6b",
    },
    sobrancelha: "001",
    olhos: "grey",
    roupas: [
      peca("Regata", {
        cor: "#5b21b6",
        cor2: "#ec4899",
      }),
      peca("Short curto", {
        cor: "#1e1b4b",
      }),
      peca("Botas de luta", {
        comprimento: 0.8,
      }),
    ],
  }),
];
var GUARDA = {
  hipF: 0,
  hipL: 0,
  hipH: 0.915,
  hipYaw: -38,
  hipRoll: 0,
  lean: 9,
  chestYaw: -46,
  chestRoll: 0,
  headP: 6,
  headY: -8,
  headR: 0,
  tomba: 0,
  giro: 0,
  sobe: 0,
  hEF: 0.52,
  hEU: 0.06,
  hEL: -0.2,
  hDF: 0.4,
  hDU: 0.1,
  hDL: 0.16,
  pEF: 0.27,
  pEH: 0,
  pEL: 0.12,
  pEY: -14,
  pEP: 0,
  pET: 0,
  pDF: -0.3,
  pDH: 0,
  pDL: -0.14,
  pDY: -48,
  pDP: 18,
  pDT: 0,
  mao: 1,
  golpeBraco: 0,
  pisca: 0,
  raiva: 0.55,
  boca: 0,
};
var variacao = (n, e = GUARDA) => ({
  ...e,
  ...n,
});
var POSES = {
  guarda: GUARDA,
  salto: variacao({
    hipH: 1.02,
    lean: 14,
    pEF: 0.24,
    pEH: 0.46,
    pEP: 25,
    pDF: -0.2,
    pDH: 0.26,
    pDP: 50,
    hDF: 0.3,
    hDU: -0.1,
  }),
  jabP: variacao({
    hipF: -0.04,
    chestYaw: -36,
    hEF: 0.36,
    hEU: 0,
  }),
  jab: variacao({
    hipF: 0.13,
    hipH: 0.9,
    lean: 13,
    hipYaw: -50,
    chestYaw: -64,
    headY: -6,
    hEF: 1,
    hEU: 0.1,
    hEL: -0.13,
    hDF: 0.34,
    hDU: 0.12,
    hDL: 0.24,
    pEF: 0.44,
    pDP: 32,
    raiva: 1,
    boca: 0.25,
    golpeBraco: 1,
  }),
  cruzadoP: variacao({
    hipF: -0.03,
    hipH: 0.9,
    chestYaw: -62,
    hDF: 0.24,
    hDU: -0.02,
    hDL: 0,
  }),
  cruzado: variacao({
    hipF: 0.2,
    hipH: 0.88,
    lean: 18,
    hipYaw: 18,
    chestYaw: 44,
    headY: 4,
    hDF: 1,
    hDU: 0.08,
    hDL: 0.16,
    hEF: 0.3,
    hEU: 0.08,
    hEL: -0.12,
    pEF: 0.42,
    pDF: -0.28,
    pDY: 10,
    pDP: 52,
    raiva: 1,
    boca: 0.45,
    golpeBraco: 1,
  }),
  ganchoP: variacao({
    hipF: 0.06,
    hipH: 0.76,
    lean: 26,
    chestYaw: -66,
    chestRoll: -8,
    hDF: 0.22,
    hDU: -0.5,
    hDL: -0.02,
  }),
  gancho: variacao({
    hipF: 0.24,
    hipH: 0.97,
    lean: -4,
    hipYaw: 26,
    chestYaw: 48,
    headP: -4,
    hDF: 0.66,
    hDU: 0.34,
    hDL: 0.14,
    hEF: 0.28,
    hEU: 0.04,
    pEF: 0.4,
    pDF: -0.16,
    pDY: 20,
    pDP: 55,
    raiva: 1,
    boca: 0.6,
    golpeBraco: 1,
  }),
  chuteP: variacao({
    hipF: 0.05,
    hipYaw: 4,
    chestYaw: -20,
    lean: 0,
    pEF: 0.12,
    pEY: -50,
    pDF: 0.22,
    pDH: 0.6,
    pDL: -0.34,
    pDY: 20,
    pDP: 40,
    pDT: 1,
  }),
  chute: variacao({
    hipF: 0.14,
    hipH: 0.95,
    hipYaw: 66,
    hipRoll: -14,
    chestYaw: 26,
    chestRoll: -26,
    lean: -16,
    headP: 8,
    headY: 6,
    pEF: 0.1,
    pEY: 90,
    pEP: 14,
    pDF: 1.16,
    pDH: 1.02,
    pDL: 0.06,
    pDY: 60,
    pDP: 58,
    pDT: 1,
    hDF: -0.35,
    hDU: -0.42,
    hDL: -0.3,
    hEF: 0.38,
    hEU: 0.06,
    raiva: 1,
    boca: 0.6,
  }),
  aereoP: variacao({
    hipH: 1.04,
    hipYaw: -10,
    lean: 14,
    pEF: 0.18,
    pEH: 0.5,
    pDF: 0.1,
    pDH: 0.55,
    pDT: 1,
    pDP: 30,
  }),
  aereo: variacao({
    hipH: 1.06,
    hipYaw: 20,
    chestYaw: 0,
    lean: -14,
    pEF: 0.05,
    pEH: 0.52,
    pEP: 40,
    pET: 0.6,
    pDF: 0.98,
    pDH: 0.66,
    pDL: 0,
    pDT: 1,
    pDP: -20,
    hDF: -0.25,
    hDU: -0.35,
    hDL: -0.3,
    hEF: 0.42,
    hEU: 0,
    raiva: 1,
    boca: 0.7,
  }),
  cabecadaP: variacao({
    lean: -14,
    headP: -20,
  }),
  cabecada: variacao({
    hipF: 0.24,
    hipH: 0.84,
    lean: 46,
    headP: 34,
    chestYaw: 0,
    hipYaw: 0,
    pEF: 0.4,
    raiva: 1,
    boca: 0.5,
  }),
  especialP: variacao({
    hipF: -0.08,
    hipH: 0.74,
    lean: 24,
    chestYaw: -80,
    hipYaw: -60,
    hEF: 0.25,
    hEU: -0.3,
    hDF: 0.1,
    hDU: -0.45,
    raiva: 1,
  }),
  especial: variacao({
    hipF: 0.3,
    hipH: 1,
    hipYaw: 70,
    hipRoll: -20,
    chestYaw: 34,
    chestRoll: -30,
    lean: -14,
    pEF: 0.18,
    pEH: 0.12,
    pEY: 70,
    pEP: 45,
    pDF: 1.3,
    pDH: 1,
    pDL: 0,
    pDT: 1,
    pDP: 58,
    hDF: -0.4,
    hDU: -0.2,
    hDL: -0.5,
    hEF: 0.3,
    hEU: 0.05,
    raiva: 1,
    boca: 1,
  }),
  dorAlto: variacao({
    hipF: -0.12,
    lean: -20,
    chestYaw: -20,
    headP: -34,
    headY: 24,
    headR: 10,
    hEF: 0.42,
    hEU: -0.22,
    hDF: 0.25,
    hDU: -0.4,
    hDL: -0.1,
    pDF: -0.4,
    raiva: 1,
    pisca: 1,
    boca: 0.8,
    mao: 0.6,
  }),
  dorBaixo: variacao({
    hipF: -0.22,
    hipH: 0.84,
    lean: 40,
    chestYaw: -30,
    headP: 38,
    hEF: 0.42,
    hEU: -0.55,
    hEL: -0.2,
    hDF: 0.36,
    hDU: -0.6,
    hDL: 0.2,
    pDF: -0.4,
    raiva: 1,
    pisca: 1,
    boca: 1,
    mao: 0.7,
  }),
  quedaA: variacao({
    tomba: -42,
    sobe: 0.16,
    lean: -14,
    headP: -10,
    hipYaw: -10,
    chestYaw: -10,
    hEF: 0.4,
    hEU: 0.2,
    hEL: 0.3,
    hDF: 0.35,
    hDU: 0.25,
    hDL: -0.3,
    pEF: 0.3,
    pEH: 0.2,
    pDF: 0.02,
    pDH: 0.05,
    pDP: 0,
    mao: 0.2,
    raiva: 0.6,
    pisca: 1,
    boca: 0.8,
  }),
  queda: variacao({
    tomba: -88,
    sobe: 0.13,
    lean: 0,
    hipH: 0.96,
    headP: 4,
    headY: 34,
    hipYaw: -8,
    chestYaw: -4,
    hEF: 0.02,
    hEU: 0.1,
    hEL: 0.95,
    hDF: 0.02,
    hDU: -0.55,
    hDL: -0.72,
    pEF: 0.12,
    pEH: 0.16,
    pEL: 0.18,
    pEY: 20,
    pDF: -0.06,
    pDH: 0.02,
    pDL: -0.2,
    pDY: -30,
    pDP: 10,
    mao: 0.25,
    raiva: 0,
    pisca: 1,
    boca: 0.35,
  }),
  defesa: variacao({
    hipH: 0.88,
    lean: 15,
    headP: 18,
    headY: -4,
    chestYaw: -30,
    hEF: 0.3,
    hEU: 0.25,
    hEL: -0.04,
    hDF: 0.27,
    hDU: 0.21,
    hDL: 0.07,
    raiva: 0.8,
  }),
  esquiva: variacao({
    hipF: -0.18,
    hipH: 0.86,
    lean: -16,
    headP: -12,
    chestYaw: -50,
    hEF: 0.3,
    hEU: 0.18,
    hDF: 0.22,
    hDU: 0.15,
    pEF: 0.12,
    pDF: -0.42,
    pDP: 30,
    raiva: 0.7,
  }),
  rasteiraP: variacao({
    hipH: 0.55,
    lean: 30,
    chestYaw: -10,
    hipYaw: -10,
    hEF: 0.45,
    hEU: -0.55,
    hDF: 0.25,
    hDU: -0.55,
    pEF: 0.25,
    pDF: -0.25,
    pDP: 20,
  }),
  rasteira: variacao({
    hipF: -0.05,
    hipH: 0.42,
    lean: 36,
    hipYaw: 10,
    chestYaw: 0,
    headP: 10,
    hEF: 0.5,
    hEU: -0.62,
    hEL: -0.1,
    hDF: 0.05,
    hDU: -0.65,
    hDL: 0.12,
    pEF: -0.1,
    pEH: 0,
    pEY: -40,
    pDF: 1,
    pDH: 0.02,
    pDL: 0.04,
    pDY: 10,
    pDP: -6,
    pDT: 1,
    raiva: 1,
    boca: 0.5,
  }),
  agarraoP: variacao({
    hipF: 0.04,
    lean: 12,
    chestYaw: -10,
    hipYaw: -20,
    hEF: 0.55,
    hEU: 0.05,
    hEL: -0.1,
    hDF: 0.5,
    hDU: 0.05,
    hDL: 0.1,
    mao: 0.3,
  }),
  agarrao: variacao({
    hipF: 0.24,
    hipH: 0.84,
    lean: 20,
    chestYaw: 20,
    hipYaw: 10,
    headP: 10,
    hEF: 0.92,
    hEU: 0.14,
    hEL: -0.04,
    hDF: 0.9,
    hDU: 0.12,
    hDL: 0.12,
    pEF: 0.45,
    pDF: -0.32,
    pDP: 40,
    mao: 0.9,
    raiva: 1,
    boca: 0.6,
  }),
  forteP: variacao({
    hipF: -0.1,
    hipH: 0.82,
    lean: 6,
    chestYaw: -95,
    hipYaw: -70,
    headY: -12,
    hEF: 0.38,
    hEU: 0.12,
    hDF: -0.05,
    hDU: 0.02,
    hDL: -0.12,
    pEF: 0.35,
    pDF: -0.4,
    pDP: 30,
    raiva: 1,
    boca: 0.2,
  }),
  forte: variacao({
    hipF: 0.3,
    hipH: 0.86,
    lean: 24,
    hipYaw: 30,
    chestYaw: 62,
    headY: 6,
    hDF: 1.02,
    hDU: 0.1,
    hDL: 0.18,
    hEF: 0.25,
    hEU: 0.05,
    hEL: -0.15,
    pEF: 0.5,
    pDF: -0.26,
    pDY: 20,
    pDP: 60,
    raiva: 1,
    boca: 0.8,
    golpeBraco: 1,
  }),
  vitoria: variacao({
    hipH: 0.975,
    lean: -3,
    hipYaw: 10,
    chestYaw: 10,
    headP: -8,
    headY: 14,
    hEF: 0.1,
    hEU: 0.94,
    hEL: 0.3,
    hDF: 0.1,
    hDU: 0.92,
    hDL: -0.3,
    pEF: 0.05,
    pEL: 0.19,
    pEY: 12,
    pDF: -0.05,
    pDL: -0.19,
    pDY: -12,
    pDP: 0,
    raiva: 0.4,
    boca: 0.9,
  }),
  parado: variacao({
    hipH: 0.985,
    lean: 0,
    hipYaw: 0,
    chestYaw: 0,
    headP: 0,
    headY: 0,
    hEF: 0.12,
    hEU: -0.86,
    hEL: 0.36,
    hDF: 0.12,
    hDU: -0.86,
    hDL: -0.36,
    pEF: 0.02,
    pEL: 0.15,
    pEY: 10,
    pDF: -0.02,
    pDL: -0.15,
    pDY: -10,
    pDP: 0,
    mao: 0.35,
    raiva: 0,
    boca: 0,
  }),
};
var misturaPose = (n, e, t) => {
  let i = {};
  for (let s in n) i[s] = n[s] + (e[s] - n[s]) * t;
  return i;
};
var $limita = (n, e, t) => Math.min(t, Math.max(e, n));
var $suave = (n, e, t) => {
  let i = $limita((t - n) / (e - n), 0, 1);
  return i * i * (3 - 2 * i);
};
var Mh = {
  punch: {
    t: 18,
    cd: 22,
    dmg: 10,
    kb: 6.5,
    sp: 15,
    stop: 4,
  },
  extra: {
    t: 28,
    cd: 34,
    dmg: 15,
    kb: 9,
    sp: 22,
    stop: 7,
  },
  special: {
    t: 46,
    cd: 56,
    dmg: 26,
    kb: 14,
    sp: 0,
    stop: 12,
  },
};
var d0 = {
  parado: null,
  facil: {
    v: 0.5,
    a: 0.02,
    p: 0.005,
  },
  normal: {
    v: 0.68,
    a: 0.05,
    p: 0.009,
  },
  dificil: {
    v: 0.9,
    a: 0.11,
    p: 0.011,
  },
};
var numero = (n, e, t, i) => (typeof n != "boolean" && n !== null && n !== "" && Number.isFinite(+n) ? $limita(+n, t, i) : e);
var corValida = (n, e) => (/^#[0-9a-f]{6}$/i.test(n) ? n : e);
var opcao = (n, e, t) => (e.includes(n) ? n : t);
var texto = (n, e) => (typeof n == "string" ? n.slice(0, 40) : e);
var PELES = {
  m1: "Clara (homem)",
  m2: "Rosada (homem)",
  m3: "Clara madura (homem)",
  m4: "Negra (homem)",
  m5: "Negra madura (homem)",
  f1: "Clara (mulher)",
  f2: "Dourada (mulher)",
  f3: "Clara madura (mulher)",
  f4: "Negra (mulher)",
  f5: "Negra madura (mulher)",
};
var OLHOS = {
  brown: "Castanho",
  brownlight: "Mel",
  blue: "Azul",
  deepblue: "Azul escuro",
  green: "Verde",
  grey: "Cinza",
};
var LIMITES = {
  speed: [0.5, 20],
  jumpForce: [1, 30],
  maxHp: [10, 999],
  musculo: [0, 2.2],
  definicao: [0, 4],
  gordura: [0, 2.2],
  altura: [-1, 4],
  proporcao: [0, 2],
  busto: [-1, 1],
  tom: [-1, 1],
  tintaForca: [0, 1],
  suor: [0, 1],
};
var LIMITES_ESC = {
  cabeca: [0.3, 4],
  cabecaCompr: [0.4, 4],
  bracoE: [0.3, 4],
  bracoD: [0.3, 4],
  maos: [0.3, 5],
  pes: [0.4, 4],
};
var LADO = {
  l: " esquerdo",
  r: " direito",
};
var LOCAIS = {
  head: "Cabeça",
  spine_03: "Peito e costas",
  spine_01: "Barriga",
  pelvis: "Quadril",
};
for (let n of ["l", "r"])
  for (let [e, t] of [
    ["upperarm", "Braço"],
    ["lowerarm", "Antebraço"],
    ["hand", "Mão"],
    ["thigh", "Coxa"],
    ["calf", "Canela"],
    ["foot", "Pé"],
  ])
    LOCAIS[`${e}_${n}`] = t + (/[aã]$|ão$/.test(t) && t !== "Pé" && !/ço$/.test(t) ? LADO[n].replace(/o$/, "a") : LADO[n]);
var localDoOsso = (n) =>
  LOCAIS[n]
    ? n
    : /^neck|head/.test(n)
      ? "head"
      : n === "spine_02" || /^clavicle/.test(n)
        ? "spine_03"
        : /^ball/.test(n)
          ? "foot_" + n.slice(-1)
          : /_[lr]$/.test(n)
            ? "hand_" + n.slice(-1)
            : "pelvis";
function lerMembro(n) {
  if (!n || typeof n != "object" || !Object.hasOwn(MEMBROS, n.tipo)) return null;
  let e = (i, s, r) => [0, 1, 2].map((a) => numero(Array.isArray(i) ? i[a] : null, s[a], -r, r)),
    t = novoMembro(n.tipo, n.lado === "d" ? "d" : "e");
  return {
    ...t,
    id: texto(n.id, "") || t.id,
    osso: Object.hasOwn(LOCAIS, n.osso) ? n.osso : t.osso,
    pos: e(n.pos, t.pos, 12),
    giro: e(n.giro, t.giro, 180),
    tam: numero(n.tam, 1, 0.1, 5),
    compr: numero(n.compr, 1, 0.2, 5),
    golpe: opcao(n.golpe, ["none", "punch", "extra", "special"], t.golpe),
    cor: corValida(n.cor, t.cor),
    pintar: n.pintar === true,
    aberta: n.aberta === true,
  };
}
function lerPeca(n) {
  if (!n || typeof n != "object" || !Object.hasOwn(PECAS, n.tipo)) return null;
  let e = {
    id: texto(n.id, novoId("r")) || novoId("r"),
    tipo: n.tipo,
    cor: corValida(n.cor, PECA_PADRAO.cor),
    cor2: corValida(n.cor2, PECA_PADRAO.cor2),
    estampa: opcao(n.estampa, OPCOES.PATTERNS, "liso"),
    tecido: opcao(n.tecido, OPCOES.FABRICS, "algodao"),
    tingir: n.tingir === true,
    semBarra: n.semBarra === true,
    oculta: n.oculta === true,
  };
  for (let t of ["manga", "comprimento", "gola", "folga", "cintura"]) e[t] = numero(n[t], PECA_PADRAO[t], 0, 1);
  return e;
}
function lerLutador(n) {
  if (!n || typeof n != "object") return null;
  if (n.versao !== 3) return migraV1(n);
  let e = structuredClone(PADRAO),
    t = (s) => (n[s] && typeof n[s] == "object" ? n[s] : {});
  e.id = texto(n.id, "") || novoId("c");
  e.nome = texto(n.nome, PADRAO.nome);
  for (let s in LIMITES) e[s] = numero(n[s], PADRAO[s], ...LIMITES[s]);
  e.sexo = opcao(n.sexo, ["m", "f"], "m");
  e.traco = opcao(n.traco, ["europeu", "africano", "asiatico"], "europeu");
  e.pele = opcao(n.pele, Object.keys(PELES), "m1");
  e.tinta = corValida(n.tinta, "#ffffff");
  e.olhos = opcao(n.olhos, Object.keys(OLHOS), "brown");
  e.sobrancelha = opcao(n.sobrancelha, ["nenhuma", "001", "006", "010"], "006");
  e.cabelo = {
    tipo: opcao(t("cabelo").tipo, Object.keys(CABELOS), "short02"),
    cor: corValida(t("cabelo").cor, "#2a1a12"),
    volume: numero(t("cabelo").volume, 0, 0, 1),
  };
  e.barba = {
    tipo: opcao(t("barba").tipo, ["nenhuma", "rala", "curta", "media", "longa"], "nenhuma"),
  };
  for (let s in LIMITES_ESC) e.esc[s] = numero(t("esc")[s], 1, ...LIMITES_ESC[s]);
  for (let s in e.falta) {
    let r = t("falta")[s];
    e.falta[s] = r === true ? 1 : numero(r, 0, 0, 2) | 0;
  }
  e.extras.garras = t("extras").garras === true;
  e.membros = Array.isArray(n.membros) ? n.membros.slice(0, 16).map(lerMembro).filter(Boolean) : membrosDeExtras(t("extras"));
  {
    let s = new Set();
    e.membros.forEach((r) => {
      s.has(r.id) && (r.id = novoId("m"));
      s.add(r.id);
    });
  }
  e.extras.cor = corValida(t("extras").cor, PADRAO.extras.cor);
  e.extras.tamanho = numero(t("extras").tamanho, 1, 0.3, 5);
  e.d = {};
  for (let s of NOMES_MEDIDAS) {
    let r = numero(t("d")[s], 0, -5, 5);
    r && (e.d[s] = r);
  }
  e.roupas = (Array.isArray(n.roupas) ? n.roupas : []).slice(0, 14).map(lerPeca).filter(Boolean);
  let i = new Set();
  e.roupas.forEach((s) => {
    i.has(s.id) && (s.id = novoId("r"));
    i.add(s.id);
  });
  e.escultura = {};
  for (let s in t("escultura")) {
    let r = n.escultura[s];
    /^\d{1,5}$/.test(s) &&
      +s < 13380 &&
      Array.isArray(r) &&
      r.length === 3 &&
      (e.escultura[s] = r.map((a) => Math.round(numero(a, 0, -1e6, 1e6))));
  }
  return e;
}
function migraV1(n) {
  if (!Array.isArray(n.limbs) && !n.body) return null;
  let e = n.body || {},
    t = e.kind === "mulher",
    i = Array.isArray(n.limbs) ? n.limbs : [],
    s = (v, m = 1.4) => $limita(((+v || 1) - 1) * m, -1, 1),
    r = (v) => i.filter((m) => m?.type === v).length,
    a = !e.kind || e.kind === "livre",
    o = /^#(..)(..)(..)$/.exec(corValida(n.skinColor, "#d9a679")),
    l = [1, 2, 3].reduce((v, m) => v + parseInt(o[m], 16), 0) / 765,
    c = l < 0.5,
    h = corValida(n.clothColor, "#1d4ed8"),
    u = corValida(n.accentColor, "#dc2626"),
    d = corValida(e.pantsColor, a ? "#1f2937" : h),
    f = [];
  f.push(
    peca(e.bottom === "calca" ? (t ? "Legging" : "Calça") : "Short de luta", {
      cor: d,
      cor2: u,
    }),
  );
  let p = a ? "regata" : e.top;
  p === "top" || (t && p === "sem")
    ? f.push(
        peca("Top esportivo", {
          cor: h,
          cor2: u,
        }),
      )
    : p === "regata"
      ? f.push(
          peca("Regata", {
            cor: h,
            cor2: u,
          }),
        )
      : p === "camiseta" &&
        f.push(
          peca("Camisa justa", {
            cor: h,
            cor2: u,
          }),
        );
  e.hands === "luvas"
    ? f.push(
        peca("Luvas de boxe", {
          cor: u,
        }),
      )
    : e.hands === "faixas" && f.push(peca("Faixas nas mãos"));
  e.feet === "bota" &&
    f.push(
      peca("Botas de luta", {
        cor: u,
      }),
    );
  return lutador({
    nome: texto(n.name, "Lutador"),
    speed: numero(n.speed, 4.8, 0.5, 20),
    jumpForce: numero(n.jumpForce, 14, 1, 30),
    maxHp: numero(n.maxHp, 100, 10, 999),
    sexo: t ? "f" : "m",
    traco: c ? "africano" : "europeu",
    pele: (t ? "f" : "m") + (c ? 4 : 1),
    musculo: t ? 0.7 : 0.9,
    definicao: 0.8,
    busto: t ? 0.25 : 0,
    altura: s(e.height, 3),
    d: {
      ombroLargura: s(e.shoulders),
      peitoral: s(e.chest),
      cintura: s(e.waist),
      quadril: s(e.hips),
      bracoMusculo: s(e.arms),
      coxaMusculo: s(e.legs),
    },
    esc: {
      cabeca: numero(e.headSize, 1, 0.6, 1.8),
      cabecaCompr: numero(e.headLong, 1, 0.8, 2),
      bracoE: numero(e.leadArm, 1, 0.5, 1.9),
    },
    falta: {
      pernaE: e.oneLeg === true || (a && r("leg") === 1),
      bracoE: a && r("arm") === 1,
      bracoD: false,
    },
    extras: {
      bracos: r("arm") >= (a ? 3 : 1),
      cauda: r("tail") > 0,
      asas: r("wing") > 0,
      garras: r("claw") > 0,
      cor: u,
    },
    cabelo: {
      tipo:
        {
          curto: "short02",
          raspado: "raspado",
          careca: "careca",
          moicano: "short01",
          longo: "long01",
          rabo: "ponytail01",
          coque: "bob02",
          black: "afro01",
        }[e.hair] || (t ? "long01" : "short04"),
      cor: corValida(e.hairColor, "#2a1a12"),
    },
    barba: {
      tipo: e.beard ? "media" : "nenhuma",
    },
    sobrancelha: t ? "001" : "006",
    roupas: f,
  });
}
export {
  MEDIDAS,
  NOMES_MEDIDAS,
  contador,
  novoId,
  PECA_PADRAO,
  novaPeca,
  GUARDA_ROUPA,
  peca,
  PADRAO,
  MEMBROS,
  novoMembro,
  membrosDeExtras,
  lutador,
  elencoPadrao,
  elencoTiro,
  GUARDA,
  variacao,
  POSES,
  misturaPose,
  $limita,
  $suave,
  Mh,
  d0,
  numero,
  corValida,
  opcao,
  texto,
  PELES,
  OLHOS,
  LIMITES,
  LIMITES_ESC,
  LADO,
  LOCAIS,
  localDoOsso,
  lerMembro,
  lerPeca,
  lerLutador,
  migraV1,
};
