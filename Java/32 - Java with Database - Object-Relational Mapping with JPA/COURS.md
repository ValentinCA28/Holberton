# Cours — Java with Database: Object-Relational Mapping with JPA

Ce chapitre approfondit le **mapping** : comment contrôler finement la correspondance classe↔table (`@Table`, `@Column`), comment traduire les **relations** entre entités (`@OneToMany`, `@ManyToOne`, `@ManyToMany`, `@OneToOne`), comment gérer le **chargement** (LAZY/EAGER) et la **cascade**, et comment interroger la base avec **JPQL**.

## À retenir

### Contrôler le mapping : `@Table` et `@Column`

Par défaut, JPA déduit le nom de la table du nom de la classe et le nom de la colonne du nom du champ. On surcharge cela quand la base impose ses propres noms :

- `@Table(name = "employees")` : nom de table explicite.
- `@Column(name = "full_name", nullable = false, length = 100, unique = true)` : nom, contraintes NOT NULL, taille, unicité.
- `@Transient` : ce champ n'est **pas** persisté (calculé, temporaire).
- `@Enumerated(EnumType.STRING)` : stocke un enum par son nom (recommandé) plutôt que par son ordinal.
- `@Temporal` / les types `java.time` (`LocalDate`, `LocalDateTime`) pour les dates.

```java
@Entity
@Table(name = "employees")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 100)
    private String name;

    @Enumerated(EnumType.STRING)
    private Status status;

    @Transient
    private int ageCache;   // non persisté

    public Employee() { }
}
```

### Les relations : le cœur de l'ORM

En base, les liens entre tables se font par **clés étrangères** (foreign keys). En objet, ce sont des **références** entre classes. JPA fait le pont via quatre annotations. La question à se poser : **combien d'un côté, combien de l'autre ?**

| Annotation | Signification | Exemple |
|---|---|---|
| `@OneToOne` | Un-à-un | Un `User` a un `Passport` |
| `@ManyToOne` | Plusieurs-à-un | Plusieurs `Employee` dans un `Department` |
| `@OneToMany` | Un-à-plusieurs | Un `Department` a plusieurs `Employee` |
| `@ManyToMany` | Plusieurs-à-plusieurs | Un `Student` suit plusieurs `Course`, et inversement |

### Côté propriétaire (owning side) et `mappedBy`

Concept **crucial** et source d'erreurs. Dans une relation bidirectionnelle, **un seul côté possède réellement la clé étrangère** : c'est le **côté propriétaire** (owning side). L'autre côté est le **côté inverse**, marqué par `mappedBy`.

- Le côté propriétaire est celui qui porte la colonne FK. Pour un `@ManyToOne`/`@OneToMany`, c'est **toujours le côté `@ManyToOne`** (celui du « plusieurs », car c'est lui qui porte la FK).
- `mappedBy = "department"` sur le `@OneToMany` dit : « je ne gère pas la FK, c'est le champ `department` de l'autre entité qui la gère ». Sans `mappedBy`, JPA croit à **deux relations distinctes** et crée une table de jointure superflue.

```java
@Entity
public class Department {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Côté INVERSE : pas de FK ici, déléguée au champ "department"
    @OneToMany(mappedBy = "department", cascade = CascadeType.ALL,
               orphanRemoval = true)
    private List<Employee> employees = new ArrayList<>();

    public Department() { }
}

@Entity
public class Employee {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Côté PROPRIÉTAIRE : porte la colonne FK department_id
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id")
    private Department department;

    public Employee() { }
}
```

- `@JoinColumn(name = "department_id")` nomme explicitement la colonne FK côté propriétaire.

**Piège de la synchronisation bidirectionnelle** : c'est à toi de tenir les deux côtés cohérents en mémoire. Ajouter un employé à `department.getEmployees()` ne met **pas** à jour `employee.department` automatiquement. On écrit souvent des méthodes utilitaires :

```java
public void addEmployee(Employee e) {
    employees.add(e);
    e.setDepartment(this);   // synchronise les deux côtés
}
```

### `@ManyToMany` et la table de jointure

Une relation plusieurs-à-plusieurs se traduit en base par une **table de jointure** (join table) intermédiaire. JPA la génère avec `@JoinTable` :

```java
@Entity
public class Student {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToMany
    @JoinTable(
        name = "student_course",
        joinColumns = @JoinColumn(name = "student_id"),
        inverseJoinColumns = @JoinColumn(name = "course_id"))
    private Set<Course> courses = new HashSet<>();
}

@Entity
public class Course {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToMany(mappedBy = "courses")   // côté inverse
    private Set<Student> students = new HashSet<>();
}
```

### Fetch : LAZY vs EAGER

Le **fetch type** décide **quand** les entités liées sont chargées depuis la base.

- **EAGER** : chargé immédiatement, en même temps que l'entité parente (JOIN ou requête supplémentaire).
- **LAZY** : chargé **à la demande**, seulement quand on accède réellement à la relation (via un proxy).

| | Défaut | Recommandation |
|---|---|---|
| `@ManyToOne`, `@OneToOne` | **EAGER** | Souvent laisser en LAZY explicitement |
| `@OneToMany`, `@ManyToMany` | **LAZY** | Garder LAZY |

**Règle d'or : préférer LAZY par défaut.** EAGER sur des collections charge potentiellement toute la base d'un coup. Mais LAZY expose au piège suivant.

### `LazyInitializationException` et le problème N+1

Deux pièges célèbres liés au fetch :

1. **`LazyInitializationException`** : si tu accèdes à une relation LAZY **après** la fermeture de l'`EntityManager` (contexte détaché), le proxy ne peut plus charger les données → exception. Solution : charger dans la transaction, ou utiliser un `JOIN FETCH`.

2. **Problème N+1** : charger N départements, puis pour chacun accéder à ses employés déclenche **1 + N requêtes** (une par département). C'est un tueur de performance. Solution : `JOIN FETCH` en JPQL pour tout charger en une requête.

### Cascade et orphanRemoval

Le **cascade** propage une opération du parent vers ses enfants :

| CascadeType | Effet |
|---|---|
| `PERSIST` | persister le parent persiste les enfants |
| `MERGE` | merge propagé |
| `REMOVE` | supprimer le parent supprime les enfants |
| `ALL` | toutes les opérations |

`orphanRemoval = true` : si un enfant est **retiré de la collection** du parent, il est supprimé de la base (devenu « orphelin »). Différent de `REMOVE` qui ne s'applique qu'à la suppression du parent.

### JPQL : interroger des objets, pas des tables

**JPQL (Jakarta Persistence Query Language)** ressemble à SQL mais opère sur les **entités et leurs attributs**, pas sur les tables et colonnes. `SELECT e FROM Employee e` renvoie des objets `Employee`, pas des lignes.

```java
// Toutes les entités
List<Employee> all = em.createQuery(
        "SELECT e FROM Employee e", Employee.class).getResultList();

// Avec un paramètre nommé (protège des injections)
List<Employee> byName = em.createQuery(
        "SELECT e FROM Employee e WHERE e.name = :n", Employee.class)
        .setParameter("n", "Alice")
        .getResultList();

// JOIN FETCH : évite le problème N+1, charge les employés en une requête
List<Department> depts = em.createQuery(
        "SELECT DISTINCT d FROM Department d JOIN FETCH d.employees",
        Department.class).getResultList();

// Agrégat
Long count = em.createQuery(
        "SELECT COUNT(e) FROM Employee e", Long.class).getSingleResult();
```

## Commandes & outils

### Les opérations de l'`EntityManager`

| Méthode | Rôle | SQL généré |
|---|---|---|
| `persist(e)` | Nouvelle entité (transient → managed) | `INSERT` |
| `find(Class, id)` | Charger par clé primaire | `SELECT` |
| `merge(e)` | Réattacher/mettre à jour une entité détachée | `UPDATE`/`INSERT` |
| `remove(e)` | Supprimer (doit être managed) | `DELETE` |
| `createQuery(jpql)` | Requête JPQL | selon la requête |
| `refresh(e)` | Recharger depuis la base | `SELECT` |

`persist` vs `merge` : `persist` attend une entité **nouvelle** et rattache l'instance passée ; `merge` copie l'état d'une entité **détachée** dans une instance managée et **renvoie** cette dernière (l'originale reste détachée) — récupère toujours le retour : `e = em.merge(e);`.

### Un exemple complet

```java
EntityManagerFactory emf = Persistence.createEntityManagerFactory("my-pu");
EntityManager em = emf.createEntityManager();

try {
    em.getTransaction().begin();

    Department dept = new Department("Engineering");
    Employee alice = new Employee("Alice");
    dept.addEmployee(alice);   // synchronise les deux côtés

    em.persist(dept);          // cascade PERSIST → alice persistée aussi
    em.getTransaction().commit();

    // Lecture avec JOIN FETCH (pas de N+1, pas de LazyInit)
    List<Department> depts = em.createQuery(
            "SELECT DISTINCT d FROM Department d JOIN FETCH d.employees",
            Department.class).getResultList();
    for (Department d : depts) {
        System.out.println(d.getName() + " : " + d.getEmployees().size());
    }
} finally {
    em.close();
    emf.close();
}
```

### Maven

```bash
mvn clean compile
mvn exec:java -Dexec.mainClass=com.holberton.Main
mvn package
```

Dépendances identiques au chapitre précédent : `hibernate-core` + le driver JDBC (`mysql-connector-j` ou `postgresql`).

## Règles & style (linter)

- **Checkstyle** (Google Java Style ou config Holberton fournie) : indentation, accolades, longueur de ligne, Javadoc, nommage.

```bash
mvn checkstyle:check
java -jar checkstyle-10.x-all.jar -c google_checks.xml *.java
```

- **Nommage** : classes `PascalCase`, champs/méthodes `camelCase`, constantes `UPPER_SNAKE_CASE`.
- **Un fichier `.java` par classe publique**, nommé comme la classe.
- **`package`** : ne le déclare que si l'énoncé le permet ; certaines tâches Holberton l'interdisent (default package).
- **Getters/setters** et **`equals`/`hashCode`** : pour les entités, base `equals`/`hashCode` sur une clé métier stable, **pas** sur l'id généré (null tant que non persisté). Ne pas inclure les collections liées dans `toString`/`equals` (risque de `LazyInitializationException` ou de récursion infinie).
- Code, noms, commentaires en **anglais**.

## En pratique

- **`mappedBy` du bon côté** : sur le côté **inverse** uniquement (le `@OneToMany` d'une relation `@ManyToOne`/`@OneToMany`). Le placer côté propriétaire casse le mapping.
- **Initialise tes collections** : `private List<Employee> employees = new ArrayList<>();` pour éviter les `NullPointerException`.
- **Synchronise les deux côtés** d'une relation bidirectionnelle avec des méthodes utilitaires (`addEmployee`), sinon l'état mémoire est incohérent.
- **LAZY par défaut**, et charge explicitement avec `JOIN FETCH` quand tu sais avoir besoin de la relation. Ne remets pas EAGER partout pour « éviter les erreurs » — tu ruinerais les performances.
- **`LazyInitializationException`** : accède aux relations LAZY **avant** de fermer l'`EntityManager`, ou utilise `JOIN FETCH`.
- **`merge` renvoie une nouvelle instance** : récupère toujours la valeur de retour, ne continue pas avec l'objet détaché.
- **`@ManyToMany` avec `Set`** plutôt que `List` (évite les doublons et de meilleurs performances de suppression).
- **Vérifie le SQL généré** avec `hibernate.show_sql=true` : le meilleur moyen de repérer un N+1 ou un mapping erroné.

## Ressources

- [Jakarta Persistence Specification](https://jakarta.ee/specifications/persistence/)
- [Hibernate ORM User Guide — Associations](https://docs.jboss.org/hibernate/orm/current/userguide/html_single/Hibernate_User_Guide.html#associations)
- [Baeldung — JPA/Hibernate Relationships](https://www.baeldung.com/jpa-hibernate-associations)
- [Vlad Mihalcea — The best way to map a @OneToMany relationship](https://vladmihalcea.com/the-best-way-to-map-a-onetomany-association-with-jpa-and-hibernate/)
- [Baeldung — JPQL Guide](https://www.baeldung.com/jpql-hql-jpa-query)
- [Thorben Janssen — Hibernate Tips](https://thorben-janssen.com/)
