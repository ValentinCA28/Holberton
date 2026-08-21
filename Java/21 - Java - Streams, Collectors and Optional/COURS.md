# Cours — Java : Streams, Collectors and Optional

Ce chapitre introduit l'**API Stream** (Java 8+), une façon **déclarative** de traiter des séquences de données — filtrer, transformer, agréger — sans boucles explicites. On y voit la chaîne source → opérations intermédiaires → opération terminale, les **Collectors** pour rassembler les résultats, et **`Optional`** pour représenter proprement « une valeur ou rien » sans `null`.

---

## À retenir

### 1. Qu'est-ce qu'un Stream ?

Un `Stream<T>` est une **séquence d'éléments** sur laquelle on enchaîne des opérations. Ce n'est **pas** une collection : il ne stocke rien, il **décrit un traitement**. On passe du *comment* (boucles, index, accumulateurs) au *quoi* (« garde les pairs, double-les, additionne-les »).

Boucle impérative :
```java
int sum = 0;
for (int n : numbers) {
    if (n % 2 == 0) sum += n * n;
}
```
Version stream, déclarative :
```java
int sum = numbers.stream()
                 .filter(n -> n % 2 == 0)
                 .map(n -> n * n)
                 .reduce(0, Integer::sum);
```

> **Analogie** : une chaîne de production. Les objets défilent sur un tapis (la source), passent par des postes qui les trient et les transforment (opérations intermédiaires), et arrivent à un poste final qui les emballe (opération terminale).

### 2. L'anatomie d'un pipeline

Trois parties toujours dans cet ordre :

1. **Source** : `collection.stream()`, `Stream.of(...)`, `IntStream.range(...)`, `Arrays.stream(arr)`.
2. **Opérations intermédiaires** (lazy, renvoient un Stream, chaînables) : `filter`, `map`, `sorted`, `distinct`, `limit`, `skip`, `peek`.
3. **Opération terminale** (déclenche l'exécution, produit un résultat) : `collect`, `forEach`, `count`, `reduce`, `findFirst`, `anyMatch`, `sum`.

> **Lazy evaluation** : rien ne s'exécute tant qu'il n'y a pas d'opération terminale. Un pipeline sans terminale ne fait **rien**.

### 3. Les opérations intermédiaires clés

```java
List<String> names = List.of("Ana", "Bob", "Charlie", "Ana");

names.stream()
     .distinct()                  // remove duplicates -> Ana, Bob, Charlie
     .filter(s -> s.length() > 3) // keep length > 3 -> Charlie
     .map(String::toUpperCase)    // transform -> CHARLIE
     .sorted()                    // sort
     .limit(10)                   // cap the count
     .forEach(System.out::println);
```

- `map` : transforme chaque élément (1→1).
- `filter` : garde ceux qui passent un `Predicate`.
- `flatMap` : aplatit un stream de streams/collections en un seul stream.

### 4. Les opérations terminales

```java
long n      = stream.count();
boolean any = stream.anyMatch(s -> s.startsWith("A"));
boolean all = stream.allMatch(s -> s.length() > 0);
Optional<String> first = stream.findFirst();
int total   = intStream.sum();
```

`reduce` combine tous les éléments en une seule valeur :
```java
int product = Stream.of(1, 2, 3, 4).reduce(1, (a, b) -> a * b);  // 24
```

### 5. `collect` et les `Collectors`

`collect` rassemble le stream dans une structure. La classe `Collectors` fournit les recettes :

```java
import static java.util.stream.Collectors.*;

List<String> list  = stream.collect(toList());
Set<String> set    = stream.collect(toSet());
String joined      = stream.collect(joining(", "));            // "a, b, c"
Map<Boolean, List<Integer>> parts =
        nums.stream().collect(partitioningBy(n -> n % 2 == 0)); // even/odd
Map<Integer, List<String>> byLen =
        words.stream().collect(groupingBy(String::length));     // group by length
long count = stream.collect(counting());
```

`groupingBy` et `partitioningBy` sont les plus puissants : ils construisent des `Map` d'agrégats en une ligne.

### 6. Les streams primitifs

Pour éviter le boxing, il existe `IntStream`, `LongStream`, `DoubleStream` avec des agrégats directs :

```java
int sum = IntStream.rangeClosed(1, 100).sum();          // 5050
double avg = IntStream.of(4, 8, 15).average().orElse(0);
IntSummaryStatistics stats = IntStream.of(1, 2, 3).summaryStatistics();
// stats.getMax(), getMin(), getAverage(), getCount()
```

`mapToInt(...)` convertit un `Stream<T>` en `IntStream`.

### 7. `Optional` — l'alternative au `null`

`Optional<T>` est un **conteneur** qui contient soit une valeur, soit rien. Il **exprime dans le type** l'absence possible, forçant l'appelant à la gérer — fini les `NullPointerException` surprises.

```java
Optional<String> found = names.stream()
                              .filter(s -> s.startsWith("B"))
                              .findFirst();

found.ifPresent(System.out::println);          // acts only if present
String value = found.orElse("none");           // default if empty
String v2    = found.orElseGet(() -> compute());// lazy default
String v3    = found.orElseThrow();            // throws if empty
```

Créer un `Optional` : `Optional.of(x)` (x non null), `Optional.ofNullable(x)` (x peut être null), `Optional.empty()`.

On peut le transformer comme un mini-stream :
```java
Optional<Integer> len = found.map(String::length);
```

> **Bonne pratique** : `Optional` est fait pour les **types de retour**. Ne t'en sers pas pour des champs ni des paramètres. Ne fais jamais `optional.get()` sans avoir vérifié `isPresent()` — préfère `orElse`/`ifPresent`.

### 8. Streams et parallélisme

`collection.parallelStream()` répartit le travail sur plusieurs cœurs. Utile sur de gros volumes et des opérations sans effet de bord — mais inutile, voire contre-productif, sur de petites données. À n'employer qu'à bon escient.

---

## Commandes & outils

### Compiler et exécuter

```bash
javac Main.java
java Main
```

Imports :

```java
import java.util.*;
import java.util.stream.*;
import static java.util.stream.Collectors.*;
```

### Snippet complet

```java
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class Main {
    record Person(String name, int age, String city) { }

    public static void main(String[] args) {
        List<Person> people = List.of(
            new Person("Ana", 30, "Paris"),
            new Person("Bob", 25, "Lyon"),
            new Person("Cleo", 35, "Paris"),
            new Person("Dan", 28, "Lyon"));

        // average age per city
        Map<String, Double> avgByCity = people.stream()
            .collect(Collectors.groupingBy(
                Person::city,
                Collectors.averagingInt(Person::age)));
        System.out.println(avgByCity);   // {Paris=32.5, Lyon=26.5}

        // names of people over 27, sorted
        List<String> names = people.stream()
            .filter(p -> p.age() > 27)
            .map(Person::name)
            .sorted()
            .collect(Collectors.toList());
        System.out.println(names);       // [Ana, Cleo, Dan]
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
- **Un pipeline = une opération terminale** : sans elle rien ne s'exécute (le linter/IDE avertit d'un « stream result ignored »).
- **Ne pas réutiliser un stream** déjà consommé (`IllegalStateException`).
- **Style Google Java Style / checkstyle** — formater les pipelines avec un `.` par ligne pour la lisibilité :

```bash
java -jar checkstyle.jar -c /google_checks.xml Main.java
```

- **README.md obligatoire** à la racine du projet.

---

## En pratique

### Marche à suivre

1. Partir de la source (`collection.stream()`).
2. Enchaîner les opérations intermédiaires (`filter`, `map`, `sorted`…) dans l'ordre logique.
3. Terminer par une opération terminale (`collect`, `reduce`, `forEach`, `count`).
4. Pour un résultat pouvant être absent, renvoyer/consommer un `Optional`.

### Pièges classiques

- **Oublier l'opération terminale** → le pipeline ne fait rien.
- **Réutiliser un stream** consommé → `IllegalStateException`.
- **Effets de bord** dans `map`/`filter` (modifier une variable externe) : à éviter, surtout en parallèle.
- **`optional.get()` sans vérification** → `NoSuchElementException`. Utiliser `orElse`/`ifPresent`.
- **`Optional` en paramètre ou en champ** : mauvais usage, réservé au retour.
- **Abuser de `parallelStream()`** sur de petits jeux de données : plus lent, pas plus rapide.
- **Boxing** inutile : préférer `IntStream` pour les agrégats numériques.

---

## Ressources

- [Oracle — Package `java.util.stream`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/package-summary.html)
- [Oracle — API `Stream<T>`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Stream.html)
- [Oracle — API `Collectors`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Collectors.html)
- [Oracle — API `Optional<T>`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Optional.html)
- [Baeldung — The Java 8 Stream API Tutorial](https://www.baeldung.com/java-8-streams)
- [Baeldung — Guide to Java 8 Optional](https://www.baeldung.com/java-optional)
