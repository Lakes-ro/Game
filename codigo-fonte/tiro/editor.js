// Personalizador: o mesmo do jogo de luta, com o corpo em cima do ringue no centro da arena.
import { Color, Mesh, MeshBasicMaterial, Quaternion, Raycaster, TorusGeometry, Vector2, Vector3 } from "three";
import { PECAS, CABELOS } from "./corpo.js";
import { RINGUE } from "./arena.js";
import { est, salva, porId, aviso, padroes, atual } from "./estado.js";
import {
  MEDIDAS,
  NOMES_MEDIDAS,
  novoId,
  GUARDA_ROUPA,
  peca,
  MEMBROS,
  novoMembro,
  lutador,
  numero,
  PELES,
  OLHOS,
  LIMITES,
  LIMITES_ESC,
  LOCAIS,
  lerLutador,
  localDoOsso,
} from "./dados.js";
var el = (n, e = {}, ...t) => {
  let i = document.createElement(n);
  for (let s in e)
    s.startsWith("on") ? i.addEventListener(s.slice(2), e[s]) : s in i && s !== "list" ? (i[s] = e[s]) : i.setAttribute(s, e[s]);
  i.append(...t.filter((s) => s != null));
  return i;
};
var pega = (n, e) => e.split(".").reduce((t, i) => t?.[i], n);
var poe = (n, e, t) => {
  let i = e.split("."),
    s = i.pop();
  i.reduce((r, a) => (r[a] ||= {}), n)[s] = t;
};
var mexendo = false;
var comecaMexer = () => {
  mexendo || (lembra(), (mexendo = true));
};
var paraMexer = () => {
  mexendo = false;
};
function deslizador(n, e, t, i = -1, s = 1, r = mudou) {
  est.exagero && e.startsWith("d.") && ((i = -4), (s = 4));
  let a = pega(n, e) ?? 0;
  i = Math.min(i, a);
  s = Math.max(s, a);
  let o = pega(n, e) ?? 0,
    l = i < 0,
    c = (d) => (l ? (d > 0 ? "+" : "") + Math.round(d * 100) : Math.round(d * 100) + "%"),
    h = el("output", {}, c(o)),
    u = el("input", {
      type: "range",
      min: i,
      max: s,
      step: 0.01,
      value: o,
      oninput: () => {
        comecaMexer();
        poe(n, e, +u.value);
        h.textContent = c(+u.value);
        r();
      },
      onchange: paraMexer,
    });
  l &&
    u.addEventListener("dblclick", () => {
      u.value = 0;
      u.dispatchEvent(new Event("input"));
      paraMexer();
    });
  return el(
    "label",
    {},
    el(
      "span",
      {
        className: "val",
      },
      t,
      h,
    ),
    u,
  );
}
var deslizadorGiro = (n, e, t) => {
  let i = {
    a: n.giro[e] / 100,
  };
  return deslizador(i, "a", t, -1.8, 1.8, () => {
    n.giro[e] = Math.round(i.a * 100);
    mudou();
  });
};
var campoCor = (n, e, t, i = mudou) =>
  el(
    "label",
    {},
    t,
    el("input", {
      type: "color",
      value: pega(n, e),
      oninput: (s) => {
        comecaMexer();
        poe(n, e, s.target.value);
        i();
      },
      onchange: paraMexer,
    }),
  );
var campoLista = (n, e, t, i, s = mudou) => {
  let r = el(
    "select",
    {
      onchange: () => {
        lembra();
        poe(n, e, r.value);
        s();
      },
    },
    ...Object.entries(i).map(([a, o]) => new Option(o, a)),
  );
  r.value = pega(n, e);
  return el("label", {}, t, r);
};
var campoMarca = (n, e, t, i = mudou) =>
  el(
    "label",
    {
      className: "marca",
    },
    el("input", {
      type: "checkbox",
      checked: !!pega(n, e),
      onchange: (s) => {
        lembra();
        poe(n, e, s.target.checked);
        i();
      },
    }),
    t,
  );
var campoNumero = (n, e, t, i) =>
  el(
    "label",
    {},
    t,
    el("input", {
      type: "number",
      inputMode: "decimal",
      step: i,
      min: LIMITES[e][0],
      max: LIMITES[e][1],
      value: pega(n, e),
      oninput: (s) => {
        s.target.value !== "" && (poe(n, e, numero(s.target.value, pega(n, e), ...LIMITES[e])), salva());
      },
      onchange: (s) => {
        s.target.value = pega(n, e);
      },
    }),
  );
var grade = (...n) =>
  el(
    "div",
    {
      className: "g2",
    },
    ...n,
  );
var titulo = (n) => el("h2", {}, n);
var dica = (n) =>
  el(
    "p",
    {
      className: "dica",
    },
    n,
  );
var botao = (n, e, t = "") =>
  el(
    "button",
    {
      className: t,
      onclick: e,
    },
    n,
  );
var botaoConfirma = (n, e, t = "perigo") => {
  let i = 0,
    s = botao(
      n,
      () => {
        i
          ? (clearTimeout(i), (i = 0), (s.textContent = n), e())
          : ((s.textContent = "Toque de novo"),
            (i = setTimeout(() => {
              i = 0;
              s.textContent = n;
            }, 2500)));
      },
      t,
    );
  return s;
};
var secao = (n, e, ...t) =>
  el(
    "details",
    {
      open: e,
    },
    el("summary", {}, n),
    ...t,
  );
var ABAS = {
  geral: "Personagem",
  corpo: "Corpo",
  rosto: "Rosto",
  cabelo: "Pele e cabelo",
  roupas: "Roupas",
  extras: "Membros",
  esculpir: "Esculpir",
};
var aba = "geral";
var pecaSel = null;
function troca(n) {
  lembra();
  est[est.lado] = n;
  pecaSel = null;
  refaz();
  salva();
  painel();
}
var marcaExagero = () =>
  campoMarca(est, "exagero", "Sem limites (modo zoeira)", () => {
    salva();
    painel();
  });
var PAGINAS = {
  geral(n) {
    let e = el("select", {
        onchange: () => {
          let i = est.elenco.find((s) => s.id === e.value);
          i && troca(structuredClone(i));
        },
      }),
      t = est.elenco.some((i) => i.id === n.id);
    t || e.append(new Option("(ainda não salvo)", ""));
    est.elenco.forEach((i) => e.append(new Option(i.nome, i.id)));
    e.value = t ? n.id : "";
    return [
      grade(
        el("label", {}, "Personagem salvo", e),
        el(
          "label",
          {},
          "Nome",
          el("input", {
            type: "text",
            value: n.nome,
            maxLength: 40,
            autocomplete: "off",
            oninput: (i) => {
              n.nome = i.target.value;
              salva();
            },
          }),
        ),
      ),
      el(
        "div",
        {
          className: "linha",
        },
        botao(
          "Salvar no elenco",
          () => {
            n.nome = n.nome.trim() || "Personagem";
            let i = est.elenco.findIndex((s) => s.nome === n.nome);
            n.id = i >= 0 ? est.elenco[i].id : novoId("c");
            i >= 0 ? (est.elenco[i] = structuredClone(n)) : est.elenco.push(structuredClone(n));
            salva();
            painel();
            aviso(`"${n.nome}" salvo no elenco`);
          },
          "forte",
        ),
        t
          ? botaoConfirma("Excluir do elenco", () => {
              est.elenco = est.elenco.filter((i) => i.id !== n.id);
              salva();
              painel();
            })
          : null,
      ),
      titulo("Começar do zero"),
      el(
        "div",
        {
          className: "linha",
        },
        botao("Homem musculoso", () =>
          troca(
            lutador({
              musculo: 0.95,
              definicao: 0.9,
              roupas: [peca("Calça"), peca("Botas de luta"), peca("Colete tático")],
            }),
          ),
        ),
        botao("Mulher encorpada", () =>
          troca(
            lutador({
              sexo: "f",
              pele: "f1",
              musculo: 0.7,
              gordura: 0.62,
              busto: 0.35,
              sobrancelha: "001",
              cabelo: {
                tipo: "long01",
                cor: "#3a2114",
              },
              d: {
                quadril: 0.5,
                gluteo: 0.45,
                coxaMusculo: 0.3,
                cintura: -0.25,
              },
              roupas: [peca("Top esportivo"), peca("Legging"), peca("Botas de luta"), peca("Colete tático")],
            }),
          ),
        ),
        botao("Sorteio", () => troca(sorteio())),
      ),
      titulo("Atributos no jogo"),
      el(
        "div",
        {
          className: "g3",
        },
        campoNumero(n, "speed", "Velocidade", 0.2),
        campoNumero(n, "jumpForce", "Pulo", 0.5),
        campoNumero(n, "maxHp", "Vida máx.", 10),
      ),
      titulo("Salvar, exportar e importar"),
      el(
        "div",
        {
          className: "linha",
        },
        botao("Baixar tudo", baixa),
        botao("Abrir arquivo", () => porId("arquivo").click()),
        botaoConfirma(
          "Restaurar padrões",
          () => {
            padroes();
            historico.length = 0;
            refaz();
            painel();
            salva();
            aviso("Padrões restaurados");
          },
          "",
        ),
      ),
      dica("Tudo é salvo sozinho neste navegador. Baixe o arquivo para guardar uma cópia ou levar para outro aparelho."),
    ];
  },
  corpo(n) {
    let e = est.exagero;
    return [
      marcaExagero(),
      grade(
        campoLista(
          n,
          "sexo",
          "Corpo",
          {
            m: "Homem",
            f: "Mulher",
          },
          () => {
            n.pele = n.sexo + n.pele[1];
            mudou();
            painel();
          },
        ),
        campoLista(n, "traco", "Traços", {
          europeu: "Europeus",
          africano: "Africanos",
          asiatico: "Asiáticos",
        }),
      ),
      grade(
        deslizador(n, "musculo", "Músculos", 0, e ? 2.2 : 1),
        deslizador(n, "definicao", "Definição", 0, e ? 4 : 1.5),
        deslizador(n, "gordura", "Peso", 0, e ? 2.2 : 1),
        deslizador(n, "altura", "Altura", -1, e ? 4 : 1),
        deslizador(n, "proporcao", "Proporção atlética", 0, e ? 2 : 1),
        n.sexo === "f" ? deslizador(n, "busto", "Busto") : null,
      ),
      ...MEDIDAS.corpo.map(([t, i], s) => secao(t, s === 0, grade(...i.map(([r, a]) => deslizador(n, "d." + r, a))))),
      dica("Dois cliques em um controle o devolvem ao zero."),
    ];
  },
  rosto(n) {
    return [marcaExagero()].concat(
      MEDIDAS.rosto.map(([e, t], i) => secao(e, i < 2, grade(...t.map(([s, r]) => deslizador(n, "d." + s, r))))),
    );
  },
  cabelo(n) {
    return [
      titulo("Pele"),
      grade(
        campoLista(n, "pele", "Tipo de pele", PELES),
        deslizador(n, "tom", "Mais escura / mais clara"),
        campoCor(n, "tinta", "Cor por cima"),
        deslizador(n, "tintaForca", "Força da cor", 0, 1),
        deslizador(n, "suor", "Suor", 0, 1),
        campoLista(n, "olhos", "Olhos", OLHOS),
      ),
      titulo("Cabelo e pelos"),
      grade(
        campoLista(n, "cabelo.tipo", "Corte", CABELOS),
        campoCor(n, "cabelo.cor", "Cor"),
        deslizador(n, "cabelo.volume", "Volume", 0, 1),
        campoLista(n, "barba.tipo", "Barba", {
          nenhuma: "Sem barba",
          rala: "Por fazer",
          curta: "Curta",
          media: "Média",
          longa: "Longa",
        }),
        campoLista(n, "sobrancelha", "Sobrancelha", {
          "001": "Fina",
          "006": "Média",
          "010": "Grossa",
          nenhuma: "Sem",
        }),
      ),
    ];
  },
  roupas(n) {
    let e = n.roupas.find((r) => r.id === pecaSel) || n.roupas[0];
    pecaSel = e?.id;
    let t = () => {
        mudou();
        painel();
      },
      i = el(
        "ul",
        {
          className: "pecas",
        },
        ...n.roupas.map((r, a) =>
          el(
            "li",
            {
              className: r === e ? "on" : "",
            },
            el(
              "button",
              {
                className: "nome",
                onclick: () => {
                  pecaSel = r.id;
                  painel();
                },
              },
              el("i", {
                style: `background:${r.cor}`,
              }),
              PECAS[r.tipo].nome,
            ),
            el(
              "button",
              {
                title: r.oculta ? "Vestir" : "Tirar",
                onclick: () => {
                  lembra();
                  r.oculta = !r.oculta;
                  t();
                },
              },
              r.oculta ? "Vestir" : "Tirar",
            ),
            el(
              "button",
              {
                title: "Colocar por cima",
                disabled: a === n.roupas.length - 1,
                onclick: () => {
                  lembra();
                  [n.roupas[a], n.roupas[a + 1]] = [n.roupas[a + 1], n.roupas[a]];
                  t();
                },
              },
              "↓",
            ),
            el(
              "button",
              {
                title: "Remover",
                className: "perigo",
                onclick: () => {
                  lembra();
                  n.roupas.splice(a, 1);
                  t();
                },
              },
              "✕",
            ),
          ),
        ),
      ),
      s = [titulo("Peças vestidas"), n.roupas.length ? i : dica("Nenhuma peça. O personagem fica com a roupa de baixo.")];
    if ((n.roupas.length && s.push(dica("Quem está mais abaixo na lista fica por cima no corpo.")), e)) {
      let r = PECAS[e.tipo].casca,
        a = [];
      (r || e.tipo === "luvas" || e.tipo === "camiseta") && a.push(campoCor(e, "cor", "Cor"));
      (r || e.tipo === "luvas") && a.push(campoCor(e, "cor2", "Cor da barra e detalhes"));
      r &&
        a.push(
          campoLista(e, "estampa", "Estampa", {
            liso: "Lisa",
            listraLado: "Faixa lateral",
            listras: "Listras",
            camuflado: "Camuflado",
            duas: "Duas cores",
            raios: "Raios",
          }),
          campoLista(e, "tecido", "Tecido", {
            algodao: "Algodão",
            lycra: "Lycra",
            cetim: "Cetim",
            couro: "Couro",
          }),
        );
      e.tipo === "malha" &&
        a.push(
          deslizador(e, "manga", "Manga", 0, 1),
          deslizador(e, "comprimento", "Comprimento", 0, 1),
          deslizador(e, "gola", "Decote", 0, 1),
          deslizador(e, "folga", "Folga", 0, 1),
        );
      e.tipo === "baixo" &&
        a.push(
          deslizador(e, "comprimento", "Comprimento", 0, 1),
          deslizador(e, "cintura", "Altura da cintura", 0, 1),
          deslizador(e, "folga", "Folga", 0, 1),
        );
      ["botas", "meias", "faixas"].includes(e.tipo) && a.push(deslizador(e, "comprimento", "Altura", 0, 1));
      e.tipo === "luvas" && a.push(deslizador(e, "folga", "Tamanho", 0, 1));
      !r && e.tipo !== "luvas" && a.push(deslizador(e, "folga", "Folga", 0, 1));
      s.push(
        el(
          "div",
          {
            className: "caixa",
          },
          el("strong", {}, PECAS[e.tipo].nome),
          grade(...a),
          r ? campoMarca(e, "semBarra", "Sem barra colorida") : null,
          !r && !["luvas", "camiseta"].includes(e.tipo) ? campoMarca(e, "tingir", "Tingir", t) : null,
          e.tingir && !r ? campoCor(e, "cor", "Cor da tinta") : null,
          botao("Duplicar peça", () => {
            lembra();
            let o = {
              ...e,
              id: novoId("r"),
            };
            n.roupas.push(o);
            pecaSel = o.id;
            t();
          }),
        ),
      );
    }
    s.push(
      titulo("Adicionar peça"),
      ...GUARDA_ROUPA.map(([r, a], o) =>
        secao(
          r,
          o < 2,
          el(
            "div",
            {
              className: "linha",
            },
            ...a.map(([l]) =>
              botao("+ " + l, () => {
                if (n.roupas.length >= 14) return aviso("Limite de 14 peças.");
                lembra();
                let c = peca(l);
                n.roupas.push(c);
                pecaSel = c.id;
                t();
              }),
            ),
          ),
        ),
      ),
    );
    return s;
  },
  extras(n) {
    let e = n.membros,
      t = e.find((h) => h.id === membroSel) || e[0],
      i = () => {
        mudou();
        painel();
      };
    membroSel = t?.id;
    let s = (h) => MEMBROS[h.tipo][0],
      r = (h, u, d) =>
        campoLista(n.falta, h, u, d, () => {
          n.falta[h] = +n.falta[h];
          i();
        }),
      a = (h) => {
        if (e.length >= 16) return aviso("Limite de 16 membros.");
        lembra();
        let u = e.filter((p) => p.tipo === h && p.lado === "e").length,
          d = novoMembro(h, u > e.filter((p) => p.tipo === h && p.lado === "d").length ? "d" : "e"),
          f = e.filter((p) => p.tipo === h && p.lado === d.lado).length;
        f && (["braco", "asa"].includes(h) ? (d.pos[1] -= 0.75 * f) : (d.pos[2] -= 0.5 * f));
        e.push(d);
        membroSel = d.id;
        i();
      },
      o = [
        titulo("Adicionar um membro"),
        el(
          "div",
          {
            className: "linha",
          },
          ...Object.keys(MEMBROS).map((h) => botao("+ " + MEMBROS[h][0], () => a(h))),
        ),
      ];
    if (
      (e.length &&
        o.push(
          dica("Arraste o membro na tela para grudar em outro lugar do corpo."),
          el(
            "ul",
            {
              className: "pecas",
            },
            ...e.map((h, u) =>
              el(
                "li",
                {
                  className: h === t ? "on" : "",
                },
                el(
                  "button",
                  {
                    className: "nome",
                    onclick: () => {
                      membroSel = h.id;
                      painel();
                    },
                  },
                  `${u + 1}. ${s(h)}`,
                ),
                el(
                  "button",
                  {
                    className: "perigo",
                    title: "Remover",
                    onclick: () => {
                      lembra();
                      e.splice(u, 1);
                      i();
                    },
                  },
                  "✕",
                ),
              ),
            ),
          ),
        ),
      t)
    ) {
      let h = ["braco", "perna", "cabeca"].includes(t.tipo);
      o.push(
        el(
          "div",
          {
            className: "caixa",
          },
          el("strong", {}, s(t)),
          grade(
            deslizador(t, "tam", "Tamanho", 0.1, 5),
            h ? null : deslizador(t, "compr", "Comprimento", 0.2, 5),
            campoLista(t, "osso", "Preso em", LOCAIS),
            campoLista(t, "golpe", "Usar ao", {
              none: "Nenhum",
              punch: "Atirar",
              extra: "Chutar",
              special: "Jogar granada",
            }),
            ["bola", "cauda"].includes(t.tipo) || t.tipo === "cabeca"
              ? null
              : campoLista(t, "lado", "Lado", {
                  e: "Esquerdo",
                  d: "Direito",
                }),
            deslizador(t, "pos.0", "Para o lado", -6, 6),
            deslizador(t, "pos.1", "Para cima", -6, 6),
            deslizador(t, "pos.2", "Para a frente", -6, 6),
            deslizadorGiro(t, 0, "Inclinar"),
            deslizadorGiro(t, 1, "Virar"),
            deslizadorGiro(t, 2, "Tombar"),
            !h || t.pintar ? campoCor(t, "cor", "Cor") : null,
          ),
          h ? campoMarca(t, "pintar", "Pintar de outra cor", i) : null,
          t.tipo === "braco" ? campoMarca(t, "aberta", "Mão aberta") : null,
          el(
            "div",
            {
              className: "linha",
            },
            botao("Duplicar", () => {
              if (e.length >= 16) return aviso("Limite de 16 membros.");
              lembra();
              let u = {
                ...structuredClone(t),
                id: novoId("m"),
              };
              u.pos[1] -= 0.6;
              e.push(u);
              membroSel = u.id;
              i();
            }),
            botao("Copiar para o outro lado", () => {
              if (e.length >= 16) return aviso("Limite de 16 membros.");
              lembra();
              let u = {
                ...structuredClone(t),
                id: novoId("m"),
                lado: t.lado === "e" ? "d" : "e",
                osso: t.osso.replace(/_([lr])$/, (d, f) => (f === "l" ? "_r" : "_l")),
              };
              u.pos[0] *= -1;
              u.giro[1] *= -1;
              u.giro[2] *= -1;
              e.push(u);
              membroSel = u.id;
              i();
            }),
          ),
        ),
      );
    }
    let l = {
        0: "Inteiro",
        1: "Sem antebraço",
        2: "Sem o braço todo",
      },
      c = {
        0: "Inteira",
        1: "Sem canela",
        2: "Sem a perna toda",
      };
    o.push(
      titulo("Partes originais do corpo"),
      grade(
        r("bracoE", "Braço esquerdo", l),
        r("bracoD", "Braço direito", l),
        r("pernaE", "Perna esquerda", c),
        r("pernaD", "Perna direita", c),
        r("cabeca", "Cabeça", {
          0: "Com cabeça",
          1: "Sem cabeça",
        }),
      ),
      titulo("Tamanho de cada parte"),
      grade(
        ...[
          ["cabeca", "Cabeça"],
          ["cabecaCompr", "Cabeça comprida"],
          ["bracoE", "Braço esquerdo"],
          ["bracoD", "Braço direito"],
          ["maos", "Mãos"],
          ["pes", "Pés"],
        ].map(([h, u]) => deslizador(n, "esc." + h, u, ...LIMITES_ESC[h])),
      ),
      titulo("Garras nos dedos"),
      campoMarca(n, "extras.garras", "Garras", i),
    );
    n.extras.garras && o.push(grade(campoCor(n, "extras.cor", "Cor"), deslizador(n, "extras.tamanho", "Tamanho", 0.3, 5)));
    return o;
  },
  esculpir(n) {
    let e = () => {},
      t = Object.keys(n.escultura || {}).length;
    return [
      dica(
        "Segure ou arraste em cima do corpo para esculpir: enquanto segurar, continua. Arraste fora dele para girar. Use a roda do mouse ou dois dedos para aproximar.",
      ),
      el(
        "div",
        {
          className: "seg4",
        },
        ...Object.entries({
          puxar: "Puxar",
          afundar: "Afundar",
          alisar: "Alisar",
          mover: "Mover",
        }).map(([i, s]) =>
          el(
            "button",
            {
              "aria-pressed": pincel.modo === i,
              onclick: () => {
                pincel.modo = i;
                painel();
              },
            },
            s,
          ),
        ),
      ),
      dica(
        {
          puxar: "Puxar: faz a pele crescer para fora.",
          afundar: "Afundar: empurra a pele para dentro.",
          alisar: "Alisar: suaviza pontas, dobras e calombos, sem criar volume.",
          mover: "Mover: agarra a região e leva para onde você arrastar.",
        }[pincel.modo],
      ),
      grade(deslizador(pincel, "raio", "Tamanho do pincel", 0.2, 10, e), deslizador(pincel, "forca", "Força", 0.05, 10, e)),
      campoMarca(pincel, "espelho", "Esculpir aba dois lados iguais", e),
      el(
        "div",
        {
          className: "linha",
        },
        t
          ? botaoConfirma("Apagar escultura", () => {
              lembra();
              n.escultura = {};
              mudou();
              painel();
            })
          : null,
      ),
      dica("A escultura não age na região da virilha."),
    ];
  },
};
function painel() {
  document.querySelectorAll("[data-lado]").forEach((i) => i.setAttribute("aria-pressed", i.dataset.lado === est.lado));
  porId("abas").replaceChildren(
    ...Object.entries(ABAS).map(([i, s]) =>
      el(
        "button",
        {
          role: "tab",
          "aria-selected": i === aba,
          onclick: () => {
            aba = i;
            anel.visible = false;
            enquadra(i);
            painel();
          },
        },
        s,
      ),
    ),
  );
  let n = porId("pagina"),
    e = [...n.querySelectorAll("details")].map((i) => [i.firstChild.textContent, i.open]),
    t = n.dataset.aba === aba;
  n.replaceChildren(...PAGINAS[aba](atual()).filter(Boolean));
  n.dataset.aba = aba;
  t &&
    n.querySelectorAll("details").forEach((i) => {
      let s = e.find((r) => r[0] === i.firstChild.textContent);
      s && (i.open = s[1]);
    });
}
function sorteio() {
  let n = Math.random,
    e = (o) => o[(n() * o.length) | 0],
    t = n() < 0.5,
    i = () => "#" + new Color().setHSL(n(), 0.65, 0.3 + n() * 0.2).getHexString(),
    s = 1 + ((n() * 5) | 0),
    r = t
      ? ["bob01", "bob02", "ponytail01", "braid01", "long01", "afro01"]
      : ["short01", "short02", "short03", "short04", "afro01", "careca", "raspado"],
    a = {};
  NOMES_MEDIDAS.forEach((o) => {
    n() < 0.6 && o !== "orelhaPonta" && o !== "barriga" && (a[o] = +((n() - 0.5) * 0.9).toFixed(2));
  });
  return lutador({
    nome: e(t ? ["Iara", "Rita", "Lia", "Joana", "Nara", "Yumi"] : ["Caio", "Tito", "Igor", "Otto", "Davi", "Kenji"]),
    sexo: t ? "f" : "m",
    traco: s > 3 ? "africano" : e(["europeu", "asiatico", "europeu"]),
    pele: (t ? "f" : "m") + s,
    tom: (n() - 0.6) * 0.4,
    musculo: 0.45 + n() * 0.55,
    definicao: 0.3 + n(),
    gordura: 0.3 + n() * 0.45,
    altura: n() * 1.4 - 0.7,
    busto: t ? n() * 0.6 : 0,
    d: a,
    olhos: e(Object.keys(OLHOS)),
    cabelo: {
      tipo: e(r),
      cor: e(["#17100d", "#2a1a12", "#5a3218", "#8a5a2b", "#7a1f12"]),
    },
    barba: {
      tipo: t ? "nenhuma" : e(["nenhuma", "rala", "curta", "media"]),
    },
    sobrancelha: t ? "001" : "006",
    roupas: [
      peca(e(["Bermuda", "Legging", "Calça", "Calça"]), {
        cor: i(),
        cor2: i(),
      }),
      t || n() < 0.4
        ? peca(e(["Top esportivo", "Regata", "Camisa justa"]), {
            cor: i(),
            cor2: i(),
          })
        : null,
      peca(e(["Luvas de MMA", "Faixas nas mãos"])),
      n() < 0.6 ? peca(e(["Botas de luta", "Sapato"])) : null,
      n() < 0.6 ? peca("Colete tático", { cor: i(), cor2: i() }) : null,
    ].filter(Boolean),
  });
}
function baixa() {
  let n = el("a", {
    href: URL.createObjectURL(
      new Blob(
        [
          JSON.stringify({
            versao: 3,
            elenco: est.elenco,
            p1: est.p1,
            p2: est.p2,
          }),
        ],
        {
          type: "application/json",
        },
      ),
    ),
    download: "personagens.json",
  });
  n.click();
  setTimeout(() => URL.revokeObjectURL(n.href), 2e3);
}
porId("arquivo").addEventListener("change", async (n) => {
  let e = n.target.files[0];
  if (((n.target.value = ""), !e)) return;
  let t;
  try {
    t = JSON.parse(await e.text());
  } catch {
    return aviso("Arquivo inválido.");
  }
  let i = t?.elenco || t?.roster || [],
    s = (Array.isArray(i) ? i : []).map(lerLutador).filter(Boolean),
    r = lerLutador(t?.p1 || t?.p1Def),
    a = lerLutador(t?.p2 || t?.p2Def);
  if (!r && !a && !s.length) return aviso("Nenhum personagem encontrado no arquivo.");
  r && (est.p1 = r);
  a && (est.p2 = a);
  s.length && (est.elenco = s);
  historico.length = 0;
  refaz();
  painel();
  salva();
  aviso("Personagens importados");
});

// ---------- câmera, toque e escultura ----------
var limita = (n, e, t) => Math.min(t, Math.max(e, n));
export const alvo = { a: 0.35, b: 0.06, d: 46, y: 9 },
  orb = { ...alvo };
const VISTAS = { corpo: [46, 9], rosto: [11.5, 0], cabelo: [13, 0], roupas: [46, 9], extras: [54, 9], esculpir: [40, 9], geral: [46, 9] };
var historico = [],
  membroSel = null,
  pincel = { modo: "puxar", raio: 1.1, forca: 0.5, espelho: true };
export var anel = new Mesh(
  new TorusGeometry(1, 0.025, 8, 48),
  new MeshBasicMaterial({ color: 0xfde047, depthTest: false, transparent: true, opacity: 0.9 }),
);
anel.renderOrder = 99;
anel.visible = false;
let ctx = null,
  sujo = false,
  ultima = 0,
  traco = null,
  dist2 = 0,
  arrasta = null,
  moveu = false;
const dedos = new Map(),
  raio = new Raycaster(),
  ndc = new Vector2();
const boneco = () => ctx.gente[est.lado];

function lembra() {
  const n = JSON.stringify(atual());
  if (historico.at(-1)?.s !== n) historico.push({ lado: est.lado, s: n });
  if (historico.length > 40) historico.shift();
  porId("desfazer").disabled = !historico.length;
}
export function desfaz() {
  const n = historico.pop();
  porId("desfazer").disabled = !historico.length;
  if (n) {
    est.lado = n.lado;
    est[n.lado] = JSON.parse(n.s);
    refaz();
    painel();
    salva();
  }
}
function mudou() {
  sujo = true;
  salva();
}
function refaz() {
  sujo = false;
  ctx.monta("p1");
  ctx.monta("p2");
  ctx.mostra();
}
export function enquadra(n) {
  const [d, y] = VISTAS[n] || VISTAS.geral,
    h = boneco().height;
  alvo.d = d * (y ? Math.max(1, h / 17) * 1.12 : 1);
  alvo.y = y ? Math.max(y, h * 0.53) : h - 1.2;
}
export function abre() {
  Object.assign(alvo, { a: 0.35, b: 0.06 });
  enquadra(aba);
  painel();
  porId("desfazer").disabled = !historico.length;
}
export function fecha() {
  anel.visible = false;
  if (sujo) refaz();
  aba = "geral";
}
export function passoEditor() {
  if (traco && pincel.modo !== "mover") {
    const t = mira(traco.e);
    if (t) esculpe(traco.e, t);
  }
  if (sujo && performance.now() - ultima > 70) {
    sujo = false;
    ctx.monta(est.lado);
    ultima = performance.now();
  }
}
export function camera(cam) {
  for (const p in alvo) orb[p] += (alvo[p] - orb[p]) * 0.2;
  const { a, b, d, y } = orb;
  cam.position.set(Math.sin(a) * Math.cos(b) * d, RINGUE + Math.max(0.8, y + Math.sin(b) * d), Math.cos(a) * Math.cos(b) * d);
  cam.lookAt(0, RINGUE + y, 0);
}
function mira(e) {
  const r = ctx.canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
  raio.setFromCamera(ndc, ctx.cam);
  return boneco().pick(raio);
}
function esculpe(e, t) {
  const b = boneco(),
    mover = pincel.modo === "mover";
  let v = null;
  if (mover) {
    const k = (2 * orb.d * Math.tan((ctx.cam.fov * Math.PI) / 360)) / ctx.canvas.clientHeight;
    v = new Vector3((e.clientX - traco.x) * k, -(e.clientY - traco.y) * k, 0).applyQuaternion(ctx.cam.quaternion).applyQuaternion(
      b.bones
        .find((o) => o.name === traco.osso)
        .getWorldQuaternion(new Quaternion())
        .invert(),
    );
    traco.x = e.clientX;
    traco.y = e.clientY;
  }
  b.sculpt(atual(), mover ? traco.v : t.v, pincel.raio, mover ? 1 : 0.05 * pincel.forca, pincel.modo, v, pincel.espelho);
  traco.mexeu = true;
}
export function ligaEditor(c) {
  ctx = c;
  const cv = c.canvas;
  cv.addEventListener("pointerdown", (n) => {
    if (!ctx.editando()) return;
    document.activeElement?.blur?.();
    dedos.set(n.pointerId, [n.clientX, n.clientY]);
    cv.setPointerCapture(n.pointerId);
    if (aba === "extras" && dedos.size === 1) {
      mira(n);
      const m = boneco().pickMembro(raio);
      if (m) {
        lembra();
        arrasta = m;
        if (membroSel !== m) {
          membroSel = m;
          painel();
        }
        return;
      }
    }
    traco = null;
    if (aba === "esculpir" && dedos.size === 1) {
      const t = mira(n);
      if (t) {
        lembra();
        traco = { v: t.v, osso: t.osso, x: n.clientX, y: n.clientY, e: { clientX: n.clientX, clientY: n.clientY } };
        if (pincel.modo !== "mover") esculpe(n, t);
      }
    }
  });
  cv.addEventListener("pointermove", (n) => {
    if (!ctx.editando()) return;
    if (aba === "esculpir" && (n.pointerType === "mouse" || traco)) {
      const t = mira(n);
      anel.visible = !!t;
      if (t) {
        anel.position.copy(t.ponto);
        anel.scale.setScalar(pincel.raio);
        anel.quaternion.copy(ctx.cam.quaternion);
      }
      if (traco) {
        if (pincel.modo === "mover") esculpe(n, t);
        else traco.e = { clientX: n.clientX, clientY: n.clientY };
        return;
      }
    }
    if (arrasta) {
      const t = mira(n),
        m = atual().membros.find((r) => r.id === arrasta);
      if (t && m) {
        const o = localDoOsso(t.osso);
        m.osso = o;
        m.pos = boneco()
          .bones.find((b) => b.name === o)
          .worldToLocal(t.ponto.clone())
          .toArray()
          .map((v) => +limita(v, -12, 12).toFixed(3));
        moveu = true;
        mudou();
      }
      return;
    }
    const e = dedos.get(n.pointerId);
    if (!e) return;
    const dx = n.clientX - e[0],
      dy = n.clientY - e[1];
    dedos.set(n.pointerId, [n.clientX, n.clientY]);
    if (dedos.size === 2) {
      const [i, s] = [...dedos.values()],
        r = Math.hypot(i[0] - s[0], i[1] - s[1]);
      if (dist2) alvo.d = limita((alvo.d * dist2) / r, 7, 150);
      dist2 = r;
      return;
    }
    alvo.a -= dx * 0.009;
    if (n.shiftKey || alvo.d < 24) alvo.y = limita(alvo.y + dy * alvo.d * 0.0011, 1, 40);
    else alvo.b = limita(alvo.b + dy * 0.005, -0.25, 0.9);
  });
  const solta = (n) => {
    dedos.delete(n.pointerId);
    dist2 = 0;
    if (traco?.mexeu) mudou();
    traco = null;
    if (arrasta && moveu) painel();
    arrasta = null;
    moveu = false;
  };
  cv.addEventListener("pointerup", solta);
  cv.addEventListener("pointercancel", solta);
  cv.addEventListener(
    "wheel",
    (n) => {
      if (ctx.editando()) {
        n.preventDefault();
        alvo.d = limita(alvo.d * (1 + n.deltaY * 0.001), 7, 150);
      }
    },
    { passive: false },
  );
  porId("desfazer").addEventListener("click", desfaz);
  document.querySelectorAll("[data-lado]").forEach((n) =>
    n.addEventListener("click", () => {
      if (sujo) refaz();
      est.lado = n.dataset.lado;
      pecaSel = null;
      ctx.mostra();
      enquadra(aba);
      painel();
      salva();
    }),
  );
}
export const trocaSorteio = () => troca(sorteio());
export { painel, sorteio };
