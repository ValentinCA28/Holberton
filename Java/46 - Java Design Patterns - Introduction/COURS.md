# Cours — Java Design Patterns - Introduction

Ce chapitre pose les fondations des **design patterns** (patrons de conception) : ce qu'ils sont, pourquoi ils existent, comment les classifier, et une plongée détaillée dans la première grande famille, les patterns **creational** (créationnels). L'objectif n'est pas de mémoriser du code par cœur, mais de reconnaître les problèmes récurrents et de savoir quelle solution éprouvée appliquer.

## À retenir

### Qu'est-ce qu'un design pattern ?

Un design pattern est une **solution réutilisable et éprouvée à un problème de conception récurrent**. Ce n'est ni une bibliothèque, ni un morceau de code à copier-coller : c'est un *modèle*, une description de la manière d'organiser des classes et des objets pour résoudre un problème donné.

Analogie : en architecture (le vrai métier de bâtisseur), une « porte cochère » ou un « escalier en colimaçon » sont des solutions connues à des besoins récurrents. Un architecte ne réinvente pas l'escalier à chaque maison ; il choisit le patron adapté. En programmation, c'est pareil : le pattern **Observer** est l'« escalier » que l'on ressort dès qu'un objet doit prévenir d'autres objets d'un changement.

Le concept a été popularisé par le livre **Design Patterns: Elements of Reusable Object-Oriented Software** (1994), écrit par le **Gang of Four (GoF)** : Erich Gamma, Richard Helm, Ralph Johnson et John Vlissides. Ils y cataloguent 23 patterns.

### Pourquoi utiliser des patterns ?

| Bénéfice | Explication |
|---|---|
| **Vocabulaire commun** | Dire « ici on utilise un Factory » remplace un long paragraphe. Les patterns sont un langage entre développeurs. |
| **Solutions éprouvées** | On évite de réinventer (mal) la roue. Les pièges sont déjà connus et documentés. |
| **Maintenabilité** | Un code structuré selon des patterns connus est plus facile à comprendre et à faire évoluer. |
| **Découplage** | La plupart des patterns visent à réduire les dépendances entre classes, donc à limiter l'effet domino des modifications. |

Attention au revers : un pattern appliqué là où il n'est pas nécessaire ajoute de la complexité inutile (**over-engineering**). Un pattern répond à un problème réel ; pas de problème, pas de pattern.

### Les 3 catégories du GoF

| Catégorie | Question à laquelle elle répond | Exemples |
|---|---|---|
| **Creational** (créationnels) | *Comment créer des objets ?* Ils abstraient le processus d'instanciation. | Singleton, Factory Method, Abstract Factory, Builder, Prototype |
| **Structural** (structurels) | *Comment composer des objets et des classes en structures plus grandes ?* | Adapter, Decorator, Facade, Composite, Proxy, Bridge, Flyweight |
| **Behavioral** (comportementaux) | *Comment les objets communiquent et se répartissent les responsabilités ?* | Strategy, Observer, Command, Iterator, Template Method, State... |

Ce chapitre traite les creational. Les structural et behavioral font l'objet du chapitre suivant.

### Rappel des principes SOLID

Les patterns sont des applications concrètes de bons principes de conception objet. Les cinq principes **SOLID** en sont le socle :

| Lettre | Principe | Idée clé |
|---|---|---|
| **S** | Single Responsibility | Une classe = une seule raison de changer. |
| **O** | Open/Closed | Ouvert à l'extension, fermé à la modification : on ajoute du comportement sans toucher au code existant. |
| **L** | Liskov Substitution | Une sous-classe doit pouvoir remplacer sa classe mère sans casser le programme. |
| **I** | Interface Segregation | Plusieurs interfaces spécifiques valent mieux qu'une interface géante. |
| **D** | Dependency Inversion | On dépend d'abstractions (interfaces), pas d'implémentations concrètes. |

La plupart des patterns creational reposent sur **D** (on programme contre des interfaces) et **O** (on ajoute de nouveaux types de produits sans modifier le client).

## Commandes & outils

Détaillons les cinq patterns creational avec du code Java correct.

### 1. Singleton

**Intention** : garantir qu'une classe n'a **qu'une seule instance** et fournir un point d'accès global à celle-ci. Utile pour un logger, une connexion de configuration, un pool de ressources.

```
+---------------------------+
|        Singleton          |
+---------------------------+
| - instance : Singleton    |  <- static, unique
| - Singleton()             |  <- constructeur privé
+---------------------------+
| + getInstance() : Singleton|  <- static
+---------------------------+
```

Version thread-safe recommandée, dite **initialization-on-demand holder** :

```java
public class Logger {
    // Private constructor prevents external instantiation
    private Logger() { }

    // Nested holder class loaded only when getInstance() is called
    private static class Holder {
        private static final Logger INSTANCE = new Logger();
    }

    public static Logger getInstance() {
        return Holder.INSTANCE;
    }

    public void log(String message) {
        System.out.println("[LOG] " + message);
    }
}
```

Utilisation :

```java
Logger.getInstance().log("Application started");
```

Le constructeur privé interdit `new Logger()`. L'instance unique est créée paresseusement (lazy) et de façon thread-safe grâce au chargement de classe de la JVM.

### 2. Factory Method

**Intention** : définir une interface pour créer un objet, mais **laisser les sous-classes décider** quelle classe concrète instancier. On délègue l'instanciation.

```java
// Product
interface Transport {
    String deliver();
}

class Truck implements Transport {
    public String deliver() { return "Delivering by road"; }
}

class Ship implements Transport {
    public String deliver() { return "Delivering by sea"; }
}

// Creator with the factory method
abstract class Logistics {
    // The factory method — subclasses override it
    protected abstract Transport createTransport();

    // Business logic that uses the product
    public String planDelivery() {
        Transport t = createTransport();
        return t.deliver();
    }
}

class RoadLogistics extends Logistics {
    protected Transport createTransport() { return new Truck(); }
}

class SeaLogistics extends Logistics {
    protected Transport createTransport() { return new Ship(); }
}
```

Le client manipule `Logistics` sans connaître `Truck` ni `Ship`. Ajouter un nouveau moyen de transport = une nouvelle sous-classe, sans toucher au code existant (principe Open/Closed).

### 3. Abstract Factory

**Intention** : produire des **familles d'objets liés** sans préciser leurs classes concrètes. Là où Factory Method crée *un* produit, Abstract Factory crée *plusieurs produits cohérents entre eux*.

```java
// Products
interface Button { String render(); }
interface Checkbox { String render(); }

// A concrete family: Windows
class WinButton implements Button { public String render() { return "[Win Button]"; } }
class WinCheckbox implements Checkbox { public String render() { return "[Win Checkbox]"; } }

// Another family: Mac
class MacButton implements Button { public String render() { return "(Mac Button)"; } }
class MacCheckbox implements Checkbox { public String render() { return "(Mac Checkbox)"; } }

// Abstract factory
interface GUIFactory {
    Button createButton();
    Checkbox createCheckbox();
}

class WinFactory implements GUIFactory {
    public Button createButton() { return new WinButton(); }
    public Checkbox createCheckbox() { return new WinCheckbox(); }
}

class MacFactory implements GUIFactory {
    public Button createButton() { return new MacButton(); }
    public Checkbox createCheckbox() { return new MacCheckbox(); }
}
```

Le client reçoit une `GUIFactory` et obtient des composants cohérents (tous Windows ou tous Mac) sans mélange.

### 4. Builder

**Intention** : construire un objet complexe **étape par étape**, en séparant la construction de la représentation finale. Idéal quand un objet a beaucoup de paramètres optionnels (évite le « telescoping constructor »).

```java
public class Pizza {
    private final String dough;
    private final String sauce;
    private final boolean cheese;

    // Private constructor takes the builder
    private Pizza(Builder builder) {
        this.dough = builder.dough;
        this.sauce = builder.sauce;
        this.cheese = builder.cheese;
    }

    public static class Builder {
        private String dough = "classic";
        private String sauce = "tomato";
        private boolean cheese = false;

        public Builder dough(String d) { this.dough = d; return this; }
        public Builder sauce(String s) { this.sauce = s; return this; }
        public Builder cheese(boolean c) { this.cheese = c; return this; }

        public Pizza build() { return new Pizza(this); }
    }
}
```

Utilisation fluide (method chaining) :

```java
Pizza pizza = new Pizza.Builder()
        .dough("thin")
        .cheese(true)
        .build();
```

### 5. Prototype

**Intention** : créer de nouveaux objets en **clonant un objet existant** plutôt qu'en le construisant à partir de zéro. Utile quand la création est coûteuse ou quand on veut copier un état déjà configuré.

```java
public class Shape implements Cloneable {
    private String color;

    public Shape(String color) { this.color = color; }
    public void setColor(String color) { this.color = color; }

    // Clone via Object.clone()
    @Override
    public Shape clone() {
        try {
            return (Shape) super.clone();
        } catch (CloneNotSupportedException e) {
            throw new AssertionError(e); // Cloneable is implemented, never thrown
        }
    }

    @Override
    public String toString() { return "Shape(" + color + ")"; }
}
```

Utilisation :

```java
Shape original = new Shape("red");
Shape copy = original.clone();
copy.setColor("blue"); // original stays "red"
```

## Règles & style (linter)

Les projets Java de Holberton suivent des conventions strictes, généralement vérifiées par **checkstyle** avec le fichier de règles **Google Java Style Guide**.

- **Un seul fichier `.java` par classe publique**, nommé exactement comme la classe (`Logger.java` pour `public class Logger`).
- **Pas de `package` déclaré** si l'énoncé l'interdit : les fichiers sont alors dans le package par défaut.
- **Indentation de 2 espaces** (Google Style), pas de tabulations.
- Accolade ouvrante sur la même ligne, une instruction par ligne, pas de ligne de plus de 100 caractères.
- Noms : classes en `PascalCase`, méthodes et variables en `camelCase`, constantes en `UPPER_SNAKE_CASE`.
- Chaque classe et méthode publique documentée en **Javadoc** (`/** ... */`).

Lancer le linter checkstyle :

```bash
# With the Google style ruleset
java -jar checkstyle.jar -c /google_checks.xml *.java
```

Compilation et exécution standard (voir section suivante). Avec Maven, le plugin checkstyle se lance via :

```bash
mvn checkstyle:check
```

## En pratique

- **Compiler et exécuter** un fichier Java simple :

```bash
javac Logger.java        # produces Logger.class
java Main                # runs the class containing main()
```

- **Toujours commencer par le problème**, pas par le pattern. Demandez-vous : « Ai-je un vrai problème de création d'objets ? » Sinon, un simple `new` suffit.
- **Pièges classiques** :
  - Singleton : oublier le constructeur privé, ou implémenter une version non thread-safe (double-checked locking mal fait). Préférez le holder statique.
  - Factory : confondre Factory Method (héritage, une sous-classe décide) et Abstract Factory (composition, familles de produits).
  - Builder : oublier de retourner `this` dans les méthodes, ce qui casse le chaînage.
  - Prototype : le `clone()` de `Object` fait une **copie superficielle** (shallow copy). Pour les objets contenant des références mutables, il faut cloner aussi ces références (deep copy).
- **Contraintes Holberton** : respecter à la lettre les noms de fichiers imposés, ne pas ajouter de `package`, fournir un `main` de test si demandé, et documenter en Javadoc.

## Ressources

- [Refactoring.Guru — Design Patterns](https://refactoring.guru/design-patterns) — explications visuelles de tous les patterns du GoF.
- [Refactoring.Guru — Creational Patterns](https://refactoring.guru/design-patterns/creational-patterns)
- [Design Patterns (GoF) — Wikipedia](https://en.wikipedia.org/wiki/Design_Patterns)
- [SOLID Principles — Wikipedia](https://en.wikipedia.org/wiki/SOLID)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
- Gamma, Helm, Johnson, Vlissides — *Design Patterns: Elements of Reusable Object-Oriented Software*, 1994.
