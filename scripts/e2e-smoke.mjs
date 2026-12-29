import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
const base=process.env.SITE_URL||"http://127.0.0.1:4173";
const routes=["/","/examples/components.html","/examples/extended-components.html","/examples/component-families.html","/examples/advanced-components.html","/documentation/index.html","/documentation/design-tokens.html","/designers/index.html","/motion/index.html","/templates/index.html","/templates/dashboard/index.html","/templates/landing-page/index.html","/templates/ecommerce/index.html","/templates/portfolio/index.html","/templates/crm/index.html"];
const viewports=[{name:"desktop",width:1440,height:1000},{name:"tablet",width:768,height:1024},{name:"mobile",width:390,height:844},{name:"small-mobile",width:360,height:800}];
const failures=[];
await mkdir("test-results",{recursive:true});
const browser=await chromium.launch({headless:true});
try{
 for(const viewport of viewports){
  const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height}});
  for(const route of routes){
   const page=await context.newPage(),pageErrors=[],assetErrors=[];
   page.on("pageerror",error=>pageErrors.push(error.message));
   page.on("requestfailed",request=>{if(request.url().startsWith(base))assetErrors.push(request.url()+" — "+(request.failure()?.errorText||"request failed"));});
   page.on("response",response=>{if(response.url().startsWith(base)&&response.status()>=400)assetErrors.push(response.url()+" — HTTP "+response.status());});
   const response=await page.goto(base+route,{waitUntil:"networkidle"});
   if(!response||!response.ok())failures.push(`${viewport.name} ${route}: HTTP ${response?.status()??"no response"}`);
   await page.locator("body").waitFor();
   const layout=await page.evaluate(()=>({width:document.documentElement.clientWidth,scrollWidth:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth),title:document.title,bodyText:document.body.innerText.trim().length}));
   if(!layout.title)failures.push(`${viewport.name} ${route}: missing document title`);
   if(!layout.bodyText)failures.push(`${viewport.name} ${route}: empty page body`);
   if(layout.scrollWidth>layout.width+2)failures.push(`${viewport.name} ${route}: horizontal overflow (${layout.scrollWidth}px > ${layout.width}px)`);
   if(pageErrors.length)failures.push(`${viewport.name} ${route}: page errors: ${pageErrors.join("; ")}`);
   if(assetErrors.length)failures.push(`${viewport.name} ${route}: failed same-origin assets: ${assetErrors.join("; ")}`);
   const toggle=page.locator("[data-theme-toggle]").first();
   if(await toggle.count()){const before=await page.locator("html").getAttribute("data-theme");await toggle.click();const after=await page.locator("html").getAttribute("data-theme");const pressed=await toggle.getAttribute("aria-pressed");if(after===before||pressed!==String(after==="dark"))failures.push(`${viewport.name} ${route}: theme toggle did not switch theme state consistently`);}
   if(route==="/"){
    const groups=[".kit-header > .kit-brand, .kit-header > .kit-nav, .kit-header > .kit-header-actions",".hero-copy .actions > *",".sample-bottom > *"];
    for(const selector of groups){
     const boxes=await page.locator(selector).evaluateAll(nodes=>nodes.filter(node=>{const r=node.getBoundingClientRect();const s=getComputedStyle(node);return r.width>0&&r.height>0&&s.display!=="none"}).map(node=>{const r=node.getBoundingClientRect();return {name:node.className||node.tagName,left:r.left,right:r.right,top:r.top,bottom:r.bottom}}));
     for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){
      const a=boxes[i],b=boxes[j],overlapX=Math.min(a.right,b.right)-Math.max(a.left,b.left),overlapY=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
      if(overlapX>2&&overlapY>2)failures.push(`${viewport.name} homepage: overlapping controls in ${selector}: ${a.name} and ${b.name}`);
     }
    }
   }
   if(route==="/examples/advanced-components.html"){
      const combo=page.locator("#combobox-demo input");await combo.fill("react");await page.locator("#combobox-demo .odk-combobox__option").filter({hasText:"React"}).click();if(await combo.inputValue()!=="React")failures.push(`${viewport.name} advanced components: combobox selection failed`);
      await page.locator("#date-demo input").fill("2027-01-15");
      await page.locator("#multi-demo select").selectOption(["web","ios"]);if(await page.locator("#multi-demo select option:checked").count()!==2)failures.push(`${viewport.name} advanced components: multi-select did not retain two values`);
      await page.locator("#command-demo button").click();const dialog=page.locator("#command-demo dialog");await dialog.waitFor({state:"visible"});await dialog.locator("button").filter({hasText:"Open components"}).click();if(await dialog.isVisible())failures.push(`${viewport.name} advanced components: command palette did not close after selection`);
      await page.locator("#tree-demo button").filter({hasText:"Colour"}).click();
      const notificationDemo=page.locator("#notifications-demo");
      await notificationDemo.locator("summary").click();
      const unreadBadge=notificationDemo.locator(".odk-notifications__count");
      if(await unreadBadge.textContent()!=="1")failures.push(`${viewport.name} advanced components: unread notification count should start at one`);
      await notificationDemo.getByRole("button",{name:/Design review ready/}).click();
      if(!(await unreadBadge.isHidden()))failures.push(`${viewport.name} advanced components: selecting a notification should clear its unread count`);
      if(await notificationDemo.locator(".is-unread").count())failures.push(`${viewport.name} advanced components: selected notification still has unread styling`);
      if(!(await page.locator("#sparkline-demo svg[role=img]").count()))failures.push(`${viewport.name} advanced components: sparkline missing accessible name`);
      const axeResults=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
      for(const violation of axeResults.violations){const details=violation.nodes.map(node=>node.target.join(" ")+" — "+(node.failureSummary||"contrast check failed").replace(/\s+/g," ").slice(0,240)).join(" | ");failures.push(`${viewport.name} advanced components: accessibility ${violation.id} (${violation.nodes.length} nodes): ${details}`);}
    }
    if(failures.some(item=>item.startsWith(`${viewport.name} ${route}:`))){const safe=route.replaceAll("/","_").replaceAll(".","-")||"home";await page.screenshot({path:`test-results/${viewport.name}${safe}.png`,fullPage:true}).catch(()=>{});}
   await page.close();
  }
  await context.close();
 }
}finally{await browser.close();}
if(failures.length){console.error("Browser smoke tests failed:");for(const failure of failures)console.error(" - "+failure);process.exit(1);}
console.log(`Browser smoke tests passed: ${routes.length} routes × ${viewports.length} viewports.`);
