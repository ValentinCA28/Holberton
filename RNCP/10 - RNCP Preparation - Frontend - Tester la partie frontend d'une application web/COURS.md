# Cours — RNCP Frontend : Tester la partie frontend (DevTools)

Quatrième volet de la préparation Frontend au titre RNCP. Chapitre de ressources et de rappels, sans tâche à coder : l'objectif est de **savoir tester et déboguer la partie frontend** d'une application web avec les **DevTools** du navigateur, et d'être **prêt aux questions du jury** sur la façon dont vous avez testé votre projet. Ce cours synthétise ce qu'il faut maîtriser et montrer.

## À retenir

### Qu'est-ce que les DevTools ?
Les **DevTools** (outils de développement) sont un ensemble d'outils **intégrés au navigateur** (Chrome, Firefox, Edge…) permettant d'**inspecter, déboguer et mesurer** une page web en direct. On les ouvre avec **F12** ou **Ctrl+Maj+I** (Cmd+Opt+I sur Mac), ou clic droit → *Inspecter*. C'est l'outil de test frontend n°1 : gratuit, universel, sans installation.

### Que peut-on faire avec ?
Chaque onglet des DevTools couvre un besoin de test :

| Onglet | À quoi il sert |
|---|---|
| **Elements** | Inspecter et **modifier le HTML/CSS en direct**, voir la box model, tester des styles |
| **Console** | Voir les **erreurs JS**, les logs, exécuter du JavaScript à la volée |
| **Sources** | Déboguer le JS pas à pas (**breakpoints**), voir les fichiers chargés |
| **Network** | Voir toutes les **requêtes** (statut, taille, temps), le trafic API, les erreurs 404/500 |
| **Performance** | Profiler le rendu, mesurer le temps de chargement, repérer les ralentissements |
| **Memory** | Chercher les fuites mémoire |
| **Application** | Inspecter **cookies, localStorage, sessionStorage**, cache, service workers |
| **Lighthouse** | **Audit automatique** : performance, accessibilité, SEO, bonnes pratiques |
| **Device toolbar** | Tester le **responsive** en simulant différents écrans |

### Déboguer son HTML/CSS
Dans **Elements**, on sélectionne un élément pour voir son HTML et, à droite, ses styles CSS appliqués (avec la source de chaque règle et celles qui sont *barrées* car surchargées). On peut **éditer en direct** : changer une couleur, une marge, activer/désactiver une propriété (`:hov` pour forcer `:hover`, `:focus`). La **box model** montre visuellement `margin / border / padding / content` — indispensable pour comprendre un problème d'espacement ou de débordement.

### Tester le responsive
Le **Device toolbar** (icône téléphone/tablette, Ctrl+Maj+M) simule différentes tailles d'écran et appareils, teste les **media queries**, l'orientation, et le rendu tactile. C'est la méthode de référence pour valider un **design responsive** (chapitre 07) avant de passer sur vrai mobile.

### Faire un audit avec Lighthouse
**Lighthouse** génère un rapport chiffré (score /100) sur 4 axes : **Performance**, **Accessibility**, **Best Practices**, **SEO** (et PWA). Chaque problème détecté vient avec une explication et une piste de correction. C'est un excellent moyen de **prouver au jury** que vous avez mesuré la qualité de votre frontend — et de relier ce chapitre à l'accessibilité (09) et au SEO (08).

### Network : diagnostiquer les échanges
L'onglet **Network** liste chaque ressource chargée : son **code de statut** (200, 404, 500), sa taille, son temps. Indispensable pour vérifier qu'un appel API réussit, repérer une image manquante, ou comprendre pourquoi une page est lente. On peut aussi **throttler** la connexion (simuler une 3G) pour tester en conditions dégradées.

## Commandes & outils

### Ouvrir et naviguer
```text
F12  ou  Ctrl+Shift+I            → ouvrir les DevTools
Ctrl+Shift+M                     → basculer le mode responsive (Device toolbar)
Ctrl+Shift+C                     → mode "inspecter un élément" (clic pour sélectionner)
Échap                            → afficher/masquer la Console en superposition
```

### Utiliser la Console
```javascript
console.log('valeur =', maVariable);   // tracer une valeur
console.table(monTableau);             // afficher un tableau lisiblement
$('.btn')                              // sélectionner un élément (raccourci DevTools)
```

### Poser un breakpoint (onglet Sources)
```text
1. Ouvrir Sources → sélectionner le fichier .js
2. Cliquer sur le numéro de ligne → breakpoint posé
3. Recharger / déclencher l'action → l'exécution s'arrête
4. Inspecter les variables, avancer pas à pas (Step over / into)
```

### Lancer un audit Lighthouse
```text
DevTools → onglet "Lighthouse" → cocher les catégories → "Analyze page load"
→ lire le rapport (score + problèmes + recommandations)
```

### Inspecter le stockage (onglet Application)
```text
Application → Storage → Cookies / Local Storage / Session Storage
→ voir, modifier ou supprimer les données stockées côté client
```

## Règles & style (méthode de test frontend)

Pas de linter ici : la « qualité » attendue est une **méthode de test rigoureuse et démontrable**.

- **Tester sur plusieurs tailles d'écran** (Device toolbar) : mobile, tablette, desktop.
- **Console à zéro erreur** : une page propre n'affiche pas d'erreurs JS non gérées.
- **Vérifier le Network** : aucune ressource en 404, appels API en succès.
- **Auditer avec Lighthouse** et viser de bons scores (Performance, Accessibility, SEO, Best Practices).
- **Documenter les tests** : captures d'écran des audits et des tests responsive pour le rapport / les annexes de soutenance (chapitre 04).
- Compléter éventuellement par des **tests automatisés** (Jest, Cypress, Playwright) si le projet en a, mais les DevTools restent la base minimale exigée.

## En pratique

- **Ce que le jury attend** : savoir **ce qu'est le DevTools**, ce qu'on peut en faire, et **comment vous avez testé votre frontend**. Sachez au moins déboguer HTML/CSS, tester le responsive et lancer un audit.
- **Gardez des preuves** : captures des audits Lighthouse, du mode responsive, de la console propre → à mettre dans le rapport ou **en annexe** de la présentation pour le Q&A.
- **Piège n°1 : ignorer la Console.** Des erreurs JS silencieuses trahissent un frontend fragile.
- **Piège n°2 : ne tester qu'en desktop.** Le responsive se vérifie explicitement.
- **Piège n°3 : confondre édition DevTools et code réel.** Les modifications dans Elements sont temporaires (perdues au rechargement) : elles servent à **tester**, pas à corriger le code source.
- **Astuce** : throttler la connexion (Network → Fast/Slow 3G) pour vérifier le comportement en conditions réelles.

## Ressources

- [Chrome DevTools — Vue d'ensemble (École du Web)](https://www.youtube.com/watch?v=BrsyIyYSP1c)
- [Chrome DevTools — Elements / Responsive (École du Web)](https://www.youtube.com/watch?v=Nx5PqBRUXWU)
- [Chrome DevTools — Performance et Mémoire](https://www.youtube.com/watch?v=CkmORIFoXMQ)
- [Chrome DevTools — Audit, Security, Application](https://www.youtube.com/watch?v=mr_3YBWIQkE)
- [Documentation officielle Chrome DevTools](https://developer.chrome.com/docs/devtools)
- [Firefox Developer Tools (MDN)](https://firefox-source-docs.mozilla.org/devtools-user/)
- [Lighthouse — documentation](https://developer.chrome.com/docs/lighthouse/overview)
