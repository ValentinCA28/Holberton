# Cours — Java : Interfaces

Une **interface** définit un **contrat** : une liste de méthodes qu'une classe s'engage à fournir, sans dire *comment*. Là où l'héritage exprime « est-un » (*is-a*), l'interface exprime « est-capable-de » (*can-do*). Ce chapitre explique comment déclarer et implémenter une interface, pourquoi Java les a introduites (héritage multiple de type, découplage, polymorphisme), et les nouveautés modernes : méthodes `default`, `static`, constantes, et la comparaison avec les classes abstraites.

---

## À retenir

### 1. Le principe : un contrat, pas une implémentation

Une interface liste **ce qu'une classe doit savoir faire**, sans fournir le code. Une classe qui « signe » ce contrat (mot-clé `implements`) **s'oblige** à écrire toutes les méthodes déclarées.

```java
public interface Drawable {
    void draw();          // no body: just the contract
}

public class Circle implements Drawable {
    @Override
    public void draw() {                    // must be provided
        System.out.println("Drawing a circle");
    }
}
```

> **Analogie** : une interface est comme une **prise électrique normalisée**. Elle ne fabrique pas d'électricité, elle impose une **forme de branchement**. N'importe quel appareil (classe) qui respecte la forme peut se brancher. Le fournisseur (le code utilisateur) n'a pas besoin de savoir ce qu'il y a derrière la prise.

> **Analogie n°2** : c'est un **permis de conduire**. Il certifie que tu *sais conduire* (`Driver`), peu importe la marque de la voiture. Ton `int` de compétence n'est pas décrit — seul le comportement l'est.

### 2. `implements` : signer un ou plusieurs contrats

Une classe utilise `implements`, et — contrairement à `extends` — peut en implémenter **plusieurs** à la fois :

```java
public class Duck implements Swimmer, Flyer {
    @Override public void swim() { System.out.println("Paddling"); }
    @Override public void fly()  { System.out.println("Flap flap"); }
}
```

C'est la réponse de Java au manque d'**héritage multiple** : une classe n'a qu'**un seul parent** (`extends`), mais peut satisfaire **autant d'interfaces** que nécessaire. On combine d'ailleurs les deux :

```java
public class Sparrow extends Bird implements Flyer { ... }
```

### 3. Pourquoi des interfaces ? Découplage et polymorphisme

L'intérêt profond est de **programmer vers un contrat, pas vers une implémentation**. Le code client dépend de l'interface ; on peut échanger l'implémentation sans rien casser.

```java
public void render(Drawable d) {   // accepts ANY Drawable, present or future
    d.draw();
}

render(new Circle());
render(new Square());              // works without touching render()
```

C'est le **polymorphisme par interface** : une variable de type `Drawable` peut pointer vers n'importe quelle classe qui l'implémente. Bénéfices :
- **Découplage** : le client ignore la classe concrète.
- **Extensibilité** : ajouter une implémentation ne modifie pas l'existant.
- **Testabilité** : on peut substituer une fausse implémentation (mock).

### 4. Une interface est un type

Déclarer une variable, un paramètre ou un type de retour avec une interface est parfaitement légal — c'est même l'usage recommandé :

```java
List<String> names = new ArrayList<>();   // List = interface, ArrayList = impl
```

On manipule l'objet **par le contrat**. Le jour où l'on veut une `LinkedList` à la place, seule la ligne `new` change.

### 5. Ce que peut contenir une interface

Les règles ont évolué. Aujourd'hui une interface peut contenir :

| Élément | Détail |
|---|---|
| **Méthodes abstraites** | sans corps, **implicitement** `public abstract` — le cas de base |
| **Constantes** | tout champ est **implicitement** `public static final` |
| **Méthodes `default`** | avec corps, fournissent une implémentation par défaut (depuis Java 8) |
| **Méthodes `static`** | utilitaires appartenant à l'interface elle-même (depuis Java 8) |
| **Méthodes `private`** | code interne partagé entre méthodes `default` (depuis Java 9) |

Points importants :
- Une méthode déclarée sans modificateur est **automatiquement** `public abstract` — inutile de l'écrire.
- Un champ est **automatiquement** `public static final` : c'est une **constante**, pas une variable d'instance. Une interface n'a **pas d'état** (pas d'attributs modifiables).

```java
public interface Physics {
    double GRAVITY = 9.81;        // implicitly public static final (a constant)
    void applyForce(double f);    // implicitly public abstract
}
```

### 6. Méthodes `default` : faire évoluer un contrat sans le casser

Avant Java 8, ajouter une méthode à une interface **cassait** toutes les classes qui l'implémentaient (elles ne compilaient plus). Les méthodes `default` résolvent ce problème : elles fournissent une **implémentation par défaut** que les classes héritent gratuitement, et peuvent redéfinir si besoin.

```java
public interface Greeter {
    String name();

    default void greet() {                 // default implementation
        System.out.println("Hello, " + name());
    }
}

public class French implements Greeter {
    @Override public String name() { return "Monde"; }
    // greet() inherited as-is; could be overridden
}
```

### 7. Méthodes `static` dans une interface

Une méthode `static` appartient à l'interface elle-même (pas aux instances) : on l'appelle par le nom de l'interface. Pratique pour regrouper des utilitaires liés au contrat.

```java
public interface MathOp {
    int apply(int x);

    static MathOp identity() {          // factory utility
        return x -> x;
    }
}

MathOp id = MathOp.identity();          // called on the interface
```

### 8. Interface vs classe abstraite : quand choisir quoi ?

C'est **la** comparaison clé du chapitre.

| Critère | Interface | Classe abstraite |
|---|---|---|
| Relation exprimée | « can-do » (capacité) | « is-a » (nature) |
| Héritage multiple | **oui** (plusieurs `implements`) | non (un seul `extends`) |
| État (attributs d'instance) | **non** (seulement des constantes) | **oui** (attributs modifiables) |
| Constructeur | non | oui |
| Méthodes concrètes | oui, via `default`/`static` | oui, librement |
| Visibilité des méthodes | `public` (implicite) | tout modificateur |

Règle pratique :
- Choisis une **interface** pour définir une **capacité** partagée par des classes sans lien de nature (ex. `Comparable`, `Serializable`, `Runnable`), ou quand tu as besoin d'héritage multiple.
- Choisis une **classe abstraite** quand les classes partagent une **nature commune** et surtout de l'**état** ou du code d'implémentation à factoriser.
- Les deux se combinent souvent : une classe abstraite peut `implements` une interface et en fournir une base partielle.

### 9. Interfaces standard incontournables

Le JDK est truffé d'interfaces que tu implémenteras :

| Interface | Méthode(s) | Rôle |
|---|---|---|
| `Comparable<T>` | `int compareTo(T o)` | ordre naturel d'un objet (tri) |
| `Comparator<T>` | `int compare(T a, T b)` | ordre externe personnalisé |
| `Runnable` | `void run()` | tâche exécutable (threads) |
| `Iterable<T>` | `Iterator<T> iterator()` | parcourable par `for-each` |

Exemple typique — rendre une classe triable :

```java
public class Person implements Comparable<Person> {
    private int age;
    public Person(int age) { this.age = age; }

    @Override
    public int compareTo(Person other) {
        return Integer.compare(this.age, other.age);   // <0, 0, >0
    }
}
// Collections.sort(list) now works, using compareTo
```

### 10. Interfaces fonctionnelles (aperçu)

Une interface avec **une seule** méthode abstraite est dite **fonctionnelle** ; on la marque `@FunctionalInterface`. Elle peut être implémentée par une **expression lambda**, ce qui prépare le chapitre sur les lambdas :

```java
@FunctionalInterface
public interface Transformer {
    int apply(int x);
}

Transformer doubler = x -> x * 2;   // lambda implements the single method
System.out.println(doubler.apply(5));   // 10
```

---

## Commandes & outils

### Compiler une interface et ses implémentations

L'interface et ses implémentations vivent dans des fichiers séparés (`.java`). Compile le dossier d'un coup :

```bash
javac *.java     # Drawable.java, Circle.java, Main.java ...
java Main
```

### Snippet 1 — interface, implémentation, polymorphisme

```java
public interface Shape {
    double area();                 // implicitly public abstract

    default void print() {         // default method, shared by all shapes
        System.out.printf("Area = %.2f%n", area());
    }
}
```

```java
public class Circle implements Shape {
    private double r;
    public Circle(double r) { this.r = r; }
    @Override public double area() { return Math.PI * r * r; }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Shape s = new Circle(2);   // interface type, concrete object
        s.print();                 // Area = 12.57  (uses default + Circle.area)
    }
}
```

### Snippet 2 — implémenter plusieurs interfaces

```java
public interface Swimmer { void swim(); }
public interface Flyer   { void fly(); }

public class Duck implements Swimmer, Flyer {
    @Override public void swim() { System.out.println("Paddling"); }
    @Override public void fly()  { System.out.println("Flap flap"); }
}
```

### Snippet 3 — constante d'interface

```java
public interface Config {
    int MAX_USERS = 100;           // public static final constant
}

System.out.println(Config.MAX_USERS);   // accessed via the interface name
```

### Snippet 4 — `Comparable` pour trier

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Person> people = new ArrayList<>(
            List.of(new Person(30), new Person(20), new Person(25)));
        Collections.sort(people);      // relies on compareTo
    }
}
```

---

## Règles & style (linter)

Contraintes Holberton pour Java :

- **Nom = nom de fichier.** `public interface Drawable` doit être dans `Drawable.java` ; `public class Circle` dans `Circle.java`.
- **Une déclaration `public` par fichier.** Interface et classes dans des fichiers distincts.
- **Pas de `package`** : retire toute ligne `package ...;`.
- **N'uploader que les `.java`**, jamais les `.class`.
- **Compilation `javac` sur Ubuntu 20.04**, sans dépendance IDE.
- **Style Google Java / checkstyle** : `UpperCamelCase` pour interfaces et classes, `lowerCamelCase` pour méthodes/variables, constantes en `UPPER_SNAKE_CASE`. On **n'écrit pas** les modificateurs implicites (`public abstract` sur les méthodes, `public static final` sur les champs) — checkstyle et les conventions les considèrent redondants.
- Toujours annoter `@Override` sur les méthodes implémentées.

Contrôle de style (si config fournie) :

```bash
java -jar checkstyle.jar -c /google_checks.xml *.java
```

---

## En pratique

### Démarche pour utiliser une interface

1. Définis le **contrat** : quelles méthodes toute implémentation doit fournir ? Écris l'interface.
2. Crée les **classes qui l'implémentent** (`implements Nom`) et fournis chaque méthode avec `@Override`.
3. **Programme vers l'interface** : déclare paramètres/variables du type de l'interface, pas du type concret.
4. Compile (`javac *.java`) et teste le polymorphisme.

### Pièges classiques

- **Oublier d'implémenter une méthode du contrat** → `Circle is not abstract and does not override abstract method area()`. Implémente-la, ou déclare la classe `abstract`.
- **Réduire la visibilité** en implémentant : les méthodes d'interface sont `public`. Écrire `void draw()` sans `public` dans la classe → erreur `attempting to assign weaker access privileges`. Mets `public`.
- **Croire qu'une interface a de l'état** : ses champs sont des **constantes** `static final`, pas des variables d'instance. Pas d'attribut modifiable, pas de constructeur.
- **Instancier une interface** (`new Shape()`) est interdit — sauf via une classe (anonyme) ou une lambda qui la réalise.
- **Confondre `extends` et `implements`** : une classe `extends` une classe (une seule) et `implements` des interfaces (plusieurs). Une interface, elle, `extends` d'autres interfaces.
- **Conflit de méthodes `default`** : si une classe implémente deux interfaces avec la même méthode `default`, elle **doit** la redéfinir pour lever l'ambiguïté.
- **Un `README.md` à la racine du projet est obligatoire.**

---

## Ressources

Référence du projet :

- [Holberton · projet #3256 — Java : Interfaces](https://intranet.hbtn.io/projects/3256)

Références fiables ajoutées :

- [Oracle — The Java™ Tutorials : Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
- [Oracle — Default Methods](https://docs.oracle.com/javase/tutorial/java/IandI/defaultmethods.html)
- [Oracle — Abstract Classes Compared to Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html)
- [Oracle — Documentation de l'interface `Comparable`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Comparable.html)
- [Baeldung — Java Interfaces](https://www.baeldung.com/java-interfaces)
