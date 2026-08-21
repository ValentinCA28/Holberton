// Turns the raw inventory into an archiving plan: every project assigned to a language folder
// and a chapter number, preserving curriculum + pathway order. Writes scratch/plan.json.
const fs = require('fs');
const path = require('path');
const { bucket, slug, ORDER } = require('./taxonomy');
const { SCRATCH } = require('./session');

const inv = JSON.parse(fs.readFileSync(path.join(SCRATCH, 'inventory.json'), 'utf8'));

// Buckets we deliberately don't archive (non-technical / not wanted).
const EXCLUDE = new Set(['Career-Soft-skills']);

// Flatten, keeping curriculum order (as listed) then pathway index, so chapter numbering is stable.
const flat = [];
inv.forEach((curr, ci) => {
  curr.projects.forEach((p) => {
    flat.push({
      id: String(p.id),
      name: p.name,
      url: p.url,
      isOptional: !!p.isOptional,
      curriculum: curr.name,
      curriculumOrder: ci,
      pathwayIndex: typeof p.index === 'number' ? p.index : 0,
      bucket: bucket(p.name),
    });
  });
});

// Drop excluded buckets, then de-duplicate by project id (a project can appear in more than one
// curriculum) — keep first occurrence.
const seen = new Set();
const unique = flat
  .filter(p => !EXCLUDE.has(p.bucket))
  .filter(p => (seen.has(p.id) ? false : (seen.add(p.id), true)));

// Number chapters within each bucket, ordered by (curriculumOrder, pathwayIndex).
const byBucket = {};
for (const p of unique) (byBucket[p.bucket] ||= []).push(p);

const plan = [];
for (const b of Object.keys(byBucket)) {
  byBucket[b].sort((a, z) =>
    a.curriculumOrder - z.curriculumOrder || a.pathwayIndex - z.pathwayIndex || a.name.localeCompare(z.name));
  byBucket[b].forEach((p, i) => {
    const nn = String(i + 1).padStart(2, '0');
    const folder = `${nn} - ${slug(p.name)}`;
    plan.push({ ...p, chapter: i + 1, dir: path.join(b, folder) });
  });
}

fs.writeFileSync(path.join(SCRATCH, 'plan.json'), JSON.stringify(plan, null, 2));

const order = [...ORDER, ...Object.keys(byBucket).filter(b => !ORDER.includes(b))];
console.log(`Plan: ${plan.length} projets (${unique.length} uniques sur ${flat.length} occurrences)\n`);
for (const b of order) {
  if (byBucket[b]) console.log(`  ${b.padEnd(20)} ${String(byBucket[b].length).padStart(3)} chapitres`);
}
console.log('\n✓ scratch/plan.json écrit');
