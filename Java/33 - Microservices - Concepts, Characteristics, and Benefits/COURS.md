# Cours — Microservices : Concepts, Characteristics, and Benefits

Ce chapitre pose les fondations de l'architecture **microservices** : ce que c'est, en quoi elle s'oppose au **monolithe**, quelles sont ses caractéristiques structurantes, ses bénéfices concrets et ses coûts. L'objectif n'est pas d'écrire du code mais de comprendre *pourquoi* et *quand* découper une application en services indépendants.

## À retenir

### Qu'est-ce qu'un microservice ?

Un **microservice** est un petit service autonome qui remplit **une seule responsabilité métier** (par exemple : gestion des utilisateurs, catalogue produits, paiement). Une application « microservices » est un ensemble de tels services qui collaborent via le réseau pour former le système complet.

L'idée clé : au lieu d'un seul gros programme qui fait tout, on a **plusieurs programmes déployables séparément**, chacun avec sa propre logique, souvent sa propre base de données, et qui communiquent par des APIs (REST, gRPC, messages).

### Monolithe vs microservices

Dans un **monolithe**, tout le code (UI, logique métier, accès données) vit dans une seule base de code et se déploie en un seul bloc. C'est simple au départ, mais devient lourd à mesure que l'application grossit.

| Critère | Monolithe | Microservices |
|---|---|---|
| Base de code | Une seule, partagée | Une par service |
| Déploiement | Tout en bloc | Service par service, indépendant |
| Scalabilité | Toute l'app d'un coup | Ciblée sur le service sous charge |
| Base de données | Souvent une seule partagée | Une par service (idéalement) |
| Techno / langage | Homogène | Hétérogène possible (polyglotte) |
| Panne | Peut tout faire tomber | Isolée à un service (si bien conçu) |
| Complexité initiale | Faible | Élevée (réseau, orchestration) |
| Équipes | Coordination forte requise | Équipes autonomes par service |

**Analogie** : le monolithe est un couteau suisse — tout dans un objet ; si un outil casse, on change l'objet entier. Les microservices sont une boîte à outils — chaque outil est indépendant, remplaçable et améliorable seul.

### Les caractéristiques essentielles

- **Single responsibility** : chaque service fait une chose et la fait bien (inspiré du *Single Responsibility Principle*).
- **Loose coupling** (couplage faible) : un service ne connaît pas les détails internes des autres ; il ne dépend que de leurs contrats d'API.
- **High cohesion** : tout ce qui concerne une capacité métier est regroupé dans le même service.
- **Independent deployment** : on peut déployer, mettre à jour ou redémarrer un service sans toucher aux autres.
- **Decentralized data management** : chaque service possède ses propres données (*database per service*). On évite la base partagée qui recrée un couplage fort.
- **Communication via network** : les services dialoguent par le réseau (HTTP/REST, gRPC, files de messages).
- **Autonomie technologique** : chaque équipe peut choisir le langage/framework adapté à son service (*polyglot programming*).
- **Resilience by design** : le système est pensé pour survivre à la panne d'un service (timeouts, retries, circuit breakers).

### Les bénéfices

- **Scalabilité ciblée** : on met plus de ressources uniquement sur le service qui sature (ex. le panier pendant les soldes), pas sur toute l'application.
- **Déploiements rapides et fréquents** : de petites unités se testent et se livrent plus vite (facilite le CI/CD).
- **Isolation des pannes** (*fault isolation*) : une défaillance reste contenue si le service est bien isolé et protégé.
- **Autonomie des équipes** : chaque équipe possède son service de bout en bout, ce qui réduit les blocages inter-équipes.
- **Flexibilité technologique** : liberté de choisir la bonne techno par service, et d'en changer sans tout réécrire.
- **Maintenabilité** : bases de code petites, plus faciles à comprendre et à faire évoluer.

### Les coûts et défis (l'autre côté de la médaille)

Les microservices ne sont pas gratuits. Il faut être honnête sur leur prix :

- **Complexité distribuée** : le réseau peut être lent, indisponible ou perdre des messages. Débugger un flux qui traverse 8 services est difficile.
- **Cohérence des données** : sans base unique, garantir la cohérence exige des patterns comme la *eventual consistency*, les *sagas* et les événements.
- **Observabilité** : il faut de la **centralized logging**, du **distributed tracing** et du monitoring pour comprendre ce qui se passe.
- **Overhead opérationnel** : orchestration (Docker, Kubernetes), CI/CD, service discovery, gestion des versions d'API.
- **Latence** : chaque appel réseau ajoute du temps par rapport à un appel de fonction en mémoire.

**Règle de bon sens** : commencer souvent par un monolithe bien structuré, puis extraire des microservices quand la douleur (scalabilité, taille d'équipe, cadence de déploiement) le justifie réellement.

## Commandes & outils

Ce chapitre est conceptuel : il n'y a pas de linter Java à lancer. Voici toutefois les outils que l'on rencontre dès qu'on manipule des microservices, avec des exemples concrets.

### Tester une API de microservice avec `curl`

Chaque microservice expose une API HTTP. `curl` est l'outil de base pour l'appeler depuis un terminal :

```bash
# GET : récupérer un utilisateur exposé par le "user-service"
curl -X GET http://localhost:8080/api/users/42

# POST : créer une ressource en envoyant du JSON
curl -X POST http://localhost:8080/api/users \
     -H "Content-Type: application/json" \
     -d '{"name": "Ada", "email": "ada@example.com"}'
```

### Conteneuriser un service avec Docker

Chaque microservice se package souvent dans son propre conteneur pour être déployable indépendamment :

```bash
# Construire l'image d'un service à partir de son Dockerfile
docker build -t user-service:1.0 .

# Lancer le conteneur en exposant le port 8080
docker run -p 8080:8080 user-service:1.0
```

### Orchestrer plusieurs services localement avec Docker Compose

```yaml
# docker-compose.yml — deux services indépendants + leurs bases
services:
  user-service:
    image: user-service:1.0
    ports:
      - "8080:8080"
  order-service:
    image: order-service:1.0
    ports:
      - "8081:8080"
```

```bash
docker compose up -d      # démarre tous les services
docker compose ps         # liste les services actifs
docker compose down       # arrête et nettoie
```

## Règles & style (linter)

Même pour un chapitre théorique, dès qu'on écrit du code Java dans le parcours Holberton, les conventions standard s'appliquent.

- **Style de code** : suivre le [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html) — indentation de 2 (ou 4) espaces, `UpperCamelCase` pour les classes, `lowerCamelCase` pour méthodes et variables, `UPPER_SNAKE_CASE` pour les constantes, un package par service.
- **Linter** : **Checkstyle** vérifie automatiquement le respect du style.

```bash
# Vérifier un fichier avec checkstyle et la config Google
java -jar checkstyle.jar -c /google_checks.xml MyService.java
```

- **Build & dépendances** : les projets Java microservices s'appuient sur **Maven**.

```bash
mvn clean compile     # compile
mvn test              # lance les tests unitaires
mvn package           # produit le .jar exécutable
mvn spring-boot:run   # démarre un service Spring Boot
```

- **En-tête / documentation** : documenter chaque classe et méthode publique avec des commentaires **Javadoc** (`/** ... */`), ce qui sert aussi de contrat pour les autres équipes.

Si aucun linter n'est imposé dans l'énoncé, la convention par défaut reste le **Google Java Style** vérifié par **Checkstyle**.

## En pratique

- **Ne pas confondre « petit » avec « microservice »** : la bonne unité de découpage est la **capacité métier** (bounded context du Domain-Driven Design), pas le nombre de lignes.
- **Database per service** : résister à la tentation de partager une base entre services — c'est le retour du couplage fort déguisé.
- **Concevoir pour la panne** : prévoir dès le départ timeouts, retries et *circuit breakers* ; supposer que le réseau échouera.
- **Versionner les APIs** : un changement de contrat casse les consommateurs. Préférer des évolutions rétrocompatibles (`/api/v1`, `/api/v2`).
- **Ne pas sur-découper** : trop de microservices trop tôt = explosion de la complexité opérationnelle. Commencer simple.
- **Piège classique** : le « monolithe distribué » — des services soi-disant indépendants mais si couplés qu'on doit tous les déployer ensemble. C'est le pire des deux mondes.
- **Contrainte Holberton** : lire attentivement les *Learning Objectives* de l'intranet, savoir **expliquer sans aide** les concepts (le chapitre est souvent évalué par quiz/QCM sur la compréhension).

## Ressources

- [Microservices — Martin Fowler](https://martinfowler.com/articles/microservices.html)
- [What are Microservices? (AWS)](https://aws.amazon.com/microservices/)
- [Microservices architecture style — Microsoft Learn](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices)
- [Pattern: Database per service — microservices.io](https://microservices.io/patterns/data/database-per-service.html)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
- [Spring Boot — Building microservices](https://spring.io/microservices)
