/* Run against the built site (CTPBOK_URL, default http://127.0.0.1:8765/ctpbok/).
 * Dev-only dependencies: playwright and axe-core.
 */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),{chromium}=require('playwright');
const screenshots=process.env.CTPBOK_SEARCH_SCREENSHOTS;
const base=process.env.CTPBOK_URL||'http://127.0.0.1:8765/ctpbok/';
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const context=await browser.newContext({viewport:{width:1280,height:900}});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  async function screenshot(name){if(screenshots){fs.mkdirSync(screenshots,{recursive:true});await page.screenshot({path:screenshots+'/'+name+'.png',animations:'disabled'});}}
  const results=page.locator('#search-results > ul > li > a');
  async function search(q){
    await page.goto(base+'search.html?q='+encodeURIComponent(q));
    await results.first().waitFor({timeout:30000});
    return results.first().textContent();
  }
  assert.match(await search('5.6.1'),/^5\.6\.1/);
  assert.match(await search('How do I evaluate competing explanations?'),/^(6\.8|3\.6\.2)/);
  await page.locator('#theme-select').selectOption('light');
  await screenshot('desktop-results-light');
  await page.locator('#theme-select').selectOption('dark');
  await screenshot('desktop-results-dark');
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
  await input.fill('How do I evaluate competing explanations?');
  await page.getByRole('option',{name:/Rival explanations|Epistemic adjudication/}).first().waitFor({timeout:30000});
  await screenshot('desktop-suggestions-dark');
  await input.fill('');
  await input.press('/');
  const dialog=page.getByRole('dialog',{name:'Search the CTPBOK'});
  const palette=dialog.getByRole('combobox');
  await dialog.waitFor();
  await palette.fill('How do I evaluate competing explanations?');
  await dialog.getByRole('option',{name:/Rival explanations|Epistemic adjudication/}).first().waitFor({timeout:30000});
  await screenshot('desktop-dialog-dark');
  await palette.press('Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('aria-label')),'Close search dialog');
  await page.keyboard.press('Tab');
  assert(await palette.evaluate(el=>el===document.activeElement),'modal focus trap');
  await palette.press('Escape');
  await dialog.waitFor({state:'hidden'});
  assert(await input.evaluate(el=>el===document.activeElement),'restores focus');
  await input.fill('a');await input.press('/');
  assert.equal(await input.inputValue(),'a/','slash is literal during typing');
  assert.equal(await dialog.isVisible(),false);
  await page.goto(base+'search.html?q=dependency');
  await results.first().waitFor();
  const firstResult=await results.first().getAttribute('href');
  await page.goto(new URL(firstResult,base).href);
  await page.locator('main').focus();
  await page.keyboard.press('/');
  await dialog.waitFor();
  await page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  await page.keyboard.press('Control+k');
  await dialog.waitFor();
  await dialog.getByRole('button',{name:'Close search dialog'}).click();
  await dialog.waitFor({state:'hidden'});
  await page.locator("#theme-select").selectOption("dark");
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'index.html#search');
  await input.fill('dependency');
  await page.locator('.hero-search-form .search-suggestions').getByRole('option').first().waitFor({timeout:30000});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile hero overflow');
  await screenshot('mobile-suggestions-dark');
  await page.locator('.hero-dialog-trigger').click();
  await dialog.waitFor();
  await palette.fill('5.6.1');
  await dialog.getByRole('option',{name:/5\.6\.1/}).first().waitFor({timeout:30000});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile dialog overflow');
  await screenshot('mobile-dialog-dark');
  await page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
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
  console.log('Search browser checks passed: exact, natural language, typo, filter, injection, keyboard, global modal, focus trap, mobile dialog, dark theme, offline.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
