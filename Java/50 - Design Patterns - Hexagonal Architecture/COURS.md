# Cours — Design Patterns - Hexagonal Architecture

L'**architecture hexagonale** (aussi appelée *Ports & Adapters*, proposée par Alistair Cockburn en 2005) est un style d'architecture qui isole la **logique métier** (le *domaine*) de tout ce qui est technique (base de données, API web, fichiers, frameworks). Ce chapitre montre comment structurer une application Java autour de ce principe.

## À retenir

### Le problème que ça résout

Dans une architecture en couches classique, le domaine finit souvent **couplé à la technique** : le code métier appelle directement JDBC, connaît le framework web, dépend de l'ORM. Résultat : impossible de tester le métier sans base de données, et changer de techno oblige à réécrire le cœur.

L'architecture hexagonale **inverse ces dépendances** : le domaine ne dépend de rien ; c'est la technique qui dépend du domaine.

### Le schéma en trois zones

```
        [ Adapters IN ]              [ Adapters OUT ]
     REST controller, CLI  ─►  PORT      PORT  ◄─  JPA repo, HTTP client
              │              (interface)(interface)        │
              └──────────►  [   DOMAIN / CORE   ]  ◄────────┘
                            business logic, use cases
```

| Zone | Rôle | Exemples |
|---|---|---|
| **Domain (core)** | Logique métier pure, aucune dépendance technique | Entités, règles, *use cases* |
| **Ports** | Interfaces définies **par** le domaine | `PaymentGateway`, `OrderRepository` |
| **Adapters** | Implémentations techniques des ports | `JpaOrderRepository`, `StripeGateway`, `RestController` |

### Ports : driving vs driven

Il y a **deux types de ports**, selon le sens de l'appel :

- **Driving ports** (côté gauche, *inbound*) : l'extérieur appelle le domaine. C'est l'API du domaine (les *use cases*). Un contrôleur REST ou une CLI l'implémente côté adapter *driving*.
- **Driven ports** (côté droit, *outbound*) : le domaine appelle l'extérieur, mais via une **interface qu'il définit lui-même**. La base de données, un service externe l'implémentent côté adapter *driven*.

C'est cette dernière idée qui matérialise le **Dependency Inversion Principle** : le domaine déclare `interface OrderRepository`, et l'infrastructure fournit `JpaOrderRepository implements OrderRepository`. La flèche de dépendance pointe **vers** le domaine, jamais l'inverse.

### La règle d'or de la dépendance

> **Toutes les dépendances pointent vers le domaine.** Le domaine ne connaît ni Spring, ni JPA, ni HTTP, ni JSON.

Concrètement, dans le package `domain`, tu ne dois voir **aucun** `import` de framework technique (`jakarta.persistence`, `org.springframework.web`, `java.sql`…). Si tu en vois un, l'hexagone est percé.

### Comparaison avec Clean Architecture

L'architecture hexagonale, la **Clean Architecture** (Uncle Bob) et l'**Onion Architecture** partagent la même idée : un noyau métier indépendant, entouré de couches techniques qui en dépendent. Hexagonal insiste sur les **ports et adapters** ; Clean insiste sur les **couches concentriques** et la *Dependency Rule*. Le principe sous-jacent est identique.

## Commandes & outils

Structure de packages typique d'un projet Maven hexagonal :

```
src/main/java/com/holberton/
├── domain/
│   ├── model/        Order.java, Money.java          (entités, value objects)
│   ├── port/in/      PlaceOrderUseCase.java          (driving ports)
│   └── port/out/     OrderRepository.java            (driven ports)
├── application/      PlaceOrderService.java          (use cases, orchestration)
└── infrastructure/
    ├── web/          OrderController.java            (adapter driving)
    └── persistence/  JpaOrderRepository.java         (adapter driven)
```

Compilation et tests :

```bash
mvn compile
mvn test          # le domaine se teste SANS base ni serveur (avec des fakes)
mvn package
```

### 1. Domaine : entité pure

```java
package com.holberton.domain.model;

public final class Order {
    private final String id;
    private final int amountCents;
    private boolean paid;

    public Order(String id, int amountCents) {
        if (amountCents <= 0) throw new IllegalArgumentException("amount must be > 0");
        this.id = id;
        this.amountCents = amountCents;
    }

    public void markPaid() { this.paid = true; }
    public boolean isPaid() { return paid; }
    public String id() { return id; }
    public int amountCents() { return amountCents; }
}
```

Aucun `import` technique : c'est du Java pur.

### 2. Ports : interfaces définies par le domaine

```java
// Driving port (inbound) : ce que le domaine offre au monde extérieur
package com.holberton.domain.port.in;

public interface PlaceOrderUseCase {
    Order placeOrder(String id, int amountCents);
}
```

```java
// Driven port (outbound) : ce dont le domaine a besoin, sans savoir comment
package com.holberton.domain.port.out;

public interface OrderRepository {
    void save(Order order);
    Optional<Order> findById(String id);
}
```

### 3. Application : le use case orchestre

```java
package com.holberton.application;

public class PlaceOrderService implements PlaceOrderUseCase {
    private final OrderRepository repository;   // dépend de l'INTERFACE, pas de JPA

    public PlaceOrderService(OrderRepository repository) {
        this.repository = repository;           // injection de dépendance
    }

    public Order placeOrder(String id, int amountCents) {
        Order order = new Order(id, amountCents);
        repository.save(order);
        return order;
    }
}
```

### 4. Adapter driven : implémentation technique du port

```java
package com.holberton.infrastructure.persistence;

// C'est ICI (et seulement ici) qu'on connaît JPA/JDBC
public class JpaOrderRepository implements OrderRepository {
    public void save(Order order) { /* persistance JPA */ }
    public Optional<Order> findById(String id) { /* requête */ return Optional.empty(); }
}
```

### 5. Adapter driving : le contrôleur web

```java
package com.holberton.infrastructure.web;

public class OrderController {
    private final PlaceOrderUseCase useCase;    // dépend du port, pas du service concret

    public OrderController(PlaceOrderUseCase useCase) {
        this.useCase = useCase;
    }

    // Appelé par le framework HTTP ; traduit HTTP -> appel domaine
    public String handleCreate(String id, int amount) {
        Order order = useCase.placeOrder(id, amount);
        return "Created order " + order.id();
    }
}
```

### 6. Assemblage : composition root

Le point d'entrée branche les adapters sur le domaine (injection manuelle, ou via Spring) :

```java
public class Main {
    public static void main(String[] args) {
        OrderRepository repo = new JpaOrderRepository();      // adapter driven
        PlaceOrderUseCase useCase = new PlaceOrderService(repo);
        OrderController controller = new OrderController(useCase); // adapter driving
        controller.handleCreate("A1", 4200);
    }
}
```

### Testabilité : le grand bénéfice

Comme le port `OrderRepository` est une interface, on teste le domaine avec un **fake en mémoire**, sans base :

```java
class InMemoryOrderRepository implements OrderRepository {
    private final Map<String, Order> store = new HashMap<>();
    public void save(Order o) { store.put(o.id(), o); }
    public Optional<Order> findById(String id) { return Optional.ofNullable(store.get(id)); }
}

@Test
void placesOrder() {
    var repo = new InMemoryOrderRepository();
    var service = new PlaceOrderService(repo);
    Order o = service.placeOrder("A1", 4200);
    assertTrue(repo.findById("A1").isPresent());
}
```

## Règles & style (linter)

Conventions Java des projets Holberton, vérifiées par **Checkstyle** (profil **Google Java Style**) :

- Indentation 4 espaces ; accolades K&R.
- `PascalCase` (classes), `camelCase` (méthodes/variables), `UPPER_SNAKE_CASE` (constantes), packages en minuscules.
- Une classe publique par fichier ; Javadoc sur l'API publique.
- `@Override` sur les implémentations de ports.
- Pas d'imports étoilés.

Règles d'architecture (au-delà du style) — vérifiables avec **ArchUnit** :

```java
@Test
void domainMustNotDependOnInfrastructure() {
    noClasses().that().resideInAPackage("..domain..")
        .should().dependOnClassesThat().resideInAPackage("..infrastructure..")
        .check(new ClassFileImporter().importPackages("com.holberton"));
}
```

Commandes :

```bash
mvn checkstyle:check
mvn test                       # inclut les tests ArchUnit de dépendances
java -jar google-java-format.jar --replace src/main/java/**/*.java
```

## En pratique

**Quand adopter l'hexagonal :**

- Application avec une vraie **logique métier** qui doit durer et évoluer.
- Besoin de **tester le métier** indépendamment de l'infra.
- Techno d'infrastructure susceptible de changer (SGBD, API externe, framework).

**Quand l'éviter :**

- Petit CRUD sans logique métier : l'hexagonal ajoute des couches pour rien (**over-engineering**).
- Prototype jetable.

**Pièges classiques :**

- **Domaine qui importe un framework** : la faute n°1. Aucune annotation JPA/Spring dans `domain`.
- **Entités anémiques** : des classes sans comportement, juste des getters/setters — la logique fuit dans les services. Mets les règles *dans* le domaine.
- **Ports inutiles** : ne crée pas une interface par classe « par principe ». Un port existe pour découpler une frontière réelle (I/O, service externe).
- **Fuite du modèle de persistance** : ne renvoie pas tes entités JPA dans le domaine ; mappe entre `Entity` (infra) et modèle de domaine.
- **DTO vs domaine** : les objets exposés par l'API web (DTO/JSON) ne sont pas les entités du domaine.

**Contraintes Holberton :**

- Respecter la structure de packages et les noms imposés par chaque tâche.
- Une classe publique par fichier `.java` ; Javadoc attendue.
- Le domaine doit compiler sans aucune dépendance d'infrastructure — c'est le critère central du chapitre.

## Ressources

- [Alistair Cockburn — Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/) — l'article fondateur.
- [Baeldung — Hexagonal Architecture with Java and Spring](https://www.baeldung.com/hexagonal-architecture-ddd-spring) — exemple complet.
- [The Clean Architecture (Robert C. Martin)](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) — la *Dependency Rule*.
- [ArchUnit](https://www.archunit.org/) — tester les règles de dépendances entre packages.
- *Get Your Hands Dirty on Clean Architecture* — Tom Hombergs (implémentation hexagonale en Java/Spring).
