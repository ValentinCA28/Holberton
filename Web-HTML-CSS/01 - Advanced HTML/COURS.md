# Cours — Advanced HTML

Ce chapitre a un seul objectif : **structurer une page web avec du HTML sémantique**, sans aucune décoration. On construit progressivement la page d'accueil d'une agence fictive, `Techium`, en empilant les briques du langage — squelette, sections, titres, textes, listes, médias — pour qu'à la fin le document ait du **sens** avant même d'avoir du style. La règle d'or du projet : **les détails comptent** (minuscule vs majuscule, une lettre de travers), car un navigateur pardonne beaucoup mais le validateur W3C, non.

---

## À retenir

### Le HTML décrit du *sens*, pas de l'apparence

Une erreur de débutant est de choisir une balise pour l'effet visuel qu'elle produit (« un `h1` c'est gros et gras »). C'est l'inverse : on choisit une balise pour **ce qu'elle signifie**, et le style viendra plus tard (en CSS). Un titre est un `h1` parce que c'est le titre principal du document, pas parce qu'on veut du gros texte. Cette discipline s'appelle le **HTML sémantique** et elle a trois bénéfices concrets :

1. **Accessibilité** — les lecteurs d'écran naviguent de titre en titre, de région en région. Un `<nav>` est annoncé « navigation », un `<h2>` permet de sauter à une section. Du `<div>` partout est muet.
2. **SEO** — les moteurs de recherche comprennent la hiérarchie et le rôle de chaque zone.
3. **Maintenabilité** — un code où `<header>`, `<main>`, `<footer>` sautent aux yeux se relit en quelques secondes.

### Le squelette d'une page HTML5

Toute page part de la même ossature. Analogie : c'est la **carte d'identité + le corps** du document.

```html
<!DOCTYPE html>
<html lang="en" dir="ltr">
  <head>
    <!-- métadonnées : invisibles, destinées au navigateur et aux robots -->
  </head>
  <body>
    <!-- contenu visible -->
  </body>
</html>
```

- `<!DOCTYPE html>` : **première ligne, sans exception**, sans commentaire au-dessus. Il déclare « ce document est du HTML5 » et bascule le navigateur en *standards mode* (par opposition au *quirks mode*, un mode de compatibilité qui imite les bugs des vieux navigateurs).
- `<html lang="en" dir="ltr">` : la racine. `lang` donne la langue (code ISO 2 lettres : `en`, `fr`, `es`…) — utile pour la synthèse vocale et la traduction. `dir` donne le sens de lecture : `ltr` (left-to-right) ou `rtl` (right-to-left, pour l'arabe ou l'hébreu).
- `<head>` : tout ce qui **ne s'affiche pas** dans la page (titre de l'onglet, encodage, description, favicon…).
- `<body>` : tout ce qui **s'affiche**.

### Le `<head>` : les métadonnées essentielles

| Élément | Rôle |
|---|---|
| `<meta charset="utf-8">` | Encodage des caractères. **utf-8** couvre tous les alphabets et les emojis. À mettre en premier dans le `head`. |
| `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">` | Rend la page **responsive** : elle s'adapte à la largeur réelle de l'appareil au lieu de simuler un écran de bureau sur mobile. |
| `<title>Homepage - Techium</title>` | Texte de l'onglet et des résultats Google. Un seul par page. |
| `<meta name="description" content="Techium is a digital agency">` | Résumé de la page (souvent affiché sous le lien dans Google). |
| `<link rel="icon" type="image/x-icon" href="./favicon.ico">` | Le **favicon**, la petite icône de l'onglet. |

### Les régions sémantiques (le cœur du chapitre)

HTML5 offre des balises de **structure** qui remplacent les `<div>` génériques. Elles découpent la page en régions au rôle clair :

| Balise | Signification | Combien par page |
|---|---|---|
| `<header>` | En-tête : logo, navigation, titre d'introduction | 1 par page (mais aussi possible dans un `article`/`section`) |
| `<nav>` | Bloc de **liens de navigation** principaux | Généralement 1 ou 2 (menu principal + secondaire) |
| `<main>` | Le **contenu principal et unique** de la page | **Exactement 1** |
| `<section>` | Un regroupement thématique de contenu, avec en général un titre | Autant que nécessaire |
| `<article>` | Un contenu **autonome et réutilisable** (une actualité, un témoignage, un post) | Autant que nécessaire |
| `<aside>` | Contenu **annexe** au contenu principal (encadré, complément) | Selon besoin |
| `<footer>` | Pied de page : copyright, liens légaux, contact | 1 par page |

**Analogie du journal** : `<header>` = la une avec le titre du journal, `<nav>` = le sommaire, `<main>` = les pages d'articles, chaque `<section>` = une rubrique (Sport, Culture…), chaque `<article>` = un article qu'on pourrait découper et lire seul, `<aside>` = un encadré en marge, `<footer>` = les mentions légales en dernière page.

**Test « article vs section »** : si le contenu garde tout son sens sorti de la page (on pourrait le republier ailleurs tel quel), c'est un `<article>`. Si c'est juste un regroupement thématique interne, c'est une `<section>`.

### La hiérarchie des titres `<h1>`–`<h6>`

Les titres forment un **plan (outline)**, comme la table des matières d'un livre. On **ne saute pas de niveau** :

```
h1  Homepage                (le titre du document — un seul par page)
├── h2  Services            (titre de section)
│   ├── h3  Design & Concept
│   └── h3  UX Design
└── h2  Works
    └── h3  Interior Design
```

Pourquoi l'ordre est important : un lecteur d'écran construit la navigation à partir de ces niveaux. Un `<h1>` suivi directement d'un `<h4>` casse la logique et déroute l'utilisateur. **Le niveau exprime l'importance, pas la taille** — on ne choisit jamais un `<h3>` « parce qu'on le voulait plus petit », ça se règlera en CSS.

### `<div>` vs `<span>` : les balises génériques (sans sémantique)

Quand aucune balise sémantique ne convient, on utilise un conteneur neutre. Le seul critère de choix est le **flux** :

| | Type | Usage |
|---|---|---|
| `<div>` | **Block** — prend toute la largeur, force un retour à la ligne | Regrouper un bloc de contenu (souvent pour l'accrocher en CSS) |
| `<span>` | **Inline** — reste dans le fil du texte, sur la même ligne | Cibler un bout de texte à l'intérieur d'une phrase ou d'une ligne |

Règle : n'utiliser `<div>`/`<span>` **que** lorsqu'aucune balise sémantique n'a de sens. Dans le projet, on wrappe par exemple le contenu d'un `<header>` dans un `<div>` (pour un futur besoin de mise en page), et on met le nom `Techium` dans un `<span>` (un simple mot inline).

### Les autres contenus construits dans le projet

- **Paragraphes `<p>`** : chaque bloc de texte courant. Ne jamais mettre du texte « nu » directement dans une `<section>` ou un `<article>`.
- **Listes** : `<ul>` (non ordonnée, à puces) et `<ol>` (ordonnée, numérotée), contenant des `<li>`. Servent aux menus de navigation, aux listes de liens.
- **Liens `<a href="…">`** : la brique de l'hypertexte. `href="#services"` pointe vers l'ancre `id="services"` de la même page (navigation interne fluide) ; `href="https://…"` vers l'extérieur.
- **Séparateur `<hr>`** : une rupture thématique de contenu (balise auto-fermante, sans contenu).
- **Citations `<blockquote>`** : un bloc cité, souvent avec `<cite>` pour la source. Sert aux témoignages clients.
- **`<address>`** : les coordonnées de contact de l'auteur/de l'article.
- **Balises de sens inline** : `<strong>` (importance forte, ≠ juste « gras »), `<em>` (emphase), `<abbr>` (abréviation), `<sub>`/`<sup>` (indice/exposant). Encore une fois : on les choisit pour le sens, pas pour l'effet.

### Les médias : SVG, GIF, PNG, JPG, vidéo, audio, iframe

Différencier les formats d'image est un objectif explicite du chapitre :

| Format | Nature | Quand l'utiliser |
|---|---|---|
| **JPG/JPEG** | Matriciel (pixels), compression avec perte | Photographies, images riches en couleurs |
| **PNG** | Matriciel, compression sans perte, **transparence** | Logos, captures d'écran, images avec fond transparent |
| **GIF** | Matriciel, 256 couleurs, **animation** | Petites animations simples |
| **SVG** | **Vectoriel** (formules mathématiques) | Logos, icônes : se redimensionne sans jamais pixeliser, poids léger |

Règle mnémotechnique : **photo → JPG**, **logo/icône net et redimensionnable → SVG**, **transparence sans vectoriel → PNG**, **petite animation → GIF**.

- **Image** : `<img src="…" alt="…">`. L'attribut **`alt` est obligatoire** : il décrit l'image pour les non-voyants et s'affiche si l'image ne charge pas.
- **Tableau de données** : `<table>` avec `<thead>`, `<tbody>`, `<tr>` (ligne), `<th>` (cellule d'en-tête), `<td>` (cellule de donnée). **Uniquement pour des données tabulaires**, jamais pour faire de la mise en page.
- **Détails repliables** : `<details>` + `<summary>` créent un bloc accordéon natif, sans JavaScript.
- **Vidéo** : `<video controls>` avec des `<source>`.
- **Audio** : `<audio controls>` avec des `<source>`.
- **Contenu externe** : `<iframe>` embarque une autre page (carte, vidéo YouTube…).

---

## Commandes & outils

### Squelette minimal complet (tâches 0 à 3)

```html
<!DOCTYPE html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <title>Homepage - Techium</title>
    <meta name="description" content="Techium is a digital agency">
    <link rel="icon" type="image/x-icon" href="./favicon.ico">
    <link rel="icon" type="image/png" href="./favicon.png">
  </head>
  <body>
    <header>Header</header>
    <main>Main content</main>
    <footer>Footer</footer>
  </body>
</html>
```

### Une section complète bien structurée (tâche 16)

Le pattern récurrent du projet : une `<section>` contient un `<header>` (titre + accroche) et un `<div>` frère pour le reste du contenu.

```html
<section>
  <div>
    <header>
      <h2>Services</h2>
      <p>We work with you</p>
    </header>
    <div>
      <h3>Design &amp; Concept</h3>
      <h3>Digital Strategy</h3>
      <h3>UX Design</h3>
    </div>
  </div>
</section>
```

### Articles autonomes (actualités, témoignages)

```html
<section>
  <h2>Latest news</h2>
  <article>
    <p>Career</p>
    <h3>Hoc loco tenere se Triarius non potuit.</h3>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  </article>
</section>
```

### Navigation par liste de liens

```html
<header>
  <nav>
    <ul>
      <li><a href="#services">Services</a></li>
      <li><a href="#works">Works</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>
```

### Un tableau de données

```html
<table>
  <thead>
    <tr>
      <th>Plan</th>
      <th>Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Basic</td>
      <td>$10</td>
    </tr>
  </tbody>
</table>
```

### Médias : vidéo, audio, iframe, détails

```html
<video controls width="640">
  <source src="movie.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>

<audio controls>
  <source src="sound.mp3" type="audio/mpeg">
</audio>

<iframe src="https://www.example.com" title="Example" width="600" height="400"></iframe>

<details>
  <summary>More info</summary>
  <p>Hidden content revealed on click.</p>
</details>
```

### Commentaires (tâche 17)

```html
<!-- Header -->
<header>…</header>
<!-- Main -->
<main>…</main>
```

Les commentaires balisent les grandes zones pour scanner le code plus vite. Ils sont invisibles à l'affichage.

### Caractères réservés (entités HTML)

Certains caractères ont une signification en HTML et doivent être **échappés** :

| Caractère | Entité |
|---|---|
| `&` | `&amp;` |
| `<` | `&lt;` |
| `>` | `&gt;` |
| `"` | `&quot;` |

C'est pourquoi « Design & Concept » s'écrit `Design &amp; Concept` pour passer le validateur.

---

## Règles & style (linter)

Ce projet est validé par le **validateur W3C** (https://validator.w3.org/). Les contraintes Holberton et les bonnes pratiques :

1. **Un seul `<!DOCTYPE html>`, sur la première ligne**, sans commentaire au-dessus.
2. **Toutes les balises fermées** correctement et **imbriquées** dans le bon ordre (on ferme la dernière ouverte en premier). Les balises auto-fermantes (`<meta>`, `<link>`, `<img>`, `<hr>`, `<br>`, `<source>`) n'ont pas de fermeture.
3. **Attribut `alt` obligatoire sur chaque `<img>`**.
4. **Indentation de 2 espaces**, cohérente, sans mélange tabs/espaces.
5. **Fichier terminé par une newline** (une ligne vide en fin de fichier) — convention Holberton stricte.
6. **Tout en minuscules** pour les noms de balises et d'attributs. Attention : le projet insiste sur la casse exacte du texte (« Homepage » ≠ « homepage »).
7. **Un seul `<main>`, un seul `<h1>`** par page ; hiérarchie de titres sans saut de niveau.
8. **Caractères spéciaux échappés** (`&amp;`, `&lt;`…).

**Comment valider** :

- Interface web : coller le code ou uploader le fichier sur https://validator.w3.org/.
- En ligne de commande, valider une URL :

```bash
curl -s "https://validator.w3.org/nu/?doc=https://example.com/0-index.html&out=json"
```

- Ou uploader directement un fichier local :

```bash
curl -s -H "Content-Type: text/html; charset=utf-8" \
  --data-binary @0-index.html \
  "https://validator.w3.org/nu/?out=json"
```

> Note : plusieurs tâches indiquent explicitement **« W3C won't pass — you can ignore it »**. C'est normal : à ce stade la page est incomplète (titres sans contenu, sections vides). On ne se laisse pas bloquer par le validateur sur ces étapes intermédiaires ; il redevient pertinent une fois la structure complète.

---

## En pratique

### Nommage et organisation

- **Répertoire du projet** : `html_advanced`.
- **Fichiers** : `0-index.html`, `1-index.html`, … `40-...html`, plus `article.html`, `11-styleguide.html`, `13-styleguide.html`. Respecter **exactement** les noms demandés (chiffre + tiret + nom).
- **Favicons** (`favicon.ico`, `favicon.png`) placés **à la racine du projet**, à côté des fichiers `index`.
- La société s'appelle **`Techium`** partout — même casse.

### La méthode « copie et enrichis »

Le projet est **incrémental** : presque chaque tâche demande de **copier le fichier précédent** dans un nouveau, puis d'ajouter un seul concept. Ne repartez pas de zéro à chaque fois :

```bash
cp 2-index.html 3-index.html   # puis on ajoute header/main/footer
```

Cet ordre est volontaire : chaque nouvelle balise s'ajoute sur une base déjà validée, on isole ainsi facilement l'erreur si le rendu casse.

### Pièges classiques

- **Casse et fautes de frappe** : `<sectoin>`, `Servcies`, un `class` mal orthographié → le correcteur automatique échoue. Relire caractère par caractère.
- **`<div>` partout** (la « divitis ») : dès qu'une balise sémantique existe (`<nav>`, `<article>`, `<header>`…), l'utiliser à la place d'un `<div>`.
- **Texte nu dans un conteneur** : mettre le texte dans un `<p>`, pas directement dans une `<section>`.
- **Sauter un niveau de titre** (`h2` → `h4`) : interdit, on descend niveau par niveau.
- **Oublier le `alt`** d'une image ou la newline finale du fichier.
- **Confondre `id` (unique dans la page) et `class` (réutilisable)** : les ancres de navigation (`href="#services"`) pointent vers un `id`.
- **Utiliser un `<table>` pour la mise en page** : réservé aux vraies données tabulaires.

### L'ordre de construction du chapitre

1. Squelette (`0` à `3`) : doctype → head → header/main/footer.
2. Régions (`4` à `8`) : aside, sections, articles, nav, `h1`.
3. Titres et textes (`9` à `14`) : `h2`, `h3`, paragraphes, span.
4. Structure fine (`15` à `17`) : div, sections structurées, commentaires.
5. Liens et navigation (`18` à `25`) : logo, pages, liens, menus.
6. Listes, séparateurs, citations (`26` à `31`).
7. Typographie et données (`32` à `34`) : balises inline, table, details.
8. Médias (`35` à `40`) : images, icônes SVG, vidéo, audio, iframe.

---

## Ressources

**Depuis le README**

- [HTML 5.2 — WHATWG specification](https://html.spec.whatwg.org/multipage/)
- [HTML: HyperText Markup Language | MDN](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [HTML Reference — a free guide to all HTML elements and attributes](https://htmlreference.io/)
- [Can I use… Support tables for HTML5, CSS3](https://caniuse.com/)
- [HTML Cheat Sheet — WebsiteSetup](https://websitesetup.org/html5-cheat-sheet/)

**Références complémentaires fiables**

- [MDN — Éléments sémantiques de structure (article, section, nav…)](https://developer.mozilla.org/fr/docs/Web/HTML/Element)
- [W3C Markup Validation Service](https://validator.w3.org/)
- [MDN — Guide de l'accessibilité HTML](https://developer.mozilla.org/fr/docs/Learn/Accessibility/HTML)
