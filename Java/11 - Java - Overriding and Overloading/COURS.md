# Cours — Java : Overriding and Overloading

Deux mots qui se ressemblent, deux mécanismes très différents. L'**overloading** (surcharge) consiste à donner **plusieurs versions d'une méthode** dans une même classe, distinguées par leurs paramètres. L'**overriding** (redéfinition) consiste, pour une sous-classe, à **remplacer** une méthode héritée de sa super-classe. Ce chapitre explique les règles précises de chacun, leur lien avec le **polymorphisme**, et comment ne pas les confondre.

---

## À retenir

### 1. Overloading (surcharge) : plusieurs signatures pour un même nom

L'**overloading** permet de déclarer, dans **une même classe**, plusieurs méthodes portant le **même nom** mais avec des **listes de paramètres différentes** (type, nombre ou ordre). Le compilateur choisit laquelle appeler en fonction des **arguments fournis**.

```java
public class Calculator {
    public int add(int a, int b)          { return a + b; }
    public double add(double a, double b) { return a + b; }
    public int add(int a, int b, int c)   { return a + b + c; }
}
```

- `add(2, 3)` → appelle la version `int, int`.
- `add(2.0, 3.0)` → appelle la version `double, double`.
- `add(1, 2, 3)` → appelle la version à trois paramètres.

Ce qui **distingue** deux surcharges (la « signature »), c'est le **nombre**, le **type** et l'**ordre** des paramètres. Ce qui **ne compte pas** :

| Élément | Suffit à distinguer deux surcharges ? |
|---|---|
| Type des paramètres | ✅ Oui |
| Nombre de paramètres | ✅ Oui |
| Ordre des types (`(int, String)` vs `(String, int)`) | ✅ Oui |
| **Type de retour seul** | ❌ Non — provoque une erreur de compilation |
| **Nom des paramètres** | ❌ Non |

> **Piège** : deux méthodes qui ne diffèrent **que** par leur type de retour ne compilent pas. `int f()` et `double f()` dans la même classe → erreur. Le compilateur ne peut pas choisir sur le retour.

L'overloading est aussi appelé **polymorphisme statique** (ou **compile-time polymorphism**) : le choix de la méthode est fait **à la compilation**, d'après les types des arguments.

### 2. Overriding (redéfinition) : remplacer le comportement hérité

L'**overriding** intervient dans une relation d'**héritage**. Une sous-classe fournit sa **propre implémentation** d'une méthode déjà définie dans la super-classe, avec **exactement la même signature**.

```java
public class Animal {
    public void makeSound() { System.out.println("Some sound"); }
}

public class Dog extends Animal {
    @Override
    public void makeSound() { System.out.println("Woof"); }   // overrides Animal's
}
```

Au moment de l'exécution, c'est l'implémentation de l'**objet réel** qui est appelée, pas celle du type de la variable :

```java
Animal a = new Dog();
a.makeSound();   // prints "Woof"  <-- Dog's version, decided at RUNTIME
```

C'est le **polymorphisme dynamique** (ou **runtime polymorphism**) : la JVM regarde le **type réel de l'objet** (`Dog`), pas le type déclaré de la variable (`Animal`), pour choisir la méthode. Ce mécanisme s'appelle le **dynamic dispatch** (ou *late binding*).

### 3. L'annotation `@Override` : ta ceinture de sécurité

`@Override` n'est **pas obligatoire**, mais fortement recommandée. Elle dit au compilateur : « je pense redéfinir une méthode du parent — vérifie-le ». Si tu te trompes (faute de frappe, mauvaise signature), tu obtiens une **erreur de compilation** au lieu d'un bug silencieux.

```java
public class Cat extends Animal {
    @Override
    public void makeSond() {   // typo! -> compile error thanks to @Override
        System.out.println("Meow");
    }
}
```

Sans `@Override`, `makeSond` serait considérée comme une **nouvelle méthode** (pas une redéfinition), et `Animal.makeSound()` continuerait d'être appelée sans que tu comprennes pourquoi.

### 4. Les règles de l'overriding (à connaître par cœur)

Une redéfinition doit respecter le **contrat** du parent :

| Aspect | Règle |
|---|---|
| **Signature** | Identique : même nom, mêmes types de paramètres, même ordre. |
| **Type de retour** | Identique, **ou covariant** (un sous-type du type retourné par le parent). |
| **Modificateur d'accès** | **Aussi ou plus permissif** (on peut passer de `protected` à `public`, jamais l'inverse). |
| **Exceptions vérifiées** | On ne peut **pas** en déclarer de nouvelles ou de plus larges ; on peut en déclarer moins/plus étroites. |
| **`static`** | Une méthode `static` **ne se redéfinit pas** (elle se *masque* : method hiding, voir §6). |
| **`final`** | Une méthode `final` **ne peut pas** être redéfinie. |
| **`private`** | Une méthode `private` n'est pas héritée, donc pas redéfinissable. |

**Retour covariant** — exemple légal :

```java
class Animal { Animal reproduce() { return new Animal(); } }
class Dog extends Animal {
    @Override
    Dog reproduce() { return new Dog(); }   // Dog is a subtype of Animal: OK
}
```

### 5. `super` : appeler la version du parent

Depuis une méthode redéfinie, `super.methode()` appelle explicitement l'implémentation de la **super-classe**. Utile pour **étendre** un comportement plutôt que le remplacer entièrement :

```java
public class Dog extends Animal {
    @Override
    public void makeSound() {
        super.makeSound();          // runs Animal's version first
        System.out.println("Woof"); // then adds its own behavior
    }
}
```

`super(...)` (sans nom de méthode) sert dans un constructeur à appeler le constructeur du parent — c'est un usage voisin mais distinct.

### 6. Le cas particulier des méthodes `static` : hiding, pas overriding

Les méthodes `static` appartiennent à la **classe**, pas à l'instance. Si une sous-classe déclare une `static` de même signature, elle **masque** (hide) celle du parent : le choix se fait sur le **type déclaré**, pas sur l'objet réel — l'inverse de l'overriding.

```java
class A { static void hello() { System.out.println("A"); } }
class B extends A { static void hello() { System.out.println("B"); } }

A ref = new B();
ref.hello();   // prints "A"  <-- static: resolved on the DECLARED type
```

Ce n'est donc **pas** du polymorphisme dynamique. À ne pas confondre avec l'overriding des méthodes d'instance.

### 7. Overloading vs Overriding : le tableau qui tranche

| | **Overloading** | **Overriding** |
|---|---|---|
| Où ? | Même classe (ou héritée) | Entre super-classe et sous-classe |
| Signature | **Différente** (params) | **Identique** |
| Nom de méthode | Identique | Identique |
| Type de retour | Peut différer (ne compte pas seul) | Identique ou covariant |
| Héritage requis ? | Non | **Oui** |
| Résolution | À la **compilation** (types des args) | À l'**exécution** (type réel de l'objet) |
| Polymorphisme | Statique (compile-time) | Dynamique (runtime) |
| Annotation | aucune | `@Override` (recommandée) |

> **Moyen mnémotechnique** : overl**oa**ding = **o**ne class, **a**rguments changent → statique. Overr**i**ding = **i**nheritance, **i**dentique → dynamique.

### 8. Pourquoi le polymorphisme est puissant

L'overriding permet d'écrire du code qui manipule des objets par leur **type abstrait** tout en obtenant le **comportement concret** de chacun :

```java
Animal[] zoo = { new Dog(), new Cat(), new Animal() };
for (Animal a : zoo) {
    a.makeSound();   // each object responds with ITS OWN version
}
// Woof / Meow / Some sound
```

On peut ajouter une nouvelle espèce (`class Cow extends Animal`) **sans toucher** à la boucle. C'est l'**open/closed principle** : ouvert à l'extension, fermé à la modification.

---

## Commandes & outils

### Compiler et exécuter

```bash
javac Animal.java Dog.java Cat.java Main.java   # or: javac *.java
java Main
```

`javac` doit voir toutes les classes de la hiérarchie. Si elles sont dans le même dossier, `javac *.java` suffit.

### Snippet complet — les deux mécanismes côte à côte

```java
// Shape.java
public class Shape {
    public double area() { return 0; }
    public void draw() { System.out.println("Drawing a shape"); }
}

// Rectangle.java
public class Rectangle extends Shape {
    private double w, h;
    public Rectangle(double w, double h) { this.w = w; this.h = h; }

    @Override
    public double area() { return w * h; }          // OVERRIDING

    // OVERLOADING: two draw methods, different parameters
    public void draw(String color) {
        System.out.println("Drawing a " + color + " rectangle");
    }

    @Override
    public void draw() {                             // OVERRIDING
        System.out.println("Drawing a rectangle");
    }
}

// Main.java
public class Main {
    public static void main(String[] args) {
        Shape s = new Rectangle(3, 4);
        System.out.println(s.area());   // 12.0  -> overridden version (runtime)
        s.draw();                        // "Drawing a rectangle" -> overriding

        Rectangle r = new Rectangle(2, 5);
        r.draw();          // "Drawing a rectangle"        -> overloaded (no arg)
        r.draw("blue");    // "Drawing a blue rectangle"   -> overloaded (String)
    }
}
```

---

## Règles & style (linter)

Contraintes Holberton habituelles pour Java :

- **Nom du fichier = nom de la classe `public`** (`Rectangle` → `Rectangle.java`), casse respectée.
- **Pas de `package`** en tête de fichier.
- On **n'upload que les `.java`**, jamais les `.class`.
- Code compilant **sans erreur ni warning avec `javac` sur Ubuntu 20.04**.
- **Toujours annoter les redéfinitions avec `@Override`** : c'est à la fois une bonne pratique et un garde-fou contre les surcharges accidentelles.
- **Convention Google Java Style / checkstyle** : indentation 2 espaces, `PascalCase` pour les classes, `camelCase` pour méthodes/variables. Lancer checkstyle :

```bash
java -jar checkstyle.jar -c /google_checks.xml *.java
```

- `README.md` à la racine du projet **obligatoire**.

---

## En pratique

### Reconnaître ce qu'on te demande

- « Ajoute une version de la méthode qui accepte tel type » → **overloading** (même classe, params différents).
- « La sous-classe doit se comporter différemment » → **overriding** (héritage, `@Override`).

### Pièges classiques

- **Croire redéfinir alors qu'on surcharge.** Si tu changes la signature d'une méthode que tu voulais redéfinir (ex. un paramètre en plus), tu crées une **surcharge** dans la sous-classe, et le polymorphisme ne joue pas. `@Override` t'aurait alerté.
- **Deux surcharges qui ne diffèrent que par le retour** → ne compile pas.
- **Réduire la visibilité en redéfinissant** (`public` → `protected`) → erreur de compilation (« attempting to assign weaker access privileges »).
- **Ajouter une checked exception plus large** dans la redéfinition → interdit.
- **Confondre `static` hiding et overriding** : une `static` est résolue sur le type **déclaré**, pas sur l'objet réel. Pas de polymorphisme dynamique.
- **Oublier `super`** quand tu veux *compléter* le comportement parent au lieu de l'écraser.
- **Redéfinir `equals` sans `hashCode`** (cas fréquent dans la suite du cursus) : les deux vont ensemble.

---

## Ressources

Références fiables :

- [Oracle — The Java™ Tutorials : Overriding and Hiding Methods](https://docs.oracle.com/javase/tutorial/java/IandI/override.html)
- [Oracle — Defining Methods (overloading)](https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html)
- [Oracle — Polymorphism](https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html)
- [Oracle — `@Override` annotation (documentation)](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Override.html)
- [Baeldung — Method Overloading and Overriding in Java](https://www.baeldung.com/java-method-overload-override)
