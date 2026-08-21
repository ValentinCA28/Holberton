# Cours — Frontend : Référencement naturel (SEO)

Deuxième brique frontend du parcours RNCP. Le **SEO** (*Search Engine Optimization*) regroupe les techniques qui améliorent la visibilité d'un site dans les résultats **naturels** (non payants) des moteurs de recherche. On apprend ici ce qu'est le SEO, la SERP, et les balises HTML incontournables à mettre en place — de quoi répondre aux questions du jury et améliorer concrètement son projet.

## À retenir

### SEO : définition et enjeu
Le **référencement naturel** vise à faire remonter un site dans les résultats organiques de Google (et autres). On l'oppose au **SEA** (*Search Engine Advertising*), qui est le référencement **payant** (Google Ads). Ensemble ils forment le **SEM** (*Search Engine Marketing*).

Pourquoi s'en soucier dans un projet web ? Parce qu'un site invisible ne sert à personne : le SEO conditionne le **trafic gratuit**, donc la portée réelle de l'application. C'est aussi un marqueur de qualité technique (un site rapide, structuré et accessible est mieux référencé).

### La SERP
La **SERP** (*Search Engine Results Page*) est la **page de résultats** affichée après une recherche. Elle contient les résultats organiques, les annonces payantes, et des éléments enrichis (*rich snippets*, *featured snippet*/position zéro, images, carte locale…). L'objectif du SEO est de gagner les meilleures positions dans la partie **organique** — idéalement le haut de la première page, où se concentrent la majorité des clics.

### Les trois familles du SEO
Le référencement repose sur trois leviers complémentaires :

| Levier | Ce qu'il couvre |
|---|---|
| **SEO technique (on-site)** | Structure HTML, balises meta, vitesse, mobile-friendly, HTTPS, `sitemap.xml`, `robots.txt`, URLs propres |
| **SEO de contenu** | Qualité et pertinence du texte, mots-clés, titres hiérarchisés, fraîcheur |
| **SEO off-site** | Popularité : liens entrants (*backlinks*) depuis d'autres sites de confiance |

En tant que développeur frontend, on agit surtout sur le **SEO technique et la structure du contenu** — c'est ce que le jury attend que vous sachiez implémenter.

### Comment Google fonctionne (en une phrase)
Des robots (*crawlers*) **explorent** les pages en suivant les liens, **indexent** leur contenu dans une base, puis un algorithme **classe** (*ranking*) les résultats selon des centaines de critères (pertinence, autorité, expérience utilisateur, vitesse, mobile). Faciliter l'exploration et l'indexation = le rôle du SEO technique.

### Les balises HTML incontournables
Le cœur technique du chapitre. À maîtriser :
- **`<title>`** : le titre de l'onglet et le lien bleu dans la SERP. Le facteur on-page le plus important. Unique par page, ~50-60 caractères.
- **`<meta name="description">`** : le résumé affiché sous le titre dans la SERP. N'influence pas directement le classement mais fortement le **taux de clic**. ~150-160 caractères.
- **Balises de titre `<h1>`…`<h6>`** : structurent le contenu. **Un seul `<h1>`** par page, puis une hiérarchie logique.
- **`<html lang="fr">`** : indique la langue, utile au moteur et à l'accessibilité.
- **Attribut `alt` des images** : décrit l'image (référencement image + accessibilité).
- **Balise canonique** : `<link rel="canonical">` évite le contenu dupliqué.
- **Open Graph / Twitter Cards** : contrôlent l'aperçu lors du partage sur les réseaux sociaux.
- **Données structurées (Schema.org / JSON-LD)** : permettent les *rich snippets* (étoiles, prix, FAQ).

## Commandes & outils

### Balises meta essentielles (dans le `<head>`)
```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- SEO de base -->
  <title>Recettes végétariennes faciles | MonSite</title>
  <meta name="description" content="Découvrez 200+ recettes végétariennes rapides, testées et notées. Filtres par temps de préparation et ingrédients.">
  <link rel="canonical" href="https://monsite.fr/recettes">

  <!-- Partage social (Open Graph) -->
  <meta property="og:title" content="Recettes végétariennes faciles">
  <meta property="og:description" content="200+ recettes rapides et testées.">
  <meta property="og:image" content="https://monsite.fr/img/preview.jpg">
  <meta property="og:type" content="website">
</head>
```

### Structure sémantique et images
```html
<h1>Recettes végétariennes</h1>       <!-- un seul h1 -->
  <h2>Plats rapides</h2>
    <h3>Curry de lentilles</h3>
<img src="curry.jpg" alt="Assiette de curry de lentilles corail">
```

### robots.txt et sitemap
```text
# robots.txt — pilote l'exploration par les crawlers
User-agent: *
Allow: /
Disallow: /admin/
Sitemap: https://monsite.fr/sitemap.xml
```
```xml
<!-- sitemap.xml — liste les URLs à indexer -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://monsite.fr/recettes</loc></url>
</urlset>
```

### Données structurées (JSON-LD)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Recipe",
  "name": "Curry de lentilles",
  "totalTime": "PT30M"
}
</script>
```

## Règles & style (linter)

Il n'y a pas de « linter SEO » unique ; on utilise des **audits automatisés** :
- **Lighthouse** (intégré à Chrome DevTools, onglet *Lighthouse*) : produit un score SEO sur 100 avec des recommandations. C'est l'outil de référence à montrer au jury.
  ```bash
  # En ligne de commande via npm
  npm install -g lighthouse
  lighthouse https://monsite.fr --only-categories=seo --view
  ```
- **Google Search Console** : suivi de l'indexation réelle et des erreurs.
- **Validation W3C** : un HTML valide s'indexe mieux — [validator.w3.org](https://validator.w3.org/).
- **Rich Results Test** de Google pour vérifier les données structurées.
- Bonnes pratiques standard : un seul `<h1>`, `title` et `description` uniques par page, `alt` sur toutes les images, URLs lisibles, site en **HTTPS**, site **mobile-friendly** (le SEO et le responsive du chapitre 07 sont liés).

## En pratique

- **Chaque page doit avoir son propre `<title>` et sa propre `<meta description>`** — les dupliquer nuit au référencement.
- **Le SEO commence par le HTML sémantique** : `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>` aident les moteurs à comprendre la page (et servent aussi l'accessibilité, chapitre 09).
- **La performance compte** : temps de chargement et *Core Web Vitals* sont des critères de classement. Optimisez les images, minifiez CSS/JS.
- **Mobile-first indexing** : Google indexe la version mobile en priorité — d'où l'importance du responsive.
- **Piège** : croire que bourrer la page de mots-clés (*keyword stuffing*) améliore le rang. C'est pénalisé. Visez un contenu utile et naturel.
- Pour le dossier RNCP : montrez un **rapport Lighthouse** de votre projet et expliquez les balises que vous avez mises en place.

## Ressources

- [Le Référencement, c'est quoi ? Les bases pour débutants (Pierre Giraud)](https://www.youtube.com/watch?v=A8tVL7vR06U&ab_channel=PierreGiraud)
- [Qu'est-ce que le SEO ? Définition & conseils (Simplébo)](https://www.youtube.com/watch?v=zbPcfNbX_Tw&ab_channel=Simpl%C3%A9bo)
- [Astuces SEO - Le code indispensable (AKDEV)](https://www.youtube.com/watch?v=4T7ckf9groE&ab_channel=AKDEV)
- [9 balises SEO HTML incontournables (Crodde)](https://www.crodde.com/blog/balises-seo-html/)
- [Définition d'une SERP (Neper)](https://www.neper.fr/2018/02/12/definition-dune-serp/)

Références complémentaires fiables :
- [Google — Guide de démarrage SEO (documentation officielle)](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=fr)
- [MDN — HTML sémantique et SEO](https://developer.mozilla.org/fr/docs/Glossary/SEO)
- [Schema.org — Vocabulaire des données structurées](https://schema.org/)
