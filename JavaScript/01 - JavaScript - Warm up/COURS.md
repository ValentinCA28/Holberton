# Cours — JavaScript - Warm up

Premier contact avec JavaScript côté **scripting** (et non navigateur). On y apprend à écrire, rendre exécutable et lancer un script `node` : variables et constantes, types, conditions, boucles, fonctions (dont la récursivité), manipulation d'arguments de ligne de commande, objets et import de modules. C'est l'équivalent JS du « warm up » Python : les briques de base du langage.

## À retenir

### Pourquoi JavaScript en scripting
JavaScript n'est pas réservé au navigateur. Avec **Node.js**, un script `.js` s'exécute directement dans le terminal, exactement comme un script Python ou Shell. On garde donc les réflexes du scripting (arguments, boucles, sorties standard) mais avec la syntaxe JS.

### Variables et constantes : `var`, `let`, `const`
Trois façons de déclarer une variable, mais **deux à utiliser** aujourd'hui :

| Mot-clé | Portée (scope) | Réassignable ? | À utiliser ? |
|---------|----------------|----------------|--------------|
| `var`   | fonction (function-scoped) | oui | Non — interdit dans ce projet |
| `let`   | bloc (`{ }`, block-scoped) | oui | Oui, quand la valeur change |
| `const` | bloc (block-scoped) | non (rebind interdit) | Oui, par défaut |

Le *pourquoi* : `var` « fuit » hors des blocs `if`/`for` et remonte en haut de la fonction (hoisting), source de bugs. `let` et `const` restent confinés à leur bloc `{ }`, ce qui rend le code prévisible. **Réflexe** : commencer par `const`, passer à `let` seulement si on doit réassigner. Ici `var` est **interdit** dans toutes les tâches.

Note : `const` empêche de **réassigner** la variable, pas de **muter** le contenu. Un `const myObject = {...}` interdit `myObject = autreChose`, mais autorise `myObject.value = 89` (tâche 12).

### Les types de données
JavaScript a des types **primitifs** — `number` (un seul type pour entiers et flottants), `string`, `boolean`, `undefined`, `null`, `symbol`, `bigint` — et le type **object** (qui englobe les tableaux `Array` et les fonctions). Deux valeurs « vides » à distinguer :
- `undefined` : la variable existe mais n'a pas de valeur (ex. `process.argv[2]` quand aucun argument n'est passé).
- `NaN` (*Not a Number*) : un `number` invalide, résultat d'une conversion ratée (`parseInt('School')`). On le teste **uniquement** avec `isNaN(x)` car `NaN !== NaN`.

### Conditions : `if` / `else if` / `else`
Structure classique. Deux points de vigilance JS :
- Utiliser `===` (égalité **stricte**, sans conversion de type) plutôt que `==`. `0 == '0'` est `true`, `0 === '0'` est `false`.
- Une valeur peut être *truthy* ou *falsy*. Sont *falsy* : `false`, `0`, `''`, `null`, `undefined`, `NaN`. Tout le reste est *truthy*.

### Boucles et `break` / `continue`
- `for (let i = 0; i < n; i++) { ... }` : la boucle de comptage standard.
- `while (condition) { ... }` : tant que la condition est vraie.
- `break` interrompt la boucle entièrement ; `continue` saute à l'itération suivante.

Une boucle remplace avantageusement des lignes répétées (tâche 6 : un tableau + une boucle au lieu de trois `console.log`).

### Fonctions et valeur de retour
Une fonction encapsule un traitement réutilisable :
```javascript
function add (a, b) {
  return a + b;
}
```
Point clé du chapitre : **une fonction sans `return` renvoie `undefined`**. Le `return` sort immédiatement de la fonction et fournit la valeur au code appelant.

**Récursivité** (tâche 10) : une fonction qui s'appelle elle-même. Il faut toujours un **cas de base** qui arrête la descente, sinon récursion infinie. Pour la factorielle : `factorial(n) = n * factorial(n - 1)`, avec cas de base `n <= 1` (et `NaN`) qui renvoie `1`.

### Scope (portée) des variables
Le *scope* est la zone du code où une variable est visible. Avec `let`/`const`, c'est le bloc `{ }` où elle est déclarée : une variable définie dans un `for` n'existe pas en dehors. Une variable déclarée au niveau du fichier est visible partout dans le fichier (scope de module).

### Objets (dictionnaires) et tableaux
Un objet est un ensemble de paires **clé : valeur**, l'équivalent du dictionnaire Python :
```javascript
const myObject = { type: 'object', value: 12 };
myObject.value = 89;        // accès/mutation par point
myObject['value'] = 89;     // ou par crochets
```
Un tableau est une liste ordonnée : `const langs = ['C', 'Python', 'JS'];`, indexée à partir de `0`, avec `.length` pour la taille.

### Importer un fichier (modules)
Node utilise le système **CommonJS**. Un fichier expose ce qu'il veut via `module.exports`, un autre le récupère avec `require` :
```javascript
// 13-add.js  — le module exporte
exports.add = function (a, b) {
  return a + b;
};

// 13-main.js — le consommateur importe
const add = require('./13-add').add;
console.log(add(3, 5));   // 8
```
Ce qui n'est **pas** exporté reste privé au fichier : c'est ainsi qu'on découpe un programme en modules réutilisables.

## Commandes & outils

### Le shebang et l'exécution
La première ligne de **chaque** fichier doit être exactement :
```javascript
#!/usr/bin/node
```
Ce *shebang* indique au système quel interpréteur utiliser. Combiné au droit d'exécution, il permet de lancer le script comme un binaire :
```bash
$ chmod +x 0-javascript_is_amazing.js   # rendre exécutable (une fois)
$ ./0-javascript_is_amazing.js          # lancer via le shebang
JavaScript is amazing
$ node 0-javascript_is_amazing.js       # ou explicitement via node
JavaScript is amazing
```

### Afficher : `console.log`
Toutes les sorties passent par `console.log(...)`. Il concatène/formate et ajoute un saut de ligne :
```javascript
console.log('C is fun');
console.log(process.argv[2] + ' is ' + process.argv[3]);  // concaténation
console.log(myObject);   // affiche { type: 'object', value: 89 }
```

### Les arguments : `process.argv`
`process.argv` est un tableau. Ses deux premiers éléments sont **fixes** :
- `process.argv[0]` → le chemin de `node`
- `process.argv[1]` → le chemin du script
- `process.argv[2]`, `[3]`, ... → les **vrais** arguments passés

Donc le nombre d'arguments utilisateur = `process.argv.length - 2`, et le premier argument utile est `process.argv[2]`. Un indice absent vaut `undefined`.
```javascript
const argc = process.argv.length - 2;      // nombre d'arguments
const first = process.argv[2];             // premier argument (ou undefined)
const rest = process.argv.slice(2);        // tableau de tous les arguments
```

### Convertir en entier : `parseInt` et `isNaN`
```javascript
const num = parseInt(process.argv[2]);   // '89.89' -> 89 ; 'School' -> NaN
if (isNaN(num)) {
  console.log('Not a number');
} else {
  console.log('My number: ' + num);
}
```
`parseInt` lit les chiffres du début et s'arrête au premier caractère non numérique (`'89.89'` donne `89`). Si rien n'est convertible, il renvoie `NaN`, qu'on teste avec `isNaN`. Pour convertir tout un tableau, `process.argv.slice(2).map(Number)`.

### Répéter une chaîne : `String.prototype.repeat`
Pratique pour le carré (tâche 8) : `'X'.repeat(4)` produit `'XXXX'`.

### Trier un tableau : `Array.prototype.sort`
`sort` trie par défaut en **ordre alphabétique** (les nombres sont convertis en chaînes !). Pour un tri numérique, fournir un comparateur :
```javascript
args.sort((a, b) => b - a);   // ordre décroissant ; args[1] = 2e plus grand
```

## Règles & style (linter)

Ce projet impose **`semistandard`** (version 16.x.x) : c'est le style [Standard JS](https://standardjs.com/rules.html) **avec les points-virgules obligatoires** (le « semi » de semistandard). En complément, Node 14.x sur Ubuntu 20.04.

Règles marquantes de ce style :
- **Point-virgule `;`** obligatoire en fin d'instruction.
- Indentation **2 espaces**, jamais de tabulation.
- **Guillemets simples** `'...'` pour les chaînes.
- Un **espace après le nom de fonction** dans les déclarations : `function add (a, b) {` (particularité de Standard).
- Pas de variables inutilisées, pas de `var`.
- Fichiers terminés par une **ligne vide** (newline final).

### Lancer le linter
```bash
# installation globale (indiquée dans le README)
$ sudo npm install semistandard --global
$ semistandard ./0-javascript_is_amazing.js   # aucune sortie = conforme

# alternative sans installation globale
$ npx semistandard 0-javascript_is_amazing.js

# via un script npm (si un package.json définit "lint": "semistandard")
$ npm run lint
```
Une sortie **vide** signifie « conforme ». Sinon, `semistandard` liste fichier:ligne:colonne et la règle violée. Beaucoup d'erreurs se corrigent automatiquement avec `npx semistandard --fix`.

Le fichier de config `.eslintrc` : `semistandard` embarque sa propre configuration ESLint, il n'y a donc **rien à écrire** ici. Si tu utilises ESLint directement, l'équivalent serait un `.eslintrc.json` avec `"extends": "semistandard"` (via `eslint-config-semistandard`).

## En pratique

**Contraintes Holberton à respecter pour chaque fichier :**
- Première ligne **exactement** `#!/usr/bin/node`.
- Fichier **exécutable** : `chmod +x <fichier>`.
- Fichier terminé par une **ligne vide**.
- Interprété avec **`node` 14.x** sur Ubuntu 20.04.
- Code **`semistandard` compliant**.
- La **longueur** des fichiers est testée avec `wc` : rester concis, pas de code mort.
- Nommage imposé : `0-javascript_is_amazing.js`, `2-arguments.js`, `9-add.js`, etc. Respecter le nom **à la lettre**.

**Pièges classiques :**
- Oublier `- 2` sur `process.argv.length` : les deux premiers éléments (`node` + script) faussent le compte.
- Confondre `undefined` (argument absent) et `NaN` (conversion ratée) : tâche 3 teste `=== undefined`, tâche 5 teste `isNaN`.
- Utiliser `==` au lieu de `===` : préférer toujours l'égalité stricte.
- Boucle `for` négative (tâche 7/8, argument `-3`) : `i < x` avec `x` négatif n'exécute **aucune** itération → sortie vide, ce qui est le comportement attendu.
- Tâche 3 : **interdiction de `length`** — d'où le test `=== undefined` plutôt que compter les arguments.
- Tâche 6 : **un seul `console.log`** et **pas de `if/else`** → tableau + boucle obligatoires.
- `sort()` sans comparateur trie les nombres comme des chaînes (`10` avant `9`) : toujours passer `(a, b) => a - b`.
- Concaténer directement `undefined` (tâche 4) affiche littéralement `undefined` — c'est voulu par l'énoncé.
- `const` interdit la réassignation mais **pas** la mutation d'objet (tâche 12 : `myObject.value = 89` est valide).

## Ressources

Liens du README :
- [Writing JavaScript Code](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Adding_interactivity)
- [Variables](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables)
- [Data Types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures)
- [Operators](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Adding_interactivity)
- [Operator Precedence](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence)
- [Controlling Program Flow](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling)
- [Functions](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions)
- [Objects and Arrays](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects)
- [Module patterns](http://darrenderidder.github.io/talks/ModulePatterns/#/)
- [var, let and const (vidéo)](https://www.youtube.com/watch?v=sjyJBL5fkp8)
- [JavaScript Tutorial (vidéo)](https://www.youtube.com/watch?v=vZBCTc9zHtI)
- [Modern JS Cheatsheet](https://github.com/mbeaudru/modern-js-cheatsheet)

Références complémentaires fiables :
- [Node.js — `process.argv`](https://nodejs.org/api/process.html#processargv)
- [semistandard (dépôt officiel)](https://github.com/standard/semistandard) · [Standard JS Rules](https://standardjs.com/rules.html)
- [MDN — CommonJS `require` / modules Node](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
