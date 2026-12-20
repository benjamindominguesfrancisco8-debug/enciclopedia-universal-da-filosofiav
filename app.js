
"use strict";

/* ==========================================
   ENCICLOPÉDIA UNIVERSAL DA FILOSOFIA
   JavaScript principal
========================================== */

const filosofos = [
  { nome: "Sócrates", periodo: "Antiguidade", data: "470–399 a.C.", area: "Ética", descricao: "Filósofo grego conhecido pelo método de questionamento e pela busca do conhecimento.", obra: "Não deixou obras escritas.", conteudo: "Sócrates é uma das figuras centrais da filosofia ocidental. Seu método consistia em questionar crenças e examinar ideias por meio do diálogo." },
  { nome: "Platão", periodo: "Antiguidade", data: "427–347 a.C.", area: "Metafísica", descricao: "Fundador da Academia de Atenas e autor da teoria das Ideias.", obra: "A República", conteudo: "Platão desenvolveu a teoria das Formas ou Ideias, investigou a justiça, a política e o conhecimento." },
  { nome: "Aristóteles", periodo: "Antiguidade", data: "384–322 a.C.", area: "Lógica", descricao: "Filósofo grego que estudou lógica, ética, política e natureza.", obra: "Ética a Nicômaco", conteudo: "Aristóteles desenvolveu estudos fundamentais sobre lógica, metafísica, biologia, política e ética." },
  { nome: "Tales de Mileto", periodo: "Antiguidade", data: "c. 624–546 a.C.", area: "Filosofia natural", descricao: "Um dos primeiros filósofos da tradição grega.", obra: "Fragmentos", conteudo: "Tales procurou explicar a natureza por princípios racionais. Tradicionalmente, associava a origem de todas as coisas à água." },
  { nome: "Pitágoras", periodo: "Antiguidade", data: "c. 570–495 a.C.", area: "Matemática", descricao: "Pensador associado à relação entre matemática e realidade.", obra: "Tradição pitagórica", conteudo: "A tradição pitagórica atribuiu aos números um papel fundamental na compreensão da realidade." },
  { nome: "Heráclito", periodo: "Antiguidade", data: "c. 535–475 a.C.", area: "Metafísica", descricao: "Filósofo associado à transformação constante da realidade.", obra: "Fragmentos", conteudo: "Heráclito investigou a mudança, a tensão entre opostos e a ideia de uma ordem racional do mundo." },
  { nome: "Parmênides", periodo: "Antiguidade", data: "c. 515–450 a.C.", area: "Metafísica", descricao: "Defendeu uma concepção do ser como imutável.", obra: "Sobre a Natureza", conteudo: "Parmênides argumentou que o ser não pode surgir do não-ser, influenciando profundamente a metafísica." },
  { nome: "Epicuro", periodo: "Antiguidade", data: "341–270 a.C.", area: "Ética", descricao: "Filósofo grego que desenvolveu uma filosofia da vida feliz.", obra: "Carta a Meneceu", conteudo: "Epicuro defendia uma vida orientada pela prudência, pela amizade e pela busca de tranquilidade." },
  { nome: "Sêneca", periodo: "Antiguidade", data: "c. 4 a.C.–65 d.C.", area: "Estoicismo", descricao: "Filósofo romano ligado ao estoicismo.", obra: "Cartas a Lucílio", conteudo: "Sêneca escreveu sobre virtude, tempo, adversidade e domínio das próprias paixões." },
  { nome: "Agostinho de Hipona", periodo: "Medieval", data: "354–430", area: "Teologia", descricao: "Pensador cristão que relacionou filosofia e teologia.", obra: "Confissões", conteudo: "Agostinho investigou a memória, o tempo, a vontade, o mal e a relação entre fé e razão." },
  { nome: "Tomás de Aquino", periodo: "Medieval", data: "1225–1274", area: "Escolástica", descricao: "Um dos principais representantes da filosofia medieval.", obra: "Suma Teológica", conteudo: "Tomás de Aquino procurou articular a filosofia aristotélica com a teologia cristã." },
  { nome: "Maquiavel", periodo: "Moderna", data: "1469–1527", area: "Política", descricao: "Pensador renascentista conhecido por seus estudos sobre o poder.", obra: "O Príncipe", conteudo: "Maquiavel analisou a política a partir das relações concretas de poder e da preservação do Estado." },
  { nome: "René Descartes", periodo: "Moderna", data: "1596–1650", area: "Racionalismo", descricao: "Filósofo francês associado ao racionalismo moderno.", obra: "Discurso do Método", conteudo: "Descartes buscou um fundamento seguro para o conhecimento e desenvolveu o método da dúvida." },
  { nome: "John Locke", periodo: "Moderna", data: "1632–1704", area: "Política", descricao: "Filósofo inglês associado ao empirismo e ao liberalismo.", obra: "Dois Tratados sobre o Governo", conteudo: "Locke defendeu direitos naturais, governo limitado e a legitimidade política baseada no consentimento." },
  { nome: "David Hume", periodo: "Moderna", data: "1711–1776", area: "Empirismo", descricao: "Filósofo escocês conhecido por seu ceticismo.", obra: "Investigação sobre o Entendimento Humano", conteudo: "Hume investigou os limites da razão, a experiência e a origem das ideias." },
  { nome: "Immanuel Kant", periodo: "Moderna", data: "1724–1804", area: "Epistemologia", descricao: "Filósofo alemão que transformou a filosofia moderna.", obra: "Crítica da Razão Pura", conteudo: "Kant investigou as condições do conhecimento e desenvolveu uma influente filosofia moral." },
  { nome: "Georg Hegel", periodo: "Moderna", data: "1770–1831", area: "Idealismo", descricao: "Pensador alemão associado ao idealismo.", obra: "Fenomenologia do Espírito", conteudo: "Hegel desenvolveu uma filosofia sistemática sobre consciência, história, liberdade e sociedade." },
  { nome: "Karl Marx", periodo: "Contemporânea", data: "1818–1883", area: "Política", descricao: "Filósofo e crítico da economia política.", obra: "O Capital", conteudo: "Marx analisou o capitalismo, as classes sociais, o trabalho e as transformações históricas." },
  { nome: "Friedrich Nietzsche", periodo: "Contemporânea", data: "1844–1900", area: "Ética", descricao: "Filósofo alemão conhecido por sua crítica à moral tradicional.", obra: "Assim Falou Zaratustra", conteudo: "Nietzsche questionou valores morais, investigou a cultura e propôs uma reavaliação dos valores." },
  { nome: "Jean-Paul Sartre", periodo: "Contemporânea", data: "1905–1980", area: "Existencialismo", descricao: "Filósofo francês associado ao existencialismo.", obra: "O Ser e o Nada", conteudo: "Sartre investigou liberdade, responsabilidade e existência humana." },
  { nome: "Hannah Arendt", periodo: "Contemporânea", data: "1906–1975", area: "Política", descricao: "Pensadora política que estudou poder e totalitarismo.", obra: "Origens do Totalitarismo", conteudo: "Arendt analisou o totalitarismo, a ação política, a liberdade e a condição humana." }
];

const escolas = [
  { nome: "Estoicismo", descricao: "Escola que valoriza a virtude, a razão e o domínio das próprias reações.", representantes: "Zenão, Sêneca, Epicteto e Marco Aurélio." },
  { nome: "Epicurismo", descricao: "Filosofia que associa a felicidade à tranquilidade e à prudência.", representantes: "Epicuro e Lucrécio." },
  { nome: "Platonismo", descricao: "Tradição filosófica inspirada nas ideias de Platão.", representantes: "Platão e Plotino." },
  { nome: "Aristotelismo", descricao: "Tradição baseada nas investigações de Aristóteles.", representantes: "Aristóteles e Tomás de Aquino." },
  { nome: "Racionalismo", descricao: "Corrente que destaca o papel da razão na construção do conhecimento.", representantes: "Descartes, Spinoza e Leibniz." },
  { nome: "Empirismo", descricao: "Corrente que enfatiza a experiência como fonte do conhecimento.", representantes: "Locke, Berkeley e Hume." },
  { nome: "Iluminismo", descricao: "Movimento intelectual que valorizou razão, ciência e crítica.", representantes: "Voltaire, Rousseau e Montesquieu." },
  { nome: "Idealismo", descricao: "Corrente que investiga o papel das ideias e da consciência na realidade.", representantes: "Kant, Fichte, Schelling e Hegel." },
  { nome: "Liberalismo", descricao: "Tradição política que enfatiza liberdade individual, direitos e limites ao poder.", representantes: "Locke, Montesquieu, Mill e Hayek." },
  { nome: "Marxismo", descricao: "Tradição crítica baseada nas obras de Marx e Engels.", representantes: "Marx, Engels, Lenin e Gramsci." },
  { nome: "Existencialismo", descricao: "Corrente que investiga existência, liberdade e responsabilidade.", representantes: "Kierkegaard, Sartre e Simone de Beauvoir." }
];

const obras = [
  { nome: "A República", autor: "Platão", ano: "c. 380 a.C.", descricao: "Diálogo filosófico sobre justiça, educação e organização política." },
  { nome: "Ética a Nicômaco", autor: "Aristóteles", ano: "Século IV a.C.", descricao: "Investigação sobre virtude, caráter e felicidade." },
  { nome: "Confissões", autor: "Agostinho", ano: "c. 397–400", descricao: "Obra autobiográfica e filosófica sobre memória, tempo e fé." },
  { nome: "O Príncipe", autor: "Maquiavel", ano: "1532", descricao: "Análise da conquista, manutenção e exercício do poder político." },
  { nome: "Discurso do Método", autor: "René Descartes", ano: "1637", descricao: "Apresentação do método cartesiano para investigar o conhecimento." },
  { nome: "Dois Tratados sobre o Governo", autor: "John Locke", ano: "1689", descricao: "Defesa de direitos naturais e governo baseado no consentimento." },
  { nome: "O Contrato Social", autor: "Jean-Jacques Rousseau", ano: "1762", descricao: "Investigação sobre soberania, liberdade e legitimidade política." },
  { nome: "Crítica da Razão Pura", autor: "Immanuel Kant", ano: "1781", descricao: "Estudo das condições e dos limites do conhecimento humano." },
  { nome: "O Capital", autor: "Karl Marx", ano: "1867", descricao: "Crítica da economia política e análise do capitalismo." },
  { nome: "Assim Falou Zaratustra", autor: "Friedrich Nietzsche", ano: "1883–1885", descricao: "Obra filosófica e literária sobre valores e transformação humana." },
  { nome: "O Ser e o Nada", autor: "Jean-Paul Sartre", ano: "1943", descricao: "Obra central do existencialismo sartreano." }
];

const conceitos = [
  { nome: "Ética", descricao: "Área da filosofia que investiga a moral, as ações humanas e os critérios para avaliar o comportamento." },
  { nome: "Metafísica", descricao: "Estudo filosófico da realidade, da existência e dos princípios fundamentais do ser." },
  { nome: "Epistemologia", descricao: "Investigação sobre o conhecimento, suas fontes, seus limites e sua validade." },
  { nome: "Lógica", descricao: "Estudo das formas de raciocínio e dos critérios de validade dos argumentos." },
  { nome: "Política", descricao: "Reflexão sobre poder, Estado, justiça, governo e organização da sociedade." },
  { nome: "Liberdade", descricao: "Conceito relacionado à capacidade de agir e escolher, considerando limites e responsabilidades." },
  { nome: "Justiça", descricao: "Conceito que investiga o que é devido às pessoas e como organizar uma sociedade justa." },
  { nome: "Verdade", descricao: "Problema filosófico sobre o que torna uma afirmação verdadeira." },
  { nome: "Existência", descricao: "Condição de ser ou estar no mundo, investigada por diferentes tradições filosóficas." },
  { nome: "Consciência", descricao: "Experiência de perceber, pensar e ter conhecimento de si e do mundo." }
];

/* ==========================================
   FUNÇÕES AUXILIARES
========================================== */

const selecionar = (id) => document.getElementById(id);

function escapar(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caractere]);
}

function criarCard(titulo, descricao, categoria, indice, tipo) {
  return `
    <article class="content-card reveal">
      <div class="card-symbol">✦</div>
      <span class="card-category">${escapar(categoria)}</span>
      <h3>${escapar(titulo)}</h3>
      <p>${escapar(descricao)}</p>
      <button class="card-link" data-tipo="${tipo}" data-indice="${indice}">
        Explorar conteúdo →
      </button>
    </article>
  `;
}

function renderizar(id, dados, tipo) {
  const elemento = selecionar(id);
  if (!elemento) return;

  elemento.innerHTML = dados.length
    ? dados.map((item, indice) =>
        criarCard(
          item.nome,
          item.descricao,
          tipo === "filosofo" ? item.periodo : tipo,
          indice,
          tipo
        )
      ).join("")
    : '<p class="empty-state">Nenhum conteúdo encontrado.</p>';
}

/* ==========================================
   CATÁLOGOS
========================================== */

function atualizarCatalogos() {
  renderizar("philosophers-grid", filosofos, "filosofo");
  renderizar("schools-grid", escolas, "escola");
  renderizar("works-grid", obras, "obra");
  renderizar("concepts-grid", conceitos, "conceito");

  const contadores = [
    ["count-philosophers", filosofos.length],
    ["count-schools", escolas.length],
    ["count-works", obras.length],
    ["count-concepts", conceitos.length]
  ];

  contadores.forEach(([id, valor]) => {
    const elemento = selecionar(id);
    if (elemento) elemento.textContent = valor;
  });
}

/* ==========================================
   ARTIGOS
========================================== */

function abrirArtigo(tipo, indice) {
  const listas = {
    filosofo: filosofos,
    escola: escolas,
    obra: obras,
    conceito: conceitos
  };

  const item = listas[tipo]?.[indice];
  if (!item) return;

  const dialogo = selecionar("article-dialog");
  const conteudo = selecionar("article-content");

  if (!dialogo || !conteudo) return;

  conteudo.innerHTML = `
    <span class="eyebrow">${escapar(tipo)}</span>
    <h2>${escapar(item.nome)}</h2>
    <p>${escapar(item.descricao)}</p>
    ${item.data ? `<p><strong>Período:</strong> ${escapar(item.data)}</p>` : ""}
    ${item.area ? `<p><strong>Área:</strong> ${escapar(item.area)}</p>` : ""}
    ${item.obra ? `<p><strong>Obra:</strong> ${escapar(item.obra)}</p>` : ""}
    ${item.autor ? `<p><strong>Autor:</strong> ${escapar(item.autor)}</p>` : ""}
    ${item.representantes ? `<p><strong>Representantes:</strong> ${escapar(item.representantes)}</p>` : ""}
    ${item.ano ? `<p><strong>Data:</strong> ${escapar(item.ano)}</p>` : ""}
    ${item.conteudo ? `<h3>Sobre o filósofo</h3><p>${escapar(item.conteudo)}</p>` : ""}
  `;

  if (typeof dialogo.showModal === "function") {
    if (!dialogo.open) dialogo.showModal();
  } else {
    dialogo.setAttribute("open", "");
  }
}

/* ==========================================
   PESQUISA
========================================== */

function configurarPesquisa() {
  const campo = selecionar("global-search");
  const resultados = selecionar("search-results");

  if (!campo || !resultados) return;

  campo.addEventListener("input", () => {
    const termo = campo.value.trim().toLocaleLowerCase("pt-BR");

    if (!termo) {
      resultados.innerHTML = "";
      resultados.hidden = true;
      return;
    }

    const todos = [
      ...filosofos.map((item, indice) => ({ ...item, tipo: "filosofo", indice })),
      ...escolas.map((item, indice) => ({ ...item, tipo: "escola", indice })),
      ...obras.map((item, indice) => ({ ...item, tipo: "obra", indice })),
      ...conceitos.map((item, indice) => ({ ...item, tipo: "conceito", indice }))
    ];

    const encontrados = todos.filter(item =>
      `${item.nome} ${item.descricao} ${item.autor || ""} ${item.representantes || ""}`
        .toLocaleLowerCase("pt-BR")
        .includes(termo)
    );

    resultados.innerHTML = encontrados.length
      ? encontrados.slice(0, 12).map(item => `
          <button class="search-result" data-tipo="${item.tipo}" data-indice="${item.indice}">
            <strong>${escapar(item.nome)}</strong>
            <span>${escapar(item.tipo)}</span>
          </button>
        `).join("")
      : '<p class="empty-state">Nenhum resultado encontrado.</p>';

    resultados.hidden = false;
  });

  resultados.addEventListener("click", evento => {
    const botao = evento.target.closest("[data-tipo]");
    if (!botao) return;

    abrirArtigo(botao.dataset.tipo, Number(botao.dataset.indice));
    resultados.hidden = true;
    campo.value = "";
  });
}

/* ==========================================
   FILTRO POR PERÍODO
========================================== */

function configurarFiltro() {
  const filtro = selecionar("era-filter");
  if (!filtro) return;

  filtro.addEventListener("change", () => {
    const periodo = filtro.value;

    const lista = periodo === "all" || !periodo
      ? filosofos
      : filosofos.filter(item => item.periodo === periodo);

    renderizar("philosophers-grid", lista, "filosofo");
  });
}

/* ==========================================
   FAVORITOS
========================================== */

function obterFavoritos() {
  try {
    return JSON.parse(localStorage.getItem("filosofia-favoritos") || "[]");
  } catch {
    return [];
  }
}

function salvarFavoritos(lista) {
  try {
    localStorage.setItem("filosofia-favoritos", JSON.stringify(lista));
  } catch {
    console.warn("Não foi possível salvar os favoritos neste navegador.");
  }
}

function atualizarFavoritos() {
  const elemento = selecionar("favorites-grid");
  if (!elemento) return;

  const favoritos = obterFavoritos();

  elemento.innerHTML = favoritos.length
    ? favoritos.map(nome => {
        const item = filosofos.find(f => f.nome === nome);
        if (!item) return "";
        return `<article class="content-card"><h3>${escapar(item.nome)}</h3><p>${escapar(item.descricao)}</p></article>`;
      }).join("")
    : '<p class="empty-state">Você ainda não adicionou favoritos.</p>';
}

function configurarFavoritos() {
  const botao = selecionar("favorite-button");
  if (!botao) return;

  botao.addEventListener("click", () => {
    const titulo = selecionar("article-content")?.querySelector("h2")?.textContent;
    if (!titulo) return;

    const favoritos = obterFavoritos();
    const atualizados = favoritos.includes(titulo)
      ? favoritos.filter(nome => nome !== titulo)
      : [...favoritos, titulo];

    salvarFavoritos(atualizados);
    atualizarFavoritos();

    botao.textContent = atualizados.includes(titulo)
      ? "★ Favoritado"
      : "☆ Favoritar";
  });
}

/* ==========================================
   TEMA CLARO / ESCURO
========================================== */

function configurarTema() {
  const botao = selecionar("theme-toggle");
  if (!botao) return;

  let tema = "light";

  try {
    tema = localStorage.getItem("filosofia-tema") || "light";
  } catch {}

  document.documentElement.dataset.theme = tema;

  botao.addEventListener("click", () => {
    tema = tema === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = tema;

    try {
      localStorage.setItem("filosofia-tema", tema);
    } catch {}

    botao.textContent = tema === "dark" ? "☀" : "☾";
  });

  botao.textContent = tema === "dark" ? "☀" : "☾";
}

/* ==========================================
   MENU RESPONSIVO
========================================== */

function configurarMenu() {
  const botao = selecionar("menu-toggle");
  const navegacao = selecionar("navigation");

  if (!botao || !navegacao) return;

  botao.addEventListener("click", () => {
    navegacao.classList.toggle("active");
    botao.setAttribute(
      "aria-expanded",
      navegacao.classList.contains("active")
    );
  });

  navegacao.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navegacao.classList.remove("active");
      botao.setAttribute("aria-expanded", "false");
    });
  });
}

/* ==========================================
   CRONOLOGIA
========================================== */

function configurarCronologia() {
  const elemento = selecionar("timeline");
  if (!elemento) return;

  const eventos = [
    ["c. 624 a.C.", "Nascimento de Tales de Mileto", "Antiguidade"],
    ["c. 470 a.C.", "Nascimento de Sócrates", "Antiguidade"],
    ["427 a.C.", "Nascimento de Platão", "Antiguidade"],
    ["384 a.C.", "Nascimento de Aristóteles", "Antiguidade"],
    ["354", "Nascimento de Agostinho", "Medieval"],
    ["1225", "Nascimento de Tomás de Aquino", "Medieval"],
    ["1469", "Nascimento de Maquiavel", "Moderna"],
    ["1596", "Nascimento de Descartes", "Moderna"],
    ["1724", "Nascimento de Kant", "Moderna"],
    ["1818", "Nascimento de Karl Marx", "Contemporânea"],
    ["1844", "Nascimento de Nietzsche", "Contemporânea"],
    ["1906", "Nascimento de Hannah Arendt", "Contemporânea"]
  ];

  elemento.innerHTML = eventos.map(evento => `
    <div class="timeline-item">
      <span class="eyebrow">${escapar(evento[0])}</span>
      <h3>${escapar(evento[1])}</h3>
      <p>${escapar(evento[2])}</p>
    </div>
  `).join("");
}

/* ==========================================
   ANIMAÇÕES
========================================== */

function configurarAnimacoes() {
  const elementos = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elementos.forEach(el => el.classList.add("visible"));
    return;
  }

  const observador = new IntersectionObserver((entradas, observer) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.1 });

  elementos.forEach(el => observador.observe(el));
}

/* ==========================================
   PROGRESSO DE LEITURA
========================================== */

function configurarProgresso() {
  const barra = selecionar("reading-progress");
  if (!barra) return;

  function atualizar() {
    const altura = document.documentElement.scrollHeight - window.innerHeight;
    const progresso = altura > 0 ? (window.scrollY / altura) * 100 : 0;
    barra.style.width = `${Math.min(100, Math.max(0, progresso))}%`;
  }

  window.addEventListener("scroll", atualizar, { passive: true });
  atualizar();
}

/* ==========================================
   VOLTAR AO TOPO
========================================== */

function configurarVoltarTopo() {
  const botao = selecionar("back-to-top");
  if (!botao) return;

  botao.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ==========================================
   FECHAR ARTIGO
========================================== */

function configurarArtigo() {
  const dialogo = selecionar("article-dialog");
  const fechar = selecionar("close-article");

  if (fechar && dialogo) {
    fechar.addEventListener("click", () => {
      if (typeof dialogo.close === "function") {
        dialogo.close();
      } else {
        dialogo.removeAttribute("open");
      }
    });
  }
}

/* ==========================================
   ANO AUTOMÁTICO
========================================== */

function configurarAno() {
  const ano = selecionar("year");
  if (ano) ano.textContent = new Date().getFullYear();
}

/* ==========================================
   INICIALIZAÇÃO
========================================== */

function iniciarEnciclopedia() {
  atualizarCatalogos();
  configurarPesquisa();
  configurarFiltro();
  configurarFavoritos();
  atualizarFavoritos();
  configurarTema();
  configurarMenu();
  configurarCronologia();
  configurarProgresso();
  configurarVoltarTopo();
  configurarArtigo();
  configurarAno();
  configurarAnimacoes();

  document.addEventListener("click", evento => {
    const botao = evento.target.closest("[data-tipo][data-indice]");
    if (!botao) return;

    abrirArtigo(botao.dataset.tipo, Number(botao.dataset.indice));
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarEnciclopedia);
} else {
  iniciarEnciclopedia();
}
