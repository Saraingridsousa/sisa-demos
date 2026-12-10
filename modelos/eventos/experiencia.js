(() => {
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll("[data-reviews]").forEach(area => {
    const notas=[...area.querySelectorAll(".comment-card")];
    const pos=area.querySelector("[data-page]");
    const pause=area.querySelector("[data-pause]");
    let i=0,voluntary=reduzir.matches,hover=false,focus=false,timer;
    const start=()=>{clearInterval(timer);if(!reduzir.matches&&!voluntary&&!hover&&!focus&&!document.hidden)timer=setInterval(()=>move(1),7000);};
    function update(){
      notas.forEach((nota,j)=>{nota.hidden=j!==i;});
      pos.textContent=(i+1)+"/"+notas.length;
      if(reduzir.matches)pause.hidden=true;
      else pause.hidden=false;
      pause.textContent=voluntary?"▶":"Ⅱ";
      pause.setAttribute("aria-label",voluntary?"Ativar troca automática":"Pausar troca automática");
      pause.setAttribute("aria-pressed",String(voluntary));
    }
    function move(d){i=(i+d+notas.length)%notas.length;update();}
    area.querySelector("[data-prev]").onclick=()=>{move(-1);start();};
    area.querySelector("[data-next]").onclick=()=>{move(1);start();};
    pause.onclick=()=>{voluntary=!voluntary;update();start();};
    area.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){hover=true;start();}});
    area.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse"){hover=false;start();}});
    area.addEventListener("focusin",()=>{focus=true;start();});
    area.addEventListener("focusout",e=>{if(!area.contains(e.relatedTarget)){focus=false;start();}});
    document.addEventListener("visibilitychange",start);
    reduzir.addEventListener("change",()=>{if(reduzir.matches)voluntary=true;update();start();});
    update();start();
  });
  if ("IntersectionObserver" in window && !reduzir.matches) {
    const watcher=new IntersectionObserver((entries)=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("enter-photo");watcher.unobserve(entry.target);}
    }),{threshold:.17});
    document.querySelectorAll(".exp-photo").forEach(el=>watcher.observe(el));
  }
})();
