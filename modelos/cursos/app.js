"use strict";
const $ = (id) => document.getElementById(id);
const filtros = $("filtros");
const idade = $("idade");
const turno = $("turno");
const dialog = $("pedido");
const pedido = $("form-pedido");
const turma = $("pedido-turma");
const publico = $("pedido-publico");
const resumo = $("resumo");
const cards = [...document.querySelectorAll(".course")];
const buttons = [...document.querySelectorAll("[data-turma]")];
let iniciador;
let modo = "";
const modos = [...document.querySelectorAll("[data-modo]")];
function selecionarModo(novo) {
  modo = novo;
  modos.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.modo===modo)));
  render();
}
modos.forEach(b=>b.addEventListener("click",()=>selecionarModo(b.dataset.modo)));
document.querySelectorAll("[data-atalho]").forEach(a=>a.addEventListener("click",()=>{
  filtros.reset();
  selecionarModo(a.dataset.atalho);
}));
function render(){
  let total=0;
  cards.forEach(card=>{
    const shown=(!modo||card.dataset.modalidade===modo)&&(!idade.value||card.dataset.idade===idade.value)&&(!turno.value||card.dataset.turno===turno.value);
    card.hidden=!shown;
    if(shown)total++;
  });
  $("contagem").textContent=total===1?"1 turma encontrada":total+" turmas encontradas";
  $("vazio").hidden=total!==0;
}
filtros.addEventListener("change",render);
filtros.addEventListener("reset",()=>queueMicrotask(render));
$("limpar-vazio").addEventListener("click",()=>{filtros.reset();selecionarModo("");idade.focus()});
filtros.hidden=false;
document.documentElement.classList.add("interativo");
buttons.forEach(button=>button.addEventListener("click",()=>{
  iniciador=button;
  pedido.reset();
  turma.value=button.dataset.turma;
  pedido.hidden=false;
  resumo.hidden=true;
  dialog.showModal();
  publico.focus();
}));
$("fechar").addEventListener("click",()=>dialog.close());
dialog.addEventListener("close",()=>iniciador?.focus());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
pedido.addEventListener("submit",e=>{
  e.preventDefault();
  $("resultado").textContent="Seu pedido de exemplo ficou assim: "+turma.selectedOptions[0].text+", para "+(publico.value==="Eu"?"você":"alguém da sua família")+". Nenhum dado foi enviado e nenhum horário foi reservado.";
  pedido.hidden=true;
  resumo.hidden=false;
  $("resultado").focus();
});
$("editar").addEventListener("click",()=>{resumo.hidden=true;pedido.hidden=false;turma.focus()});
render();
