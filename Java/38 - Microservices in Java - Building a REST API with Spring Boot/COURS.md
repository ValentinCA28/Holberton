# Cours — Microservices in Java : Building a REST API with Spring Boot

Ce chapitre pose la première brique d'un microservice : exposer des données via une **API REST** en Java avec **Spring Boot**. On apprend à transformer une classe Java en contrôleur web capable de répondre à des requêtes HTTP (`GET`, `POST`, `PUT`, `DELETE`) et de renvoyer du JSON, sans écrire une ligne de configuration serveur.

## À retenir

### Qu'est-ce qu'une API REST ?

REST (*REpresentational State Transfer*) est un style d'architecture qui expose des **ressources** (des choses : un `user`, un `product`, une `order`) via des URLs, manipulées avec les **verbes HTTP**. L'idée clé : l'URL décrit *quoi*, le verbe décrit *l'action*.

| Verbe HTTP | Intention | Exemple | Idempotent ? |
|------------|-----------|---------|--------------|
| `GET`      | Lire une ressource | `GET /users/1` | oui |
| `POST`     | Créer une ressource | `POST /users` | non |
| `PUT`      | Remplacer entièrement | `PUT /users/1` | oui |
| `PATCH`    | Modifier partiellement | `PATCH /users/1` | non |
| `DELETE`   | Supprimer | `DELETE /users/1` | oui |

Une API REST est **sans état** (*stateless*) : chaque requête porte toute l'information nécessaire, le serveur ne mémorise pas le contexte entre deux appels. C'est ce qui rend les microservices faciles à mettre à l'échelle horizontalement.

### Pourquoi Spring Boot ?

Spring Boot est une surcouche du framework Spring qui applique le principe **« convention over configuration »**. Il fournit :

- un **serveur web embarqué** (Tomcat par défaut) : pas de serveur externe à installer, l'application est un `.jar` exécutable ;
- l'**auto-configuration** : Spring détecte les dépendances présentes (`spring-boot-starter-web`) et câble automatiquement ce qu'il faut ;
- des **starters** : des lots de dépendances cohérentes prêts à l'emploi.

### Le point d'entrée : `@SpringBootApplication`

```java
package com.holberton.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ApiApplication {
    public static void main(String[] args) {
        SpringApplication.run(ApiApplication.class, args);
    }
}
```

`@SpringBootApplication` est une **annotation composite** qui regroupe :
- `@Configuration` : la classe peut définir des beans ;
- `@EnableAutoConfiguration` : active l'auto-configuration ;
- `@ComponentScan` : Spring scanne le package courant (et ses sous-packages) pour découvrir les composants (`@RestController`, `@Service`, `@Repository`…).

**Conséquence pratique importante** : vos contrôleurs doivent se trouver dans le même package que `ApiApplication` ou dans un sous-package. Sinon ils ne sont pas détectés.

### `@RestController` : exposer une classe comme contrôleur web

```java
@RestController
@RequestMapping("/api/users")
public class UserController {
    // ...
}
```

`@RestController` = `@Controller` + `@ResponseBody`. Le `@ResponseBody` implicite signifie que **la valeur de retour de chaque méthode est directement sérialisée** (en JSON par défaut, via la bibliothèque Jackson) et écrite dans le corps de la réponse HTTP — au lieu d'être interprétée comme le nom d'une vue HTML.

`@RequestMapping("/api/users")` au niveau de la classe définit le **préfixe commun** à toutes les routes du contrôleur.

### Le mapping des verbes

Chaque méthode est associée à un verbe HTTP par une annotation dédiée :

```java
@GetMapping           // GET    /api/users
@GetMapping("/{id}")  // GET    /api/users/42
@PostMapping          // POST   /api/users
@PutMapping("/{id}")  // PUT    /api/users/42
@DeleteMapping("/{id}") // DELETE /api/users/42
```

Ce sont des raccourcis de `@RequestMapping(method = RequestMethod.GET)`, plus lisibles.

### Passer des paramètres : `@PathVariable`, `@RequestParam`, `@RequestBody`

| Annotation | Source de la donnée | Exemple d'URL / corps |
|------------|---------------------|------------------------|
| `@PathVariable` | segment de l'URL | `/users/42` → `id = 42` |
| `@RequestParam` | query string | `/users?role=admin` → `role = "admin"` |
| `@RequestBody`  | corps JSON de la requête | `{"name":"Ada"}` → objet `User` |

`@RequestBody` est central en POST/PUT : Jackson **désérialise** automatiquement le JSON reçu en objet Java.

### `ResponseEntity` : maîtriser la réponse HTTP

Renvoyer un objet directement fonctionne, mais on ne contrôle alors ni le **code de statut** ni les **en-têtes**. `ResponseEntity<T>` enveloppe le corps + le statut + les headers :

```java
return ResponseEntity.ok(user);                       // 200 OK
return ResponseEntity.status(HttpStatus.CREATED).body(user); // 201 Created
return ResponseEntity.notFound().build();             // 404 Not Found
return ResponseEntity.noContent().build();            // 204 No Content
```

**Bonne pratique REST** : un `POST` réussi doit renvoyer `201 Created` (et non `200`), un `DELETE` réussi `204 No Content`, une ressource introuvable `404 Not Found`.

## Commandes & outils

### Structure minimale d'un projet Maven

```
src/main/java/com/holberton/api/
    ApiApplication.java
    controller/UserController.java
    model/User.java
src/main/resources/
    application.properties
pom.xml
```

### Le `pom.xml`

```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.2.0</version>
</parent>

<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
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
```

Le `spring-boot-starter-parent` gère les versions des dépendances de façon cohérente : on ne précise pas les numéros de version des starters.

### Un contrôleur complet et correct

```java
package com.holberton.api.controller;

import com.holberton.api.model.User;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final List<User> users = new ArrayList<>();

    // GET /api/users  -> liste complète
    @GetMapping
    public List<User> getAll() {
        return users;
    }

    // GET /api/users/{id} -> une ressource ou 404
    @GetMapping("/{id}")
    public ResponseEntity<User> getById(@PathVariable Long id) {
        Optional<User> found = users.stream()
                .filter(u -> u.getId().equals(id))
                .findFirst();
        return found.map(ResponseEntity::ok)
                    .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // POST /api/users -> crée et renvoie 201
    @PostMapping
    public ResponseEntity<User> create(@RequestBody User user) {
        users.add(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }
}
```

### Lancer et tester

```bash
# Compiler
mvn clean package

# Lancer l'application (mode développement)
mvn spring-boot:run

# Ou exécuter le jar produit
java -jar target/api-0.0.1-SNAPSHOT.jar
```

Une fois lancée (par défaut sur le port `8080`), on teste avec `curl` :

```bash
# Lire la liste
curl http://localhost:8080/api/users

# Créer un utilisateur (envoi de JSON)
curl -X POST http://localhost:8080/api/users \
     -H "Content-Type: application/json" \
     -d '{"id":1,"name":"Ada Lovelace"}'

# Lire par id, en affichant le code de statut
curl -i http://localhost:8080/api/users/1
```

L'option `-H "Content-Type: application/json"` est **indispensable** en POST : sans elle, Spring ne sait pas que le corps est du JSON et `@RequestBody` échoue avec un `415 Unsupported Media Type`.

## Règles & style (linter)

- **Convention de nommage Java** : classes en `PascalCase` (`UserController`), méthodes et variables en `camelCase` (`getById`), constantes en `UPPER_SNAKE_CASE`. Un fichier `.java` = une classe publique du même nom.
- **Structure de packages Spring** : organiser par couche — `controller`, `service`, `model`/`entity`, `repository`. Le package racine contient la classe `@SpringBootApplication` pour que le `@ComponentScan` couvre tout.
- **Checkstyle / Google Java Style** : Holberton s'aligne sur le [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html) — indentation de 2 espaces, accolade ouvrante en fin de ligne, imports sans wildcard non justifié, longueur de ligne ≤ 100. Lancer le linter via le plugin Maven :

```bash
mvn checkstyle:check
```

- **Build reproductible** : toujours passer par `mvn` (`mvn clean package`), jamais par une compilation `javac` manuelle. Le `pom.xml` est la source de vérité des dépendances.

## En pratique

- **Piège n°1 — contrôleur non détecté** : si `GET /api/users` renvoie `404`, vérifiez que le contrôleur est bien dans un sous-package de la classe `@SpringBootApplication`. Le `@ComponentScan` ne remonte jamais au-dessus du package racine.
- **Piège n°2 — port déjà utilisé** : `Web server failed to start. Port 8080 was already in use.` Changez-le dans `application.properties` avec `server.port=8081`.
- **Piège n°3 — `@RequestBody` reçoit `null`** : la classe désérialisée doit avoir un **constructeur sans argument** et des **getters/setters** (ou être un `record`). Jackson en a besoin pour instancier l'objet.
- **Piège n°4 — confondre `@Controller` et `@RestController`** : avec `@Controller` seul, un `return "user"` est interprété comme le nom d'une vue à afficher, pas comme du contenu. Pour une API, c'est toujours `@RestController`.
- **Contrainte Holberton** : respecter le nom de package imposé par l'énoncé, ne pas modifier la signature des méthodes demandées, et livrer un `pom.xml` fonctionnel avec le `spring-boot-maven-plugin`.

## Ressources

- [Spring Boot — Reference Documentation](https://docs.spring.io/spring-boot/docs/current/reference/htmlsingle/)
- [Building a RESTful Web Service (guide officiel Spring)](https://spring.io/guides/gs/rest-service/)
- [Spring Web MVC — `@RestController` & annotations](https://docs.spring.io/spring-framework/reference/web/webmvc.html)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
- [MDN — HTTP methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)
