# Cours — Frontend : Maquettage & Design responsive & CSS

Première brique frontend du parcours RNCP. On apprend à **penser une interface avant de la coder** (maquettage) puis à la rendre **utilisable sur tous les écrans** (design responsive) avec les outils modernes de CSS : Flexbox, Grid et media queries. L'enjeu jury : justifier ses choix de conception et de mise en page.

## À retenir

### Le maquettage : dessiner avant de développer
Maquetter, c'est produire une représentation visuelle de l'interface **avant** le développement, pour valider structure et parcours utilisateur sans coûteux allers-retours dans le code. On distingue trois niveaux de fidélité :

| Livrable | Fidélité | À quoi ça sert |
|---|---|---|
| **Wireframe** | Basse (croquis, boîtes grises) | Structurer la page : où vont les blocs, la navigation, la hiérarchie |
| **Mockup** | Haute (couleurs, typo, images) | Figer l'aspect visuel final, la charte graphique |
| **Prototype** | Interactif (clics, transitions) | Simuler le parcours réel : tester l'UX avant de coder |

**Quand ?** En phase de pré-développement/conception, après avoir défini périmètre et fonctionnalités. **Pourquoi ?** Détecter tôt les problèmes d'ergonomie, aligner l'équipe et le client, gagner du temps. **Outils** courants : **Figma** (le standard), **Miro**, Adobe XD, Balsamiq, ou même papier/crayon pour un premier jet.

### Le design responsive : une interface pour tous les écrans
Le **responsive design** consiste à concevoir une page qui **s'adapte fluidement** à la taille de l'écran (mobile, tablette, desktop), sans version séparée. Trois piliers :
1. **Layout fluide** : des largeurs en `%`, `fr`, `rem` plutôt qu'en pixels fixes.
2. **Media queries** : appliquer des styles selon la largeur du viewport.
3. **Images/média flexibles** : `max-width: 100%` pour ne jamais déborder.

Deux stratégies : **Mobile-first** (on conçoit d'abord pour petit écran, puis on ajoute avec `min-width`) — recommandée — ou Desktop-first (`max-width`). Avantages du responsive : une seule base de code, meilleur SEO (Google indexe le mobile en priorité), et accessibilité accrue.

### La balise viewport, prérequis indispensable
Sans cette balise dans le `<head>`, un mobile « zoome dehors » et le responsive ne fonctionne pas :
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

### Flexbox vs Grid : quand utiliser quoi
Ce sont les deux systèmes de mise en page modernes. Règle mentale simple :

| | **Flexbox** | **Grid** |
|---|---|---|
| Dimension | **1 dimension** (ligne *ou* colonne) | **2 dimensions** (lignes *et* colonnes) |
| Cas idéal | Barre de nav, groupe de boutons, aligner des éléments | Layout de page complet, galerie, dashboard |
| Pilotage | Par le **contenu** | Par le **conteneur** (on définit la grille) |

Les deux se combinent : Grid pour la structure globale de la page, Flexbox pour aligner le contenu à l'intérieur de chaque cellule.

### Frameworks CSS (Bootstrap & co)
Le README évoque de faire du responsive **avec ou sans** un framework comme Bootstrap. Un framework (Bootstrap, Tailwind) fournit une grille et des composants prêts (gain de temps, cohérence), au prix d'un poids supplémentaire et d'un look parfois générique. Savoir faire du responsive **en CSS pur** reste attendu au RNCP : c'est ce qui prouve la compréhension.

## Commandes & outils

### Media queries
```css
/* Mobile-first : styles de base = mobile, on ajoute pour les grands écrans */
.container { display: block; }

@media (min-width: 768px) {   /* tablette et + */
  .container { display: flex; }
}

@media (min-width: 1024px) {  /* desktop */
  .container { max-width: 1200px; margin: 0 auto; }
}
```

### Flexbox
```css
.navbar {
  display: flex;
  justify-content: space-between; /* espace entre les items sur l'axe principal */
  align-items: center;           /* centrage vertical sur l'axe secondaire */
  gap: 1rem;
  flex-wrap: wrap;               /* passe à la ligne si l'espace manque */
}
```

### Grid
```css
.gallery {
  display: grid;
  /* colonnes auto-remplies, min 200px, se répartissent l'espace restant */
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}
```

### Unités responsives utiles
```css
/* rem = relatif à la racine ; vw/vh = % du viewport ; clamp = valeur bornée fluide */
h1 { font-size: clamp(1.5rem, 4vw, 3rem); }
img { max-width: 100%; height: auto; } /* image jamais débordante */
```

## Règles & style (linter)

- **Validation W3C** : passez votre HTML par le [W3C Markup Validator](https://validator.w3.org/) et votre CSS par le [W3C CSS Validator](https://jigsaw.w3.org/css-validator/). Un code valide est un critère de qualité que le jury peut vérifier.
- **Linter CSS** : `stylelint` est le standard. Installation et lancement :
  ```bash
  npm install --save-dev stylelint stylelint-config-standard
  npx stylelint "**/*.css"
  ```
- **Bonnes pratiques CSS** : nommer les classes de façon cohérente (ex. méthodologie **BEM** : `.card__title--large`), éviter les `!important`, préférer les unités relatives (`rem`, `%`) aux pixels fixes pour le responsive, mobile-first.
- **Test responsive** : vérifiez chaque breakpoint dans les **DevTools** (mode *device toolbar*, voir chapitre 10).

## En pratique

- **Toujours** inclure la balise `<meta name="viewport">` — l'oubli est l'erreur responsive n°1.
- **Choisissez vos breakpoints selon le contenu**, pas selon des modèles d'appareils précis : ajoutez un breakpoint là où le design « casse ».
- **Ne mélangez pas** largeurs fixes en px et layout fluide : ça crée des débordements horizontaux (scroll horizontal = symptôme classique).
- **Flexbox pour aligner, Grid pour structurer** : si vous hésitez, demandez-vous si vous travaillez sur une ou deux dimensions.
- **Testez sur de vrais rapports de taille** : DevTools responsive, et si possible un vrai téléphone.
- Pour le dossier RNCP : gardez vos **wireframes/mockups Figma** en annexe, ils prouvent la démarche de conception.

## Ressources

- [En 2 minutes - Maquettage : Wireframe, Mockup et Prototype](https://www.youtube.com/watch?v=1jTMjGuxOwY&ab_channel=WebAppArt)
- [Créer des WIREFRAMES rapidement sous Figma](https://www.youtube.com/watch?v=CFGTHjV-XaQ&ab_channel=JessUIDesign)
- [Créer des wireframes pour une application mobile (Miro)](https://www.youtube.com/watch?v=zIooD7F5NKA&ab_channel=JessUIDesign)
- [UI/UX Design Tutorial – Wireframe, Mockup & Design in Figma (freeCodeCamp)](https://www.youtube.com/watch?v=c9Wg6Cb_YlU&ab_channel=freeCodeCamp.org)
- [Rendre son site responsive en HTML/CSS avec les media queries](https://www.youtube.com/watch?v=ds4P4AL-NGM&ab_channel=AKDEV)
- [Apprendre la propriété display: flex en CSS](https://www.youtube.com/watch?v=dsmbQCX5SS4&ab_channel=AKDEV)
- [Display Grid en CSS : créer des grilles](https://www.youtube.com/watch?v=zSGFqLSscUM&ab_channel=AKDEV)
- [Mini cours 22 min - Site web responsive en HTML/CSS](https://www.youtube.com/watch?v=IeM2_OASHVM&ab_channel=AKDEV)

Références complémentaires fiables :
- [MDN — CSS Flexbox (guide complet)](https://developer.mozilla.org/fr/docs/Web/CSS/CSS_flexible_box_layout)
- [MDN — CSS Grid Layout](https://developer.mozilla.org/fr/docs/Web/CSS/CSS_grid_layout)
- [MDN — Design responsive](https://developer.mozilla.org/fr/docs/Learn_web_development/Core/CSS_layout/Responsive_Design)
