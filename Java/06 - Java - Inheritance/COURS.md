# Cours — Java : Inheritance

L'héritage est l'un des quatre piliers de la programmation orientée objet (avec l'encapsulation, le polymorphisme et l'abstraction). Il permet à une classe de **réutiliser** et **spécialiser** le code d'une autre classe, au lieu de tout réécrire. Ce chapitre explique le mot-clé `extends`, la classe universelle `Object`, l'appel au parent avec `super`, la redéfinition (`@Override`), les classes/méthodes `abstract` et `final`, ainsi que le polymorphisme qui découle naturellement de l'héritage.

---

## À retenir

### 1. Le principe : « is-a » (est-un)

L'héritage modélise une relation **« est-un »** entre deux classes. Un `Dog` **est un** `Animal`. Un `Car` **est un** `Vehicle`. La classe qui hérite (la **sous-classe** / *subclass* / classe fille) récupère automatiquement les attributs et méthodes de la classe dont elle hérite (la **super-classe** / *superclass* / classe parente).

> **Analogie** : une super-classe est un **moule générique**. La sous-classe reprend le moule complet, puis y ajoute ou modifie des détails. Un `Animal` sait `eat()` ; un `Dog` sait `eat()` **sans le réécrire**, et sait en plus `bark()`.

Le bénéfice est double : **réutilisation** (on n'écrit le code commun qu'une fois) et **organisation** (une hiérarchie claire du général au spécifique).

> **Attention** : ne confonds pas « is-a » (héritage) et « has-a » (composition). Une `Car` **a un** `Engine` — ce n'est PAS de l'héritage, mais de la composition (un attribut). N'utilise l'héritage que quand la relation « est-un » est vraie.

### 2. `extends` : déclarer l'héritage

Une classe hérite d'une seule autre avec le mot-clé `extends` :

```java
public class Animal {
    protected String name;

    public void eat() {
        System.out.println(name + " is eating");
    }
}

public class Dog extends Animal {   // Dog IS-A Animal
    public void bark() {
        System.out.println(name + " says: Woof");   // name inherited
    }
}
```

`Dog` dispose maintenant de `eat()` **et** de `bark()`, plus de l'attribut `name` hérité.

> **Java n'a pas d'héritage multiple de classes** : une classe ne peut avoir qu'**un seul parent** direct (`extends UneSeuleClasse`). Cela évite le « problème du diamant » (ambiguïté quand deux parents fournissent la même méthode). L'héritage multiple de *comportement* se fait via les **interfaces** (chapitre suivant).

### 3. La classe `Object` : la racine de tout

En Java, **toute classe hérite implicitement de `Object`**. Si tu n'écris pas `extends`, le compilateur ajoute `extends Object`. `Object` est donc l'ancêtre commun de toutes les classes.

De ce fait, tout objet possède ces méthodes héritées de `Object`, faites pour être redéfinies :

| Méthode | Rôle | Comportement par défaut |
|---|---|---|
| `toString()` | représentation texte de l'objet | `NomClasse@1b6d3586` (hexa peu lisible) |
| `equals(Object o)` | égalité **logique** de deux objets | compare les références (comme `==`) |
| `hashCode()` | code de hachage (pour `HashMap`, `HashSet`) | dépend de l'adresse mémoire |
| `getClass()` | l'objet `Class` décrivant le type réel | — |

On redéfinit très souvent `toString()` pour un affichage lisible, et `equals()`/`hashCode()` **ensemble** dès qu'on veut comparer des objets par contenu.

### 4. Les modificateurs d'accès et l'héritage

L'héritage n'expose que ce que la visibilité autorise :

| Modificateur | Visible depuis la sous-classe ? | Portée |
|---|---|---|
| `public` | oui | partout |
| `protected` | **oui** | même package **+ sous-classes** |
| *(package-private, rien)* | seulement si même package | même package |
| `private` | **non** | classe seule |

`protected` est le modificateur « pensé pour l'héritage » : il ouvre l'accès aux classes filles sans rendre le membre totalement public. Un attribut `private` du parent existe bien dans l'objet fille, mais n'est **pas accessible directement** par son nom — il faut passer par un getter/setter hérité.

### 5. `super` : appeler le parent

Le mot-clé `super` référence la partie « parente » de l'objet. Deux usages :

**a) `super(...)` — appeler le constructeur du parent.** Il doit être la **première instruction** du constructeur de la sous-classe :

```java
public class Animal {
    protected String name;
    public Animal(String name) {
        this.name = name;
    }
}

public class Dog extends Animal {
    private String breed;
    public Dog(String name, String breed) {
        super(name);        // must be first line: builds the Animal part
        this.breed = breed;
    }
}
```

**b) `super.methode()` — appeler la version du parent** d'une méthode redéfinie (utile pour *étendre* un comportement plutôt que le remplacer entièrement).

> **Règle du constructeur** : si tu n'écris pas `super(...)`, Java insère automatiquement un appel à `super()` (le constructeur **sans argument** du parent). Si le parent n'a **pas** de constructeur sans argument, tu **dois** appeler `super(...)` explicitement, sinon erreur de compilation.

### 6. Redéfinition (`@Override`) vs surcharge (overloading)

Deux notions à ne pas confondre :

- **Overriding (redéfinition)** : la sous-classe fournit une **nouvelle implémentation** d'une méthode héritée, avec **exactement la même signature** (même nom, mêmes paramètres, type de retour compatible). C'est le mécanisme central du polymorphisme.
- **Overloading (surcharge)** : plusieurs méthodes portent le **même nom** mais des **paramètres différents**, dans la même classe. Ça n'a rien à voir avec l'héritage.

```java
public class Animal {
    public void makeSound() {
        System.out.println("Some generic sound");
    }
}

public class Cat extends Animal {
    @Override
    public void makeSound() {                 // same signature => override
        System.out.println("Meow");
    }
}
```

> **Toujours annoter `@Override`.** Cette annotation n'est pas obligatoire, mais elle demande au compilateur de **vérifier** que tu redéfinis bien une méthode existante. Une faute de frappe (`makeSund`) déclencherait alors une erreur de compilation au lieu de créer silencieusement une nouvelle méthode qui ne serait jamais appelée.

### 7. Classes et méthodes `abstract`

Une **classe abstraite** représente un concept trop général pour être instancié directement. On ne peut pas faire `new Animal()` si `Animal` est abstraite : elle sert de base commune.

Une **méthode abstraite** est déclarée **sans corps** : elle impose aux sous-classes de fournir l'implémentation.

```java
public abstract class Shape {
    public abstract double area();          // no body: subclasses MUST implement

    public void describe() {                // concrete method: shared code
        System.out.println("Area = " + area());
    }
}

public class Circle extends Shape {
    private double radius;
    public Circle(double radius) { this.radius = radius; }

    @Override
    public double area() {                  // mandatory implementation
        return Math.PI * radius * radius;
    }
}
```

Points clés :
- Une classe qui contient **au moins une** méthode abstraite **doit** être `abstract`.
- Une classe abstraite **peut** contenir des méthodes concrètes (avec corps) et des attributs — c'est sa différence majeure avec une interface historique.
- Une sous-classe concrète **doit** implémenter toutes les méthodes abstraites héritées, sinon elle doit rester abstraite elle aussi.

### 8. Polymorphisme : un type, plusieurs comportements

Le **polymorphisme** est la conséquence la plus puissante de l'héritage : une variable du type parent peut référencer un objet de n'importe quelle sous-classe, et l'appel de méthode exécute la version **réelle** de l'objet.

```java
Animal a = new Cat();     // parent reference, child object
a.makeSound();            // prints "Meow" (Cat's version), decided at RUNTIME
```

C'est le **dynamic dispatch** (liaison tardive) : Java choisit la méthode selon le **type réel** de l'objet à l'exécution, pas selon le type déclaré de la variable. Cela permet d'écrire du code générique :

```java
Animal[] zoo = { new Cat(), new Dog(), new Cat() };
for (Animal animal : zoo) {
    animal.makeSound();   // each one speaks with its own voice
}
```

### 9. `instanceof` et le downcasting

Une référence parente ne « voit » que les membres du type parent. Pour rappeler qu'un objet est en réalité d'un type plus spécifique, on **caste vers le bas** (downcasting), en vérifiant d'abord avec `instanceof` :

```java
Animal a = new Dog("Rex", "Labrador");
if (a instanceof Dog) {
    Dog d = (Dog) a;        // safe downcast
    d.bark();               // now bark() is accessible
}
```

Sans le test `instanceof`, un cast vers le mauvais type lève une `ClassCastException` à l'exécution.

### 10. `final` : bloquer l'héritage ou la redéfinition

Le mot-clé `final` **empêche** l'extension :

- `final class` : la classe **ne peut pas** être héritée (ex. `String` est `final`).
- `final method` : la méthode **ne peut pas** être redéfinie par une sous-classe.
- `final` sur une variable : sa valeur ne peut plus changer (constante).

On l'utilise pour **verrouiller** un comportement critique qu'aucune sous-classe ne doit altérer.

### Récapitulatif : `abstract` vs `final`

| | `abstract` | `final` |
|---|---|---|
| Sur une classe | doit être héritée, ne s'instancie pas | ne peut PAS être héritée |
| Sur une méthode | doit être implémentée par la fille | ne peut PAS être redéfinie |
| Intention | « complète-moi » | « ne me touche pas » |

Les deux sont **contradictoires** : une classe ou une méthode ne peut pas être à la fois `abstract` et `final`.

---

## Commandes & outils

### Compiler une hiérarchie de classes

Chaque classe `public` vit dans son propre fichier. `javac` compile automatiquement les classes dépendantes si elles sont dans le même dossier :

```bash
javac Animal.java Dog.java Main.java   # or simply: javac *.java
java Main
```

`javac` résout les `extends` : si `Main` utilise `Dog` qui `extends Animal`, compiler `Main.java` déclenche la compilation d'`Animal.java` et `Dog.java` s'ils ne sont pas déjà à jour.

### Snippet 1 — hiérarchie complète avec `super` et `@Override`

```java
public class Animal {
    protected String name;

    public Animal(String name) {
        this.name = name;
    }

    public void makeSound() {
        System.out.println(name + " makes a sound");
    }

    @Override
    public String toString() {
        return "Animal(" + name + ")";
    }
}
```

```java
public class Dog extends Animal {
    public Dog(String name) {
        super(name);                 // call Animal's constructor
    }

    @Override
    public void makeSound() {
        System.out.println(name + " barks: Woof");
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog("Rex");   // polymorphism
        a.makeSound();               // Rex barks: Woof
        System.out.println(a);       // Animal(Rex)  <- uses toString()
    }
}
```

### Snippet 2 — classe abstraite et polymorphisme

```java
public abstract class Shape {
    public abstract double area();
}

public class Rectangle extends Shape {
    private double w, h;
    public Rectangle(double w, double h) { this.w = w; this.h = h; }
    @Override public double area() { return w * h; }
}

public class Circle extends Shape {
    private double r;
    public Circle(double r) { this.r = r; }
    @Override public double area() { return Math.PI * r * r; }
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Rectangle(3, 4), new Circle(2) };
        for (Shape s : shapes) {
            System.out.printf("%.2f%n", s.area());   // 12.00, then 12.57
        }
    }
}
```

### Snippet 3 — redéfinir `equals()` et `hashCode()`

Dès qu'on veut comparer des objets par contenu (ou les mettre dans un `HashSet`), on redéfinit les deux ensemble :

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;
    if (o == null || getClass() != o.getClass()) return false;
    Dog other = (Dog) o;
    return name.equals(other.name);
}

@Override
public int hashCode() {
    return name.hashCode();
}
```

---

## Règles & style (linter)

Contraintes Holberton pour tout projet Java :

- **Nom de classe = nom de fichier.** `public class Dog` doit être dans `Dog.java` (casse comprise). `javac` refuse sinon.
- **Un fichier `public` = une classe `public`.** Chaque classe publique de la hiérarchie a son propre fichier `.java`.
- **Pas de `package`.** Supprime toute ligne `package ...;` ajoutée par l'IDE.
- **N'uploader que les `.java`.** Jamais les `.class` générés par la compilation.
- **Compilation sur Ubuntu 20.04 avec `javac`** : ton code doit compiler sans dépendre d'une fonctionnalité d'IDE.
- **Style Google Java / checkstyle** : indentation cohérente (souvent 2 ou 4 espaces), accolade ouvrante sur la même ligne, `UpperCamelCase` pour les classes, `lowerCamelCase` pour méthodes et variables, `UPPER_SNAKE_CASE` pour les constantes `final`.

Lancer un contrôle de style checkstyle (si le projet fournit une config) :

```bash
java -jar checkstyle.jar -c /google_checks.xml *.java
```

Bonnes pratiques propres à l'héritage :
- Toujours annoter les redéfinitions avec `@Override`.
- Préférer `protected` à `public` pour les membres destinés aux sous-classes.
- Ne pas exposer les attributs en `public` : garder `private`/`protected` + getters.

---

## En pratique

### Démarche pour un exercice d'héritage

1. Identifie la relation « est-un » : quelle classe est le concept général (parent), lesquelles sont les spécialisations (filles) ?
2. Mets le code commun dans le parent (attributs `protected`, méthodes partagées).
3. Dans chaque fille : `extends Parent`, appelle `super(...)` dans le constructeur, redéfinis ce qui doit changer avec `@Override`.
4. Compile toute la hiérarchie (`javac *.java`) et teste le polymorphisme depuis un `Main`.

### Pièges classiques

- **Oublier `super(...)` quand le parent n'a pas de constructeur par défaut** → erreur `constructor Animal in class Animal cannot be applied to given types`. Ajoute l'appel explicite en première ligne.
- **`super(...)` pas en première ligne** → erreur de compilation `call to super must be first statement`.
- **Croire qu'on hérite des `private`** : ils existent dans l'objet mais ne sont pas accessibles par leur nom depuis la fille ; passe par un getter/setter hérité.
- **Faute de frappe dans une redéfinition** sans `@Override` : Java crée une nouvelle méthode et la version parente reste appelée → bug silencieux. Annoter `@Override` transforme ça en erreur claire.
- **Vouloir instancier une classe abstraite** (`new Shape()`) → erreur `Shape is abstract; cannot be instantiated`.
- **Downcast sans `instanceof`** → `ClassCastException` à l'exécution.
- **Confondre override et overload** : signature identique = override ; paramètres différents = overload.
- **Un `README.md` à la racine du projet est obligatoire** (règle du dépôt Holberton).

---

## Ressources

Référence du projet :

- [Holberton · projet #3248 — Java : Inheritance](https://intranet.hbtn.io/projects/3248)

Références fiables ajoutées :

- [Oracle — The Java™ Tutorials : Inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
- [Oracle — Overriding and Hiding Methods](https://docs.oracle.com/javase/tutorial/java/IandI/override.html)
- [Oracle — Abstract Methods and Classes](https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html)
- [Oracle — Documentation de la classe `Object`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html)
- [Baeldung — Inheritance in Java](https://www.baeldung.com/java-inheritance)
