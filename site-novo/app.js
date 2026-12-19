// Lógica do site. Érika não precisa mexer aqui: produtos ficam em
// produtos.js e o WhatsApp em config.js.

function linkWhats(mensagem) {
  if (CONFIG.whatsapp) {
    return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(mensagem);
  }
  return CONFIG.instagram; // enquanto o número não for configurado em config.js
}
function normalizar(s) {
  return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}
function precoTexto(p) {
  if (p.preco == null) return p.precoTexto || "Sob consulta";
  return "R$ " + p.preco.toFixed(2).replace(".", ",");
}
document.querySelectorAll("[data-whats]").forEach((a) => {
  a.href = linkWhats(a.dataset.mensagem || "Olá!");
  a.target = "_blank"; a.rel = "noopener";
});

function itemCatalogo(p) {
  const a = document.createElement("a");
  a.className = "item";
  a.href = "produto?p=" + p.slug;
  a.innerHTML =
    '<img loading="lazy" src="' + p.foto + '" alt="' + p.nome + '">' +
    '<div class="item-texto"><h3>' + p.nome + "</h3>" +
    '<p class="resumo">' + p.resumo + "</p></div>" +
    '<p class="preco">' + precoTexto(p) + " <small>" + p.unidade + "</small></p>";
  return a;
}

// --- Vida: revelação na rolagem ---
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".revelar").forEach((el) => io.observe(el));
setTimeout(() => document.querySelectorAll(".revelar").forEach((el) => el.classList.add("visivel")), 1600); // trava de segurança

// --- Página do catálogo: produtos agrupados por categoria ---
const gruposEl = document.getElementById("grupos");
if (gruposEl) {
  const atalhos = document.getElementById("atalhos");
  atalhos.innerHTML = "Ir direto para: " + CATEGORIAS.map((c) =>
    '<a href="#' + c.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-") + '">' + c + "</a>").join("");

  function desenhar(termo) {
    const t = normalizar(termo);
    gruposEl.innerHTML = "";
    let total = 0;
    CATEGORIAS.forEach((c) => {
      const lista = PRODUTOS.filter((p) => p.categoria === c &&
        normalizar(p.nome + " " + p.resumo + " " + p.categoria).includes(t));
      if (!lista.length) return;
      total += lista.length;
      const sec = document.createElement("section");
      sec.className = "grupo revelar visivel";
      sec.id = c.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-");
      sec.innerHTML = "<h2>" + c + "</h2>" + '<p class="grupo-contagem">' + lista.length + (lista.length === 1 ? " item" : " itens") + "</p>";
      const col = document.createElement("div");
      col.className = "lista";
      lista.forEach((p) => col.appendChild(itemCatalogo(p)));
      sec.appendChild(col);
      gruposEl.appendChild(sec);
    });
    if (!total) gruposEl.innerHTML = '<p class="sem-resultado">Não achei nada com essa busca. Tenta outra palavra, ou pergunta no WhatsApp que eu faço temas novos toda semana.</p>';
  }
  desenhar("");
  document.getElementById("buscar").addEventListener("input", (e) =>
    desenhar(e.target.value.trim()));
}

// --- Página do produto ---
const produtoEl = document.getElementById("produto");
if (produtoEl) {
  const slug = new URLSearchParams(location.search).get("p");
  const p = PRODUTOS.find((x) => x.slug === slug);
  const relSec = document.querySelector(".relacionados");
  if (!p) {
    // Slug inválido ou ausente: avisa e leva ao catálogo, nunca mostra outro produto.
    document.title = "Produto não encontrado | Érika Golegã Personalizados";
    produtoEl.innerHTML =
      '<div><p class="cat">Ops</p>' +
      "<h1>Não achei esse produto</h1>" +
      '<p class="resumo">O link que você abriu não corresponde a um produto do catálogo. Pode ser um link antigo ou com algum errinho na digitação. No catálogo completo está tudo lá, dá uma olhada.</p>' +
      '<a class="botao" href="catalogo">Ver o catálogo</a></div>';
    if (relSec) relSec.style.display = "none";
  } else {
    document.title = p.nome + " | Érika Golegã Personalizados";
    const descricao = p.resumo + " " + precoTexto(p) + " " + p.unidade + ". Feito à mão, sob encomenda. Santos e Baixada Santista.";
    const fotoAbs = "https://egpersonalizados.com.br/" + p.foto;
    const metaDesc = document.getElementById("meta-desc");
    if (metaDesc) metaDesc.setAttribute("content", descricao);
    const ogT = document.getElementById("og-title");
    if (ogT) ogT.setAttribute("content", document.title);
    const ogD = document.getElementById("og-desc");
    if (ogD) ogD.setAttribute("content", descricao);
    const ogI = document.getElementById("og-image");
    if (ogI) ogI.setAttribute("content", fotoAbs);
    const ogU = document.getElementById("og-url");
    if (ogU) ogU.setAttribute("content", "https://egpersonalizados.com.br/produto?p=" + p.slug);
    const twI = document.getElementById("tw-image");
    if (twI) twI.setAttribute("content", fotoAbs);
    const mensagem = p.preco == null
      ? "Olá! Tenho interesse no produto " + p.nome + ". Pode me passar mais detalhes e valores?"
      : "Olá! Tenho interesse no produto " + p.nome + " (" + precoTexto(p) + " " + p.unidade + "). Pode me passar mais detalhes?";
    produtoEl.innerHTML =
      '<img src="' + p.foto + '" alt="' + p.nome + '">' +
      '<div><p class="cat">' + p.categoria + "</p>" +
      "<h1>" + p.nome + "</h1>" +
      '<p class="preco">' + precoTexto(p) + " <small>" + p.unidade + "</small></p>" +
      '<p class="resumo">' + p.resumo + "</p>" +
      "<h4>O que vem</h4><ul>" + p.inclui.map((i) => "<li>" + i + "</li>").join("") + "</ul>" +
      '<p class="minimo">Pedido mínimo: ' + p.minimo + "</p>" +
      '<p class="perso">Personalização: tema, nome, idade e cores combinados com você antes da produção. Feito à mão, um a um.</p>' +
      '<a class="botao" target="_blank" rel="noopener" href="' +
        linkWhats(mensagem) +
        '">Pedir este pelo WhatsApp</a></div>';

    const rel = document.getElementById("relacionados");
    PRODUTOS.filter((x) => x.categoria === p.categoria && x.slug !== p.slug)
      .slice(0, 3).forEach((x) => rel.appendChild(itemCatalogo(x)));
  }
}
