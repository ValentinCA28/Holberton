# Cours — Microservices : APIs and Tools for Working with Microservices

Après avoir compris *pourquoi* on découpe une application en microservices, ce chapitre traite du *comment ils communiquent* : les styles d'API (**REST**, **gRPC**, **GraphQL**, **messaging**), le rôle de l'**API Gateway**, la **service discovery**, et l'outillage quotidien pour concevoir, tester et documenter ces APIs.

## À retenir

### Pourquoi les APIs sont le cœur des microservices

Un microservice n'a de valeur que s'il est **appelable**. L'**API** (Application Programming Interface) est le **contrat** exposé au reste du système : elle dit *ce qu'on peut demander* et *ce qu'on obtient en retour*, sans révéler l'implémentation interne. Ce contrat est ce qui permet le **loose coupling** : tant qu'il ne change pas, chaque service évolue librement derrière.

### Les grands styles de communication

On distingue deux modes :

- **Synchrone** (requête/réponse, l'appelant attend) : REST, gRPC, GraphQL.
- **Asynchrone** (messages/événements, découplage temporel) : files et brokers comme RabbitMQ, Apache Kafka.

#### REST (Representational State Transfer)

Le style le plus répandu. Il s'appuie sur **HTTP** et modélise tout comme des **ressources** identifiées par des **URLs**, manipulées avec les verbes HTTP :

| Verbe | Rôle | Exemple |
|---|---|---|
| `GET` | Lire | `GET /api/users/42` |
| `POST` | Créer | `POST /api/users` |
| `PUT` | Remplacer | `PUT /api/users/42` |
| `PATCH` | Modifier partiellement | `PATCH /api/users/42` |
| `DELETE` | Supprimer | `DELETE /api/users/42` |

Les codes de statut HTTP portent le résultat : `200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `404 Not Found`, `500 Internal Server Error`. Le format d'échange est presque toujours **JSON**. REST est *stateless* : chaque requête est indépendante.

#### gRPC

Framework RPC (Remote Procedure Call) de Google, bâti sur **HTTP/2** et **Protocol Buffers** (protobuf). On appelle une *méthode distante* comme une fonction locale. Le contrat est défini dans un fichier `.proto` fortement typé, à partir duquel on **génère** le code client et serveur.

Avantages : très **performant** (binaire compact, HTTP/2, multiplexage), **streaming** bidirectionnel, contrat typé. Idéal pour la communication **interne** service-à-service.

#### GraphQL

Un langage de requête où le **client demande exactement les champs dont il a besoin**, en un seul appel, à un endpoint unique. Résout l'*over-fetching* (trop de données) et l'*under-fetching* (plusieurs allers-retours) de REST. Souvent utilisé côté *edge* pour agréger plusieurs services.

#### Messaging asynchrone

Les services publient et consomment des **messages/événements** via un broker (Kafka, RabbitMQ). L'émetteur n'attend pas de réponse : découplage fort, meilleure résilience, mais cohérence *eventual*.

### REST vs gRPC — comparatif

| Critère | REST | gRPC |
|---|---|---|
| Transport | HTTP/1.1 (ou 2) | HTTP/2 |
| Format | JSON (texte, lisible) | Protobuf (binaire, compact) |
| Contrat | OpenAPI/Swagger (optionnel) | `.proto` (obligatoire, typé) |
| Performance | Bonne | Excellente |
| Streaming | Limité | Natif, bidirectionnel |
| Lisibilité humaine | Élevée | Faible (binaire) |
| Navigateur | Direct | Nécessite un proxy (grpc-web) |
| Cas d'usage | APIs publiques, front | Communication interne rapide |

### L'API Gateway

Point d'entrée **unique** placé devant l'ensemble des microservices. Le client parle au gateway ; le gateway route vers le bon service. Il centralise les préoccupations transverses :

- **Routing** : diriger `/api/users/**` vers le user-service, `/api/orders/**` vers l'order-service.
- **Authentication / Authorization** : vérifier le token une seule fois à l'entrée.
- **Rate limiting** : limiter le nombre de requêtes par client.
- **Load balancing** : répartir la charge entre instances.
- **Aggregation** : composer une réponse à partir de plusieurs services.
- **SSL termination**, logging, caching.

Exemples : **Spring Cloud Gateway**, **Kong**, **NGINX**, **AWS API Gateway**. Sans gateway, chaque client devrait connaître l'adresse de chaque service (couplage) et réimplémenter l'authentification partout.

### Service Discovery

Dans un système dynamique, les services changent d'adresse (nouvelles instances, redémarrages). La **service discovery** permet à un service de **trouver** un autre sans URL codée en dur :

- **Service registry** : annuaire où chaque instance s'enregistre (ex. **Netflix Eureka**, **Consul**, **etcd**).
- Le consommateur interroge le registry pour obtenir une adresse à jour.

### Documenter une API : OpenAPI / Swagger

Une API sans documentation est inutilisable par les autres équipes. La spécification **OpenAPI** (ex-Swagger) décrit une API REST dans un format standard (YAML/JSON). Depuis cette spec, **Swagger UI** génère une page interactive pour explorer et tester l'API. En Java/Spring, **springdoc-openapi** génère cette documentation automatiquement à partir du code.

## Commandes & outils

### Tester une API REST avec `curl`

```bash
# GET avec un header d'authentification
curl -X GET http://localhost:8080/api/orders/10 \
     -H "Authorization: Bearer <token>"

# POST d'un JSON, en affichant le code de statut (-i)
curl -i -X POST http://localhost:8080/api/orders \
     -H "Content-Type: application/json" \
     -d '{"product": "book", "quantity": 2}'

# Formater joliment une réponse JSON avec jq
curl -s http://localhost:8080/api/orders/10 | jq
```

### Explorer une API avec HTTPie (alternative lisible à curl)

```bash
http GET localhost:8080/api/orders/10 Authorization:"Bearer <token>"
http POST localhost:8080/api/orders product=book quantity:=2
```

### Définir un contrat gRPC (`.proto`) et générer le code

```proto
// order.proto — contrat typé du service
syntax = "proto3";
package order;

service OrderService {
  rpc GetOrder (OrderRequest) returns (OrderReply);
}

message OrderRequest { int32 id = 1; }
message OrderReply   { int32 id = 1; string product = 2; int32 quantity = 3; }
```

En Java/Maven, le plugin `protobuf-maven-plugin` génère les classes client/serveur à partir de ce `.proto` lors du `mvn compile`.

### Exposer et lire la doc OpenAPI (Spring Boot + springdoc)

```bash
# Une fois le service démarré :
curl http://localhost:8080/v3/api-docs        # spec OpenAPI en JSON
# Swagger UI interactif dans le navigateur :
#   http://localhost:8080/swagger-ui.html
```

### Outils GUI utiles

- **Postman** / **Insomnia** : construire, sauvegarder et automatiser des collections de requêtes.
- **grpcurl** : équivalent de curl pour gRPC (`grpcurl -plaintext localhost:9090 order.OrderService/GetOrder`).

## Règles & style (linter)

Pour tout code Java produit dans le parcours :

- **Style** : respecter le [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html) — nommage `UpperCamelCase`/`lowerCamelCase`, imports ordonnés, une classe publique par fichier.
- **Linter Checkstyle** :

```bash
java -jar checkstyle.jar -c /google_checks.xml OrderController.java
```

- **Build Maven** (standard pour les services Spring Boot) :

```bash
mvn clean compile        # compile
mvn test                 # tests unitaires
mvn spring-boot:run      # démarre le service et son API
mvn package              # produit le jar
```

- **Conventions d'API REST** (règles de style « métier », aussi importantes que le linter) :
  - noms de ressources au **pluriel** et en **nom** (`/api/users`, jamais `/api/getUser`) ;
  - le **verbe** est porté par la méthode HTTP, pas par l'URL ;
  - codes de statut HTTP **sémantiquement corrects** ;
  - **versionner** l'API (`/api/v1/...`).
- **Javadoc** sur chaque endpoint public + annotations OpenAPI (`@Operation`, `@Schema`) pour une doc générée juste.

En l'absence de linter imposé dans l'énoncé, la convention par défaut reste **Google Java Style + Checkstyle**.

## En pratique

- **Choisir le bon style** : REST pour les APIs publiques et le front ; gRPC pour les échanges internes rapides ; messaging pour découpler et encaisser les pics.
- **Ne pas fuir l'implémentation dans le contrat** : l'API expose un modèle métier stable, pas la structure de la base de données.
- **Toujours documenter** : une API non documentée (OpenAPI/Swagger) freine toutes les autres équipes.
- **Centraliser l'auth au gateway**, mais garder chaque service capable de valider le token (défense en profondeur).
- **Piège** : coder en dur les URLs des services → casse au premier changement d'adresse. Utiliser service discovery ou config externalisée.
- **Piège** : ignorer les codes d'erreur HTTP côté client (traiter tout `2xx`/`4xx`/`5xx` pareil) → bugs silencieux.
- **Sécurité** : valider systématiquement les entrées à la frontière (payloads JSON, paramètres d'URL) pour éviter les injections ; ne jamais faire confiance à un appelant, même interne.
- **Contrainte Holberton** : savoir **expliquer et différencier** REST, gRPC, GraphQL, le rôle du gateway et de la service discovery — le chapitre est évalué sur la compréhension conceptuelle.

## Ressources

- [What is a REST API? (Red Hat)](https://www.redhat.com/en/topics/api/what-is-a-rest-api)
- [gRPC — Official documentation](https://grpc.io/docs/what-is-grpc/introduction/)
- [OpenAPI Specification](https://swagger.io/specification/)
- [Pattern: API Gateway — microservices.io](https://microservices.io/patterns/apigateway.html)
- [Pattern: Service registry / discovery — microservices.io](https://microservices.io/patterns/service-registry.html)
- [Spring Cloud Gateway](https://spring.io/projects/spring-cloud-gateway)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
