# Cours — Java : Interfaces (Practice Exercises)

Ce chapitre est un chapitre d'**entraînement** : on ne découvre pas de nouvelle théorie, on **consolide** ce qu'on sait des interfaces en résolvant des exercices. L'objectif est de rendre réflexes la déclaration d'une interface, son implémentation avec `implements`, le polymorphisme par le type interface, et les usages idiomatiques (`Comparable`, `Comparator`, interfaces multiples). Ce cours récapitule l'essentiel puis insiste sur la méthode de résolution.

---

## À retenir

### 1. Ce qu'est une interface (rappel)

Une interface est un **contrat** : elle liste des méthodes qu'une classe s'engage à fournir, **sans dire comment**. Elle décrit un *comportement* (« être comparable », « être dessinable »), pas une *nature*.

> **Analogie** : une prise électrique. La norme définit la forme des broches (le contrat) ; grille-pain, lampe ou ordinateur l'implémentent chacun à leur façon. Le mur se fiche de l'appareil branché tant qu'il respecte la prise.

```java
public interface Shape {
    double area();          // implicitly public abstract
    double perimeter();
}

public class Circle implements Shape {
    private double radius;

    public Circle(double radius) { this.radius = radius; }

    @Override public double area()      { return Math.PI * radius * radius; }
    @Override public double perimeter() { return 2 * Math.PI * radius; }
}
```

### 2. Le polymorphisme par interface

On peut manipuler un objet **par le type de son interface**, sans connaître sa classe concrète. C'est le cœur de la puissance des interfaces :

```java
Shape[] shapes = { new Circle(2), new Rectangle(3, 4) };
for (Shape s : shapes) {
    System.out.printf("area=%.2f%n", s.area());  // each calls its own version
}
```

Le même appel `s.area()` déclenche l'implémentation propre à chaque objet : c'est le **dispatch dynamique**.

### 3. Implémenter plusieurs interfaces

Contrairement à l'héritage de classe (une seule superclasse), une classe peut implémenter **plusieurs interfaces** — c'est la façon Java de combiner des comportements :

```java
public class Duck implements Swimmer, Flyer {
    @Override public void swim() { System.out.println("paddling"); }
    @Override public void fly()  { System.out.println("flapping"); }
}
```

### 4. `Comparable` — définir un ordre naturel

`Comparable<T>` est l'interface la plus utilisée en pratique. En implémentant `compareTo`, un objet devient **triable** par `Collections.sort` / `Arrays.sort` :

```java
public class Person implements Comparable<Person> {
    private String name;
    private int age;
    // constructor + getters...

    @Override
    public int compareTo(Person other) {
        return Integer.compare(this.age, other.age);  // ascending by age
    }
}
```

Contrat de `compareTo` : renvoie un **négatif** si `this < other`, **zéro** si égaux, **positif** si `this > other`.

### 5. `Comparator` — des ordres alternatifs

Quand on veut trier autrement que l'ordre naturel, on fournit un `Comparator` séparé :

```java
people.sort(Comparator.comparing(Person::getName));       // by name
people.sort(Comparator.comparingInt(Person::getAge).reversed()); // by age desc
```

### 6. Interfaces avec `default` et `static` (Java 8+)

Une interface peut fournir des méthodes **concrètes** :

- `default` : implémentation par défaut héritée par les classes, qu'elles peuvent redéfinir.
- `static` : méthode utilitaire appelée sur l'interface elle-même.

```java
public interface Greeter {
    String name();
    default String greet() { return "Hello, " + name(); }  // reusable body
    static Greeter anonymous() { return () -> "stranger"; }
}
```

### 7. Constantes d'interface

Tout champ déclaré dans une interface est implicitement `public static final` — c'est une constante partagée :

```java
public interface Physics {
    double GRAVITY = 9.81;   // public static final
}
```

---

## Commandes & outils

### Compiler et exécuter

```bash
javac Shape.java Circle.java Rectangle.java Main.java
java Main
```

L'interface et ses implémentations peuvent être dans des fichiers séparés ; chaque type `public` va dans son propre fichier `.java`.

### Snippet complet — interface + polymorphisme

```java
public interface Payable {
    double payment();
}
```

```java
public class Employee implements Payable {
    private String name;
    private double salary;

    public Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }

    @Override public double payment() { return salary; }

    @Override public String toString() {
        return name + ": " + payment();
    }
}
```

```java
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Payable> staff = List.of(
            new Employee("Ana", 3000),
            new Employee("Bob", 2500));
        double total = 0;
        for (Payable p : staff) {
            total += p.payment();
        }
        System.out.println("Total payroll: " + total);  // 5500.0
    }
}
```

---

## Règles & style (linter)

Contraintes Holberton / Java standard :

- **Nom de fichier = nom du type public.** `public interface Shape` → `Shape.java` ; `public class Circle` → `Circle.java`.
- **Pas de `package`** : supprimer toute ligne `package ...;`.
- **N'uploader que les `.java`**, jamais les `.class`.
- **Compilation sur Ubuntu 20.04 avec `javac`.**
- **`@Override`** recommandé sur chaque méthode d'interface implémentée : le compilateur vérifie alors la signature.
- **Convention de nommage** : interfaces et classes en `PascalCase`, méthodes en `camelCase`. En Java on n'ajoute **pas** de préfixe `I` aux interfaces.
- **Style Google Java Style / checkstyle** :

```bash
java -jar checkstyle.jar -c /google_checks.xml Circle.java
```

- **README.md obligatoire** à la racine du projet.

---

## En pratique

### Méthode pour un exercice d'interface

1. Lire le contrat demandé : quelles méthodes l'interface impose-t-elle ?
2. Déclarer `public interface X { ... }` avec les signatures nues (sans corps).
3. Créer chaque classe avec `implements X` et fournir **toutes** les méthodes (sinon la classe doit être `abstract`).
4. Manipuler les objets **par le type interface** pour profiter du polymorphisme.
5. Tester dans `Main`.

### Pièges classiques

- **Oublier une méthode** de l'interface : la classe ne compile pas (« must implement abstract method »).
- **Signature qui ne correspond pas** (type de retour, paramètres) : ce n'est pas une implémentation, c'est une surcharge → l'abstract reste non satisfaite. `@Override` t'alerte.
- **Vouloir instancier l'interface** : `new Shape()` est interdit — on instancie une classe concrète.
- **Oublier que les champs d'interface sont `final`** : on ne peut pas les réassigner.
- **`compareTo` incohérent** avec `equals` : source de bugs subtils dans les `TreeSet`/`TreeMap`.
- **Confondre `implements` (interface) et `extends` (classe/interface parente).**

---

## Ressources

- [Oracle — The Java™ Tutorials : Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
- [Oracle — Default Methods](https://docs.oracle.com/javase/tutorial/java/IandI/defaultmethods.html)
- [Oracle — API `Comparable<T>`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Comparable.html)
- [Oracle — API `Comparator<T>`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Comparator.html)
- [Baeldung — Java Interfaces](https://www.baeldung.com/java-interfaces)
- [Baeldung — Java Comparator and Comparable](https://www.baeldung.com/java-comparator-comparable)
