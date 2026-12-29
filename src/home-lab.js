(function(){
 const root=document.documentElement,preview=document.getElementById("studio-preview"),radius=document.getElementById("radius-control"),radiusValue=document.getElementById("radius-value"),copy=document.getElementById("copy-tokens"),status=document.getElementById("copy-status"),viewport=document.getElementById("viewport-label");
 if(!preview||!radius||!copy)return;
 let accent="#6258df",shape=16,device="desktop";
 function render(){
  root.style.setProperty("--studio-accent",accent);
  root.style.setProperty("--studio-radius",shape+"px");
  preview.style.setProperty("--preview-accent",accent);
  preview.style.setProperty("--preview-radius",shape+"px");
  preview.classList.toggle("is-mobile",device==="mobile");
  radiusValue.value=shape+"px";
  viewport.textContent=(device==="mobile"?"MOBILE / 390PX":"DESKTOP / 100%");
 }
 document.querySelectorAll("[data-accent]").forEach(button=>button.addEventListener("click",()=>{
  accent=button.dataset.accent;
  document.querySelectorAll("[data-accent]").forEach(item=>{const active=item===button;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active))});
  render();
 }));
 radius.addEventListener("input",()=>{shape=Number(radius.value);render()});
 document.querySelectorAll("[data-device]").forEach(button=>button.addEventListener("click",()=>{
  device=button.dataset.device;
  document.querySelectorAll("[data-device]").forEach(item=>{const active=item===button;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active))});
  render();
 }));
 copy.addEventListener("click",async()=>{
  const snippet=":root {\n  --color-primary: "+accent+";\n  --radius-card: "+shape+"px;\n  --radius-control: "+Math.max(8,shape-4)+"px;\n}";
  try{
   if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(snippet)}
   else{const field=document.createElement("textarea");field.value=snippet;field.setAttribute("readonly","");field.style.position="absolute";field.style.left="-9999px";document.body.append(field);field.select();const copied=document.execCommand("copy");field.remove();if(!copied)throw new Error("Clipboard unavailable")}
   status.textContent="Tokens copied. Add them to your stylesheet.";
  }catch(error){status.textContent="Clipboard access is unavailable in this browser. Your values: "+snippet.replace(/\n/g," ")}
 });
 render();
})();