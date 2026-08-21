// One-time interactive login capture.
// Opens a VISIBLE Chromium on the Holberton intranet; you log in via Google by hand.
// As soon as we detect the logged-in app, the session (cookies + storage) is saved to
// _session/state.json and reused headless by every scraping run — no re-login needed.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SESSION = path.join(ROOT, '_session', 'state.json');
const BASE = 'https://intranet.hbtn.io';
const TIMEOUT_MS = 8 * 60 * 1000; // 8 min to complete the manual login

function ensureDir(d) { fs.mkdirSync(d, { recursive: true }); }

// Logged in = back on the intranet host, not on a sign-in/OAuth page, no password field.
async function isLoggedIn(page) {
  const url = page.url();
  if (!url.startsWith(BASE)) return false;
  if (/sign_in|\/users\/sign_in|\/auth\//i.test(url)) return false;
  const hasPass = await page.locator('input[type="password"]').count().catch(() => 0);
  return hasPass === 0;
}

(async () => {
  const browser = await chromium.launch({ headless: false });
  const ctx = await browser.newContext();
  const page = await ctx.newPage();

  console.log('\n➜ Une fenêtre Chromium va s\'ouvrir sur l\'intranet Holberton.');
  console.log('➜ Connecte-toi via Google dans cette fenêtre.');
  console.log('➜ Dès que tu arrives sur ton dashboard, je sauvegarde la session automatiquement.\n');

  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});

  const start = Date.now();
  let ok = false;
  while (Date.now() - start < TIMEOUT_MS) {
    if (await isLoggedIn(page).catch(() => false)) {
      // Confirm it's stable (avoid catching a transient redirect mid-OAuth).
      await page.waitForTimeout(2500);
      if (await isLoggedIn(page).catch(() => false)) { ok = true; break; }
    }
    await page.waitForTimeout(2000);
  }

  if (!ok) {
    console.error('\n✗ Connexion non détectée dans le temps imparti. Relance `node scripts/login.js`.');
    await browser.close();
    process.exit(1);
  }

  ensureDir(path.dirname(SESSION));
  await ctx.storageState({ path: SESSION });
  console.log('\n✓ Session sauvegardée →', path.relative(ROOT, SESSION));
  console.log('  URL de confirmation :', page.url());
  console.log('  Tu peux fermer la fenêtre. Le scraping tournera désormais sans reconnexion.');
  await browser.close();
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
