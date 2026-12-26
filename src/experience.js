(function(){
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine=window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const body=document.body;
  const progress=document.createElement("div");
  progress.className="motion-progress";
  progress.setAttribute("aria-hidden","true");
  progress.innerHTML="<span></span>";
  body.prepend(progress);
  const bar=progress.firstElementChild;
  let scrollTick=false;
  function updateScroll(){
    const max=document.documentElement.scrollHeight-window.innerHeight;
    const amount=max>0?window.scrollY/max:0;
    bar.style.transform="scaleX("+Math.min(1,Math.max(0,amount))+")";
    const art=document.querySelector(".kit-hero-art");
    if(art&&!reduce&&window.innerWidth>700){
      const y=Math.min(44,window.scrollY*.12);
      art.style.setProperty("--parallax-y",y+"px");
      art.style.setProperty("--parallax-rotate",Math.min(1.4,window.scrollY*.003)+"deg");
    }
    scrollTick=false;
  }
  function onScroll(){if(!scrollTick){requestAnimationFrame(updateScroll);scrollTick=true}}
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",updateScroll,{passive:true});
  updateScroll();

  if(!reduce&&"IntersectionObserver" in window){
    const targets=document.querySelectorAll(".kit-section,.kit-strip,.kit-template-band,.kit-principles,.kit-cta,.demo-section,.playground-shell,.product-next-card,.docs-content section,.token-grid article");
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("motion-reveal","is-visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.10,rootMargin:"0px 0px -36px 0px"});
    targets.forEach((el,i)=>{
      el.classList.add("motion-reveal");
      el.style.setProperty("--reveal-delay",(i%4)*65+"ms");
      observer.observe(el);
    });
  }

  if(fine&&!reduce){
    const glow=document.createElement("div");
    glow.className="motion-cursor-glow";
    glow.setAttribute("aria-hidden","true");
    body.append(glow);
    body.classList.add("has-motion-cursor");
    let pointerFrame=false,px=0,py=0;
    window.addEventListener("pointermove",event=>{
      px=event.clientX;py=event.clientY;
      if(!pointerFrame){requestAnimationFrame(()=>{glow.style.left=px+"px";glow.style.top=py+"px";pointerFrame=false});pointerFrame=true}
    },{passive:true});
    const art=document.querySelector(".kit-hero-art");
    if(art){
      art.addEventListener("pointermove",event=>{
        const rect=art.getBoundingClientRect();
        const x=(event.clientX-rect.left)/rect.width-.5;
        const y=(event.clientY-rect.top)/rect.height-.5;
        art.style.setProperty("--tilt-y",(x*5)+"deg");
        art.style.setProperty("--tilt-x",(-y*4)+"deg");
      });
      art.addEventListener("pointerleave",()=>{art.style.setProperty("--tilt-y","0deg");art.style.setProperty("--tilt-x","0deg")});
    }
    document.querySelectorAll(".kit-library-card,.product-next-card").forEach(card=>{
      card.addEventListener("pointermove",event=>{
        const rect=card.getBoundingClientRect();
        const x=(event.clientX-rect.left)/rect.width-.5;
        const y=(event.clientY-rect.top)/rect.height-.5;
        card.style.transform="perspective(800px) rotateX("+(-y*2.8)+"deg) rotateY("+(x*3.2)+"deg) translateY(-3px)";
      });
      card.addEventListener("pointerleave",()=>{card.style.transform=""});
    });
  }

  document.querySelectorAll(".kit-hero-art,.kit-library-card,.product-next-card").forEach(el=>el.addEventListener("focusin",()=>el.classList.add("motion-focus")));
  document.querySelectorAll(".kit-hero-art,.kit-library-card,.product-next-card").forEach(el=>el.addEventListener("focusout",()=>el.classList.remove("motion-focus")));
})();