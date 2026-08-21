# Cours — ES6 Basics

ES6 (ECMAScript 2015) est la révision qui a fait passer JavaScript d'un langage de script bricolé à un langage moderne. Ce chapitre couvre les briques du quotidien : nouvelles déclarations de variables (`const`/`let`), arrow functions, paramètres par défaut/rest/spread, template literals, raccourcis d'objets et boucles `for...of`. L'objectif : écrire un JS plus court, plus sûr et plus lisible, tout en respectant la chaîne d'outils Holberton (Babel + Jest + ESLint airbnb).

## À retenir

### 1. ES6, c'est quoi ?

ES6 = **ECMAScript 2015**, la 6e édition de la spécification que tous les moteurs JavaScript (V8 de Node/Chrome, SpiderMonkey de Firefox…) implémentent. Depuis, une nouvelle version sort chaque année (ES2016, ES2017…), mais ES6 reste la plus grosse rupture : elle a introduit la majorité de la syntaxe qu'on considère aujourd'hui comme « du JavaScript normal ».

### 2. `const` vs `let` vs `var` — la différence fondamentale

| | `var` | `let` | `const` |
|---|---|---|---|
| Portée (scope) | fonction | **bloc** `{}` | **bloc** `{}` |
| Réaffectation | oui | oui | **non** |
| Hoisting utilisable avant déclaration | oui (`undefined`) | non (TDZ) | non (TDZ) |
| Redéclaration dans le même scope | oui | non | non |

**Constante vs variable.** Une *variable* (`let`) peut recevoir une nouvelle valeur ; une *constante* (`const`) est liée une fois pour toutes. Attention au piège classique : `const` interdit la **réaffectation du binding**, pas la **mutation du contenu**. Un objet ou un tableau déclaré avec `const` reste modifiable de l'intérieur.

```javascript
const arr = [1, 2];
arr.push(3);        // OK -> [1, 2, 3] : on mute le contenu
arr = [4, 5];       // TypeError : on réaffecte le binding, interdit
```

**Bonne pratique (et esprit du chapitre) :** `const` par défaut, `let` seulement quand on doit réaffecter, `var` jamais. Un `const` documente au lecteur « cette valeur ne bougera pas ».

### 3. Block scope & hoisting

`var` ignore les accolades : une variable `var` déclarée dans un `if` ou une boucle « fuit » dans toute la fonction. C'est la source de bugs de la tâche 1 : un `var task` réassigné dans un `if` écrase le `var task` extérieur, car c'est **la même** variable.

```javascript
function demo(flag) {
  const task = false;      // scope = fonction
  if (flag) {
    const task = true;     // scope = bloc if : variable DIFFERENTE
  }
  return task;             // toujours false : le bloc ne l'a pas touché
}
```

Le **hoisting** (« remontée ») : les déclarations `var` sont remontées en haut de leur fonction et initialisées à `undefined`. `let`/`const` sont aussi remontés mais placés dans une **TDZ** (Temporal Dead Zone) : y accéder avant la ligne de déclaration lève une `ReferenceError`. C'est voulu — ça transforme un bug silencieux (`undefined`) en erreur explicite.

### 4. Arrow functions et `this`

Les arrow functions (`=>`) sont une syntaxe compacte pour les fonctions, mais avec une différence de comportement majeure : **elles n'ont pas leur propre `this`**. Une arrow function capture le `this` du contexte où elle est *définie* (lexical scoping).

Avant ES6, il fallait ruser avec `const self = this;` pour garder la référence dans un callback. Avec une arrow, `this` reste automatiquement celui de l'objet englobant :

```javascript
function Counter() {
  this.count = 0;
  // arrow : `this` = l'instance Counter, pas besoin de `self`
  this.inc = () => { this.count += 1; return this.count; };
}
```

Syntaxes possibles :

```javascript
const f1 = (a, b) => a + b;        // return implicite si une seule expression
const f2 = a => a * 2;             // 1 param : parenthèses optionnelles
const f3 = () => 42;               // 0 param : parenthèses obligatoires
const f4 = (a) => { return a; };   // corps à accolades : return explicite
const f5 = () => ({ x: 1 });       // renvoyer un objet littéral : entre ( )
```

Ne pas utiliser d'arrow pour les méthodes d'objet qui ont besoin de leur propre `this` dynamique, ni comme constructeur (`new` sur une arrow lève une erreur).

### 5. Paramètres par défaut

On peut donner une valeur par défaut à un paramètre directement dans la signature. Elle s'applique **uniquement** quand l'argument vaut `undefined` (pas `null`, pas `0`, pas `''`).

```javascript
const sum = (base, a = 89, b = 19) => base + a + b;
sum(34);        // 34 + 89 + 19 = 142
sum(34, 3);     // 34 + 3  + 19 = 56
sum(34, 3, 4);  // 34 + 3  + 4  = 41
```

Cela remplace le pattern verbeux `if (x === undefined) x = ...`. Règle : les paramètres avec défaut se placent **après** les paramètres obligatoires.

### 6. Rest parameter (`...`)

Le rest parameter rassemble un nombre variable d'arguments dans un **vrai tableau**. Il remplace l'ancien objet `arguments` (qui, lui, n'est pas un vrai tableau).

```javascript
function count(...args) {   // args est un Array
  return args.length;
}
count('a');               // 1
count('a', 'b', 3, '4');  // 4
```

Un seul rest par fonction, toujours en **dernière** position : `function f(a, b, ...others) {}`.

### 7. Spread syntax (`...`)

Même symbole `...`, sens inverse : le spread **déploie** un itérable (tableau, string, objet) en éléments individuels. Il sert à concaténer, copier, ou étaler.

```javascript
const a = ['a', 'b'];
const b = ['c', 'd'];
[...a, ...b, ...'Hi'];    // ['a','b','c','d','H','i'] : une string s'étale en caractères
const copy = [...a];      // copie superficielle (shallow) d'un tableau
const merged = { ...obj1, ...obj2 };  // fusion d'objets (les clés de droite gagnent)
```

Rest vs spread : **rest rassemble** (dans une signature de fonction), **spread éclate** (dans un appel ou un littéral).

### 8. Template literals

Chaînes délimitées par des **backticks** `` ` ``. Deux superpouvoirs :

- **Interpolation** : `${expression}` insère la valeur d'une variable ou d'une expression.
- **Multi-lignes** : les retours à la ligne réels sont conservés, sans `\n`.

```javascript
const year = 2017;
const budget = { income: '$119,868' };
const s = `As of ${year}, income was ${budget.income}.`;
```

Fini la concaténation illisible `'As of ' + year + ', income was ' + budget.income + '.'`.

### 9. Objets ES6 : shorthand, computed keys, méthodes

**Property shorthand** — quand la clé et la variable portent le même nom :

```javascript
const income = 400, gdp = 700, capita = 900;
const budget = { income, gdp, capita };  // au lieu de { income: income, ... }
```

**Computed property names** — une clé calculée dynamiquement, entre crochets, directement dans le littéral :

```javascript
const key = 'income';
const o = { [`${key}-2021`]: 2100 };  // { 'income-2021': 2100 }
```

**Method properties (méthodes concises)** — définir une fonction membre sans `: function` :

```javascript
const budget = {
  getIncomeInDollars(income) { return `$${income}`; },   // au lieu de getIncomeInDollars: function (...)
  getNumberOfDepartments() { return Object.keys(this.allEmployees).length; },
};
```

### 10. Iterators & `for...of`

Un **itérable** est un objet qu'on peut parcourir élément par élément (Array, String, Map, Set…). La boucle `for...of` parcourt directement les **valeurs**, contrairement à `for...in` qui parcourt les **clés/indices** (et remonte aussi les propriétés héritées — à éviter sur les tableaux).

```javascript
const arr = ['a', 'b', 'c'];
for (const value of arr) { /* value = 'a', puis 'b', 'c' */ }

// Besoin de l'index ET de la valeur : .entries()
for (const [idx, value] of arr.entries()) {
  arr[idx] = 'x-' + value;   // ['x-a', 'x-b', 'x-c']
}
```

Comparaison rapide :

| Boucle | Parcourt | Usage typique |
|---|---|---|
| `for...of` | les **valeurs** d'un itérable | tableaux, strings, Map/Set |
| `for...in` | les **clés** énumérables | propriétés d'un objet |
| `.entries()` | paires `[index, valeur]` | quand on a besoin des deux |

## Commandes & outils

Le chapitre s'exécute sous **Node 20.x / npm 9.x** et repose sur trois outils installés en `devDependencies` : **Babel** (transpilation), **Jest** (tests), **ESLint** (linter).

### Installation

```bash
# NodeJS 20.x
curl -sL https://deb.nodesource.com/setup_20.x -o nodesource_setup.sh
sudo bash nodesource_setup.sh
sudo apt install nodejs -y

# Dépendances du projet
npm install --save-dev jest
npm install --save-dev babel-jest @babel/core @babel/preset-env
npm install --save-dev eslint
npm install            # installe tout ce qui est listé dans package.json
```

> Ne **jamais** pousser le dossier `node_modules/` sur le dépôt (à mettre dans `.gitignore`).

### Babel — pourquoi et comment

Node comprend déjà ES6, mais pas nativement la syntaxe des **modules** `import`/`export` telle qu'utilisée ici. **Babel** transpile ce code en JavaScript exécutable par le Node courant. La config `babel.config.js` cible le Node local :

```javascript
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
  ],
};
```

`@babel/node` permet d'exécuter un fichier directement, sans étape de build manuelle.

### npm scripts (définis dans `package.json`)

```json
{
  "scripts": {
    "lint": "./node_modules/.bin/eslint",
    "check-lint": "lint [0-9]*.js",
    "dev": "npx babel-node",
    "test": "jest",
    "full-test": "./node_modules/.bin/eslint [0-9]*.js && jest"
  }
}
```

| Commande | Effet |
|---|---|
| `npm run dev 0-main.js` | exécute un fichier via `babel-node` (transpile + lance) |
| `npm test` | lance la suite de tests Jest (fichiers `*.test.js`) |
| `npm run lint` | lance ESLint |
| `npm run full-test` | lint **puis** tests — la validation complète |

### Flux d'exécution d'une tâche

```bash
$ cat 0-main.js
import { taskFirst, taskNext } from './0-constants.js';
console.log(`${taskFirst()} ${taskNext()}`);

$ npm run dev 0-main.js
I prefer const when I can. But sometimes let is okay
```

Le fichier `N-main.js` importe le module (`N-*.js`) et l'exerce ; `babel-node` transpile les deux et affiche le résultat. Chaque fonction demandée doit être **exportée** (`export` / `export default`) pour être importable et testable.

## Règles & style (linter)

Le projet impose **ESLint** avec la configuration **`airbnb-base`** plus le plugin **`jest`** (`plugin:jest/all`). C'est un style strict, plus exigeant que le `semistandard` d'autres chapitres. Le fichier `.eslintrc.js` fourni :

```javascript
module.exports = {
  env: { browser: false, es6: true, jest: true },
  extends: ['airbnb-base', 'plugin:jest/all'],
  globals: { Atomics: 'readonly', SharedArrayBuffer: 'readonly' },
  parserOptions: { ecmaVersion: 2018, sourceType: 'module' },
  plugins: ['jest'],
  rules: {
    'no-console': 'off',        // console.log autorisé
    'no-shadow': 'off',
    'no-restricted-syntax': ['error', 'LabeledStatement', 'WithStatement'],
  },
  overrides: [
    { files: ['*.js'], excludedFiles: 'babel.config.js' },
  ],
};
```

Ce que `airbnb-base` t'impose en pratique :

- **Indentation 2 espaces**, pas de tabulations.
- **Point-virgule** obligatoire en fin d'instruction.
- **Guillemets simples** `'...'` pour les strings (backticks pour les templates).
- `const`/`let` obligatoires, **`var` interdit** (`no-var`).
- Préférence pour `const`, arrow functions, et les autres formes ES6 (`prefer-const`, `prefer-arrow-callback`, `prefer-template`…).
- Pas de variables inutilisées, pas de trailing spaces, **newline finale** obligatoire.

### Lancer le linter

```bash
npm run lint 0-constants.js       # un fichier
npm run lint 0-constants.js       # via le script "lint"
npx eslint [0-9]*.js              # tous les fichiers de tâche numérotés
./node_modules/.bin/eslint 1-block-scoped.js
npm run full-test                 # lint + tests d'un coup
```

Vise **zéro erreur, zéro warning**. `no-console` étant désactivé, `console.log` dans les fichiers `main` ne pose pas de problème.

## En pratique

**Contraintes Holberton :**

- Extension **`.js`** pour tous les fichiers de code.
- Chaque fichier se termine par une **newline** (sinon ESLint et le checker râlent).
- **Toutes les fonctions doivent être exportées** (`export` nommé ou `export default`), sinon les imports des `main`/tests échouent.
- Un `README.md` à la racine du dossier est **obligatoire**.
- Nommage strict des fichiers : `0-constants.js`, `1-block-scoped.js`, `2-arrow.js`, etc. — respecter exactement le nom demandé par la tâche.

**Pièges classiques :**

- **`const` sur objet/tableau ≠ immuable** : tu peux `push` dans un tableau `const`, tu ne peux pas le réaffecter.
- **Arrow function et `this`** : ne remplace pas *toutes* les fonctions par des arrows. Une méthode qui doit accéder à `this` de l'appelant dynamique doit rester une fonction classique ou une méthode concise. Dans la tâche 2, au contraire, l'arrow est exactement ce qu'il faut pour se passer de `const self = this`.
- **Défaut déclenché par `undefined` seulement** : passer `null` n'active pas la valeur par défaut.
- **`for...in` vs `for...of`** : sur un tableau, `for...in` donne les **indices** (des strings !) et peut remonter des propriétés héritées ; utilise `for...of` pour les valeurs, `.entries()` si tu veux l'index aussi.
- **Rest toujours en dernier** : `function f(...args, last)` est une erreur de syntaxe.
- **Renvoyer un objet depuis une arrow** : `() => { x: 1 }` est interprété comme un bloc, pas un objet. Il faut parenthéser : `() => ({ x: 1 })`.
- **Espace/indentation airbnb** : beaucoup d'échecs de lint viennent d'une indentation à 4 espaces ou de tabulations ; reste à **2 espaces**.

**Réflexe de validation** avant de considérer une tâche finie :

```bash
npm run dev N-main.js     # comportement correct ?
npm run lint N-*.js       # style propre ?
```

## Ressources

- [ECMAScript 6 - ECMAScript 2015 (W3Schools)](https://www.w3schools.com/js/js_es6.asp)
- [Statements and declarations (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements)
- [Arrow functions (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [Default parameters (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)
- [Rest parameters (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters)
- [JavaScript ES6 — Iterables and Iterators (Medium)](https://medium.com/data-science/javascript-es6-iterables-and-iterators-de18b54f4d4)

**Références complémentaires fiables :**

- [Spread syntax `...` (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)
- [Template literals (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)
- [`for...of` (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)
- [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
