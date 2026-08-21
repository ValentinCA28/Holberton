# Cours — Java Design Patterns - Continuation

Ce chapitre prolonge l'introduction aux *design patterns* (patrons de conception) du Gang of Four (GoF). L'objectif est de consolider la classification en trois familles — **creational**, **structural**, **behavioral** — et d'approfondir plusieurs patrons avec des implémentations Java idiomatiques, correctes et testables.

## À retenir

### Qu'est-ce qu'un design pattern ?

Un *design pattern* est une **solution réutilisable à un problème de conception récurrent**. Ce n'est pas du code prêt à copier-coller, mais un **schéma** : un vocabulaire commun et une structure d'objets/classes qui règle un problème d'organisation du code (couplage, extensibilité, création d'objets…).

Analogie : en architecture, « une porte à double battant » ou « un patio central » sont des patterns. On ne les copie pas au millimètre, on les adapte au bâtiment. En code, c'est pareil.

### Les trois familles du Gang of Four

| Famille | Question à laquelle elle répond | Exemples |
|---|---|---|
| **Creational** (création) | *Comment créer des objets ?* Découpler la création de l'usage. | Singleton, Factory Method, Abstract Factory, Builder, Prototype |
| **Structural** (structure) | *Comment composer objets et classes ?* Assembler sans coupler fort. | Adapter, Decorator, Composite, Facade, Proxy, Bridge, Flyweight |
| **Behavioral** (comportement) | *Comment les objets collaborent et se répartissent les responsabilités ?* | Strategy, Observer, Command, Template Method, State, Iterator, Chain of Responsibility |

### Les principes SOLID en toile de fond

Les patterns servent souvent à respecter **SOLID** :

- **S** — *Single Responsibility* : une classe, une raison de changer.
- **O** — *Open/Closed* : ouvert à l'extension, fermé à la modification.
- **L** — *Liskov Substitution* : une sous-classe doit pouvoir remplacer sa base sans surprise.
- **I** — *Interface Segregation* : plusieurs interfaces fines valent mieux qu'une grosse.
- **D** — *Dependency Inversion* : dépendre d'abstractions, pas d'implémentations concrètes.

Deux règles de conception guident la plupart des patrons :

1. **Program to an interface, not an implementation** — code contre `List`, pas `ArrayList`.
2. **Favor composition over inheritance** — préférer l'assemblage d'objets à l'héritage rigide.

### Panorama des patrons approfondis ici

- **Singleton** : une seule instance partagée dans toute l'application.
- **Factory Method** : déléguer la création d'objets à des sous-classes.
- **Builder** : construire pas à pas un objet complexe et immuable.
- **Adapter** : faire dialoguer deux interfaces incompatibles.
- **Decorator** : ajouter des responsabilités à un objet dynamiquement, sans sous-classer.
- **Strategy** : rendre un algorithme interchangeable à l'exécution.
- **Observer** : notifier automatiquement des abonnés quand un état change.

## Commandes & outils

Compilation et exécution d'un exemple simple sans build system :

```bash
javac -d bin src/*.java          # compile vers bin/
java -cp bin com.holberton.Main  # exécute la classe Main
```

Avec Maven (recommandé dès qu'il y a plusieurs classes) :

```bash
mvn compile          # compile src/main/java
mvn exec:java -Dexec.mainClass="com.holberton.Main"
mvn package          # produit un JAR dans target/
```

### Singleton (thread-safe, idiome moderne)

Le plus sûr en Java est l'**enum singleton** (thread-safe, sérialisable, protégé contre la réflexion) :

```java
public enum ConfigManager {
    INSTANCE;

    private final Map<String, String> settings = new HashMap<>();

    public void set(String key, String value) { settings.put(key, value); }
    public String get(String key) { return settings.get(key); }
}

// Usage
ConfigManager.INSTANCE.set("env", "prod");
```

Variante classique avec *lazy holder* (initialisation paresseuse thread-safe sans `synchronized`) :

```java
public final class Logger {
    private Logger() { }

    private static final class Holder {
        private static final Logger INSTANCE = new Logger();
    }

    public static Logger getInstance() {
        return Holder.INSTANCE;
    }
}
```

### Factory Method

On définit une méthode de création que les sous-classes surchargent :

```java
interface Notification {
    void send(String message);
}

class EmailNotification implements Notification {
    public void send(String message) { System.out.println("Email: " + message); }
}

class SmsNotification implements Notification {
    public void send(String message) { System.out.println("SMS: " + message); }
}

abstract class NotificationFactory {
    abstract Notification create();               // Factory Method

    void notifyUser(String message) {             // logique commune
        create().send(message);
    }
}

class EmailFactory extends NotificationFactory {
    Notification create() { return new EmailNotification(); }
}
```

### Builder (objet immuable)

```java
public final class Server {
    private final String host;
    private final int port;
    private final boolean tls;

    private Server(Builder b) {
        this.host = b.host;
        this.port = b.port;
        this.tls = b.tls;
    }

    public static final class Builder {
        private String host = "localhost";
        private int port = 8080;
        private boolean tls = false;

        public Builder host(String h) { this.host = h; return this; }
        public Builder port(int p) { this.port = p; return this; }
        public Builder tls(boolean t) { this.tls = t; return this; }

        public Server build() { return new Server(this); }
    }
}

// Usage fluide
Server s = new Server.Builder().host("api.io").port(443).tls(true).build();
```

### Adapter

```java
// Cible attendue par le client
interface PaymentProcessor {
    void pay(int cents);
}

// Classe externe incompatible
class LegacyBank {
    void makePayment(double dollars) { System.out.println("Paid $" + dollars); }
}

// Adaptateur
class BankAdapter implements PaymentProcessor {
    private final LegacyBank bank = new LegacyBank();

    public void pay(int cents) {
        bank.makePayment(cents / 100.0);
    }
}
```

### Decorator

```java
interface Coffee {
    double cost();
    String description();
}

class SimpleCoffee implements Coffee {
    public double cost() { return 2.0; }
    public String description() { return "Coffee"; }
}

abstract class CoffeeDecorator implements Coffee {
    protected final Coffee inner;
    protected CoffeeDecorator(Coffee inner) { this.inner = inner; }
}

class MilkDecorator extends CoffeeDecorator {
    MilkDecorator(Coffee c) { super(c); }
    public double cost() { return inner.cost() + 0.5; }
    public String description() { return inner.description() + " + Milk"; }
}

// Usage : composition dynamique
Coffee c = new MilkDecorator(new SimpleCoffee()); // "Coffee + Milk", 2.5
```

### Strategy

```java
interface SortStrategy {
    void sort(int[] data);
}

class QuickSort implements SortStrategy {
    public void sort(int[] data) { /* ... */ }
}

class Sorter {
    private SortStrategy strategy;
    public void setStrategy(SortStrategy s) { this.strategy = s; }
    public void execute(int[] data) { strategy.sort(data); }
}
```

### Observer (avec l'API moderne)

`java.util.Observer` est **déprécié depuis Java 9**. On implémente son propre mécanisme :

```java
interface Observer { void update(String event); }

class Subject {
    private final List<Observer> observers = new ArrayList<>();
    public void subscribe(Observer o) { observers.add(o); }
    public void unsubscribe(Observer o) { observers.remove(o); }
    protected void notifyAll(String event) {
        observers.forEach(o -> o.update(event));
    }
}
```

## Règles & style (linter)

Les projets Java Holberton suivent les conventions Java standard, généralement vérifiées avec **Checkstyle** configuré sur le **Google Java Style Guide** :

- **Indentation** : 4 espaces, jamais de tabulation (2 espaces pour la continuation de ligne chez Google).
- **Nommage** : classes en `PascalCase`, méthodes et variables en `camelCase`, constantes en `UPPER_SNAKE_CASE`, packages en minuscules.
- **Accolades** : style K&R (accolade ouvrante sur la même ligne).
- **Un fichier public par classe**, le nom du fichier == nom de la classe.
- **Javadoc** sur les classes et méthodes publiques.
- **Imports explicites**, pas de `import pkg.*` étoilé.

Lancer le linter avec Maven (plugin Checkstyle) :

```bash
mvn checkstyle:check
# ou directement en ligne de commande
java -jar checkstyle.jar -c /google_checks.xml src/main/java
```

Formater automatiquement avec `google-java-format` :

```bash
java -jar google-java-format.jar --replace src/main/java/**/*.java
```

## En pratique

**Quand utiliser quel pattern :**

- **Singleton** — pour un état global unique (configuration, pool de connexions, logger). Piège : c'est souvent un *anti-pattern* déguisé (état global, tests difficiles). Préfère l'injection de dépendances quand tu peux.
- **Factory Method / Abstract Factory** — quand le code client ne doit pas connaître la classe concrète à instancier.
- **Builder** — dès qu'un constructeur a plus de 3-4 paramètres, surtout optionnels. Évite le *telescoping constructor* (constructeurs en cascade).
- **Adapter** — pour intégrer une librairie tierce sans polluer ton domaine.
- **Decorator** — pour empiler des comportements (I/O de Java : `new BufferedReader(new InputStreamReader(...))` est un decorator).
- **Strategy** — dès que tu vois un gros `if/else` ou `switch` qui choisit un algorithme.
- **Observer** — pour un modèle événementiel (UI, pub/sub, notifications).

**Anti-patterns à éviter :**

- **Pattern-itis** : appliquer un pattern « parce qu'on en connaît un ». Un pattern ajoute de l'indirection — ne l'introduis que si le problème existe vraiment.
- **Singleton global mutable** : rend le code non testable et crée du couplage caché.
- **God object** : une classe qui centralise tout ; c'est l'inverse de Single Responsibility.

**Contraintes Holberton typiques :**

- Respecter précisément les noms de fichiers/classes/packages imposés par chaque tâche.
- Chaque classe publique dans son propre fichier `.java`.
- Ajouter la Javadoc demandée ; le checker peut la vérifier.
- Compiler sans warning avec la version de Java du projet.

## Ressources

- [Refactoring Guru — Design Patterns](https://refactoring.guru/design-patterns) — catalogue illustré, référence par famille.
- [Design Patterns in Java (Baeldung)](https://www.baeldung.com/design-patterns-series) — implémentations Java commentées.
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html) — conventions de style.
- *Design Patterns: Elements of Reusable Object-Oriented Software* — Gamma, Helm, Johnson, Vlissides (le livre du « Gang of Four »).
- *Head First Design Patterns* (O'Reilly) — approche pédagogique accessible en Java.
