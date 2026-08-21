// Maps a project name to a language/technology folder, and builds filesystem-safe names.
// One place so the classifier stays consistent across enumeration, planning and archiving.

const ORDER = [
  'Shell', 'C', 'Python', 'Databases-SQL', 'JavaScript', 'Web-HTML-CSS',
  'Java', 'Project-HBnB', 'DevOps-Systems', 'Cyber', 'RNCP', 'Career-Soft-skills', 'Tooling-Misc',
];

function bucket(name) {
  const n = (name || '').toLowerCase();
  if (/^shell[ ,]/.test(n)) return 'Shell';
  if (/^c\s*[-–]/.test(n)) return 'C';
  if (/^python\s*[-–]/.test(n) || n === 'restful api') return 'Python';
  if (/^sql\s*[-–]/.test(n) || n === 'nosql') return 'Databases-SQL';
  if (/^javascript/.test(n) || /^es6/.test(n) || /^nodejs/.test(n) || n === 'typescript') return 'JavaScript';
  if (/^advanced (html|css)/.test(n)) return 'Web-HTML-CSS';
  if (/^java\b/.test(n) || /microservice/.test(n) || /design pattern/.test(n) || /spring/.test(n)
      || /jdbc/.test(n) || /junit/.test(n) || /clean code/.test(n) || /software testing/.test(n)) return 'Java';
  if (/^hbnb/.test(n)) return 'Project-HBnB';
  if (/reconnaissance|owasp|pentest|vulnerability|retesting|kickstart student/.test(n)) return 'Cyber';
  if (/^rncp/.test(n)) return 'RNCP';
  if (/^careercraft/.test(n) || /^portfolio project/.test(n) || /^ibm/.test(n)
      || n === 'professional social presence') return 'Career-Soft-skills';
  if (/docker|networking basics|web infrastructure|what happens when you type|pagination/.test(n)) return 'DevOps-Systems';
  if (/emacs|vi$|visual studio code|^git\s*[-–]|chatgpt|fix my code/.test(n)) return 'Tooling-Misc';
  return 'Uncategorized';
}

// Filesystem-safe folder/file name that stays human-readable (keeps spaces, drops path-hostile chars).
function slug(name) {
  return (name || '')
    .replace(/[\/\\]/g, '-')       // path separators
    .replace(/[<>:"|?*]/g, '')     // Windows-forbidden chars (archive may sync to Windows/Drive)
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.\s]+$/, '');        // no trailing dot/space
}

module.exports = { bucket, slug, ORDER };
