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
async function addColorVariables() {
  const existing = await figma.variables.getLocalVariablesAsync();
  const byName = new Map(existing.map(v=>[v.name,v]));
  async function collection(name, entries, type) {
    let col=(await figma.variables.getLocalVariableCollectionsAsync()).find(x=>x.name===name);
    if(!col) col=figma.variables.createVariableCollection(name);
    const result={};
    for(const [token,value] of entries) {
      let v=byName.get(token);
      if(!v || v.variableCollectionId!==col.id) {
        v=figma.variables.createVariable(token,col,type);
        const mode=col.defaultModeId;
        v.setValueForMode(mode,type==="COLOR"?{...rgb(value),a:1}:value);
      }
      result[token]=v;
    }
    return result;
  }
  const colors=[
    ["color/brand/primary",C.primary],["color/brand/primary-hover",C.primaryHover],
    ["color/brand/primary-subtle",C.primarySoft],["color/text/primary",C.ink],
    ["color/text/secondary",C.muted],["color/border/default",C.line],
    ["color/surface/canvas",C.canvas],["color/surface/default",C.white],
    ["color/status/success",C.success],["color/status/success-subtle",C.successSoft],
    ["color/status/warning",C.warning],["color/status/warning-subtle",C.warningSoft],
    ["color/status/danger",C.danger],["color/status/danger-subtle",C.dangerSoft],
    ["color/status/info",C.info],["color/status/info-subtle",C.infoSoft]
  ];
  const spaces=[0,4,8,12,16,20,24,32,40,48,64,80].map(n=>["space/"+n,n]);
  const radii=[4,8,12,16,24,999].map(n=>["radius/"+(n===999?"pill":n),n]);
  const colorVars=await collection("OpenDesign Kit · Color",colors,"COLOR");
  await collection("OpenDesign Kit · Spacing",spaces,"FLOAT");
  await collection("OpenDesign Kit · Radius",radii,"FLOAT");
  return colorVars;
}
function boundPaint(hex, variable) {
  const paint={type:"SOLID",color:rgb(hex)};
  return variable?figma.variables.setBoundVariableForPaint(paint,"color",variable):paint;
}
