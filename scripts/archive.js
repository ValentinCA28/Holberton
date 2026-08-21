// Archives Holberton projects to disk: for each project, a Markdown README (intro + every task),
// a full-page HTML snapshot (fidelity), and localized content images.
//
// Usage:
//   node scripts/archive.js <Bucket>          archive all chapters of one language bucket
//   node scripts/archive.js --project <id>    archive a single project (into its planned dir)
//   node scripts/archive.js --list            list buckets from the plan
const fs = require('fs');
const path = require('path');
const TurndownService = require('turndown');
const { withSession, BASE, ROOT, SCRATCH } = require('./session');

const PLAN = JSON.parse(fs.readFileSync(path.join(SCRATCH, 'plan.json'), 'utf8'));

const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });

function ensureDir(d) { fs.mkdirSync(d, { recursive: true }); }

// Pull title / intro / tasks out of a loaded project page. Bodies come from the *pristine*
// markdown source Holberton embeds in <script class="*-markdown-data"> (JSON-encoded) — lossless.
// The per-task Repo/Directory/File block is rendered separately, so we grab it as HTML.
async function extract(page) {
  return page.evaluate(() => {
    const c = s => (s || '').trim().replace(/\s+/g, ' ');
    const parseMd = (el) => { if (!el) return ''; try { return JSON.parse(el.textContent); } catch { return ''; } };
    const title = c(document.querySelector('#project-description h1, .project-description-content h1')?.textContent
      || document.querySelector('h1')?.textContent);
    const intro = parseMd(document.querySelector('.project-markdown-data'));
    const tasks = [...document.querySelectorAll('.task-card')].map(card => {
      const heading = c(card.querySelector('.panel-heading .panel-title, .panel-heading')?.textContent).slice(0, 120);
      const md = parseMd(card.querySelector('.task-markdown-data'));
      let repoHtml = '';
      for (const li of card.querySelectorAll('.list-group-item')) {
        if (/Repo:/i.test(li.textContent)) { repoHtml = li.innerHTML; break; }
      }
      return { heading, md, repoHtml };
    });
    return { title, intro, tasks };
  });
}

// Download content images referenced in a markdown/HTML fragment into <dir>/assets and rewrite
// their URLs to relative paths. Skips UI chrome (clippy static, pathway sprites).
async function localizeImages(page, text, dir) {
  const assetsDir = path.join(dir, 'assets');
  const urls = new Set();
  for (const m of text.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)) urls.add(m[1]);      // ![alt](url)
  for (const m of text.matchAll(/<img[^>]+src="([^"]+)"/g)) urls.add(m[1]);       // <img src="url">
  let out = text, n = 0;
  for (const src of urls) {
    if (/clippy\.hbtn\.io\/static|\/assets\/pathway\//.test(src)) continue;
    const abs = src.startsWith('http') ? src : BASE + (src.startsWith('/') ? src : '/' + src);
    try {
      const resp = await page.request.get(abs, { timeout: 30000 });
      if (!resp.ok()) continue;
      const buf = await resp.body();
      const base = (path.basename(abs.split('?')[0]) || `img${n}`).replace(/[^\w.\-]/g, '_').slice(0, 80) || `img${n}`;
      let file = base, i = 1;
      while (fs.existsSync(path.join(assetsDir, file))) file = `${i++}_${base}`;
      ensureDir(assetsDir);
      fs.writeFileSync(path.join(assetsDir, file), buf);
      out = out.split(src).join(`assets/${file}`);
      n++;
    } catch { /* skip unreachable image */ }
  }
  return { text: out, count: n };
}

// Make Holberton root-relative links (e.g. /rltoken/…) absolute so they aren't dead in the archive.
// Leaves already-localized assets/ paths and external URLs untouched.
function absolutizeLinks(md) {
  return md
    .replace(/\]\((\/(?!\/)(?!assets\/)[^)\s]*)\)/g, (_, p) => `](${BASE}${p})`)
    .replace(/href="(\/(?!\/)[^"]*)"/g, (_, p) => `href="${BASE}${p}"`);
}

async function archiveProject(page, item) {
  const url = item.url || `${BASE}/projects/${item.id}`;
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(1000);

  // Task content (React) can render after load. If task cards exist, wait until their markdown
  // payloads are present before extracting — otherwise tasks get silently dropped as "empty".
  await page.waitForFunction(() => {
    const cards = document.querySelectorAll('.task-card').length;
    if (cards === 0) return true;                                   // genuinely task-less project
    return document.querySelectorAll('.task-markdown-data').length > 0;
  }, { timeout: 15000 }).catch(() => {});

  const data = await extract(page);
  const outDir = path.join(ROOT, item.dir);
  ensureDir(outDir);

  // Full-page HTML snapshot for fidelity.
  fs.writeFileSync(path.join(outDir, '_snapshot.html'), await page.content());

  // Localize images across intro + tasks (works on the raw markdown), then absolutize links.
  // Drop empty summary cards (e.g. the trailing "Tasks list" panel) that carry no statement.
  let intro = data.intro;
  let tasks = data.tasks.filter(t => (t.md && t.md.trim()) || (t.repoHtml && t.repoHtml.trim()));
  const li = await localizeImages(page, intro, outDir); intro = absolutizeLinks(li.text);
  let imgCount = li.count;
  for (const t of tasks) {
    const r = await localizeImages(page, t.md, outDir); t.md = absolutizeLinks(r.text); imgCount += r.count;
    if (t.repoHtml) t.repo = td.turndown(t.repoHtml).trim();
  }

  const parts = [];
  parts.push(`# ${data.title || item.name}\n`);
  parts.push(`> Holberton · projet #${item.id} · **${item.curriculum}**${item.isOptional ? ' · _optionnel_' : ''}  `);
  parts.push(`> ${url}\n`);
  if (intro.trim()) parts.push(intro.trim() + '\n');
  if (tasks.length) {
    parts.push('\n---\n\n## Tasks\n');
    for (const t of tasks) {
      parts.push(`### ${t.heading}\n`);
      parts.push((t.md.trim() || '_(pas d\'énoncé)_') + '\n');
      if (t.repo) parts.push(t.repo + '\n');
    }
  }
  fs.writeFileSync(path.join(outDir, 'README.md'), parts.join('\n'));

  return { title: data.title, tasks: tasks.length, images: imgCount, dir: item.dir };
}

(async () => {
  const args = process.argv.slice(2);
  if (args[0] === '--list') {
    const buckets = {};
    for (const p of PLAN) buckets[p.bucket] = (buckets[p.bucket] || 0) + 1;
    for (const [b, n] of Object.entries(buckets)) console.log(`${b}\t${n}`);
    return;
  }

  let items;
  if (args[0] === '--project') items = PLAN.filter(p => p.id === String(args[1]));
  else items = PLAN.filter(p => p.bucket === args[0]);

  if (!items.length) { console.error('Rien à archiver pour:', args.join(' ')); process.exit(1); }
  console.log(`Archivage de ${items.length} projet(s)…\n`);

  await withSession(async (page) => {
    let ok = 0, fail = 0;
    for (const item of items) {
      try {
        const r = await archiveProject(page, item);
        console.log(`  ✓ ${r.dir}  (${r.tasks} tâches, ${r.images} img)`);
        ok++;
      } catch (e) {
        console.log(`  ✗ ${item.dir} — ${e.message}`);
        fail++;
      }
    }
    console.log(`\nTerminé: ${ok} ok, ${fail} échec(s).`);
  });
})().catch(e => { console.error('ERREUR:', e.message); process.exit(1); });
