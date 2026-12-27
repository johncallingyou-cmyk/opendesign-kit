// OpenDesign Kit — Native Figma Component Builder
// Creates editable component sets and variant states in a Figma Design file.
// Safe reruns replace only pages whose names begin with "ODK ·".
const P = {
  ink:"#172033", muted:"#657089", line:"#DCE3ED", canvas:"#F5F7FB",
  white:"#FFFFFF", primary:"#4F46E5", primarySoft:"#EEF0FF",
  success:"#15803D", successSoft:"#DCFCE7", warning:"#A16207",
  warningSoft:"#FEF3C7", danger:"#B91C1C", dangerSoft:"#FEE2E2",
  info:"#0369A1", infoSoft:"#E0F2FE"
};
const rgb = h => ({r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255});
const paint = h => [{type:"SOLID",color:rgb(h)}];
// Figma's binding helper returns a new Paint object; keep the variable binding
// on the paint itself rather than mutating the original paint in place.
const boundPaint = (hex, variable) => {
  const solid = paint(hex)[0];
  return variable ? figma.variables.setBoundVariableForPaint(solid, "color", variable) : solid;
};
const safeName = s => s.replace(/[^a-z0-9]+/gi,"-").toLowerCase().replace(/^-|-$/g,"");
async function label(parent,name,value,size=13,color=P.ink,weight="Regular"){
  const t=figma.createText();t.name=name;t.fontName={family:"Inter",style:weight};
  t.fontSize=size;t.characters=value;t.fills=paint(color);t.textAutoResize="WIDTH_AND_HEIGHT";
  parent.appendChild(t);return t;
}
function makeAuto(parent,name,vertical=false){
  const f=figma.createFrame();f.name=name;f.layoutMode=vertical?"VERTICAL":"HORIZONTAL";
  f.primaryAxisSizingMode="AUTO";f.counterAxisSizingMode="AUTO";
  f.primaryAxisAlignItems="CENTER";f.counterAxisAlignItems="CENTER";
  f.itemSpacing=8;f.paddingTop=10;f.paddingBottom=10;f.paddingLeft=14;f.paddingRight=14;
  f.cornerRadius=9;f.fills=paint(P.white);f.strokes=[{type:"SOLID",color:rgb(P.line)}];
  f.strokeWeight=1;parent.appendChild(f);return f;
}
async function addTokens(){
  const specs=[
    ["OpenDesign Kit · Color","COLOR",[
      ["color/brand/primary",P.primary,["FRAME_FILL","SHAPE_FILL"]],
      ["color/brand/primary-subtle",P.primarySoft,["FRAME_FILL","SHAPE_FILL"]],
      ["color/text/primary",P.ink,["TEXT_FILL"]],
      ["color/text/secondary",P.muted,["TEXT_FILL"]],
      ["color/border/default",P.line,["STROKE_COLOR"]],
      ["color/surface/canvas",P.canvas,["FRAME_FILL","SHAPE_FILL"]],
      ["color/surface/default",P.white,["FRAME_FILL","SHAPE_FILL"]],
      ["color/status/success",P.success,["TEXT_FILL","SHAPE_FILL"]],
      ["color/status/success-subtle",P.successSoft,["FRAME_FILL","SHAPE_FILL"]],
      ["color/status/warning",P.warning,["TEXT_FILL","SHAPE_FILL"]],
      ["color/status/warning-subtle",P.warningSoft,["FRAME_FILL","SHAPE_FILL"]],
      ["color/status/danger",P.danger,["TEXT_FILL","SHAPE_FILL"]],
      ["color/status/danger-subtle",P.dangerSoft,["FRAME_FILL","SHAPE_FILL"]],
      ["color/status/info",P.info,["TEXT_FILL","SHAPE_FILL"]],
      ["color/status/info-subtle",P.infoSoft,["FRAME_FILL","SHAPE_FILL"]]
    ]],
    ["OpenDesign Kit · Spacing","FLOAT",[0,4,8,12,16,20,24,32,40,48,64].map(n=>["space/"+n,n,["GAP"]])],
    ["OpenDesign Kit · Radius","FLOAT",[4,8,12,16,24,999].map(n=>["radius/"+(n===999?"pill":n),n,["CORNER_RADIUS"]])]
  ];
  const byHex={};
  for(const [name,type,items] of specs){
    let collection=(await figma.variables.getLocalVariableCollectionsAsync()).find(c=>c.name===name);
    if(!collection)collection=figma.variables.createVariableCollection(name);
    const existing=await figma.variables.getLocalVariablesAsync(type);
    for(const [token,value,scopes] of items){
      let variable=existing.find(v=>v.name===token&&v.variableCollectionId===collection.id);
      if(!variable)variable=figma.variables.createVariable(token,collection,type);
      variable.scopes=scopes;
      variable.setValueForMode(collection.defaultModeId,type==="COLOR"?{...rgb(value),a:1}:value);
      if(type==="COLOR")byHex[value]=variable;
    }
  }
  const styles=[["Display",32,"Bold"],["Heading/L",24,"Bold"],["Heading/M",18,"Semi Bold"],["Body",14,"Regular"],["Label",12,"Semi Bold"],["Caption",11,"Regular"]];
  for(const [name,size,weight] of styles){let style=figma.getLocalTextStyles().find(x=>x.name==="ODK / "+name);if(!style)style=figma.createTextStyle();style.name="ODK / "+name;style.fontName={family:"Inter",style:weight};style.fontSize=size;}
  return byHex;
}
const families=[
  ["Button","Primary action","Save changes",P.primary,"#FFFFFF"],
  ["Icon Button","Compact icon action","＋",P.primary,"#FFFFFF"],
  ["Badge","Status label","In progress",P.primarySoft,P.primary],
  ["Text Field","Single-line text input","name@example.com",P.white,P.ink],
  ["Text Area","Multi-line text input","Write a message…",P.white,P.ink],
  ["Search Field","Search input","Search components…",P.white,P.ink],
  ["Select","Native selection field","Choose an option  ▾",P.white,P.ink],
  ["Checkbox","Binary selection","Accept terms",P.white,P.ink],
  ["Radio Group","Single selection","◉  Selected option",P.white,P.ink],
  ["Switch","On/off setting","Enabled",P.primarySoft,P.primary],
  ["Slider","Range input","━━━━━━●━━━━",P.white,P.primary],
  ["Stepper","Bounded numeric input","−     02     ＋",P.white,P.ink],
  ["Chip","Compact filter or tag","Design systems  ×",P.primarySoft,P.primary],
  ["Avatar","User identity","JJ",P.primarySoft,P.primary],
  ["Avatar Group","Grouped identities","JJ  AK  +3",P.primarySoft,P.primary],
  ["Breadcrumbs","Location in hierarchy","Home  /  Library  /  UI",P.white,P.ink],
  ["Tabs","Section navigation","Overview     Activity",P.white,P.primary],
  ["Pagination","Page navigation","‹       2       ›",P.white,P.primary],
  ["Menu Item","Command in a menu","Edit item",P.white,P.ink],
  ["Accordion","Expandable disclosure","⌄  Advanced settings",P.white,P.ink],
  ["Dialog Footer","Confirmation actions","Cancel       Confirm",P.white,P.primary],
  ["Drawer","Side panel / bottom sheet","Details panel",P.white,P.ink],
  ["Table Row","Structured data","Project       Active       Owner",P.white,P.ink],
  ["List Item","Related content row","Project overview",P.white,P.ink],
  ["Progress","Task completion","72% complete",P.primarySoft,P.primary],
  ["Meter","Bounded measured value","Capacity  84%",P.primarySoft,P.primary],
  ["Skeleton","Loading placeholder","━━━━━━━━━━━━",P.canvas,P.muted],
  ["Spinner","Indeterminate loading","◌  Loading",P.primarySoft,P.primary],
  ["Alert","Inline system feedback","Changes saved",P.successSoft,P.success],
  ["Toast","Temporary status message","✓  Link copied",P.ink,P.white],
  ["Empty State","No-content guidance","Nothing here yet",P.canvas,P.ink],
  ["Rating","Scored feedback","★★★★☆",P.white,P.warning],
  ["File Upload","File selection / drop zone","＋  Drop files here",P.canvas,P.primary],
  ["Date Picker","Date selection","26 Dec 2026  ▦",P.white,P.ink],
  ["Time Picker","Time selection","10:30 AM  ◷",P.white,P.ink],
  ["Segmented Control","Mutually exclusive view","Grid     List",P.primarySoft,P.primary],
  ["Button Group","Related actions","Save       Share       More",P.white,P.primary],
  ["Floating Action Button","Primary contextual action","＋",P.primary,"#FFFFFF"],
  ["Tooltip","Short contextual hint","More information",P.ink,P.white],
  ["Popover","Anchored contextual content","More details  ▾",P.white,P.ink],
  ["Carousel Controls","Manual slide navigation","‹       1 / 4       ›",P.white,P.primary],
  ["Divider","Content separation","Section label",P.white,P.muted],
  ["Combobox","Searchable selection field","Search and select an option",P.white,P.ink],
  ["Multi Select","Multiple value selection","Web  ×  iOS  ×  Android",P.white,P.ink],
  ["Command Palette","Searchable command menu","Search commands…",P.white,P.ink],
  ["Tree View","Hierarchical navigation","▾  Components  /  Forms",P.white,P.ink],
  ["Notification Center","Unread activity and updates","Notifications  •  3",P.white,P.ink],
  ["Sparkline","Compact trend visualization","↗  12.8% trend",P.primarySoft,P.primary],
  ["Kanban Column","Workflow status grouping","In progress  ·  08 cards",P.canvas,P.ink]
];
async function createFamily(page,def,index,tokenByHex){
  const [name,description,copy,bg,fg]=def;
  const variants=[];
  for(const state of ["Default","Disabled"]){
    const c=figma.createComponent();c.name="State="+state;c.description=description;
    c.layoutMode="HORIZONTAL";c.primaryAxisSizingMode="AUTO";c.counterAxisSizingMode="AUTO";
    c.primaryAxisAlignItems="CENTER";c.counterAxisAlignItems="CENTER";c.itemSpacing=8;
    c.paddingTop=10;c.paddingBottom=10;c.paddingLeft=14;c.paddingRight=14;
    c.cornerRadius=name==="Badge"||name==="Chip"||name==="Avatar"?999:9;
    c.fills=[boundPaint(state==="Disabled"?P.canvas:bg,tokenByHex[state==="Disabled"?P.canvas:bg])];
    c.strokes=name.includes("Field")||name==="Select"||name==="Date Picker"||name==="Time Picker"||name==="Text Area"?[{type:"SOLID",color:rgb(P.line)}]:[];
    c.opacity=state==="Disabled"?0.48:1;
    const t=await label(c,"label",copy,13,state==="Disabled"?P.muted:fg,"Semi Bold");
    variants.push(c);
  }
  const set=figma.combineAsVariants(variants,page);set.name=name;set.description=description+". Use the State property for the default and disabled presentations.";
  set.x=48+(index%3)*390;set.y=150+Math.floor(index/3)*124;
  const textKey=set.addComponentProperty("Label","TEXT",copy);
  for(const variant of set.children){
    const text=variant.findOne(n=>n.type==="TEXT"&&n.name==="label");
    if(text)text.componentPropertyReferences={characters:textKey};
  }
  const ordered=[...set.children].sort((a,b)=>a.name.localeCompare(b.name));
  ordered.forEach((variant,i)=>{variant.x=24+i*180;variant.y=56;});
  const width=Math.max(...ordered.map(n=>n.x+n.width))+24;
  const height=Math.max(...ordered.map(n=>n.y+n.height))+24;
  set.resizeWithoutConstraints(Math.max(width,340),Math.max(height,96));
  return {id:set.id,name,variants:set.children.length};
}
async function buildFoundations(page){
  const f=makeAuto(page,"Foundations / Color and type",true);f.x=48;f.y=48;f.resize(980,100);
  await label(f,"eyebrow","OPENDESIGN KIT  /  FOUNDATIONS",11,P.primary,"Semi Bold");
  await label(f,"title","A consistent language for product UI",28,P.ink,"Bold");
  await label(f,"body","Color, spacing, radius and typography tokens shared by design and code.",14,P.muted);
  const swatches=makeAuto(f,"Semantic colors");
  for(const [name,color] of [["Primary",P.primary],["Canvas",P.canvas],["Border",P.line],["Success",P.success],["Warning",P.warning],["Danger",P.danger]]){
    const card=makeAuto(swatches,name,true);card.cornerRadius=8;card.paddingTop=8;card.paddingBottom=8;
    const sw=figma.createRectangle();sw.name=name+" swatch";sw.resize(42,24);sw.cornerRadius=6;sw.fills=paint(color);card.appendChild(sw);
    await label(card,"label",name,11,P.ink);
  }
  await label(f,"type-heading","Typography",18,P.ink,"Semi Bold");
  await label(f,"type-display","Display / 32",32,P.ink,"Bold");
  await label(f,"type-title","Title / 22",22,P.ink,"Semi Bold");
  await label(f,"type-body","Body / 14 — The quick brown fox",14,P.ink);
  await label(f,"type-caption","Caption / 12",12,P.muted);
  return f.id;
}
async function buildComponents(page,tokenByHex){
  const header=makeAuto(page,"Components / Introduction",true);header.x=48;header.y=36;
  await label(header,"eyebrow","OPENDESIGN KIT  /  COMPONENT LIBRARY",11,P.primary,"Semi Bold");
  await label(header,"title","Reusable interface components",30,P.ink,"Bold");
  await label(header,"body","Editable native component sets. Each family includes a default and disabled state plus an exposed Label property.",13,P.muted);
  const created=[];
  for(let i=0;i<families.length;i++)created.push(await createFamily(page,families[i],i,tokenByHex));
  return {headerId:header.id,sets:created};
}
async function buildPatterns(page){
  const header=makeAuto(page,"Patterns / Responsive guidance",true);header.x=48;header.y=48;
  await label(header,"eyebrow","OPENDESIGN KIT  /  PATTERNS",11,P.primary,"Semi Bold");
  await label(header,"title","Patterns that adapt to context",30,P.ink,"Bold");
  await label(header,"body","Desktop: room for scanning. Tablet: simplify columns. Mobile: stack, scroll intentionally and keep controls thumb-friendly.",14,P.muted);
  const specs=[
    ["Desktop","Inline forms, roomy tables, persistent side navigation."],
    ["Tablet","Reduce columns and gutters without shrinking controls."],
    ["Mobile","Stack fields, use bottom sheets where suitable, scroll wide tables and protect a 44px touch target."],
    ["Accessibility","Visible focus, semantic roles, keyboard operation and text that never relies on color alone."]
  ];
  for(const [title,copy] of specs){const card=makeAuto(page,"Pattern / "+title);card.x=48;card.y=230+specs.findIndex(x=>x[0]===title)*130;card.resize(900,96);card.layoutMode="VERTICAL";card.primaryAxisSizingMode="AUTO";card.counterAxisSizingMode="FIXED";card.paddingTop=16;card.paddingBottom=16;card.paddingLeft=18;card.paddingRight=18;await label(card,"title",title,16,P.ink,"Semi Bold");await label(card,"description",copy,13,P.muted);}
}
async function run(){
  await figma.loadFontAsync({family:"Inter",style:"Regular"});
  await figma.loadFontAsync({family:"Inter",style:"Semi Bold"});
  await figma.loadFontAsync({family:"Inter",style:"Bold"});
  const tokenByHex=await addTokens();
  const generated=figma.root.children.filter(p=>p.name.startsWith("ODK · "));
  for(const page of generated)page.remove();
  const foundations=figma.createPage();foundations.name="ODK · 01 Foundations";
  await figma.setCurrentPageAsync(foundations);const foundationId=await buildFoundations(foundations);
  const components=figma.createPage();components.name="ODK · 02 Components";
  await figma.setCurrentPageAsync(components);const result=await buildComponents(components,tokenByHex);
  const patterns=figma.createPage();patterns.name="ODK · 03 Patterns";
  await figma.setCurrentPageAsync(patterns);await buildPatterns(patterns);
  return {pages:[foundations.id,components.id,patterns.id],foundationFrameId:foundationId,componentSets:result.sets,componentSetCount:result.sets.length,variantCount:result.sets.reduce((n,s)=>n+s.variants,0),note:"This plugin creates native editable component sets in the current Figma file. Run it in a duplicate or new file first; it replaces only pages named with the ODK · prefix."};
}
run().then(result=>figma.closePlugin('OpenDesign Kit created '+result.componentSetCount+' component sets and '+result.variantCount+' variants.')).catch(error=>figma.closePlugin('OpenDesign Kit builder failed: '+error.message));
