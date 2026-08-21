# Cours — Microservices in Java : Spring Data JPA + H2 Database

Ce chapitre branche Spring Data JPA sur une **vraie base de données** : **H2**, une base relationnelle légère écrite en Java, capable de tourner **en mémoire**. C'est l'outil idéal pour développer et tester un microservice sans installer MySQL ou PostgreSQL : la base démarre avec l'application et fournit une console web pour inspecter les données.

## À retenir

### Pourquoi H2 ?

H2 est une base SQL **embarquée** (*embedded*) : pas de serveur externe, pas d'installation. On distingue deux modes :

| Mode | URL JDBC | Persistance |
|------|----------|-------------|
| **En mémoire** (*in-memory*) | `jdbc:h2:mem:testdb` | données perdues à l'arrêt |
| **Sur fichier** (*file*) | `jdbc:h2:file:./data/demo` | données conservées sur disque |

Le mode **in-memory** est parfait pour les tests d'intégration et l'apprentissage : chaque démarrage repart d'une base propre. Le mode **file** sert quand on veut conserver les données entre deux exécutions.

H2 comprend le dialecte SQL standard et imite ceux de MySQL/PostgreSQL : on peut développer sur H2 puis basculer en production sur une base « lourde » en ne changeant que la configuration.

### La chaîne complète du microservice

Ce chapitre assemble toutes les pièces vues jusqu'ici :

```
Client HTTP ──▶ @RestController ──▶ @Service ──▶ JpaRepository ──▶ Hibernate ──▶ H2
   (curl)         (REST)            (logique)     (Spring Data)     (ORM/SQL)   (base)
```

L'intérêt de H2 : il rend cette chaîne **exécutable et testable de bout en bout** sur un simple poste de développement.

### Le fichier `application.properties`

C'est le fichier central de configuration Spring Boot, dans `src/main/resources/`. Il pilote la connexion à la base, Hibernate, et la console H2 :

```properties
# --- Source de données H2 (in-memory) ---
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# --- Dialecte Hibernate ---
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# --- Console web H2 ---
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console
```

Explication ligne par ligne :

| Propriété | Rôle |
|-----------|------|
| `spring.datasource.url` | URL JDBC : ici base mémoire nommée `testdb` |
| `spring.datasource.username/password` | identifiants (H2 : `sa` / vide par défaut) |
| `spring.jpa.database-platform` | dialecte SQL qu'Hibernate doit générer |
| `spring.jpa.hibernate.ddl-auto` | stratégie de schéma (`update`, `create-drop`…) |
| `spring.jpa.show-sql` | affiche le SQL exécuté dans la console |
| `spring.h2.console.enabled` | active la console web d'inspection |
| `spring.h2.console.path` | URL d'accès à cette console |

### La console H2

Une fois `spring.h2.console.enabled=true`, on accède à `http://localhost:8080/h2-console`. Il faut y saisir **la même URL JDBC** que dans `application.properties` (`jdbc:h2:mem:testdb`), sinon on se connecte à une base vide différente. La console permet d'exécuter des requêtes SQL et de vérifier visuellement les tables créées par Hibernate.

### Charger des données au démarrage : `data.sql` et `schema.sql`

Spring Boot exécute automatiquement, s'ils sont présents dans `src/main/resources/` :

- `schema.sql` : instructions DDL (`CREATE TABLE`) ;
- `data.sql` : instructions DML (`INSERT`) pour peupler la base.

```sql
-- src/main/resources/data.sql
INSERT INTO users (name, email) VALUES ('Ada Lovelace', 'ada@example.com');
INSERT INTO users (name, email) VALUES ('Alan Turing', 'alan@example.com');
```

**Attention à l'ordre** : quand Hibernate génère lui-même le schéma (`ddl-auto`), il faut s'assurer que le schéma existe avant l'exécution de `data.sql`. En pratique :

```properties
spring.jpa.defer-datasource-initialization=true
```

Cette propriété diffère l'exécution de `data.sql` après la création du schéma par Hibernate.

### Le cycle des données en in-memory

Comme la base disparaît à l'arrêt, `data.sql` est **rejoué à chaque démarrage** : on retrouve toujours le même jeu de données initial. C'est une propriété désirable pour des tests reproductibles, mais il faut en avoir conscience — aucune donnée créée via l'API ne survit au redémarrage en mode `mem`.

## Commandes & outils

### Dépendances Maven

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
<dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency>
```

### Lancer l'application

```bash
mvn clean package
mvn spring-boot:run
```

Au démarrage, la console affiche le `CREATE TABLE` généré par Hibernate (grâce à `show-sql=true`) puis, le cas échéant, l'exécution de `data.sql`.

### Tester le microservice de bout en bout

```bash
# Créer un enregistrement (persisté dans H2)
curl -X POST http://localhost:8080/api/users \
     -H "Content-Type: application/json" \
     -d '{"name":"Grace Hopper","email":"grace@example.com"}'

# Relire toute la table
curl http://localhost:8080/api/users

# Relire par id
curl -i http://localhost:8080/api/users/1
```

### Contrôleur complet branché sur le repository

```java
@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository repository;

    public UserController(UserRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<User> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<User> create(@RequestBody User user) {
        User saved = repository.save(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
```

## Règles & style (linter)

- **Emplacement de la config** : `application.properties` (ou `application.yml`) toujours dans `src/main/resources/`. Ne jamais mettre d'identifiants de production en dur — pour H2 en dev, `sa`/vide est acceptable.
- **Scope des dépendances** : le pilote H2 est en `runtime` (pas nécessaire à la compilation).
- **Structure de packages Spring** : `controller`, `service`, `model`, `repository` sous le package racine contenant `@SpringBootApplication`.
- **Checkstyle / Google Java Style** : indentation 2 espaces, ligne ≤ 100 caractères, imports triés, accolades systématiques. Lancer :

```bash
mvn checkstyle:check
```

- **Build reproductible** via `mvn clean package`. Le `.jar` produit dans `target/` embarque H2 et le serveur : il est autonome.

## En pratique

- **Piège n°1 — console H2 vide** : vous vous êtes connecté à une mauvaise base. Vérifiez que le champ *JDBC URL* de la console vaut exactement `jdbc:h2:mem:testdb`.
- **Piège n°2 — `data.sql` échoue** avec `Table not found` : ajoutez `spring.jpa.defer-datasource-initialization=true` pour que le schéma soit créé avant les `INSERT`.
- **Piège n°3 — données perdues** : c'est normal en mode `mem`. Passez en `jdbc:h2:file:./data/demo` pour conserver les données sur disque.
- **Piège n°4 — mauvais dialecte** : depuis les versions récentes de Spring Boot, Hibernate détecte souvent le dialecte automatiquement ; forcer `H2Dialect` uniquement si nécessaire.
- **Piège n°5 — console non accessible** : sur les versions Spring Security, il faut autoriser explicitement `/h2-console/**`. En projet sans sécurité, `spring.h2.console.enabled=true` suffit.
- **Contrainte Holberton** : livrer un `application.properties` fonctionnel, une entité mappée correctement, et démontrer le CRUD via `curl` + la console H2.

## Ressources

- [Spring Boot — Working with SQL Databases](https://docs.spring.io/spring-boot/docs/current/reference/htmlsingle/#data.sql)
- [H2 Database Engine — Documentation](https://www.h2database.com/html/main.html)
- [Spring Data JPA — Reference Documentation](https://docs.spring.io/spring-data/jpa/reference/jpa.html)
- [Baeldung — Spring Boot with H2 Database](https://www.baeldung.com/spring-boot-h2-database)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
