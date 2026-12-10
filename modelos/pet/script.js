"use strict";
const $ = id => document.getElementById(id);
const form = $("form");
const cuidado = $("cuidado");
const porte = $("porte");
const pelagem = $("pelagem");
const chegada = $("chegada");
const area = $("area");
const resultado = $("resultado");
const resumo = $("resumo");
const services = {
  banho: ["Banho e escovação","Combine a escovação de acordo com a pelagem e conte se o cão estranha a secagem."],
  higienica: ["Banho e tosa higiênica","Combine quais áreas vão precisar de tosa higiênica."],
  tosa: ["Banho e tosa completa","Combine o corte após a avaliação da pelagem. Se houver nós, avise antes."]
};
function clear(){
  resultado.hidden = true;
  resumo.value = "";
  $("status").textContent = "";
}
function sync(){
  const busca = chegada.value === "busca";
  $("area-row").hidden = !busca;
  area.disabled = !busca;
  area.required = busca;
  if(!busca) area.value = "";
}
sync();
form.addEventListener("change", () => { sync(); clear(); });
for(const button of document.querySelectorAll(".choose")){
  button.addEventListener("click", () => {
    clear();
    cuidado.value = button.dataset.care;
    $("pedido").scrollIntoView();
    porte.focus({preventScroll:true});
  });
}
form.addEventListener("submit", ev => {
  ev.preventDefault();
  clear();
  if(!Object.hasOwn(services,cuidado.value) || !form.checkValidity()) return;
  const [name,next] = services[cuidado.value];
  $("orientacao").textContent = next;
  const transporte = chegada.value === "busca" ? "Quero consultar leva e traz. Região: " + area.value + "." : "Vou levar meu cão ao estúdio.";
  resumo.value = [
    "Oi! Gostaria de consultar disponibilidade e valor para " + name.toLocaleLowerCase("pt-BR") + ".",
    "Porte: " + porte.value + " · Pelagem: " + pelagem.value + ".",
    $("agenda").value + ". " + transporte
  ].join("\n");
  resultado.hidden = false;
  $("resultado-titulo").focus();
});
$("copiar").addEventListener("click", async () => {
  if(!resumo.value) return;
  try {
    await navigator.clipboard.writeText(resumo.value);
    $("status").textContent = "Pedido copiado.";
  } catch {
    resumo.focus();
    resumo.select();
    $("status").textContent = "Texto selecionado. Use a opção Copiar do seu dispositivo.";
  }
});