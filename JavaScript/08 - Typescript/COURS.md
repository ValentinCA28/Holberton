# Cours — TypeScript

TypeScript est un **sur-ensemble typé de JavaScript** : tout code JS valide est du TS valide, mais TS ajoute un système de types statiques vérifié *à la compilation*. Ce chapitre couvre les bases du langage (types, interfaces, classes, fonctions), le travail avec le DOM, les generics, les namespaces, la fusion de déclarations (declaration merging), les fichiers ambient (`.d.ts`) pour typer une librairie externe, et le typage nominal via la convention *brand*. La chaîne d'outillage repose sur `tsc`, Webpack et `ts-loader`.

---

## À retenir

### Pourquoi TypeScript ?
JavaScript est typé **dynamiquement** : les erreurs de type (`undefined is not a function`, un `number` passé là où on attend un `string`) n'apparaissent qu'à l'exécution. TypeScript déplace cette détection **avant l'exécution** : le compilateur `tsc` analyse le code, signale les incohérences, puis *efface* les types pour produire du JavaScript standard exécutable partout (navigateur, Node). On parle de **type erasure** : les types n'existent qu'à la compilation, ils ne coûtent rien au runtime.

### Les types de base
On annote une variable avec `: Type` après son nom. TypeScript sait souvent **inférer** le type, donc l'annotation est parfois facultative.

```typescript
let count: number = 42;
let name: string = "Valentin";
let isActive: boolean = true;
let ids: number[] = [1, 2, 3];        // tableau de nombres
let pair: [string, number] = ["a", 1]; // tuple : longueur et types fixes
let anything: any = "je désactive le typage"; // à éviter
let nothing: void = undefined;         // absence de valeur (retour de fonction)
```

| Type | Signification | Note |
|------|---------------|------|
| `number` | tous les nombres (entiers, flottants) | pas de `int`/`float` séparés |
| `string` | chaînes | |
| `boolean` | `true`/`false` | |
| `T[]` ou `Array<T>` | tableau d'éléments de type `T` | |
| `any` | n'importe quoi, **désactive** la vérification | à fuir |
| `unknown` | comme `any` mais force à vérifier avant usage | plus sûr que `any` |
| `void` | fonction qui ne retourne rien | |
| `never` | valeur qui ne se produit jamais | |

Avec l'option `noImplicitAny` (activée dans ce projet), oublier une annotation là où TS ne peut pas inférer déclenche une **erreur** : c'est voulu, ça force un typage explicite.

### Interfaces
Une interface décrit **la forme d'un objet** : quelles propriétés il possède et de quels types. C'est un contrat, purement compilatoire (rien n'est généré en JS).

```typescript
interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

const student1: Student = { firstName: "Alice", lastName: "Dupont", age: 22, location: "Lyon" };
```

Modificateurs et syntaxes clés :

- **`readonly`** : la propriété ne peut être fixée qu'à l'initialisation. `readonly firstName: string` interdit `obj.firstName = "..."` ensuite.
- **`?` (optionnel)** : `yearsOfExperience?: number` — la propriété peut être absente.
- **Index signature** : `[propName: string]: any` autorise **n'importe quelle propriété supplémentaire** dont la clé est un `string`. Utile pour un objet extensible (ex. ajouter `contract` sans l'avoir déclaré).
- **`extends`** : une interface peut en étendre une autre. `interface Directors extends Teacher { numberOfReports: number }` hérite de tous les champs de `Teacher` et en ajoute un.
- **Interface de fonction** : on peut décrire la signature d'une fonction. `interface printTeacherFunction { (firstName: string, lastName: string): string; }`.
- **Interface de constructeur** : `new (...) => Instance` décrit la signature d'un constructeur : `interface StudentClassConstructor { new (firstName: string, lastName: string): StudentClassInterface; }`.

### Classes
Une classe implémente une ou plusieurs interfaces via `implements`. Le compilateur vérifie que la classe fournit bien tout ce que l'interface exige.

```typescript
interface StudentClassInterface {
  workOnHomework(): string;
  displayName(): string;
}

class StudentClass implements StudentClassInterface {
  firstName: string;
  lastName: string;

  constructor(firstName: string, lastName: string) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  workOnHomework(): string { return "Currently working"; }
  displayName(): string { return this.firstName; }
}
```

Les attributs se déclarent avec leur type (`firstName: string`). Les modificateurs `public` (défaut), `private`, `protected` et `readonly` contrôlent la visibilité. L'opérateur `!` (definite assignment, ex. `teacher!: Teacher`) promet à TS qu'un attribut sera assigné même s'il n'est pas initialisé dans le constructeur.

### Fonctions, unions et type guards
- **Union type** : `number | string` accepte l'un OU l'autre. `function createEmployee(salary: number | string): Director | Teacher`.
- **Narrowing** : à l'intérieur, `typeof salary === 'number'` rétrécit le type et débloque les opérations numériques.
- **Type predicate (type guard)** : une fonction dont le retour est `employee is Director` indique au compilateur, quand elle renvoie `true`, que l'argument est un `Director`. Cela permet ensuite d'appeler `employee.workDirectorTasks()` sans erreur.

```typescript
function isDirector(employee: Director | Teacher): employee is Director {
  return employee instanceof Director;
}
function executeWork(employee: Director | Teacher): string {
  if (isDirector(employee)) return employee.workDirectorTasks(); // TS sait : c'est un Director
  return employee.workTeacherTasks();
}
```

- **String literal types** : un type peut être un ensemble fini de valeurs littérales. `type Subjects = 'Math' | 'History';` — toute autre chaîne est refusée à la compilation.

### Le DOM avec TypeScript
Grâce à `"lib": ["DOM"]` dans `tsconfig.json`, TS connaît les types du navigateur. `document.createElement` retourne un type précis selon la balise, et on l'annote pour la clarté :

```typescript
const table: HTMLTableElement = document.createElement("table");
const row: HTMLTableRowElement = document.createElement("tr");
const cell: HTMLTableCellElement = document.createElement("td");
cell.textContent = student.firstName;
row.appendChild(cell);
```

Chaque type (`HTMLTableElement`, `HTMLTableRowElement`, `HTMLTableCellElement`, `HTMLTableSectionElement`…) expose exactement les propriétés valides pour cette balise : une faute de frappe sur une propriété devient une erreur de compilation.

### Generic types
Un **generic** est un type paramétré : au lieu de figer un type, on introduit une variable de type `<T>` que l'appelant fixe. Cela donne du code réutilisable **et** typé.

```typescript
function identity<T>(value: T): T { return value; }
identity<number>(5);       // T = number
identity("hello");          // T = string (inféré)

interface Box<T> { content: T; }
const b: Box<string> = { content: "abc" };
```

Sans generics, il faudrait `any` (perte de sûreté) ou dupliquer la fonction pour chaque type. `Array<T>` est lui-même un generic de la bibliothèque standard.

### Namespaces et declaration merging
Un **namespace** regroupe des déclarations sous un même nom pour éviter de polluer le scope global. On expose ce qui doit être visible avec `export`.

```typescript
namespace Subjects {
  export interface Teacher { firstName: string; lastName: string; }
  export class Subject {
    teacher!: Teacher;
    setTeacher(teacher: Teacher): void { this.teacher = teacher; }
  }
}
```

Le **declaration merging** est la capacité de TypeScript à **fusionner plusieurs déclarations du même nom** en une seule. Deux `interface Teacher` déclarées dans le même namespace, dans des fichiers différents, ne s'écrasent pas : leurs champs s'additionnent.

```typescript
// Cpp.ts
namespace Subjects {
  export interface Teacher { experienceTeachingC?: number; } // fusionne avec le Teacher d'origine
  export class Cpp extends Subject {
    getAvailableTeacher(): string {
      if (!this.teacher.experienceTeachingC) return "No available teacher";
      return `Available Teacher: ${this.teacher.firstName}`;
    }
  }
}
```

Après fusion, `Teacher` possède `firstName`, `lastName`, `experienceTeachingC?`, `experienceTeachingReact?`, `experienceTeachingJava?`… chaque fichier de matière enrichit le contrat commun. C'est le mécanisme qui permet aussi à une librairie d'être étendue sans modifier sa source.

### Ambient namespaces et fichiers de déclaration (`.d.ts`)
Une librairie écrite en JavaScript pur (`crud.js`) n'a **aucun type**. Un fichier **ambient** `.d.ts` fournit les types *par-dessus*, sans réécrire l'implémentation. Il ne contient que des **déclarations** (signatures), aucun code exécutable.

```typescript
// crud.d.ts
import { RowID, RowElement } from './interface';

export function insertRow(row: RowElement): RowID;
export function deleteRow(rowId: RowID): void;
export function updateRow(rowId: RowID, row: RowElement): RowID;
```

Dans le fichier consommateur, une **triple slash directive** déclare la dépendance au fichier de déclaration, puis on importe la librairie JS comme si elle était typée :

```typescript
/// <reference path="crud.d.ts" />
import { RowID, RowElement } from './interface';
import * as CRUD from './crud';

const row: RowElement = { firstName: 'Guillaume', lastName: 'Salva' };
const newRowID: RowID = CRUD.insertRow(row);
```

Résultat : l'IDE et le compilateur connaissent la signature de `CRUD.insertRow` alors que le code réel reste du JS non typé. On peut vérifier le bon typage via l'IntelliSense de l'éditeur.

### Typage nominal via *brand*
TypeScript est **structurel** : deux types ayant la même forme sont interchangeables. `MajorCredits` et `MinorCredits`, tous deux `{ credits: number }`, seraient confondus — on pourrait passer l'un pour l'autre par erreur. Le **typage nominal** distingue deux types *par leur nom*, pas par leur forme. On le simule en ajoutant une **propriété brand** unique et `readonly` :

```typescript
interface MajorCredits { credits: number; readonly brand: 'MajorCredits'; }
interface MinorCredits { credits: number; readonly brand: 'MinorCredits'; }

function sumMajorCredits(s1: MajorCredits, s2: MajorCredits): MajorCredits {
  return { credits: s1.credits + s2.credits } as MajorCredits;
}
```

Le champ `brand` n'existe que pour le compilateur : il rend les deux interfaces **incompatibles**, empêchant de mélanger crédits majeurs et mineurs. Le `as MajorCredits` (assertion de type) est nécessaire car on ne fournit pas physiquement le champ `brand` dans l'objet retourné.

---

## Commandes & outils

### `tsc` — le compilateur TypeScript
`tsc` transpile le `.ts` en `.js` selon `tsconfig.json`.

```bash
npx tsc                 # compile tout le projet selon tsconfig.json
npx tsc main.ts         # compile un seul fichier
npx tsc --noEmit        # vérifie les types SANS produire de fichiers
npx tsc --watch         # recompile à chaque sauvegarde
```

**Flux de compilation** : `main.ts` → (analyse de types + effacement des types) → `main.js` (ES5 ici) → exécuté par le navigateur. Les types disparaissent, seul le JavaScript subsiste.

### Webpack + `ts-loader`
Dans ce projet, ce n'est pas `tsc` seul qui construit, mais **Webpack**, qui bundle tous les modules en un seul `bundle.js`. `ts-loader` est le maillon qui apprend à Webpack à traiter les fichiers `.ts`.

```bash
npm install             # installe les dépendances de package.json
npm run build           # lance `webpack` → génère dist/bundle.js
npm run start-dev       # lance webpack-dev-server (rechargement à chaud, port 8080)
npm test                # lance jest
```

Le `webpack.config.js` du projet, point par point :

- `entry: "./js/main.ts"` : point d'entrée du bundle.
- `module.rules` : tout fichier `.ts`/`.tsx` passe par `ts-loader` avec `transpileOnly: true` — la transpilation est rapide, **la vérification de types est déléguée** à `ForkTsCheckerWebpackPlugin` (qui tourne dans un process séparé et affiche `No type errors found`).
- `resolve.extensions: [".tsx", ".ts", ".js"]` : permet d'importer sans écrire l'extension.
- `plugins` : `CleanWebpackPlugin` (vide `dist/` avant chaque build), `HtmlWebpackPlugin` (génère un `index.html` injectant le bundle), `ForkTsCheckerWebpackPlugin` (contrôle des types).
- `output` : `dist/bundle.js`.

**Flux complet** : `npm run build` → Webpack lit `entry` → `ts-loader` transpile chaque `.ts` → `ForkTsCheckerWebpackPlugin` vérifie les types en parallèle → `bundle.js` écrit dans `dist/`, `index.html` généré. En cas d'erreur de type, le build échoue avec le message d'erreur ; sinon Webpack affiche `No type errors found`.

---

## Règles & style (linter)

### `tsconfig.json` — la configuration du compilateur
C'est le fichier central qui pilote `tsc` et `ts-loader`. Options imposées par le projet :

| Option | Rôle |
|--------|------|
| `outDir: "./dist/"` | dossier de sortie des `.js` |
| `sourceMap: true` | génère les source maps (debug du `.ts` dans le navigateur) |
| `noImplicitAny: true` | interdit tout `any` implicite → force les annotations |
| `module: "es6"` | format des modules produits (`import`/`export`) |
| `target: "es5"` | version JS de sortie (compatible vieux navigateurs) |
| `allowJs: true` | autorise l'import de fichiers `.js` |
| `moduleResolution: "node"` | résolution des imports à la manière de Node |
| `skipLibCheck: true` | ne vérifie pas les `.d.ts` des dépendances (build plus rapide) |
| `esModuleInterop: true` | interop propre entre CommonJS et ES modules (`import * as CRUD`) |
| `forceConsistentCasingInFileNames: true` | casse cohérente des noms de fichiers |
| `lib: ["ES2020", "DOM"]` | APIs disponibles : ES2020 + le DOM du navigateur |
| `strict: true` | active tous les contrôles stricts (dont `strictNullChecks`) |

Exigence Holberton : **le compilateur ne doit afficher aucun warning ni erreur** ; `npm run build` doit renvoyer `No type errors found`.

### ESLint avec `@typescript-eslint`
Le linter du projet est **ESLint** couplé au plugin **`@typescript-eslint`**, qui apprend à ESLint à comprendre la syntaxe TypeScript. Configuration `.eslintrc.js` :

```javascript
module.exports = {
  parser: '@typescript-eslint/parser',                 // parse le TS
  extends: ['plugin:@typescript-eslint/recommended'],  // jeu de règles recommandé
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
    project: './tsconfig.json'                          // règles typées (nécessite le tsconfig)
  },
  rules: {}                                             // surcharges éventuelles
};
```

- **`@typescript-eslint/parser`** transforme le code TS en AST exploitable par ESLint.
- **`@typescript-eslint/eslint-plugin`** fournit les règles (`plugin:@typescript-eslint/recommended`) : interdiction du `any` explicite non justifié, cohérence des types, variables inutilisées, etc.

Lancer le linter :

```bash
npx eslint js/main.ts        # lint un fichier
npx eslint .                 # lint tout le dossier
npx eslint . --fix           # corrige automatiquement ce qui peut l'être
```

On peut aussi ajouter un script `"lint": "eslint ."` dans `package.json` et lancer `npm run lint`. Historiquement TypeScript utilisait **TSLint**, aujourd'hui **déprécié** au profit de `@typescript-eslint` — c'est bien ce dernier qui s'applique ici.

---

## En pratique

- **Structure d'une tâche** : chaque `task_N` est un mini-projet Webpack autonome contenant `package.json`, `tsconfig.json`, `webpack.config.js` (et `.eslintrc.js` pour la task_0), plus le code dans `js/`. On copie les fichiers de configuration fournis dans chaque dossier avant de coder.
- **Extension `.ts`** : le code TypeScript utilise l'extension `.ts` (`.tsx` si JSX). Les fichiers de déclaration ambient utilisent `.d.ts`.
- **Point d'entrée** : le code applicatif va dans `js/main.ts` (c'est l'`entry` de Webpack). Ne pas renommer sans ajuster `webpack.config.js`.
- **`npm install` d'abord** : les binaires (`webpack`, `tsc`, `eslint`) vivent dans `node_modules/.bin`, d'où l'usage de `npx` ou des scripts npm.
- **Fin de fichier** : tous les fichiers doivent se terminer par une **nouvelle ligne** (exigence Holberton).
- **Piège `any`** : `noImplicitAny` interdit les `any` implicites, mais l'index signature `[propName: string]: any` reste un `any` **explicite** et autorisé — à réserver aux objets réellement extensibles.
- **Piège declaration merging** : la fusion n'opère que pour des interfaces de **même nom dans le même namespace**. Une faute de casse (`teacher` vs `Teacher`) casse la fusion silencieusement.
- **Piège brand** : sans l'assertion `as MajorCredits`, l'objet `{ credits: ... }` est rejeté car il lui manque le champ `brand`. Le brand est une convention purement compilatoire.
- **Ambient `.d.ts`** : le fichier de déclaration et le `main.ts` doivent **tous deux** importer les types depuis `interface.ts` ; la triple slash directive `/// <reference path="crud.d.ts" />` en tête de `main.ts` relie les déclarations.
- **`transpileOnly: true`** : `ts-loader` ne vérifie pas les types lui-même ; c'est `ForkTsCheckerWebpackPlugin` qui le fait. Ne pas retirer ce plugin sinon les erreurs de type passent inaperçues au build.
- **Tests** : les scripts TS sont vérifiés avec `jest` (version 24.9.\* côté Holberton) ; lancer avec `npm test`.

---

## Ressources

**Extraites du README** :

- [TypeScript in 5 minutes](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)
- [TypeScript documentation — Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [TypeScript DOM Manipulation](https://www.typescriptlang.org/docs/handbook/dom-manipulation.html)
- [TypeScript Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [TSConfig Reference](https://www.typescriptlang.org/tsconfig/)

**Compléments fiables** :

- [Generics — TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Declaration Merging & Namespaces](https://www.typescriptlang.org/docs/handbook/declaration-merging.html)
- [Triple-Slash Directives](https://www.typescriptlang.org/docs/handbook/triple-slash-directives.html)
- [typescript-eslint — documentation officielle](https://typescript-eslint.io/)
- [ts-loader (GitHub)](https://github.com/TypeStrong/ts-loader)
