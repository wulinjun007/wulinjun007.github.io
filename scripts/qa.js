const { chromium } = require('/Users/mac/.local/lib/node_modules/playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [], failed = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR ' + e.message));
  page.on('requestfailed', r => failed.push(r.url() + ' :: ' + (r.failure() || {}).errorText));
  page.on('response', r => { if (r.status() >= 400) failed.push(r.status() + ' ' + r.url()); });
  await page.goto('http://127.0.0.1:8787/', { waitUntil: 'networkidle' });
  const counts = await page.evaluate(() => ({
    spots: document.querySelectorAll('.spot-card').length,
    shots: document.querySelectorAll('.shot-thumb').length,
    rows: document.querySelectorAll('#rankBody tr').length,
    models: document.querySelectorAll('.model-card').length,
    supp: document.querySelectorAll('.supp-card').length,
    traps: document.querySelectorAll('.trap-item').length,
    valTabs: document.querySelectorAll('.val-tab').length,
    flowNodes: document.querySelectorAll('.m-node').length,
    imgsNoAlt: [...document.images].filter(i => !i.alt).length,
    dupIds: (() => { const ids = [...document.querySelectorAll('[id]')].map(e => e.id); return ids.filter((id, i) => ids.indexOf(id) !== i); })(),
  }));
  // value term
  await page.click('.eq-term[data-term="cost"]');
  const valueH3 = await page.textContent('#valuePanel h3');
  // filter
  await page.click('.chip[data-group="agent"]');
  const agentRows = await page.$$eval('#rankBody tr', els => els.length);
  await page.click('.chip[data-group="all"]');
  await page.fill('#projectSearch', 'Temporal');
  const searchRows = await page.$$eval('#rankBody tr', els => els.length);
  await page.fill('#projectSearch', '');
  // modal
  await page.click('#rankBody tr[data-project="archon"]');
  await page.waitForTimeout(300);
  const modal = await page.evaluate(() => ({
    open: document.querySelector('#projectModal').classList.contains('is-open'),
    title: document.querySelector('#modalTitle')?.textContent,
    nodes: document.querySelectorAll('#modalContent .m-node').length,
    trial: document.querySelector('#modalContent #trialCode')?.textContent.slice(0, 40),
  }));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  const closed = await page.evaluate(() => !document.querySelector('#projectModal').classList.contains('is-open'));
  // simulator
  await page.click('.sim-tab[data-scenario="timeout"]');
  await page.click('.sim-step[data-step="2"]');
  const simTimeout = await page.evaluate(() => ({
    title: document.querySelector('#simTitle').textContent,
    detail: document.querySelector('#simDetail h4').textContent.trim(),
    log: document.querySelector('#simLog').textContent,
    ledger: [...document.querySelectorAll('#simLedger li')].map(l => l.textContent),
  }));
  await page.click('.sim-tab[data-scenario="reject"]');
  await page.click('.sim-step[data-step="3"]');
  const simReject = await page.evaluate(() => ({
    detail: document.querySelector('#simDetail h4').textContent.trim(),
    ledger: [...document.querySelectorAll('#simLedger li')].map(l => l.textContent + (l.classList.contains('rejected') ? ' [rejected]' : '')),
    guarantee: document.querySelector('#simGuarantee').textContent.slice(0, 80),
  }));
  // validation
  await page.click('.val-tab[data-val="3"]');
  const valTitle = await page.textContent('#valDetail h3');
  // video
  const video = await page.evaluate(() => { const v = document.querySelector('#branchVideo'); return { src: v.currentSrc, ready: v.readyState, error: v.error ? v.error.code : null, dur: v.duration }; });
  // link check docs
  const links = await page.$$eval('a[href]', as => as.map(a => a.getAttribute('href')));
  const internalDocs = links.filter(h => h && (h.startsWith('docs/') || h.startsWith('assets/')));
  console.log(JSON.stringify({ counts, valueH3, agentRows, searchRows, modal, closed, simTimeout: { ...simTimeout, log: simTimeout.log.slice(-200) }, simReject, valTitle, video, internalDocs, errors, failed }, null, 2));

  // mobile
  const m = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const merr = []; m.on('pageerror', e => merr.push(e.message));
  await m.goto('http://127.0.0.1:8787/', { waitUntil: 'networkidle' });
  await m.waitForTimeout(500);
  const mob = await m.evaluate(() => ({
    sw: document.documentElement.scrollWidth, iw: window.innerWidth,
    h1: document.querySelector('.hero h1').getBoundingClientRect().width,
    navHidden: getComputedStyle(document.querySelector('#primaryNav')).visibility,
  }));
  await m.screenshot({ path: '/tmp/se_research/mobile-hero.png' });
  await m.click('#menuButton');
  await m.waitForTimeout(300);
  const navOpen = await m.evaluate(() => getComputedStyle(document.querySelector('#primaryNav')).visibility);
  await m.screenshot({ path: '/tmp/se_research/mobile-menu.png' });
  await m.click('#menuButton');
  await m.evaluate(() => document.querySelector('#workbench').scrollIntoView());
  await m.waitForTimeout(400);
  await m.screenshot({ path: '/tmp/se_research/mobile-workbench.png' });
  console.log(JSON.stringify({ mob, navOpen, merr }, null, 2));
  await browser.close();
})();
