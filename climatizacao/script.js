"use strict";
const form = document.getElementById("triagem");
const necessidade = document.getElementById("necessidade");
const resultado = document.getElementById("resultado");
const titulo = document.getElementById("resultado-titulo");
const orientacao = document.getElementById("resultado-orientacao");
const pedido = document.getElementById("pedido");
const status = document.getElementById("copy-status");
const copiar = document.getElementById("copiar");
const servicos = {
  instalacao: ["Planejar a instalação", "Separe as dimensões do ambiente, o modelo desejado (se já souber) e os possíveis locais para as unidades.", "Gostaria de um orçamento para avaliar e instalar um ar-condicionado."],
  limpeza: ["Agendar uma avaliação para higienização", "Informe quando foi a última limpeza e se há poeira, odor ou uso intenso no ambiente.", "Gostaria de um orçamento de higienização de ar-condicionado."],
  falha: ["Solicitar uma avaliação técnica", "Descreva o sintoma, quando começou e se aparece algum código no aparelho. Não abra a unidade nem tente mexer na parte elétrica.", "Gostaria de uma avaliação técnica do meu ar-condicionado."],
  duvida: ["Começar por uma triagem técnica", "Anote por que está pensando em assistência e o que já observou. Isso ajuda a separar ajustes de uso, limpeza e reparo.", "Gostaria de ajuda para identificar qual serviço de climatização faz sentido."]
};

document.querySelectorAll(".select-service").forEach((botao) => {
  botao.addEventListener("click", () => {
    necessidade.value = botao.dataset.need;
    if (botao.dataset.ambiente) document.getElementById("ambiente").value = botao.dataset.ambiente;
    resultado.hidden = true;
    necessidade.focus();
  });
});
form.addEventListener("change", () => {
  resultado.hidden = true;
  status.textContent = "";
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const dados = new FormData(form);
  const servico = servicos[dados.get("necessidade")];
  if (!servico) return;
  const [nome, dica, mensagem] = servico;
  titulo.textContent = nome;
  orientacao.textContent = dica;
  pedido.value = [
    "Olá! " + mensagem,
    "Ambiente: " + dados.get("ambiente") + ".",
    "Tipo de equipamento: " + dados.get("equipamento") + ".",
    "Quais informações vocês precisam para calcular o orçamento?"
  ].join("\n");
  status.textContent = "";
  resultado.hidden = false;
  titulo.focus();
});
copiar.addEventListener("click", async () => {
  try {
    if (!navigator.clipboard) throw new Error("Área de transferência indisponível");
    await navigator.clipboard.writeText(pedido.value);
    status.textContent = "Resumo copiado.";
  } catch (_) {
    pedido.focus();
    pedido.select();
    status.textContent = "Texto selecionado. Use a função Copiar do seu dispositivo.";
  }
});

const checklist = document.getElementById("tipo-lista");
const lista = document.getElementById("prep-itens");
const contador = document.getElementById("prep-contagem");
const baixar = document.getElementById("prep-download");
const listas = {
  instalacao: ["Medidas aproximadas e uso do ambiente", "Faixa de sol e calor no período de uso", "Marca e modelo do aparelho, se já comprado", "Locais possíveis para as unidades e acesso externo", "Regras de fachada ou instalação do condomínio"],
  limpeza: ["Marca e modelo do aparelho", "Data aproximada da última higienização", "Quantidade de aparelhos a limpar", "Nível de uso, poeira ou odores observados", "Horário em que o ambiente estará disponível"],
  corretiva: ["Marca, modelo e código de erro, se visível", "Sintoma principal e quando começou", "Se a falha acontece sempre ou só em certos horários", "Manutenção ou alteração recente de configuração", "Horário em que o aparelho poderá ser avaliado"],
  plano: ["Lista de aparelhos e áreas atendidas", "Horários de operação e períodos críticos", "Histórico de manutenção disponível", "Janelas de atendimento por setor", "Registro de visitas e serviço que deseja contratar"]
};
const marcados = Object.fromEntries(Object.keys(listas).map(k => [k, new Set()]));
function atualizarContador() {
  const k = checklist.value;
  contador.textContent = marcados[k].size + " de " + listas[k].length + " itens prontos";
}
function montarLista() {
  const k = checklist.value;
  lista.replaceChildren();
  listas[k].forEach((item, i) => {
    const label = document.createElement("label");
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = marcados[k].has(i);
    check.addEventListener("change", () => {
      check.checked ? marcados[k].add(i) : marcados[k].delete(i);
      atualizarContador();
    });
    label.append(check, document.createTextNode(item));
    lista.append(label);
  });
  atualizarContador();
}
checklist.addEventListener("change", montarLista);
baixar.addEventListener("click", () => {
  const k = checklist.value;
  const linhas = listas[k].map((item, i) => (marcados[k].has(i) ? "[x] " : "[ ] ") + item);
  const texto = ["Brisa Técnica — checklist de preparação", checklist.options[checklist.selectedIndex].text, "", ...linhas].join("\n");
  const url = URL.createObjectURL(new Blob([texto], {type:"text/plain;charset=utf-8"}));
  const a = document.createElement("a");
  a.href = url;
  a.download = "checklist-brisa-tecnica.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
});
baixar.hidden = false;
montarLista();

(() => {
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("nav-principal");
  const cabecalho = toggle.closest(".top");
  const compacta = matchMedia("(max-width: 960px)");
  function abrir(aberto) {
    cabecalho.toggleAttribute("data-nav-open", aberto);
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  }
  toggle.hidden = false;
  cabecalho.setAttribute("data-nav-enhanced", "");
  toggle.addEventListener("click", () => abrir(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!compacta.matches || !link) return;
    const destino = document.getElementById(link.hash.slice(1));
    abrir(false);
    if (destino) {
      if (!destino.hasAttribute("tabindex")) destino.setAttribute("tabindex", "-1");
      destino.focus({ preventScroll: true });
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !cabecalho.hasAttribute("data-nav-open")) return;
    abrir(false);
    toggle.focus();
  });
  document.addEventListener("click", (event) => {
    if (!cabecalho.contains(event.target)) abrir(false);
  });
  compacta.addEventListener("change", () => abrir(false));
})();

(() => {
  const carrossel = document.querySelector("[data-voices]");
  const slides = [...carrossel.querySelectorAll(".voices-grid figure")];
  if (slides.length < 2) return;
  const play = carrossel.querySelector("[data-voice-play]");
  const contagem = carrossel.querySelector("[data-voice-count]");
  const alerta = carrossel.querySelector("[data-voice-status]");
  const poucaAcao = matchMedia("(prefers-reduced-motion: reduce)");
  const n = slides.length;
  let indice = 0, timer, pausado = false, visivel = !("IntersectionObserver" in window);
  let cursor = false, foco = false;
  function agendar() {
    clearTimeout(timer);
    play.textContent = pausado || poucaAcao.matches ? "Reproduzir" : "Pausar";
    play.hidden = poucaAcao.matches;
    if (!pausado && !poucaAcao.matches && !cursor && !foco && visivel && !document.hidden)
      timer = setTimeout(() => exibir(indice + 1), 6000);
  }
  function exibir(destino, manual = false) {
    indice = (destino + n) % n;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-current", i === indice);
      slide.setAttribute("aria-hidden", String(i !== indice));
    });
    contagem.textContent = String(indice + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0");
    if (manual) {
      pausado = true;
      alerta.textContent = "Depoimento " + (indice + 1) + " de " + n + ": " + slides[indice].querySelector("figcaption b").textContent;
    }
    agendar();
  }
  carrossel.querySelector("[data-voice-prev]").addEventListener("click", () => exibir(indice - 1, true));
  carrossel.querySelector("[data-voice-next]").addEventListener("click", () => exibir(indice + 1, true));
  play.addEventListener("click", () => { pausado = !pausado; agendar(); });
  carrossel.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { cursor = true; agendar(); } });
  carrossel.addEventListener("pointerleave", () => { cursor = false; agendar(); });
  carrossel.addEventListener("focusin", () => { foco = true; agendar(); });
  carrossel.addEventListener("focusout", (e) => { if (!carrossel.contains(e.relatedTarget)) { foco = false; agendar(); } });
  document.addEventListener("visibilitychange", agendar);
  poucaAcao.addEventListener("change", agendar);
  if ("IntersectionObserver" in window) new IntersectionObserver(([item]) => {
    visivel = item.isIntersecting && item.intersectionRatio >= .18;
    agendar();
  }, { threshold: .18 }).observe(carrossel);
  carrossel.setAttribute("data-ready", "");
  carrossel.querySelector(".voices-controls").hidden = false;
  exibir(0);
})();
