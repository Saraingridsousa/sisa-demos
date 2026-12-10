(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const observer = typeof IntersectionObserver === 'function' && new IntersectionObserver(entries=>{
    for (const {target,isIntersecting} of entries) if (isIntersecting) {
      target.classList.add('in-view'); observer.unobserve(target);
    }
  },{threshold:.14});
  if (observer) document.querySelectorAll('.editorial-copy,.scene,.review-layout,.impression,.violet-faq').forEach(el=>{
    el.setAttribute('data-reveal','');observer.observe(el);
  });
  document.querySelectorAll('.rotation').forEach(deck=>{
    const nav=deck.querySelector('.rotation-nav');
    const position=nav.querySelector('.position');
    const pause=nav.querySelector('[data-pause]');
    const slides=Array.from(deck.querySelectorAll('.quote'));
    const live=deck.querySelector('.quotes');
    let index=0, timer=null, pointer=false, focused=false, seen=!observer, explicit=null;
    const state=()=>explicit??motion.matches;
    const draw=(step,spoken)=>{
      live.setAttribute('aria-live', spoken?'polite':'off');
      index=(index+step+slides.length)%slides.length;
      slides.forEach((el,i)=>{
        el.hidden=i!==index;el.setAttribute('aria-hidden',i!==index?'true':'false');
      });
      position.textContent=(index+1)+' / '+slides.length;
    };
    function sync(){
      clearInterval(timer);
      const paused=state();
      pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'Reproduzir':'Pausa';
      if(!paused && seen && !pointer && !focused && !document.hidden) timer=setInterval(()=>draw(1,false),6400);
    }
    nav.hidden=false;draw(0,false);
    nav.querySelectorAll('[data-change]').forEach(btn=>btn.addEventListener('click',()=>{draw(Number(btn.dataset.change),true);sync();}));
    pause.addEventListener('click',()=>{explicit=!state();sync();});
    deck.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){pointer=true;sync();}});
    deck.addEventListener('pointerleave',()=>{pointer=false;sync();});
    deck.addEventListener('focusin',()=>{focused=true;sync();});
    deck.addEventListener('focusout',e=>{if(!deck.contains(e.relatedTarget)){focused=false;sync();}});
    document.addEventListener('visibilitychange',sync);
    if(motion.addEventListener)motion.addEventListener('change',sync);
    if(observer)new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;sync();},{threshold:.25}).observe(deck);
    sync();
  });
  document.querySelectorAll('.votes').forEach(container=>{
    const choices=Array.from(container.querySelectorAll('button'));
    const note=container.querySelector('.vote-note');
    for (const selected of choices) selected.addEventListener('click',()=>{
      for(const button of choices)button.setAttribute('aria-pressed',String(button===selected));
      note.textContent='Você marcou: '+selected.textContent+'.';
    });
  });
})();
