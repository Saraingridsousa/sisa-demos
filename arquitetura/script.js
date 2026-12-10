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

const preferenciaMovimento = matchMedia('(prefers-reduced-motion: reduce)');
const reduzirMovimento = $('reduzir-movimento');
let movimentoManual = false;
try { movimentoManual = localStorage.getItem('linha-clara-reduzir-movimento') === 'sim'; } catch {}
const movimentoReduzido = () => movimentoManual || preferenciaMovimento.matches;

(() => {
 const galeria = document.querySelector('.hero-gallery');
 const slides = [...galeria.querySelectorAll('[data-slide]')];
 let atual = 0, timer, visivel = !('IntersectionObserver' in window);

 function agendar() {
  clearTimeout(timer);
  if (!movimentoReduzido() && visivel && !document.hidden && slides.length > 1)
   timer = setTimeout(avancar, 4700);
 }
 function avancar() {
  if (movimentoReduzido() || !visivel || document.hidden) return;
  atual = (atual + 1) % slides.length;
  slides.forEach((slide, i) => {
   slide.classList.toggle('is-current', i === atual);
   slide.setAttribute('aria-hidden', String(i !== atual));
  });
  agendar();
 }
 function aplicarPreferencia() {
  document.documentElement.dataset.movimento = movimentoReduzido() ? 'reduzido' : 'normal';
  reduzirMovimento.setAttribute('aria-pressed', String(movimentoReduzido()));
  reduzirMovimento.hidden = preferenciaMovimento.matches;
  agendar();
 }
 reduzirMovimento.addEventListener('click', () => {
  movimentoManual = !movimentoManual;
  try { localStorage.setItem('linha-clara-reduzir-movimento', movimentoManual ? 'sim' : 'nao'); } catch {}
  aplicarPreferencia();
 });
 document.addEventListener('visibilitychange', agendar);
 preferenciaMovimento.addEventListener('change', aplicarPreferencia);
 if ('IntersectionObserver' in window) new IntersectionObserver(([entrada]) => {
  visivel = entrada.isIntersecting && entrada.intersectionRatio >= .2;
  agendar();
 }, {threshold:.2}).observe(galeria);
 aplicarPreferencia();
})();

(() => {
 const trilho=$('ensaio-trilho');
 if(!trilho) return;
 const fotos=[...trilho.children];
 const ant=$('ensaio-anterior'), prox=$('ensaio-proximo');
 let atual=0, frame;
 document.querySelector('.ensaio-actions').hidden=false;
 function controles() {
  const inicio=trilho.firstElementChild.offsetLeft;
  const fim=Math.max(0,trilho.scrollWidth-trilho.clientWidth);
  const offsets=fotos.map(f=>Math.min(fim,f.offsetLeft-inicio));
  atual=offsets.reduce((melhor,p,i)=>Math.abs(p-trilho.scrollLeft)<=Math.abs(offsets[melhor]-trilho.scrollLeft)?i:melhor,0);
  ant.disabled=atual===0; prox.disabled=atual===fotos.length-1;
  $('ensaio-contagem').textContent=String(atual+1).padStart(2,'0')+' / '+String(fotos.length).padStart(2,'0');
 }
 function mover(n) {
  if(n<0||n>=fotos.length)return;
  trilho.scrollTo({left:fotos[n].offsetLeft-fotos[0].offsetLeft,behavior:movimentoReduzido()?'instant':'smooth'});
  $('ensaio-status').textContent='Referência '+(n+1)+': '+fotos[n].querySelector('h3').textContent;
 }
 trilho.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(controles);},{passive:true});
 trilho.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();mover(atual+(e.key==='ArrowRight'?1:-1));}});
 ant.addEventListener('click',()=>mover(atual-1));prox.addEventListener('click',()=>mover(atual+1));
 window.addEventListener('resize',controles);
 controles();
})();

(() => {
 const painel=$('luz-quadro');
 if(painel){
  const opcoes=document.querySelector('.luz-opcoes');
  const botoes=[...opcoes.querySelectorAll('button')];
  const notas={
   natural:'Luz natural: tons mais neutros deixam as texturas visíveis e facilitam comparar os materiais.',
   quente:'Fim de tarde: a imagem fica mais quente. A madeira ganha presença e o tecido claro perde um pouco da neutralidade.',
   contraste:'Luz pontual: o contraste cresce e o olhar vai para as partes iluminadas. A circulação ainda precisa de luz suficiente.'
  };
  opcoes.hidden=false;
  botoes.forEach(b=>b.addEventListener('click',()=>{
   painel.dataset.modo=b.dataset.luz;
   botoes.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   $('luz-titulo').textContent=b.textContent;
   $('luz-legenda').textContent=notas[b.dataset.luz];
  }));
 }
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(itens=>itens.forEach(i=>{
   if(i.isIntersecting){i.target.classList.add('lc-entra');io.unobserve(i.target);}
  }),{threshold:.15});
  document.querySelectorAll('[data-aparecer], .ensaio-foto, .luz-quadro').forEach(e=>io.observe(e));
 }
})();
