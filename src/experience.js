(function(){
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const fine=window.matchMedia("(hover: hover) and (pointer: fine)").matches;
 const body=document.body,art=document.querySelector(".kit-hero-art");
 const progress=document.createElement("div");progress.className="motion-progress";progress.setAttribute("aria-hidden","true");progress.innerHTML="<span></span>";body.prepend(progress);
 const bar=progress.firstElementChild;let ticking=false;
 function updateScroll(){
  const root=document.documentElement,max=root.scrollHeight-window.innerHeight;
  bar.style.transform="scaleX("+Math.max(0,Math.min(1,max>0?window.scrollY/max:0))+")";
  if(art&&!reduce){
   const rect=art.getBoundingClientRect(),vh=window.innerHeight||1;
   const center=(rect.top+rect.height/2-vh/2)/vh;
   const travel=window.matchMedia("(max-width:700px)").matches?22:42;
   art.style.setProperty("--parallax-y",(-center*travel)+"px");
   art.style.setProperty("--parallax-rotate",(-center*(fine?1.2:.65))+"deg");
  }
  ticking=false;
 }
 function scroll(){if(!ticking){requestAnimationFrame(updateScroll);ticking=true}}
 window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll,{passive:true});updateScroll();
 if(!reduce&&"IntersectionObserver"in window){
  const targets=document.querySelectorAll(".kit-section,.kit-strip,.kit-template-band,.kit-principles,.kit-cta,.demo-section,.playground-shell,.product-next-card,.docs-content section,.token-grid article");
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("motion-reveal","is-visible");observer.unobserve(entry.target)}}),{threshold:.06,rootMargin:"0px 0px -18px 0px"});
  targets.forEach((el,i)=>{el.classList.add("motion-reveal");el.style.setProperty("--reveal-delay",(i%3)*55+"ms");observer.observe(el)});
 }
 if(!reduce&&art){
  let lastTouch=0;
  function tilt(clientX,clientY){
   const rect=art.getBoundingClientRect(),x=(clientX-rect.left)/rect.width-.5,y=(clientY-rect.top)/rect.height-.5;
   art.style.setProperty("--tilt-y",(x*5)+"deg");art.style.setProperty("--tilt-x",(-y*4)+"deg");
  }
  function reset(){art.style.setProperty("--tilt-y","0deg");art.style.setProperty("--tilt-x","0deg")}
  if(fine){
   art.addEventListener("pointermove",e=>tilt(e.clientX,e.clientY));
   art.addEventListener("pointerleave",reset);
  }else{
   art.addEventListener("pointerdown",e=>{lastTouch=Date.now();tilt(e.clientX,e.clientY);art.classList.add("touch-tilting")},{passive:true});
   art.addEventListener("pointermove",e=>{if(e.pointerType==="touch"&&art.classList.contains("touch-tilting"))tilt(e.clientX,e.clientY)},{passive:true});
   ["pointerup","pointercancel","pointerleave"].forEach(name=>art.addEventListener(name,()=>{art.classList.remove("touch-tilting");setTimeout(reset,220)},{passive:true}));
  }
 }
 if(fine&&!reduce){
  const glow=document.createElement("div");glow.className="motion-cursor-glow";glow.setAttribute("aria-hidden","true");body.append(glow);body.classList.add("has-motion-cursor");
  let frame=false,x=0,y=0;window.addEventListener("pointermove",e=>{x=e.clientX;y=e.clientY;if(!frame){requestAnimationFrame(()=>{glow.style.left=x+"px";glow.style.top=y+"px";frame=false});frame=true}},{passive:true});
  document.querySelectorAll(".kit-library-card,.product-next-card").forEach(card=>{
   card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;card.style.transform="perspective(800px) rotateX("+(-dy*2.8)+"deg) rotateY("+(dx*3.2)+"deg) translateY(-3px)"});
   card.addEventListener("pointerleave",()=>card.style.transform="");
  });
 }
 if(!reduce){
  document.querySelectorAll(".button").forEach(button=>{
   button.addEventListener("pointerdown",e=>{const r=button.getBoundingClientRect();button.style.setProperty("--tap-x",(e.clientX-r.left)+"px");button.style.setProperty("--tap-y",(e.clientY-r.top)+"px");button.classList.remove("is-tapped");void button.offsetWidth;button.classList.add("is-tapped")},{passive:true});
   ["pointerup","pointercancel","pointerleave"].forEach(type=>button.addEventListener(type,()=>button.classList.remove("is-tapped"),{passive:true}));
  });
 }
 document.querySelectorAll(".kit-hero-art,.kit-library-card,.product-next-card").forEach(el=>{el.addEventListener("focusin",()=>el.classList.add("motion-focus"));el.addEventListener("focusout",()=>el.classList.remove("motion-focus"))});
})();