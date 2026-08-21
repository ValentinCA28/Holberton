# Cours — Microservices in Java : Introduction

Ce chapitre pose les fondations : ce qu'est une architecture microservices, pourquoi l'écosystème Java (et plus particulièrement Spring Boot) domine ce terrain, comment un projet est structuré et packagé, et quels outils de build (Maven/Gradle) entrent en jeu. C'est le socle théorique avant d'écrire la moindre ligne de Spring Boot.

## À retenir

### Monolithe vs microservices

Un **monolithe** est une application unique où toutes les fonctionnalités (utilisateurs, commandes, paiements, notifications…) vivent dans le même processus, le même code, le même déploiement. C'est simple au début, mais ça devient un bloc rigide : un petit changement force à redéployer *tout*, une montée en charge d'un seul module oblige à dupliquer *toute* l'application, et une équipe marche sur les pieds de l'autre.

L'architecture **microservices** découpe l'application en **services indépendants**, chacun responsable d'un domaine métier (**bounded context**), déployable et scalable séparément, communiquant par le réseau (typiquement HTTP/REST ou messaging).

| Critère | Monolithe | Microservices |
|---|---|---|
| Déploiement | Un seul artefact | Un par service |
| Scalabilité | Globale (tout ou rien) | Ciblée (par service) |
| Couplage | Fort (in-process) | Faible (réseau) |
| Base de données | Souvent partagée | **Une par service** (database per service) |
| Complexité opérationnelle | Faible | Élevée (réseau, observabilité, orchestration) |
| Équipes | Coordination lourde | Autonomes |

> **Analogie** : le monolithe est un grand magasin où tout est dans une seule salle ; les microservices sont une galerie marchande de boutiques indépendantes, chacune avec sa caisse, son stock et son horaire, reliées par les allées (le réseau).

**Attention** : les microservices ne sont pas gratuits. Ils introduisent la complexité du **distribué** — latence réseau, pannes partielles, cohérence des données, traçabilité. On les adopte quand le besoin (équipes multiples, scalabilité différenciée, déploiements fréquents) le justifie, pas par mode.

### Principes clés des microservices

- **Single Responsibility** : un service = un domaine métier.
- **Autonomie** : chaque service possède ses données et son cycle de vie. On ne partage pas la base de données entre services.
- **Communication par API** : les services exposent un contrat (REST, gRPC, messages). L'implémentation interne reste privée.
- **Décentralisation** : chaque équipe choisit sa techno, son rythme de déploiement.
- **Résilience** : un service tombe sans faire tomber les autres (timeouts, circuit breakers, retries).
- **Observabilité** : logs centralisés, métriques, tracing distribué sont indispensables.

### L'écosystème Java pour les microservices

Java reste un choix majeur pour le backend d'entreprise : robuste, typé, mature, immense écosystème, JVM performante. Plusieurs plateformes coexistent :

| Plateforme | Nature | Idée |
|---|---|---|
| **Spring / Spring Boot** | Framework open-source (Pivotal/VMware) | Le standard de fait. Convention over configuration, auto-configuration, énorme communauté. |
| **Jakarta EE** (ex-Java EE) | Spécification (standard) | Ensemble d'API standardisées (Servlet, JPA, CDI, JAX-RS…) implémentées par des serveurs d'applications (WildFly, Payara, Open Liberty). |
| **MicroProfile** | Spécification | Extension de Jakarta EE **optimisée pour les microservices** (Config, Health, Metrics, Fault Tolerance, JWT). Implémentations : Quarkus, Open Liberty, Helidon. |
| **Quarkus** | Framework (Red Hat) | « Supersonic Subatomic Java » : démarrage ultra-rapide, faible mémoire, compilation native (GraalVM). Cloud/Kubernetes-native. |
| **Micronaut** | Framework | Injection de dépendances résolue à la **compilation** (pas de réflexion runtime), démarrage rapide. |

**Spring vs Jakarta EE / MicroProfile** — la distinction fondamentale :

- **Jakarta EE / MicroProfile** sont des **spécifications** : un ensemble d'interfaces standard. On code contre le standard, un serveur d'applications (runtime) l'implémente. Avantage : portabilité entre serveurs. Inconvénient : historiquement plus lourd, cycles plus lents.
- **Spring** est un **framework** concret (pas une spec) qui a précédé et souvent influencé les standards. Il privilégie la productivité, l'auto-configuration et un embedded server (pas besoin d'un serveur d'applications externe).

### Pourquoi Spring Boot ?

Spring, seul, est puissant mais demandait beaucoup de configuration XML/Java (« configuration hell »). **Spring Boot** est une surcouche opinionated qui rend Spring immédiatement productif :

- **Auto-configuration** : Boot configure automatiquement les beans en fonction des dépendances présentes dans le classpath.
- **Starters** : des dépendances « tout-en-un » (`spring-boot-starter-web`, `-data-jpa`…) qui tirent les bonnes versions cohérentes.
- **Serveur embarqué** (embedded Tomcat/Jetty/Undertow) : l'application est autonome, pas besoin de déployer un `.war` dans un serveur externe.
- **Fat JAR** exécutable : `java -jar app.jar` et ça tourne.
- **Production-ready** : Actuator (health, métriques), configuration externalisée, profils.

C'est pour ça que Spring Boot est le choix par défaut pour un microservice Java : le temps entre l'idée et le service qui tourne est minimal.

### Structure d'un projet microservice Java (Maven)

```
my-service/
├── pom.xml                         # build Maven (dépendances, plugins)
├── mvnw, mvnw.cmd                  # Maven Wrapper (build reproductible sans Maven installé)
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/myservice/
│   │   │       ├── MyServiceApplication.java   # point d'entrée @SpringBootApplication
│   │   │       ├── controller/                 # couche web (REST)
│   │   │       ├── service/                     # logique métier
│   │   │       ├── repository/                  # accès données
│   │   │       └── model/ (ou entity/, dto/)    # objets de domaine
│   │   └── resources/
│   │       ├── application.properties           # configuration
│   │       ├── static/                          # ressources statiques
│   │       └── templates/                        # vues (si applicable)
│   └── test/
│       └── java/...                              # tests
└── target/                          # sortie de build (jar, classes)
```

Le découpage en **couches** (controller → service → repository) est le pattern standard : le controller gère le HTTP, le service la logique métier, le repository l'accès aux données. On y reviendra dans les chapitres suivants.

### Maven vs Gradle

| | Maven | Gradle |
|---|---|---|
| Fichier de build | `pom.xml` (XML déclaratif) | `build.gradle` / `build.gradle.kts` (Groovy/Kotlin, script) |
| Style | Convention, verbeux | Flexible, concis |
| Performance | Correct | Souvent plus rapide (cache, build incrémental, daemon) |
| Courbe d'apprentissage | Simple, prévisible | Plus puissant mais plus complexe |
| Écosystème Spring | Très répandu, doc abondante | Bien supporté aussi |

Les deux gèrent **dépendances**, **compilation**, **tests**, **packaging**. Maven reste le plus courant dans les tutoriels et chez Holberton — on partira sur Maven.

### Le packaging fat JAR (uber JAR)

Un JAR classique contient seulement *ton* code. Il lui manque les dépendances (Spring, Tomcat…). Un **fat JAR** (ou uber JAR) embarque **tout** : ton code + toutes les librairies + un serveur web embarqué. Résultat : un seul fichier `.jar` auto-suffisant qu'on lance avec `java -jar`.

C'est le `spring-boot-maven-plugin` qui produit ce fat JAR lors du `mvn package`, en le rendant exécutable (avec le bon `Main-Class` dans le manifeste). Idéal pour Docker/cloud : on copie un seul artefact et on le lance.

## Commandes & outils

### Générer un squelette avec Spring Initializr

Le moyen le plus rapide de démarrer est [start.spring.io](https://start.spring.io). En ligne de commande, via `curl` :

```bash
curl https://start.spring.io/starter.zip \
  -d dependencies=web \
  -d type=maven-project \
  -d language=java \
  -d bootVersion=3.3.0 \
  -d groupId=com.example \
  -d artifactId=my-service \
  -d name=my-service \
  -d packageName=com.example.myservice \
  -d javaVersion=17 \
  -o my-service.zip
unzip my-service.zip -d my-service
```

### Le fichier pom.xml minimal

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
                             https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.3.0</version>
        <relativePath/> <!-- lookup parent from repository -->
    </parent>

    <groupId>com.example</groupId>
    <artifactId>my-service</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>my-service</name>
    <description>Demo microservice</description>

    <properties>
        <java.version>17</java.version>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>
```

Le `spring-boot-starter-parent` fixe les versions cohérentes de toutes les dépendances (BOM) : on n'écrit pas de `<version>` sur les starters.

### La classe principale

```java
package com.example.myservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MyServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(MyServiceApplication.class, args);
    }
}
```

### Cycle de vie Maven

```bash
mvn clean            # supprime target/
mvn compile          # compile src/main/java
mvn test             # exécute les tests unitaires
mvn package          # produit le JAR (dans target/), lance les tests avant
mvn install          # installe le JAR dans le dépôt local ~/.m2
mvn spring-boot:run  # lance l'application sans packager (dev)
```

### Lancer le fat JAR

```bash
mvn clean package
java -jar target/my-service-0.0.1-SNAPSHOT.jar
```

Le Maven Wrapper (`./mvnw`) fait la même chose sans avoir Maven installé globalement :

```bash
./mvnw clean package
```

## Règles & style (linter)

- **Convention de code Java** : suivre le [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html) — indentation 2 ou 4 espaces (cohérente), accolades sur la même ligne (K&R), `UpperCamelCase` pour les classes, `lowerCamelCase` pour méthodes/variables, `UPPER_SNAKE_CASE` pour les constantes.
- **Nommage des packages** : minuscules, style `com.example.myservice`, en reverse-domain.
- **Checkstyle** : l'outil standard pour vérifier le style. Ajout d'un plugin Maven :

```xml
<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-checkstyle-plugin</artifactId>
    <version>3.3.1</version>
    <configuration>
        <configLocation>google_checks.xml</configLocation>
    </configuration>
</plugin>
```

Lancer le contrôle :

```bash
mvn checkstyle:check      # échoue s'il y a des violations
mvn checkstyle:checkstyle # génère un rapport HTML dans target/site/
```

- **Conventions Maven** : un `pom.xml` par module, `groupId`/`artifactId`/`version` (coordonnées GAV) obligatoires, versions gérées par le parent Spring Boot.
- **Conventions Spring Boot** : la classe `@SpringBootApplication` doit être dans le **package racine** pour que le component-scan couvre tous les sous-packages. Un package par couche (`controller`, `service`, `repository`, `model`).

## En pratique

- **Java 17+** est le minimum pour Spring Boot 3.x (Spring Boot 3 = Jakarta EE 9+, package `jakarta.*` et non plus `javax.*`). Vérifie ta version : `java -version`.
- **Piège classique** : mettre la classe principale dans un sous-package qui ne couvre pas les controllers → les beans ne sont pas détectés. Garde `@SpringBootApplication` à la racine.
- **Piège** : oublier le `spring-boot-maven-plugin` → `mvn package` produit un JAR *non exécutable* (pas de manifeste `Main-Class`, pas de dépendances embarquées). `java -jar` échouera avec « no main manifest attribute ».
- **Piège** : mélanger les imports `javax.*` (vieux tutoriels) et `jakarta.*` (Spring Boot 3). Sur Boot 3, tout est `jakarta.*`.
- **Ne partage jamais la base de données** entre deux microservices : c'est le principe « database per service » qui garantit l'autonomie.
- Commence **petit** : un premier service qui répond en HTTP, puis on ajoute la persistance et la communication inter-services au fur et à mesure des chapitres.

## Ressources

- [Spring Boot — Documentation officielle](https://docs.spring.io/spring-boot/index.html)
- [Spring Initializr](https://start.spring.io/)
- [Microservices — Martin Fowler](https://martinfowler.com/articles/microservices.html)
- [Introduction to Microservices — Spring](https://spring.io/microservices)
- [Maven — Getting Started Guide](https://maven.apache.org/guides/getting-started/index.html)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
