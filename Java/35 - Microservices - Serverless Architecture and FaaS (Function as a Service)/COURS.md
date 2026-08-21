# Cours — Microservices : Serverless Architecture and FaaS (Function as a Service)

Ce chapitre pousse la logique des microservices un cran plus loin : le **serverless**. Au lieu de gérer des serveurs qui tournent en permanence, on déploie de simples **fonctions** exécutées à la demande par le fournisseur cloud — c'est le modèle **FaaS** (Function as a Service). Objectif du cours : comprendre le serverless, le FaaS, leurs bénéfices, leurs limites (cold start, statelessness) et savoir quand les utiliser.

## À retenir

### Qu'est-ce que le serverless ?

« Serverless » ne veut **pas** dire « sans serveur » : les serveurs existent toujours, mais **c'est le fournisseur cloud qui les gère entièrement** (provisioning, scaling, patching, disponibilité). Le développeur ne se soucie plus de l'infrastructure : il écrit du code, le déploie, et paie **uniquement à l'usage**.

Deux grandes familles :
- **FaaS** (Function as a Service) : on déploie des **fonctions** déclenchées par des événements (ex. AWS Lambda).
- **BaaS** (Backend as a Service) : on consomme des services managés (bases, auth, stockage) sans les opérer (ex. Firebase, DynamoDB, S3).

### FaaS : Function as a Service

Le FaaS est le cœur du serverless côté code. On écrit une **fonction** unique et ciblée, on la confie au cloud, et le fournisseur :
- l'exécute **à la demande** quand un **événement** survient ;
- **scale automatiquement** (0 à des milliers d'instances) selon la charge ;
- **facture à l'exécution** (nombre d'invocations × durée × mémoire).

**Analogie de l'ampoule à détecteur de mouvement** : la lumière ne reste pas allumée en permanence (serveur toujours actif = coûteux) ; elle s'allume seulement quand quelqu'un passe (événement), puis s'éteint. On ne paie que la lumière réellement consommée.

### Comment se déclenche une fonction : les triggers/events

Une fonction FaaS est **event-driven**. Les déclencheurs typiques :
- une **requête HTTP** (via un API Gateway) — la fonction sert d'endpoint d'API ;
- un **message** déposé dans une file (SQS, Kafka) ;
- un **événement de stockage** (fichier uploadé dans un bucket S3) ;
- une **planification** (cron, ex. tous les jours à minuit) ;
- un **changement en base de données** (nouvel enregistrement).

### Caractéristiques structurantes du FaaS

- **Stateless** : une fonction ne conserve **aucun état** entre deux invocations. Tout état durable doit vivre à l'extérieur (base de données, cache Redis, stockage objet).
- **Ephemeral** : les instances sont créées puis détruites ; on ne peut pas s'appuyer sur ce qui reste en mémoire ou sur le disque local.
- **Event-driven** : rien ne tourne tant qu'aucun événement n'arrive.
- **Auto-scaling** : montée et descente en charge gérées par la plateforme, jusqu'à **scale-to-zero** (aucune instance, donc aucun coût, quand il n'y a pas de trafic).
- **Short-lived** : une exécution a une durée maximale (ex. 15 min sur AWS Lambda) ; le FaaS ne convient pas aux tâches très longues.

### Le cold start (démarrage à froid)

Quand une fonction n'a pas été appelée depuis un moment, sa première invocation doit **initialiser** un nouvel environnement (démarrer le conteneur, charger le runtime, le code, les dépendances) : c'est le **cold start**, qui ajoute de la **latence**. Les appels suivants réutilisent l'environnement « chaud » (**warm start**) et sont rapides.

Le cold start est particulièrement sensible en **Java** (JVM plus lourde à démarrer que Node.js ou Python). Mitigations : garder les dépendances légères, *provisioned concurrency* (garder des instances chaudes), ou compilation native (**GraalVM**, **Quarkus**, **Spring Native**).

### Serverless vs conteneurs vs serveurs classiques

| Critère | Serveur/VM classique | Conteneurs (Kubernetes) | Serverless / FaaS |
|---|---|---|---|
| Gestion infra | À votre charge | Partielle (orchestration) | Entièrement fournisseur |
| Scaling | Manuel/configuré | Auto (à configurer) | Automatique, jusqu'à zéro |
| Facturation | Temps de fonctionnement | Ressources réservées | À l'invocation/durée |
| État | Possible | Possible (volumes) | Stateless |
| Cold start | Non | Rare | Oui |
| Contrôle | Total | Élevé | Faible (contraint) |
| Durée d'exécution | Illimitée | Illimitée | Limitée (minutes) |

### Bénéfices

- **No server management** : plus d'OS à patcher, de capacité à dimensionner.
- **Coût à l'usage** : pas de trafic = pas de facture (scale-to-zero).
- **Scalabilité automatique** et quasi infinie.
- **Time-to-market** rapide : on se concentre sur la logique métier.
- **Granularité** : idéal pour des microservices très fins, chacun une fonction.

### Limites et défis

- **Cold start** : latence variable, gênante pour du temps réel.
- **Vendor lock-in** : dépendance forte à l'écosystème du fournisseur (triggers, formats d'événements propriétaires).
- **Stateless imposé** : oblige à externaliser tout état.
- **Durée limitée** : inadapté aux traitements longs.
- **Débogage et observabilité** plus difficiles (exécution distribuée, éphémère).
- **Coût imprévisible à très forte charge** : au-delà d'un certain volume constant, un serveur/conteneur dédié peut revenir moins cher.

### FaaS et microservices

Le FaaS est une **manière d'implémenter** des microservices : chaque capacité peut devenir une (ou plusieurs) fonction(s). Mais tous les microservices ne doivent pas être des fonctions — les services à trafic soutenu, à long démarrage ou nécessitant un état en mémoire restent souvent mieux servis par des conteneurs.

## Commandes & outils

### Une fonction Lambda en Java (exemple minimal)

```java
// Handler.java — une fonction FaaS traitant un événement String
package com.example;

import com.amazonaws.services.lambda.runtime.Context;
import com.amazonaws.services.lambda.runtime.RequestHandler;

public class Handler implements RequestHandler<String, String> {
    @Override
    public String handleRequest(String input, Context context) {
        context.getLogger().log("Received: " + input);
        return "Hello, " + input;
    }
}
```

La fonction est **stateless** : aucune donnée n'est conservée entre deux appels.

### Déployer et invoquer avec l'AWS CLI

```bash
# Packager le jar (via Maven, voir plus bas) puis créer la fonction
aws lambda create-function \
  --function-name hello \
  --runtime java17 \
  --handler com.example.Handler::handleRequest \
  --role arn:aws:iam::<account>:role/lambda-role \
  --zip-file fileb://target/app.jar

# Invoquer et récupérer la réponse
aws lambda invoke --function-name hello \
  --payload '"World"' response.json
cat response.json
```

### Tester une fonction exposée en HTTP (via API Gateway) avec curl

```bash
curl -X POST https://<api-id>.execute-api.<region>.amazonaws.com/prod/hello \
     -H "Content-Type: application/json" \
     -d '"World"'
```

### Serverless Framework (multi-cloud, déploiement déclaratif)

```yaml
# serverless.yml — décrit la fonction et son trigger HTTP
service: hello-service
provider:
  name: aws
  runtime: java17
functions:
  hello:
    handler: com.example.Handler
    events:
      - httpApi: 'POST /hello'
```

```bash
serverless deploy      # provisionne et déploie
serverless invoke -f hello --data '"World"'
serverless remove      # supprime toute la stack
```

### Tester en local

- **AWS SAM** : `sam local invoke` / `sam local start-api` pour émuler Lambda + API Gateway.
- **LocalStack** : émule les services AWS sur votre machine.

## Règles & style (linter)

Pour toute fonction écrite en **Java** :

- **Style** : suivre le [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html) — nommage `UpperCamelCase`/`lowerCamelCase`, une classe publique par fichier, imports triés.
- **Linter Checkstyle** :

```bash
java -jar checkstyle.jar -c /google_checks.xml Handler.java
```

- **Build Maven** (le handler doit être empaqueté avec ses dépendances, en *fat/uber jar* via `maven-shade-plugin`) :

```bash
mvn clean package     # produit le jar déployable
mvn test              # tests unitaires du handler
```

- **Bonnes pratiques de style FaaS** (aussi importantes que le linter) :
  - une fonction = **une responsabilité** (fonction courte et ciblée) ;
  - **pas d'état mutable** partagé entre invocations ;
  - initialiser les ressources coûteuses (clients SDK, connexions) **en dehors** du handler pour profiter du warm start ;
  - **Javadoc** sur le handler public.

En l'absence de linter imposé, la convention par défaut reste **Google Java Style + Checkstyle**.

## En pratique

- **Bien choisir le serverless** : parfait pour des charges **irrégulières / événementielles** (webhooks, traitement de fichiers, tâches planifiées) ; à éviter pour du **long-running**, du **temps réel strict** ou une **charge constante élevée**.
- **Anticiper le cold start** en Java : garder les dépendances minimales, envisager *provisioned concurrency* ou un runtime natif (GraalVM/Quarkus).
- **Externaliser l'état** : base de données, cache, stockage objet — jamais la mémoire locale ni le disque `/tmp` pour du durable.
- **Idempotence** : un événement peut être livré plus d'une fois ; concevoir les fonctions pour que rejouer l'appel ne casse rien.
- **Sécurité** : appliquer le *principe du moindre privilège* aux rôles IAM ; valider toutes les entrées à la frontière (payload de l'événement) pour éviter les injections.
- **Surveiller les coûts** : le pay-per-use peut déraper sous fort trafic constant ; comparer avec un conteneur.
- **Piège du vendor lock-in** : isoler la logique métier du code spécifique au fournisseur (handler = fine couche d'adaptation), pour pouvoir migrer.
- **Contrainte Holberton** : savoir **définir et expliquer** serverless, FaaS, BaaS, cold start, statelessness et event-driven, et **comparer** serverless / conteneurs / serveurs — le chapitre est évalué sur la compréhension conceptuelle.

## Ressources

- [What is Serverless? (Red Hat)](https://www.redhat.com/en/topics/cloud-native-apps/what-is-serverless)
- [Serverless — Martin Fowler (Mike Roberts)](https://martinfowler.com/articles/serverless.html)
- [AWS Lambda — Developer Guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)
- [What is FaaS? (IBM)](https://www.ibm.com/topics/faas)
- [Serverless Framework — Documentation](https://www.serverless.com/framework/docs)
- [Understanding AWS Lambda cold starts](https://aws.amazon.com/blogs/compute/operating-lambda-performance-optimization-part-1/)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
