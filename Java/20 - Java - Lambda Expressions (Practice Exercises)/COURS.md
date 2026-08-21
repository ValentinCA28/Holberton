# Cours — Java : Lambda Expressions (Practice Exercises)

Chapitre d'**entraînement** sur les expressions lambda. On y consolide la syntaxe des lambdas, les **interfaces fonctionnelles** du paquet `java.util.function` (`Function`, `Predicate`, `Consumer`, `Supplier`), les **références de méthode** (`::`), et l'usage des lambdas avec les collections (`forEach`, `removeIf`, `sort`). Ce cours récapitule l'essentiel puis donne des patrons prêts à réutiliser.

---

## À retenir

### 1. Qu'est-ce qu'une lambda ?

Une **lambda** est une **fonction anonyme** : un bloc de code qu'on passe comme une valeur. Elle remplace, en beaucoup plus court, une classe anonyme implémentant une interface à **une seule méthode**.

Avant (classe anonyme) :
```java
Runnable r = new Runnable() {
    @Override public void run() { System.out.println("hi"); }
};
```
Après (lambda) :
```java
Runnable r = () -> System.out.println("hi");
```

> **Analogie** : au lieu de remplir tout un formulaire administratif (classe anonyme) pour dire « exécute ceci », tu écris juste l'instruction sur un post-it (la lambda) et tu le donnes.

### 2. La syntaxe

```java
() -> 42                         // no parameter
x -> x * x                       // one parameter (parentheses optional)
(x, y) -> x + y                  // several parameters
(int x, int y) -> x + y          // explicit types (optional)
(x) -> {                         // block body with return
    int r = x * 2;
    return r;
}
```

Règles : parenthèses facultatives pour **un seul** paramètre ; accolades et `return` obligatoires seulement pour un **corps multi-instructions**.

### 3. Interface fonctionnelle — le support des lambdas

Une lambda ne peut cibler qu'une **interface fonctionnelle** : une interface avec **exactement une méthode abstraite** (SAM — *Single Abstract Method*). L'annotation `@FunctionalInterface` le documente et le fait vérifier par le compilateur :

```java
@FunctionalInterface
interface Operation {
    int apply(int a, int b);
}

Operation add = (a, b) -> a + b;
System.out.println(add.apply(2, 3));   // 5
```

### 4. Les interfaces fonctionnelles standard (`java.util.function`)

Inutile de réinventer : le JDK fournit les plus utiles.

| Interface | Méthode | Signature logique | Usage |
|---|---|---|---|
| `Predicate<T>` | `test(T)` | `T -> boolean` | filtrer, tester |
| `Function<T,R>` | `apply(T)` | `T -> R` | transformer |
| `Consumer<T>` | `accept(T)` | `T -> void` | agir (afficher…) |
| `Supplier<T>` | `get()` | `() -> T` | fournir/créer |
| `BiFunction<T,U,R>` | `apply(T,U)` | `(T,U) -> R` | deux entrées |
| `UnaryOperator<T>` | `apply(T)` | `T -> T` | même type |

```java
Predicate<Integer> isEven = n -> n % 2 == 0;
Function<String, Integer> length = String::length;
Consumer<String> printer = System.out::println;
Supplier<Double> random = Math::random;

System.out.println(isEven.test(4));     // true
System.out.println(length.apply("abc")); // 3
printer.accept("hello");
```

### 5. Composer les interfaces fonctionnelles

Elles ont des méthodes `default` pour se combiner :

```java
Predicate<Integer> positive = n -> n > 0;
Predicate<Integer> even = n -> n % 2 == 0;
Predicate<Integer> positiveEven = positive.and(even);   // combine
Predicate<Integer> notPositive = positive.negate();

Function<Integer, Integer> plus1 = n -> n + 1;
Function<Integer, Integer> times2 = n -> n * 2;
Function<Integer, Integer> combo = plus1.andThen(times2); // (n+1)*2
```

### 6. Les références de méthode (`::`)

Quand une lambda ne fait qu'**appeler une méthode existante**, on la remplace par une **référence de méthode**, plus lisible :

| Forme | Syntaxe | Équivaut à |
|---|---|---|
| Méthode statique | `Integer::parseInt` | `s -> Integer.parseInt(s)` |
| Méthode d'instance d'un objet | `System.out::println` | `x -> System.out.println(x)` |
| Méthode d'instance d'un type | `String::toUpperCase` | `s -> s.toUpperCase()` |
| Constructeur | `ArrayList::new` | `() -> new ArrayList<>()` |

### 7. Lambdas et collections

C'est l'usage quotidien : passer un comportement aux méthodes des collections.

```java
List<String> names = new ArrayList<>(List.of("Zoe", "ana", "Bob"));

names.forEach(System.out::println);                    // Consumer
names.removeIf(s -> s.length() < 3);                   // Predicate
names.sort(Comparator.comparing(String::toLowerCase)); // Comparator via lambda/ref
names.replaceAll(String::toUpperCase);                 // UnaryOperator
```

### 8. Portée et capture de variables

Une lambda peut **capturer** les variables locales de son contexte, mais elles doivent être **final ou effectively final** (non réassignées après) :

```java
int factor = 3;                    // effectively final
Function<Integer, Integer> f = n -> n * factor;   // OK
// factor = 4;  // would break the lambda -> compile error
```

Contrairement aux classes anonymes, `this` dans une lambda désigne l'objet **englobant**, pas la lambda elle-même.

---

## Commandes & outils

### Compiler et exécuter

```bash
javac Main.java
java Main
```

Imports fréquents :

```java
import java.util.function.*;   // Predicate, Function, Consumer, Supplier...
import java.util.*;            // List, ArrayList, Comparator...
```

### Snippet complet

```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        List<String> words = new ArrayList<>(List.of("kiwi", "fig", "banana", "apple"));

        // filter with a Predicate
        Predicate<String> longWord = w -> w.length() > 3;
        words.removeIf(longWord.negate());     // keep only long words
        System.out.println(words);             // [kiwi, banana, apple]

        // sort by length, then alphabetically
        words.sort(Comparator.comparingInt(String::length)
                             .thenComparing(Comparator.naturalOrder()));
        words.forEach(System.out::println);
    }
}
```

---

## Règles & style (linter)

Contraintes Holberton / Java standard :

- **Nom de fichier = nom du type public.** `public class Main` → `Main.java`.
- **Pas de `package`** : supprimer toute ligne `package ...;`.
- **N'uploader que les `.java`**, jamais les `.class`.
- **Compilation sur Ubuntu 20.04 avec `javac`.**
- **`@FunctionalInterface`** sur toute interface destinée aux lambdas : le compilateur garantit alors une seule méthode abstraite.
- **Préférer une référence de méthode** à une lambda triviale (`String::length` plutôt que `s -> s.length()`).
- **Style Google Java Style / checkstyle** :

```bash
java -jar checkstyle.jar -c /google_checks.xml Main.java
```

- **README.md obligatoire** à la racine du projet.

---

## En pratique

### Méthode pour un exercice « lambda »

1. Repérer l'interface fonctionnelle cible : quelle méthode unique, quelle signature ?
2. Choisir l'interface standard adaptée (`Predicate`, `Function`, `Consumer`, `Supplier`) plutôt qu'en créer une.
3. Écrire la lambda ; si elle ne fait qu'appeler une méthode, la remplacer par `::`.
4. La passer à une méthode de collection (`forEach`, `removeIf`, `sort`, `replaceAll`) ou l'appeler directement.

### Pièges classiques

- **Lambda sur une interface non fonctionnelle** (plusieurs méthodes abstraites) → erreur de compilation.
- **Variable capturée réassignée** → « variable used in lambda should be final or effectively final ».
- **Oublier `return`** dans un corps à accolades.
- **Confusion `this`** : dans une lambda, `this` n'est pas la lambda mais l'objet englobant.
- **Référence de méthode mal formée** : bien distinguer statique, instance liée, instance non liée.
- **Sur-utiliser les blocs** `{ ... }` là où une expression suffit — ça alourdit.

---

## Ressources

- [Oracle — The Java™ Tutorials : Lambda Expressions](https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html)
- [Oracle — Method References](https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html)
- [Oracle — API `java.util.function`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/function/package-summary.html)
- [Baeldung — Java 8 Lambda Expressions](https://www.baeldung.com/java-8-lambda-expressions-tips)
- [Baeldung — Method References in Java](https://www.baeldung.com/java-method-references)
- [Baeldung — Functional Interfaces in Java 8](https://www.baeldung.com/java-8-functional-interfaces)
