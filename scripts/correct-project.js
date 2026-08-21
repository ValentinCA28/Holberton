// Runs "Run the correction" on every task of a project (or a given subset) and reports each score.
// Usage: node scripts/correct-project.js <projectId> [taskId ...]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { BASE, SESSION } = require('./session');

const projectId = process.argv[2];
const only = process.argv.slice(3);
if (!projectId) { console.error('Usage: correct-project.js <projectId> [taskId ...]'); process.exit(1); }

const scoreOf = (page, tid) => page.evaluate((id) => {
  const c = document.querySelector(`#task-${id}`);
  const b = c && c.querySelector('.task-score-block');
  if (!b) return null;
  const txt = b.innerText.replace(/\s+/g, ' ');
  const m = txt.match(/([\d.]+)\s*\/\s*(\d+)\s*pts\s*([\d.]+)%/);
  // "N correction request(s)" tells us whether the checker has actually run (vs pending).
  const rq = txt.match(/(\d+)\s*correction request/);
  return m ? { got: +m[1], max: +m[2], pct: +m[3], requests: rq ? +rq[1] : 0 } : null;
}, tid);

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ storageState: SESSION });
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/projects/${projectId}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(2000);

    let tasks = await page.evaluate(() =>
      [...document.querySelectorAll('.task-card')].map(c => {
        const btn = c.querySelector('.run-correction-button');
        return btn ? { taskId: btn.getAttribute('data-task-id'),
                       heading: (c.querySelector('.panel-title') || {}).innerText.replace(/\s+/g, ' ').trim() } : null;
      }).filter(Boolean)
    );
    if (only.length) tasks = tasks.filter(t => only.includes(t.taskId));

    const GAP_MS = 60000;   // 1 minute between task validations (user requirement)
    const final = {};
    console.log(`${tasks.length} tâche(s) à corriger, dans l'ordre, 60 s entre chaque.\n`);

    // Process tasks IN ORDER: fire one correction, wait for that task's result, pause 60s, next.
    for (let i = 0; i < tasks.length; i++) {
      const t = tasks[i];
      const before = await scoreOf(page, t.taskId);
      if (before && before.got >= before.max) {           // already full — skip, no wasted minute
        final[t.taskId] = before;
        console.log(`  ⏭  ${t.heading} déjà ${before.got}/${before.max} — ignorée`);
        continue;
      }
      const beforeReq = before ? before.requests : 0;
      await page.locator(`.run-correction-button[data-task-id="${t.taskId}"]`).first().click({ force: true }).catch(() => {});
      console.log(`  ▶ ${t.heading} — correction lancée, attente du résultat…`);

      // Poll until the checker has ACTUALLY run: the "correction requests" count must increase
      // (proof the result landed), then the score is real. Up to ~180s; not fooled by a pending 0.
      let s = before, stable = 0;
      for (let r = 0; r < 36; r++) {
        await page.waitForTimeout(5000);
        await page.reload({ waitUntil: 'domcontentloaded' }).catch(() => {});
        await page.waitForTimeout(1200);
        const now = await scoreOf(page, t.taskId);
        if (!now) continue;
        if (now.got >= now.max) { s = now; break; }                 // full score → done
        const ran = now.requests > beforeReq;                        // checker has produced a result
        if (ran && JSON.stringify(now) === JSON.stringify(s)) { if (++stable >= 2) break; } else stable = 0;
        s = now;
      }
      final[t.taskId] = s;
      const ok = s && s.got >= s.max ? '✓' : '✗';
      console.log(`  ${ok} ${t.heading} → ${s ? s.got : 0}/${s ? s.max : '?'} (${s ? s.pct : 0}%)`);

      if (i < tasks.length - 1) { console.log('     … pause 60 s …'); await page.waitForTimeout(GAP_MS); }
    }

    // Final verification pass: results can land after we moved on — re-read every task once more,
    // keeping the best score seen. (Matches the observed "second pass reads the real scores".)
    await page.waitForTimeout(4000);
    await page.reload({ waitUntil: 'domcontentloaded' }).catch(() => {});
    await page.waitForTimeout(1500);
    for (const t of tasks) {
      const s = await scoreOf(page, t.taskId);
      const prev = final[t.taskId];
      if (s && (!prev || s.got > prev.got)) final[t.taskId] = s;
    }

    console.log('\n=== Résultats ===');
    let tot = 0, totMax = 0;
    for (const t of tasks) {
      const s = final[t.taskId] || { got: 0, max: 0, pct: 0 };
      tot += s.got; totMax += s.max;
      const ok = s.max && s.got >= s.max ? '✓' : '✗';
      console.log(`  ${ok} ${t.heading.padEnd(30)} ${s.got}/${s.max}  (${s.pct}%)`);
    }
    console.log(`\n  TOTAL: ${tot}/${totMax} pts`);

    const shot = path.join(__dirname, '..', 'scratch', `correction-${projectId}-all.png`);
    fs.mkdirSync(path.dirname(shot), { recursive: true });
    await page.screenshot({ path: shot, fullPage: true }).catch(() => {});
    console.log('Capture:', shot);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
