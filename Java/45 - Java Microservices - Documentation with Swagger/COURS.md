# Cours — Java Microservices : Documentation with Swagger

Ce chapitre porte sur la **documentation d'API REST** avec **Swagger / OpenAPI**. On y voit comment décrire automatiquement les endpoints d'un microservice Spring Boot grâce à **springdoc-openapi**, comment enrichir cette description avec les annotations `@Operation`, `@ApiResponse`, `@Schema`, et comment explorer/tester l'API dans **Swagger UI**. Objectif : une documentation toujours synchronisée avec le code, lisible par les humains comme par les machines.

## À retenir

### OpenAPI vs Swagger
Il faut distinguer deux notions souvent confondues :

| Terme | Ce que c'est |
|-------|--------------|
| **OpenAPI** | La **spécification** : un format standard (JSON/YAML) qui décrit une API REST (endpoints, paramètres, schémas, réponses). Anciennement appelé « Swagger Specification ». |
| **Swagger** | Un ensemble d'**outils** autour d'OpenAPI (Swagger UI, Swagger Editor, Codegen). |
| **springdoc-openapi** | La bibliothèque qui, dans un projet Spring Boot, **génère automatiquement** le document OpenAPI depuis le code et sert Swagger UI. |

L'idée forte : au lieu d'écrire la doc à la main (et de la laisser diverger du code), on la **génère depuis le code**. Le contrat reste vivant.

### Pourquoi documenter une API ?
Un microservice est consommé par d'autres équipes/services. Sans documentation claire, chaque intégration devient de la devinette : quels endpoints ? quels paramètres ? quel format de réponse ? quels codes d'erreur ? Une doc OpenAPI répond à tout ça de façon **standardisée et interactive** : Swagger UI permet même d'essayer les endpoints depuis le navigateur.

### springdoc-openapi : la génération automatique
Il suffit d'ajouter la dépendance `springdoc-openapi-starter-webmvc-ui`. La bibliothèque scanne les `@RestController`, `@RequestMapping`, `@GetMapping`, les DTO, les validations (`@NotNull`, `@Size`)… et produit :
- le document OpenAPI en JSON sur `/v3/api-docs`,
- une interface web interactive **Swagger UI** sur `/swagger-ui.html`.

Aucune annotation supplémentaire n'est *obligatoire* : la doc de base est déduite du code. Les annotations servent à **enrichir** la description.

### Les annotations d'enrichissement
Elles viennent du package `io.swagger.v3.oas.annotations`.

| Annotation | Rôle |
|------------|------|
| `@Tag` | Regroupe les endpoints d'un controller sous un thème |
| `@Operation` | Décrit un endpoint (summary, description) |
| `@ApiResponse` / `@ApiResponses` | Décrit une réponse possible (code + signification) |
| `@Parameter` | Décrit un paramètre (rôle, exemple, requis) |
| `@Schema` | Décrit un champ de DTO (description, exemple, contraintes) |
| `@RequestBody` (swagger) | Décrit le corps de requête attendu |

```java
@RestController
@RequestMapping("/users")
@Tag(name = "Users", description = "Operations for managing users")
public class UserController {

    @Operation(
        summary = "Get a user by id",
        description = "Returns a single user identified by its numeric id")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "User found",
            content = @Content(schema = @Schema(implementation = User.class))),
        @ApiResponse(responseCode = "404", description = "User not found",
            content = @Content)
    })
    @GetMapping("/{id}")
    public User getUser(
        @Parameter(description = "Id of the user to retrieve", example = "1")
        @PathVariable long id) {
        return userService.getUser(id);
    }
}
```

### Documenter les DTO avec @Schema
`@Schema` sur les champs d'un DTO produit une doc de modèle précise : description, exemple, si le champ est requis. Swagger UI affiche alors un exemple de payload prêt à l'emploi.

```java
public class User {

    @Schema(description = "Unique identifier", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;

    @Schema(description = "Full name of the user", example = "Alice Martin", requiredMode = Schema.RequiredMode.REQUIRED)
    private String name;

    // getters / setters
}
```

### Métadonnées globales de l'API
On personnalise le titre, la version, le contact via un bean `OpenAPI` ou l'annotation `@OpenAPIDefinition`.

```java
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI apiInfo() {
        return new OpenAPI().info(new Info()
            .title("User Service API")
            .version("1.0.0")
            .description("Microservice managing users"));
    }
}
```

## Commandes & outils

### Dépendance Maven (Spring Boot 3, Spring 6)
Un seul starter suffit — il embarque l'intégration OpenAPI **et** Swagger UI.

```xml
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>2.6.0</version>
</dependency>
```

> Pour Spring Boot 2.x (Java EE / `javax`), utiliser plutôt `springdoc-openapi-ui` (branche 1.x). Le starter ci-dessus vise Spring Boot 3.x (`jakarta`).

### Démarrer et accéder à la doc
```bash
mvn spring-boot:run     # démarre l'application (port 8080 par défaut)
```

Une fois l'application lancée :

| URL | Contenu |
|-----|---------|
| `http://localhost:8080/swagger-ui.html` | Interface Swagger UI interactive |
| `http://localhost:8080/v3/api-docs` | Document OpenAPI au format JSON |
| `http://localhost:8080/v3/api-docs.yaml` | Le même document en YAML |

Dans Swagger UI, chaque endpoint peut être déplié, rempli et exécuté (« Try it out ») : la requête HTTP réelle part vers l'API et la réponse s'affiche.

### Configuration via application.properties
```properties
# Changer le chemin de Swagger UI
springdoc.swagger-ui.path=/swagger-ui.html
# Changer le chemin du document JSON
springdoc.api-docs.path=/v3/api-docs
# Trier les endpoints par méthode HTTP
springdoc.swagger-ui.operationsSorter=method
# Désactiver la doc en production si besoin
springdoc.api-docs.enabled=true
```

### Générer un fichier statique
Le JSON `/v3/api-docs` peut être exporté et versionné, ou passé à **swagger-codegen** / **openapi-generator** pour générer des clients dans d'autres langages :
```bash
curl http://localhost:8080/v3/api-docs -o openapi.json
```

## Règles & style (linter)

Le projet suit les conventions Java standard et le **Google Java Style**, vérifié avec **Checkstyle**.

- **Nommage** : controllers en `PascalCase` suffixés `Controller`, méthodes en `camelCase`.
- **Annotations lisibles** : place chaque annotation sur sa propre ligne, garde un ordre cohérent (mapping Spring puis annotations Swagger).
- **Descriptions en anglais**, concises et exactes : la doc générée doit rester professionnelle et à jour avec le code.
- Indentation cohérente (100 caractères max pour le style Google), pas de tabulations.

Lancer le linter et le build :
```bash
mvn checkstyle:check     # style (google_checks.xml)
mvn clean package        # compile, teste et empaquette le jar
```

## En pratique

- **La doc suit le code.** Ne décris pas dans `@Operation` un comportement que le code ne fait pas : une doc fausse est pire que pas de doc. Mets à jour les deux ensemble.
- **`content = @Content` vide** sur une `@ApiResponse` (ex. 404, 204) indique explicitement « pas de corps », ce qui évite que Swagger suppose un schéma.
- **Piège des versions :** `springdoc-openapi-ui` (1.x) est pour Spring Boot 2 ; `springdoc-openapi-starter-webmvc-ui` (2.x) pour Spring Boot 3. Mélanger les deux casse le démarrage.
- **Swagger UI absent ?** Vérifie que la dépendance `...-ui` est bien présente (pas seulement `...-api`) et que l'URL est `/swagger-ui.html` (redirige vers `/swagger-ui/index.html`).
- **Sécurité :** en production, on protège ou désactive souvent Swagger UI (`springdoc.swagger-ui.enabled=false`) pour ne pas exposer la surface d'API publiquement.
- **Ne sur-annote pas.** springdoc déduit déjà beaucoup du code (types, validations). N'ajoute des annotations que là où elles apportent une info que le code ne dit pas.
- Contrainte Holberton : respecte les noms de fichiers, la structure Maven et les signatures imposées par l'énoncé ; garde la config OpenAPI dans une classe `@Configuration` dédiée.

## Ressources

- [Projet Holberton #3292](https://intranet.hbtn.io/projects/3292)
- [springdoc-openapi — Documentation officielle](https://springdoc.org/)
- [OpenAPI Specification](https://swagger.io/specification/)
- [Swagger UI](https://swagger.io/tools/swagger-ui/)
- [Baeldung — Documenting a Spring REST API With OpenAPI 3](https://www.baeldung.com/spring-rest-openapi-documentation)
- [swagger-core Annotations (io.swagger.v3.oas.annotations)](https://github.com/swagger-api/swagger-core/wiki/Swagger-2.X---Annotations)
