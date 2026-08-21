# Cours — Advanced CSS

Après avoir structuré la page `Techium` en HTML, ce chapitre l'habille avec **CSS**. On y apprend à peindre le squelette : sélectionner des éléments, leur donner couleurs, tailles et espacements, construire une grille de mise en page, gérer un thème sombre, puis animer le tout. Le fil rouge est un fichier `styles/N-style.css` qui s'enrichit tâche après tâche — de la variable de couleur jusqu'aux transitions au survol.

---

## À retenir

### Le triplet fondateur : sélecteur, propriété, valeur

Une règle CSS répond à la question « **à quoi** j'applique **quoi** ? » :

```css
selector {
  property: value;
}
```

- Le **sélecteur** désigne les éléments visés (`h1`, `.button`, `#services`…).
- La **propriété** est ce qu'on change (`color`, `margin`, `font-size`…).
- La **valeur** est le réglage (`#d73953`, `16px`, `1.5`…).

L'ensemble `property: value;` est une **déclaration** ; un bloc de déclarations pour un sélecteur est une **règle**.

### Les sélecteurs, du plus simple au plus fin

| Sélecteur | Cible | Exemple |
|---|---|---|
| Type | tous les éléments d'une balise | `p { }` |
| Classe | tous les éléments ayant la classe | `.nav-link { }` |
| Id | l'élément unique portant l'id | `#services { }` |
| Universel | tout | `* { }` |
| Descendant | un élément **à l'intérieur** d'un autre | `.card .title { }` |
| Enfant direct | enfant immédiat seulement | `.nav > li { }` |
| Groupé | plusieurs cibles à la fois | `h1, h2, h3 { }` |
| Attribut | selon un attribut | `[data-section-theme="dark"] { }` |

Dans le projet, on croise beaucoup de sélecteurs de **classe** (`.section-title`, `.col-1-3`, `.card-work`) et de sélecteurs **descendants** (`.nav .nav-link::before`).

### La cascade et la spécificité : qui gagne quand deux règles s'affrontent ?

CSS = **Cascading** Style Sheets. Quand plusieurs règles ciblent le même élément avec la même propriété, le navigateur tranche par **spécificité**. C'est un score à trois « colonnes » `(a, b, c)` :

| Colonne | Compte | Exemple |
|---|---|---|
| a — id | nombre de `#id` | `#services` → (1,0,0) |
| b — classes / attributs / pseudo-classes | `.class`, `[attr]`, `:hover` | `.nav-link:hover` → (0,2,0) |
| c — types / pseudo-éléments | balises, `::before` | `a::before` → (0,0,2) |

On compare colonne par colonne, de gauche à droite. `#services` (1,0,0) bat n'importe quel nombre de classes. À spécificité **égale**, c'est la **dernière règle écrite** qui l'emporte (l'ordre dans le fichier). Le style **inline** (`style="…"` dans le HTML) est plus fort que tout sélecteur externe, et `!important` écrase tout — à éviter, c'est un aveu d'échec de la cascade.

**Pourquoi ça compte** : la plupart des bugs CSS « ma couleur ne s'applique pas » sont des conflits de spécificité, pas des fautes de frappe.

### Block vs inline : deux façons d'occuper l'espace

| | Block | Inline |
|---|---|---|
| Largeur | prend toute la ligne | juste son contenu |
| Retour à la ligne | force un saut avant/après | reste dans le fil du texte |
| `width` / `height` | respectés | **ignorés** |
| `margin`/`padding` verticaux | respectés | horizontaux seulement (vertical n'écarte pas les lignes) |
| Exemples | `div`, `p`, `section`, `h1` | `span`, `a`, `strong` |

`display: inline-block` combine les deux : reste sur la ligne **mais** accepte `width`/`height` — pratique pour des boutons ou des colonnes.

### Le box model : tout élément est une boîte

C'est **le** concept central de la mise en page. Chaque élément est une boîte à quatre couches concentriques :

```
+-----------------------------------+
|            margin                 |   espace EXTÉRIEUR (repousse les voisins)
|   +---------------------------+   |
|   |         border            |   |   bordure
|   |   +-------------------+   |   |
|   |   |     padding       |   |   |   espace INTÉRIEUR (entre bordure et contenu)
|   |   |   +-----------+   |   |   |
|   |   |   |  content  |   |   |   |   le contenu (texte, image)
|   |   |   +-----------+   |   |   |
|   |   +-------------------+   |   |
|   +---------------------------+   |
+-----------------------------------+
```

- **content** : le contenu réel.
- **padding** : le rembourrage entre le contenu et la bordure.
- **border** : le trait de bordure.
- **margin** : l'écart avec les éléments voisins.

**Le piège du calcul de largeur.** Par défaut (`box-sizing: content-box`), `width` ne concerne **que** le contenu ; padding et border s'**ajoutent** par-dessus. Une boîte de `width: 100px` avec `padding: 20px` occupe en réalité 140px → les mises en page débordent.

**La solution universelle** (tâche 15) :

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

Avec `border-box`, `width` inclut le padding et la border : `width: 100px` fait vraiment 100px de large, quoi qu'on mette dedans. C'est indispensable pour une grille en pourcentages.

### Le CSS reset / normalize : partir sur une base saine

Chaque navigateur applique ses propres styles par défaut (marges des titres, puces des listes, tailles différentes…). Pour un rendu **cohérent partout**, on neutralise ces différences en début de feuille. Deux approches :

- **Reset** (à la Meyer) : remet tout à zéro brutalement (marges, paddings…).
- **Normalize.css** : plus doux, corrige les incohérences entre navigateurs tout en gardant des défauts raisonnables. **C'est ce que le projet utilise** (on colle `normalize.css v8.0.1` en tête de fichier dès la tâche 14).

### Les variables CSS (custom properties)

Plutôt que de répéter `#d73953` vingt fois, on le **stocke une fois** et on le réutilise. Une variable modifiée en un point se propage partout — comme une constante en programmation (« DRY »).

```css
:root {
  --color-primary: #d73953;
  --text-color: var(--color-black);
}

.button {
  background-color: var(--color-primary);
}
```

- On déclare sur `:root` (la racine `<html>`, la portée la plus large) avec le préfixe **`--`**.
- On consomme avec la fonction **`var(--nom)`**.
- Une variable peut référencer une autre (`--text-color: var(--color-black)`).

Le projet en définit beaucoup : couleurs, familles de police, tailles, graisses, durées de transition.

### CSS inline, embarqué, externe

| Type | Où | Priorité / usage |
|---|---|---|
| **Inline** | attribut `style="…"` sur la balise | spécificité maximale, à éviter (non réutilisable) |
| **Embedded** | `<style>` dans le `<head>` | pour une seule page |
| **External** | fichier `.css` lié par `<link rel="stylesheet" href="…">` | **la bonne pratique** : réutilisable, mis en cache, séparé du contenu |

Le projet utilise du CSS **externe** (`styles/N-style.css`).

### La grille avec `float` (approche historique du projet)

Avant Flexbox et Grid, on construisait les colonnes avec `float`. Le principe : chaque colonne a une largeur en **pourcentage** et flotte à gauche.

```css
.col-1-3 { width: 33.33%; float: left; }
.col-1-2 { width: 50%;   float: left; }
```

**Le problème du float** : un parent qui ne contient que des enfants flottants « s'effondre » (hauteur 0), car les floats sortent du flux normal. Il faut donc le **clearfix** — forcer le parent à englober ses floats :

```css
.row::after {
  content: "";
  display: table;
  clear: both;
}
```

`clear: both` interdit tout élément flottant de chaque côté, ce qui « ferme » la rangée. `display: table` + `content: ""` créent le pseudo-élément qui fait le nettoyage.

### Pseudo-classes vs pseudo-éléments

Distinction souvent confondue :

- **Pseudo-classe** (`:` simple) = un **état** de l'élément. `:hover` (survolé), `:focus` (sélectionné au clavier), `:active` (cliqué), `:nth-child()` (position). L'élément existe déjà, on cible un moment de sa vie.

```css
.nav-link:hover { color: var(--color-primary); }
```

- **Pseudo-élément** (`::` double) = un **morceau virtuel** qu'on crée ou cible, qui n'existe pas dans le HTML. `::before` et `::after` insèrent du contenu généré ; `::first-line`, `::placeholder` ciblent une partie.

```css
.card-quote::before {
  content: "\201C";      /* le guillemet ouvrant « " » en code Unicode */
  position: absolute;
  color: #efeded;
  font-size: 10rem;
  z-index: -1;
}
```

Dans le projet, on décore les témoignages avec un gros guillemet via `::before`, et on anime les liens via `.nav-link::before`. Astuce : `content` est **obligatoire** pour qu'un `::before`/`::after` s'affiche.

### Dégradés de fond (background gradients)

Un dégradé est une **image** générée par CSS, pas une couleur. On l'affecte à `background` ou `background-image` :

```css
.hero {
  background-image: linear-gradient(to right, #d73953, #090909);
}
.spot {
  background-image: radial-gradient(circle, #fff, #353535);
}
```

`linear-gradient` fond deux couleurs en ligne droite (direction : `to right`, `45deg`…) ; `radial-gradient` rayonne depuis un centre.

### Transitions, transformations, animations

- **`transition`** : anime en douceur le passage d'une valeur à une autre (au survol, par exemple). On indique quelle propriété, sur quelle durée, avec quelle courbe.

```css
:root {
  --transition-duration: .3s;
  --transition-cubic-bezier: cubic-bezier(0.17, 0.67, 0, 1.01);
}
.button {
  transition: color var(--transition-duration),
              background-color var(--transition-duration);
}
```

- **`transform`** : déplace, tourne, agrandit, incline un élément **sans perturber le flux** des autres. `scale(1.2)` agrandit de 20 %, `scale(0.95)` rétrécit, `rotate(45deg)`, `translate(x, y)`. Il existe aussi le 3D (`rotateX`, `rotateY`, `perspective`).

```css
.card-work:hover .card-image { transform: scale(1.2); }
```

- **`animation` + `@keyframes`** : pour des mouvements autonomes en plusieurs étapes, en boucle éventuellement.

```css
@keyframes fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}
.badge { animation: fade-in 1s ease-in-out; }
```

**Transition vs animation** : la transition va d'un état A à un état B (souvent déclenchée par `:hover`) ; l'animation suit un scénario `@keyframes` défini et peut tourner en boucle sans interaction.

### Les vendor prefixes (préfixes navigateur)

Certaines propriétés expérimentales ont demandé des préfixes propres à chaque moteur avant d'être standardisées : `-webkit-` (Chrome/Safari), `-moz-` (Firefox), `-ms-` (Edge/IE), `-o-` (Opera). On voit dans le normalize `-webkit-text-size-adjust: 100%;`. Aujourd'hui la plupart sont inutiles, mais il faut savoir les reconnaître.

### Icônes : webfont vs SVG

- **Icon webfont** (type Font Awesome) : les icônes sont des « lettres » d'une police. Léger, colorable via `color`, mais chaque icône est un seul glyphe monochrome.
- **SVG** : vectoriel, net à toute taille, multicolore, animable et accessible. C'est l'approche moderne recommandée.

---

## Commandes & outils

### Lier la feuille de style et charger une police

```html
<link href="https://fonts.googleapis.com/css?family=Open+Sans:400,700|Raleway:700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles/32-style.css">
```

### Le bloc de variables du projet (tâches 3–6)

```css
:root {
  --color-primary: #d73953;
  --color-black: #090909;
  --color-white: #ffffff;
  --color-light-grey: #f3f3f3;
  --color-dark-grey: #353535;
  --text-color: var(--color-black);

  --font-family-base: "Helvetica Neue", Helvetica, Arial, sans-serif;
  --font-family-title: "Helvetica Neue", Helvetica, Arial, sans-serif;

  --font-size-small: 1.2rem;
  --font-size-medium: 1.6rem;
  --font-size-large: 1.8rem;

  --font-weight-regular: 400;
  --font-weight-bold: 700;
}
```

Une **font stack** (`"Helvetica Neue", Helvetica, Arial, sans-serif`) liste les polices par ordre de préférence : le navigateur prend la première disponible, `sans-serif` étant le filet de sécurité générique.

### Défilement fluide et remise à zéro d'apparence (tâches 1–2, 9)

```css
html { scroll-behavior: smooth; }   /* défilement doux vers les ancres */

a { text-decoration: none; }        /* enlève le soulignement des liens */
```

### La grille en pourcentages + clearfix (tâches 19–21)

```css
.row {
  margin: 0;
  padding: 0;
  list-style: none;   /* enlève toute puce/décor de liste */
}
.col-1-3 { width: 33.33%; float: left; padding: 0.5rem; }
.col-1-2 { width: 50%;   float: left; padding: 0.5rem; }

.row::after {
  content: "";
  display: table;
  clear: both;
}
```

### Un thème sombre par attribut (tâches 22–23)

```css
[data-section-theme="dark"] {
  background-color: var(--color-black);
  color: var(--color-white);
}
```

On pilote le thème depuis le HTML (`<section data-section-theme="dark">`) et CSS réagit au **sélecteur d'attribut**.

### Bordures et coins arrondis (tâches 25–26)

```css
.button {
  border: 0.2rem solid var(--color-primary);
}
.card-image img {
  border-radius: 0.5rem;   /* coins arrondis */
}
```

### État de survol et transition (tâches 24, 32)

```css
.button:hover {
  color: var(--color-white);
  background-color: var(--color-primary);
  transition: color var(--transition-duration),
              background-color var(--transition-duration);
}

.card-work:hover .card-outer { transform: scale(0.95); }
.card-work:hover .card-image { transform: scale(1.2); }
```

---

## Règles & style (linter)

Validation par le **CSS validation service du W3C** : https://jigsaw.w3.org/css-validator/. Contraintes Holberton et bonnes pratiques :

1. **Chaque fichier commence par un commentaire** décrivant la tâche :

```css
/* 3-style.css - Techium color variables */
```

2. **Chaque fichier se termine par une newline** (ligne vide finale).
3. **Indentation cohérente de 2 espaces**, une déclaration par ligne, un espace après le `:`, un `;` à la fin de chaque déclaration.
4. **Sélecteurs et propriétés en minuscules**.
5. Couleurs, unités et noms de variables écrits **exactement** comme demandé (`--color-primary`, `#d73953`).
6. Le code doit rester **W3C compliant** (validateur CSS), sauf mentions explicites « **Does not have to pass w3c** » sur les étapes intermédiaires.
7. Interprété sur **Chrome 78.x** : c'est la cible de rendu du projet.

**Comment valider** :

- Interface web : https://jigsaw.w3.org/css-validator/ (upload de fichier, saisie directe ou par URL).
- Par URL en ligne de commande :

```bash
curl -s "https://jigsaw.w3.org/css-validator/validator?uri=https://example.com/styles/3-style.css&output=json"
```

> Beaucoup de tâches portent la mention « Does not have to pass w3c » : le validateur signale par exemple les variables non standard ou du code incomplet à ces étapes. On l'ignore alors sciemment.

---

## En pratique

### Nommage et organisation

- **Répertoire** : `CSS_advanced`.
- **Feuilles de style** : `styles/0-style.css` … `styles/32-style.css`.
- **Images** (`favicon.jpg`, `logo-black.png`, `logo-white.png`) dans un dossier **`images/`**.
- Un fichier HTML de départ commun est fourni (avec les classes `header`, `container`, `nav-link`, `card-work`, `data-section-theme`…) : **CSS s'accroche à ces classes**, on ne réinvente pas les noms.

### La méthode incrémentale

Comme en HTML, chaque tâche part de la **précédente** :

```bash
cp styles/2-style.css styles/3-style.css   # puis on ajoute les variables
```

Le fichier de style grossit tâche après tâche. À partir de la tâche 14, il **commence par le normalize complet**, puis viennent nos règles à la suite.

### Pièges classiques

- **Oublier `box-sizing: border-box`** avant de faire une grille : les colonnes en `%` + padding débordent et cassent la mise en page.
- **Grille flottante sans clearfix** : le conteneur `.row` s'effondre à hauteur 0, tout ce qui suit remonte. Toujours le `::after { clear: both }`.
- **Confondre `:hover` (pseudo-classe) et `::before` (pseudo-élément)** : un `:` vs deux `::`.
- **`::before`/`::after` sans `content`** : rien ne s'affiche. `content` est obligatoire.
- **Conflit de spécificité** : « ma couleur ne prend pas » vient presque toujours d'une règle plus spécifique (un `#id`, ou du style inline) qui gagne. Vérifier le score avant d'ajouter `!important`.
- **Répéter une couleur/taille en dur** au lieu d'une `var(--…)` : casse le principe DRY du projet.
- **Oublier le commentaire de tête ou la newline finale** : échec des contrôles Holberton.
- **Unités** : `rem` est relatif à la taille de police racine (cohérent et responsive), `px` est absolu ; le `%` est relatif au parent. Ne pas mélanger au hasard.

### L'ordre de construction du chapitre

1. Bases (`0`–`2`) : images, `scroll-behavior`, valeurs de couleur.
2. Variables (`3`–`8`) : couleurs, polices, tailles, graisses, Google Fonts, `line-height`.
3. Typographie et titres (`9`–`13`) : `text-decoration`, centrage, taglines, pseudo-classes.
4. Reset et box model (`14`–`17`) : normalize, `box-sizing`, container, paddings.
5. Layout (`18`–`21`) : navbar, grille en floats, clearfix, sélecteurs `col-`.
6. Thème et composants (`22`–`31`) : dark theme, hovers, bordures, `border-radius`, hero, header fixe, nav, quotes via `::before`.
7. Mouvement (`32`) : `transition` et `transform` au survol.

---

## Ressources

**Depuis le README**

- [CSS Reference — a free visual guide to CSS](https://cssreference.io/)
- [Can I use… Support tables for HTML5, CSS3](https://caniuse.com/)
- [CSS Reference | MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference)
- [CSS Properties | HTML Dog](https://htmldog.com/references/css/properties/)
- [Box Sizing | CSS-Tricks](https://css-tricks.com/box-sizing/)
- [CSS Specificity | MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity)
- [CSS specificity calculator](https://codecaptain.io/tools/css-specificity-calculator)
- [Play with CSS selectors — cheatsheet](https://frontend30.com/css-selectors-cheatsheet/)

**Références complémentaires fiables**

- [MDN — Le modèle de boîte (box model)](https://developer.mozilla.org/fr/docs/Learn/CSS/Building_blocks/The_box_model)
- [MDN — Cascade et héritage](https://developer.mozilla.org/fr/docs/Learn/CSS/Building_blocks/Cascade_and_inheritance)
- [MDN — Utiliser les variables CSS (custom properties)](https://developer.mozilla.org/fr/docs/Web/CSS/Using_CSS_custom_properties)
- [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/)
- [normalize.css](https://necolas.github.io/normalize.css/)
