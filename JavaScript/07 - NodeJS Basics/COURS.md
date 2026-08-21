# Cours — NodeJS Basics

Ce chapitre est une porte d'entrée dans le développement **back-end en JavaScript**. On y apprend à exécuter du JS hors du navigateur avec **Node.js**, à lire des fichiers, à récupérer les arguments de la ligne de commande, puis à construire des serveurs HTTP — d'abord « à la main » avec le module `http`, ensuite proprement avec **Express** et une architecture en modules (routes / controllers / utils). En chemin on croise les modules CommonJS vs ES6, Babel, Mocha/Jest et Nodemon.

---

## À retenir

### Qu'est-ce que Node.js ?

Node.js est un **runtime JavaScript** : il embarque le moteur V8 (celui de Chrome) et l'expose côté serveur, avec en plus un ensemble d'API système (fichiers, réseau, processus) que le navigateur n'a pas. Concrètement, un fichier `.js` peut être exécuté directement depuis un terminal :

```bash
node 0-main.js
```

Point mental important : Node est **mono-thread** et **non bloquant**. Il n'attend pas qu'une lecture de fichier ou une requête réseau se termine avant de continuer ; il enregistre une *callback* et passe à la suite. C'est le rôle de la **event loop**. D'où l'importance de la distinction synchrone / asynchrone (voir plus bas).

### Les modules : `require` / `module.exports` (CommonJS)

Un fichier Node est un **module** isolé. Ce qu'il veut rendre visible à l'extérieur, il l'attache à `module.exports` ; les autres fichiers le récupèrent avec `require`.

```javascript
// 0-console.js
function displayMessage(message) {
  console.log(message);
}

module.exports = displayMessage;
```

```javascript
// autre fichier
const displayMessage = require('./0-console'); // le ./ = chemin relatif
displayMessage('Hello NodeJS!');
```

- `require('express')` → cherche dans `node_modules` (dépendance installée).
- `require('./0-console')` → cherche un fichier local (le `./` est obligatoire).
- `require('fs')` / `require('http')` → **modules natifs** (built-in), fournis par Node.

Holberton impose la forme `module.exports = myFunction;` : on exporte **une seule chose** par fichier.

### `process` : dialoguer avec le système

`process` est un objet global (pas besoin de `require`) qui représente le processus Node en cours. Trois usages clés dans ce chapitre :

| Élément | Rôle |
|---|---|
| `process.argv` | tableau des arguments de la ligne de commande |
| `process.stdin` | flux d'entrée standard (ce que l'utilisateur tape) |
| `process.stdout` | flux de sortie standard (ce qu'on affiche) |
| `process.env` | variables d'environnement (`process.env.PORT`, etc.) |

**`process.argv`** contient toujours au moins deux entrées : `argv[0]` = chemin de `node`, `argv[1]` = chemin du script. Les **vrais arguments commencent à `argv[2]`**.

```bash
node 5-http.js database.csv
```
```javascript
const database = process.argv[2]; // 'database.csv'
```

**`process.stdin` / `process.stdout`** sont des *streams*. Pour du texte simple on écrit avec `process.stdout.write('...')` (contrairement à `console.log`, il **n'ajoute pas** de `\n` automatiquement, d'où les `\n` explicites). Pour lire, on écoute des événements :

```javascript
process.stdout.write('Welcome to Holberton School, what is your name?\n');

process.stdin.on('data', (data) => {
  process.stdout.write(`Your name is: ${data}`);
});

process.stdin.on('end', () => {
  process.stdout.write('This important software is now closing\n');
});
```

L'événement `data` se déclenche quand l'utilisateur saisit quelque chose ; `end` quand le flux se ferme (fin de fichier, `Ctrl+D`, ou pipe terminé comme `echo "John" | node 1-stdin.js`). Ce fonctionnement par événements est essentiel car les tests Holberton passent par un **child process** qui pipe l'entrée.

### Lire un fichier : synchrone vs asynchrone (`fs`)

Le module `fs` (file system) lit et écrit des fichiers. Il existe deux styles, et le chapitre fait exprès de montrer les deux.

**Synchrone** — `fs.readFileSync` : bloque le programme jusqu'à obtenir le contenu, et **jette** une erreur en cas d'échec (à attraper avec `try/catch`).

```javascript
const fs = require('fs');

function countStudents(path) {
  let data;
  try {
    data = fs.readFileSync(path, 'utf-8');
  } catch (error) {
    throw new Error('Cannot load the database');
  }
  // ... traitement
}
```

**Asynchrone** — `fs.readFile` : ne bloque rien, appelle une *callback* `(error, data) => { ... }` quand la lecture est finie. Ici on l'enveloppe dans une **Promise** pour un usage moderne (`.then()`/`.catch()`).

```javascript
const fs = require('fs');

function countStudents(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf-8', (error, data) => {
      if (error) {
        reject(new Error('Cannot load the database'));
        return;
      }
      // ... traitement puis resolve()
      resolve();
    });
  });
}
```

La différence se voit à l'exécution : avec l'asynchrone, le code qui suit l'appel s'exécute **avant** que la lecture soit finie. C'est pourquoi la sortie de la tâche 3 affiche `After!` en premier, puis le résultat de la lecture. C'est le comportement voulu : Node ne « gèle » pas en attendant le disque.

**Parser le CSV** (logique commune) : on découpe par lignes, on **filtre les lignes vides** (le sujet insiste : les lignes vides ne sont pas des étudiants), on retire l'en-tête avec `slice(1)`, puis on regroupe par champ (colonne `field`).

```javascript
const lines = data.split('\n').filter((line) => line.trim() !== '');
const students = lines.slice(1); // enlève l'en-tête firstname,lastname,age,field
```

### Un serveur HTTP « à la main » : module `http`

Le module natif `http` crée un serveur avec `createServer`. La callback reçoit `req` (requête) et `res` (réponse). On règle le code de statut, les en-têtes, puis on termine avec `res.end(...)`.

```javascript
const http = require('http');

const app = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello Holberton School!');
});

app.listen(1245);
module.exports = app;
```

- `res.setHeader('Content-Type', 'text/plain')` : dit au client qu'on renvoie du texte brut.
- `res.end('...')` : envoie le corps **et** clôt la réponse. Tant qu'on n'appelle pas `end`, le client attend.
- Le **routage** se fait à la main en testant `req.url` (`if (req.url === '/students')`). On voit vite que ça devient lourd — d'où Express.

### Un serveur avec Express

Express est un **framework** minimaliste qui simplifie énormément le routage et l'envoi des réponses.

```javascript
const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Hello Holberton School!');
});

app.listen(1245);
module.exports = app;
```

- `app.get(path, handler)` : déclare une route pour la méthode GET. Fini le `if (req.url === ...)`.
- `res.send(...)` : envoie la réponse (Express choisit le bon `Content-Type` et ferme tout seul).
- `res.status(200).send(...)` : chaîne le code de statut et le corps.
- Une URL non déclarée renvoie automatiquement un `404 Cannot GET /...` : Express gère le cas par défaut.

**Routes avancées — paramètres d'URL.** `:major` capture une portion variable de l'URL, disponible dans `request.params` :

```javascript
app.get('/students/:major', (req, res) => {
  const { major } = req.params; // /students/SWE → major = 'SWE'
  // ...
});
```

### Organiser un vrai serveur (tâche 8) : ES6 modules + architecture

Écrire tout dans un seul fichier ne tient pas la route. La dernière tâche découpe le serveur selon un patron classique :

```
full_server/
├── server.js                 # démarre Express, branche les routes
├── routes/
│   └── index.js              # associe chaque URL à un controller
├── controllers/
│   ├── AppController.js      # logique de la page d'accueil
│   └── StudentsController.js # logique liée aux étudiants
└── utils.js                  # readDatabase() : accès aux données
```

Cette séparation **routes / controllers / utils** est le b.a.-ba d'un back-end maintenable : chaque fichier a une responsabilité unique, on teste les controllers indépendamment, on change la source de données sans toucher aux routes.

Ici on passe aussi aux **modules ES6** (`import` / `export default`) au lieu de CommonJS :

```javascript
// utils.js
import fs from 'fs';
const readDatabase = (filePath) => new Promise((resolve, reject) => { /* ... */ });
export default readDatabase;

// routes/index.js
import { Router } from 'express';
import AppController from '../controllers/AppController';

const router = Router();
router.get('/', AppController.getHomepage);
export default router;
```

Node 20 ne comprend nativement `import`/`export` que sous conditions ; ici on s'appuie sur **Babel** (`babel-node`) pour transpiler cette syntaxe ES6 vers du code exécutable (voir plus bas). Les controllers sont des **classes avec des méthodes statiques** (`static getHomepage(request, response)`) : pas besoin d'instancier, on référence directement `AppController.getHomepage` dans les routes.

### CommonJS vs ES6 modules — le tableau de survie

| | CommonJS | ES6 modules |
|---|---|---|
| Importer | `const x = require('...')` | `import x from '...'` |
| Exporter | `module.exports = x` | `export default x` |
| Export nommé | `module.exports = { a, b }` | `export { a, b }` |
| Chargement | synchrone, à l'exécution | statique, résolu à l'avance |
| Dans ce chapitre | tâches 0 à 7 | tâche 8 (`full_server`, via Babel) |

---

## Commandes & outils

### `node`
Exécute un fichier JavaScript.
```bash
node 4-http.js              # lance le script (ici : démarre le serveur)
node 5-http.js database.csv # avec un argument → process.argv[2]
```

### `npm` (Node Package Manager)
Gère les dépendances et les scripts du projet, décrits dans `package.json`.
```bash
npm install          # installe toutes les dépendances (crée node_modules/)
npm install express  # ajoute une dépendance
npm run dev          # exécute le script "dev" défini dans package.json
npm run test         # exécute les tests
npm run full-test    # tests + lint (vérification complète Holberton)
```
Après avoir récupéré `package.json`, **ne pas oublier `npm install`** avant tout le reste.

### `curl` (pour tester un serveur)
Dans un second terminal, une fois le serveur lancé :
```bash
curl localhost:1245 && echo ""            # requête sur /
curl localhost:1245/students && echo ""   # requête sur /students
curl localhost:1245/students/SWE -vvv     # -vvv = mode verbeux (voir headers + statut)
```

### `babel-node` (Babel)
Babel **transpile** le JS moderne (ES6, `import`/`export`) vers une version comprise par l'environnement cible. `babel-node` fait tourner un fichier en le transpilant à la volée — indispensable pour `full_server` qui utilise `import`. La configuration vit dans `babel.config.js` (preset `@babel/preset-env` ciblant `node: 'current'`).

### `nodemon`
Outil de développement qui **relance automatiquement** le serveur à chaque modification d'un fichier — plus besoin de tuer/relancer `node` à la main. Combiné à `babel-node` dans le script `dev` :
```json
"dev": "nodemon --exec babel-node --presets babel-preset-env ./server.js ./database.csv"
```
Pour `full_server` lancé depuis la racine, le sujet fournit la variante `./full_server/server.js`.

---

## Règles & style (linter)

Le projet est vérifié par **ESLint**, pas par `semistandard`. La configuration est dans **`.eslintrc.js`** et repose sur le preset **`airbnb-base`** (le guide de style Airbnb, très strict : indentation 2 espaces, guillemets simples, points-virgules obligatoires, virgule finale, `const`/`let` jamais `var`, arrow functions privilégiées, etc.) plus le plugin **`plugin:jest/all`** pour les fichiers de test.

Réglages notables activés dans `.eslintrc.js` :
- `env: { browser: false, es6: true, jest: true }` — code serveur, globals ES6 et Jest reconnus.
- `no-console: 'off'` — `console.log` est **autorisé** (normal, on affiche en STDOUT).
- `no-underscore-dangle: 'off'` et `no-shadow: 'off'` — assouplissements pratiques.
- `no-restricted-syntax` interdit `LabeledStatement` et `WithStatement`.
- `babel.config.js` est exclu du linting.

**Lancer le linter :**
```bash
./node_modules/.bin/eslint 0-console.js   # un fichier
npm run lint                              # script "lint" (= eslint)
npm run check-lint                        # lint sur tous les fichiers N-*.js
```

**Tests.** Le README d'énoncé annonce **Jest** (`npm run test`, `npm run full-test`), tandis que le `package.json` fourni câble encore le script `test` sur **Mocha** (`mocha --require babel-register --exit`) avec **Chai** et **Sinon**. Dans les deux cas, le principe est le même : chaque fonction/serveur doit être **exportée** (`module.exports = ...` ou `export default ...`) pour être importée par les tests. En pratique on écrit des specs qui importent le module et vérifient son comportement (retour de fonction, réponse HTTP via `chai-http`/`request`, etc.).

```bash
npm run test        # lance la suite de tests
npm run full-test   # test + lint : la vérification exigée par Holberton
```

---

## En pratique

- **Nom de fichier exact** : `0-console.js`, `1-stdin.js`, `2-read_file.js`, etc. Un nom faux = tâche non détectée par le correcteur.
- **Toujours `module.exports`** (tâches 0-7) ou **`export default`** (tâche 8). Sans export, les tests ne peuvent rien importer.
- **`process.argv[2]`**, pas `[0]` ni `[1]` : les deux premiers slots sont le binaire `node` et le script.
- **`process.stdout.write` ≠ `console.log`** : `write` n'ajoute pas de `\n`. Mets les `\n` toi-même là où le sujet en demande.
- **Filtrer les lignes vides du CSV** : `database.csv` finit souvent par une ligne vide. Sans `.filter((l) => l.trim() !== '')`, tu comptes un étudiant fantôme et le total est faux.
- **Enlever l'en-tête** avec `.slice(1)` avant de compter : la première ligne (`firstname,lastname,...`) n'est pas un étudiant.
- **`res.end()` / `res.send()` obligatoire** : sans lui, la requête reste suspendue et `curl` semble « gelé ».
- **Erreur `Cannot load the database`** : le texte doit être **exact** (le correcteur le compare). Idem pour `Major parameter must be CS or SWE` et pour le format `Number of students in FIELD: 6. List: ...`.
- **Ordre des champs (tâche 8)** : tri **alphabétique insensible à la casse** des fields, mais les prénoms restent dans **l'ordre d'apparition** dans le fichier.
- **Récupérer le nom de la base à l'exécution** (tâche 8) : le sujet demande de relire `process.argv[2]` **dans** les méthodes du controller (au moment de l'appel), pas une seule fois au chargement — pour que les tests puissent injecter une base différente.
- **Fichiers à livrer** en plus du code : `package.json`, `babel.config.js`, `.eslintrc.js`, `database.csv`. Sans eux, ni `npm install`, ni Babel, ni le lint ne fonctionnent.
- **Tout fichier finit par une newline** et l'extension est `.js`.

---

## Ressources

Liens de l'énoncé :

- [Node JS getting started](https://nodejs.org/learn/getting-started/introduction-to-nodejs)
- [Process API doc](https://node.readthedocs.io/en/latest/api/process/)
- [Child process](https://nodejs.org/api/child_process.html)
- [Express getting started](https://expressjs.com/en/starter/installing.html)
- [Mocha documentation](https://mochajs.org/)
- [Nodemon documentation](https://github.com/remy/nodemon#nodemon)

Références complémentaires fiables :

- [Node.js — `fs` (File System) API](https://nodejs.org/api/fs.html)
- [Express — Routing guide](https://expressjs.com/en/guide/routing.html)
- [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
- [MDN — Introduction aux Promises](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Using_promises)
