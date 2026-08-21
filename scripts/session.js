// Authenticated Playwright session for the Holberton intranet.
// Auth is done ONCE, interactively, via `node scripts/login.js` (Google OAuth can't be
// safely automated). That captures a storageState which every scraping run reuses headless.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SESSION = path.join(ROOT, '_session', 'state.json');
const SCRATCH = path.join(ROOT, 'scratch');
const BASE = 'https://intranet.hbtn.io';

const HEADLESS = process.env.HBTN_HEADFUL ? false : true;

// True when the current URL/DOM looks like a sign-in page rather than the logged-in app.
async function isLoginPage(page) {
  if (/sign_in|\/users\/sign_in|accounts\.google\.com|\/auth\//i.test(page.url())) return true;
  return await page.locator('input[type="password"]').count().then(c => c > 0).catch(() => false);
}

// Runs fn(page, ctx) inside an authenticated session. Requires a captured session (login.js).
async function withSession(fn) {
  if (!fs.existsSync(SESSION)) {
    throw new Error('Aucune session sauvegardée. Lance d\'abord la connexion : node scripts/login.js');
  }
  const browser = await chromium.launch({ headless: HEADLESS });
  const ctx = await browser.newContext({ storageState: SESSION });
  const page = await ctx.newPage();
  try {
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(800);
    if (await isLoginPage(page)) {
      throw new Error('Session expirée. Relance la connexion : node scripts/login.js');
    }
    return await fn(page, ctx);
  } finally {
    await browser.close();
  }
}

module.exports = { withSession, isLoginPage, BASE, ROOT, SESSION, SCRATCH };
