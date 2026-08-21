# Cours — HBnB · Simple Web Client

Cette partie construit le **front-end** de HBnB en HTML5, CSS3 et JavaScript ES6. On crée quatre pages (Login, liste des places, détail d'une place, ajout d'avis) qui dialoguent avec l'API back-end via **Fetch**, en gérant la session utilisateur par **cookie JWT**.

---

## À retenir

### 1. La séparation front / back

Jusqu'ici tout était côté serveur. Ici on ajoute un **client** : des pages statiques (HTML/CSS) rendues par le navigateur, animées par du **JavaScript** qui appelle l'API HTTP. Le serveur ne renvoie plus des pages complètes mais des **données JSON** ; c'est le JavaScript qui construit le DOM. Cette architecture (Single Page-ish, rendu côté client) permet de **mettre à jour l'interface sans recharger la page**.

### 2. HTML5 sémantique

Le HTML sémantique utilise des balises qui **décrivent le sens** du contenu plutôt que sa présentation. `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` remplacent les `<div>` génériques. Bénéfices : accessibilité (lecteurs d'écran), SEO, et code lisible.

| Balise | Rôle dans HBnB |
|--------|----------------|
| `<header>` | Logo (`class="logo"`) + bouton login (`class="login-button"`) |
| `<nav>` | Liens `index.html`, `login.html` |
| `<main>` | Contenu de la page (liste, détail, formulaire) |
| `<footer>` | Mention « all rights reserved » |

### 3. Le modèle en boîtes CSS et les contraintes fixes

Chaque élément est une **boîte** : `content → padding → border → margin`. Le projet impose des valeurs fixes pour les cartes (`place-card`, `review-card`) :

```css
.place-card, .review-card {
    margin: 20px;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 10px;
}
```

Le reste (palette, police, images, favicon) est **libre**. Pour les mises en page, on privilégie **Flexbox** (`display: flex`) et le **responsive** via unités relatives et *media queries*.

### 4. JavaScript ES6 : les outils modernes

ES6 (ECMAScript 2015) apporte la syntaxe qu'on utilise partout ici :

| Fonctionnalité | Intérêt |
|----------------|---------|
| `const` / `let` | Portée de bloc, remplacent `var` |
| Arrow functions `() => {}` | Concises, `this` lexical |
| Template literals `` `${x}` `` | Interpolation de chaînes |
| `async` / `await` | Code asynchrone lisible (au lieu des chaînes de `.then`) |
| Destructuring `{ email, password }` | Extraction directe |

### 5. Asynchrone et Fetch API

Un appel réseau prend du temps ; on ne peut pas **bloquer** le navigateur en l'attendant. `fetch()` renvoie une **Promise** qui se résout quand la réponse arrive. Avec `async/await`, on écrit ce code comme s'il était séquentiel :

```javascript
const response = await fetch(url, options);  // attend la réponse
const data = await response.json();          // attend le parsing JSON
```

Attention : `fetch` ne **rejette pas** sur une erreur HTTP (401, 404, 500). Il faut vérifier `response.ok` explicitement.

### 6. Authentification côté client : le cookie JWT

Après un login réussi, l'API renvoie un `access_token`. Le client le **stocke dans un cookie** et le renvoie ensuite dans l'en-tête `Authorization: Bearer <token>` de chaque requête protégée.

```javascript
document.cookie = `token=${data.access_token}; path=/`;
```

À chaque chargement de page, on **lit le cookie** pour savoir si l'utilisateur est authentifié : cela décide d'afficher ou masquer le lien de login, le formulaire d'avis, ou de **rediriger** vers `index.html`.

> Cookie vs. `localStorage` : le cookie est envoyé automatiquement et peut être partagé entre pages via `path=/`. En production on ajouterait les attributs `Secure`, `HttpOnly` (côté serveur) et `SameSite` pour la sécurité.

### 7. CORS : pourquoi ça bloque et comment débloquer

Le navigateur applique la **Same-Origin Policy** : un script servi depuis `http://127.0.0.1:5500` n'a pas le droit d'appeler `http://127.0.0.1:5000` (origine différente = port différent). C'est **CORS** (Cross-Origin Resource Sharing).

La solution est **côté serveur** : l'API Flask doit renvoyer l'en-tête `Access-Control-Allow-Origin`. On installe `flask-cors` :

```python
from flask_cors import CORS
CORS(app, resources={r"/api/*": {"origins": "*"}})
```

Le client ne peut rien faire seul contre une erreur CORS : c'est bien l'API qu'on modifie.

### 8. Manipulation dynamique du DOM

On ne code pas les places en dur dans le HTML : on les **génère** à partir des données de l'API.

- `document.getElementById('places-list')` récupère un conteneur.
- `document.createElement('div')` crée un élément.
- `element.innerHTML = ...` ou `textContent` le remplit.
- `container.appendChild(element)` l'insère.

Le **filtrage client** (par prix) se fait sans requête réseau : on parcourt les cartes déjà affichées et on joue sur `element.style.display` (`'none'` / `'block'`).

---

## Commandes & outils

### Lancer un serveur local statique

Ouvrir les fichiers en `file://` casse Fetch et les cookies. On sert le dossier via HTTP :

```bash
# Python (intégré, aucune install)
python3 -m http.server 5500

# ou l'extension "Live Server" de VS Code
```

### Login : écouter le formulaire et appeler l'API

```javascript
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();                       // pas de rechargement
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      await loginUser(email, password);
    });
  }
});

async function loginUser(email, password) {
  const response = await fetch('http://127.0.0.1:5000/api/v1/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (response.ok) {
    const data = await response.json();
    document.cookie = `token=${data.access_token}; path=/`;
    window.location.href = 'index.html';
  } else {
    alert('Login failed: ' + response.statusText);
  }
}
```

### Lire un cookie par son nom

```javascript
function getCookie(name) {
  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const [key, value] = cookie.trim().split('=');
    if (key === name) return value;
  }
  return null;
}
```

### Récupérer et afficher les places (GET protégé)

```javascript
async function fetchPlaces(token) {
  const response = await fetch('http://127.0.0.1:5000/api/v1/places/', {
    method: 'GET',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (response.ok) {
    const places = await response.json();
    displayPlaces(places);
  }
}

function displayPlaces(places) {
  const list = document.getElementById('places-list');
  list.innerHTML = '';                              // vider avant re-render
  places.forEach((place) => {
    const card = document.createElement('div');
    card.className = 'place-card';
    card.dataset.price = place.price;               // sert au filtre
    card.innerHTML = `
      <h2>${place.title}</h2>
      <p>Price per night: $${place.price}</p>
      <button class="details-button"
              onclick="window.location.href='place.html?id=${place.id}'">
        View Details
      </button>`;
    list.appendChild(card);
  });
}
```

### Filtrage client par prix

```javascript
document.getElementById('price-filter').addEventListener('change', (event) => {
  const max = event.target.value;                   // '10' | '50' | '100' | 'All'
  document.querySelectorAll('.place-card').forEach((card) => {
    const price = Number(card.dataset.price);
    card.style.display = (max === 'All' || price <= Number(max)) ? 'block' : 'none';
  });
});
```

### Lire le paramètre d'URL (place ID)

```javascript
function getPlaceIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');                          // place.html?id=<uuid>
}
```

### Soumettre un avis (POST protégé)

```javascript
async function submitReview(token, placeId, reviewText, rating) {
  const response = await fetch('http://127.0.0.1:5000/api/v1/reviews/', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text: reviewText, rating, place_id: placeId })
  });
  if (response.ok) {
    alert('Review submitted successfully!');
    document.getElementById('review-form').reset();
  } else {
    alert('Failed to submit review');
  }
}
```

---

## Règles & style (linter)

- **HTML et CSS : validité W3C obligatoire.** Toutes les pages doivent passer le validateur sans erreur :
  - HTML : [validator.w3.org](https://validator.w3.org/)
  - CSS : [jigsaw.w3.org/css-validator](https://jigsaw.w3.org/css-validator/)

  Vérifier notamment : `<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="utf-8">`, attribut `alt` sur chaque `<img>`, balises correctement fermées et imbriquées, `<label>` associé à chaque champ de formulaire.

- **JavaScript : ESLint / semistandard.** Le style Holberton habituel est **semistandard** (standard + point-virgules). Depuis le dossier du projet :

```bash
npx eslint .
# ou, si semistandard est utilisé :
npx semistandard scripts.js
```

  Bonnes pratiques ES6 attendues :

| Règle | Détail |
|-------|--------|
| Pas de `var` | Utiliser `const` par défaut, `let` si réassignation |
| Point-virgules | Terminer chaque instruction (semistandard) |
| Indentation | 2 espaces, pas de tabulations |
| Quotes | Chaînes en simples quotes `'...'` |
| `===` | Comparaison stricte, jamais `==` |
| Pas de variables inutilisées | `no-unused-vars` |

- **Structure imposée du projet** : classes CSS exactes — `logo`, `login-button`, `place-card`, `details-button`, `place-details`, `place-info`, `review-card`, `add-review`, `form`. Les cartes respectent margin `20px`, padding `10px`, border `1px solid #ddd`, border-radius `10px`.

---

## En pratique

**Ordre de travail** :

1. **Tâche 0 — Design** : compléter le HTML/CSS des 4 pages à partir des *base files* fournis. Aucun JS encore, juste la structure et le style valides W3C.
2. **Tâche 1 — Login** : brancher le formulaire sur l'API, stocker le token en cookie, rediriger.
3. **Tâche 2 — Index** : vérifier l'auth, fetch des places, rendu dynamique, filtre par prix.
4. **Tâche 3 — Place details** : lire l'`id` dans l'URL, fetch du détail, afficher amenities + reviews, montrer le formulaire d'avis si connecté.
5. **Tâche 4 — Add review** : rediriger les non-authentifiés, POST de l'avis, messages succès/erreur.

**Pièges classiques :**

- **Erreur CORS** : ne pas chercher à la corriger côté client — c'est l'API Flask qu'il faut configurer (`flask-cors`).
- **Ouvrir en `file://`** : les cookies et Fetch ne fonctionnent pas correctement → toujours servir via HTTP local.
- **`fetch` qui ne throw pas** : toujours tester `response.ok` avant de lire le JSON.
- **Oublier `event.preventDefault()`** : le formulaire recharge la page et l'appel Fetch est perdu.
- **Token absent** : sur une page protégée, si `getCookie('token')` est `null`, rediriger vers `index.html`.
- **Injection HTML** : `innerHTML` avec des données non maîtrisées expose au XSS ; en contexte réel, préférer `textContent` pour le texte utilisateur (avis, noms).
- **`Content-Type` manquant** sur les POST JSON → l'API rejette la requête.

**Contraintes Holberton :**

- Dépôt : `holbertonschool-hbnb`, répertoire `part4`.
- Partir des **base files** fournis (`login.html`, `index.html`, `place.html`, `add_review.html`, `styles.css`, `scripts.js`, images).
- Header avec le `logo.png` (classe `logo`) et un `login-button` ; footer avec la mention de droits réservés.
- Palette, police, images et favicon **au choix** de l'étudiant.
- **Toutes les pages valides au W3C Validator.**

---

## Ressources

- [HTML5 Documentation (MDN)](https://developer.mozilla.org/en-US/docs/Glossary/HTML5)
- [CSS3 Documentation (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS3)
- [JavaScript ES6 Features (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/New_in_JavaScript/ECMAScript_2015)
- [Fetch API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Responsive Web Design Basics (web.dev)](https://web.dev/articles/responsive-web-design-basics)
- [Handling Cookies in JavaScript (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie)
- [Client-Side Form Validation (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation)
- [HTML Semantic Elements (MDN)](https://developer.mozilla.org/en-US/docs/Glossary/Semantics#Semantics_in_HTML)
- [DOM Manipulation (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [FormData API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/FormData)
- [CORS in a Flask API (article)](https://medium.com/@mterrano1/cors-in-a-flask-api-38051388f8cc)

Références complémentaires fiables :

- [MDN — Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [MDN — CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [W3C Markup Validation Service](https://validator.w3.org/) · [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)
- [Flask-CORS Documentation](https://flask-cors.readthedocs.io/en/latest/)
