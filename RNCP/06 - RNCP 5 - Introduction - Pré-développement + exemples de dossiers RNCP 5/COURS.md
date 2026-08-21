# Cours — RNCP 5 : Introduction & Pré-développement

Ce chapitre ouvre le parcours de préparation au titre **RNCP niveau 5** (Développeur web / concepteur d'applications). L'objectif n'est pas de coder une tâche, mais de comprendre **ce qu'un jury attend** : savoir cadrer un projet *avant* d'écrire la moindre ligne de code, et disposer d'un socle de connaissances frontend + backend suffisant pour défendre ses choix à l'oral.

## À retenir

### La phase de pré-développement : cadrer avant de coder
Le pré-développement est l'étape où l'on transforme une **idée floue** en un **projet exécutable**. Un jury RNCP juge autant votre méthode que votre code : un projet bien cadré mais modeste passe mieux qu'un projet ambitieux et incohérent. Les questions à trancher :

| Question | Ce qu'on doit produire |
|---|---|
| **Quelle idée ?** | Un pitch en une phrase : le problème résolu |
| **Quel périmètre ?** | Le *scope* : ce qui est dans le projet et ce qui en est exclu (MVP) |
| **Quelles fonctionnalités ?** | Une liste priorisée (must-have / nice-to-have) |
| **Pour qui ?** | Les personas / utilisateurs cibles |
| **Quelle conception ?** | Un modèle de données (ERD/MLD), une architecture (ex. MVC) |
| **Quelles technos ?** | Un choix **justifié** de stack |
| **Quels tests ?** | Types de tests (unitaires, manuels), outils |
| **Quel déploiement ?** | Plateforme d'hébergement, CI/CD éventuel |

L'idée-force : **chaque choix doit être justifiable**. « J'ai pris React » ne suffit pas ; « J'ai pris React parce que l'application a beaucoup d'états côté client et que je maîtrisais l'écosystème » est une réponse de niveau RNCP.

### Le socle frontend attendu
Le RNCP 5 frontend (que couvrent les chapitres 07 à 11 de ce parcours) exige de **savoir faire ou au moins savoir comment faire** :
- **Design responsive** : Flexbox, Grid, media queries.
- **Accessibilité** : notions WCAG/ARIA de base, rendre un site utilisable par tous.
- **SEO** : balises et bonnes pratiques de référencement naturel.
- **HTML / CSS / manipulation du DOM / JS**.
- **Tester le frontend** avec les DevTools du navigateur.

Le mot clé du référentiel est « **au moins** » : on n'exige pas la maîtrise complète, mais une base solide et la capacité à en parler.

### Le socle backend attendu
- **API** : ce qu'est une API, une API **REST**, comment la tester (Postman, Insomnia), comment la sécuriser.
- **Base de données** : création en SQL (focus principal) et/ou NoSQL, protection contre les **injections SQL**, scalabilité, tests.
- **Architecture** : comprendre **MVC** — le rôle du *Model* (données), de la *View* (présentation), du *Controller* (logique/orchestration) et leurs relations.
- **Business logic** : savoir ce qu'est un composant métier côté serveur.

### Les autres connaissances (transverses)
- **Gestion du travail** : un tableau **Trello** en méthode **Kanban** suffit.
- **Agile / Scrum** : savoir ce qu'est l'Agilité, ce qu'est Scrum, les rôles (Product Owner, Scrum Master, équipe de dev). Pas besoin de savoir gérer une équipe — c'est le RNCP 6.
- **RGPD** : connaissances de base (voir chapitre 11).
- **DevOps** (bonus, pas exigé mais possible en question) : CI/CD, Docker, différence **conteneurisation vs virtualisation**.

### Ce qui n'est PAS exigé au RNCP 5
- La conception d'une BDD avec la méthode **Merise** (il faut seulement savoir *lire* un ERD/MLD et l'implémenter en code).
- L'**UML** et ses diagrammes.
- La gestion de projet et la gestion d'équipe.
- Le **DevOps** approfondi.

## Commandes & outils

Ce chapitre est méthodologique ; voici les outils cités et leur rôle.

```text
# Gestion de tâches — Kanban avec Trello
Colonnes typiques : To Do | In Progress | Done
Une carte = une tâche atomique, déplacée de gauche à droite.
```

```sql
-- Un ERD s'implémente ensuite en SQL. Exemple minimal :
CREATE TABLE users (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    email    VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);
```

```bash
# Tester une API REST en ligne de commande (alternative à Postman)
curl -X GET https://api.example.com/users \
     -H "Authorization: Bearer <token>"
```

```text
# Architecture MVC — flux d'une requête
Requête HTTP -> Controller -> Model (BDD) -> Controller -> View -> Réponse HTML/JSON
```

## Règles & style

Ce chapitre n'impose pas de linter : c'est une introduction théorique. Les standards de qualité attendus dans un **dossier RNCP** sont plutôt :
- **Documentation** : un `README.md` clair (installation, usage, stack), du code commenté, les fichiers de configuration expliqués.
- **Cohérence des choix techniques** : chaque techno et chaque décision d'architecture doit pouvoir être justifiée à l'oral.
- **Tableau de compétences** : dans le dossier, associer explicitement **chaque compétence du référentiel** aux parties du projet qui la démontrent (point signalé comme piège dans les exemples de dossiers).
- **Sécurité de base** : pas d'injection SQL (requêtes préparées), gestion propre des secrets.

Quand vous coderez le projet, appliquez le linter du langage choisi : `pycodestyle`/PEP8 (Python), ESLint/`semistandard` (JS), Betty (C), etc.

## En pratique

- **Commencez par le périmètre, pas par le code.** Un MVP bien délimité est plus facile à finir et à défendre.
- **Rédigez le dossier au fil de l'eau**, pas à la fin : notez vos justifications de choix techniques dès que vous les prenez.
- **Étudiez les exemples de dossiers** (liens ci-dessous) : ils montrent le format attendu, la structure et le niveau de détail. Attention, le **logo Holberton a évolué** et la partie « compétences du référentiel couvertes par le projet » doit **associer chaque compétence à une partie du projet**.
- **Anticipez la session de questions/réponses** : le jury sondera vos choix (« pourquoi cette BDD ? », « comment avez-vous testé ? », « qu'est-ce que REST ? »).
- **Piège classique** : confondre « savoir faire » et « savoir de quoi il s'agit ». Pour beaucoup de sujets (accessibilité, SEO, DevOps), le référentiel demande seulement de connaître les grandes lignes — ne surinvestissez pas au détriment du cœur du projet.

## Ressources

- [RNCP Préparation - Agile et Scrum cheatsheet](https://intranet.hbtn.io/rltoken/7dR1oTUH-GSBay5szakZ2Q)
- [Méthodologies agiles et non-agiles - Vidéo FR (Holberton France)](https://www.youtube.com/watch?v=CE-cxHUtVts&ab_channel=HolbertonFrance)
- [Dossier Projet - Marc-Antoine (Paris) - RNCP 5](https://drive.google.com/file/d/1GGjjVm8tykA0qToN36k7zUMVJXU906zU/view?usp=sharing)
- [Dossier projet - Edouard Halimi - RNCP 5](https://drive.google.com/file/d/1dF7YSFwAr9xWaiL7vt0kTq_Js5e9raYI/view?usp=sharing)
- [Dossier de Sofiane Slimane - RNCP 5](https://drive.google.com/file/d/1g64yrTV-iKlyyKa2SoX2V-z2XTI47A6w/view?usp=share_link)
- [Dossier de Tony Nemouthe - RNCP 5](https://drive.google.com/file/d/1EUD2GtIw1nYw5K6nr1MlkkNTGF-OGbcb/view?usp=sharing)
- [Présentation - Florian Meignan - RNCP 5](https://docs.google.com/presentation/d/17CmpzEIQDK2teGBrkAJyXW9xqnFNyViA/edit?usp=sharing)

Références complémentaires fiables :
- [Manifeste Agile (texte original)](https://agilemanifesto.org/iso/fr/manifesto.html)
- [The Scrum Guide (scrumguides.org)](https://scrumguides.org/)
- [MDN — Introduction à REST / HTTP](https://developer.mozilla.org/fr/docs/Web/HTTP/Overview)
