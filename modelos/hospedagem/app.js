'use strict';
const filters=[...document.querySelectorAll('[data-filter]')],cards=[...document.querySelectorAll('[data-flags]')], count=document.querySelector('#room-count');
filters.forEach(button=>button.addEventListener('click',()=>{
 filters.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
 cards.forEach(card=>card.hidden=button.dataset.filter!=='todos'&&!card.dataset.flags.split(' ').includes(button.dataset.filter));
 count.textContent=cards.filter(card=>!card.hidden).length+' acomodações exibidas.';
}));
const form=document.querySelector('#estadia'), entry=form.elements.entrada, exit=form.elements.saida, party=form.elements.hospedes, room=form.elements.quarto, arrival=form.elements.horario;
const output=document.querySelector('#stay-result'), options=document.querySelector('#stay-options'), now=new Date();
const pad=n=>String(n).padStart(2,'0'), formatDate=s=>s.split('-').reverse().join('/');
const serial=(d)=>d.toISOString().slice(0,10);
const today=[now.getFullYear(),pad(now.getMonth()+1),pad(now.getDate())].join('-');
const day=86400000, stamp=(s)=>Date.parse(s+'T00:00:00Z');
entry.min=today;exit.min=serial(new Date(stamp(today)+day));
const rooms={
 varanda:{title:'Chalé Varanda',limit:2,rate:490,closed:4},
 mata:{title:'Suíte Mata',limit:2,rate:380,closed:2},
 loft:{title:'Loft Horizonte',limit:4,rate:650,closed:6}
};
const price=n=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0}).format(n);
function validate(){
 exit.min=serial(new Date(stamp(entry.value||today)+day));
 const length=(stamp(exit.value)-stamp(entry.value))/day;
 exit.setCustomValidity(!exit.value||!entry.value||length>0&&length<=30?'':'Escolha uma saída de 1 a 30 noites após a entrada.');
 const max=rooms[room.value]?.limit??4;
 party.setCustomValidity(party.valueAsNumber>max?'Esse quarto recebe até '+max+' hóspedes. Escolha outra acomodação ou reduza o grupo.':'');
}
form.addEventListener('input',()=>{output.hidden=true;validate();});
document.querySelectorAll('[data-room]').forEach(button=>button.addEventListener('click',()=>{room.value=button.dataset.room;output.hidden=true;validate();entry.focus();document.querySelector('#consulta').scrollIntoView();}));
document.querySelector('#stay-reset').addEventListener('click',()=>{output.hidden=true;entry.focus();});
form.addEventListener('submit',e=>{
 e.preventDefault();validate();if(!form.reportValidity())return;
 const start=stamp(entry.value), nights=(stamp(exit.value)-start)/day, guests=party.valueAsNumber;
 const availability=Object.entries(rooms).filter(([key,data])=>{
   if(guests>data.limit || room.value!=='todos'&&key!==room.value)return false;
   return Math.floor(start/day)%7!==data.closed;
 });
 document.querySelector('#stay-title').textContent=availability.length?'Opções para a sua viagem':'Sem opção simulada para esta entrada';
 document.querySelector('#stay-copy').textContent=nights+' '+(nights===1?'noite':'noites')+' · '+guests+' '+(guests===1?'hóspede':'hóspedes')+' · '+formatDate(entry.value)+' a '+formatDate(exit.value)+' · Chegada: '+arrival.value;
 options.replaceChildren();
 if(!availability.length){const item=document.createElement('li');item.textContent='Experimente entrar um dia antes ou depois, ou marque “Qualquer uma”.';options.append(item);}
 for(const [,data] of availability){
   let subtotal=0;
   for(let n=0;n<nights;n++){const weekday=new Date(start+n*day).getUTCDay();subtotal+=data.rate+([5,6].includes(weekday)?70:0);}
   const item=document.createElement('li');item.textContent=data.title+' · '+price(subtotal)+' no total (estimativa fictícia)';options.append(item);
 }
 output.hidden=false;output.focus();
});
