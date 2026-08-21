// Builds a navigable static site from the archive: index by language → chapters, each chapter
// page showing the Énoncé (README.md) and the Cours (COURS.md) as tabs. Output in _site/.
// Serve with:  cd _site && python3 -m http.server 8000 --bind 127.0.0.1
const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const { ROOT, SCRATCH } = require('./session');
const { ORDER } = require('./taxonomy');

const PLAN = JSON.parse(fs.readFileSync(path.join(SCRATCH, 'plan.json'), 'utf8'));
const SITE = path.join(ROOT, '_site');

marked.setOptions({ mangle: false, headerIds: true, breaks: false });

function ensureDir(d) { fs.mkdirSync(d, { recursive: true }); }
function esc(s) { return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function copyDir(src, dst) {
  if (!fs.existsSync(src)) return;
  ensureDir(dst);
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}
function mdFile(p) { return fs.existsSync(p) ? marked.parse(fs.readFileSync(p, 'utf8')) : null; }

// Group plan chapters by bucket, preserving ORDER.
const byBucket = {};
for (const p of PLAN) (byBucket[p.bucket] ||= []).push(p);
for (const b of Object.keys(byBucket)) byBucket[b].sort((a, z) => a.chapter - z.chapter);
const buckets = [...ORDER.filter(b => byBucket[b]), ...Object.keys(byBucket).filter(b => !ORDER.includes(b))];

// Sidebar HTML (root-relative links, so it works from any page served at _site/ root).
function sidebar(activeId) {
  let html = '<nav class="side"><a class="brand" href="/index.html">📚 Holberton — Révision</a>';
  for (const b of buckets) {
    const chapters = byBucket[b];
    html += `<details${chapters.some(c => c.id === activeId) ? ' open' : ''}><summary>${esc(b)} <span class="cnt">${chapters.length}</span></summary><ul>`;
    for (const c of chapters) {
      const cls = c.id === activeId ? ' class="active"' : '';
      html += `<li${cls}><a href="/ch/${c.id}/index.html">${String(c.chapter).padStart(2, '0')} · ${esc(c.name)}</a></li>`;
    }
    html += '</ul></details>';
  }
  return html + '</nav>';
}

const STYLE = `
:root{--bg:#0d1117;--panel:#161b22;--border:#30363d;--fg:#e6edf3;--muted:#8b949e;--accent:#58a6ff;--accent2:#3fb950;--side:320px}
*{box-sizing:border-box}html,body{margin:0}
body{background:var(--bg);color:var(--fg);font:15px/1.6 -apple-system,Segoe UI,Roboto,sans-serif;display:flex}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
.side{width:var(--side);min-width:var(--side);height:100vh;overflow:auto;background:var(--panel);border-right:1px solid var(--border);padding:16px;transition:transform .22s ease}
.brand{display:block;font-weight:700;font-size:17px;margin-bottom:16px;color:var(--fg)}
.side details{margin-bottom:6px}.side summary{cursor:pointer;padding:6px 8px;border-radius:6px;font-weight:600;list-style:none}
.side summary:hover{background:#21262d}.side summary::-webkit-details-marker{display:none}
.side .cnt{color:var(--muted);font-weight:400;font-size:12px;float:right}
.side ul{list-style:none;margin:4px 0 8px;padding:0 0 0 8px}
.side li a{display:block;padding:4px 8px;border-radius:5px;color:var(--muted);font-size:13px}
.side li a:hover{background:#21262d;color:var(--fg);text-decoration:none}
.side li.active a{background:#1f6feb33;color:var(--fg)}
.main{flex:1;min-width:0;height:100vh;overflow:auto;padding:32px 40px}
.wrap{max-width:1040px;margin:0 auto}
.topbar{display:none}
.tabs{display:flex;gap:8px;margin-bottom:20px;border-bottom:1px solid var(--border);position:sticky;top:0;background:var(--bg);padding-top:4px;z-index:5}
.tab{padding:10px 18px;cursor:pointer;border:none;background:none;color:var(--muted);font-size:15px;font-weight:600;border-bottom:2px solid transparent}
.tab.on{color:var(--fg);border-bottom-color:var(--accent)}
.doc{display:none}.doc.on{display:block}
.doc h1{font-size:26px;border-bottom:1px solid var(--border);padding-bottom:10px}
.doc h2{font-size:21px;margin-top:28px;border-bottom:1px solid var(--border);padding-bottom:6px}
.doc h3{font-size:17px;margin-top:22px}
.doc code{background:#6e768166;padding:.15em .4em;border-radius:4px;font-size:.9em;overflow-wrap:anywhere}
.doc pre{background:#010409;border:1px solid var(--border);border-radius:8px;padding:14px;overflow:auto}
.doc pre code{background:none;padding:0;overflow-wrap:normal}
.doc table{border-collapse:collapse;margin:14px 0;max-width:100%;display:block;overflow-x:auto}
.doc th,.doc td{border:1px solid var(--border);padding:6px 12px}.doc th{background:var(--panel)}
.doc img{max-width:100%;height:auto;border-radius:8px}
.doc blockquote{border-left:3px solid var(--accent);margin:14px 0;padding:2px 16px;color:var(--muted)}
.crumb{color:var(--muted);font-size:13px;margin-bottom:12px}
.home h1{font-size:30px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;margin-top:20px}
.card{background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:16px}
.card h3{margin:0 0 6px}.card .n{color:var(--accent2);font-weight:700}
.overlay{display:none;position:fixed;inset:0;background:#0008;z-index:15}
.burger{background:var(--panel);border:1px solid var(--border);color:var(--fg);font-size:20px;border-radius:8px;width:40px;height:40px;cursor:pointer;line-height:1}
/* ---- Responsive : tiroir sous 900px ---- */
@media (max-width:900px){
  body{display:block}
  .topbar{display:flex;align-items:center;gap:12px;position:sticky;top:0;z-index:16;background:var(--bg);border-bottom:1px solid var(--border);padding:10px 14px}
  .topbar .t{font-weight:700}
  .side{position:fixed;top:0;left:0;bottom:0;z-index:20;transform:translateX(-100%);box-shadow:2px 0 16px #0006}
  .side.open{transform:none}
  .overlay.show{display:block}
  .main{height:auto;padding:18px 16px}
}
@media (max-width:520px){ .main{padding:14px 12px} .doc h1{font-size:22px} }
`;

function page(title, activeId, bodyHtml) {
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>${STYLE}</style></head><body>
${sidebar(activeId)}
<div class="overlay" id="ov"></div>
<main class="main">
  <div class="topbar"><button class="burger" id="bg" aria-label="Menu">☰</button><span class="t">📚 Holberton</span></div>
  <div class="wrap">${bodyHtml}</div>
</main>
<script>
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.remove('on'));
  document.querySelectorAll('.doc').forEach(x=>x.classList.remove('on'));
  t.classList.add('on');document.getElementById(t.dataset.t).classList.add('on');
});
var side=document.querySelector('.side'),ov=document.getElementById('ov'),bg=document.getElementById('bg');
function toggle(open){side.classList.toggle('open',open);ov.classList.toggle('show',open);}
if(bg)bg.onclick=()=>toggle(!side.classList.contains('open'));
if(ov)ov.onclick=()=>toggle(false);
document.querySelectorAll('.side a').forEach(a=>a.addEventListener('click',()=>toggle(false)));
</script></body></html>`;
}

// Build.
if (fs.existsSync(SITE)) fs.rmSync(SITE, { recursive: true, force: true });
ensureDir(SITE);

let built = 0, withCours = 0;
for (const c of PLAN) {
  const dir = path.join(ROOT, c.dir);
  const enonce = mdFile(path.join(dir, 'README.md'));
  const cours = mdFile(path.join(dir, 'COURS.md'));
  if (cours) withCours++;
  const outDir = path.join(SITE, 'ch', String(c.id));
  ensureDir(outDir);
  copyDir(path.join(dir, 'assets'), path.join(outDir, 'assets'));

  const crumb = `<div class="crumb">${esc(c.bucket)} · ${esc(c.curriculum)}${c.isOptional ? ' · optionnel' : ''}</div>`;
  const tabs = `<div class="tabs">
    <button class="tab on" data-t="cours">📘 Cours</button>
    <button class="tab" data-t="enonce">📄 Énoncé</button></div>`;
  const body = `${crumb}<h1 style="margin-top:0">${esc(c.name)}</h1>${tabs}
    <div id="cours" class="doc on">${cours || '<p><em>Pas de cours pour ce chapitre.</em></p>'}</div>
    <div id="enonce" class="doc">${enonce || '<p><em>Énoncé non disponible (projet verrouillé).</em></p>'}</div>`;
  fs.writeFileSync(path.join(outDir, 'index.html'), page(`${c.name} — Holberton`, c.id, body));
  built++;
}

// Home page.
const total = PLAN.length;
let home = `<div class="home"><h1>📚 Archive de révision Holberton</h1>
  <p style="color:var(--muted)">${total} chapitres · ${withCours} cours · ${buckets.length} langages/filières. Choisis un langage dans la barre, ou une carte ci-dessous.</p>
  <div class="grid">`;
for (const b of buckets) {
  const first = byBucket[b][0];
  home += `<a class="card" href="/ch/${first.id}/index.html"><h3>${esc(b)}</h3><span class="n">${byBucket[b].length}</span> chapitres</a>`;
}
home += '</div></div>';
fs.writeFileSync(path.join(SITE, 'index.html'), page('Archive Holberton', null, home));

console.log(`✓ Site généré dans _site/ : ${built} chapitres (${withCours} avec cours).`);
console.log('  Servir : cd _site && python3 -m http.server 8000 --bind 127.0.0.1  → http://localhost:8000');
