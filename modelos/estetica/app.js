(() => {
  const filtros = document.querySelector('.filters');
  const botoes = Array.from(filtros.querySelectorAll('button'));
  const itens = Array.from(document.querySelectorAll('[data-cat]'));
  const status = document.querySelector('#status');
  const interesse = document.querySelector('#interesse');
  const periodo = document.querySelector('#periodo');
  const resumo = document.querySelector('#resumo');
  const assuntos = {
    'Primeira avaliação': 'como funciona a primeira avaliação',
    'Cuidados com a pele': 'como funciona a avaliação para cuidados com a pele',
    'Cuidados corporais': 'como funciona a avaliação para cuidados corporais',
    'Pausa e relaxamento': 'quais opções vocês têm para pausa e relaxamento',
  };

  function atualizarResumo() {
    const assunto = assuntos[interesse.value] || assuntos['Primeira avaliação'];
    const janela = periodo.value === 'Sem preferência' ? '' : ` Tenho preferência pelo período da ${periodo.value.toLowerCase()}.`;
    resumo.textContent = `Olá! Gostaria de saber ${assunto}.${janela} Vocês podem me informar os próximos passos?`;
  }

  filtros.hidden = false;
  for (const botao of botoes) {
    botao.addEventListener('click', () => {
      const filtro = botao.dataset.filter;
      let quantos = 0;
      for (const item of itens) {
        item.hidden = filtro !== 'todos' && item.dataset.cat !== filtro;
        if (!item.hidden) quantos++;
      }
      for (const op of botoes) op.setAttribute('aria-pressed', String(op === botao));
      status.textContent = quantos === 1 ? '1 opção exibida.' : `${quantos} opções exibidas.`;
    });
  }
  for (const link of document.querySelectorAll('[data-pick]')) {
    link.addEventListener('click', () => {
      interesse.value = link.dataset.pick;
      atualizarResumo();
      requestAnimationFrame(() => interesse.focus({ preventScroll: true }));
    });
  }
  interesse.addEventListener('change', atualizarResumo);
  periodo.addEventListener('change', atualizarResumo);
})();
