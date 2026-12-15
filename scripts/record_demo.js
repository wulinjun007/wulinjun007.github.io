const { chromium } = require('/Users/mac/.local/lib/node_modules/playwright');
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, recordVideo: { dir: '/tmp/se_research/vid', size: { width: 1440, height: 900 } } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:8787/#simulator', { waitUntil: 'networkidle' });
  await page.evaluate(() => { document.querySelectorAll('.reveal').forEach(e => e.classList.add('is-visible')); });
  await page.waitForTimeout(500);
  const sim = await page.$('#simulator');
  await sim.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -90));
  await page.waitForTimeout(1000);
  const box = await sim.boundingBox();
  const paths = ['timeout', 'reject', 'normal'];
  for (const p of paths) {
    await page.click(`.sim-tab[data-scenario="${p}"]`);
    await page.waitForTimeout(700);
    for (let i = 1; i <= 4; i++) {
      await page.click(`.sim-step[data-step="${i}"]`).catch(() => {});
      await page.waitForTimeout(750);
    }
    await page.waitForTimeout(500);
  }
  await page.click('.sim-tab[data-scenario="normal"]');
  await page.waitForTimeout(800);
  await context.close();
  await browser.close();
  console.log(JSON.stringify({ box }));
})();
