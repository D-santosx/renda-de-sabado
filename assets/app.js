(function () {
  const C = window.RDS_CONFIG || {}, K = window.KITS, N = window.NIVEIS;
  const $ = (s) => document.querySelector(s);
  const check = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F4C45" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';

  /* catálogo */
  let filtro = "todos";
  function chips() {
    const ops = [["todos", "Todos"], ["baixo", N.baixo], ["medio", N.medio], ["alto", N.alto]];
    $("#chips").innerHTML = ops.map(([v, l]) => `<button class="chip" data-f="${v}" aria-pressed="${filtro === v}">${l}</button>`).join("");
  }
  function grade() {
    $("#grade").innerHTML = K.filter(k => filtro === "todos" || k.nivel === filtro).map(k => `
      <article class="card">
        <img class="ft" src="assets/fotos/${k.id}.webp" alt="${k.nome}" loading="lazy" width="512" height="384">
        <div class="fx" style="background:${k.cor}"></div>
        <div class="cp">
          <span class="num">KIT ${k.id} · ${N[k.nivel].toUpperCase()}</span>
          <h3>${k.nome}</h3>
          <p>${k.desc}</p>
          <div class="inv">Para começar: <b>${k.inv}</b></div>
          <div class="ln"><span class="pr">R$ 47</span><a class="btn btn-verde" href="kit-${k.slug}.html">Ver o kit</a></div>
        </div>
      </article>`).join("");
  }
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-f]"); if (f) { filtro = f.dataset.f; chips(); grade(); }
    const v = e.target.closest("[data-ver]"); if (v) { abrirKit(v.dataset.ver); }
    const c = e.target.closest("[data-comprar]"); if (c) { comprar(c.dataset.comprar); }
      });

  /* detalhes */
  let atual = "04";
  function abas() {
    $("#abas").innerHTML = K.map(k => `<button class="aba" role="tab" aria-selected="${atual === k.id}" data-aba="${k.id}">${k.nome}</button>`).join("");
  }
  function painel() {
    const k = K.find(x => x.id === atual);
    $("#painel").innerHTML = `
      <img src="assets/mockups/${k.id}.webp" width="1000" height="800" alt="Kit ${k.nome}: guia, planilha e materiais" loading="lazy">
      <div>
        <span class="num" style="color:${k.cor}">KIT ${k.id}</span>
        <h3>${k.nome}</h3>
        <p style="color:var(--texto2)">${k.desc}</p>
        <ul>${k.itens.map(i => `<li>${check}<span>${i}</span></li>`).join("")}</ul>
        <div class="preco"><b>R$ 47</b><small>kit digital · acesso imediato</small></div>
        <a class="btn btn-sol" href="kit-${k.slug}.html">Ver página do kit</a>
        <p class="inv">Investimento inicial estimado na atividade: ${k.inv}. Equipamentos não inclusos.</p>
      </div>`;
  }
  $("#abas").addEventListener("click", (e) => { const b = e.target.closest("[data-aba]"); if (b) { atual = b.dataset.aba; abas(); painel(); } });
  function abrirKit(id) { atual = id; abas(); painel(); $("#detalhes").scrollIntoView({ behavior: "smooth" }); }

  /* teste */
  const P = [
    { q: "O que você mais gosta de fazer?", ops: [["Cozinhar e produzir", "alimentos"], ["Serviços com as mãos", "servicos"], ["Festas e aluguel de itens", "festas"]] },
    { q: "Quanto pode investir para começar?", ops: [["Pouco, até uns R$ 900", "baixo"], ["Até uns R$ 2.000", "medio"], ["Posso planejar um valor maior", "alto"]] },
    { q: "Onde prefere trabalhar?", ops: [["Em casa, por encomenda", "casa"], ["Na casa ou empresa do cliente", "cliente"], ["Em festas e eventos", "eventos"]] }
  ];
  let passo = 0; const resp = [];
  const ordem = { baixo: 1, medio: 2, alto: 3 };
  function quiz() {
    const el = $("#quiz");
    if (passo < P.length) {
      const p = P[passo];
      el.innerHTML = `<div class="barra"><i style="width:${(passo / P.length) * 100}%"></i></div>
        <p class="rot" style="margin-bottom:10px">Pergunta ${passo + 1} de ${P.length}</p>
        <h3>${p.q}</h3>
        ${p.ops.map(([l, v], i) => `<button class="op" data-op="${v}" aria-pressed="${resp[passo] === v}"><span>${"ABC"[i]}</span>${l}</button>`).join("")}
        <div class="qnav"><button class="voltar" data-q="voltar" ${passo ? "" : 'style="visibility:hidden"'}>← Voltar</button>
        <button class="btn btn-verde" data-q="seguir" ${resp[passo] ? "" : "disabled style=\"opacity:.4\""}>${passo === P.length - 1 ? "Ver resultado" : "Continuar"}</button></div>`;
    } else {
      const pts = K.map(k => {
        let s = 0;
        if (k.area === resp[0]) s += 3;
        if (ordem[k.nivel] <= ordem[resp[1]]) s += 2; else s -= 2;
        if (k.lugar === resp[2]) s += 2;
        return [s, k];
      }).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]);
      el.innerHTML = `<div class="barra"><i style="width:100%"></i></div>
        <h3>Estes kits combinam com você</h3>
        ${pts.map(k => `<div class="res"><img src="assets/fotos/${k.id}.webp" alt=""><div><h4>${k.nome}</h4><p>${N[k.nivel]} · ${k.inv}</p></div><a class="btn btn-verde" href="kit-${k.slug}.html">Ver o kit</a></div>`).join("")}
        <div class="qnav"><button class="voltar" data-q="refazer">Refazer o teste</button></div>`;
    }
  }
  $("#quiz").addEventListener("click", (e) => {
    const o = e.target.closest("[data-op]"); if (o) { resp[passo] = o.dataset.op; quiz(); return; }
    const q = e.target.closest("[data-q]"); if (!q) return;
    if (q.dataset.q === "seguir" && resp[passo]) passo++;
    if (q.dataset.q === "voltar" && passo) passo--;
    if (q.dataset.q === "refazer") { passo = 0; resp.length = 0; }
    quiz();
  });

  /* FAQ */
  const FAQ = [
    ["O kit é físico ou digital?", "Digital. Você recebe o guia em PDF, a planilha (Excel e Google Planilhas) e os materiais complementares. Tablet, notebook e papéis das imagens só ilustram os arquivos."],
    ["Como recebo?", "Assim que o pagamento é aprovado, você recebe um e-mail com o acesso. Por ele você entra na área de membros e baixa o guia, a planilha e os modelos quando quiser."],
    ["Preciso ter experiência?", "Não. Os guias foram escritos para quem está começando, com passo a passo, valores de referência e erros comuns. Algumas atividades pedem cuidados ou equipamentos próprios, e o guia avisa antes de você investir."],
    ["O preço inclui equipamentos?", "Não. Os R$ 47 são do kit digital. O investimento inicial em cada atividade aparece no catálogo como estimativa e depende da sua cidade e do que você já tem."],
    ["O kit garante clientes ou renda?", "Não. O kit organiza o caminho e entrega as ferramentas, mas o resultado depende da sua execução, da demanda e da sua região."],
    ["Funciona no celular?", "Sim. Os PDFs abrem em qualquer celular e a planilha funciona no Excel e no Google Planilhas."],
    ["Quais formas de pagamento?", "Pix, cartão de crédito e boleto, em ambiente seguro. Não temos acesso aos dados do seu cartão."]
  ];
  $("#faq").innerHTML = FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");

  /* rodapé */
  if (C.CONTATO_EMAIL) { const a = $("#f-email"); a.href = "mailto:" + C.CONTATO_EMAIL; a.textContent = C.CONTATO_EMAIL; a.hidden = false; }
  if (C.WHATSAPP) { const a = $("#f-whats"); a.href = "https://wa.me/" + C.WHATSAPP; a.hidden = false; }
  if (C.RAZAO_SOCIAL || C.CNPJ) { const p = $("#f-empresa"); p.textContent = [C.RAZAO_SOCIAL, C.CNPJ && "CNPJ " + C.CNPJ].filter(Boolean).join(" · "); p.hidden = false; }

  /* compra: leva ao checkout do kit */
  let tm;
  function comprar(id) {
    const link = (C.CHECKOUT || {})[id];
    if (window.rdsEvento) rdsEvento("InitiateCheckout", { content_ids: ["kit-" + id], value: 47, currency: "BRL" });
    if (link) { window.location.href = link; return; }
    const el = $("#toast"); el.textContent = "As vendas deste kit abrem em breve."; el.classList.add("on");
    clearTimeout(tm); tm = setTimeout(() => el.classList.remove("on"), 3200);
  }

  chips(); grade(); abas(); painel(); quiz();
})();
