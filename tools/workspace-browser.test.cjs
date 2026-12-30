/* Production workspace regression suite. Run against Jekyll output served at
 * CTPBOK_URL. Requires dev-only Playwright; optional axe-core for WCAG checks.
 * No deployment or external services. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const base=process.env.CTPBOK_URL||'http://127.0.0.1:8765/ctpbok/';
const out=process.env.CTPBOK_UX_SCREENSHOTS;
const fixture=process.env.CTPBOK_FIXTURE==='1';
const routes=['index.html','3-1-structural-thinking.html','search.html?q=5.6.1','network-analysis.html','appendix-d-cross-referenced-glossary.html','12-0-constitutive-reconfiguration-and-meta-methodological-adjudication.html'];
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 const ctx=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce',serviceWorkers:'block'});
 await ctx.addInitScript(()=>{
   window.__ctpbokLab={lcp:null,cls:0,maxEvent:null};
   for(const [type,callback] of [
     ['largest-contentful-paint',entries=>{for(const e of entries)window.__ctpbokLab.lcp=e.startTime;}],
     ['layout-shift',entries=>{for(const e of entries)if(!e.hadRecentInput)window.__ctpbokLab.cls+=e.value;}],
     ['event',entries=>{for(const e of entries)if(e.interactionId)window.__ctpbokLab.maxEvent=Math.max(window.__ctpbokLab.maxEvent||0,e.duration);}]
   ]){try{new PerformanceObserver(list=>callback(list.getEntries())).observe({type,buffered:true});}catch(_){}}
 });
 const page=await ctx.newPage(),errors=[],checks=[],audits=[],layoutFailures=[];
 page.on('pageerror',err=>errors.push(err.message));
 async function go(route){await page.goto(base+route);await page.locator('.topnav').waitFor();await page.evaluate(()=>document.fonts.ready);}
 async function shot(name){if(out){fs.mkdirSync(out,{recursive:true});await page.screenshot({path:path.join(out,name+'.png'),animations:'disabled'});}}
 try{
  for(const theme of ['light','dark']){
   await go('index.html');await page.locator('#theme-select').selectOption(theme);
   for(const width of [320,390,768,1024,1280,1440,1920,2560]){
    await page.setViewportSize({width,height:900});
    // Default layout plus all specialized workspaces.
    for(const route of width===390||width===1440?routes:routes.slice(0,3)){
     await go(route);
     if(route.startsWith('search'))await page.locator('.search-result-record').first().waitFor({timeout:30000});
     const m=await page.evaluate(()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,theme:document.documentElement.dataset.theme,
       header:document.querySelector('.topnav').getBoundingClientRect().height, menu:document.querySelector('#nav-explore summary').getBoundingClientRect().width,lab:window.__ctpbokLab}));
     assert.equal(m.theme,theme);
     if(m.scroll>width+1){
       const offenders=await page.evaluate(()=>Array.from(document.querySelectorAll('body *')).filter(e=>{let r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+1&&getComputedStyle(e).position!=='fixed'&&!e.closest('[hidden]')}).map(e=>({tag:e.tagName,id:e.id,cls:typeof e.className==='string'?e.className:'',right:Math.round(e.getBoundingClientRect().right)})).sort((a,b)=>b.right-a.right).slice(0,10));
       layoutFailures.push({route,width,theme,...m,offenders});console.error('Viewport overflow:',JSON.stringify(layoutFailures.at(-1)));
     }
     assert(m.menu>0,'Explore access lost at '+width);
     if(width>=1024)assert(m.header<80,'desktop toolbar wrapped: '+JSON.stringify(m));
     checks.push({route,width,theme,...m});
     if((width===390||width===1440)&&['index.html',routes[1],routes[2]].includes(route))await shot(theme+'-'+width+'-'+route.split('.')[0]);
    }
   }
  }
  await page.setViewportSize({width:1440,height:900});await go(routes[1]);
  const explore=page.locator('#nav-explore');
  await explore.locator('summary').click();
  assert(await explore.locator('a').filter({hasText:'Intellectual traditions'}).isVisible());
  await page.keyboard.press('Escape');assert(!(await explore.evaluate(e=>e.open)));
  assert(await explore.locator('summary').evaluate(e=>e===document.activeElement));
  const focus=page.getByRole('button',{name:'Focus mode'});
  await focus.click();assert(await page.locator('body').evaluate(e=>e.classList.contains('reader-focus')));
  assert(!(await page.locator('#sidebar').isVisible()));
  await page.reload();
  await page.getByRole('button',{name:'Exit focus'}).click();
  assert(await page.locator('#sidebar').isVisible());
  const outline=page.getByLabel('Show all subsection details');
  await outline.check();assert(!(await page.locator('#page-toc').evaluate(e=>e.classList.contains('outline-condensed'))));
  await outline.uncheck();assert(await page.locator('#page-toc').evaluate(e=>e.classList.contains('outline-condensed')));
  await page.locator('main').focus();await page.keyboard.press('/');
  const palette=page.getByRole('dialog',{name:'Search the CTPBOK'});await palette.waitFor();
  await palette.getByRole('combobox').fill('5.6.1');
  await palette.getByRole('option',{name:/5\.6\.1/}).first().waitFor({timeout:30000});
  await page.keyboard.press('Escape');assert(!(await palette.isVisible()));
  await go('search.html?q=5.6.1');
  const filter=page.locator('#search-result-type');await filter.waitFor();
  await filter.selectOption('Operations');assert(new URL(page.url()).searchParams.get('type')==='Operations');
  await page.reload();await filter.waitFor();assert.equal(await filter.inputValue(),'Operations');
  await go(routes[5]);assert.match(await page.evaluate(()=>window.CTPBOK_READER.citationText()),/Web extension \(not in the Version 3\.0 deposit\)/);
  await go(routes[4]);assert.match(await page.evaluate(()=>window.CTPBOK_READER.citationText()),/Expanded web glossary/);
  await go(routes[3]);await page.locator('.workspace-jump').click();
  await page.locator('.network-stats-grid').waitFor({timeout:30000});
  const canvas=page.locator('.network-canvas'), detail=page.locator('.network-detail');
  await canvas.scrollIntoViewIfNeeded();
  const [a,b]=await Promise.all([canvas.boundingBox(),detail.boundingBox()]);
  assert(a.width>600 && b.x>a.x+a.width,'graph and inspector must use side-by-side workspace');
  await page.getByRole('button',{name:'Zoom in',exact:true}).click();await page.getByRole('button',{name:'Fit graph to view'}).click();
  const graphSearch=page.locator('input[aria-label="Search network nodes"]');
  await graphSearch.fill('Pragmatism');await graphSearch.press('Tab');
  await detail.locator('.network-detail-title').waitFor();
  assert.match(await detail.locator('.network-detail-title').textContent(),/Pragmatism/i);
  await shot('network-desktop');
  await page.setViewportSize({width:390,height:844});
  await page.waitForFunction(()=>document.querySelector('.network-detail').getBoundingClientRect().top>=document.querySelector('.network-canvas').getBoundingClientRect().bottom);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'network mobile overflow');
  await shot('network-mobile');
  if(!fixture){
    const axePath=require.resolve('axe-core/axe.min.js');
    for(const route of [routes[0],routes[1],routes[2],routes[3]]){
      await go(route);await page.addScriptTag({path:axePath});
      const result=await page.evaluate(()=>axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
      audits.push({route,violations:result.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.slice(0,5).map(n=>n.target)}))});
      assert.equal(result.violations.filter(v=>v.impact==='critical').length,0,'critical accessibility findings: '+route);
    }
  }
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({fixture,layoutChecks:checks.length,interactionChecks:'passed',checks,audits,errors,layoutFailures},null,2));
  assert.deepEqual(layoutFailures,[],'viewport overflow detected');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
