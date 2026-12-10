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