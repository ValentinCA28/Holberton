# Cours — Microservices in Java : What is Spring Boot

Ce chapitre décortique le cœur de Spring Boot : l'inversion de contrôle et l'injection de dépendances (IoC/DI), l'auto-configuration, les starters, les stéréotypes de beans (`@Component`, `@Service`, `@Repository`), la configuration externalisée, le serveur Tomcat embarqué et l'Actuator. Comprendre *comment* Spring Boot fait « la magie » est ce qui distingue un utilisateur d'un développeur.

## À retenir

### Spring : le conteneur IoC

Le principe fondateur de Spring est l'**Inversion of Control** (IoC). Normalement, ton code crée ses propres objets (`new UserService()`). Avec l'IoC, tu *délègues* cette responsabilité à un **conteneur** (l'`ApplicationContext`) : c'est lui qui instancie, configure et assemble les objets. Tu ne dis plus *comment* construire, tu dis seulement *ce dont tu as besoin*.

Ces objets gérés par le conteneur s'appellent des **beans**.

> **Analogie** : sans IoC, tu es cuisinier *et* tu vas faire les courses toi-même pour chaque ingrédient. Avec IoC, tu déclares ta liste d'ingrédients et un intendant (le conteneur) te les apporte tout prêts. Tu te concentres sur la cuisine (la logique métier).

### Dependency Injection (DI)

La **DI** est la mise en œuvre concrète de l'IoC : le conteneur **injecte** les dépendances d'un bean à sa création, au lieu que le bean les crée lui-même. Trois formes :

| Type d'injection | Exemple | Recommandation |
|---|---|---|
| **Constructor** | `public Foo(Bar bar) { ... }` | **Recommandée** : dépendances immuables, testables, `final`, détecte les cycles |
| **Setter** | `@Autowired public void setBar(Bar bar)` | Pour dépendances optionnelles |
| **Field** | `@Autowired private Bar bar;` | Concis mais déconseillé (non testable sans conteneur, non `final`) |

**Injection par constructeur (à privilégier)** :

```java
@Service
public class OrderService {

    private final PaymentService paymentService;

    // Depuis Spring 4.3, @Autowired est optionnel s'il n'y a qu'un constructeur
    public OrderService(PaymentService paymentService) {
        this.paymentService = paymentService;
    }
}
```

**Pourquoi la DI ?** Découplage. `OrderService` ne sait pas *comment* `PaymentService` est construit ni quelle implémentation concrète il reçoit. On peut échanger l'implémentation (mock en test, autre provider en prod) sans toucher au code de `OrderService`. C'est la clé de la testabilité et de la maintenabilité.

### Les stéréotypes de beans

Spring scanne le classpath (**component scanning**) à la recherche de classes annotées pour en faire des beans. Les annotations **stéréotypes** :

| Annotation | Rôle sémantique | Couche |
|---|---|---|
| `@Component` | Bean générique | Toute couche |
| `@Service` | Logique métier | Service |
| `@Repository` | Accès aux données | Persistance (traduit aussi les exceptions JDBC en `DataAccessException`) |
| `@Controller` / `@RestController` | Point d'entrée web | Web |
| `@Configuration` | Classe de configuration (définit des beans via `@Bean`) | Config |

Techniquement, `@Service`, `@Repository`, `@Controller` sont des **spécialisations de `@Component`** : elles font toutes de la classe un bean, mais expriment une **intention** (la couche) et, pour `@Repository`, ajoutent un comportement (traduction d'exceptions). Utiliser la bonne annotation documente l'architecture.

```java
@Repository
public class UserRepository {
    // accès données
}

@Service
public class UserService {
    private final UserRepository repository;

    public UserService(UserRepository repository) {   // injecté par Spring
        this.repository = repository;
    }
}
```

### @Autowired

`@Autowired` demande au conteneur d'injecter automatiquement le bean correspondant (par type). Sur un constructeur unique, il est **implicite**. Sur un champ ou setter, il faut l'écrire :

```java
@Service
public class ReportService {
    @Autowired
    private UserService userService; // injection par champ (déconseillée)
}
```

S'il existe **plusieurs beans** du même type, il faut lever l'ambiguïté avec `@Qualifier("nomDuBean")` ou marquer l'un des beans `@Primary`.

### @SpringBootApplication : trois annotations en une

```java
@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
```

`@SpringBootApplication` combine :

1. **`@SpringBootConfiguration`** — variante de `@Configuration` : marque la classe comme source de définitions de beans.
2. **`@EnableAutoConfiguration`** — active l'**auto-configuration** : Spring Boot configure automatiquement les beans en fonction des dépendances du classpath.
3. **`@ComponentScan`** — lance le scan des composants **à partir du package de cette classe** (d'où l'importance de la placer à la racine).

### L'auto-configuration : la « magie » expliquée

L'auto-configuration part d'un constat simple : la présence d'une librairie dans le classpath révèle une intention. Spring Boot fournit des classes `@Configuration` conditionnelles, activées par des annotations `@ConditionalOnClass`, `@ConditionalOnMissingBean`, etc.

Exemples :

- `spring-boot-starter-web` est présent → il y a Tomcat + Spring MVC dans le classpath → Boot configure automatiquement un `DispatcherServlet`, un serveur Tomcat embarqué, Jackson pour le JSON.
- Un driver H2 est présent et pas de `DataSource` défini → Boot configure une `DataSource` H2 en mémoire.

Le principe : **convention over configuration**. Tu ne configures que ce qui *dévie* de la convention. Et `@ConditionalOnMissingBean` garantit que **ton** bean, si tu le déclares, prend toujours le pas sur l'auto-config.

### Les starters

Un **starter** est une dépendance « méta » qui regroupe un ensemble cohérent de dépendances pour un besoin donné. Au lieu de lister 15 librairies avec le risque de conflits de versions, tu ajoutes un starter.

| Starter | Apporte |
|---|---|
| `spring-boot-starter-web` | Spring MVC, REST, Tomcat embarqué, Jackson |
| `spring-boot-starter-data-jpa` | Spring Data JPA, Hibernate, gestion de transactions |
| `spring-boot-starter-test` | JUnit 5, Mockito, AssertJ, Spring Test |
| `spring-boot-starter-actuator` | Endpoints de monitoring/health |
| `spring-boot-starter-validation` | Bean Validation (Hibernate Validator) |
| `spring-boot-starter-security` | Spring Security |

Les versions sont gérées par le `spring-boot-starter-parent` (BOM), donc **aucune version à écrire** sur les starters.

### Configuration externalisée : application.properties / application.yml

La configuration ne se code pas en dur : elle vit dans `src/main/resources/application.properties` (ou `.yml`). Spring Boot la lit automatiquement.

```properties
# application.properties
server.port=8080
spring.application.name=my-service
logging.level.org.springframework=INFO
```

Équivalent YAML (hiérarchique, plus lisible pour les configs riches) :

```yaml
# application.yml
server:
  port: 8080
spring:
  application:
    name: my-service
logging:
  level:
    org.springframework: INFO
```

On injecte une valeur dans le code avec `@Value` :

```java
@Value("${server.port}")
private int port;
```

Ou, mieux, on relie un groupe de propriétés à une classe typée avec `@ConfigurationProperties`.

### Profils

Les **profils** permettent d'avoir des configurations par environnement : `application-dev.properties`, `application-prod.properties`. On active un profil :

```properties
spring.profiles.active=dev
```

Ou en ligne de commande : `java -jar app.jar --spring.profiles.active=prod`.

### Serveur Tomcat embarqué

Avant Spring Boot, on packageait un `.war` déployé dans un serveur Tomcat *externe*. Spring Boot **embarque** le serveur (Tomcat par défaut) dans le JAR. L'application est autonome : `java -jar app.jar` démarre le serveur et écoute sur le port configuré. On peut remplacer Tomcat par Jetty ou Undertow en changeant de starter. C'est ce qui rend un microservice « self-contained » et facile à conteneuriser.

### Spring Boot Actuator

L'**Actuator** ajoute des endpoints « production-ready » de monitoring et de gestion, sans code à écrire :

| Endpoint | Rôle |
|---|---|
| `/actuator/health` | État de santé (UP/DOWN) — utilisé par Kubernetes pour les probes |
| `/actuator/info` | Infos applicatives |
| `/actuator/metrics` | Métriques (mémoire, requêtes…) |
| `/actuator/env` | Propriétés de configuration |
| `/actuator/beans` | Liste des beans du contexte |

C'est essentiel en microservices pour l'observabilité (health checks, load balancers, orchestrateurs).

## Commandes & outils

### Spring Initializr

Générer un projet préconfiguré depuis [start.spring.io](https://start.spring.io), en choisissant Maven, Java 17, et les starters (Web, Actuator…). En CLI :

```bash
curl https://start.spring.io/starter.zip \
  -d dependencies=web,actuator \
  -d javaVersion=17 -d bootVersion=3.3.0 \
  -d groupId=com.example -d artifactId=demo \
  -o demo.zip && unzip demo.zip -d demo
```

### Activer l'Actuator

Ajouter le starter au `pom.xml` :

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

Exposer les endpoints voulus dans `application.properties` :

```properties
management.endpoints.web.exposure.include=health,info,metrics
```

Puis tester :

```bash
mvn spring-boot:run
curl http://localhost:8080/actuator/health
# {"status":"UP"}
```

### Définir un bean explicitement avec @Bean

Quand on ne peut pas annoter une classe (librairie tierce), on la déclare dans une `@Configuration` :

```java
@Configuration
public class AppConfig {

    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}
```

### Lancer et déboguer

```bash
mvn spring-boot:run              # démarrage en mode dev
mvn spring-boot:run -Dspring-boot.run.profiles=dev
java -jar target/demo-0.0.1-SNAPSHOT.jar --server.port=9090
```

Au démarrage, chercher dans les logs la bannière et la ligne `Tomcat started on port(s): 8080`, puis `Started Application in X seconds`.

## Règles & style (linter)

- **Injection par constructeur** plutôt que par champ : dépendances `final`, testables, pas de dépendance cachée au conteneur. C'est une convention forte de la communauté Spring.
- **Bon stéréotype** : `@Service` pour la logique, `@Repository` pour la persistance, `@RestController` pour le web — pas `@Component` partout. L'annotation documente la couche.
- **Classe principale à la racine** du package pour que `@ComponentScan` couvre tout.
- **Nommage** : Google Java Style — `UpperCamelCase` classes, `lowerCamelCase` méthodes/champs, packages en minuscules.
- **Configuration externalisée** : jamais de valeurs (ports, URLs, secrets) codées en dur ; tout dans `application.properties`/`yml` ou variables d'environnement.
- **Checkstyle** pour vérifier le style :

```bash
mvn checkstyle:check
```

Configurer le plugin `maven-checkstyle-plugin` avec `google_checks.xml` (voir chapitre 36). Un IDE comme IntelliJ signale aussi les injections par champ et les beans non résolus.

## En pratique

- **Piège : component scan manqué.** Si un `@Service` n'est pas dans un sous-package de la classe `@SpringBootApplication`, il n'est jamais détecté → `NoSuchBeanDefinitionException`. Garde la classe principale à la racine.
- **Piège : injection circulaire.** A dépend de B qui dépend de A par constructeur → Spring lève une erreur au démarrage. C'est un *signal de design* : revoir la répartition des responsabilités (l'injection par champ masquerait le problème sans le résoudre).
- **Piège : plusieurs candidats.** Deux beans du même type sans `@Qualifier` ni `@Primary` → `NoUniqueBeanDefinitionException`.
- **Piège Boot 3 :** imports `jakarta.*` (et non `javax.*`), Java 17 minimum.
- **Sécurité Actuator :** en production, ne pas exposer publiquement `/actuator/env` ou `/actuator/beans` (fuite d'informations). N'exposer que `health` et `info`, ou protéger via Spring Security.
- Toujours lire les **logs de démarrage** : ils révèlent le port, les auto-configurations appliquées et les erreurs de contexte.

## Ressources

- [Spring Boot — Documentation officielle](https://docs.spring.io/spring-boot/index.html)
- [Spring Framework — Core / IoC Container](https://docs.spring.io/spring-framework/reference/core/beans.html)
- [Spring Boot Auto-configuration](https://docs.spring.io/spring-boot/reference/using/auto-configuration.html)
- [Spring Boot Actuator](https://docs.spring.io/spring-boot/reference/actuator/index.html)
- [Spring Initializr](https://start.spring.io/)
- [The IoC Container — Baeldung](https://www.baeldung.com/inversion-control-and-dependency-injection-in-spring)
