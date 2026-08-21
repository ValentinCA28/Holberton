// Network probe v2: full load + JS init, real trusted click on a *different* curriculum tab,
// log requests/responses and compare pathway Container props before/after.
const { withSession, BASE } = require('./session');

async function readPathway(page) {
  return page.evaluate(() => {
    const el = document.querySelector('[data-react-class="projects/pathway/Container"]');
    if (!el) return null;
    try {
      const props = JSON.parse(el.getAttribute('data-react-props'));
      return (props.projects || []).map(p => ({ id: p.id, name: p.name }));
    } catch { return null; }
  });
}

(async () => {
  await withSession(async (page) => {
    await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(3000);

    console.log('Pathway AVANT:', JSON.stringify(await readPathway(page)));

    const responses = [];
    page.on('response', r => {
      const u = r.url();
      if (/curriculum|pathway|dashboard|projects/i.test(u) && !/\.(png|jpg|css|js|svg|woff)/i.test(u))
        responses.push(`${r.status()} ${r.request().method()} ${u}`);
    });

    // Real trusted click on the 2nd curriculum tab (SEIP - Part 1).
    const tabs = page.locator('a.curriculum-tab-link');
    const n = await tabs.count();
    console.log('tabs:', n);
    const target = tabs.nth(1);
    const name = (await target.textContent()).trim();
    console.log('Clic réel sur:', name);
    await target.click({ force: true }).catch(e => console.log('click err', e.message));
    await page.waitForTimeout(4000);

    console.log('\n=== Réponses réseau (filtrées) ===');
    for (const r of responses) console.log(' ', r);

    console.log('\nPathway APRÈS:', JSON.stringify(await readPathway(page)));
    console.log('URL après:', page.url());
  });
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
