// Run against a production build served at its configured /ctpbok base path.
// Optional AXE_PATH enables an axe-core WCAG 2.x A/AA baseline scan.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base=process.env.CTPBOK_URL||'http://127.0.0.1:8765/ctpbok/';
const shot=process.env.SCREENSHOT_DIR;
const pages=[
 '1-1-ontological-orientation.html','2-1-problematization.html',
 '3-0-analysis-of-actuality.html','4-0-critical-interrogation.html',
 '5-6-modal-differentiation-and-possibility-frontier.html','6-0-evaluation-and-intellectual-judgment.html',
 '7-0-practical-and-transformative-thinking.html','8-0-meta-methodological-integration.html'
];
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 const context=await browser.newContext({viewport:{width:1440,height:960},colorScheme:'light'});
 const page=await context.newPage(),errors=[],violations=[],checks=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))errors.push(r.status()+' '+r.url());});
 async function go(route){await page.goto(base+route);await page.waitForLoadState('networkidle');await page.evaluate(()=>document.fonts.ready);}
 async function audit(route,theme,width){
   const metrics=await page.evaluate(()=>({w:innerWidth,scrollWidth:document.documentElement.scrollWidth,theme:document.documentElement.dataset.theme,
    font:document.fonts.check('400 16px Inter'),nav:document.querySelectorAll('#sidebar a[aria-current="page"]').length,
    height:document.documentElement.scrollHeight}));
   assert.equal(metrics.theme,theme);assert(metrics.scrollWidth<=metrics.w+1,route+' overflows at '+width+' ('+metrics.scrollWidth+')');
   assert.equal(metrics.nav,1,route+' active navigation');assert(metrics.font);
   checks.push({route,theme,width,...metrics});
 }
 await go('index.html');
 for(const theme of ['light','dark']){
   await page.selectOption('#theme-select',theme);
   await go('index.html');await audit('index.html',theme,1440);
   if(shot)await page.screenshot({path:shot+'/home-'+theme+'.png'});
   if(process.env.AXE_PATH){await page.addScriptTag({path:process.env.AXE_PATH});const r=await page.evaluate(()=>axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));violations.push({page:'home',theme,violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.slice(0,4).map(n=>n.target)}))});}
   for(const route of pages){await go(route);await audit(route,theme,1440);}
   await go(pages[4]+'#5-6-1-classify-the-obstacle');
   assert(await page.locator('#sidebar a[aria-current="page"]').evaluate(a=>a.closest('details').open));
   assert(await page.locator('#sidebar a[aria-current="page"]').evaluate(a=>{let r=a.getBoundingClientRect(),s=a.closest('nav').getBoundingClientRect();return r.top>=s.top&&r.bottom<=s.bottom;}));
   if(shot){await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:shot+'/component-'+theme+'.png'});}
   if(process.env.AXE_PATH){await page.addScriptTag({path:process.env.AXE_PATH});const r=await page.evaluate(()=>axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));violations.push({page:'5.6',theme,violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.slice(0,4).map(n=>n.target)}))});}
   for(const width of [1000,390]){
     await page.setViewportSize({width,height:850});await go(pages[4]);await audit(pages[4],theme,width);
     if(width===390){
       await page.locator('#sidebar-toggle').click();assert.equal(await page.locator('#sidebar-toggle').getAttribute('aria-expanded'),'true');
       assert(await page.locator('#sidebar a[aria-current="page"]').isVisible());
       await page.keyboard.press('Escape');assert.equal(await page.locator('#sidebar-toggle').getAttribute('aria-expanded'),'false');
       if(shot)await page.screenshot({path:shot+'/mobile-'+theme+'.png'});
     }
   }
   await page.setViewportSize({width:1440,height:960});
 }
 await page.selectOption('#theme-select','system');await page.emulateMedia({colorScheme:'dark'});
 await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
 await page.emulateMedia({colorScheme:'light'});await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');
 await go(pages[4]);
 const other=page.locator('#sidebar details').filter({hasText:'4.0 Critical interrogation'}).first();
 if(!await other.evaluate(e=>e.open)) await other.locator('summary').click();
 await other.locator('a').first().click();await page.waitForLoadState('networkidle');
 assert(await page.locator('#sidebar a[aria-current="page"]').evaluate(a=>a.closest('details').open));
 await page.goBack();await page.waitForLoadState('networkidle');
 assert(await page.locator('#sidebar a[aria-current="page"]').evaluate(a=>a.closest('details').open));
 assert(await page.locator('#sidebar details').filter({hasText:'4.0 Critical interrogation'}).first().evaluate(e=>e.open));
 await go('search.html?q=5.6.1');assert((await page.locator('#search-results li a').first().textContent()).includes('5.6.1'));
 await page.locator('#search-results li a').first().click();await page.waitForLoadState('networkidle');
 assert(page.url().includes('#5-6-1'));
 await page.evaluate(()=>window.scrollTo(0,0)); const view=page.getByRole('button',{name:/View full size/}).first();await view.click();assert(await page.locator('dialog').isVisible());await page.keyboard.press('Escape');assert(!(await page.locator('dialog').isVisible()));
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({checks:checks.length,checkDetails:checks,axe:violations,errors},null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
