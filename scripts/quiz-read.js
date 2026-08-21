// Reads a project's evaluation quiz (questions + options) so an agent can reason the answers.
// Read-only: never submits. Usage: node scripts/quiz-read.js <projectId>
// Output: JSON { projectId, submittable, questions:[{qid, type, text, options:[{aid,text}]}] }
const { chromium } = require('playwright');
const { BASE, SESSION } = require('./session');

const projectId = process.argv[2];
if (!projectId) { console.error('Usage: quiz-read.js <projectId>'); process.exit(1); }

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ storageState: SESSION });
  const page = await ctx.newPage();
  try {
    await page.goto(`${BASE}/projects/${projectId}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(2500);
    // Switch to the Quiz tab if present (project opens on Description).
    const quizTab = page.locator('a,button,[role=tab]').filter({ hasText: /^Quiz$/ }).first();
    if (await quizTab.count()) { await quizTab.click({ force: true }).catch(() => {}); await page.waitForTimeout(1200); }

    const data = await page.evaluate(() => {
      const clean = s => (s || '').replace(/\s+/g, ' ').trim();
      const questions = [...document.querySelectorAll('.quiz_question_item_container')].map(q => {
        const ul = q.querySelector('.quiz_question_answers');
        const qid = ul ? ul.getAttribute('data-question-id') : null;
        // Full question body (prompt + any code snippet), keeping line breaks — remove the answers
        // list and the "Question #N" heading, then read innerText (preserves <pre> newlines).
        const clone = q.cloneNode(true);
        clone.querySelectorAll('.quiz_question_answers, .quiz_question').forEach(e => e.remove());
        const text = (clone.innerText || '').replace(/\n{3,}/g, '\n\n').trim();
        const inputs = [...(ul ? ul.querySelectorAll('input') : [])];
        const type = inputs.some(i => i.type === 'checkbox') ? 'checkbox' : 'radio';
        const options = inputs.map(i => ({
          aid: i.getAttribute('data-quiz-answer-id') || i.value,
          text: clean((i.closest('li') || i.parentElement).querySelector('label') ? (i.closest('li').querySelector('label').textContent) : ''),
          disabled: i.disabled,
        }));
        return { qid, type, text, options };
      });
      const submittable = document.querySelectorAll('.quiz_question_answers input:not([disabled])').length > 0;
      return { submittable, questions };
    });
    console.log(JSON.stringify({ projectId, ...data }, null, 2));
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
