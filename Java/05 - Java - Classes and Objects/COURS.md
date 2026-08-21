# Cours — Java : Classes and Objects

Ce chapitre pose les fondations de la **programmation orientée objet** en Java : la différence entre une **classe** (le plan) et un **objet** (l'exemplaire construit), les **attributs** et **méthodes**, l'**encapsulation** via `private` + getters/setters, les **constructeurs**, le mot-clé `this`, et les membres `static`. C'est le socle sur lequel reposent tous les chapitres suivants (héritage, interfaces, polymorphisme).

---

## À retenir

### 1. Classe vs objet

Une **classe** décrit un type : quelles données il contient et ce qu'il sait faire. Un **objet** (ou instance) est une occurrence concrète de cette classe, créée avec `new`.

> **Analogie** : la classe est le **plan d'architecte** d'une maison ; l'objet est une **maison réellement construite** à partir de ce plan. Un seul plan, autant de maisons qu'on veut, chacune avec sa propre adresse et sa propre couleur.

```java
public class Dog {          // the class = the blueprint
    String name;
    int age;
}

Dog rex = new Dog();        // rex = one object (instance)
rex.name = "Rex";
rex.age = 3;
```

### 2. Attributs (fields) et méthodes

- **Attributs** = l'**état** de l'objet (ses données).
- **Méthodes** = le **comportement** (ce qu'il sait faire).

```java
public class Dog {
    String name;                 // field (state)

    void bark() {                // method (behavior)
        System.out.println(name + " says Woof!");
    }
}
```

### 3. Encapsulation — le principe central

L'**encapsulation** consiste à **cacher l'état interne** (`private`) et à n'exposer qu'une interface contrôlée (méthodes publiques). Cela protège les invariants de l'objet : personne ne peut mettre un âge négatif si le setter le refuse.

```java
public class Dog {
    private String name;
    private int age;

    public int getAge() {            // getter
        return age;
    }

    public void setAge(int age) {    // setter with validation
        if (age < 0) {
            throw new IllegalArgumentException("age must be >= 0");
        }
        this.age = age;
    }
}
```

> **Analogie** : le tableau de bord d'une voiture. Tu tournes le volant (méthode publique) sans jamais toucher directement aux biellettes de direction (champ privé). Le constructeur garantit que le mécanisme reste cohérent.

Les modificateurs d'accès, du plus fermé au plus ouvert :

| Modificateur | Visible depuis |
|---|---|
| `private` | la classe elle-même uniquement |
| *(rien)* / package | les classes du même package |
| `protected` | package + sous-classes |
| `public` | partout |

### 4. Les constructeurs

Le **constructeur** initialise un objet à sa création. Il porte **le nom exact de la classe** et n'a **pas de type de retour** :

```java
public class Dog {
    private String name;
    private int age;

    public Dog(String name, int age) {   // constructor
        this.name = name;
        this.age = age;
    }
}

Dog rex = new Dog("Rex", 3);
```

- Si tu n'écris **aucun** constructeur, Java en fournit un **par défaut** (sans argument).
- Dès que tu écris **un** constructeur, le constructeur par défaut disparaît — il faut le réécrire si tu le veux.
- On peut **surcharger** (overload) plusieurs constructeurs avec des signatures différentes.

### 5. Le mot-clé `this`

`this` désigne **l'objet courant**. Deux usages :

1. Lever l'ambiguïté quand un paramètre porte le même nom qu'un champ :
```java
public void setName(String name) {
    this.name = name;   // this.name = field, name = parameter
}
```
2. Appeler un autre constructeur de la même classe (**chaînage**) :
```java
public Dog(String name) {
    this(name, 0);      // calls Dog(String, int)
}
```

### 6. Membres `static` — la classe plutôt que l'instance

Un membre `static` appartient à **la classe**, pas à chaque objet. Il est partagé par toutes les instances et s'accède via le nom de la classe :

```java
public class Dog {
    private static int count = 0;   // shared by all dogs

    public Dog() {
        count++;                    // one more dog created
    }

    public static int getCount() {  // static method
        return count;
    }
}

new Dog(); new Dog();
System.out.println(Dog.getCount());  // 2
```

> **Instance vs static** : un champ d'instance (`name`) a une valeur **par objet** ; un champ `static` (`count`) a **une seule** valeur partagée. Une méthode `static` ne peut pas utiliser `this` ni les champs d'instance directement.

### 7. `toString()` — représenter un objet en texte

Par défaut, afficher un objet donne quelque chose comme `Dog@1b6d3586`. On **redéfinit** `toString()` pour un affichage lisible :

```java
@Override
public String toString() {
    return "Dog{name='" + name + "', age=" + age + "}";
}
// System.out.println(rex) -> Dog{name='Rex', age=3}
```

### 8. Références et `null`

Une variable objet contient une **référence** (une adresse), pas l'objet lui-même. Deux variables peuvent pointer le **même** objet. Une référence non initialisée vaut `null` ; y accéder lève un `NullPointerException`.

```java
Dog a = new Dog("Rex", 3);
Dog b = a;              // b points to the SAME object as a
b.setAge(4);
System.out.println(a.getAge());  // 4 (same object!)
```

### 9. `==` vs `.equals()`

- `==` compare les **références** (est-ce le même objet en mémoire ?).
- `.equals()` compare le **contenu** — à condition de l'avoir redéfini (sinon `.equals()` se comporte comme `==`).

Pour comparer des objets par valeur, on redéfinit `equals()` **et** `hashCode()` ensemble.

---

## Commandes & outils

### Compiler et exécuter

```bash
javac Dog.java Main.java     # compile all classes used
java Main                    # run the class containing main()
```

### Snippet complet

```java
public class Rectangle {
    private double width;
    private double height;

    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    public double area() {
        return width * height;
    }

    public double perimeter() {
        return 2 * (width + height);
    }

    @Override
    public String toString() {
        return "Rectangle{" + width + " x " + height + "}";
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle(4, 3);
        System.out.println(r);              // Rectangle{4.0 x 3.0}
        System.out.println("Area: " + r.area());       // 12.0
        System.out.println("Perimeter: " + r.perimeter()); // 14.0
    }
}
```

---

## Règles & style (linter)

Contraintes Holberton / Java standard :

- **Nom de fichier = nom de la classe publique.** `public class Rectangle` → `Rectangle.java`.
- **Pas de `package`** : supprimer toute ligne `package ...;`.
- **N'uploader que les `.java`**, jamais les `.class`.
- **Compilation sur Ubuntu 20.04 avec `javac`.**
- **Encapsulation attendue** : champs `private`, accès par getters/setters `public`.
- **Convention de nommage** : classes en `PascalCase`, méthodes/champs en `camelCase`, constantes `static final` en `UPPER_CASE`.
- **Style Google Java Style / checkstyle** : indentation 4 espaces, accolade en fin de ligne, un espace après les mots-clés. Si config fournie :

```bash
java -jar checkstyle.jar -c /google_checks.xml Rectangle.java
```

- **README.md obligatoire** à la racine du projet.

---

## En pratique

### Marche à suivre

1. Créer `MaClasse.java` avec les champs `private`.
2. Écrire un ou plusieurs constructeurs (utiliser `this.` pour les affectations).
3. Ajouter getters/setters et méthodes métier.
4. Redéfinir `toString()` pour le débogage.
5. Tester dans une classe `Main` avec `main`.

### Pièges classiques

- **Oublier `this.`** dans un setter : `name = name;` n'affecte rien (le paramètre à lui-même).
- **Rendre les champs `public`** : casse l'encapsulation, souvent refusé par le correcteur.
- **Appeler une méthode d'instance depuis `static main`** sans créer d'objet d'abord.
- **`NullPointerException`** : utiliser une référence jamais initialisée avec `new`.
- **Confondre `==` (références) et `.equals()` (contenu).**
- **Constructeur avec un type de retour** (`public void Dog(...)`) → ce n'est plus un constructeur mais une méthode ordinaire.

---

## Ressources

- [Oracle — The Java™ Tutorials : Classes and Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/index.html)
- [Oracle — Providing Constructors for Your Classes](https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html)
- [Oracle — Controlling Access to Members of a Class](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html)
- [Oracle — Understanding Class Members (static)](https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html)
- [Baeldung — A Guide to the this Keyword in Java](https://www.baeldung.com/java-this)
- [W3Schools — Java Classes and Objects](https://www.w3schools.com/java/java_classes.asp)
