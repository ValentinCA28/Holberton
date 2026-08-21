// Exploration pass: logs in, then maps the intranet structure so we can design the archiver
// against the *real* DOM/URLs instead of guessing. Writes a report to scratch/explore-report.json
// and dumps the raw HTML of the landing + one project page for inspection.
const fs = require('fs');
const path = require('path');
const { withSession, BASE, SCRATCH } = require('./session');

function save(name, data) {
  fs.mkdirSync(SCRATCH, { recursive: true });
  const p = path.join(SCRATCH, name);
  fs.writeFileSync(p, typeof data === 'string' ? data : JSON.stringify(data, null, 2));
  console.log('  écrit →', path.relative(path.join(__dirname, '..'), p));
}

(async () => {
  await withSession(async (page) => {
    console.log('Connecté. URL courante:', page.url());
    save('landing.html', await page.content());

    // Collect every link on the landing page, grouped by path shape, to reveal the nav taxonomy.
    const links = await page.evaluate(() =>
      [...document.querySelectorAll('a[href]')].map(a => ({
        href: a.getAttribute('href'),
        text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80),
      })).filter(l => l.href && !l.href.startsWith('#'))
    );

    const byShape = {};
    for (const l of links) {
      const shape = l.href.replace(/\d+/g, ':id').split('?')[0];
      (byShape[shape] ||= []).push(l);
    }
    const summary = Object.entries(byShape)
      .map(([shape, ls]) => ({ shape, count: ls.length, sample: ls.slice(0, 3) }))
      .sort((a, b) => b.count - a.count);
    save('link-shapes.json', summary);
    console.log(`\n${links.length} liens, ${summary.length} formes d'URL distinctes:`);
    for (const s of summary.slice(0, 30)) console.log(`  ${String(s.count).padStart(3)}  ${s.shape}`);

    // Try to reach the projects list and dump one project page as a DOM sample.
    const projLink = links.find(l => /\/projects\/\d+/.test(l.href));
    if (projLink) {
      const url = projLink.href.startsWith('http') ? projLink.href : BASE + projLink.href;
      console.log('\nProjet échantillon:', url);
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(800);
      save('project-sample.html', await page.content());
      const title = await page.title();
      console.log('  titre:', title);
    } else {
      console.log('\nAucun lien /projects/:id sur la landing — il faut passer par le menu curriculum.');
    }
  });
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
