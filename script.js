// Dados de contato e atendimento comercial
const EMAIL_CORPORATIVO = "rafael.moreira@dekacron.com.br";
const ASSUNTO_EMAIL = "Contato Comercial - Raffinox Representações e Linha Dekacron";
const CORPO_EMAIL = "Olá Rafael,\n\nVim pela sua página de apresentação e gostaria de conversar sobre projetos, equipamentos e soluções Raffinox / Dekacron.\n\nAtenciosamente,";

const WHATSAPP_CONTATO = "5511956405850";
const WHATSAPP_EXIBICAO = "11 95640-5850";
const MENSAGEM_WPP = "Olá! Vim pela página e gostaria de falar sobre projetos e atendimento comercial Raffinox.";

const INSTAGRAM_HANDLE = "@raffinox_comercial";
const INSTAGRAM_URL = "https://www.instagram.com/raffinox_comercial/";

const FACEBOOK_LABEL = "Raffainox";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61595897655266";

// Logotipo enviada para apresentação inicial da página
const LOGO_RAFFINOX_CONFIG = {
  imagemSrc: "./img/logotipo_2.jfif",
  tituloPrincipal: "RAFFINOX",
  subtitulo: "REPRESENTAÇÕES"
};

// Segmentos interativos exibidos abaixo do círculo
const SEGMENTOS_RAFFINOX = {
  cozinhas: {
    titulo: "Cozinhas Industriais",
    texto: "Projetos completos, cocção, fornos combinados e fluxo operacional sob medida."
  },
  vitrines: {
    titulo: "Vitrines & Estufas",
    texto: "Expositores refrigerados, secos e estufas aquecidas para padarias, mercados e lanchonetes."
  },
  inox: {
    titulo: "Inox & Cubas GN",
    texto: "Bancadas, mesas, estantes e cubas gastronômicas em aço inoxidável de alta durabilidade."
  },
  dekacron: {
    titulo: "Linha Dekacron",
    texto: "Caixas plásticas, organizadores BPA Free, bandejas e cestos para alimentos e autoserviço."
  }
};

// Imagem enviada com os 4 Organizadores (ORG-45, ORG-50, ORG-75 e ORG-80).
const IMAGEM_CATALOGO_ORGANIZADORES = "./Captura de tela 2026-11-24 160739_2.png";

// Intervalo de rotatividade automática dos carrosséis (3 segundos)
const INTERVALO_CARROSSEL_MS = 3000;

const ORGANIZADORES_MODELOS = [
  {
    id: "cuba-gn",
    nome: "Cuba Gastronômica",
    descricao: "Cuba gastronômica (padrão GN — Gastronorm) em aço inoxidável sem alças.",
    imagemUrl: "./img/img-cuba.jpeg",
    origem: IMAGEM_CATALOGO_ORGANIZADORES,
    box: [0.04, 0.19, 0.38, 0.24]
  },
  {
    id: "s-400",
    nome: "S-400",
    descricao: "A Bandeja S-400 Laranja (linha Fast Food e Lanchonetes) em polipropileno (PP), mede 48×34 cm e vem em caixa master.",
    imagemUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7YQUOhvEB5GmsHBz51E4PNwZHRBzOh5FbFx65nYKxPw&s",
    origem: IMAGEM_CATALOGO_ORGANIZADORES,
    box: [0.04, 0.19, 0.38, 0.24]
  },
  {
    id: "org-50",
    nome: "ORG-50",
    descricao: "Volume: 11 litros • Comprimento: 41 cm • Largura: 29 cm • Altura: 12,5 cm • 10 unidades por pacote (BPA Free).",
    imagemUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqu1jHqW_7Km4_IkNjMgIdr0SRaUonoDTCrFAMl0Uq5A&s=10",
    origem: IMAGEM_CATALOGO_ORGANIZADORES,
    box: [0.51, 0.19, 0.41, 0.24]
  },
  {
    id: "s-600",
    nome: "S-600",
    descricao: "Modelo e Capacidade. Referência S-600, com capacidade volumétrica de 13 litros e suporte de carga de até 20 kg.",
    imagemUrl: "https://acdn-us.mitiendanube.com/stores/002/716/239/products/cesta-supermercado-vermelha-dekacron-f45f7c3fcf8e41c6ec17754312048686-640-0.webp",
    origem: IMAGEM_CATALOGO_ORGANIZADORES,
    box: [0.48, 0.54, 0.47, 0.29]
  }
];

// Banner rotativo padronizado de Projetos e Obras
const PROJETOS_OBRAS_BANNER = [
  {
    id: "obra-1",
    etiqueta: "Exposição & Atendimento",
    titulo: "Vitrines Expositivas Sob Medida",
    descricao: "Montagem e organização de balcões expositores para atendimento rápido e apresentação limpa dos produtos.",
    imagemUrl: "./img/img1.jpeg"
  },
  {
    id: "obra-2",
    etiqueta: "Confeitaria & Padaria",
    titulo: "Linha Completa de Vitrines Refrigeradas e Secas",
    descricao: "Soluções modulares para exposição de bolos, sobremesas, salgados e itens de confeitaria com alta visibilidade.",
    imagemUrl: "./img/img3.jpeg"
  },
  {
    id: "obra-3",
    etiqueta: "Buffet & Cozinha Industrial",
    titulo: "Estrutura de Buffet e Apoio Operacional",
    descricao: "Planejamento de pista quente/fria e bancadas de apoio para fluxo contínuo no atendimento ao público.",
    imagemUrl: "./img/img5.jpeg"
  },
  {
    id: "obra-4",
    etiqueta: "Padaria Artesanal",
    titulo: "Layout de Exposição e Fluxo de Loja",
    descricao: "Integração entre bancadas expositoras e áreas de preparo para valorizar a experiência do cliente.",
    imagemUrl: "./img/img6.jpeg"
  },
  {
    id: "obra-5",
    etiqueta: "Autoserviço & Gôndolas",
    titulo: "Organização de Itens Embalados e Vitrines",
    descricao: "Aproveitamento inteligente de espaços laterais e expositores para facilitar o giro e a reposição.",
    imagemUrl: "./img/img7.jpeg"
  },
  {
    id: "obra-6",
    etiqueta: "Mercado & Açougue",
    titulo: "Composição de Balcões, Estantes e Câmaras",
    descricao: "Conjunto estruturado para pontos de venda com foco em resistência, praticidade e organização diária.",
    imagemUrl: "./img/img2.jpeg"
  },
  {
    id: "obra-7",
    etiqueta: "Caixa & Atendimento",
    titulo: "Balcão de Caixa e Apoio com Iluminação",
    descricao: "Acabamento funcional com iluminação embutida e módulos organizados para o fechamento de pedidos.",
    imagemUrl: "./img/img4.jpeg"
  },
  {
    id: "obra-8",
    etiqueta: "Auto Serviços & Gôndulas",
    titulo: "Gôndulas para Salgados",
    descricao: "Utilizada em balcões comerciais, ela serve para manter alimentos prontos aquecidos e visíveis ao público sem ressecar.",
    imagemUrl: "./img/img-estufa-salgado.jpeg"
  }
];

function recortarImagem(imgEl, box) {
  if (!imgEl || !imgEl.naturalWidth || !imgEl.naturalHeight || !box) return null;
  const [nx, ny, nw, nh] = box;
  const sx = Math.max(0, Math.floor(nx * imgEl.naturalWidth));
  const sy = Math.max(0, Math.floor(ny * imgEl.naturalHeight));
  const sw = Math.min(imgEl.naturalWidth - sx, Math.ceil(nw * imgEl.naturalWidth));
  const sh = Math.min(imgEl.naturalHeight - sy, Math.ceil(nh * imgEl.naturalHeight));

  if (sw <= 0 || sh <= 0) return null;
  const canvas = document.createElement("canvas");
  canvas.width = sw;
  canvas.height = sh;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(imgEl, sx, sy, sw, sh, 0, 0, sw, sh);
  return canvas.toDataURL("image/png");
}

function abrirEmailCorporativo() {
  const mailtoUrl = `mailto:${EMAIL_CORPORATIVO}?subject=${encodeURIComponent(ASSUNTO_EMAIL)}&body=${encodeURIComponent(CORPO_EMAIL)}`;
  window.location.href = mailtoUrl;
}

function enviarWhatsApp(mensagem) {
  const url = `https://wa.me/${WHATSAPP_CONTATO}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.addEventListener("DOMContentLoaded", () => {
  const secaoDestaque = document.getElementById("secaoDestaque");
  const malhaInterativa = document.querySelector(".malha-interativa");
  const palcoLogo = document.getElementById("palcoLogo");
  const logoStage = document.getElementById("logoRaffinoxInterativa");
  const prefereReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 0. Fundo interativo + Palco arquitetônico + Logotipo limpa e sólida
  if (secaoDestaque && !prefereReduzido) {
    secaoDestaque.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = secaoDestaque.getBoundingClientRect();
      const xPct = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
      const yPct = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);

      secaoDestaque.style.setProperty("--mx", `${xPct}%`);
      secaoDestaque.style.setProperty("--my", `${yPct}%`);

      if (malhaInterativa) {
        const dx = (((e.clientX - rect.left) / rect.width) - 0.5) * -12;
        const dy = (((e.clientY - rect.top) / rect.height) - 0.5) * -12;
        malhaInterativa.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      }
    });

    secaoDestaque.addEventListener("pointerleave", () => {
      secaoDestaque.style.setProperty("--mx", "50%");
      secaoDestaque.style.setProperty("--my", "45%");
      secaoDestaque.style.setProperty("--pulso", "1");
      if (malhaInterativa) {
        malhaInterativa.style.transform = "translate3d(0, 0, 0)";
      }
    });

    secaoDestaque.addEventListener("pointerdown", (e) => {
      const rect = secaoDestaque.getBoundingClientRect();
      const xPct = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
      const yPct = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
      secaoDestaque.style.setProperty("--mx", `${xPct}%`);
      secaoDestaque.style.setProperty("--my", `${yPct}%`);
      secaoDestaque.style.setProperty("--pulso", "1.12");
      setTimeout(() => {
        secaoDestaque.style.setProperty("--pulso", "1");
      }, 280);
    });
  }

  if (palcoLogo && !prefereReduzido) {
    palcoLogo.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = palcoLogo.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      palcoLogo.style.setProperty("--px", `${(relX * 10).toFixed(1)}px`);
      palcoLogo.style.setProperty("--py", `${(relY * 10).toFixed(1)}px`);
    });

    palcoLogo.addEventListener("pointerleave", () => {
      palcoLogo.style.setProperty("--px", "0px");
      palcoLogo.style.setProperty("--py", "0px");
    });
  }

  if (logoStage) {
    const montarFallback = () => {
      logoStage.innerHTML = `
        <div class="logo-fallback-texto">
          ${LOGO_RAFFINOX_CONFIG.tituloPrincipal}
          <span>${LOGO_RAFFINOX_CONFIG.subtitulo}</span>
        </div>
      `;
    };

    const imgLogo = new Image();
    imgLogo.className = "logo-solida-img";
    imgLogo.alt = "Logotipo Raffinox Representações";
    imgLogo.onload = () => {
      logoStage.innerHTML = "";
      logoStage.appendChild(imgLogo);
    };
    imgLogo.onerror = montarFallback;
    montarFallback();
    imgLogo.src = LOGO_RAFFINOX_CONFIG.imagemSrc;

    if (!prefereReduzido) {
      logoStage.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = logoStage.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        logoStage.style.setProperty("--ry", `${(x * 16).toFixed(1)}deg`);
        logoStage.style.setProperty("--rx", `${(-y * 16).toFixed(1)}deg`);
        logoStage.style.setProperty("--escala", "1.045");
      });

      logoStage.addEventListener("pointerleave", () => {
        logoStage.style.setProperty("--ry", "0deg");
        logoStage.style.setProperty("--rx", "0deg");
        logoStage.style.setProperty("--escala", "1");
      });
    }

    const acionarLogo = () => {
      logoStage.classList.add("ativa");
      setTimeout(() => {
        logoStage.classList.remove("ativa");
        enviarWhatsApp(MENSAGEM_WPP);
      }, 200);
    };

    logoStage.addEventListener("click", acionarLogo);
    logoStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        acionarLogo();
      }
    });
  }

  // 0.1 Chips interativos de segmentos abaixo do círculo
  const chipsSegmento = document.querySelectorAll(".chip-segmento");
  const textoSegmentoAtivo = document.getElementById("textoSegmentoAtivo");
  const btnCotarSegmento = document.getElementById("btnCotarSegmento");
  let chaveSegmentoAtual = "cozinhas";

  if (chipsSegmento.length && textoSegmentoAtivo) {
    chipsSegmento.forEach((chip) => {
      chip.addEventListener("click", () => {
        const chave = chip.getAttribute("data-segmento");
        const dados = SEGMENTOS_RAFFINOX[chave];
        if (!dados) return;

        chaveSegmentoAtual = chave;
        chipsSegmento.forEach((c) => {
          const ativo = c === chip;
          c.classList.toggle("ativo", ativo);
          c.setAttribute("aria-selected", ativo ? "true" : "false");
        });

        textoSegmentoAtivo.textContent = dados.texto;
      });
    });
  }

  if (btnCotarSegmento) {
    btnCotarSegmento.addEventListener("click", () => {
      const dados = SEGMENTOS_RAFFINOX[chaveSegmentoAtual] || SEGMENTOS_RAFFINOX.cozinhas;
      enviarWhatsApp(`Olá Rafael! Vim pela página da Raffinox e gostaria de cotar soluções na linha de *${dados.titulo}*.`);
    });
  }

  // 1. Botão E-mail Corporativo (destaque)
  const btnEmail = document.getElementById("btnEmailDestaque");
  if (btnEmail) {
    btnEmail.addEventListener("click", (e) => {
      e.preventDefault();
      abrirEmailCorporativo();
    });
  }

  // 2. Botão redondo fixo WhatsApp
  const btnWpp = document.getElementById("btnWppFlutuante");
  if (btnWpp) {
    btnWpp.addEventListener("click", (e) => {
      e.preventDefault();
      enviarWhatsApp(MENSAGEM_WPP);
    });
  }

  // 3. Seção Contatos (E-mail Corporativo, Instagram, Facebook e WhatsApp)
  const textoEmailContato = document.getElementById("textoEmailContato");
  if (textoEmailContato) textoEmailContato.textContent = EMAIL_CORPORATIVO;

  const linkContatoEmail = document.getElementById("linkContatoEmail");
  if (linkContatoEmail) {
    linkContatoEmail.setAttribute("href", `mailto:${EMAIL_CORPORATIVO}`);
    linkContatoEmail.addEventListener("click", (e) => {
      e.preventDefault();
      abrirEmailCorporativo();
    });
  }

  const textoInstagramContato = document.getElementById("textoInstagramContato");
  if (textoInstagramContato) textoInstagramContato.textContent = INSTAGRAM_HANDLE;

  const linkContatoInstagram = document.getElementById("linkContatoInstagram");
  if (linkContatoInstagram) {
    linkContatoInstagram.setAttribute("href", INSTAGRAM_URL);
  }

  const textoFacebookContato = document.getElementById("textoFacebookContato");
  if (textoFacebookContato) textoFacebookContato.textContent = FACEBOOK_LABEL;

  const linkContatoFacebook = document.getElementById("linkContatoFacebook");
  if (linkContatoFacebook) {
    linkContatoFacebook.setAttribute("href", FACEBOOK_URL);
  }

  const textoWppContato = document.getElementById("textoWppContato");
  if (textoWppContato) textoWppContato.textContent = WHATSAPP_EXIBICAO;

  const linkContatoWpp = document.getElementById("linkContatoWpp");
  if (linkContatoWpp) {
    linkContatoWpp.setAttribute("href", `https://wa.me/${WHATSAPP_CONTATO}`);
    linkContatoWpp.addEventListener("click", (e) => {
      e.preventDefault();
      enviarWhatsApp(MENSAGEM_WPP);
    });
  }

  // 4. Produtos em formato de Carrossel com rotatividade a cada 3 segundos
  const areaOrganizadores = document.getElementById("areaOrganizadores");
  const cacheImgs = new Map();
  const imgsPendentes = new Map();

  function aplicarRecorteFallback(item, imgEl) {
    if (!item.origem || !item.box) return;
    imgEl.src = item.origem;
    const chave = `${item.origem}::${JSON.stringify(item.box)}`;
    if (!imgsPendentes.has(chave)) imgsPendentes.set(chave, []);
    imgsPendentes.get(chave).push(imgEl);

    const jaCarregada = cacheImgs.get(item.origem);
    if (jaCarregada && jaCarregada.complete && jaCarregada.naturalWidth > 0) {
      const recorte = recortarImagem(jaCarregada, item.box);
      if (recorte) imgEl.src = recorte;
      return;
    }

    if (!jaCarregada) {
      const novaImg = new Image();
      novaImg.onload = () => {
        imgsPendentes.forEach((lista, k) => {
          const [orig, boxStr] = k.split("::");
          if (orig === item.origem && boxStr) {
            const rec = recortarImagem(novaImg, JSON.parse(boxStr));
            if (rec) lista.forEach((el) => { el.src = rec; });
          }
        });
      };
      novaImg.src = item.origem;
      cacheImgs.set(item.origem, novaImg);
    }
  }

  function aplicarImgItem(item, imgEl, campoUrl = "imagemUrl") {
    const urlDireta = item[campoUrl];
    if (urlDireta) {
      imgEl.onerror = () => {
        imgEl.onerror = null;
        aplicarRecorteFallback(item, imgEl);
      };
      imgEl.src = urlDireta;
      return;
    }
    aplicarRecorteFallback(item, imgEl);
  }

  if (areaOrganizadores) {
    areaOrganizadores.innerHTML = "";

    const carrossel = document.createElement("div");
    carrossel.className = "carrossel-produtos";

    const viewport = document.createElement("div");
    viewport.className = "carrossel-viewport";

    const trilho = document.createElement("div");
    trilho.className = "carrossel-trilho";

    const totalSlides = ORGANIZADORES_MODELOS.length;
    let indiceAtual = 0;
    let timerRotatividade = null;

    ORGANIZADORES_MODELOS.forEach((mod, idx) => {
      const slide = document.createElement("article");
      slide.className = "carrossel-slide";

      const fotoBox = document.createElement("div");
      fotoBox.className = "carrossel-foto-box";
      const img = document.createElement("img");
      img.alt = mod.nome;
      aplicarImgItem(mod, img, "imagemUrl");
      fotoBox.appendChild(img);

      const info = document.createElement("div");
      info.className = "carrossel-info";

      const contador = document.createElement("span");
      contador.className = "carrossel-contador";
      contador.textContent = `Modelo ${idx + 1} de ${totalSlides}`;

      const titulo = document.createElement("h3");
      titulo.className = "carrossel-titulo";
      titulo.textContent = mod.nome;

      const desc = document.createElement("p");
      desc.className = "carrossel-desc";
      desc.textContent = mod.descricao;

      const btnCotar = document.createElement("button");
      btnCotar.type = "button";
      btnCotar.className = "btn-cotar-carrossel";
      btnCotar.textContent = "Cotar no WhatsApp";
      btnCotar.addEventListener("click", () => {
        enviarWhatsApp(`Olá! Gostaria de cotar o item *${mod.nome}* (${mod.descricao}).`);
      });

      info.appendChild(contador);
      info.appendChild(titulo);
      info.appendChild(desc);
      info.appendChild(btnCotar);

      slide.appendChild(fotoBox);
      slide.appendChild(info);
      trilho.appendChild(slide);
    });

    viewport.appendChild(trilho);

    const controles = document.createElement("div");
    controles.className = "carrossel-controles";

    const setas = document.createElement("div");
    setas.className = "carrossel-setas";

    const btnAnterior = document.createElement("button");
    btnAnterior.type = "button";
    btnAnterior.className = "btn-seta-carrossel";
    btnAnterior.setAttribute("aria-label", "Produto anterior");
    btnAnterior.textContent = "←";

    const btnProximo = document.createElement("button");
    btnProximo.type = "button";
    btnProximo.className = "btn-seta-carrossel";
    btnProximo.setAttribute("aria-label", "Próximo produto");
    btnProximo.textContent = "→";

    setas.appendChild(btnAnterior);
    setas.appendChild(btnProximo);

    const indicadores = document.createElement("div");
    indicadores.className = "carrossel-indicadores";

    const botoesIndicador = ORGANIZADORES_MODELOS.map((mod, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "indicador-slide" + (idx === 0 ? " ativo" : "");
      dot.setAttribute("aria-label", `Ir para ${mod.nome}`);
      dot.addEventListener("click", () => {
        irParaSlide(idx);
        reiniciarRotatividade();
      });
      indicadores.appendChild(dot);
      return dot;
    });

    function irParaSlide(novoIndice) {
      indiceAtual = (novoIndice + totalSlides) % totalSlides;
      trilho.style.transform = `translate3d(-${indiceAtual * 100}%, 0, 0)`;
      botoesIndicador.forEach((dot, i) => {
        dot.classList.toggle("ativo", i === indiceAtual);
      });
    }

    function pararRotatividade() {
      if (timerRotatividade) {
        clearInterval(timerRotatividade);
        timerRotatividade = null;
      }
    }

    function iniciarRotatividade() {
      pararRotatividade();
      if (totalSlides > 1) {
        timerRotatividade = setInterval(() => {
          irParaSlide(indiceAtual + 1);
        }, INTERVALO_CARROSSEL_MS);
      }
    }

    function reiniciarRotatividade() {
      iniciarRotatividade();
    }

    btnAnterior.addEventListener("click", () => {
      irParaSlide(indiceAtual - 1);
      reiniciarRotatividade();
    });

    btnProximo.addEventListener("click", () => {
      irParaSlide(indiceAtual + 1);
      reiniciarRotatividade();
    });

    carrossel.addEventListener("mouseenter", pararRotatividade);
    carrossel.addEventListener("mouseleave", iniciarRotatividade);
    carrossel.addEventListener("focusin", pararRotatividade);
    carrossel.addEventListener("focusout", iniciarRotatividade);

    controles.appendChild(setas);
    controles.appendChild(indicadores);

    carrossel.appendChild(viewport);
    carrossel.appendChild(controles);
    areaOrganizadores.appendChild(carrossel);

    iniciarRotatividade();
  }

  // 5. Banner Rotativo Profissional de Projetos e Obras (padronizado e a cada 3s)
  const secaoProjetos = document.getElementById("clientes");
  const trilhoClientes = document.getElementById("trilhoClientes");
  const viewportClientes = document.querySelector(".clientes-carrossel-viewport");
  const btnClientesAnterior = document.getElementById("btnClientesAnterior");
  const btnClientesProximo = document.getElementById("btnClientesProximo");

  if (trilhoClientes && viewportClientes) {
    viewportClientes.classList.add("banner-obras-viewport");
    trilhoClientes.classList.add("banner-obras-trilho");
    trilhoClientes.innerHTML = "";

    const totalObras = PROJETOS_OBRAS_BANNER.length;
    let indiceObra = 0;
    let timerObras = null;

    PROJETOS_OBRAS_BANNER.forEach((obra, idx) => {
      const slide = document.createElement("article");
      slide.className = "banner-obra-slide";

      const quadroFoto = document.createElement("div");
      quadroFoto.className = "banner-obra-foto-box";

      const imgFoto = document.createElement("img");
      imgFoto.src = obra.imagemUrl;
      imgFoto.alt = obra.titulo;
      imgFoto.loading = idx === 0 ? "eager" : "lazy";
      quadroFoto.appendChild(imgFoto);

      const conteudo = document.createElement("div");
      conteudo.className = "banner-obra-conteudo";

      const topoBadge = document.createElement("div");
      topoBadge.className = "banner-obra-topo";

      const etiqueta = document.createElement("span");
      etiqueta.className = "banner-obra-etiqueta";
      etiqueta.textContent = obra.etiqueta;

      const contador = document.createElement("span");
      contador.className = "banner-obra-contador";
      contador.textContent = `Projeto ${idx + 1} de ${totalObras}`;

      topoBadge.appendChild(etiqueta);
      topoBadge.appendChild(contador);

      const titulo = document.createElement("h3");
      titulo.className = "banner-obra-titulo";
      titulo.textContent = obra.titulo;

      const descricao = document.createElement("p");
      descricao.className = "banner-obra-descricao";
      descricao.textContent = obra.descricao;

      const btnSaibaMais = document.createElement("button");
      btnSaibaMais.type = "button";
      btnSaibaMais.className = "btn-cotar-carrossel";
      btnSaibaMais.textContent = "Solicitar Orçamento de Projeto";
      btnSaibaMais.addEventListener("click", () => {
        enviarWhatsApp(`Olá! Vi o *${obra.titulo}* (${obra.etiqueta}) na página e gostaria de mais informações.`);
      });

      conteudo.appendChild(topoBadge);
      conteudo.appendChild(titulo);
      conteudo.appendChild(descricao);
      conteudo.appendChild(btnSaibaMais);

      slide.appendChild(quadroFoto);
      slide.appendChild(conteudo);
      trilhoClientes.appendChild(slide);
    });

    const barraIndicadoresObras = document.createElement("div");
    barraIndicadoresObras.className = "banner-obras-indicadores";

    const dotsObras = PROJETOS_OBRAS_BANNER.map((obra, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "indicador-slide" + (idx === 0 ? " ativo" : "");
      dot.setAttribute("aria-label", `Ver ${obra.titulo}`);
      dot.addEventListener("click", () => {
        irParaObra(idx);
        reiniciarRotatividadeObras();
      });
      barraIndicadoresObras.appendChild(dot);
      return dot;
    });

    viewportClientes.insertAdjacentElement("afterend", barraIndicadoresObras);

    function irParaObra(novoIndice) {
      indiceObra = (novoIndice + totalObras) % totalObras;
      trilhoClientes.style.transform = `translate3d(-${indiceObra * 100}%, 0, 0)`;
      dotsObras.forEach((dot, i) => {
        dot.classList.toggle("ativo", i === indiceObra);
      });
    }

    function pararRotatividadeObras() {
      if (timerObras) {
        clearInterval(timerObras);
        timerObras = null;
      }
    }

    function iniciarRotatividadeObras() {
      pararRotatividadeObras();
      if (totalObras > 1) {
        timerObras = setInterval(() => {
          irParaObra(indiceObra + 1);
        }, INTERVALO_CARROSSEL_MS);
      }
    }

    function reiniciarRotatividadeObras() {
      iniciarRotatividadeObras();
    }

    if (btnClientesAnterior) {
      btnClientesAnterior.addEventListener("click", () => {
        irParaObra(indiceObra - 1);
        reiniciarRotatividadeObras();
      });
    }

    if (btnClientesProximo) {
      btnClientesProximo.addEventListener("click", () => {
        irParaObra(indiceObra + 1);
        reiniciarRotatividadeObras();
      });
    }

    const alvoPausa = secaoProjetos || viewportClientes;
    alvoPausa.addEventListener("mouseenter", pararRotatividadeObras);
    alvoPausa.addEventListener("mouseleave", iniciarRotatividadeObras);
    alvoPausa.addEventListener("focusin", pararRotatividadeObras);
    alvoPausa.addEventListener("focusout", iniciarRotatividadeObras);

    iniciarRotatividadeObras();
  }

  // 6. Revela os blocos com suavidade conforme entram na tela
  const elementosAnimados = document.querySelectorAll("[data-animar]");

  function revelarVisiveis() {
    const alturaJanela = window.innerHeight || document.documentElement.clientHeight;
    elementosAnimados.forEach((el) => {
      if (el.classList.contains("visivel")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= alturaJanela * 0.95) {
        el.classList.add("visivel");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    elementosAnimados.forEach((el) => observador.observe(el));
    revelarVisiveis();
    window.addEventListener("scroll", revelarVisiveis, { passive: true });
    window.addEventListener("resize", revelarVisiveis, { passive: true });
  } else {
    elementosAnimados.forEach((el) => el.classList.add("visivel"));
  }
});
