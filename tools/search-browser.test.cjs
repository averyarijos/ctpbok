/* Run against the built site (CTPBOK_URL, default http://127.0.0.1:8765/ctpbok/).
 * Dev-only dependencies: playwright and axe-core.
 */
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const base=process.env.CTPBOK_URL||'http://127.0.0.1:8765/ctpbok/';
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const context=await browser.newContext({viewport:{width:1280,height:900}});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const results=page.locator('#search-results > ul > li > a');
  async function search(q){
    await page.goto(base+'search.html?q='+encodeURIComponent(q));
    await results.first().waitFor({timeout:30000});
    return results.first().textContent();
  }
  assert.match(await search('5.6.1'),/^5\.6\.1/);
  assert.match(await search('How do I evaluate competing explanations?'),/^(6\.8|3\.6\.2)/);
  assert.match(await search('epistmic warrant'),/epistemic warrant/i);
  await page.locator('#search-result-type').selectOption({label:await page.locator('#search-result-type option').filter({hasText:'Components'}).first().textContent()});
  assert.match(await results.first().textContent(),/^1\.7/);
  await page.goto(base+'search.html?q='+encodeURIComponent('<img src=x onerror=alert(1)> zxqv pqqz'));
  await page.locator('#search-results').getByText(/No results/).waitFor();
  assert.equal(await page.locator('#search-results img').count(),0,'user input is literal text');
  await page.goto(base+'index.html#search');
  const input=page.locator('#hero-search-input');
  await input.fill('5.6.1');
  await page.getByRole('option',{name:/5\.6\.1/}).first().waitFor({timeout:30000});
  await input.press('ArrowDown');
  assert(await input.getAttribute('aria-activedescendant'),'keyboard active option');
  await input.press('Escape');assert.equal(await input.getAttribute('aria-expanded'),'false');
  await page.locator("#theme-select").selectOption("dark");
  await page.setViewportSize({width:390,height:844});
  await search('dependency');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile overflow');
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const accessibility=await page.evaluate(()=>axe.run('#search-results',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
  console.log('Search region accessibility:',accessibility.violations.map(v=>({id:v.id,impact:v.impact})));
  assert.equal(accessibility.violations.filter(v=>v.impact==='critical').length,0,'critical search-region accessibility violations');
  assert.deepEqual(errors,[]);
  // Service worker is existing infrastructure. Visit a query online after it
  // controls the page; then use the same search offline (data cache reuse).
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await page.reload();await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await results.first().waitFor();
  await context.setOffline(true);
  await page.reload();await results.first().waitFor({timeout:30000});
  assert(await results.count()>0,'cached search works offline');
  await context.setOffline(false);
  console.log('Search browser checks passed: exact, natural language, typo, filter, injection, keyboard, mobile dark theme, offline.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
