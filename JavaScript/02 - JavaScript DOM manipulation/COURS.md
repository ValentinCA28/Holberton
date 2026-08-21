# Cours — JavaScript DOM Manipulation

Ce chapitre apprend à manipuler le **DOM** (Document Object Model) depuis JavaScript : sélectionner des éléments HTML, modifier leur style et leur contenu, créer et insérer des nœuds, réagir aux actions de l'utilisateur (events), et charger des données distantes avec `XMLHttpRequest` et la `Fetch API` — le tout **sans jamais recharger la page**. C'est le socle de toute page web interactive.

## À retenir

### Le DOM : une arborescence d'objets

Quand le navigateur charge une page HTML, il ne garde pas le texte source : il construit en mémoire un **arbre d'objets** où chaque balise `<header>`, `<div>`, `<li>`… devient un **node** (nœud) manipulable. Cet arbre est exposé à JavaScript via l'objet global `document`.

Modifier le DOM, c'est modifier cet arbre en mémoire : le navigateur **repeint** aussitôt l'écran pour refléter le changement. Pas besoin de recharger la page — c'est tout l'intérêt du DOM et une **exigence explicite du projet** (« HTML should not reload for each action »).

### Sélectionner un élément

On ne peut rien modifier sans d'abord **cibler** le bon node. JavaScript propose plusieurs méthodes, mais la plus polyvalente est `document.querySelector`, qui prend un **sélecteur CSS** et renvoie le **premier** élément qui correspond (ou `null` si aucun).

| Cible | Sélecteur CSS | Exemple |
|---|---|---|
| Une **balise** (tag) | nom nu | `document.querySelector('header')` |
| Un **id** | préfixe `#` | `document.querySelector('#red_header')` |
| Une **classe** | préfixe `.` | `document.querySelector('.my_list')` |

**Différences ID / class / tag** — c'est un point clé des Learning Objectives :

- **ID** : unique dans la page (un seul `#red_header`). Sert à cibler un élément précis. Le plus rapide et non ambigu.
- **class** : partagée par plusieurs éléments. Sert à styliser ou cibler un **groupe**. Un élément peut porter plusieurs classes.
- **tag name** : cible **tous** les éléments d'un même type (`header`, `li`, `p`…). Très large.

`querySelector` renvoie **un seul** élément (le premier). Pour en récupérer **plusieurs**, on utilise `querySelectorAll`, qui renvoie une **NodeList** (parcourable avec `forEach`).

### Modifier le style d'un élément

Deux approches, à bien distinguer :

1. **Style inline direct** via la propriété `.style` : `element.style.color = '#FF0000'`. Rapide, mais mélange logique et présentation, et écrase les feuilles CSS.
2. **Via des classes CSS** (recommandé) : on définit le style dans une classe (`.red { color: #FF0000; }`) puis on ajoute/retire la classe en JS avec `classList`. La présentation reste dans le CSS, JS ne fait que basculer un état.

L'objet **`classList`** est la bonne interface pour gérer les classes :

| Méthode | Effet |
|---|---|
| `classList.add('red')` | ajoute la classe (sans doublon) |
| `classList.remove('red')` | retire la classe |
| `classList.toggle('red')` | ajoute si absente, retire si présente |
| `classList.contains('red')` | teste la présence (renvoie un booléen) |

### Lire et modifier le contenu

- **`textContent`** : le **texte pur** de l'élément. Le lire renvoie le texte, l'écrire le remplace. `element.textContent = 'New Header!!!'`. C'est l'option **sûre** : le contenu est traité comme du texte, jamais interprété comme du HTML (pas de risque d'injection XSS).
- **`innerHTML`** : le contenu **en tant que HTML** (les balises sont interprétées). Puissant mais **dangereux** avec des données externes non maîtrisées. À éviter par défaut ; préférer `textContent`.

### Modifier la structure du DOM (créer, insérer)

Ajouter un élément se fait en deux temps :

1. **Créer** le node en mémoire : `document.createElement('li')` — il n'est pas encore dans la page.
2. **L'insérer** dans un parent : `parent.appendChild(newNode)` l'ajoute en dernier enfant.

On configure le nouveau node (son `textContent`, ses classes) avant ou après l'insertion — le résultat visible est le même puisque le DOM se repeint. Autres méthodes utiles : `removeChild`, `insertBefore`, et les modernes `append` / `prepend` / `remove`.

### Écouter les events (interactivité)

Une page devient interactive quand elle **réagit** aux actions de l'utilisateur. Le mécanisme central est **`addEventListener`** :

```javascript
element.addEventListener('click', function () {
  // code exécuté à chaque clic sur element
});
```

- 1er argument : le **type d'event** (`'click'`, `'mouseover'`, `'keydown'`, `'submit'`, `'DOMContentLoaded'`…).
- 2e argument : la **fonction callback**, appelée à chaque déclenchement.

`addEventListener` est préférable à `element.onclick = ...` car il permet **plusieurs** écouteurs sur le même event sans qu'ils s'écrasent.

**Cas particulier `DOMContentLoaded`** : si un script est chargé depuis le `<head>` (comme dans la tâche 8), il s'exécute **avant** que le `<body>` existe — `querySelector('#hello')` renverrait `null`. On enveloppe alors le code dans un écouteur `document.addEventListener('DOMContentLoaded', ...)` qui attend que l'arbre DOM soit entièrement construit avant de s'exécuter.

### Requêtes réseau : XMLHttpRequest vs Fetch API

Charger des données sans recharger la page = **AJAX**. Deux outils :

- **`XMLHttpRequest` (XHR)** : l'API historique. Fonctionne avec des **callbacks** et des états (`readyState`, `onload`). Verbeuse mais universelle.
- **`Fetch API`** (moderne, recommandée) : basée sur les **Promises**. Bien plus lisible. `fetch(url)` renvoie une Promise qui se résout en un objet `Response`.

Le flux Fetch typique en deux `.then` :

```javascript
fetch(url)
  .then(function (response) { return response.json(); }) // 1. parse le JSON (renvoie une Promise)
  .then(function (data) { /* 2. utilise les données */ })
  .catch(function (error) { console.error('Error:', error); }); // gère les erreurs réseau
```

Points essentiels :

- `response.json()` **ne renvoie pas** l'objet directement : il renvoie une **Promise**, d'où le second `.then`.
- Toujours terminer par un **`.catch`** pour gérer les erreurs (réseau coupé, URL invalide).
- Une **Promise** représente une valeur « pas encore disponible ». `.then` s'exécute quand elle est résolue, `.catch` quand elle échoue.

## Commandes & outils

Ce chapitre n'a **pas de compilation** : le code s'exécute directement dans le navigateur. Le flux de travail est visuel.

### Lier un script à une page

Le script JS est rattaché via une balise `<script>`. Sa **position** compte :

```html
<!-- En bas du body : le DOM existe déjà quand le script tourne (le plus simple) -->
<script type="text/javascript" src="0-script.js"></script>
```

```html
<head>
  <!-- Dans le head : le DOM n'existe pas encore -> il faut DOMContentLoaded -->
  <script type="text/javascript" src="8-script.js"></script>
</head>
```

### Tester dans le navigateur

```bash
# Ouvrir le fichier de test dans Chrome (version 57.0 ou +)
google-chrome 0-main.html
# ou simplement double-cliquer le .html
```

Ouvrir ensuite les **DevTools** (`F12` ou `Ctrl+Shift+I`) :
- Onglet **Console** : voir les `console.error`, tester des sélecteurs à la main.
- Onglet **Elements** : inspecter le DOM en direct et voir les classes/styles changer au clic.
- Onglet **Network** : observer les requêtes `fetch` (URL, statut, réponse JSON).

### Exemples concrets tirés des tâches

**Style direct** — colorer le header en rouge :

```javascript
document.querySelector('header').style.color = '#FF0000';
```

**Event + classe** — ajouter `.red` au clic :

```javascript
document.querySelector('#red_header').addEventListener('click', function () {
  document.querySelector('header').classList.add('red');
});
```

**Toggle de deux classes** — basculer entre `red` et `green` (jamais les deux, jamais aucune) :

```javascript
document.querySelector('#toggle_header').addEventListener('click', function () {
  document.querySelector('header').classList.toggle('red');
  document.querySelector('header').classList.toggle('green');
});
```

**Créer et insérer un `<li>`** :

```javascript
document.querySelector('#add_item').addEventListener('click', function () {
  const newItem = document.createElement('li');
  newItem.textContent = 'Item';
  document.querySelector('.my_list').appendChild(newItem);
});
```

**Fetch d'une valeur unique** (nom d'un personnage) :

```javascript
fetch('https://swapi-api.hbtn.io/api/people/5/?format=json')
  .then(function (response) { return response.json(); })
  .then(function (data) {
    document.querySelector('#character').textContent = data.name;
  })
  .catch(function (error) { console.error('Error:', error); });
```

**Fetch d'une liste** (titres de films) — on boucle sur `data.results` :

```javascript
fetch('https://swapi-api.hbtn.io/api/films/?format=json')
  .then(function (response) { return response.json(); })
  .then(function (data) {
    data.results.forEach(function (movie) {
      const newLi = document.createElement('li');
      newLi.textContent = movie.title;
      document.querySelector('#list_movies').appendChild(newLi);
    });
  })
  .catch(function (error) { console.error('Error:', error); });
```

**Fetch depuis le `<head>`** — attendre le DOM avant d'agir :

```javascript
document.addEventListener('DOMContentLoaded', function () {
  fetch('https://hellosalut.stefanbohacek.com/?lang=fr')
    .then(function (response) { return response.json(); })
    .then(function (data) {
      document.querySelector('#hello').textContent = data.hello;
    })
    .catch(function (error) { console.error('Error:', error); });
});
```

## Règles & style (linter)

Le projet impose la norme **`semistandard`** (« Your code should be `semistandard` compliant »). C'est la norme **StandardJS avec point-virgules obligatoires** : mêmes règles que Standard (indentation 2 espaces, guillemets simples, pas de variables inutilisées, espace après les mots-clés…) mais chaque instruction **doit** se terminer par un `;`.

Règles marquantes de `semistandard` :

- **2 espaces** d'indentation (jamais de tabulations).
- **Guillemets simples** `'...'` pour les chaînes.
- **Point-virgule obligatoire** en fin d'instruction.
- Espace après `function`, `if`, `for` : `function ()`, `if (x)`.
- Pas de variables déclarées mais non utilisées.
- Pas d'espaces en fin de ligne (trailing whitespace).

**Contrainte du langage imposée par le projet** : **interdiction de `var`** (« You are not allowed to use var »). On utilise **`const`** par défaut (valeur qui ne sera pas réassignée) et **`let`** seulement si la variable change. `const`/`let` ont une portée de **bloc** (`{ }`), plus prévisible que la portée de fonction de `var`.

### Lancer le linter

```bash
# Installer semistandard globalement (une fois)
npm install -g semistandard

# Vérifier un fichier
npx semistandard 0-script.js

# Vérifier tous les scripts du dossier
npx semistandard *.js

# Corriger automatiquement ce qui est corrigeable
npx semistandard --fix *.js
```

Si le projet définit un script npm dans son `package.json` :

```bash
npm run lint
```

Un fichier **`.eslintrc`** (ou `.eslintrc.json`) peut préciser l'environnement (`"env": { "browser": true }` — indispensable ici car `document`, `fetch`, `window` sont des globals du navigateur) et l'`ecmaVersion`. Sans ça, ESLint signalerait `document is not defined`. `semistandard` s'appuie sur ESLint sous le capot.

## En pratique

- **Nommage des fichiers** : respecter à la lettre — `0-script.js`, `1-script.js`, …, `8-script.js`. Un nom incorrect fait échouer le correcteur.
- **Newline finale** : chaque fichier doit se terminer par une **ligne vide** (« All your files should end with a new line »).
- **Répertoire** : `javascript-dom_manipulation` dans le repo `holbertonschool-higher_level_programming`.
- **Navigateur cible** : Chrome **57.0 ou supérieur** — les syntaxes modernes (Fetch, `const`, arrow functions) y sont supportées.
- **`README.md` obligatoire** à la racine du projet.

**Pièges classiques :**

- **`querySelector` renvoie `null`** si l'élément n'existe pas encore (script dans le `<head>`) ou si le sélecteur est faux. Toute manipulation sur `null` lève une erreur `Cannot read properties of null`. → Placer le script en bas du `<body>` **ou** envelopper dans `DOMContentLoaded`.
- **Oublier le `#` ou le `.`** : `querySelector('red_header')` cherche une balise `<red_header>` (inexistante), pas l'id. Il faut `#red_header`.
- **Oublier `response.json()`** ou croire qu'il renvoie directement les données : il renvoie une **Promise**, d'où la nécessité d'un second `.then`.
- **Confondre `textContent` et `innerHTML`** : pour du texte simple, toujours `textContent` (sûr et rapide).
- **Toggle des deux classes ensemble** (tâche 3) : comme le header part avec **une** classe, faire `toggle('red')` **et** `toggle('green')` garantit qu'il en a toujours exactement une. Toggle d'une seule classe casserait l'invariant.
- **Recharger la page** : interdit. Toute l'interaction passe par la modification du DOM en mémoire.

## Ressources

- [What is JavaScript?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript)
- [Introduction to the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [Document Interface](https://developer.mozilla.org/en-US/docs/Web/API/Document)
- [Element Class](https://developer.mozilla.org/en-US/docs/Web/API/Element)
- [Locating DOM elements using selectors](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Selection_and_traversal_on_the_DOM_tree)
- [CSS Selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors)
- [CSS Diner — jouer avec les sélecteurs](https://flukeout.github.io/)
- [DOM Scripting](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting)
- [Network Requests](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests)
- [What went wrong? Troubleshooting JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong)

**Références complémentaires fiables :**

- [MDN — `Element.classList`](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList)
- [MDN — Fetch API et `fetch()`](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [MDN — Using Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)
- [semistandard sur GitHub](https://github.com/standard/semistandard)
