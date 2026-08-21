# Cours — Microservices in Java : Exception Handling in REST API

Un microservice robuste ne se contente pas de renvoyer des données quand tout va bien : il doit répondre proprement quand ça va mal. Ce chapitre montre comment **transformer une exception Java en réponse HTTP claire** — bon code de statut, message structuré en JSON — sans polluer chaque contrôleur avec des `try/catch`. Les outils clés : `@ResponseStatus`, `@ExceptionHandler` et `@ControllerAdvice`.

## À retenir

### Pourquoi gérer les exceptions dans une API REST ?

Par défaut, une exception non gérée dans un contrôleur Spring produit une réponse `500 Internal Server Error` avec une trace technique. C'est un double problème :

- **côté client** : `500` signifie « bug serveur », alors qu'un id introuvable est en réalité une erreur *du client* (`404`) ;
- **côté sécurité** : exposer une stack trace révèle la structure interne de l'application.

Une bonne gestion d'erreurs **traduit chaque situation en code HTTP approprié** et renvoie un corps JSON exploitable par le client.

### Les familles de codes de statut HTTP

| Plage | Signification | Exemples |
|-------|---------------|----------|
| `2xx` | succès | `200 OK`, `201 Created`, `204 No Content` |
| `4xx` | erreur du **client** | `400 Bad Request`, `404 Not Found`, `409 Conflict` |
| `5xx` | erreur du **serveur** | `500 Internal Server Error` |

Règle mentale : si le client peut corriger sa requête (mauvais id, données invalides), c'est du `4xx`. Si c'est un plantage interne imprévu, c'est du `5xx`.

### Créer ses propres exceptions métier

On définit des exceptions explicites qui portent le sens métier :

```java
package com.holberton.api.exception;

public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
```

On préfère hériter de `RuntimeException` (exception *non checked*) pour ne pas être forcé de la déclarer dans chaque signature. Le service la lève naturellement :

```java
public User findById(Long id) {
    return repository.findById(id)
            .orElseThrow(() ->
                new ResourceNotFoundException("User not found with id " + id));
}
```

### Approche 1 — `@ResponseStatus` sur l'exception

La façon la plus simple d'associer un code HTTP à une exception : annoter la classe.

```java
@ResponseStatus(HttpStatus.NOT_FOUND)
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
```

Désormais, dès que cette exception remonte d'un contrôleur, Spring répond automatiquement `404 Not Found`. Simple, mais on ne contrôle pas finement le corps de la réponse.

### Approche 2 — `@ExceptionHandler` local

Dans un contrôleur, une méthode annotée `@ExceptionHandler` intercepte une exception précise et construit la réponse :

```java
@ExceptionHandler(ResourceNotFoundException.class)
public ResponseEntity<String> handleNotFound(ResourceNotFoundException ex) {
    return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
}
```

Limite : ce handler ne vaut que **pour ce contrôleur**. Dupliqué partout, c'est ingérable.

### Approche 3 (recommandée) — `@ControllerAdvice` global

`@ControllerAdvice` (ou `@RestControllerAdvice`) centralise la gestion des erreurs pour **tous les contrôleurs** de l'application. C'est l'approche professionnelle.

```java
package com.holberton.api.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException ex) {
        ErrorResponse body = new ErrorResponse(
                HttpStatus.NOT_FOUND.value(),
                "Not Found",
                ex.getMessage(),
                LocalDateTime.now());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(body);
    }

    @ExceptionHandler(Exception.class) // filet de sécurité
    public ResponseEntity<ErrorResponse> handleGeneric(Exception ex) {
        ErrorResponse body = new ErrorResponse(
                HttpStatus.INTERNAL_SERVER_ERROR.value(),
                "Internal Server Error",
                ex.getMessage(),
                LocalDateTime.now());
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(body);
    }
}
```

`@RestControllerAdvice` = `@ControllerAdvice` + `@ResponseBody` : les objets retournés sont sérialisés en JSON, comme dans un `@RestController`.

### Un corps d'erreur structuré et cohérent

Renvoyer un simple texte est pauvre. On définit un DTO d'erreur uniforme :

```java
public class ErrorResponse {
    private int status;
    private String error;
    private String message;
    private LocalDateTime timestamp;

    public ErrorResponse(int status, String error, String message, LocalDateTime timestamp) {
        this.status = status;
        this.error = error;
        this.message = message;
        this.timestamp = timestamp;
    }
    // getters (nécessaires à Jackson pour la sérialisation JSON)
    public int getStatus() { return status; }
    public String getError() { return error; }
    public String getMessage() { return message; }
    public LocalDateTime getTimestamp() { return timestamp; }
}
```

Résultat côté client :

```json
{
  "status": 404,
  "error": "Not Found",
  "message": "User not found with id 99",
  "timestamp": "2026-08-21T10:15:30"
}
```

### Priorité entre les handlers

Spring choisit le handler dont le type d'exception est **le plus spécifique**. Un `@ExceptionHandler(ResourceNotFoundException.class)` l'emporte sur `@ExceptionHandler(Exception.class)`. C'est pourquoi le handler générique sert de **filet de sécurité** pour tout ce qui n'est pas explicitement traité.

### Valider les entrées : `@Valid` et `400 Bad Request`

Avec `spring-boot-starter-validation`, on valide le `@RequestBody` :

```java
@PostMapping
public ResponseEntity<User> create(@Valid @RequestBody User user) { ... }
```

Une entité annotée `@NotBlank`, `@Email`, `@Size(...)` lève une `MethodArgumentNotValidException` si les contraintes ne sont pas respectées. On l'intercepte dans le `@ControllerAdvice` pour renvoyer `400` avec le détail des champs invalides.

## Commandes & outils

### Dépendance pour la validation

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

### Handler de validation dans le `@ControllerAdvice`

```java
@ExceptionHandler(MethodArgumentNotValidException.class)
public ResponseEntity<Map<String, String>> handleValidation(
        MethodArgumentNotValidException ex) {
    Map<String, String> errors = new HashMap<>();
    ex.getBindingResult().getFieldErrors().forEach(err ->
            errors.put(err.getField(), err.getDefaultMessage()));
    return ResponseEntity.badRequest().body(errors); // 400
}
```

### Tester les erreurs avec `curl`

```bash
# Ressource inexistante -> 404 + corps JSON structuré
curl -i http://localhost:8080/api/users/99

# Corps invalide -> 400 Bad Request
curl -i -X POST http://localhost:8080/api/users \
     -H "Content-Type: application/json" \
     -d '{"name":"","email":"pas-un-email"}'
```

L'option `-i` affiche la ligne de statut HTTP : on vérifie ainsi que le code renvoyé est bien `404` ou `400`, et non `200` ou `500`.

### Lancer l'application

```bash
mvn clean package
mvn spring-boot:run
```

## Règles & style (linter)

- **Nommage des exceptions** : suffixe `Exception` (`ResourceNotFoundException`), dans un package dédié `exception`. Le handler global s'appelle par convention `GlobalExceptionHandler` ou `RestExceptionHandler`.
- **Un seul `@ControllerAdvice` global** de préférence, pour éviter les conflits de priorité entre handlers.
- **Ne jamais avaler une exception en silence** : soit on la traduit en réponse HTTP, soit on la loggue. Un `catch` vide est proscrit.
- **Checkstyle / Google Java Style** : indentation 2 espaces, ligne ≤ 100, imports triés sans wildcard, `@Override` explicite. Vérification :

```bash
mvn checkstyle:check
```

- **Structure de packages Spring** :

```
com.holberton.api
├── ApiApplication.java
├── controller/
├── service/
├── model/
├── repository/
└── exception/   (exceptions métier + @ControllerAdvice)
```

## En pratique

- **Piège n°1 — tout finit en 500** : c'est le signe qu'aucun handler ne couvre l'exception levée. Ajoutez un `@ExceptionHandler` ciblé ou le filet `Exception.class`.
- **Piège n°2 — `@ControllerAdvice` non détecté** : il doit être dans le scope du `@ComponentScan`, donc sous le package racine.
- **Piège n°3 — corps d'erreur vide** : avec `@ControllerAdvice` (sans `@ResponseBody`), l'objet n'est pas sérialisé. Utilisez `@RestControllerAdvice` ou annotez la méthode avec `@ResponseBody`.
- **Piège n°4 — `@Valid` ignoré** : sans `spring-boot-starter-validation`, les annotations `@NotBlank` & co. ne sont pas appliquées.
- **Piège n°5 — exposer la stack trace** : ne jamais renvoyer `ex.printStackTrace()` ou la trace complète au client ; loggez côté serveur, renvoyez un message maîtrisé.
- **Contrainte Holberton** : renvoyer les bons codes HTTP (`404` pour introuvable, `400` pour invalide), un corps JSON structuré, et centraliser la logique dans un `@ControllerAdvice`.

## Ressources

- [Spring — Web MVC Exception Handling](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-exceptionhandler.html)
- [Spring Blog — Error Handling for REST with Spring](https://spring.io/blog/2013/11/01/exception-handling-in-spring-mvc)
- [Baeldung — Error Handling for REST with Spring](https://www.baeldung.com/exception-handling-for-rest-with-spring)
- [MDN — HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
