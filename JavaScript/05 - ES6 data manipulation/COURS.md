# Cours — ES6 data manipulation

Ce chapitre est une plongée dans la **manipulation de données** en JavaScript moderne. On y apprend à transformer des tableaux sans boucle `for` explicite (`map`, `filter`, `reduce`), à manipuler de la mémoire binaire brute (typed arrays), et à choisir la bonne structure de données selon le besoin : `Set` pour l'unicité, `Map` pour des paires clé/valeur ordonnées, `WeakMap` pour associer des métadonnées à des objets sans empêcher leur nettoyage par le garbage collector. L'objectif final (technique de Feynman) est de savoir **expliquer** chaque concept sans aide.

## À retenir

### Les trois piliers : `map`, `filter`, `reduce`

Ce sont des méthodes de `Array.prototype`. Toutes les trois **ne modifient jamais le tableau d'origine** (immutabilité) et prennent une fonction (le *callback*) appelée pour chaque élément. La différence tient à ce qu'elles produisent :

| Méthode | Question posée | Ce qu'elle retourne | Taille du résultat |
|---------|----------------|---------------------|--------------------|
| `map` | « transforme chaque élément » | un **nouveau tableau** | identique à l'entrée |
| `filter` | « garde ceux qui passent le test » | un **nouveau tableau** | ≤ à l'entrée |
| `reduce` | « combine tout en une seule valeur » | **une valeur** (nombre, objet, string…) | 1 |

**`map`** applique une fonction de transformation à chaque élément :

```javascript
[1, 2, 5].map((x) => x * 2); // [2, 4, 10]
students.map((student) => student.id); // extrait un champ
```

**`filter`** garde les éléments pour lesquels le callback renvoie `true` (une valeur *truthy*) :

```javascript
students.filter((student) => student.location === 'San Francisco');
```

**`reduce`** est la plus puissante et la moins intuitive. Elle « réduit » le tableau à une seule valeur en accumulant. Signature : `reduce((accumulator, currentValue) => ..., initialValue)`.

```javascript
[1, 2, 5].reduce((acc, x) => acc + x, 0); // 8
```

L'analogie : imagine une **boule de neige** qui dévale une pente. `acc` est la boule (ce qu'on a accumulé jusqu'ici), `currentValue` est le flocon courant qu'on ajoute. La valeur initiale (`0` ici) est la taille de départ de la boule. **Toujours fournir la valeur initiale** : sans elle, `reduce` prend le premier élément comme accumulateur de départ, ce qui casse le calcul sur un tableau vide (`TypeError`) et rend le type de sortie ambigu.

**Chaîner `filter` puis `map`** est un patron courant : on réduit d'abord l'ensemble, puis on transforme ce qui reste. On combine souvent avec la méthode `find` (qui renvoie le **premier** élément correspondant, ou `undefined`) et le *spread* `{ ...student, grade }` pour créer une copie enrichie sans muter l'original.

```javascript
students
  .filter((student) => student.location === city)
  .map((student) => {
    const grade = newGrades.find((g) => g.studentId === student.id);
    return { ...student, grade: grade ? grade.grade : 'N/A' };
  });
```

### Typed arrays : manipuler des octets bruts

Un tableau JavaScript classique stocke n'importe quoi (nombres, objets, strings mélangés) et grandit dynamiquement. Un **typed array** est l'inverse : un bloc de mémoire de **taille fixe**, contenant des nombres d'un **type précis** (8, 16, 32 bits, signés ou non). C'est ce dont on a besoin pour parler à des APIs bas niveau : WebGL, WebAudio, lecture de fichiers binaires, réseau.

Trois briques à distinguer :

- **`ArrayBuffer`** : le bloc de mémoire brute, une suite d'octets. On ne peut pas y accéder directement — c'est juste « de la place réservée ».
- **Les vues typées** (`Int8Array`, `Uint8Array`, `Float32Array`…) : une fenêtre pour lire/écrire le buffer comme un tableau d'un type donné.
- **`DataView`** : une vue plus flexible qui permet de lire/écrire n'importe quel type à n'importe quelle position (`setInt8`, `getFloat32`…), utile quand les données mélangent plusieurs types.

```javascript
const buffer = new ArrayBuffer(10);   // 10 octets réservés
const view = new DataView(buffer);
view.setInt8(2, 89);                  // écrit la valeur 89 à l'octet 2
```

Point clé de l'exercice : `Int8` va de **-128 à 127**. Écrire hors de la plage d'index du buffer doit lever une erreur — on vérifie donc `position` avant tout `setInt8` (`if (position < 0 || position >= length) throw ...`).

### `Set` : une collection de valeurs uniques

Un `Set` est comme un tableau qui **refuse les doublons automatiquement**. L'ordre d'insertion est conservé.

```javascript
new Set([12, 32, 15, 78, 98, 15]); // Set { 12, 32, 15, 78, 98 } — le 2e 15 disparaît
```

Méthodes essentielles : `.add(v)`, `.has(v)` (test d'appartenance en temps quasi constant, bien plus rapide que `array.includes` sur de grandes collections), `.delete(v)`, `.size`. Pour repasser en tableau et utiliser `map`/`filter`/`join`, on convertit avec `Array.from(set)` ou le spread `[...set]`.

```javascript
array.every((x) => set.has(x)); // true si TOUS les éléments du tableau sont dans le set
```

### `Map` : des paires clé/valeur ordonnées

Un `Map` associe des **clés** à des **valeurs**, comme un objet `{}` — mais avec des avantages décisifs :

| | Objet `{}` | `Map` |
|---|-----------|-------|
| Type des clés | strings / symbols seulement | **n'importe quoi** (objets, nombres, fonctions…) |
| Ordre | non garanti | **ordre d'insertion préservé** |
| Taille | comptage manuel | `.size` |
| Itération | `for...in` (piège du prototype) | itérable direct (`forEach`, `for...of`) |

```javascript
const map = new Map();
map.set('Apples', 10).set('Pasta', 1); // .set() renvoie le map → chaînable
map.get('Apples'); // 10
map.has('Pasta');  // true
map.forEach((value, key) => { /* attention : (value, key), pas (key, value) */ });
```

Attention à l'ordre des paramètres de `forEach` sur un `Map` : c'est **`(value, key)`**, l'inverse de l'intuition.

### `WeakMap` : associer des données à des objets, sans fuite mémoire

Un `WeakMap` est un `Map` dont les **clés sont obligatoirement des objets** et dont les références sont **« faibles »** (*weak*). Cela signifie : si un objet clé n'est plus référencé nulle part ailleurs dans le programme, le garbage collector peut le supprimer, et son entrée disparaît automatiquement du `WeakMap`.

L'analogie : un `Map` classique tient ses clés « en otage » (tant que le Map existe, l'objet clé ne peut pas être nettoyé → risque de fuite mémoire). Un `WeakMap` les tient « du bout des doigts » : dès que plus personne d'autre ne s'y accroche, il lâche prise.

Conséquences pratiques : un `WeakMap` **n'est pas itérable** (pas de `.size`, pas de `forEach`, pas de `keys()`) — justement parce que son contenu peut disparaître à tout moment. On n'a que `.get`, `.set`, `.has`, `.delete`. Cas d'usage typiques : mettre en cache des données liées à un objet DOM, ou compter des tentatives (rate limiting) par objet requête, sans empêcher leur libération.

## Commandes & outils

Le projet est un environnement Node moderne outillé par **Babel** (transpilation), **Jest** (tests) et **ESLint** (lint). Tout passe par des scripts `npm` définis dans `package.json`.

### Babel — pourquoi et comment

Le code est écrit en ES6 modules (`import`/`export default`). Node ne les exécute pas nativement dans cette configuration : **Babel** les *transpile* (les traduit) vers une forme que la version courante de Node comprend. La cible est définie dans `babel.config.js` :

```javascript
module.exports = {
  presets: [['@babel/preset-env', { targets: { node: 'current' } }]],
};
```

`targets: { node: 'current' }` dit à Babel : « compile juste ce qu'il faut pour la version de Node installée, pas plus » — transpilation minimale, donc rapide.

### Les scripts npm

```bash
npm install                 # installe les dépendances (à faire après avoir le package.json)
npm run dev 0-main.js       # exécute un fichier via babel-node (développement / debug manuel)
npm run test                # lance la suite de tests Jest
npm run lint                # lance ESLint (alias de ./node_modules/.bin/eslint)
npm run check-lint          # lint tous les fichiers de tâche : [0-9]*.js
npm run full-test           # eslint [0-9]*.js && jest — la vérification COMPLÈTE avant rendu
```

`npm run dev <file>` s'appuie sur `npx babel-node` : il transpile **à la volée** et exécute, idéal pour tester un `*-main.js` à la main comme dans les exemples du README.

### Exemple de fichier de tâche

Chaque fichier exporte une fonction unique par `export default` :

```javascript
// 3-get_ids_sum.js
export default function getStudentIdsSum(students) {
  return students.reduce((acc, student) => acc + student.id, 0);
}
```

Et un `*-main.js` l'importe pour la tester manuellement :

```javascript
import getStudentIdsSum from './3-get_ids_sum.js';
import getListStudents from './0-get_list_students.js';

console.log(getStudentIdsSum(getListStudents())); // 8
```

## Règles & style (linter)

Le linter imposé par ce projet est **ESLint**, configuré via `.eslintrc.js` (voir la section *Configuration files* du README). La base de règles est **`airbnb-base`** (le style guide JavaScript d'Airbnb, très strict et largement adopté), enrichie du plugin **`plugin:jest/all`** pour valider aussi les fichiers de test.

Points de configuration notables :

- `extends: ['airbnb-base', 'plugin:jest/all']` — style Airbnb + toutes les règles Jest.
- `env: { es6: true, jest: true, browser: false }` — active la syntaxe ES6 et les globales Jest (`describe`, `test`, `expect`).
- `parserOptions: { ecmaVersion: 2018, sourceType: 'module' }` — autorise `import`/`export`.
- Règles assouplies (`rules`) : `no-underscore-dangle: off` (permet `_prop`), `no-console: off` (permet `console.log` dans les mains), `max-classes-per-file: off`, `no-shadow: off`.
- `babel.config.js` est **exclu** du lint (`overrides` → `excludedFiles`).

### Lancer le linter

```bash
npm run lint                          # ESLint sur les fichiers passés en argument
./node_modules/.bin/eslint 0-*.js     # forme explicite
npm run check-lint                    # tous les fichiers de tâche
npm run full-test                     # lint + tests : le contrôle final avant de rendre
```

**Le code doit passer le lint ET les tests** pour être accepté (`npm run full-test` doit être vert). Style Airbnb oblige : préférer `const`/`let` (jamais `var`), les arrow functions, les points-virgules, l'indentation à 2 espaces, et pas de variables inutilisées.

> Note : d'autres projets JS Holberton imposent `semistandard`. Ici, la référence officielle du README est **ESLint + airbnb-base** — c'est elle qui fait foi.

## En pratique

- **Nommage des fichiers** : respecter **exactement** les noms imposés (`0-get_list_students.js`, `5-typed_arrays.js`, etc.). Le nom est vérifié par le correcteur automatique.
- **Un `export default` par fichier** : chaque tâche exporte **une seule** fonction en export par défaut. Toutes les fonctions doivent être exportées (Requirement).
- **Fin de fichier** : chaque fichier doit se terminer par une **nouvelle ligne** (sinon ESLint et Betty-like checks râlent).
- **Extension `.js`** obligatoire, code interprété avec **Node 20.x** / **npm 9.x**.
- **Immutabilité** : `map`/`filter` renvoient un nouveau tableau, mais attention — `reduce` et `forEach` peuvent muter si le callback modifie l'accumulateur ou une structure externe (cas de la tâche 10 où l'on mute volontairement le `Map` reçu).
- **Piège `reduce`** : toujours passer la valeur initiale. `[].reduce((a, b) => a + b)` sans `0` lève une `TypeError`.
- **Piège `map` shadowing** : ne pas nommer le paramètre du callback comme le tableau (`students.map((students) => ...)`) — ça fonctionne mais nuit à la lisibilité ; préférer `student`.
- **Typed arrays — bornes** : vérifier `position` **avant** d'écrire, et lever exactement `throw new Error('Position outside range')` (message exact attendu). De même, tâche 10 attend exactement `Cannot process`.
- **`Set` → string** : pour filtrer/joindre, convertir d'abord (`Array.from(set)` ou `[...set]`), car un `Set` n'a ni `.map` ni `.filter`.
- **`Map.forEach`** : l'ordre des arguments est `(value, key)` — source classique de bugs.
- **Validation d'entrée** : plusieurs tâches demandent de gérer les mauvais arguments (`Array.isArray(x)` → sinon `[]` ; `x instanceof Map` → sinon `throw`). Valider aux frontières.

## Ressources

Liens de la section *Resources* du README :

- [Array — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [Typed Arrays — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Typed_arrays)
- [Set — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
- [Map — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [WeakMap — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap)

Références complémentaires fiables :

- [Array.prototype.reduce() — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
- [Keyed collections (Map/Set/WeakMap) — MDN Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections)
- [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
- [Babel — @babel/preset-env](https://babeljs.io/docs/babel-preset-env)
