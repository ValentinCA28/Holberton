# Cours — Java : Generics (Practice Exercises)

Ce chapitre est un ensemble d'**exercices pratiques sur les generics**. Il ne s'agit pas de découvrir la théorie mais de la mettre en œuvre : écrire des **classes**, des **interfaces** et des **méthodes** paramétrées par un type, poser des **bornes** (`extends`, `super`), manipuler les **wildcards** (`?`) et comprendre pourquoi tout cela n'existe qu'à la compilation. L'objectif : savoir concevoir du code **réutilisable et typé sûrement**, où le compilateur attrape les erreurs de type à ta place.

---

## À retenir

### 1. Le problème que les generics résolvent

Avant les generics (Java 1.4 et avant), une collection stockait des `Object`. On y mettait n'importe quoi, et on **castait** à la sortie — au risque d'un plantage à l'exécution :

```java
List names = new ArrayList();     // raw type, holds Object
names.add("Alice");
names.add(42);                    // compiles fine... but wrong
String s = (String) names.get(1); // ClassCastException at RUNTIME
```

Un generic **paramètre le type** de ce que manipule une classe. Le compilateur connaît alors le type réel et refuse tout ce qui ne colle pas :

```java
List<String> names = new ArrayList<>();
names.add("Alice");
names.add(42);        // COMPILE ERROR: caught immediately
String s = names.get(0); // no cast needed
```

> **Idée centrale** : un generic déplace la détection d'erreur du **runtime** vers la **compilation**. Une `ClassCastException` évitée est un bug qui n'atteindra jamais la production.

### 2. Classe générique

On déclare un **paramètre de type** entre chevrons après le nom de la classe. C'est une variable qui représente « un type quelconque, fixé plus tard par l'utilisateur ».

```java
public class Box<T> {
    private T content;

    public void set(T content) { this.content = content; }
    public T get() { return content; }
}
```

À l'usage, on **substitue** `T` par un type concret :

```java
Box<String> b = new Box<>();
b.set("hello");
String s = b.get();   // typed, no cast
```

Conventions de nommage des paramètres de type (une seule lettre majuscule) :

| Lettre | Signification |
|---|---|
| `T` | Type (le cas général) |
| `E` | Element (collections) |
| `K`, `V` | Key, Value (maps) |
| `N` | Number |
| `R` | Return type |

Une classe peut avoir **plusieurs paramètres** : `class Pair<K, V> { ... }`.

### 3. Interface générique

Même principe pour les interfaces. L'implémentation choisit ou propage le type :

```java
public interface Container<T> {
    void add(T item);
    T get(int index);
}

// implementation fixing the type
public class StringBag implements Container<String> {
    public void add(String item) { /* ... */ }
    public String get(int index) { /* ... */ }
}

// implementation staying generic
public class Bag<T> implements Container<T> {
    public void add(T item) { /* ... */ }
    public T get(int index) { return null; }
}
```

Beaucoup d'interfaces du JDK sont génériques : `List<E>`, `Comparable<T>`, `Comparator<T>`, `Iterable<E>`.

### 4. Méthode générique

Une **méthode** peut être générique indépendamment de sa classe. Le paramètre de type se déclare **avant le type de retour** :

```java
public class Utils {
    public static <T> T firstOrNull(T[] array) {
        return array.length > 0 ? array[0] : null;
    }

    // swap two elements in an array of any type
    public static <T> void swap(T[] a, int i, int j) {
        T tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }
}
```

Le type est **inféré** à l'appel, on n'a presque jamais à l'écrire :

```java
String[] words = {"a", "b"};
String first = Utils.firstOrNull(words);  // T inferred as String
Utils.<String>swap(words, 0, 1);          // explicit type (rarely needed)
```

### 5. Bornes : `extends`

Un paramètre de type **non borné** ne connaît que les méthodes d'`Object`. Pour exiger davantage, on pose une **borne supérieure** avec `extends` : « T est un sous-type de… ».

```java
// works for any Number: Integer, Double, Long...
public static <T extends Number> double sum(List<T> list) {
    double total = 0;
    for (T n : list) {
        total += n.doubleValue();   // doubleValue() exists because T is a Number
    }
    return total;
}
```

On peut cumuler plusieurs bornes avec `&` (une seule classe, autant d'interfaces qu'on veut) :

```java
public static <T extends Number & Comparable<T>> T max(List<T> list) { ... }
```

> **Note** : le mot-clé est **toujours `extends`**, même quand la borne est une interface. Il n'y a pas de `implements` dans une borne générique.

### 6. Wildcards : `?`, `? extends`, `? super`

Le **wildcard** `?` représente un type **inconnu**. Il sert quand on manipule un generic sans se soucier de son paramètre exact.

| Forme | Nom | Sens | On peut… |
|---|---|---|---|
| `List<?>` | unbounded | liste d'un type inconnu | **lire** en `Object`, pas ajouter (sauf `null`) |
| `List<? extends T>` | upper bounded | liste de T ou d'un sous-type | **lire** en `T` (producteur) |
| `List<? super T>` | lower bounded | liste de T ou d'un super-type | **écrire** des `T` (consommateur) |

```java
// upper bounded: I only READ Numbers out of the list
public static double sumAll(List<? extends Number> list) {
    double total = 0;
    for (Number n : list) total += n.doubleValue();
    return total;
}

// lower bounded: I only WRITE Integers into the list
public static void addNumbers(List<? super Integer> list) {
    for (int i = 1; i <= 5; i++) list.add(i);
}
```

> **Règle PECS — Producer Extends, Consumer Super.** Si la structure **produit** des valeurs que tu lis, utilise `? extends`. Si elle **consomme** des valeurs que tu écris, utilise `? super`. C'est la boussole pour choisir le bon wildcard.

### 7. Type erasure : les generics n'existent qu'à la compilation

Point conceptuel majeur, souvent testé. À la compilation, le compilateur **vérifie** les types puis les **efface** (*type erasure*) : dans le bytecode, `Box<String>` et `Box<Integer>` deviennent le même `Box`, où `T` est remplacé par `Object` (ou par sa borne).

Conséquences concrètes :

```java
Box<String> a = new Box<>();
Box<Integer> b = new Box<>();
System.out.println(a.getClass() == b.getClass()); // true! same runtime class

// interdit : on ne peut pas créer un tableau ou un objet d'un type paramétré
// T[] arr = new T[10];        // COMPILE ERROR: generic array creation
// if (obj instanceof Box<String>) // COMPILE ERROR: cannot check erased type
```

- Pas de `new T()` ni `new T[]`. Le type n'existe plus à l'exécution.
- Pas de type primitif comme paramètre : `Box<int>` est interdit, il faut le **wrapper** `Box<Integer>` (autoboxing).
- Un `List<String>` et un `List<Integer>` partagent la même classe : impossible de les distinguer par réflexion.

---

## Commandes & outils

### Le flux : `javac` puis `java`

Comme tout projet Java, on compile le source en bytecode puis on exécute la classe qui contient `main` :

```bash
javac Box.java Main.java   # compiles both -> Box.class, Main.class
java Main                  # runs the program
```

### Diamond operator `<>`

Depuis Java 7, on n'a pas à répéter le type à droite : le compilateur l'**infère**.

```java
Map<String, List<Integer>> m = new HashMap<>();  // <> instead of <String, List<Integer>>
```

### Exemple complet minimal

```java
public class Pair<K, V> {
    private final K key;
    private final V value;

    public Pair(K key, V value) {
        this.key = key;
        this.value = value;
    }

    public K getKey() { return key; }
    public V getValue() { return value; }

    @Override
    public String toString() {
        return key + "=" + value;
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Pair<String, Integer> age = new Pair<>("Alice", 30);
        System.out.println(age);            // Alice=30
        System.out.println(age.getValue()); // 30 (typed as Integer)
    }
}
```

### Méthode générique + borne, en action

```java
import java.util.List;
import java.util.Arrays;

public class MaxFinder {
    public static <T extends Comparable<T>> T max(List<T> list) {
        T best = list.get(0);
        for (T item : list) {
            if (item.compareTo(best) > 0) best = item;
        }
        return best;
    }

    public static void main(String[] args) {
        List<Integer> nums = Arrays.asList(3, 9, 2, 7);
        System.out.println(max(nums));                 // 9
        System.out.println(max(Arrays.asList("b", "z", "a"))); // z
    }
}
```

---

## Règles & style (linter)

Contraintes Holberton habituelles pour Java :

- **Nom de classe = nom de fichier** : `public class Box` doit être dans `Box.java`. Respecter la casse. Sinon `javac` refuse : `class Box is public, should be declared in a file named Box.java`.
- **Pas de `package`** : supprimer toute ligne `package ...;` ajoutée par l'IDE.
- **N'uploader que les `.java`** : jamais les `.class` générés. Le correcteur recompile.
- **Compilation sur Ubuntu 20.04 avec `javac`** : ton code doit compiler proprement dans cet environnement, sans dépendance à un IDE.
- **Contraintes de lignes** : certaines tâches limitent le nombre de lignes. Vérifier l'énoncé et compter avec `wc -l Fichier.java`.
- **Style Google Java / checkstyle** : indentation cohérente, `UpperCamelCase` pour les classes, `lowerCamelCase` pour méthodes et variables, `UPPER_SNAKE_CASE` pour les constantes `static final`. Les paramètres de type sont une **seule lettre majuscule** (`T`, `E`, `K`, `V`).

Lancer un linter checkstyle (si `checkstyle.jar` et un fichier de config Google sont fournis) :

```bash
java -jar checkstyle.jar -c google_checks.xml Box.java
```

À défaut, respecter les conventions Google Java Style Guide (indentation 2 espaces, accolade ouvrante en fin de ligne, pas de tabulations).

---

## En pratique

Pour chaque exercice :

1. Créer `NomClasse.java` avec une classe `public` du même nom.
2. Décider **qui** est générique : la classe entière (`class X<T>`), juste une méthode (`<T> ... method(...)`), ou une interface.
3. Compiler `javac NomClasse.java`, tester avec un `Main` qui instancie plusieurs types.

Pièges classiques à surveiller :

- **Raw types** : `Box b = new Box();` compile mais perd tout le bénéfice des generics (avertissement `unchecked`). Toujours paramétrer : `Box<String> b = new Box<>();`.
- **Types primitifs interdits** : `List<int>` n'existe pas → `List<Integer>`. L'autoboxing convertit `int`↔`Integer` automatiquement.
- **`extends` pour tout borner**, même une interface (`<T extends Comparable<T>>`), jamais `implements`.
- **Confondre paramètre et argument de type** : `<T>` dans la déclaration = variable ; `<String>` à l'usage = valeur concrète.
- **`new T()` / `new T[]` impossibles** (type erasure). Contourner en passant un `Class<T>` ou une `factory` si un exercice l'exige.
- **PECS** : `? extends` pour lire, `? super` pour écrire. Se tromper de wildcard fait échouer la compilation avec un message obscur sur les captures de type.
- **Un `README.md`** à la racine du projet est requis par le dépôt Holberton.

---

## Ressources

Références fiables :

- [Oracle — The Java™ Tutorials : Generics](https://docs.oracle.com/javase/tutorial/java/generics/index.html)
- [Oracle — Generic Types, Methods, Bounded Type Parameters](https://docs.oracle.com/javase/tutorial/java/generics/types.html)
- [Oracle — Wildcards et PECS (Guidelines for Wildcard Use)](https://docs.oracle.com/javase/tutorial/java/generics/wildcardGuidelines.html)
- [Oracle — Type Erasure](https://docs.oracle.com/javase/tutorial/java/generics/erasure.html)
- [Baeldung — Java Generics](https://www.baeldung.com/java-generics)
