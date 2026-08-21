# Cours — ES6 classes

Ce chapitre couvre les **classes ES6** en JavaScript : comment déclarer une classe, lui ajouter des méthodes, encapsuler ses attributs avec des getters/setters, définir des méthodes statiques, hériter d'une classe parente avec `extends`/`super`, et exploiter la **métaprogrammation** via les `Symbol` bien connus (`Symbol.toPrimitive`, `Symbol.toStringTag`). L'objectif est de savoir modéliser des objets propres et réutilisables avec la syntaxe moderne du langage.

## À retenir

### La classe : un plan de fabrication d'objets

Une **classe** est un modèle (un « moule ») décrivant la structure et le comportement d'objets. On l'instancie avec `new`, ce qui crée un nouvel objet (une **instance**) et appelle le `constructor`.

```javascript
export default class ClassRoom {
  constructor(maxStudentsSize) {
    this._maxStudentsSize = maxStudentsSize;
  }
}

const room = new ClassRoom(10);
console.log(room._maxStudentsSize); // 10
```

Points clés :
- `class` en JavaScript est du **sucre syntaxique** au-dessus du système de prototypes. Sous le capot, il n'y a pas de « vraies » classes comme en Java : `typeof ClassRoom === 'function'`.
- Le `constructor` est la méthode spéciale appelée à l'instanciation. Il reçoit les arguments passés à `new` et sert à initialiser les attributs sur `this`.
- `this` désigne l'instance en cours de construction.

### La convention « underscore » pour les attributs

Holberton impose de stocker chaque attribut dans une version « underscore » : l'argument `name` est stocké dans `this._name`. Ce préfixe `_` est une **convention** (pas une vraie protection du langage) qui signale « attribut interne, à ne pas toucher directement ». On y accède plutôt via un **getter**/**setter** portant le nom public (`name`).

Pourquoi ce détour ? Si on écrivait `get name()` qui retourne `this.name`, on créerait une **récursion infinie** (le getter s'appellerait lui-même). L'underscore casse ce cycle : le getter `name` lit `this._name`.

### Méthodes d'instance

Une **méthode** est une fonction définie dans le corps de la classe. Elle est partagée par toutes les instances (elle vit sur le prototype) et accède aux attributs via `this`.

```javascript
displayFullCurrency() {
  return `${this._name} (${this._code})`;
}
// dollar.displayFullCurrency() -> "Dollars ($)"
```

### Getters et setters : l'encapsulation

Un **getter** (`get`) et un **setter** (`set`) permettent d'exposer un attribut comme une propriété tout en contrôlant sa lecture et son écriture. On les utilise **sans parenthèses**, comme un champ normal.

```javascript
class HolbertonCourse {
  constructor(name) {
    if (typeof name !== 'string') throw new TypeError('Name must be a string');
    this._name = name;
  }

  get name() { return this._name; }

  set name(newName) {
    if (typeof newName !== 'string') throw new TypeError('Name must be a string');
    this._name = newName;
  }
}

const c = new HolbertonCourse('ES6');
console.log(c.name);   // getter -> "ES6"
c.name = 'Python 101'; // setter (validation intégrée)
```

Intérêt : la **validation de type**. Le setter refait la même vérification que le constructeur, ce qui garantit qu'on ne peut jamais mettre l'objet dans un état invalide, ni à la création ni après.

### Validation de type aux frontières

Vérifier les types dans le constructeur et les setters est une bonne pratique de robustesse. Les outils utiles :

| Vérification | Test correct | Piège à éviter |
|---|---|---|
| String | `typeof x !== 'string'` | — |
| Number | `typeof x !== 'number'` | `'1'` (string) échoue, c'est voulu |
| Array | `!Array.isArray(x)` | `typeof [] === 'object'` ne distingue pas les arrays |
| Instance d'une classe | `!(x instanceof Currency)` | — |

Convention Holberton : lever une `TypeError` avec un message du style `Name must be a string`.

### Méthodes statiques

Une **méthode statique** (`static`) appartient à la **classe elle-même**, pas aux instances. On l'appelle sur le nom de la classe. Elle sert aux utilitaires qui ne dépendent d'aucune instance particulière (fabriques, conversions, helpers).

```javascript
class Pricing {
  static convertPrice(amount, conversionRate) {
    return amount * conversionRate;
  }
}

Pricing.convertPrice(100, 1.2); // 120
// Une instance NE peut PAS l'appeler : new Pricing(...).convertPrice(...) -> erreur
```

### Héritage : `extends` et `super`

`extends` fait qu'une classe **enfant** hérite des attributs et méthodes d'une classe **parente**. Dans le constructeur de l'enfant, `super(...)` appelle le constructeur du parent et **doit être invoqué avant toute utilisation de `this`**.

```javascript
class Building {
  constructor(sqft) { this._sqft = sqft; }
  get sqft() { return this._sqft; }
}

class SkyHighBuilding extends Building {
  constructor(sqft, floors) {
    super(sqft);          // initialise la partie "Building" -> this._sqft
    this._floors = floors; // interdit AVANT super()
  }

  get floors() { return this._floors; }

  // Redéfinition (override) d'une méthode du parent
  evacuationWarningMessage() {
    return `Evacuate slowly the ${this._floors} floors`;
  }
}
```

**Override** : l'enfant peut redéfinir une méthode du parent en gardant le même nom.

### Simuler une classe « abstraite »

JavaScript n'a pas de classes abstraites natives. On peut en imiter le comportement : forcer les sous-classes à implémenter une méthode. Le constructeur du parent détecte s'il est appelé depuis une sous-classe (`this.constructor !== Building`) et vérifie que la méthode requise existe.

```javascript
class Building {
  constructor(sqft) {
    this._sqft = sqft;
    if (this.constructor !== Building) {
      if (typeof this.evacuationWarningMessage !== 'function') {
        throw new Error('Class extending Building must override evacuationWarningMessage');
      }
    }
  }
}
```

`class TestBuilding extends Building {}` (sans override) lèvera donc l'erreur à l'instanciation.

### Métaprogrammation et Symbols

La **métaprogrammation** consiste à agir sur le comportement du langage lui-même. Les **`Symbol` bien connus** (well-known symbols) sont des clés spéciales qui, lorsqu'on les implémente, modifient la façon dont JavaScript traite un objet.

**`Symbol.toStringTag`** — personnalise la balise interne renvoyée par `Object.prototype.toString`. Elle apparaît dans l'affichage de l'objet et change le résultat de `toString()`.

```javascript
class Airport {
  constructor(name, code) {
    this._name = name;
    this._code = code;
  }
  get [Symbol.toStringTag]() { return this._code; }
}

const a = new Airport('San Francisco Airport', 'SFO');
console.log(a.toString()); // "[object SFO]"
// affichage node : Airport [SFO] { _name: '...', _code: 'SFO' }
```

**`Symbol.toPrimitive`** — contrôle la **conversion** de l'objet vers un type primitif. Le paramètre `hint` vaut `'number'`, `'string'` ou `'default'` selon le contexte de conversion.

```javascript
class HolbertonClass {
  constructor(size, location) {
    this._size = size;
    this._location = location;
  }
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') return this._size;
    if (hint === 'string') return this._location;
    return this._location; // hint === 'default'
  }
}

const hc = new HolbertonClass(12, 'Mezzanine');
console.log(Number(hc)); // 12       (hint 'number')
console.log(String(hc)); // Mezzanine (hint 'string')
```

### Hoisting des classes

Le **hoisting** (remontée) place les déclarations en haut de leur portée. Contrairement aux fonctions, **les déclarations `class` ne sont pas utilisables avant leur définition** : elles sont dans une « zone morte temporelle » (Temporal Dead Zone). Utiliser une classe avant sa ligne `class X {}` provoque un `ReferenceError`.

Corrigé de la tâche 9 : il faut **déclarer les classes avant** de les instancier, corriger l'ordre des arguments du constructeur, et remplacer les usages fautifs de `self`/`this.holbertonClass` par `this._holbertonClass`.

```javascript
export class HolbertonClass { /* ... */ }
export class StudentHolberton {
  constructor(firstName, lastName, holbertonClass) { /* ... */ }
  get holbertonClass() { return this._holbertonClass; } // pas this.holbertonClass (récursion)
}
// Instanciation APRÈS les déclarations
const class2020 = new HolbertonClass(2020, 'San Francisco');
```

## Commandes & outils

Le projet s'appuie sur **Babel** (transpilation ES6+ modules), **Jest** (tests) et **ESLint** (lint). Les commandes passent par les scripts npm définis dans `package.json`.

### Installation

```bash
npm install                                                   # installe les devDependencies du package.json
npm install --save-dev jest                                   # tests
npm install --save-dev babel-jest @babel/core @babel/preset-env  # transpilation
npm install --save-dev eslint                                 # lint
```

### Exécuter un fichier (Babel)

Les fichiers utilisent la syntaxe des modules ES (`import`/`export`), que Node ne lit pas nativement dans ce setup. **`babel-node`** transpile à la volée avant d'exécuter :

```bash
npm run dev 0-main.js   # -> npx babel-node 0-main.js
```

`babel.config.js` cible la version de Node courante via `@babel/preset-env` :

```javascript
module.exports = {
  presets: [['@babel/preset-env', { targets: { node: 'current' } }]],
};
```

### Lancer les tests (Jest)

```bash
npm run test   # -> jest : exécute tous les fichiers *.test.js
```

### Tout vérifier d'un coup

```bash
npm run full-test   # -> eslint [0-9]*.js && jest : lint PUIS tests
```

Flux global : on écrit du code ES6 → **Babel** le transpile pour l'exécution et pour Jest → **Jest** valide le comportement → **ESLint** valide le style. `full-test` enchaîne lint et tests, c'est la commande de validation finale.

## Règles & style (linter)

Le style est vérifié par **ESLint** (et non `semistandard` ici). La configuration vit dans **`.eslintrc.js`** et étend le preset **`airbnb-base`** plus le plugin **`jest`**.

Commandes :

```bash
npm run lint 0-classroom.js        # -> ./node_modules/.bin/eslint 0-classroom.js
npm run check-lint                 # -> lint tous les fichiers [0-9]*.js
./node_modules/.bin/eslint [0-9]*.js
```

Configuration `.eslintrc.js` (résumé de ce qui s'applique) :

```javascript
module.exports = {
  env: { browser: false, es6: true, jest: true },
  extends: ['airbnb-base', 'plugin:jest/all'],
  parserOptions: { ecmaVersion: 2018, sourceType: 'module' },
  plugins: ['jest'],
  rules: {
    'max-classes-per-file': 'off', // plusieurs classes dans un fichier autorisées (tâche 9)
    'no-underscore-dangle': 'off',  // autorise this._name (indispensable ici !)
    'no-console': 'off',            // console.log toléré dans les mains
    'no-shadow': 'off',
    'no-restricted-syntax': ['error', 'LabeledStatement', 'WithStatement'],
  },
};
```

Règles à connaître, imposées par **airbnb-base** :
- Indentation **2 espaces**, point-virgule obligatoire en fin d'instruction.
- Guillemets **simples** (`'...'`) pour les chaînes.
- Préférer `const`/`let`, jamais `var`.
- **`no-underscore-dangle` est désactivé** exprès : sans cela, la convention `_name` d'Holberton serait signalée en erreur.
- `max-classes-per-file: off` autorise `HolbertonClass` et `StudentHolberton` dans le même fichier (tâche 9).
- Le fichier `babel.config.js` est exclu du lint (`overrides` / `excludedFiles`).

## En pratique

Contraintes Holberton à respecter à la lettre :
- **Environnement** : Ubuntu 20.04, `node 20.x.x`, `npm 9.x.x`. Extension de fichier **`.js`**.
- **Nouvelle ligne finale** : chaque fichier doit se terminer par un `\n`.
- **Nommage exact des fichiers** : `0-classroom.js`, `1-make_classrooms.js`, `2-hbtn_course.js`, `3-currency.js`, `4-pricing.js`, `5-building.js`, `6-sky_high.js`, `7-airport.js`, `8-hbtn_class.js`, `9-hoisting.js`, `10-car.js`. Directory : `ES6_classes`.
- **Export** : la plupart des tâches attendent `export default class X`. La tâche 9 utilise des **named exports** (`export class ...`) plus un `export default listOfStudents`.
- Validation finale : `npm run full-test` doit passer (lint + tests).

Pièges classiques :
- **Récursion infinie du getter** : `get name() { return this.name; }` boucle. Toujours retourner `this._name`.
- **`super()` avant `this`** : dans une sous-classe, appeler `super(...)` en premier, sinon `ReferenceError`.
- **`Array.isArray`** et non `typeof x === 'object'` pour détecter un tableau.
- **`typeof number`** : `new HolbertonCourse('ES6', '1', [...])` doit échouer car `'1'` est une string, pas un number — c'est le comportement voulu par la validation.
- **Hoisting** (tâche 9) : déclarer les classes **avant** de les instancier ; corriger `self` → `this`, ajouter l'argument `holbertonClass` manquant au constructeur.
- **`static`** : ne s'appelle que sur la classe (`Pricing.convertPrice(...)`), jamais sur une instance.
- **`cloneCar` (tâche 10)** : l'objet cloné doit être du même type que l'original, y compris pour une sous-classe (`tc2 instanceof TestCar === true`). L'astuce passe par `this.constructor` (piste : Symbols / `Symbol.species` pour maîtriser le type retourné).

## Ressources

- [Classes — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
- [Metaprogramming in ES6: Symbols — Keith Cirkel](https://www.keithcirkel.co.uk/metaprogramming-in-es6-symbols/#symbolspecies)
- [The Feynman Learning Technique](https://fs.blog/feynman-learning-technique/)
- [`Symbol.toPrimitive` — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive)
- [`Symbol.toStringTag` — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toStringTag)
- [`extends` et `super` — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends)
- [Configuration ESLint (`airbnb-base`)](https://github.com/airbnb/javascript)
