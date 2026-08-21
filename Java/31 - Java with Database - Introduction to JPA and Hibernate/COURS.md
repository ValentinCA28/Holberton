# Cours — Java with Database: Introduction to JPA and Hibernate

Ce chapitre pose les fondations de la persistance en Java : comment un objet Java (`Employee`, `User`, `Product`) est enregistré dans une table SQL sans écrire soi-même le `INSERT`/`SELECT`. On y distingue **JPA** (la spécification) de **Hibernate** (une implémentation), on découvre l'`EntityManager`, le fichier `persistence.xml`, les annotations `@Entity`/`@Id`/`@GeneratedValue`, et surtout le **cycle de vie** d'une entité.

## À retenir

### Le problème : l'impedance mismatch objet/relationnel

Le monde objet (classes, références, héritage, graphes d'objets) et le monde relationnel (tables, lignes, colonnes, clés étrangères) ne parlent pas la même langue. Écrire à la main le SQL pour transformer un objet en ligne et inversement est répétitif, verbeux et source d'erreurs. C'est ce qu'on appelle l'**object-relational impedance mismatch**.

L'**ORM** (Object-Relational Mapping) résout ce décalage : une bibliothèque fait automatiquement la correspondance entre une classe et une table. On manipule des objets Java, l'ORM génère le SQL.

| Monde objet | Monde relationnel |
|---|---|
| Classe `Employee` | Table `employees` |
| Instance (objet) | Ligne (row) |
| Attribut `name` | Colonne `name` |
| Référence vers un autre objet | Clé étrangère (foreign key) |
| `employee.getDepartment()` | `JOIN` sur `department_id` |

### JPA vs Hibernate : spécification vs implémentation

C'est la distinction centrale du chapitre, souvent mal comprise.

- **JPA (Jakarta Persistence API, ex-Java Persistence API)** est une **spécification** : un ensemble d'interfaces et d'annotations standardisées (`EntityManager`, `@Entity`, `@Id`…). C'est un contrat, pas du code exécutable. JPA ne fait rien tout seul.
- **Hibernate** est une **implémentation** de ce contrat : le code réel qui fait le travail (générer le SQL, gérer le cache, la connexion). D'autres implémentations existent : EclipseLink, OpenJPA.

L'analogie utile : JPA est la **prise électrique normalisée** (la norme), Hibernate est un **appareil** qui s'y branche. En codant contre JPA (les interfaces standard) plutôt que contre l'API propriétaire d'Hibernate, on peut théoriquement changer de fournisseur sans réécrire son code.

```
   Ton code  →  interfaces JPA (jakarta.persistence.*)  →  Hibernate  →  JDBC  →  Base de données
   (portable)      (la norme)                              (le moteur)
```

Historiquement : les EJB « entity beans » étaient lourds → Hibernate est né comme alternative légère → ses idées ont inspiré JPA (2006) qui est devenu le standard. Depuis Jakarta EE 9, les packages sont passés de `javax.persistence.*` à `jakarta.persistence.*`.

### L'entité : `@Entity`, `@Id`, `@GeneratedValue`

Une **entité** est une classe Java simple (POJO) que JPA sait persister. On la déclare avec des annotations :

- `@Entity` : « cette classe correspond à une table ». Requiert un constructeur sans argument.
- `@Id` : marque la **clé primaire** (primary key).
- `@GeneratedValue` : la valeur de l'id est générée automatiquement (auto-increment côté base). La stratégie `GenerationType.IDENTITY` délègue à la colonne auto-increment de la base (MySQL), `SEQUENCE` utilise une séquence (PostgreSQL), `AUTO` laisse le provider choisir.

```java
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    // Constructeur sans argument OBLIGATOIRE pour JPA
    public Employee() {
    }

    public Employee(String name) {
        this.name = name;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
```

### L'`EntityManager` et le persistence context

L'**`EntityManager`** est l'objet central : c'est lui qui persiste, retrouve, met à jour et supprime les entités. Il s'obtient depuis une **`EntityManagerFactory`**, elle-même construite à partir d'une **unité de persistance** (persistence unit) définie dans `persistence.xml`.

```
EntityManagerFactory  (coûteux à créer, 1 seul par application, thread-safe)
        │  createEntityManager()
        ▼
   EntityManager       (léger, 1 par transaction/requête, PAS thread-safe)
```

Le **persistence context** est le concept clé à comprendre. C'est un **cache de premier niveau** (first-level cache) : un espace mémoire géré par l'`EntityManager` qui contient toutes les entités « managées » à un instant donné. Deux conséquences majeures :

1. **Identité garantie** : si tu fais deux `find()` sur le même id dans le même contexte, tu obtiens **le même objet** en mémoire (`==`), pas deux copies.
2. **Dirty checking (détection automatique des modifications)** : tant qu'une entité est managée, si tu modifies un de ses champs, Hibernate détecte le changement au moment du `flush`/`commit` et génère l'`UPDATE` **sans que tu appelles quoi que ce soit**. C'est déroutant au début : `employee.setName("Bob")` suffit pour que la base soit mise à jour.

### Le cycle de vie d'une entité (le cœur du chapitre)

Une entité passe par **quatre états**. Comprendre qui déclenche quelle transition est essentiel.

| État | Signification | Suivi par le contexte ? | En base ? |
|---|---|---|---|
| **Transient** (new) | Objet fraîchement créé avec `new`, jamais vu par JPA | Non | Non |
| **Managed** (persistent) | Rattaché au persistence context, surveillé | **Oui** (dirty checking actif) | Oui (ou au prochain flush) |
| **Detached** | A été managé, mais le contexte est fermé/l'entité évincée | Non | Oui, mais désynchronisé possible |
| **Removed** | Marqué pour suppression, `DELETE` au commit | Oui | Sera supprimé |

```
   new Employee()          persist()              close() / clear()
   ─────────────►  TRANSIENT ────────►  MANAGED ────────────────►  DETACHED
                                          │  ▲                        │
                                   remove()│  │ merge()               │
                                          ▼  └────────────────────────┘
                                       REMOVED
```

Transitions provoquées par les méthodes de l'`EntityManager` :

- `persist(e)` : **transient → managed**. Planifie un `INSERT`.
- `find(Class, id)` : charge depuis la base, l'objet renvoyé est **managed**.
- `remove(e)` : **managed → removed**. Planifie un `DELETE`.
- `merge(e)` : **detached → managed**. Recopie l'état d'une entité détachée dans une entité managée (utile après une sérialisation web par exemple).
- `detach(e)` / `clear()` / `close()` : **managed → detached**.

### Les transactions

Toute écriture (INSERT/UPDATE/DELETE) doit se faire dans une **transaction**. On ouvre avec `getTransaction().begin()`, on valide avec `commit()` (ce qui déclenche le `flush` : envoi effectif du SQL), on annule avec `rollback()` en cas d'erreur.

## Commandes & outils

### `persistence.xml`

Ce fichier de configuration se place dans `src/main/resources/META-INF/persistence.xml`. Il déclare une ou plusieurs **persistence units** : nom logique, provider, connexion à la base, options.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<persistence xmlns="https://jakarta.ee/xml/ns/persistence"
             xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
             xsi:schemaLocation="https://jakarta.ee/xml/ns/persistence
                 https://jakarta.ee/xml/ns/persistence/persistence_3_0.xsd"
             version="3.0">

    <persistence-unit name="my-pu" transaction-type="RESOURCE_LOCAL">
        <provider>org.hibernate.jpa.HibernatePersistenceProvider</provider>
        <class>com.holberton.Employee</class>

        <properties>
            <property name="jakarta.persistence.jdbc.driver"
                      value="com.mysql.cj.jdbc.Driver"/>
            <property name="jakarta.persistence.jdbc.url"
                      value="jdbc:mysql://localhost:3306/hbtn"/>
            <property name="jakarta.persistence.jdbc.user" value="root"/>
            <property name="jakarta.persistence.jdbc.password" value="root"/>

            <property name="hibernate.dialect"
                      value="org.hibernate.dialect.MySQLDialect"/>
            <!-- create-drop = recrée le schéma à chaque run (pratique en TP) -->
            <property name="hibernate.hbm2ddl.auto" value="update"/>
            <property name="hibernate.show_sql" value="true"/>
        </properties>
    </persistence-unit>
</persistence>
```

`hibernate.hbm2ddl.auto` contrôle la génération du schéma : `create` (recrée), `create-drop`, `update` (ajoute sans détruire), `validate`, `none`.

### Un flux complet en Java

```java
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.Persistence;

public class Main {
    public static void main(String[] args) {
        // 1. Factory : lourde, créée une seule fois
        EntityManagerFactory emf =
                Persistence.createEntityManagerFactory("my-pu");
        EntityManager em = emf.createEntityManager();

        try {
            // 2. Transaction pour écrire
            em.getTransaction().begin();

            Employee e = new Employee("Alice");   // TRANSIENT
            em.persist(e);                         // MANAGED, INSERT planifié

            em.getTransaction().commit();          // flush : INSERT exécuté

            // 3. Lecture : l'objet renvoyé est MANAGED
            Employee found = em.find(Employee.class, e.getId());
            System.out.println(found.getName());

            // 4. Dirty checking : pas besoin d'appeler update()
            em.getTransaction().begin();
            found.setName("Alice Cooper");         // modification détectée
            em.getTransaction().commit();          // UPDATE automatique
        } catch (RuntimeException ex) {
            if (em.getTransaction().isActive()) {
                em.getTransaction().rollback();
            }
            throw ex;
        } finally {
            em.close();
            emf.close();
        }
    }
}
```

### Maven : les dépendances

Hibernate et le driver JDBC se déclarent dans `pom.xml` :

```xml
<dependencies>
    <dependency>
        <groupId>org.hibernate.orm</groupId>
        <artifactId>hibernate-core</artifactId>
        <version>6.4.4.Final</version>
    </dependency>
    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
        <version>8.3.0</version>
    </dependency>
</dependencies>
```

Compiler et exécuter :

```bash
mvn clean compile          # compile les .java
mvn exec:java -Dexec.mainClass=com.holberton.Main
mvn package                # produit un .jar
```

## Règles & style (linter)

Les projets Java Holberton imposent des conventions strictes, vérifiées automatiquement :

- **Checkstyle** avec le fichier de configuration fourni (souvent basé sur le **Google Java Style** ou un `sun_checks.xml` adapté). Il vérifie l'indentation, les accolades, la longueur de ligne, la Javadoc, le nommage.
- Lancer le linter :

```bash
# via le plugin Maven
mvn checkstyle:check

# ou directement avec le jar checkstyle
java -jar checkstyle-10.x-all.jar -c google_checks.xml *.java
```

- **Nommage** : classes en `PascalCase`, méthodes/variables en `camelCase`, constantes en `UPPER_SNAKE_CASE`.
- **Fichiers `.java` uniquement** : un fichier public par classe, nommé exactement comme la classe (`Employee.java`).
- **`package`** : ne déclare un `package` que si l'énoncé l'autorise/l'impose. Certaines tâches Holberton interdisent explicitement le package (default package) — respecte la consigne à la lettre.
- Tout le code, les noms et les commentaires sont en **anglais**.
- Chaque classe doit être **documentée** (Javadoc `/** ... */`) si l'énoncé l'exige.

## En pratique

- **Constructeur sans argument obligatoire** : Hibernate instancie les entités par réflexion. Oublie-le et tu obtiens une erreur au démarrage. Si tu ajoutes un constructeur avec arguments, rajoute explicitement le constructeur vide.
- **Ne jamais oublier la transaction** pour écrire : un `persist()` hors transaction ne fait rien de durable. Erreur classique : `TransactionRequiredException`.
- **`persistence.xml` bien placé** : dans `META-INF/`, dans le classpath (`src/main/resources/META-INF/`). Mal placé → `No Persistence provider for EntityManager named ...`.
- **`javax` vs `jakarta`** : selon la version d'Hibernate, les imports changent. Hibernate 6+ utilise `jakarta.persistence.*`. Ne mélange pas les deux.
- **Fermer les ressources** : `em.close()` et `emf.close()` dans un `finally`, sinon fuite de connexions.
- **`show_sql`** : active `hibernate.show_sql=true` pendant le TP pour voir le SQL généré et comprendre ce que fait l'ORM.
- **Piège du dirty checking** : une entité managée modifiée est mise à jour même si tu ne le veux pas. Si tu ne veux pas persister une modification, travaille sur une entité détachée.

## Ressources

- [Jakarta Persistence Specification](https://jakarta.ee/specifications/persistence/)
- [Hibernate ORM — Documentation](https://hibernate.org/orm/documentation/)
- [Hibernate ORM User Guide](https://docs.jboss.org/hibernate/orm/current/userguide/html_single/Hibernate_User_Guide.html)
- [Baeldung — A Guide to JPA with Hibernate](https://www.baeldung.com/hibernate-entitymanager)
- [Vlad Mihalcea — JPA Entity States](https://vladmihalcea.com/a-beginners-guide-to-jpa-hibernate-entity-state-transitions/)
- [Oracle — The Java Persistence Query Language](https://docs.oracle.com/javaee/7/tutorial/persistence-intro.htm)
