/* OpenDesign Kit — framework-free accessible component primitives.
   Import: import { Button, Badge, TextField } from "./src/components.js";
   Components return DOM nodes; callers own application state and event handling. */
const el=(tag,cls,attrs={})=>{const n=document.createElement(tag);if(cls)n.className=cls;for(const [k,v] of Object.entries(attrs)){if(v===undefined||v===null)continue;if(k==="text")n.textContent=v;else if(k==="htmlFor")n.htmlFor=v;else if(k==="disabled")n.disabled=!!v;else if(k==="checked")n.checked=!!v;else if(k==="onClick")n.addEventListener("click",v);else n.setAttribute(k,String(v));}return n;};
const append=(node,children)=>{for(const child of (Array.isArray(children)?children:[children]))if(child!=null)node.append(child instanceof Node?child:document.createTextNode(String(child)));return node;};
const id=prefix=>prefix+"-"+Math.random().toString(36).slice(2,9);
export function Button({label="Button",variant="primary",size="md",disabled=false,loading=false,type="button",onClick,ariaLabel}={}){const b=el("button",`odk-button odk-button--${variant} odk-button--${size}`,{type,disabled:disabled||loading,"aria-label":ariaLabel,"aria-busy":loading,onClick});if(loading){const s=el("span","odk-spinner",{"aria-hidden":"true"});b.append(s);}append(b,label);return b;}
export function IconButton({label,icon,disabled=false,onClick}={}){const b=Button({label:icon||"•••",variant:"secondary",size:"md",disabled,onClick,ariaLabel:label});b.classList.add("odk-icon-button");return b;}
export function Badge({label="Status",tone="neutral"}={}){return el("span",`odk-badge odk-badge--${tone}`,{text:label});}
export function TextField({label="Label",value="",placeholder="",name,help,error,type="text",required=false,disabled=false,readOnly=false,autocomplete,onInput}={}){const wrap=el("div","odk-field"),inputId=id("odk-field"),helpId=id("odk-help");wrap.append(el("label","odk-field__label",{htmlFor:inputId,text:label}));const input=el("input","odk-input",{id:inputId,type,name,value,placeholder,required,disabled,readOnly,autocomplete,"aria-describedby":help||error?helpId:null,"aria-invalid":error?"true":null});if(onInput)input.addEventListener("input",onInput);wrap.append(input);if(help||error)wrap.append(el("small",error?"odk-field__error":"odk-field__help",{id:helpId,text:error||help}));return wrap;}
export function TextArea({label="Message",value="",rows=3,placeholder="",error,onInput}={}){const wrap=el("div","odk-field"),fieldId=id("odk-area");wrap.append(el("label","odk-field__label",{htmlFor:fieldId,text:label}));const area=el("textarea","odk-input",{id:fieldId,rows,placeholder,"aria-invalid":error?"true":null});area.value=value;if(onInput)area.addEventListener("input",onInput);wrap.append(area);if(error)wrap.append(el("small","odk-field__error",{text:error}));return wrap;}
export function Checkbox({label="Accept terms",checked=false,disabled=false,onChange}={}){const l=el("label","odk-choice"),i=el("input","",{type:"checkbox",checked,disabled});if(onChange)i.addEventListener("change",e=>onChange(e.target.checked));append(l,[i,el("span","",{text:label})]);return l;}
export function RadioGroup({name=id("odk-radio"),options=[],value,onChange}={}){const group=el("fieldset","odk-choice-group");options.forEach((o,i)=>{const l=el("label","odk-choice"),r=el("input","",{type:"radio",name,value:o.value,checked:o.value===value,disabled:o.disabled});if(onChange)r.addEventListener("change",()=>onChange(o.value));append(l,[r,el("span","",{text:o.label})]);group.append(l);});return group;}
export function Switch({label="Enable setting",checked=false,disabled=false,onChange}={}){const l=el("label","odk-switch"),i=el("input","",{type:"checkbox",role:"switch",checked,disabled});if(onChange)i.addEventListener("change",e=>onChange(e.target.checked));append(l,[i,el("span","odk-switch__track",{"aria-hidden":"true"}),el("span","",{text:label})]);return l;}
export function Select({label="Choose an option",options=[],value,onChange,disabled=false,required=false}={}){const wrap=el("div","odk-field"),fieldId=id("odk-select"),select=el("select","odk-input",{id:fieldId,disabled,required});options.forEach(o=>{const opt=el("option","",{value:o.value,text:o.label});opt.selected=o.value===value;select.append(opt);});if(onChange)select.addEventListener("change",e=>onChange(e.target.value));wrap.append(el("label","odk-field__label",{htmlFor:fieldId,text:label}),select);return wrap;}
export function Slider({label="Value",min=0,max=100,value=50,onChange}={}){const wrap=el("label","odk-field"),input=el("input","odk-slider",{type:"range",min,max,value}),output=el("output","",{text:String(value)});input.setAttribute("aria-label",label);input.addEventListener("input",()=>{output.value=input.value;output.textContent=input.value;if(onChange)onChange(Number(input.value));});append(wrap,[el("span","odk-field__label",{text:label}),input,output]);return wrap;}
export function Chip({label="Tag",removable=false,onRemove}={}){const chip=el("span","odk-chip");append(chip,label);if(removable){const b=el("button","odk-chip__remove",{type:"button","aria-label":"Remove "+label,text:"×",onClick:onRemove});chip.append(b);}return chip;}
export function Avatar({name="User",initials=name.split(/\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase(),src,size="md"}={}){const a=el("span",`odk-avatar odk-avatar--${size}`,{"aria-label":name,role:"img"});if(src){const img=el("img","",{src,alt:""});a.append(img);}else a.textContent=initials;return a;}
export function AvatarGroup({people=[],max=4}={}){const g=el("div","odk-avatar-group",{"aria-label":people.map(p=>p.name).join(", ")});people.slice(0,max).forEach(p=>g.append(Avatar(p)));if(people.length>max)g.append(el("span","odk-avatar odk-avatar--overflow",{text:"+"+(people.length-max)}));return g;}
export function Alert({title,message,tone="info",dismissible=false,onDismiss}={}){const a=el("section",`odk-alert odk-alert--${tone}`,{role:tone==="error"?"alert":"status"});const copy=el("div","odk-alert__copy");if(title)copy.append(el("strong","",{text:title}));if(message)copy.append(el("p","",{text:message}));a.append(copy);if(dismissible)a.append(el("button","odk-alert__close",{type:"button","aria-label":"Dismiss message",text:"×",onClick:()=>{a.remove();onDismiss?.();}}));return a;}
export function Progress({value,max=100,label="Progress",indeterminate=false}={}){const p=el("div","odk-progress");p.setAttribute("role","progressbar");p.setAttribute("aria-label",label);p.setAttribute("aria-valuemin","0");p.setAttribute("aria-valuemax",String(max));if(!indeterminate)p.setAttribute("aria-valuenow",String(value));const bar=el("span","odk-progress__bar");if(!indeterminate)bar.style.width=Math.max(0,Math.min(100,value/max*100))+"%";else p.classList.add("is-indeterminate");p.append(bar);return p;}
export function Tabs({items=[],active=0,onChange,label="Sections"}={}){const wrap=el("div","odk-tabs"),list=el("div","odk-tabs__list"),panelId=id("odk-tabpanel"),panel=el("div","odk-tabs__panel",{id:panelId,role:"tabpanel",tabindex:"0"});list.setAttribute("role","tablist");list.setAttribute("aria-label",label);let selected=items.length?Math.max(0,Math.min(items.length-1,active)):0;const buttons=items.map((item,i)=>{const tabId=id("odk-tab"),b=el("button","odk-tabs__tab",{type:"button",role:"tab","aria-selected":String(i===selected),tabindex:i===selected?"0":"-1","aria-controls":panelId,id:tabId,text:item.label});b.addEventListener("click",()=>activate(i));b.addEventListener("keydown",e=>{let next=selected;if(e.key==="ArrowRight")next=(selected+1)%items.length;else if(e.key==="ArrowLeft")next=(selected-1+items.length)%items.length;else if(e.key==="Home")next=0;else if(e.key==="End")next=items.length-1;else return;e.preventDefault();activate(next);buttons[next].focus();});list.append(b);return b;});function activate(i){if(!items.length)return;selected=i;buttons.forEach((x,j)=>{x.setAttribute("aria-selected",String(j===i));x.tabIndex=j===i?0:-1;});panel.setAttribute("aria-labelledby",buttons[i].id);panel.replaceChildren();append(panel,items[i]?.content??"");onChange?.(i);}if(items.length)activate(selected);wrap.append(list,panel);return wrap;}
export function Pagination({page=1,total=1,onChange}={}){const pages=Math.max(1,total),current=Math.max(1,Math.min(pages,page)),nav=el("nav","odk-pagination",{"aria-label":"Pagination"}),previous=Button({label:"Previous",variant:"secondary",size:"sm",disabled:current<=1,ariaLabel:"Previous page",onClick:()=>onChange?.(current-1)}),status=el("span","odk-pagination__status",{text:"Page "+current+" of "+pages}),next=Button({label:"Next",variant:"secondary",size:"sm",disabled:current>=pages,ariaLabel:"Next page",onClick:()=>onChange?.(current+1)});nav.append(previous,status,next);return nav;}
export function Accordion({items=[],multiple=false}={}){const group=el("div","odk-accordion");items.forEach(item=>{const d=el("details","odk-accordion__item");if(item.open)d.open=true;const s=el("summary","",{text:item.title});d.append(s,el("div","odk-accordion__content",{text:item.content}));if(!multiple)d.addEventListener("toggle",()=>{if(d.open)group.querySelectorAll("details").forEach(other=>{if(other!==d)other.open=false;});});group.append(d);});return group;}
export function Menu({label="Actions",items=[],onSelect}={}){const wrap=el("div","odk-menu"),trigger=Button({label:label+" ▾",variant:"secondary"}),list=el("div","odk-menu__list");list.hidden=true;trigger.setAttribute("aria-expanded","false");trigger.addEventListener("click",()=>{list.hidden=!list.hidden;trigger.setAttribute("aria-expanded",String(!list.hidden));});items.forEach(item=>{const b=el("button","odk-menu__item",{type:"button",disabled:item.disabled,text:item.label});b.addEventListener("click",()=>{onSelect?.(item.value);list.hidden=true;trigger.setAttribute("aria-expanded","false");});list.append(b);});wrap.append(trigger,list);return wrap;}
export function Table({columns=[],rows=[],caption="Data table"}={}){const table=el("table","odk-table"),cap=el("caption","",{text:caption}),thead=el("thead",""),tr=el("tr","");columns.forEach(c=>tr.append(el("th","",{scope:"col",text:c.label})));thead.append(tr);const body=el("tbody","");rows.forEach(row=>{const r=el("tr","");columns.forEach(c=>r.append(el("td","",{text:row[c.key]??"—"})));body.append(r);});table.append(cap,thead,body);return table;}
export function Skeleton({kind="text",label="Loading"}={}){const s=el("span",`odk-skeleton odk-skeleton--${kind}`);s.setAttribute("aria-label",label);s.setAttribute("aria-busy","true");return s;}
export function EmptyState({title="Nothing here yet",message="Create an item to get started.",action,onAction}={}){const s=el("section","odk-empty");s.append(el("div","odk-empty__mark",{"aria-hidden":"true",text:"◇"}),el("h3","",{text:title}),el("p","",{text:message}));if(action)s.append(Button({label:action,onClick:onAction}));return s;}
export function Toast({message="Saved",tone="success",duration=3000}={}){const t=el("div",`odk-toast odk-toast--${tone}`,{role:"status",text:message});document.body.append(t);if(duration>0)setTimeout(()=>t.remove(),duration);return t;}
export function Dialog({title="Dialog",message="",confirmLabel="Confirm",cancelLabel="Cancel",onConfirm,onCancel}={}){const d=el("dialog","odk-dialog"),h=el("h2","",{text:title}),p=el("p","",{text:message}),actions=el("div","odk-dialog__actions");const cancel=Button({label:cancelLabel,variant:"secondary"}),confirm=Button({label:confirmLabel});cancel.addEventListener("click",()=>{d.close();onCancel?.();});confirm.addEventListener("click",()=>{onConfirm?.();d.close();});actions.append(cancel,confirm);d.append(h,p,actions);d.addEventListener("click",e=>{if(e.target===d)d.close();});return d;}
export function Drawer({title="Details",content="",placement="right",onClose}={}){const wrap=el("div",`odk-drawer odk-drawer--${placement}`),scrim=el("button","odk-drawer__scrim",{"aria-label":"Close panel",type:"button"}),panel=el("aside","odk-drawer__panel",{role:"dialog","aria-modal":"true","aria-label":title});const close=Button({label:"Close ×",variant:"secondary"});close.addEventListener("click",()=>{wrap.remove();onClose?.();});scrim.addEventListener("click",()=>{wrap.remove();onClose?.();});panel.append(close,el("h2","",{text:title}),el("p","",{text:content}));wrap.append(scrim,panel);return wrap;}
export function Rating({value=0,max=5,onChange}={}){const group=el("div","odk-rating");group.setAttribute("role","group");group.setAttribute("aria-label","Rating");for(let i=1;i<=max;i++){const b=el("button","odk-rating__star",{type:"button","aria-label":i+" of "+max+" stars","aria-pressed":String(i===value),text:i<=value?"★":"☆"});b.addEventListener("click",()=>{onChange?.(i);group.querySelectorAll("button").forEach((x,j)=>{x.textContent=j<i?"★":"☆";x.setAttribute("aria-pressed",String(j+1===i));});});group.append(b);}return group;}
export function Stepper({value=1,min=1,max=99,onChange,label="Quantity"}={}){let current=Math.max(min,Math.min(max,value));const w=el("div","odk-stepper",{"role":"group","aria-label":label}),out=el("output","",{text:String(current),"aria-live":"polite"}),minus=Button({label:"−",variant:"secondary",ariaLabel:"Decrease "+label,disabled:current<=min}),plus=Button({label:"+",variant:"secondary",ariaLabel:"Increase "+label,disabled:current>=max});const render=()=>{out.textContent=String(current);minus.disabled=current<=min;plus.disabled=current>=max;};minus.addEventListener("click",()=>{current=Math.max(min,current-1);render();onChange?.(current);});plus.addEventListener("click",()=>{current=Math.min(max,current+1);render();onChange?.(current);});w.append(minus,out,plus);return w;}
export function Breadcrumbs({items=[],label="Breadcrumb"}={}){
  const nav=el("nav","odk-breadcrumbs",{"aria-label":label}),list=el("ol","odk-breadcrumbs__list");
  items.forEach((item,index)=>{const li=el("li","odk-breadcrumbs__item");if(item.href&&index!==items.length-1)li.append(el("a","",{"href":item.href,text:item.label}));else li.append(el("span","",{"aria-current":index===items.length-1?"page":null,text:item.label}));list.append(li);});
  nav.append(list);return nav;
}
export function SearchField({label="Search",placeholder="Search…",value="",onSearch,onClear}={}){
  const wrap=el("div","odk-search"),input=el("input","odk-input odk-search__input",{type:"search",placeholder,value,"aria-label":label});
  if(onSearch)input.addEventListener("input",()=>onSearch(input.value));
  const clear=el("button","odk-search__clear",{type:"button","aria-label":"Clear search",text:"×"});
  clear.addEventListener("click",()=>{input.value="";input.focus();onSearch?.("");onClear?.();});
  wrap.append(input,clear);return wrap;
}
export function DateTimeField({label="Date",type="date",value="",min,max,required=false,disabled=false,onChange}={}){
  const wrap=el("div","odk-field"),input=el("input","odk-input",{type,value,min,max,required,disabled});
  const fieldId=id("odk-date");input.id=fieldId;wrap.append(el("label","odk-field__label",{htmlFor:fieldId,text:label}),input);
  if(onChange)input.addEventListener("change",()=>onChange(input.value));return wrap;
}
export function FileUpload({label="Upload files",accept,multiple=false,disabled=false,dropzone=true,onChange}={}){const wrap=el("div",dropzone?"odk-upload odk-upload--drop":"odk-upload"),inputId=id("odk-upload"),input=el("input","odk-upload__input",{id:inputId,type:"file",accept,multiple,disabled}),trigger=el("label","odk-upload__label",{htmlFor:inputId,text:label}),list=el("ul","odk-upload__files",{"aria-live":"polite"});const update=files=>{const selected=Array.from(files||[]);list.replaceChildren();selected.forEach(file=>list.append(el("li","",{text:file.name+" · "+Math.round(file.size/1024)+" KB"})));onChange?.(selected);};input.addEventListener("change",()=>update(input.files));wrap.append(trigger,input,list);if(dropzone&&!disabled){wrap.addEventListener("dragover",e=>{e.preventDefault();wrap.classList.add("is-dragover");});["dragleave","drop"].forEach(name=>wrap.addEventListener(name,e=>{e.preventDefault();wrap.classList.remove("is-dragover");}));wrap.addEventListener("drop",e=>{const files=e.dataTransfer?.files;if(!files?.length)return;try{const transfer=new DataTransfer();Array.from(files).forEach(file=>transfer.items.add(file));input.files=transfer.files;}catch{}update(files);});}return wrap;}
export function List({items=[],ordered=false,interactive=false,onSelect}={}){
  const list=el(ordered?"ol":"ul","odk-list");items.forEach((item,index)=>{const li=el("li","odk-list__item");const label=typeof item==="string"?item:item.label;const detail=typeof item==="string"?"":item.description;
    if(interactive){const b=el("button","odk-list__action",{type:"button",text:label});b.addEventListener("click",()=>onSelect?.(item,index));li.append(b);}else li.append(el("span","",{text:label}));
    if(detail)li.append(el("small","odk-list__detail",{text:detail}));list.append(li);});return list;
}
export function Meter({value=0,min=0,max=100,label="Value",low,high,optimum}={}){
  const m=el("meter","odk-meter",{min,max,value,"aria-label":label});if(low!==undefined)m.setAttribute("low",low);if(high!==undefined)m.setAttribute("high",high);if(optimum!==undefined)m.setAttribute("optimum",optimum);return m;
}
export function Spinner({label="Loading",size="md"}={}){return el("span","odk-spinner odk-spinner--"+size,{role:"status","aria-label":label});}
export function SegmentedControl({options=[],value,onChange,label="Options",disabled=false}={}){
  const group=el("div","odk-segmented",{"role":"group","aria-label":label});
  options.forEach(option=>{const selected=option.value===value;const b=el("button","odk-segmented__item",{type:"button",disabled:disabled||option.disabled,"aria-pressed":String(selected),text:option.label});b.addEventListener("click",()=>{group.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed","false"));b.setAttribute("aria-pressed","true");onChange?.(option.value);});group.append(b);});return group;
}
export function ButtonGroup({items=[],label="Actions"}={}){const group=el("div","odk-button-group",{"role":"group","aria-label":label});items.forEach(item=>group.append(Button(item)));return group;}
export function Carousel({items=[],label="Featured content",initialIndex=0,onChange}={}){
  const root=el("section","odk-carousel",{"aria-roledescription":"carousel","aria-label":label}),viewport=el("div","odk-carousel__viewport"),controls=el("div","odk-carousel__controls"),prev=Button({label:"Previous",variant:"secondary",ariaLabel:"Previous slide"}),next=Button({label:"Next",variant:"secondary",ariaLabel:"Next slide"}),status=el("output","odk-carousel__status");
  let index=Math.max(0,Math.min(items.length-1,initialIndex));
  const render=()=>{viewport.replaceChildren();items.forEach((item,i)=>{const slide=el("div","odk-carousel__slide",{"role":"group","aria-roledescription":"slide","aria-label":(i+1)+" of "+items.length});slide.hidden=i!==index;append(slide,item.content??item.label??String(item));viewport.append(slide);});status.textContent=items.length?(index+1)+" / "+items.length:"0 / 0";prev.disabled=!items.length||index===0;next.disabled=!items.length||index===items.length-1;};
  prev.addEventListener("click",()=>{if(index>0){index--;render();onChange?.(index);}});next.addEventListener("click",()=>{if(index<items.length-1){index++;render();onChange?.(index);}});
  root.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")prev.click();if(e.key==="ArrowRight")next.click();});controls.append(prev,status,next);root.append(viewport,controls);render();return root;
}
export function Popover({label="More information",content="Additional information.",placement="bottom"}={}){const root=el("div","odk-popover odk-popover--"+placement),trigger=Button({label,variant:"secondary"}),panelId=id("odk-popover"),panel=el("div","odk-popover__panel",{id:panelId,hidden:true,role:"region","aria-label":label});panel.append(typeof content==="string"?el("p","",{text:content}):content);trigger.setAttribute("aria-expanded","false");trigger.setAttribute("aria-controls",panelId);const close=()=>{panel.hidden=true;trigger.setAttribute("aria-expanded","false");};trigger.addEventListener("click",()=>{panel.hidden=!panel.hidden;trigger.setAttribute("aria-expanded",String(!panel.hidden));if(!panel.hidden)panel.querySelector("a,button,input,select,textarea,[tabindex]")?.focus();});root.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){close();trigger.focus();}});root.append(trigger,panel);return root;}
export function Tooltip({label,content}={}){return el("span","odk-tooltip",{tabindex:"0",text:label||"More info",title:content||label||"More information"});}
export function FloatingActionButton({label="Create",icon="+",onClick}={}){const b=Button({label:icon,variant:"primary",ariaLabel:label,onClick});b.classList.add("odk-fab");return b;}
export function Divider({label}={}){const d=el("div","odk-divider",{role:"separator","aria-orientation":"horizontal"});if(label)d.append(el("span","odk-divider__label",{text:label}));return d;}
function safeLinkHref(href){
  const value=String(href??"#").trim();
  if(!value)return "#";
  try{
    const parsed=new URL(value,document.baseURI);
    return ["http:","https:","mailto:","tel:"].includes(parsed.protocol)?value:"#";
  }catch{return "#";}
}
export function Link({label="Learn more",href="#",external=false}={}){
  const safeHref=safeLinkHref(href);
  const isExternal=external&&/^https?:/i.test(safeHref);
  return el("a","odk-link",{href:safeHref,target:isExternal?"_blank":null,rel:isExternal?"noopener noreferrer":null,text:label});
}

/* Advanced native-control patterns. These stay framework-free and progressively enhanced. */
export function DatePicker({label="Choose a date",value="",min,max,disabled=false,required=false,onChange}={}){
  const wrap=el("div","odk-field"),fieldId=id("odk-date"),input=el("input","odk-input",{id:fieldId,type:"date",value,min,max,disabled,required});
  wrap.append(el("label","odk-field__label",{htmlFor:fieldId,text:label}),input);
  if(onChange)input.addEventListener("change",()=>onChange(input.value));
  return wrap;
}
export function MultiSelect({label="Choose options",options=[],values=[],disabled=false,onChange}={}){
  const wrap=el("div","odk-field"),fieldId=id("odk-multi"),select=el("select","odk-input",{id:fieldId,multiple:true,disabled,"aria-label":label});
  const selected=new Set(values);
  options.forEach(option=>{const item=el("option","",{value:option.value,text:option.label});item.selected=selected.has(option.value);select.append(item);});
  select.size=Math.min(5,Math.max(3,options.length));
  select.addEventListener("change",()=>onChange?.([...select.selectedOptions].map(option=>option.value)));
  wrap.append(el("label","odk-field__label",{htmlFor:fieldId,text:label}),select);
  return wrap;
}
export function Combobox({label="Search options",options=[],value="",placeholder="Start typing…",disabled=false,allowCustom=false,onChange}={}){
  const wrap=el("div","odk-combobox"),fieldId=id("odk-combobox"),listId=id("odk-listbox");
  const input=el("input","odk-input",{id:fieldId,type:"text",role:"combobox",value,placeholder,disabled,autocomplete:"off","aria-autocomplete":"list","aria-expanded":"false","aria-controls":listId});
  const list=el("div","odk-combobox__list",{id:listId,role:"listbox",hidden:true}),status=el("span","odk-sr-only",{"aria-live":"polite"});
  let matches=[],active=-1;
  const close=()=>{list.hidden=true;input.setAttribute("aria-expanded","false");active=-1;};
  const choose=item=>{input.value=item.label;close();onChange?.(item.value);};
  const render=()=>{
    const query=input.value.trim().toLowerCase();
    matches=options.filter(item=>!query||item.label.toLowerCase().includes(query)).slice(0,8);
    list.replaceChildren();active=-1;
    matches.forEach((item,index)=>{const option=el("button","odk-combobox__option",{type:"button",role:"option","aria-selected":"false",text:item.label});option.addEventListener("mousedown",event=>event.preventDefault());option.addEventListener("click",()=>choose(item));list.append(option);});
    list.hidden=!matches.length;input.setAttribute("aria-expanded",String(!list.hidden));status.textContent=matches.length+" suggestions";
  };
  input.addEventListener("input",render);
  input.addEventListener("keydown",event=>{
    if(event.key==="ArrowDown"&&matches.length){event.preventDefault();active=Math.min(matches.length-1,active+1);}
    else if(event.key==="ArrowUp"&&matches.length){event.preventDefault();active=Math.max(0,active-1);}
    else if(event.key==="Enter"&&active>=0&&matches[active]){event.preventDefault();choose(matches[active]);return;}
    else if(event.key==="Escape"){close();return;}
    else return;
    [...list.children].forEach((node,index)=>{node.setAttribute("aria-selected",String(index===active));});
  });
  input.addEventListener("blur",()=>{window.setTimeout(()=>{if(!wrap.contains(document.activeElement))close();},100);});
  if(allowCustom)input.addEventListener("change",()=>{if(!options.some(item=>item.label===input.value))onChange?.(input.value);});
  wrap.append(el("label","odk-field__label",{htmlFor:fieldId,text:label}),input,list,status);
  return wrap;
}
export function CommandPalette({label="Open command menu",items=[],placeholder="Search commands…",onSelect}={}){
  const root=el("div","odk-command"),trigger=Button({label,variant:"secondary"}),dialog=el("dialog","odk-command__dialog",{"aria-label":"Command menu"}),searchId=id("odk-command-search"),search=el("input","odk-input",{id:searchId,type:"search",placeholder,"aria-label":"Search commands"}),list=el("div","odk-command__list",{role:"listbox"}),empty=el("p","odk-command__empty",{text:"No matching commands",hidden:true});
  const render=()=>{const query=search.value.trim().toLowerCase();const matches=items.filter(item=>(item.label+" "+(item.description||"")).toLowerCase().includes(query));list.replaceChildren();matches.forEach(item=>{const button=el("button","odk-command__item",{type:"button",role:"option"});const copy=el("span","");copy.append(el("strong","",{text:item.label}));if(item.description)copy.append(el("small","",{text:item.description}));button.append(copy);if(item.shortcut)button.append(el("kbd","",{text:item.shortcut}));button.addEventListener("click",()=>{dialog.close();onSelect?.(item);item.onSelect?.();});list.append(button);});empty.hidden=matches.length>0;};
  trigger.addEventListener("click",()=>{dialog.showModal();search.value="";render();search.focus();});
  search.addEventListener("input",render);
  dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener("close",()=>trigger.focus());
  dialog.append(search,list,empty);root.append(trigger,dialog);return root;
}
export function TreeView({items=[],label="Navigation tree",onSelect}={}){
  const root=el("nav","odk-tree",{"aria-label":label}),list=el("ul","");
  const build=(nodes,parent)=>nodes.forEach(node=>{
    const li=el("li","odk-tree__item");
    if(node.children?.length){const details=el("details","odk-tree__branch");if(node.expanded)details.open=true;details.append(el("summary","",{text:node.label}));const nested=el("ul","");build(node.children,nested);details.append(nested);li.append(details);}
    else{const button=el("button","odk-tree__leaf",{type:"button",text:node.label});button.addEventListener("click",()=>onSelect?.(node));li.append(button);}
    parent.append(li);
  });
  build(items,list);root.append(list);return root;
}
export function NotificationCenter({items=[],label="Notifications",emptyMessage="You're all caught up",onSelect}={}){
  const root=el("details","odk-notifications"),summary=el("summary","odk-notifications__trigger");
  const unread=new Set(items.filter(item=>!item.read));
  const count=el("span","odk-notifications__count",{text:String(unread.size),"aria-label":unread.size+" unread",hidden:unread.size===0});
  const updateCount=()=>{count.textContent=String(unread.size);count.setAttribute("aria-label",unread.size+" unread");count.hidden=unread.size===0;};
  summary.append(el("span","",{text:label}),count);
  const panel=el("div","odk-notifications__panel"),heading=el("strong","",{text:"Recent activity"}),list=el("ul","");
  if(!items.length)list.append(el("li","odk-notifications__empty",{text:emptyMessage}));
  items.forEach(item=>{
    const li=el("li",item.read?"odk-notifications__item":"odk-notifications__item is-unread");
    const button=el("button","",{type:"button"});
    button.append(el("strong","",{text:item.title}),el("span","",{text:item.message||""}));
    if(item.time)button.append(el("small","",{text:item.time}));
    button.addEventListener("click",()=>{
      const wasUnread=unread.delete(item);
      if(wasUnread){li.classList.remove("is-unread");updateCount();}
      onSelect?.(wasUnread?{...item,read:true}:item);
    });
    li.append(button);list.append(li);
  });
  panel.append(heading,list);root.append(summary,panel);return root;
}
export function Sparkline({values=[],label="Trend",width=160,height=44}={}){
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox",`0 0 ${width} ${height}`);svg.setAttribute("role","img");svg.setAttribute("aria-label",label);svg.classList.add("odk-sparkline");
  if(values.length>1){const min=Math.min(...values),max=Math.max(...values),range=max-min||1;const points=values.map((value,index)=>`${(index/(values.length-1))*width},${height-4-((value-min)/range)*(height-8)}`).join(" ");const line=document.createElementNS("http://www.w3.org/2000/svg","polyline");line.setAttribute("points",points);line.setAttribute("fill","none");line.setAttribute("stroke","currentColor");line.setAttribute("stroke-width","2.5");line.setAttribute("stroke-linecap","round");line.setAttribute("stroke-linejoin","round");svg.append(line);}
  return svg;
}
