'use strict';
const $=(id)=>document.getElementById(id);
const rooms={
  cozinha:{tag:'ESTUDO 01 / SERVIÇO',title:'Cozinha em linha',desc:'Uma parede só, com espaço para preparar, guardar e circular sem interromper a rotina.',feature:'Gavetões sob a bancada',check:'Largura da parede e pontos de água',shapes:'<path d="M95 214h414v100H95zM95 214h414M200 214v100m105-100v100m105-100v100M95 270h414"/><path d="M100 104h400v67H100zm133 0v67m133-67v67M155 214q0-32 23-32"/><path d="M360 214l15-10h70l15 10"/>'},
  quarto:{tag:'ESTUDO 02 / ARMAZENAMENTO',title:'Armário até o teto',desc:'Um armário dividido entre roupas longas, gavetas e volumes guardados no alto, sem disputar a circulação do quarto.',feature:'Maleiro independente',check:'Altura livre e abertura das portas',shapes:'<path d="M124 95h348v223H124zm0 47h348M242 142v176m115-176v176M242 230h115m-115 29h115m-115 29h115M142 180h83m152 0h77m-19 26v67m-271-67v67"/>'},
  escritorio:{tag:'ESTUDO 03 / TRABALHO',title:'Bancada de foco',desc:'Uma bancada longa com passagem para cabos e uma lateral para esconder o que não precisa ficar à vista.',feature:'Canaleta e nicho passacabo',check:'Tomadas, circulação e largura livre',shapes:'<path d="M100 212h400v19H100zM118 231v85m362-85v85m-224-85v85m-140-85h140v85H116zM116 265h140m-140 25h140M294 152h179v23H294zm-115 58v-50h83v50m-39 0h68"/>'}};
const finishes={carvalho:['Carvalho claro','Veios claros que acrescentam calor sem pesar na leitura do ambiente.'],oliva:['Verde oliva','Um acabamento de cor fosca, útil para criar profundidade em um nicho ou dar unidade a portas e painéis.'],grafite:['Grafite','Contraste escuro que destaca puxadores e funciona em conjunto com superfícies claras; confira a iluminação.']};
let room='cozinha',finish='carvalho',lastSummary='';
const tabs=[...document.querySelectorAll('[data-room]')],swatches=[...document.querySelectorAll('[data-finish]')];
function showRoom(key,focus=false){const v=rooms[key];room=key;
  for(const tab of tabs){const selected=tab.dataset.room===key;tab.setAttribute('aria-selected',selected);tab.tabIndex=selected?0:-1;if(focus&&selected)tab.focus();}
  $('prancha').setAttribute('aria-labelledby','t-'+key);
  for(const x of ['tag','title','desc','feature','check']) $('room-'+x).textContent=v[x];
  $('room-art').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 390"><defs><pattern id="room-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#ac9d83" stroke-opacity=".5"/></pattern></defs><rect width="600" height="390" fill="#eadfc9"/><rect width="600" height="390" fill="url(#room-grid)"/><g fill="#c19b75" fill-opacity=".6" stroke="#453c2d" stroke-width="2">'+v.shapes+'</g><g fill="none" stroke="#8d795e"><path d="M90 331v19m422-19v19M90 343h422m22-251h19m-19 225h19M544 92v225"/></g><text x="25" y="35" fill="#5c4c37" font-size="11" font-family="monospace" letter-spacing="2">'+v.tag+'</text><text x="263" y="365" fill="#5c4c37" font-size="11" font-family="monospace" letter-spacing="2">ESTUDO ILUSTRATIVO</text></svg>';
}
for(const tab of tabs){tab.addEventListener('click',()=>showRoom(tab.dataset.room));tab.addEventListener('keydown',e=>{let i=tabs.indexOf(tab);if(e.key==='ArrowRight')i=(i+1)%tabs.length;else if(e.key==='ArrowLeft')i=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=tabs.length-1;else return;e.preventDefault();showRoom(tabs[i].dataset.room,true);});}
function showFinish(key){finish=key;for(const b of swatches)b.setAttribute('aria-pressed',b.dataset.finish===key);
  $('finish-picture').className='finish-picture finish-'+key;$('finish-title').textContent=finishes[key][0];$('finish-text').textContent=finishes[key][1];}
for(const b of swatches)b.addEventListener('click',()=>showFinish(b.dataset.finish));
function use(id,value){const field=$(id);field.value=value;field.dispatchEvent(new Event('change',{bubbles:true}));field.focus();$('briefing').scrollIntoView({block:'start'});}
$('room-add').addEventListener('click',()=>use('ambiente',room));$('finish-add').addEventListener('click',()=>use('acabamento',finish));
const form=$('quote');
function stale(){if(!lastSummary)return;lastSummary='';$('download').disabled=true;$('summary-label').hidden=true;$('status').textContent='As informações mudaram. Gere o resumo novamente.';}
form.addEventListener('input',stale);form.addEventListener('change',stale);
form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form),k=d.get('ambiente'),finishKey=d.get('acabamento'),note=String(d.get('objetivo')||'').trim(),ready=d.getAll('pronto');
  const m=(v)=>v?v+' cm':'a medir';
  lastSummary=['BRIEFING INICIAL · FIBRA OFICINA','Modelo demonstrativo. Não é orçamento nem medida de fabricação.','', 'Ambiente: '+(k==='outro'?'Outro':$('ambiente').selectedOptions[0].textContent),'Largura estimada: '+m(d.get('largura')),'Altura estimada: '+m(d.get('altura')),'Acabamento: '+(finishes[finishKey]?.[0]||'A definir'),'Já disponível: '+(ready.join(', ')||'Ainda não definido'),'Objetivo: '+(note||'A conversar'),'', 'Na visita técnica, confirmar: '+(rooms[k]?.check||'Vãos, circulação e interferências')+'.'].join('\n');
  $('summary').value=lastSummary;$('summary-label').hidden=false;$('download').disabled=false;$('status').textContent='Resumo pronto. Você já pode copiar ou baixar.';});
$('download').addEventListener('click',()=>{if(!lastSummary)return;const url=URL.createObjectURL(new Blob([lastSummary],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='briefing-fibra.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
showRoom(room);
