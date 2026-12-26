// OpenDesign Kit — Native Figma Component Builder
// Generates editable native Figma pages, variables, text styles and component sets.
const C = {
  ink: "#172033", muted: "#657089", line: "#DCE3ED", canvas: "#F5F7FB",
  white: "#FFFFFF", primary: "#4F46E5", primaryHover: "#4338CA",
  primarySoft: "#EEF0FF", success: "#15803D", successSoft: "#DCFCE7",
  warning: "#A16207", warningSoft: "#FEF3C7", danger: "#B91C1C",
  dangerSoft: "#FEE2E2", info: "#0369A1", infoSoft: "#E0F2FE"
};
function rgb(hex) { const h=hex.replace("#",""); return {r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4,6),16)/255}; }
function solid(hex) { return [{type:"SOLID",color:rgb(hex)}]; }
async function textNode(parent, value, size=14, color=C.ink, weight="Regular") {
  const t=figma.createText(); t.fontName={family:"Inter",style:weight}; await figma.loadFontAsync(t.fontName);
  t.characters=value; t.fontSize=size; t.fills=solid(color); t.textAutoResize="WIDTH_AND_HEIGHT"; parent.appendChild(t); return t;
}
function frame(parent,name,opts={}) {
  const f=figma.createFrame(); f.name=name; f.fills=opts.fill?solid(opts.fill):[];
  f.strokes=opts.stroke?[{type:"SOLID",color:rgb(opts.stroke)}]:[];
  f.strokeWeight=opts.stroke?1:0; f.cornerRadius=opts.radius??12;
  f.layoutMode=opts.direction==="vertical"?"VERTICAL":"HORIZONTAL";
  f.primaryAxisSizingMode="AUTO"; f.counterAxisSizingMode="AUTO";
  f.primaryAxisAlignItems=opts.align??"MIN"; f.counterAxisAlignItems="CENTER";
  f.itemSpacing=opts.gap??8; f.paddingTop=opts.py??12; f.paddingBottom=opts.py??12;
  f.paddingLeft=opts.px??14; f.paddingRight=opts.px??14;
  parent.appendChild(f); return f;
}
function pageWithName(name) {
  const p=figma.createPage(); p.name=name; return p;
}
function addColorVariables() {
  const collection=figma.variables.createVariableCollection("OpenDesign Kit · Color");
  const mode=collection.defaultModeId;
  const palette=[
    ["color/brand/primary",C.primary],["color/brand/primary-hover",C.primaryHover],
    ["color/brand/primary-subtle",C.primarySoft],["color/text/primary",C.ink],
    ["color/text/secondary",C.muted],["color/border/default",C.line],
    ["color/surface/canvas",C.canvas],["color/surface/default",C.white],
    ["color/status/success",C.success],["color/status/success-subtle",C.successSoft],
    ["color/status/warning",C.warning],["color/status/warning-subtle",C.warningSoft],
    ["color/status/danger",C.danger],["color/status/danger-subtle",C.dangerSoft],
    ["color/status/info",C.info],["color/status/info-subtle",C.infoSoft]
  ];
  for(const [name,value] of palette){const v=figma.variables.createVariable(name,collection,"COLOR");v.setValueForMode(mode,{...rgb(value),a:1});}
  const spacing=figma.variables.createVariableCollection("OpenDesign Kit · Spacing");
  const smode=spacing.defaultModeId;
  [0,4,8,12,16,20,24,32,40,48,64,80].forEach(n=>{const v=figma.variables.createVariable("space/"+n,spacing,"FLOAT");v.setValueForMode(smode,n);});
  const radius=figma.variables.createVariableCollection("OpenDesign Kit · Radius");
  const rmode=radius.defaultModeId;
  [4,8,12,16,24,999].forEach(n=>{const v=figma.variables.createVariable("radius/"+(n===999?"pill":n),radius,"FLOAT");v.setValueForMode(rmode,n);});
}
async function foundationPage() {
  const p=pageWithName("ODK · 01 Foundations");
  const cover=frame(p,"Foundations / Overview",{direction:"vertical",fill:C.canvas,px:36,py:32,gap:20,radius:20});
  await textNode(cover,"OPENDESIGN KIT  /  FOUNDATIONS",12,C.primary,"Bold");
  await textNode(cover,"A shared visual language",34,C.ink,"Bold");
  await textNode(cover,"Design tokens are published as native Figma Variables and mirrored in src/design-tokens.css.",15,C.muted);
  const colors=frame(cover,"Color palette",{direction:"vertical",fill:C.white,px:20,py:20,gap:12});
  await textNode(colors,"Color tokens",20,C.ink,"Bold");
  const swatches=[["Brand / Primary",C.primary],["Brand / Hover",C.primaryHover],["Brand / Subtle",C.primarySoft],["Text / Primary",C.ink],["Text / Secondary",C.muted],["Border",C.line],["Canvas",C.canvas],["Success",C.success],["Warning",C.warning],["Danger",C.danger],["Info",C.info]];
  for(let i=0;i<swatches.length;i+=4){const row=frame(colors,"Swatch row "+(i/4+1),{gap:12});for(const [label,color] of swatches.slice(i,i+4)){const card=frame(row,label,{direction:"vertical",fill:C.white,stroke:C.line,px:8,py:8,gap:6});const sw=figma.createRectangle();sw.resize(104,54);sw.cornerRadius=8;sw.fills=solid(color);card.appendChild(sw);await textNode(card,label,11,C.ink,"Medium");await textNode(card,color,10,C.muted);}}
  const type=frame(cover,"Typography",{direction:"vertical",fill:C.white,px:20,py:20,gap:10});
  await textNode(type,"Typography · Inter",20,C.ink,"Bold");await textNode(type,"Display / 40 · Bold",40,C.ink,"Bold");await textNode(type,"Heading / 28 · Semibold",28,C.ink,"Semi Bold");await textNode(type,"Body / 16 · Regular",16,C.ink);await textNode(type,"Caption / 12 · Medium",12,C.muted,"Medium");
  const metrics=frame(cover,"Spacing and radius",{direction:"vertical",fill:C.white,px:20,py:20,gap:10});
  await textNode(metrics,"Spacing scale · 4 px base",20,C.ink,"Bold");
  const spaces=frame(metrics,"Spacing tokens",{gap:10});for(const n of [4,8,12,16,20,24,32,40,48,64]){const item=frame(spaces,"space/"+n,{direction:"vertical",gap:4});const bar=figma.createRectangle();bar.resize(n,14);bar.fills=solid(C.primary);bar.cornerRadius=3;item.appendChild(bar);await textNode(item,String(n),10,C.muted);}
  await textNode(metrics,"Radius tokens: 4 · 8 · 12 · 16 · 24 · pill",12,C.muted);
  await textNode(cover,"Grid: 4 px base · Touch target: 44 px minimum · Focus ring: 2 px with 2 px offset",12,C.muted);
  return p;
}
async function makeButtonVariant(parent,type,size,state) {
  const scale={Small:{h:32,px:12,font:12},Medium:{h:40,px:16,font:14},Large:{h:48,px:20,font:16}}[size];
  const fills={Primary:C.primary,Secondary:C.white,Tertiary:C.canvas};
  let bg=fills[type], fg=type==="Primary"?C.white:C.ink, stroke=type==="Secondary"?C.line:null;
  if(state==="Hover"&&type==="Primary")bg=C.primaryHover;
  if(state==="Focus")stroke=C.primary;
  if(state==="Disabled"){bg=type==="Primary"?"#C7C9D4":"#F1F3F6";fg="#9299A8";stroke=null;}
  const comp=figma.createComponent();comp.name="Type="+type+", Size="+size+", State="+state;
  comp.layoutMode="HORIZONTAL";comp.primaryAxisSizingMode="AUTO";comp.counterAxisSizingMode="AUTO";
  comp.primaryAxisAlignItems="CENTER";comp.counterAxisAlignItems="CENTER";comp.itemSpacing=8;
  comp.paddingLeft=scale.px;comp.paddingRight=scale.px;comp.paddingTop=0;comp.paddingBottom=0;
  comp.resize(100,scale.h);comp.cornerRadius=10;comp.fills=solid(bg);comp.strokes=stroke?solid(stroke):[];comp.strokeWeight=stroke?1:0;
  const label=figma.createText();label.fontName={family:"Inter",style:"Semi Bold"};await figma.loadFontAsync(label.fontName);label.characters=type+" button";label.fontSize=scale.font;label.fills=solid(fg);label.textAutoResize="WIDTH_AND_HEIGHT";comp.appendChild(label);
  parent.appendChild(comp);return comp;
}
async function makeBadge(parent,tone) {
  const palette={Neutral:[C.canvas,C.ink],Success:[C.successSoft,C.success],Warning:[C.warningSoft,C.warning],Danger:[C.dangerSoft,C.danger],Info:[C.infoSoft,C.info]}[tone];
  const comp=figma.createComponent();comp.name="Tone="+tone;comp.layoutMode="HORIZONTAL";comp.primaryAxisSizingMode="AUTO";comp.counterAxisSizingMode="AUTO";comp.counterAxisAlignItems="CENTER";comp.paddingLeft=10;comp.paddingRight=10;comp.paddingTop=6;comp.paddingBottom=6;comp.itemSpacing=6;comp.cornerRadius=999;comp.fills=solid(palette[0]);
  const t=figma.createText();t.fontName={family:"Inter",style:"Medium"};await figma.loadFontAsync(t.fontName);t.characters=tone;t.fontSize=12;t.fills=solid(palette[1]);t.textAutoResize="WIDTH_AND_HEIGHT";comp.appendChild(t);parent.appendChild(comp);return comp;
}
async function makeField(parent,state) {
  const comp=figma.createComponent();comp.name="State="+state;comp.layoutMode="VERTICAL";comp.primaryAxisSizingMode="AUTO";comp.counterAxisSizingMode="FIXED";comp.resize(280,76);comp.itemSpacing=6;comp.paddingTop=0;comp.paddingBottom=0;comp.paddingLeft=0;comp.paddingRight=0;comp.fills=[];
  const label=figma.createText();label.fontName={family:"Inter",style:"Medium"};await figma.loadFontAsync(label.fontName);label.characters="Email address";label.fontSize=12;label.fills=solid(C.ink);comp.appendChild(label);
  const box=figma.createFrame();box.name="Input container";box.layoutMode="HORIZONTAL";box.primaryAxisSizingMode="FIXED";box.counterAxisSizingMode="FIXED";box.resize(280,42);box.paddingLeft=12;box.paddingRight=12;box.counterAxisAlignItems="CENTER";box.cornerRadius=9;box.fills=solid(C.white);box.strokes=solid(state==="Error"?C.danger:state==="Focus"?C.primary:C.line);box.strokeWeight=state==="Focus"?2:1;comp.appendChild(box);
  const value=figma.createText();value.fontName={family:"Inter",style:"Regular"};await figma.loadFontAsync(value.fontName);value.characters=state==="Disabled"?"Not editable":"name@example.com";value.fontSize=13;value.fills=solid(state==="Disabled"?"#9299A8":C.muted);value.textAutoResize="WIDTH_AND_HEIGHT";box.appendChild(value);
  if(state==="Error"){const hint=figma.createText();hint.fontName={family:"Inter",style:"Regular"};await figma.loadFontAsync(hint.fontName);hint.characters="Enter a valid email address";hint.fontSize=11;hint.fills=solid(C.danger);hint.textAutoResize="WIDTH_AND_HEIGHT";comp.appendChild(hint);}
  parent.appendChild(comp);return comp;
}
async function componentPage() {
  const p=pageWithName("ODK · 02 Components");
  const heading=frame(p,"Component library overview",{direction:"vertical",fill:C.canvas,px:32,py:28,gap:10,radius:20});
  await textNode(heading,"OPENDESIGN KIT  /  NATIVE COMPONENT LIBRARY",12,C.primary,"Bold");
  await textNode(heading,"Reusable. Responsive. Code-aligned.",30,C.ink,"Bold");
  await textNode(heading,"Variants are named with the same properties used by the developer implementation. Component sets are native Figma components—not flattened artwork.",14,C.muted);
  let y=heading.height+64;
  const sets=[];
  const buttons=[];for(const type of ["Primary","Secondary","Tertiary"])for(const size of ["Small","Medium","Large"])for(const state of ["Default","Hover","Focus","Disabled"])buttons.push(await makeButtonVariant(p,type,size,state));
  const buttonSet=figma.combineAsVariants(buttons,p);buttonSet.name="Button";buttonSet.x=0;buttonSet.y=y;sets.push(buttonSet);y+=Math.max(buttonSet.height,360)+80;
  const badges=[];for(const tone of ["Neutral","Success","Warning","Danger","Info"])badges.push(await makeBadge(p,tone));
  const badgeSet=figma.combineAsVariants(badges,p);badgeSet.name="Badge";badgeSet.x=0;badgeSet.y=y;sets.push(badgeSet);y+=Math.max(badgeSet.height,100)+80;
  const fields=[];for(const state of ["Default","Focus","Error","Disabled"])fields.push(await makeField(p,state));
  const fieldSet=figma.combineAsVariants(fields,p);fieldSet.name="Text field";fieldSet.x=0;fieldSet.y=y;sets.push(fieldSet);y+=Math.max(fieldSet.height,120)+80;
  const note=frame(p,"Component authoring rules",{direction:"vertical",fill:C.primarySoft,px:20,py:18,gap:8});note.x=0;note.y=y;
  await textNode(note,"Component definition of done",18,C.ink,"Bold");
  for(const line of ["Use Auto Layout for every component and meaningful nested group.","Use variants for finite visual states; use component properties for content and optional elements.","Define default, hover, focus-visible, pressed, disabled, loading and error where relevant.","Keep touch targets at least 44 × 44 px on mobile; do not scale desktop controls down.","Use semantic HTML and accessible keyboard behaviour in the matching coded component."])await textNode(note,"• "+line,13,C.ink);
  return p;
}
(async()=>{
  try {
    // Rebuild only pages created by this generator; leave all other user pages untouched.
    for(const name of ["ODK · 01 Foundations","ODK · 02 Components"]){const old=figma.root.children.find(n=>n.type==="PAGE"&&n.name===name);if(old)old.remove();}
    addColorVariables();
    const foundation=await foundationPage();
    const components=await componentPage();
    await figma.setCurrentPageAsync(components);
    figma.viewport.scrollAndZoomIntoView([components.children[0]]);
    figma.notify("OpenDesign Kit created: foundations + native Button, Badge and Text field component sets.");
  } catch(err) {
    figma.notify("OpenDesign Kit build stopped: "+(err&&err.message?err.message:String(err)),{error:true});
    console.error(err);
  }
})();
