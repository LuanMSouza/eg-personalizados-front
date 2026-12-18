// Lógica do site. Érika não precisa mexer aqui: produtos ficam em
// produtos.js e o WhatsApp em config.js.

function linkWhats(mensagem) {
  if (CONFIG.whatsapp) {
    return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(mensagem);
  }
  return CONFIG.instagram; // enquanto o número não for configurado em config.js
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
  a.href = "produto.html?p=" + p.slug;
  a.innerHTML =
    '<img loading="lazy" src="' + p.foto + '" alt="' + p.nome + '">' +
    '<div class="item-texto"><h3>' + p.nome + "</h3>" +
    '<p class="resumo">' + p.resumo + "</p></div>" +
    '<p class="preco">' + precoTexto(p) + " <small>" + p.unidade + "</small></p>";
  return a;
}

// --- Vida: revelação na rolagem e parallax leve na colagem ---
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".revelar").forEach((el) => io.observe(el));
setTimeout(() => document.querySelectorAll(".revelar").forEach((el) => el.classList.add("visivel")), 1600); // trava de segurança

const colagem = document.querySelector(".faixa-fotos");
if (colagem && matchMedia("(pointer:fine)").matches) {
  const fotos = colagem.querySelectorAll("figure");
  const base = [...fotos].map((f) => getComputedStyle(f).transform);
  document.querySelector(".abertura-centro").addEventListener("mousemove", (ev) => {
    const r = colagem.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
    fotos.forEach((f, i) => {
      const p = +f.dataset.profundidade || 8;
      f.style.translate = (x * p) + "px " + (y * p) + "px";
    });
  });
}

// --- Página do catálogo: produtos agrupados por categoria ---
const gruposEl = document.getElementById("grupos");
if (gruposEl) {
  const atalhos = document.getElementById("atalhos");
  atalhos.innerHTML = "Ir direto para: " + CATEGORIAS.map((c) =>
    '<a href="#' + c.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-") + '">' + c + "</a>").join("");

  function desenhar(termo) {
    gruposEl.innerHTML = "";
    let total = 0;
    CATEGORIAS.forEach((c) => {
      const lista = PRODUTOS.filter((p) => p.categoria === c &&
        (p.nome + " " + p.resumo).toLowerCase().includes(termo));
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
    desenhar(e.target.value.trim().toLowerCase()));
}

// --- Página do produto ---
const produtoEl = document.getElementById("produto");
if (produtoEl) {
  const slug = new URLSearchParams(location.search).get("p");
  const p = PRODUTOS.find((x) => x.slug === slug) || PRODUTOS[0];
  document.title = p.nome + " | Érika Golegã Personalizados";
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
      linkWhats("Olá! Tenho interesse no produto " + p.nome + " (" + precoTexto(p) + " " + p.unidade + "). Pode me passar mais detalhes?") +
      '">Pedir este pelo WhatsApp</a></div>';

  const rel = document.getElementById("relacionados");
  PRODUTOS.filter((x) => x.categoria === p.categoria && x.slug !== p.slug)
    .slice(0, 3).forEach((x) => rel.appendChild(itemCatalogo(x)));
}
