'use strict';
const projetos = {
 casa: { titulo:'Casa de Dentro', categoria:'01 / RESIDENCIAL · SALA', imagem:'https://images.unsplash.com/photo-1762529716272-b316f61502e7?auto=format&fit=crop&w=1500&q=83', fallback:'assets/sala.svg', alt:'Sala de estar em tons claros, com luz natural', texto:'Uma sala para receber no fim de semana sem perder o conforto de uma noite comum em casa. O estudo recorre a poucos materiais, repetidos com intenção, para integrar estar e jantar.', notas:[['Foco','Convívio e circulação'],['Materiais','Madeira clara, tecido de linho e superfícies foscas'],['Luz','Pontos de luz baixa complementam a luz natural']] },
 apto: { titulo:'Apê Entretons', categoria:'02 / RESIDENCIAL · COZINHA', imagem:'https://images.unsplash.com/photo-1778088442657-eb0b0491b48c?auto=format&fit=crop&w=1000&q=81', fallback:'assets/cozinha.svg', alt:'Cozinha com bancada, armários claros e materiais naturais', texto:'Uma cozinha que dá lugar ao preparo diário e à pausa do café. A proposta separa áreas de trabalho e apoio sem encher o espaço de divisórias.', notas:[['Foco','Bancada livre e rotina de preparo'],['Materiais','Marcenaria clara, metal e superfícies fáceis de limpar'],['Luz','Iluminação direta na área de trabalho']] },
 atelier: { titulo:'Café Pátio', categoria:'03 / COMERCIAL · CAFÉ', imagem:'https://images.unsplash.com/photo-1786467544796-b9b204eef307?auto=format&fit=crop&w=1000&q=81', fallback:'assets/cafe.svg', alt:'Interior de um café com pequenas mesas e luminárias pendentes', texto:'Um café de bairro em que quem vai pegar um pedido encontra o balcão rápido e quem quer ficar encontra seu canto. O estudo evita cruzar a fila com o caminho até as mesas.', notas:[['Foco','Separar a espera da área de permanência'],['Materiais','Madeira, cerâmica e metal'],['Luz','Pontos quentes sobre mesas e balcão']] }
};
const $ = (id) => document.getElementById(id);
const dialog = $('project-dialog');
const menu = document.querySelector('.menu');
const navega = $('navigation');
function navegar(aberto) {
 menu.setAttribute('aria-expanded', String(aberto));
 navega.classList.toggle('open', aberto);
}
menu.addEventListener('click', () => navegar(menu.getAttribute('aria-expanded') !== 'true'));
navega.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navegar(false)));
document.addEventListener('keydown', e => {
 if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
  navegar(false); menu.focus();
 }
});
const filtros = document.querySelectorAll('[data-filter]');
filtros.forEach(botao => botao.addEventListener('click', () => {
 const tipo = botao.dataset.filter;
 filtros.forEach(el => el.setAttribute('aria-pressed', String(el === botao)));
 document.querySelectorAll('[data-type]').forEach(el => { el.hidden = tipo !== 'todos' && tipo !== el.dataset.type; });
}));
document.querySelectorAll('[data-project]').forEach(botao => botao.addEventListener('click', () => {
 const p = projetos[botao.dataset.project];
 $('project-image').dataset.fallback = p.fallback;
 $('project-image').src = p.imagem;
 $('project-image').alt = p.alt;
 $('project-title').textContent = p.titulo;
 $('project-category').textContent = p.categoria;
 $('project-text').textContent = p.texto;
 $('project-notes').replaceChildren(...p.notas.flatMap(([k,v]) => {
  const dt = document.createElement('dt'), dd = document.createElement('dd');
  dt.textContent = k; dd.textContent = v; return [dt,dd];
 }));
 dialog.showModal();
}));
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
$('project-brief').addEventListener('click', () => dialog.close());
document.querySelectorAll('[data-servico]').forEach(link => link.addEventListener('click', () => {
 $('servico').value = link.dataset.servico;
}));
const resumo = $('resumo');
const estado = $('estado');
$('brief-form').addEventListener('submit', e => {
 e.preventDefault();
 const info = new FormData(e.currentTarget);
 resumo.value = ['BRIEFING INICIAL DE PROJETO', '', 'Tipo de espaço: '+info.get('tipo'), 'Etapa: '+(info.get('servico') || 'Ainda vou definir.'), 'Prioridade: '+info.get('prioridade'), 'O que quero mudar: '+(String(info.get('objetivo')).trim() || 'Ainda vou definir.'), '', 'Para a primeira conversa: separar medidas, fotos e referências do espaço.'].join('\n');
 $('brief-result').hidden = false;
 estado.textContent = 'Briefing gerado. Você pode copiar ou baixar.';
 resumo.focus();
});
$('copiar').addEventListener('click', async () => {
 try { await navigator.clipboard.writeText(resumo.value); estado.textContent = 'Resumo copiado.'; }
 catch { resumo.focus(); resumo.select(); estado.textContent = 'Texto selecionado. Use Ctrl+C ou a opção Copiar do dispositivo.'; }
});
$('baixar').addEventListener('click', () => {
 const endereco = URL.createObjectURL(new Blob([resumo.value], {type:'text/plain;charset=utf-8'}));
 const link = document.createElement('a'); link.href = endereco; link.download = 'briefing-linha-clara.txt';
 document.body.append(link); link.click(); link.remove();
 window.setTimeout(() => URL.revokeObjectURL(endereco), 2000);
 estado.textContent = 'Download solicitado.';
});
document.querySelectorAll('img[data-fallback]').forEach(img => {
 function fallback(){if (!img.src.endsWith(img.dataset.fallback)) img.src=img.dataset.fallback;}
 img.addEventListener('error',fallback);
 if(img.complete&&!img.naturalWidth)fallback();
});
