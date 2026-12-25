/* Carrega corpos, peles, cabelos e roupas.
   Os dados vêm em binário e são descompactados enquanto chegam; as imagens são baixadas
   só quando um personagem usa cada uma. Chamado uma vez e compartilhado pelos dois jogos. */
window.carregaRecursos = function (base, progresso) {
  if (window.__recursos) return window.__recursos;
  const url = (p) => new URL(base + 'recursos/' + p, location.href).href;
  const baixa = async (p) => {
    const r = await fetch(url(p));
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r;
  };
  const dados = baixa('dados.bin').then(async (r) => {
    let corpo = r.body;
    const total = +r.headers.get('content-length') || 0;
    if (progresso && total && corpo && 'TransformStream' in window) {
      let veio = 0;
      corpo = corpo.pipeThrough(new TransformStream({ transform(c, ctl) { veio += c.byteLength; progresso(Math.min(1, veio / total)); ctl.enqueue(c); } }));
    }
    if ('DecompressionStream' in window && corpo) return { buf: await new Response(corpo.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer() };
    return { raw: new Uint8Array(await new Response(corpo).arrayBuffer()) }; // o jogo descompacta
  });
  const indice = baixa('indice.json').then((r) => r.json());
  window.__recursos = Promise.all([indice, dados]).then(([ind, d]) => {
    const img = {};
    for (const k in ind.img) img[k] = url('img/' + ind.img[k]);
    return (window.RECURSOS = { meta: ind.meta, img, _buf: d.buf, raw: d.raw });
  });
  window.__recursos.catch(() => { window.__recursos = null; });
  return window.__recursos;
};
