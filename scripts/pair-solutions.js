// Pairs each archived task with the user's real solution code from local repos.
// For every task that carries a Repo/Directory/File block, we locate the file(s) in the matching
// local repo and insert the code just under the task statement. Missing files (changed exercises,
// no repo — e.g. Java) get a clear marker. Idempotent: re-running won't duplicate solutions.
//
// Usage: node scripts/pair-solutions.js [Bucket]   (no arg = whole archive)
const fs = require('fs');
const path = require('path');
const { ROOT, SCRATCH } = require('./session');

const REPOS_ROOT = '/home/val9000';
const MARKER = '<!-- solution -->';

const LANG = {
  '.py': 'python', '.c': 'c', '.h': 'c', '.js': 'javascript', '.mjs': 'javascript',
  '.ts': 'typescript', '.sh': 'bash', '.sql': 'sql', '.html': 'html', '.css': 'css',
  '.java': 'java', '.json': 'json', '.md': 'markdown', '.txt': '', '.yml': 'yaml', '.yaml': 'yaml',
};

const SKIP_DIRS = new Set(['.git', 'node_modules', '__pycache__', '.vscode']);

// Recursively index a repo: basename -> [full paths]. Cached per repo.
const repoIndexCache = new Map();
function indexRepo(repoDir) {
  if (repoIndexCache.has(repoDir)) return repoIndexCache.get(repoDir);
  const idx = new Map();
  if (fs.existsSync(repoDir)) {
    const walk = (d) => {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        if (SKIP_DIRS.has(e.name)) continue;
        const p = path.join(d, e.name);
        if (e.isDirectory()) walk(p);
        else (idx.get(e.name) || idx.set(e.name, []).get(e.name)).push(p);
      }
    };
    walk(repoDir);
  }
  repoIndexCache.set(repoDir, idx);
  return idx;
}

// Locate a solution file: exact <repo>/<dir>/<file> first, else search by basename (prefer a path
// whose directory contains the Directory hint tokens). Returns absolute path or null.
function locate(repoName, dirHint, fname) {
  const repoDir = path.join(REPOS_ROOT, repoName);
  if (!fs.existsSync(repoDir)) return { path: null, reason: 'repo-absent' };
  const exact = path.join(repoDir, dirHint || '', fname);
  if (fs.existsSync(exact)) return { path: exact, reason: 'exact' };
  const idx = indexRepo(repoDir);
  const cands = idx.get(fname) || [];
  if (cands.length === 1) return { path: cands[0], reason: 'basename' };
  if (cands.length > 1 && dirHint) {
    const tokens = dirHint.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    const scored = cands
      .map(p => ({ p, s: tokens.filter(t => p.toLowerCase().includes(t)).length }))
      .sort((a, b) => b.s - a.s);
    if (scored[0].s > 0 && (scored.length === 1 || scored[0].s > scored[1].s)) return { path: scored[0].p, reason: 'dir-hint' };
  }
  return { path: null, reason: cands.length ? 'ambiguous' : 'file-absent' };
}

// Parse a task block's Repo section → { repo, dir, files[] }.
function parseRepo(block) {
  const repo = (block.match(/GitHub repository:\s*`([^`]+)`/) || [])[1];
  const dir = (block.match(/Directory:\s*`([^`]+)`/) || [])[1];
  const files = [];
  for (const m of block.matchAll(/File:\s*`([^`]+)`/g)) {
    for (const f of m[1].split(',')) { const t = f.trim(); if (t) files.push(t); }
  }
  return { repo, dir, files };
}

function fence(file, code) {
  const lang = LANG[path.extname(file).toLowerCase()] ?? '';
  const safe = code.replace(/\r\n/g, '\n');
  return `**💡 Solution — \`${file}\`**\n\n\`\`\`${lang}\n${safe.replace(/\n+$/, '')}\n\`\`\``;
}

function processReadme(file, stats) {
  let txt = fs.readFileSync(file, 'utf8');
  if (txt.includes(MARKER)) { stats.skipped++; return; }        // already paired
  const idx = txt.indexOf('\n## Tasks');
  if (idx === -1) { stats.noTasks++; return; }

  const head = txt.slice(0, idx);
  const tasksPart = txt.slice(idx);
  // Split into task chunks on '### ' headings.
  const chunks = tasksPart.split(/(?=^### )/m);
  const out = chunks.map(chunk => {
    if (!chunk.startsWith('### ')) return chunk;
    const { repo, dir, files } = parseRepo(chunk);
    if (!repo || !files.length) { stats.noRepo++; return chunk; }
    const blocks = [];
    for (const f of files) {
      const r = locate(repo, dir, f);
      if (r.path) {
        try {
          const code = fs.readFileSync(r.path, 'utf8');
          blocks.push(fence(f, code));
          stats.matched++;
        } catch { blocks.push(`**⚠️ Solution \`${f}\`** — lecture impossible.`); stats.error++; }
      } else {
        blocks.push(`**⚠️ Solution \`${f}\` introuvable** _(repo \`${repo}\`, ${r.reason} — l'exercice a peut-être changé)._`);
        stats.unmatched.push({ file: path.relative(ROOT, file), repo, dir, f, reason: r.reason });
      }
    }
    return chunk.replace(/\s*$/, '') + '\n\n' + blocks.join('\n\n') + '\n';
  });

  fs.writeFileSync(file, head + out.join('') + `\n${MARKER}\n`);
  stats.files++;
}

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'scratch', '_session', '.git'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (e.name === 'README.md' && p !== path.join(ROOT, 'README.md')) acc.push(p);
  }
  return acc;
}

const bucketArg = process.argv[2];
let readmes = walk(ROOT);
if (bucketArg) readmes = readmes.filter(f => path.relative(ROOT, f).startsWith(bucketArg + path.sep));

const stats = { files: 0, matched: 0, skipped: 0, noTasks: 0, noRepo: 0, error: 0, unmatched: [] };
for (const f of readmes) processReadme(f, stats);

fs.mkdirSync(SCRATCH, { recursive: true });
fs.writeFileSync(path.join(SCRATCH, 'pairing-report.json'), JSON.stringify(stats.unmatched, null, 2));
console.log(`Fichiers traités: ${stats.files} (${stats.skipped} déjà appariés, ${stats.noTasks} sans tâches)`);
console.log(`Solutions collées: ${stats.matched} · introuvables: ${stats.unmatched.length} · erreurs: ${stats.error}`);
console.log(`Détail des introuvables → scratch/pairing-report.json`);
