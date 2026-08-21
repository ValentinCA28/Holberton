# Cours — Microservices in Java : Introduction to Spring Data JPA

Après avoir exposé une API REST, il faut **persister les données** dans une base relationnelle. Ce chapitre introduit **Spring Data JPA** : une couche d'abstraction qui supprime le code répétitif d'accès aux données. On y apprend à mapper une classe Java sur une table (`@Entity`) et à obtenir des opérations CRUD complètes en déclarant… une simple interface (`JpaRepository`).

## À retenir

### JPA, Hibernate, Spring Data JPA : qui fait quoi ?

Ces trois noms se croisent constamment ; il faut les distinguer :

| Élément | Nature | Rôle |
|---------|--------|------|
| **JPA** | *spécification* (interface standard Java) | définit le vocabulaire de l'ORM : `@Entity`, `EntityManager`, JPQL |
| **Hibernate** | *implémentation* de JPA | fait réellement le travail : génère le SQL, gère le cache, le cycle de vie |
| **Spring Data JPA** | *couche Spring au-dessus de JPA* | génère automatiquement les repositories, évite d'écrire l'`EntityManager` à la main |

Analogie : JPA est la **prise électrique normalisée**, Hibernate le **fournisseur d'électricité**, Spring Data JPA la **multiprise pratique** qui vous évite de câbler vous-même.

### Qu'est-ce qu'un ORM ?

Un **ORM** (*Object-Relational Mapping*) fait le pont entre deux mondes qui ne parlent pas la même langue :

- le monde **objet** : des classes, des instances, des références ;
- le monde **relationnel** : des tables, des lignes, des clés étrangères.

L'ORM traduit automatiquement `user.setName("Ada")` + `save()` en `UPDATE users SET name = 'Ada' WHERE id = ...`. On manipule des objets Java, le SQL est généré pour nous.

### `@Entity` : mapper une classe sur une table

```java
package com.holberton.api.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(unique = true)
    private String email;

    // Constructeur sans argument OBLIGATOIRE pour JPA
    public User() {
    }

    public User(String name, String email) {
        this.name = name;
        this.email = email;
    }

    // getters / setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}
```

Décryptage des annotations :

| Annotation | Effet |
|------------|-------|
| `@Entity` | la classe devient une table gérée par JPA |
| `@Table(name = "users")` | nom explicite de la table (sinon = nom de la classe) |
| `@Id` | désigne la clé primaire |
| `@GeneratedValue(strategy = IDENTITY)` | l'id est auto-incrémenté par la base |
| `@Column(...)` | contraintes de colonne (`nullable`, `unique`, `length`) |

**Règle absolue** : une entité JPA doit avoir un **constructeur public/protégé sans argument**. Hibernate en a besoin pour instancier l'objet par réflexion avant de remplir ses champs.

### Les stratégies de génération d'`@Id`

| Stratégie | Comportement |
|-----------|--------------|
| `IDENTITY` | délègue à l'auto-increment de la base (MySQL, H2) — le plus courant |
| `SEQUENCE` | utilise une séquence SQL (PostgreSQL, Oracle) |
| `AUTO` | Hibernate choisit selon la base |

### `JpaRepository` : le CRUD offert gratuitement

C'est le cœur de Spring Data JPA. On déclare une **interface** — pas de classe, pas d'implémentation à écrire :

```java
package com.holberton.api.repository;

import com.holberton.api.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
}
```

`JpaRepository<User, Long>` : le premier type est l'**entité** gérée, le second le type de sa **clé primaire**. En héritant, on obtient automatiquement, entre autres :

| Méthode héritée | Effet |
|-----------------|-------|
| `save(entity)` | insère ou met à jour |
| `findById(id)` | renvoie un `Optional<User>` |
| `findAll()` | renvoie tous les enregistrements |
| `existsById(id)` | booléen |
| `count()` | nombre de lignes |
| `deleteById(id)` | supprime |

Spring **génère l'implémentation au démarrage** par proxy dynamique : c'est pourquoi une interface vide suffit.

### Les hiérarchies de repository

`JpaRepository` étend `PagingAndSortingRepository`, qui étend `CrudRepository`, qui étend `Repository`. On choisit le niveau selon les besoins :

- `CrudRepository` : opérations CRUD de base ;
- `PagingAndSortingRepository` : ajoute pagination et tri ;
- `JpaRepository` : ajoute les fonctions JPA (`flush`, `saveAll`, `findAll` renvoyant une `List`…). C'est le choix par défaut.

### Les *derived query methods*

On peut créer des requêtes **rien qu'en nommant une méthode** selon une convention. Spring analyse le nom et génère le SQL :

```java
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);        // WHERE email = ?
    List<User> findByNameContaining(String part);    // WHERE name LIKE %?%
    List<User> findByNameOrderByIdDesc(String name); // + ORDER BY id DESC
    boolean existsByEmail(String email);
}
```

Le préfixe (`findBy`, `existsBy`, `countBy`, `deleteBy`) définit l'action, le reste (`Email`, `NameContaining`) le critère. Pour les cas complexes, on écrit une requête explicite avec `@Query`.

### Le rôle de `@Service` entre contrôleur et repository

La bonne architecture en couches sépare les responsabilités :

```
Controller  --->  Service  --->  Repository  --->  Base de données
 (HTTP)          (logique)       (accès data)
```

```java
@Service
public class UserService {
    private final UserRepository repository;

    public UserService(UserRepository repository) { // injection par constructeur
        this.repository = repository;
    }

    public User create(User user) {
        return repository.save(user);
    }

    public Optional<User> findById(Long id) {
        return repository.findById(id);
    }
}
```

L'**injection par constructeur** (recommandée) rend la dépendance obligatoire et facilite les tests.

## Commandes & outils

### Dépendances Maven (`pom.xml`)

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<!-- un pilote de base est nécessaire : ici H2 pour tester -->
<dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency>
```

`spring-boot-starter-data-jpa` embarque Hibernate, l'API JPA et Spring Data JPA d'un seul coup.

### Configuration minimale (`application.properties`)

```properties
# Voir le SQL généré dans la console (précieux pour apprendre)
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Créer/mettre à jour le schéma à partir des entités
spring.jpa.hibernate.ddl-auto=update
```

`spring.jpa.hibernate.ddl-auto` pilote la génération du schéma :

| Valeur | Effet |
|--------|-------|
| `none` | ne touche pas au schéma |
| `update` | ajoute les colonnes manquantes, sans supprimer |
| `create` | recrée le schéma à chaque démarrage |
| `create-drop` | recrée au démarrage, supprime à l'arrêt (idéal pour les tests) |

### Lancer et observer

```bash
mvn spring-boot:run
```

Avec `show-sql=true`, chaque appel à `save()` ou `findAll()` affiche le SQL correspondant dans la console — le meilleur moyen de comprendre ce que fait l'ORM.

## Règles & style (linter)

- **Nommage des repositories** : `<Entité>Repository` (`UserRepository`), placés dans un package `repository`. Les entités dans `model` ou `entity`.
- **Injection par constructeur** plutôt que `@Autowired` sur un champ : c'est la recommandation officielle Spring, testable et immuable (`final`).
- **Checkstyle / Google Java Style** : indentation 2 espaces, imports ordonnés, un membre par ligne, `@Override` explicite. Vérification :

```bash
mvn checkstyle:check
```

- **Structure de packages Spring** attendue :

```
com.holberton.api
├── ApiApplication.java
├── controller/
├── service/
├── model/        (les @Entity)
└── repository/   (les interfaces JpaRepository)
```

- **Build** : toujours via `mvn` (`mvn clean package`), le `pom.xml` faisant foi pour les dépendances.

## En pratique

- **Piège n°1 — constructeur manquant** : `No default constructor for entity`. Toute `@Entity` doit avoir un constructeur sans argument.
- **Piège n°2 — oublier `@Id`** : sans clé primaire, Hibernate refuse de créer l'entité au démarrage.
- **Piège n°3 — nommer une derived method avec une faute** : `findByEmial(...)` déclenche une erreur au démarrage car Spring ne trouve pas le champ `emial`. Le nom doit correspondre exactement au champ de l'entité.
- **Piège n°4 — `save()` sur une entité avec id déjà présent** fait un `UPDATE`, pas un `INSERT`. Pour créer, laissez l'id à `null` avec `GenerationType.IDENTITY`.
- **Piège n°5 — `findById` renvoie un `Optional`** : ne jamais faire `.get()` sans vérifier la présence ; préférer `.orElseThrow(...)` ou `.map(...)`.
- **Contrainte Holberton** : respecter les noms d'entités et de champs imposés, fournir getters/setters, et livrer un `pom.xml` avec `spring-boot-starter-data-jpa`.

## Ressources

- [Spring Data JPA — Reference Documentation](https://docs.spring.io/spring-data/jpa/reference/jpa.html)
- [Accessing Data with JPA (guide officiel Spring)](https://spring.io/guides/gs/accessing-data-jpa/)
- [Jakarta Persistence (JPA) Specification](https://jakarta.ee/specifications/persistence/)
- [Query Methods — dérivation par le nom](https://docs.spring.io/spring-data/jpa/reference/repositories/query-methods-details.html)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
