// Triggers Holberton's "Run the correction" for one task and reports the result.
// Usage: node scripts/run-correction.js <projectId> <taskId>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { BASE, SESSION } = require('./session');

const projectId = process.argv[2];
const taskId = process.argv[3];
if (!projectId || !taskId) { console.error('Usage: run-correction.js <projectId> <taskId>'); process.exit(1); }

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ storageState: SESSION });
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/projects/${projectId}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(2000);

    const btn = page.locator(`.run-correction-button[data-task-id="${taskId}"]`).first();
    if (!(await btn.count())) throw new Error(`Bouton correction introuvable pour task ${taskId}`);

    // Score before, to detect the change.
    const card = page.locator(`#task-${taskId}, [data-role="task${taskId}"]`).first();
    const readScore = async () => {
      try { return (await card.locator('.task-score-block, [class*=score]').first().innerText()).replace(/\s+/g, ' ').trim(); }
      catch { return ''; }
    };
    const before = await readScore();
    console.log('Score avant:', before || '(non lu)');

    console.log('→ clic "Run the correction"…');
    await btn.click({ force: true });

    // Poll for the result: the correction runs server-side (clone repo + checks). Watch for the
    // correction results area / score to update. Up to ~150s.
    let result = '', checks = '';
    for (let i = 0; i < 50; i++) {
      await page.waitForTimeout(3000);
      // Correction results often render in a modal/container listing each check.
      checks = await page.evaluate((tid) => {
        const roots = document.querySelectorAll(
          `#task-${tid} .correction_step, #task-${tid} [class*=correction], .correction-modal, [class*=correction_status]`);
        const txt = [...roots].map(e => e.innerText).join('\n').replace(/\n{2,}/g, '\n').trim();
        return txt.slice(0, 1500);
      }, taskId).catch(() => '');
      const now = await readScore();
      if ((now && now !== before) || /passed|failed|correct|check/i.test(checks)) { result = now; break; }
    }

    console.log('\nScore après:', result || '(inchangé/non lu)');
    if (checks) console.log('\n=== Détail correction ===\n' + checks);

    const shot = path.join(path.dirname(SESSION), '..', 'scratch', `correction-${projectId}-${taskId}.png`);
    fs.mkdirSync(path.dirname(shot), { recursive: true });
    await page.screenshot({ path: shot, fullPage: false }).catch(() => {});
    console.log('\nCapture:', shot);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
