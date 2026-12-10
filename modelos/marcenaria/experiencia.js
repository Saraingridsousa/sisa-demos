const prefersCalm = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('[data-voices]').forEach((stage) => {
  const slides = [...stage.querySelectorAll('[data-quote]')];
  const controls = stage.querySelector('.voice-controls');
  const indicator = stage.querySelector('[data-index]');
  const pause = stage.querySelector('[data-pause]');
  let index = 0, running = !prefersCalm.matches, visible = false, timer, interacting = false;
  const render = (n) => {
    index = (n + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    indicator.textContent = `${index + 1} / ${slides.length}`;
  };
  const schedule = () => {
    clearTimeout(timer);
    pause.textContent = running ? 'Pausar' : 'Reproduzir';
    if (running && visible && !interacting && !document.hidden) {
      timer = setTimeout(() => { render(index + 1); schedule(); }, 7000);
    }
  };
  controls.hidden = false;
  render(0);
  const go = (step) => { running = false; indicator.setAttribute('aria-live', 'polite'); render(index + step); schedule(); };
  stage.querySelector('[data-prev]').addEventListener('click', () => go(-1));
  stage.querySelector('[data-next]').addEventListener('click', () => go(1));
  pause.addEventListener('click', () => { running = !running; indicator.setAttribute('aria-live', running ? 'off' : 'polite'); schedule(); });
  stage.addEventListener('mouseenter', () => { interacting = true; schedule(); });
  stage.addEventListener('mouseleave', () => { interacting = false; schedule(); });
  stage.addEventListener('focusin', () => { if (running) { running = false; schedule(); } });
  prefersCalm.addEventListener('change', (e) => { if (e.matches) running = false; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(stage);
  }
});
const petTips = [...document.querySelectorAll('[data-pet-tip]')];
petTips.forEach((btn) => btn.addEventListener('click', () => {
  petTips.forEach((item) => item.setAttribute('aria-pressed', String(item === btn)));
  document.querySelector('[data-tip-output]').textContent = btn.dataset.petTip;
}));
if ('IntersectionObserver' in window && !prefersCalm.matches) {
  const gently = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('quiet-arrival'); gently.unobserve(entry.target); }
  }), { threshold: .16 });
  document.querySelectorAll('.fibro-pair figure,.fibro-of-grid,.dobra-mosaic,.dobra-month-grid,.menu-items article,.pingo-check,.pingo-close').forEach((n) => gently.observe(n));
}
