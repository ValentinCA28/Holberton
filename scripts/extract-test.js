// Selector validation: extract title / intro / tasks live from a couple of projects
// to confirm the archiver's extraction logic before building it for real.
const { withSession, BASE } = require('./session');

async function extract(page, id) {
  await page.goto(`${BASE}/projects/${id}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(1200);
  return page.evaluate(() => {
    const clean = s => (s || '').trim().replace(/\s+/g, ' ');
    const title = clean(document.querySelector('#project-description h1, .project-description-content h1')?.textContent
      || document.querySelector('h1')?.textContent);
    const introEl = document.querySelector('.project-description-markdown, #project-description .panel-body');
    const introLen = introEl ? introEl.innerHTML.length : 0;
    const cards = [...document.querySelectorAll('.task-card')].map(card => {
      const t = clean(card.querySelector('.panel-heading .panel-title, .panel-heading')?.textContent).slice(0, 60);
      const body = card.querySelector('.task-description, .panel-body');
      return { title: t, bodyLen: body ? body.innerHTML.length : 0 };
    });
    return { title, introLen, taskCount: cards.length, tasks: cards.slice(0, 3) };
  });
}

(async () => {
  await withSession(async (page) => {
    for (const id of [3598, 2151, 2170]) { // Git basics, C Hello World, Python Hello World
      const r = await extract(page, id);
      console.log(`\n#${id} — "${r.title}"  intro=${r.introLen}c  tasks=${r.taskCount}`);
      for (const t of r.tasks) console.log(`   • [${t.bodyLen}c] ${t.title}`);
    }
  });
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
