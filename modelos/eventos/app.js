'use strict';
const form=document.querySelector('#orcamento'), type=form.elements.tipo, date=form.elements.data, want=form.elements.querVisita, visit=form.elements.diaVisita, visitFields=document.querySelector('#visita'), output=document.querySelector('#resultado'), notice=document.querySelector('#aviso');
const now=new Date(), pad=n=>String(n).padStart(2,'0'), today=[now.getFullYear(),pad(now.getMonth()+1),pad(now.getDate())].join('-');
const formatDate=s=>s.split('-').reverse().join('/');
const price=n=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0}).format(n);
date.min=today;visit.min=today;
let summary='';
function adjustVisit(){
  visitFields.hidden=!want.checked;visit.disabled=!want.checked;visit.required=want.checked;
  visit.max=date.value||'';
  visit.setCustomValidity(want.checked&&visit.value&&date.value&&visit.value>=date.value?'A visita deve acontecer antes do evento.':'');
}
function invalidate(){output.hidden=true;notice.textContent='';adjustVisit();}
form.addEventListener('input',invalidate);
document.querySelectorAll('[data-kind]').forEach(b=>b.addEventListener('click',()=>{type.value=b.dataset.kind;invalidate();type.focus();document.querySelector('#consulta').scrollIntoView();}));
adjustVisit();
form.addEventListener('submit',e=>{
 e.preventDefault();adjustVisit();
 if(!form.reportValidity())return;
 const {pessoas,pacote,turno}=form.elements, n=pessoas.valueAsNumber;
 const fixed={casamento:7900,corporativo:5700,social:4900}[type.value];
 const weekday=new Date(date.value+'T12:00:00').getDay();
 const perGuest={espaco:0,buffet:105,completo:164}[pacote.value];
 const total=fixed+n*perGuest+([0,6].includes(weekday)?750:0);
 const range=price(Math.floor(total*.9/100)*100)+' a '+price(Math.ceil(total*1.1/100)*100);
 const labels=[type.selectedOptions[0].text,n+' convidados',formatDate(date.value),pacote.selectedOptions[0].text];
 if(want.checked) labels.push('visita pretendida em '+formatDate(visit.value)+', '+turno.value);
 const detail=labels.join(' · ');
 document.querySelector('#faixa').textContent=range;document.querySelector('#detalhe').textContent=detail;
 summary='Pavilhão de Âmbar (simulação)\n'+range+'\n'+detail+'\nSem bloqueio de data.';
 output.hidden=false;output.focus();
});
document.querySelector('#copiar').addEventListener('click',async ()=>{
 try{await navigator.clipboard.writeText(summary);notice.textContent='Resumo copiado. Nenhum dado foi enviado.';}
 catch{notice.textContent='Não foi possível copiar automaticamente. Selecione o texto acima para copiar.';}
});
