// Resolves Holberton /rltoken/ redirect links inside every archived README.md to their real
// destination URL, so the archive's resource links work offline. Cached + idempotent
// (a README with no rltoken links is left untouched). Requires an authenticated session.
const fs = require('fs');
const path = require('path');
const { withSession, BASE, ROOT, SCRATCH } = require('./session');

const CACHE_FILE = path.join(SCRATCH, 'rltoken-cache.json');
const RLTOKEN = /https:\/\/intranet\.hbtn\.io\/rltoken\/[A-Za-z0-9_-]+/g;

function walkReadmes(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === 'scratch' || e.name === '_session' || e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkReadmes(p, acc);
    else if (e.name === 'README.md') acc.push(p);
  }
  return acc;
}

// Follow up to 5 redirect hops; return the first URL that leaves the intranet (the real target).
async function resolveOne(page, url) {
  let cur = url;
  for (let i = 0; i < 5; i++) {
    let resp;
    try { resp = await page.request.get(cur, { maxRedirects: 0, timeout: 30000 }); }
    catch { return null; }
    const status = resp.status();
    if (status < 300 || status >= 400) return cur.startsWith(BASE) ? null : cur; // no more redirects
    let loc = resp.headers()['location'];
    if (!loc) return null;
    if (loc.startsWith('/')) loc = BASE + loc;
    if (!loc.startsWith(BASE)) return loc;   // left the intranet → real destination
    cur = loc;                               // still on intranet, keep following
  }
  return cur.startsWith(BASE) ? null : cur;
}

(async () => {
  const readmes = walkReadmes(ROOT);
  const cache = fs.existsSync(CACHE_FILE) ? JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')) : {};

  // Collect all unique rltoken URLs across the archive.
  const all = new Set();
  const perFile = new Map();
  for (const f of readmes) {
    const txt = fs.readFileSync(f, 'utf8');
    const found = txt.match(RLTOKEN) || [];
    if (found.length) { perFile.set(f, txt); found.forEach(u => all.add(u)); }
  }
  const todo = [...all].filter(u => !(u in cache));
  console.log(`${readmes.length} README · ${all.size} rltoken uniques · ${todo.length} à résoudre (reste en cache).`);

  await withSession(async (page) => {
    let done = 0;
    for (const url of todo) {
      cache[url] = await resolveOne(page, url);
      if (++done % 25 === 0) {
        fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2));
        console.log(`  résolus ${done}/${todo.length}`);
      }
    }
  });
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2));

  // Rewrite each README, replacing resolved rltokens; keep unresolved ones as-is.
  let filesChanged = 0, linksRewritten = 0, unresolved = 0;
  for (const [f, txt] of perFile) {
    let out = txt;
    for (const url of new Set(txt.match(RLTOKEN) || [])) {
      const dest = cache[url];
      if (dest) { out = out.split(url).join(dest); linksRewritten += (txt.split(url).length - 1); }
      else unresolved++;
    }
    if (out !== txt) { fs.writeFileSync(f, out); filesChanged++; }
  }
  console.log(`\n✓ ${linksRewritten} liens réécrits dans ${filesChanged} fichiers. ${unresolved} rltoken non résolus (laissés tels quels).`);
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
