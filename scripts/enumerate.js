// Enumerates every project across every curriculum. Each curriculum tab re-renders the
// pathway Container (React, client-side) with that curriculum's projects — so we do a real
// trusted click per tab and read the Container's react-props. Writes scratch/inventory.json.
const fs = require('fs');
const path = require('path');
const { withSession, BASE, SCRATCH } = require('./session');

async function readPathway(page) {
  return page.evaluate(() => {
    const el = document.querySelector('[data-react-class="projects/pathway/Container"]');
    if (!el) return [];
    try {
      const props = JSON.parse(el.getAttribute('data-react-props'));
      return (props.projects || []).map(p => ({
        id: p.id, name: p.name, url: p.url,
        isOptional: !!p.isOptional, completion: p.completion, index: p.index,
      }));
    } catch { return []; }
  });
}

(async () => {
  const inventory = await withSession(async (page) => {
    await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(3000);

    const tabs = page.locator('a.curriculum-tab-link');
    const count = await tabs.count();
    const meta = await page.evaluate(() =>
      [...document.querySelectorAll('a.curriculum-tab-link')].map(a => ({
        ucsId: a.getAttribute('data-ucs-id'),
        curriculumId: a.getAttribute('data-curriculum-id'),
        name: (a.textContent || '').trim().replace(/\s+/g, ' '),
      }))
    );
    console.log(`${count} curriculums détectés.`);

    const result = [];
    for (let i = 0; i < count; i++) {
      await tabs.nth(i).click({ force: true }).catch(() => {});
      // Wait until the pathway actually reflects this tab (content changes after the click).
      let projects = [];
      for (let t = 0; t < 12; t++) {
        await page.waitForTimeout(400);
        projects = await readPathway(page);
        if (projects.length) break;
      }
      console.log(`  [${meta[i].name}] → ${projects.length} projets`);
      result.push({ ...meta[i], projects });
    }
    return result;
  });

  fs.mkdirSync(SCRATCH, { recursive: true });
  fs.writeFileSync(path.join(SCRATCH, 'inventory.json'), JSON.stringify(inventory, null, 2));
  const total = inventory.reduce((n, c) => n + c.projects.length, 0);
  console.log(`\n✓ Inventaire → scratch/inventory.json (${total} projets, ${inventory.length} curriculums)`);
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
