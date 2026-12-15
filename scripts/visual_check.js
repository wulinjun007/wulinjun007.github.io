const { chromium } = require('/Users/mac/.local/lib/node_modules/playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto('http://127.0.0.1:8787/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.documentElement.style.scrollBehavior = 'auto');
  await page.click('#rankBody tr[data-project="langgraph"]');
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/se_research/modal-langgraph.png' });
  await page.evaluate(() => document.querySelector('#modalContent').scrollTop = 0);
  await page.evaluate(() => document.querySelector('.modal-panel').scrollTo(0, 900));
  await page.waitForTimeout(300);
  await page.screenshot({ path: '/tmp/se_research/modal-langgraph-2.png' });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  // mobile workbench instant scroll
  const m = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await m.goto('http://127.0.0.1:8787/', { waitUntil: 'networkidle' });
  await m.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('#workbench').scrollIntoView(); window.scrollBy(0, 40); });
  await m.waitForTimeout(900);
  await m.screenshot({ path: '/tmp/se_research/mobile-workbench2.png' });
  await m.evaluate(() => { document.querySelector('.val-tabs').scrollIntoView(); window.scrollBy(0, -60); });
  await m.waitForTimeout(900);
  await m.screenshot({ path: '/tmp/se_research/mobile-sim.png' });
  await browser.close();
})();
