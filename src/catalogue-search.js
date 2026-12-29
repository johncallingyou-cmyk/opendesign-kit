(function(){
 const main=document.querySelector(".catalog-layout"),sections=[...document.querySelectorAll(".catalog-section")];
 if(!main||!sections.length)return;
 const toolbar=document.createElement("div");toolbar.className="catalog-tools";
 toolbar.innerHTML='<label class="catalog-search"><span aria-hidden="true">⌕</span><input type="search" id="catalog-search" placeholder="Search components, patterns or states…" aria-label="Search component catalogue"><kbd>/</kbd></label><span class="catalog-count" id="catalog-count" role="status" aria-live="polite"></span><button class="catalog-clear" id="catalog-clear" type="button" hidden>Clear search</button>';
 main.parentNode.insertBefore(toolbar,main);
 const input=toolbar.querySelector("input"),count=toolbar.querySelector("#catalog-count"),clear=toolbar.querySelector("#catalog-clear");
 function filter(){
  const query=input.value.trim().toLowerCase();let visible=0;
  sections.forEach(section=>{
   const boxes=[...section.querySelectorAll(".demo-box")];
   if(!query){section.hidden=false;boxes.forEach(box=>box.hidden=false);visible+=boxes.length||1;return}
   let hits=0;
   boxes.forEach(box=>{const match=(box.textContent+" "+box.querySelector("h3")?.textContent).toLowerCase().includes(query);box.hidden=!match;if(match)hits++});
   const heading=section.querySelector("h2")?.textContent.toLowerCase()||"";
   const sectionMatch=heading.includes(query);
   if(sectionMatch){boxes.forEach(box=>box.hidden=false);hits=boxes.length||1}
   section.hidden=hits===0;if(!section.hidden)visible+=hits;
  });
  count.textContent=query?visible+" matching examples":sections.length+" component families";
  clear.hidden=!query;
  const empty=document.getElementById("catalog-empty");
  if(visible===0&&!empty){const note=document.createElement("p");note.id="catalog-empty";note.className="catalog-empty";note.textContent="No matches yet. Try a shorter search term.";main.parentNode.insertBefore(note,main)}
  else if(visible>0&&empty)empty.remove();
 }
 input.addEventListener("input",filter);
 clear.addEventListener("click",()=>{input.value="";filter();input.focus()});
 document.addEventListener("keydown",event=>{if(event.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!event.metaKey&&!event.ctrlKey){event.preventDefault();input.focus()}if(event.key==="Escape"&&document.activeElement===input){input.value="";filter();input.blur()}});
 filter();
})();