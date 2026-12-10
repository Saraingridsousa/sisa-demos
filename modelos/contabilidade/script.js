"use strict";
const catalogo = {
  abrir: ["Abertura de empresa", "Descreva a atividade, a cidade e se já há contratos ou previsão de emitir notas."],
  migrar: ["Troca de contador", "Anote o mês desejado para a virada e quais arquivos ainda estão com o escritório atual."],
  rotina: ["Rotina mensal", "Liste como guarda notas e extratos e em qual etapa o fechamento do mês costuma travar."]
};
const focos = {
  documentos: "Peça um checklist de documentos e confirme quem acompanha o que estiver pendente.",
  prazos: "Combine o primeiro marco, o prazo de cada etapa e quem responde por ela.",
  custos: "Peça um orçamento por escrito: o que está incluído, o que é cobrado à parte e quando começa."
};
const form = document.querySelector("#form");
const momento = document.querySelector("#momento");
const foco = document.querySelector("#foco");
const resultado = document.querySelector("#resultado");
const manual = document.querySelector("#manual");
const estado = document.querySelector("#estado");
const lista = document.querySelector("#lista");
const titulo = document.querySelector("#titulo-roteiro");
let roteiro = "";
function resetar(){
  resultado.hidden = true;
  manual.hidden = true;
  estado.textContent = "";
  roteiro = "";
}
form.addEventListener("change", resetar);
for(const botao of document.querySelectorAll(".choose")){
  botao.addEventListener("click", () => {
    resetar();
    momento.value = botao.dataset.mode;
    document.querySelector("#triagem").scrollIntoView();
    foco.focus({preventScroll:true});
  });
}
form.addEventListener("submit", ev => {
  ev.preventDefault();
  resetar();
  if(!Object.hasOwn(catalogo, momento.value) || !Object.hasOwn(focos, foco.value)) return;
  const [tema, passo] = catalogo[momento.value];
  const itens = [passo, focos[foco.value]];
  titulo.textContent = tema;
  lista.replaceChildren(...itens.map(item => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  }));
  roteiro = [tema,...itens.map(item => "• " + item)].join("\n");
  resultado.hidden = false;
  titulo.focus();
});
document.querySelector("#copiar").addEventListener("click", async () => {
  if(!roteiro) return;
  try {
    await navigator.clipboard.writeText(roteiro);
    estado.textContent = "Roteiro copiado.";
  } catch {
    manual.value = roteiro;
    manual.hidden = false;
    manual.focus();
    manual.select();
    estado.textContent = "Selecione e copie o roteiro abaixo.";
  }
});