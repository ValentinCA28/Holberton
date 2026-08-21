# Holberton — Archive de révision

Copie **hors-ligne et navigable** des projets suivis sur l'intranet Holberton
(`intranet.hbtn.io`) : pour chaque chapitre, l'**énoncé** (avec les tâches et les
solutions), un **cours pédagogique** rédigé pour la révision, et un **site local**
pour tout parcourir confortablement.

> ⚠️ **Usage strictement personnel.** Le contenu reste la propriété de Holberton.
> Cette archive sert uniquement à la révision de ses propres projets — **aucune
> redistribution**. Le dépôt est **privé**.

## Organisation

Les projets sont rangés **par langage / technologie**, puis un sous-dossier par
**chapitre** (= projet), numéroté dans l'ordre du cursus :

```
<Langage>/
└── NN - <Nom du projet>/
    ├── README.md        ← énoncé + toutes les tâches (Markdown pristine) + solutions collées
    ├── COURS.md         ← cours de révision : à retenir · commandes · règles/linter · ressources
    ├── _snapshot.html   ← copie fidèle de la page intranet
    └── assets/          ← images du projet, en local
```

Dossiers : `Shell`, `C`, `Python`, `Databases-SQL`, `JavaScript`, `Web-HTML-CSS`,
`Java`, `Project-HBnB`, `DevOps-Systems`, `Cyber`, `RNCP`, `Tooling-Misc`.
_(Le reste du non-technique — CareerCraft / Portfolio / IBM — est exclu, voir `EXCLUDE` dans `scripts/build-plan.js`.)_

## 🚀 Consulter l'archive (site local)

Le plus confortable pour réviser : un petit site (sidebar par langage → chapitres,
onglets **Cours / Énoncé**, responsive).

```bash
# 1. Générer le site (dans _site/)
node scripts/build-site.js

# 2. Le servir en local
cd _site && python3 -m http.server 8000 --bind 127.0.0.1
```

👉 Ouvrir **http://localhost:8000**

> Alternative sans site : les `.md` se lisent directement (GitHub, VS Code *Preview*,
> Obsidian). Les `_snapshot.html` s'ouvrent dans un navigateur pour un rendu identique
> à l'intranet.

## Prérequis

- Node.js 18+
- `npm install` (Playwright, Turndown, marked)
- `npx playwright install chromium`
- Python 3 (pour servir le site)

## (Ré)archiver depuis l'intranet

```bash
# 1. Connexion (une fois — ouvre un navigateur, connecte-toi via Google)
node scripts/login.js

# 2. Cartographier la structure et construire le plan
node scripts/enumerate.js      # → scratch/inventory.json
node scripts/build-plan.js     # → scratch/plan.json (classe par langage, numérote)

# 3. Archiver un langage entier, ou un seul projet
node scripts/archive.js Python
node scripts/archive.js --project 2170
node scripts/archive.js --list          # lister les buckets

# 4. Post-traitements
node scripts/resolve-links.js  # /rltoken/… → vraies URLs de ressources
node scripts/pair-solutions.js # colle le code des repos locaux sous chaque tâche

# 5. Régénérer le site
node scripts/build-site.js
```

Réarchivage parallèle (4 langages à la fois) :

```bash
node scripts/archive.js --list | cut -f1 \
  | xargs -I{} -P4 bash -c 'node scripts/archive.js "{}" > "scratch/logs/{}.log" 2>&1'
```

## Outils de progression (quiz & corrections)

Pilotage de la validation officielle et des quiz d'un projet :

```bash
# Lire un quiz (questions + options + identifiants de réponse)
node scripts/quiz-read.js <projectId>

# Soumettre des réponses (les checkboxes sont remises à zéro avant ; --delay optionnel)
node scripts/quiz-submit.js <projectId> <aid1,aid2,...> [--delay=60]

# Lancer la correction officielle de toutes les tâches (dans l'ordre, 60 s entre chaque)
node scripts/correct-project.js <projectId>
```

## Comment ça marche (résumé technique)

L'intranet est une app rendue côté serveur ; le contenu des projets est du Markdown
embarqué dans la page (`<script class="…-markdown-data">`), extrait tel quel → Markdown
**sans perte**. La navigation curriculums → projets se fait via les onglets React de
l'accueil. **Auth** : Google OAuth, connexion manuelle une fois (`login.js`), session
sauvegardée dans `_session/state.json` et réutilisée headless. Les projets **verrouillés**
(quiz/prérequis non faits) ne sont pas accessibles : leur énoncé n'est archivable qu'une
fois débloqués.

## Fichiers d'outillage

```
scripts/
├── session.js         # session authentifiée réutilisable (warm start)
├── login.js           # capture interactive de la session (Google OAuth)
├── enumerate.js       # cartographie curriculums → projets
├── taxonomy.js        # classement par langage + noms de dossiers
├── build-plan.js      # inventaire → plan d'archivage numéroté
├── archive.js         # archivage d'un langage / d'un projet
├── resolve-links.js   # résolution des liens /rltoken/ vers les vraies URLs
├── pair-solutions.js  # colle le code des repos locaux sous chaque tâche
├── build-site.js      # génère le site navigable (_site/)
├── quiz-read.js       # lecture d'un quiz
├── quiz-submit.js     # soumission d'un quiz
└── correct-project.js # correction officielle des tâches d'un projet
```

> Non versionnés (voir `.gitignore`) : `_session/` (secrets), `node_modules/`,
> `scratch/` (inventaire, plan, logs, captures) et `_site/` (régénérable).
