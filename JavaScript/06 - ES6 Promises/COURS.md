# Cours — ES6 Promises

Ce chapitre pose les fondations de l'asynchrone moderne en JavaScript : la **Promise** (l'objet qui représente un résultat à venir), ses méthodes (`then`, `catch`, `finally`), les méthodes statiques (`Promise.all`, `Promise.race`, `Promise.allSettled`, `Promise.resolve`, `Promise.reject`), la gestion d'erreurs synchrones avec `try`/`throw`/`catch`, et enfin le sucre syntaxique `async`/`await`. L'objectif : savoir orchestrer plusieurs opérations qui ne se terminent pas immédiatement, sans tomber dans le « callback hell ».

## À retenir

### Pourquoi les Promises existent

JavaScript est **single-threaded** : un seul fil d'exécution. Quand une opération prend du temps (requête réseau, lecture de fichier, timer), on ne peut pas bloquer ce fil en attendant — sinon toute la page gèle. La solution historique était le **callback** : on passe une fonction qui sera rappelée « plus tard ». Mais imbriquer des callbacks devient vite illisible (le fameux *callback hell*, une pyramide de `}` qui se referment).

Une **Promise** est un objet qui **représente la valeur future** d'une opération asynchrone. Analogie : c'est un **ticket de pressing**. Tu ne repars pas avec ta chemise (la valeur), mais avec un ticket (la Promise). Plus tard, le ticket donnera soit ta chemise propre (`fulfilled`), soit une excuse « on l'a abîmée » (`rejected`).

### Les trois états d'une Promise

Une Promise est toujours dans **exactement un** de ces états :

| État | Signification | Comment on y arrive |
|------|---------------|---------------------|
| `pending` | En attente, pas encore résolue | État initial |
| `fulfilled` | Réussie, une valeur est disponible | `resolve(value)` a été appelé |
| `rejected` | Échouée, une raison/erreur est disponible | `reject(error)` a été appelé |

Point clé : une Promise est **settled** (fixée) une fois qu'elle est `fulfilled` ou `rejected`. Elle ne peut **plus changer d'état** ensuite — c'est immuable. Un `resolve` suivi d'un `reject` n'a aucun effet : le premier gagne.

### Créer une Promise

```javascript
const promise = new Promise((resolve, reject) => {
  // executor : exécuté IMMÉDIATEMENT et de façon synchrone
  if (/* tout va bien */ true) {
    resolve('done');           // -> fulfilled avec la valeur 'done'
  } else {
    reject(new Error('oops')); // -> rejected avec une Error
  }
});
```

La fonction passée au constructeur s'appelle l'**executor**. Elle reçoit deux fonctions fournies par le moteur : `resolve` et `reject`. Convention forte : **on rejette toujours avec un `new Error(...)`**, pas avec une string. Une `Error` porte un message *et* une stack trace, essentielle au débogage.

### Consommer une Promise : `then`, `catch`, `finally`

Une fois qu'on a une Promise, on **branche des handlers** dessus :

```javascript
promise
  .then((value) => {          // appelé si fulfilled
    console.log(value);
    return value * 2;          // la valeur retournée alimente le then suivant
  })
  .catch((error) => {         // appelé si rejected (n'importe où au-dessus)
    console.error(error.message);
  })
  .finally(() => {            // appelé DANS TOUS LES CAS, une fois settled
    console.log('cleanup');
  });
```

- **`then(onFulfilled)`** — reçoit la valeur de résolution. Ce qu'il **retourne** devient la valeur passée au `then` suivant : c'est le **chaînage**. Si un `then` retourne lui-même une Promise, la chaîne attend qu'elle se résolve.
- **`catch(onRejected)`** — attrape un rejet survenu **n'importe où** en amont dans la chaîne. Un seul `catch` en fin de chaîne suffit souvent à couvrir tous les maillons.
- **`finally(onFinally)`** — s'exécute que la Promise réussisse ou échoue. Idéal pour le nettoyage (fermer un loader, un fichier). Il ne reçoit **aucun argument** et ne modifie pas la valeur transmise.

> À noter : `then` peut aussi prendre un second argument (`then(onFulfilled, onRejected)`), mais `.catch(fn)` est équivalent à `.then(null, fn)` et se lit mieux.

### Les méthodes statiques du constructeur Promise

Ce sont des raccourcis et des combinateurs qui travaillent sur **plusieurs** Promises.

**`Promise.resolve(value)`** — crée immédiatement une Promise déjà `fulfilled` :
```javascript
Promise.resolve({ firstName: 'Bob', lastName: 'Dylan' });
// équivaut à new Promise((resolve) => resolve({...}))
```

**`Promise.reject(error)`** — crée immédiatement une Promise déjà `rejected` :
```javascript
Promise.reject(new Error('guillaume.jpg cannot be processed'));
```

**`Promise.all(iterable)`** — attend que **toutes** les Promises réussissent, puis résout avec un **tableau des valeurs** (dans l'ordre d'entrée). Si **une seule** échoue, `all` rejette **immédiatement** avec cette erreur (fail-fast). C'est le « tout ou rien ».
```javascript
Promise.all([uploadPhoto(), createUser()])
  .then(([photo, user]) => { /* les deux ont réussi */ });
```

**`Promise.race(iterable)`** — se règle dès que la **première** Promise se règle (fulfilled *ou* rejected), en adoptant son résultat. Utile pour du load-balancing ou un timeout.
```javascript
Promise.race([chinaDownload, USDownload]); // la plus rapide gagne
```

**`Promise.allSettled(iterable)`** — attend que **toutes** soient réglées, sans jamais rejeter. Résout avec un tableau d'objets décrivant chaque issue :
```javascript
// [{ status: 'fulfilled', value: ... }, { status: 'rejected', reason: ... }]
```
Contrairement à `all`, on récupère le résultat de **chacune**, y compris celles qui ont échoué. Parfait quand on veut « lancer tout et faire le bilan ».

| Méthode | Attend | Résout avec | Rejette si |
|---------|--------|-------------|-----------|
| `all` | toutes réussissent | tableau des valeurs | une échoue (fail-fast) |
| `race` | la 1re réglée | valeur/erreur de la 1re | la 1re est un rejet |
| `allSettled` | toutes réglées | tableau `{status, value/reason}` | jamais |

### Erreurs synchrones : `throw`, `try`/`catch`

Indépendamment des Promises, JavaScript gère les erreurs **synchrones** avec `throw` et `try`/`catch` :

```javascript
function divideFunction(numerator, denominator) {
  if (denominator === 0) {
    throw new Error('cannot divide by 0'); // interrompt l'exécution
  }
  return numerator / denominator;
}
```

- **`throw expr`** — lève une exception. L'exécution de la fonction s'arrête net et « remonte » jusqu'au premier `try` englobant.
- **`try { ... } catch (error) { ... } finally { ... }`** — le `try` tente le code risqué ; si une exception est levée, le `catch` la capture dans `error` ; le `finally` s'exécute toujours.

```javascript
function guardrail(mathFunction) {
  const queue = [];
  try {
    queue.push(mathFunction());          // valeur si succès
  } catch (error) {
    queue.push(error.toString());        // 'Error: cannot divide by 0'
  } finally {
    queue.push('Guardrail was processed'); // toujours ajouté
  }
  return queue;
}
```

`error.toString()` produit `'Error: cannot divide by 0'` (préfixe `Error:` inclus), là où `error.message` ne donnerait que `'cannot divide by 0'`.

### `async` / `await` : l'asynchrone qui se lit comme du synchrone

`async`/`await` est du **sucre syntaxique par-dessus les Promises**. Rien de nouveau sous le capot, mais un code bien plus lisible.

- Une fonction déclarée **`async`** retourne **toujours une Promise**. Un `return x` la résout avec `x` ; un `throw` la rejette.
- **`await promise`** met en pause la fonction `async` jusqu'à ce que la Promise soit réglée, puis **renvoie sa valeur** (ou propage son erreur comme une exception).

```javascript
async function loadProfile() {
  try {
    const photo = await uploadPhoto();   // attend la valeur, pas la Promise
    const user = await createUser();
    console.log(`${photo.body} ${user.firstName} ${user.lastName}`);
  } catch (error) {
    console.log('Signup system offline'); // capture les rejets via try/catch
  }
}
```

Avec `await`, les rejets de Promise deviennent des exceptions classiques : on les attrape avec `try`/`catch`, exactement comme du code synchrone. `await` ne s'utilise **qu'à l'intérieur** d'une fonction `async` (ou au top-level d'un module ES).

## Commandes & outils

Le projet est un environnement Node avec **Babel** (pour transpiler la syntaxe ES modules `import`/`export`), **Jest** (tests) et **ESLint** (lint). Les scripts sont définis dans `package.json`.

### `npm install`

À lancer **une fois** après avoir récupéré `package.json`. Installe Jest, Babel, ESLint et les configs dans `node_modules/`.

### Exécuter un fichier : `npm run dev`

```bash
npm run dev 0-main.js
```
Le script `dev` appelle `npx babel-node`, qui transpile à la volée puis exécute. C'est ce qui permet d'utiliser `import`/`export` (ES modules) dans les fichiers `*-main.js` sans configuration supplémentaire. Exemple concret :

```javascript
// 0-main.js
import getResponseFromAPI from './0-promise.js';

const response = getResponseFromAPI();
console.log(response instanceof Promise); // -> true
```

### Lancer les tests : `npm run test`

```bash
npm run test        # exécute tous les *.test.js via Jest
```

### `babel.config.js`

Configure Babel pour cibler la version de Node courante via `@babel/preset-env` :
```javascript
module.exports = {
  presets: [['@babel/preset-env', { targets: { node: 'current' } }]],
};
```
Cela transpile `import`/`export` et la syntaxe ES récente vers ce que Node comprend nativement.

## Règles & style (linter)

Le README impose : *« Your code will be verified against lint using ESLint »*. Le linter du projet est donc **ESLint** (pas semistandard ici), configuré via `.eslintrc.js`.

### Configuration (`.eslintrc.js`)

- **`extends: ['airbnb-base', 'plugin:jest/all']`** — la base de règles **Airbnb** (une des conventions JS les plus strictes : point-virgules obligatoires, `const`/`let` jamais `var`, indentation 2 espaces, pas de variables inutilisées, préférence pour les arrow functions, etc.) plus toutes les règles du plugin **Jest** pour les tests.
- **`env`** : `es6: true` et `jest: true` (les globals `describe`, `test`, `expect`… sont reconnus), `browser: false`.
- **`parserOptions`** : `ecmaVersion: 2018`, `sourceType: 'module'` (autorise `import`/`export`).
- **`rules`** assouplies : `no-console: 'off'` (les `console.log` sont permis), `no-shadow: 'off'`, et `no-restricted-syntax` limité aux `LabeledStatement`/`WithStatement`.
- **`overrides`** : `babel.config.js` est exclu du lint.

### Lancer le linter

```bash
npm run lint 0-promise.js          # -> ./node_modules/.bin/eslint
npm run check-lint                 # lint tous les fichiers [0-9]*.js
npm run full-test                  # eslint [0-9]*.js && jest (lint + tests)
```

Convention générale du monde JS : **`semistandard`** (Standard + point-virgules) ou **ESLint** avec une config partagée (`airbnb-base`, `standard`). Ici c'est Airbnb via ESLint. Pour vérifier un fichier isolé sans les scripts : `npx eslint 3-all.js`.

## En pratique

### Contraintes Holberton
- **Noms de fichiers imposés** : `0-promise.js`, `1-promise.js`, `2-then.js`, `3-all.js`, `4-user-promise.js`, `5-photo-reject.js`, `6-final-user.js`, `7-load_balancer.js`, `8-try.js`, `9-try.js`. Respecter à la lettre (le correcteur les importe par ce nom).
- **Extension `.js`** obligatoire, chaque fichier **termine par une newline**.
- **Toutes les fonctions doivent être exportées** — ici `export default function ...`.
- Un `README.md` à la racine du dossier est **obligatoire**.

### Pièges classiques
- **Oublier de retourner la Promise/chaîne.** Dans une fonction comme `handleResponseFromAPI`, il faut `return promise.then(...)...` : sans le `return`, l'appelant ne peut pas chaîner ni `await`.
- **Rejeter avec une string.** Toujours `reject(new Error('message'))`, jamais `reject('message')` : Airbnb l'interdit (`prefer-promise-reject-errors`) et on perd la stack.
- **Confondre `all` et `allSettled`.** Si une seule Promise peut échouer sans devoir tout annuler, utiliser `allSettled` et lire `status`/`value`/`reason`. Task 6 attend précisément le format `{status, value}` où `value` vaut `result.value` si `fulfilled`, sinon `result.reason`.
- **`error.message` vs `error.toString()`.** Task 9 attend `'Error: cannot divide by 0'` : c'est `error.toString()`, pas `error.message`.
- **`await` hors d'une fonction `async`.** Provoque un `SyntaxError`. Encapsuler dans une fonction `async` (voir le `test = async () => {...}` de `7-main.js`).
- **Un `return` dans un `finally`** (comme dans la task 9) écrase toute valeur/erreur en attente : à connaître, mais Airbnb le déconseille (`no-unsafe-finally`). Préférer construire `queue` dans le `try`/`catch` et `return queue` après le bloc.
- **`Promise.race` adopte aussi les rejets.** La première réglée gagne, même si c'est un rejet : prévoir un `catch` si les entrées peuvent échouer.

### Correspondance tâches ↔ concepts
| Fichier | Concept illustré |
|---------|------------------|
| `0-promise.js` | `new Promise` + `resolve` |
| `1-promise.js` | `resolve`/`reject` conditionnels |
| `2-then.js` | chaînage `then`/`catch`/`finally` |
| `3-all.js` | `Promise.all` |
| `4-user-promise.js` | `Promise.resolve` |
| `5-photo-reject.js` | `Promise.reject` |
| `6-final-user.js` | `Promise.allSettled` |
| `7-load_balancer.js` | `Promise.race` |
| `8-try.js` | `throw` |
| `9-try.js` | `try`/`catch`/`finally` |

## Ressources

- [Promise — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [JavaScript Promise: An introduction — web.dev / Google](https://developers.google.com/web/fundamentals/primers/promises)
- [await — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await)
- [async function — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [throw / try — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw)

Références complémentaires fiables :
- [Using Promises — MDN Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)
- [Promise.all / race / allSettled — MDN (méthodes statiques)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise#static_methods)
- [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
