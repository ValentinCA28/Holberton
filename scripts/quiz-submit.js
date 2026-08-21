// Submits answers to a project's evaluation quiz.
// Usage: node scripts/quiz-submit.js <projectId> <aid1,aid2,...> [--dry]
//   aids = the data-quiz-answer-id values to check (comma/space separated).
//   --dry : check the boxes and screenshot, but DO NOT click Submit (safe preview).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { BASE, SESSION } = require('./session');

const projectId = process.argv[2];
const dry = process.argv.includes('--dry');
// Optional delay (seconds) between checking the boxes and clicking Submit (avoid a possible rate-block).
const delayArg = (process.argv.find(a => /^--delay=/.test(a)) || '').split('=')[1];
const DELAY_MS = (delayArg ? Number(delayArg) : 0) * 1000;
const aids = process.argv.slice(3).filter(a => a !== '--dry' && !/^--delay=/.test(a)).join(',').split(/[, ]+/).filter(Boolean);
if (!projectId || !aids.length) { console.error('Usage: quiz-submit.js <projectId> <aid,aid,...> [--dry] [--delay=<sec>]'); process.exit(1); }

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ storageState: SESSION });
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/projects/${projectId}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(2500);
    const quizTab = page.locator('a,button,[role=tab]').filter({ hasText: /^Quiz$/ }).first();
    if (await quizTab.count()) { await quizTab.click({ force: true }).catch(() => {}); await page.waitForTimeout(1200); }

    // Checkbox selections PERSIST across attempts and .check() only adds — so first clear every
    // checkbox in the quiz, otherwise leftovers from a previous submit corrupt multi-answer questions.
    const boxes = page.locator('.quiz_question_answers input[type="checkbox"]');
    const nb = await boxes.count();
    for (let i = 0; i < nb; i++) { await boxes.nth(i).uncheck({ force: true }).catch(() => {}); }

    // Check each requested answer input.
    let checked = 0;
    for (const aid of aids) {
      const input = page.locator(`.quiz_question_answers input[data-quiz-answer-id="${aid}"]`).first();
      if (!(await input.count())) { console.log(`  ⚠ answer id ${aid} introuvable`); continue; }
      await input.check({ force: true }).catch(async () => { await input.click({ force: true }).catch(() => {}); });
      checked++;
    }
    console.log(`${checked}/${aids.length} réponses cochées.`);

    const shot = path.join(__dirname, '..', 'scratch', `quiz-${projectId}${dry ? '-dry' : ''}.png`);
    fs.mkdirSync(path.dirname(shot), { recursive: true });
    await page.screenshot({ path: shot, fullPage: true }).catch(() => {});
    console.log('Capture:', shot);

    if (dry) { console.log('DRY-RUN : rien soumis.'); return; }

    if (DELAY_MS > 0) { console.log(`… délai de ${DELAY_MS / 1000}s avant submit …`); await page.waitForTimeout(DELAY_MS); }

    // Capture the grading JSON that the submit fires (POST .../submit_quiz.json).
    let apiBody = null;
    page.on('response', async r => {
      if (/submit_quiz\.json/.test(r.url())) { try { apiBody = await r.text(); } catch { /* ignore */ } }
    });

    const submit = page.locator('button,input[type=submit],a').filter({ hasText: /Submit answers/i }).first();
    if (!(await submit.count())) throw new Error('Bouton "Submit answers" introuvable');
    await submit.scrollIntoViewIfNeeded().catch(() => {});
    await submit.click({ force: true });
    await page.waitForTimeout(5000);

    // The API JSON is authoritative: {success, error, wrong_answers:[qid,...]}.
    let parsed = null;
    try { parsed = JSON.parse(apiBody); } catch { /* fall back to DOM */ }
    if (parsed) {
      if (parsed.success) console.log(`✓ QUIZ VALIDÉ (100%). ${JSON.stringify(parsed)}`);
      else console.log(`✗ Non validé — ${parsed.error}. Questions fausses (qid): ${JSON.stringify(parsed.wrong_answers || [])}`);
    } else {
      const outcome = await page.evaluate(() => ({
        taskCards: document.querySelectorAll('.task-card').length,
        quizStillOpen: document.querySelectorAll('.quiz_question_answers input:not([disabled])').length > 0,
      }));
      console.log('Soumis (JSON non capturé). DOM:', JSON.stringify(outcome));
    }
    await page.screenshot({ path: path.join(__dirname, '..', 'scratch', `quiz-${projectId}-after.png`) }).catch(() => {});
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
