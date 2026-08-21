# Cours — RNCP Frontend : Accessibilité web

Troisième volet de la préparation Frontend au titre RNCP. Ce chapitre est constitué de ressources et de rappels, pas de tâches : l'objectif est de **savoir ce qu'est l'accessibilité web**, pour qui on la fait, quels sont les standards, et **comment l'intégrer concrètement** dans un site — de quoi l'appliquer dans votre projet et **répondre aux questions du jury**. Ce cours synthétise les notions clés à maîtriser.

## À retenir

### Qu'est-ce que l'accessibilité web (a11y) ?
L'accessibilité, c'est concevoir des sites **utilisables par tous**, y compris les personnes en situation de handicap : visuel (cécité, malvoyance, daltonisme), auditif, moteur (navigation sans souris), cognitif. Un site accessible fonctionne au **clavier**, avec un **lecteur d'écran**, en **fort zoom**, avec un **bon contraste**. Ce n'est pas une option de confort : c'est une **obligation légale** pour de nombreux services (secteur public en France), et une bonne pratique qui améliore l'expérience de **tout le monde**.

> *« a11y »* est l'abréviation courante d'*accessibility* (a + 11 lettres + y).

### Pour qui, et pourquoi ?
| Bénéficiaire | Besoin |
|---|---|
| Personne aveugle/malvoyante | Lecteur d'écran, contraste, texte alternatif |
| Personne sourde | Sous-titres, transcriptions |
| Handicap moteur | Navigation **100 % clavier**, cibles cliquables larges |
| Handicap cognitif | Langage clair, structure prévisible |
| **Tout utilisateur** | Mobile, plein soleil, connexion lente, mains occupées |

Argument clé pour le jury : l'accessibilité **profite à tous** (effet « trottoir abaissé ») et recoupe le **SEO** (structure sémantique) et l'**UX**.

### Les acteurs et référentiels à connaître
C'est le cœur des questions d'entretien. Distinguer clairement :

| Sigle | Ce que c'est |
|---|---|
| **W3C** | *World Wide Web Consortium* — l'organisme qui standardise le web (HTML, CSS…) |
| **WAI** | *Web Accessibility Initiative* — la branche du W3C dédiée à l'accessibilité |
| **WCAG** | *Web Content Accessibility Guidelines* — les **règles internationales** de référence, publiées par le WAI |
| **RGAA** | *Référentiel Général d'Amélioration de l'Accessibilité* — la **déclinaison française** des WCAG, avec critères et tests opposables |
| **ARIA** (WAI-ARIA) | *Accessible Rich Internet Applications* — des attributs HTML pour rendre accessibles les composants dynamiques |

Chaîne à mémoriser : **W3C → WAI → WCAG → (en France) RGAA**. ARIA est un outil technique complémentaire.

### Les WCAG et les 4 principes « POUR »
Les WCAG s'organisent autour de 4 principes. Un contenu accessible doit être :
- **Perceivable** (Perceptible) : perçu par au moins un sens (texte alternatif, contraste, sous-titres).
- **Operable** (Utilisable) : manipulable, notamment **au clavier**, sans piège.
- **Understandable** (Compréhensible) : lisible, prévisible, avec des erreurs de formulaire explicites.
- **Robust** (Robuste) : compatible avec les technologies d'assistance (HTML valide).

Les WCAG définissent 3 **niveaux de conformité** : **A** (minimum), **AA** (le niveau visé en pratique et exigé par le RGAA), **AAA** (le plus strict).

### ARIA : à utiliser avec parcimonie
Les attributs ARIA (`role`, `aria-label`, `aria-hidden`, `aria-expanded`…) ajoutent de la sémantique pour les lecteurs d'écran **quand le HTML natif ne suffit pas** (menus, onglets, modales). **Première règle d'ARIA : ne pas utiliser ARIA si un élément HTML natif fait déjà le travail.** Un `<button>` natif vaut mieux qu'un `<div role="button">`.

### HTML sémantique : la base de tout
80 % de l'accessibilité vient d'un **HTML sémantique correct**, gratuit :
- Balises de structure : `<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`, `<section>`.
- Hiérarchie de titres logique : un seul `<h1>`, pas de saut de niveau.
- `alt` pertinent sur chaque `<img>` porteuse d'information (`alt=""` si décorative).
- `<label>` associé à chaque champ de formulaire.
- Boutons/liens natifs, navigables au clavier.

## Commandes & outils

### Vérifier le contraste des couleurs
Le ratio de contraste texte/fond doit être **≥ 4,5:1** (texte normal) ou **≥ 3:1** (grand texte), niveau AA.
- [Contrast Finder](https://app.contrast-finder.org/?lang=fr) — propose des couleurs conformes.
- Onglet **Lighthouse** de Chrome DevTools (audit Accessibility).

### Auditer une page automatiquement
```text
Chrome DevTools → onglet "Lighthouse" → catégorie "Accessibility" → Analyze
```
Donne un score et une liste de problèmes (contraste, alt manquants, labels…). **Attention** : l'automatique ne détecte qu'une partie ; un test manuel reste nécessaire.

### Tester au clavier (test manuel n°1)
```text
Naviguer sur toute la page avec Tab / Shift+Tab / Entrée / Espace, sans souris.
Vérifier : focus visible, ordre logique, aucun piège, tout atteignable.
```

### Tester avec un lecteur d'écran
- **NVDA** (Windows, gratuit), **VoiceOver** (macOS/iOS, intégré), **TalkBack** (Android).
- Parcourir la page « à l'oreille » : les titres, liens et images sont-ils annoncés correctement ?

### Exemple de HTML accessible
```html
<img src="logo.png" alt="Logo de l'entreprise Acme">   <!-- alt informatif -->
<img src="deco.svg" alt="">                            <!-- décoratif : alt vide -->

<label for="email">Adresse e-mail</label>
<input id="email" type="email" name="email" required>

<button type="submit">Envoyer</button>                 <!-- bouton natif, pas un <div> -->
```

## Règles & style (standards & conformité)

Pas de linter au sens code, mais des **référentiels opposables** qui jouent ce rôle :

- **Viser WCAG niveau AA** — le standard attendu et la base du RGAA.
- **Suivre les critères RGAA** : le référentiel français fournit une liste de **critères et de tests** par thématique (images, couleurs, formulaires, navigation…). C'est la « checklist » officielle.
- **HTML valide et sémantique** d'abord ; ARIA seulement en complément.
- **Contraste ≥ 4,5:1** pour le texte courant.
- **Tout au clavier** : aucune fonctionnalité réservée à la souris.
- **Alternatives textuelles** systématiques (images, médias).
- Outils de contrôle : **Lighthouse**, **axe DevTools**, **AChecker**, Contrast Finder.

## En pratique

- **Piège n°1 : croire qu'un audit automatique suffit.** Il détecte ~30 % des problèmes ; le test clavier + lecteur d'écran est indispensable.
- **Piège n°2 : sur-utiliser ARIA.** Mal employé, il dégrade l'accessibilité. Privilégier le HTML natif.
- **Piège n°3 : `alt` génériques** (« image », « photo »). Décrire l'information portée, ou `alt=""` si purement décoratif.
- **Pour le RNCP** : intégrez au moins **quelques mesures d'accessibilité** dans votre projet (sémantique, contraste, labels, navigation clavier) et **sachez les expliquer** au jury. Montrez que vous connaissez W3C, WAI, WCAG, RGAA, ARIA au moins dans les grandes lignes.
- **Lien avec le SEO** (chapitre 08) : la structure sémantique sert les deux. Bon argument à l'oral.

## Ressources

- [W3C — World Wide Web Consortium (Wikipédia)](https://en.wikipedia.org/wiki/World_Wide_Web_Consortium)
- [WAI — Web Accessibility Initiative (W3C, en français)](https://www.w3.org/WAI/wai-fr-intro.htm)
- [WCAG — Web Content Accessibility Guidelines (glossaire)](https://www.monparcourshandicap.gouv.fr/glossaire/wcag)
- [RGAA — Référentiel général d'amélioration de l'accessibilité](https://www.monparcourshandicap.gouv.fr/glossaire/rgaa)
- [RGAA — Critères et tests par thématique](https://accessibilite.numerique.gouv.fr/methode/criteres-et-tests/)
- [WAI-ARIA (Wikipédia)](https://en.wikipedia.org/wiki/WAI-ARIA)
- [MDN — HTML : une bonne base pour l'accessibilité](https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Accessibility/HTML)
- [Validateur d'accessibilité AChecker](https://achecks.org/achecker/)
- [Contrast Finder](https://app.contrast-finder.org/?lang=fr)
- [Web accessibility in 13 minutes (Web Dev Simplified)](https://www.youtube.com/watch?v=1A6SrPwmGpg)
