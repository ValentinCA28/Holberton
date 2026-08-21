# Cours — Java : Inheritance (Practice Exercises)

Ce chapitre est **pratique** : il met en application les notions du chapitre Inheritance à travers des tâches de code. L'objectif n'est pas d'apprendre de nouveaux concepts, mais de **savoir les combiner** dans de vraies hiérarchies de classes : `extends`, constructeurs enchaînés avec `super`, redéfinition `@Override`, classes `abstract`, polymorphisme et casting. Ce cours revient sur les **patterns de résolution** que ces exercices exigent, sans donner de corrigé clé en main.

---

## À retenir

### 1. La checklist mentale d'un exercice d'héritage

Face à un énoncé, pose-toi toujours ces questions dans l'ordre :

1. **Qui est le parent ?** La classe qui porte le concept général et le code commun.
2. **Qui hérite ?** Les spécialisations, reliées par une relation « est-un » (*is-a*).
3. **Qu'est-ce qui est commun** (à mettre dans le parent) et **qu'est-ce qui change** (à redéfinir dans les filles) ?
4. **Le parent doit-il être instanciable** ? Si non → `abstract`.
5. **Quels constructeurs** faut-il, et quels appels `super(...)` en découlent ?

Cette grille suffit à structurer la quasi-totalité des tâches.

### 2. Pattern « parent + filles spécialisées »

Le squelette le plus fréquent : une classe de base, deux ou trois filles qui la spécialisent.

```java
public class Vehicle {
    protected String brand;
    protected int speed;

    public Vehicle(String brand, int speed) {
        this.brand = brand;
        this.speed = speed;
    }

    public void describe() {
        System.out.println(brand + " going at " + speed + " km/h");
    }
}

public class Car extends Vehicle {
    private int doors;
    public Car(String brand, int speed, int doors) {
        super(brand, speed);        // reuse parent's construction
        this.doors = doors;
    }
}
```

Le réflexe clé : **ne jamais recopier** dans la fille ce que le parent initialise déjà — on délègue au parent via `super(...)`.

### 3. Pattern « redéfinir pour spécialiser »

Quand chaque fille doit se comporter différemment sur une même opération, on redéfinit :

```java
public class Vehicle {
    public String sound() { return "..."; }
}

public class Car extends Vehicle {
    @Override public String sound() { return "Vroom"; }
}

public class Bike extends Vehicle {
    @Override public String sound() { return "Ring ring"; }
}
```

Variante fréquente : **étendre** plutôt que remplacer, en réutilisant la version parente avec `super.methode()` :

```java
@Override
public void describe() {
    super.describe();                 // parent's behavior first
    System.out.println("  doors: " + doors);   // then add the child's part
}
```

### 4. Pattern « base abstraite + contrat »

Quand le parent ne doit pas s'instancier et impose une méthode à chaque fille, on utilise une classe abstraite avec méthode abstraite :

```java
public abstract class Shape {
    public abstract double area();      // contract: every shape computes its area

    public void print() {               // shared concrete code
        System.out.printf("Area: %.2f%n", area());
    }
}
```

Chaque fille **doit** implémenter `area()`, sinon elle ne compile pas (ou reste abstraite). C'est le moyen d'imposer un comportement tout en factorisant le code commun (`print()`).

### 5. Pattern « traiter des filles via le type parent »

Le polymorphisme brille dès qu'on manipule une **collection hétérogène** à travers le type parent :

```java
Vehicle[] fleet = { new Car("Toyota", 120, 4), new Bike("Btwin", 25) };
for (Vehicle v : fleet) {
    System.out.println(v.sound());    // each one, its own version (runtime dispatch)
}
```

On écrit une boucle générique ; Java choisit la bonne méthode selon le type **réel** de chaque objet. Ajouter une nouvelle fille ne change rien à cette boucle.

### 6. Pattern « vérifier puis caster »

Quand une référence parente doit accéder à une méthode propre à la fille, teste avec `instanceof` avant de caster :

```java
for (Vehicle v : fleet) {
    if (v instanceof Car) {
        Car c = (Car) v;
        c.openTrunk();     // Car-specific method
    }
}
```

Ne caste **jamais** à l'aveugle : un mauvais type lève une `ClassCastException`.

### 7. Le tableau des erreurs de compilation fréquentes

| Message `javac` (approximatif) | Cause | Correction |
|---|---|---|
| `constructor Parent cannot be applied to given types` | pas d'appel `super(...)` et le parent n'a pas de constructeur vide | ajouter `super(args)` en 1re ligne |
| `call to super must be first statement` | `super(...)` n'est pas la première instruction | le remonter en tête du constructeur |
| `Shape is abstract; cannot be instantiated` | `new` sur une classe abstraite | instancier une fille concrète |
| `Foo is not abstract and does not override abstract method` | fille concrète oubliant une méthode abstraite | l'implémenter, ou rendre la fille abstraite |
| `method does not override a method from its superclass` | `@Override` sur une signature qui ne correspond à rien | corriger nom/paramètres |
| `class Foo is public, should be declared in a file named Foo.java` | nom de fichier ≠ nom de classe | renommer le fichier |

---

## Commandes & outils

### Compiler et tester une hiérarchie

Le plus simple est de compiler tout le dossier d'un coup, puis lancer la classe de test :

```bash
javac *.java     # compiles parent, children and Main together
java Main
```

`javac` gère les dépendances `extends` automatiquement tant que les fichiers sont dans le même dossier.

### Snippet — hiérarchie complète testable

```java
public abstract class Employee {
    protected String name;

    public Employee(String name) {
        this.name = name;
    }

    public abstract double salary();      // each type computes it differently

    @Override
    public String toString() {
        return name + ": " + salary();
    }
}
```

```java
public class Manager extends Employee {
    private double base, bonus;
    public Manager(String name, double base, double bonus) {
        super(name);
        this.base = base;
        this.bonus = bonus;
    }
    @Override
    public double salary() {
        return base + bonus;
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Employee e = new Manager("Ada", 3000, 500);
        System.out.println(e);            // Ada: 3500.0   (polymorphic toString)
    }
}
```

### Vérifier une redéfinition

Ajoute toujours `@Override` : si le compilateur accepte, la signature correspond bien ; s'il refuse, tu as une faute de frappe à corriger avant même d'exécuter.

---

## Règles & style (linter)

Contraintes Holberton, valables pour toutes les tâches :

- **Nom de classe = nom de fichier** (casse comprise) : `public class Manager` → `Manager.java`.
- **Une classe `public` par fichier `.java`.** Chaque niveau de la hiérarchie a son fichier.
- **Pas de `package`** : retire toute ligne `package ...;`.
- **N'uploader que les `.java`**, jamais les `.class`.
- **Compilation `javac` sur Ubuntu 20.04** : code portable, sans dépendance IDE.
- **Contraintes de lignes** : certaines tâches imposent un nombre maximum de lignes par fichier — vérifie l'énoncé et compte-les (`wc -l Fichier.java`).
- **Style Google Java / checkstyle** : `UpperCamelCase` pour les classes, `lowerCamelCase` pour méthodes/variables, indentation régulière, `@Override` sur les redéfinitions.

Contrôle de style (si une config checkstyle est fournie) :

```bash
java -jar checkstyle.jar -c /google_checks.xml *.java
wc -l *.java     # to check line-count limits imposed by a task
```

---

## En pratique

### Méthode de résolution pas à pas

1. **Lis l'énoncé** et repère les noms de classes imposés (fichiers à créer) et les signatures de méthodes exigées — respecte-les à la lettre.
2. **Dessine la hiérarchie** sur papier : qui hérite de qui, quelles méthodes sont communes / redéfinies / abstraites.
3. **Écris le parent d'abord**, compile-le seul (`javac Parent.java`).
4. **Ajoute les filles**, une par une, en compilant à chaque étape pour isoler les erreurs.
5. **Écris un `Main` de test** qui exerce le polymorphisme, et compare la sortie à l'exemple de l'énoncé.

### Pièges spécifiques aux exercices

- **Respecter les signatures exactes** demandées (nom, type de retour, paramètres) : une correction automatique compile et appelle des méthodes précises.
- **Ne pas dupliquer l'initialisation** faite par le parent : passe par `super(...)`.
- **Attention aux constructeurs** : si le parent n'a qu'un constructeur avec arguments, chaque fille **doit** appeler `super(args)`.
- **Classe abstraite = pas de `new`** dessus ; instancie toujours une fille concrète dans les tests.
- **`toString()` polymorphe** : une fois redéfini, il est utilisé automatiquement par `System.out.println(objet)` et la concaténation `+`.
- **Compter les lignes** si une tâche fixe une limite.
- **Un `README.md` à la racine du projet est obligatoire.**

---

## Ressources

Référence du projet :

- [Holberton · projet #3252 — Java : Inheritance (Practice Exercises)](https://intranet.hbtn.io/projects/3252)

Références fiables ajoutées :

- [Oracle — The Java™ Tutorials : Inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
- [Oracle — Using the Keyword `super`](https://docs.oracle.com/javase/tutorial/java/IandI/super.html)
- [Oracle — Abstract Methods and Classes](https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html)
- [Baeldung — Inheritance in Java](https://www.baeldung.com/java-inheritance)
