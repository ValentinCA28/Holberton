# Cours — Java : Streams, Collectors, and Optional (Practice Exercises)

Ce chapitre est un chapitre d'**exercices pratiques** : il consolide l'API introduite dans « Streams, Collectors and Optional ». L'idée est de passer d'une boucle impérative (« je décris chaque étape ») à un **pipeline déclaratif** (« je décris le résultat voulu ») en enchaînant des opérations sur un flux de données, puis de manipuler proprement l'absence de valeur avec `Optional`. On ne recopie pas un corrigé ici : on installe les **patterns** que chaque exercice réutilise.

---

## À retenir

### 1. Qu'est-ce qu'un `Stream` ?

Un **`Stream<T>`** est une **séquence d'éléments** sur laquelle on enchaîne des opérations de traitement. Ce n'est **pas une collection** : il ne stocke rien, il ne fait que *transporter* des éléments issus d'une source (une `List`, un tableau, un fichier…) à travers un **pipeline**.

> **Analogie** : une `List` est un entrepôt (les données sont posées et restent là). Un `Stream` est un **tapis roulant** avec des postes de travail alignés : chaque élément passe, on le filtre, on le transforme, on le compte — mais rien ne s'accumule sur le tapis lui-même.

Trois propriétés fondamentales le distinguent d'une collection :

| Propriété | Signification |
|---|---|
| **Ne stocke pas** | Les éléments viennent d'une source ; le stream les traverse. |
| **Ne modifie pas la source** | `list.stream().filter(...)` ne touche pas `list`. |
| **Consommable une seule fois** | Une fois parcouru, un stream est « épuisé ». Le réutiliser lève `IllegalStateException`. |

### 2. L'anatomie d'un pipeline : source → intermédiaires → terminale

Un pipeline se lit toujours en trois temps :

```java
long count = names.stream()          // 1. SOURCE
        .filter(n -> n.length() > 3) // 2. opération INTERMÉDIAIRE
        .map(String::toUpperCase)    //    (autre intermédiaire)
        .count();                    // 3. opération TERMINALE
```

- **Opération intermédiaire** : retourne un **nouveau stream**, donc on peut les **chaîner**. Exemples : `filter`, `map`, `sorted`, `distinct`, `limit`. Elles sont **lazy** (paresseuses) : elles ne s'exécutent pas tant qu'aucune terminale ne les déclenche.
- **Opération terminale** : produit un **résultat** (une valeur, une collection, un effet de bord) et **consomme** le stream. Exemples : `collect`, `count`, `forEach`, `reduce`, `findFirst`, `anyMatch`. Sans elle, **rien ne se passe**.

> **Piège classique** : un pipeline sans opération terminale ne fait *rien du tout*. `list.stream().map(...);` seul ne s'exécute jamais.

### 3. La paresse (laziness) et le court-circuit

Comme les intermédiaires sont paresseuses, la JVM peut **fusionner** les étapes et arrêter tôt. Avec `findFirst()` ou `limit(n)`, le stream ne traite **que les éléments nécessaires** :

```java
Optional<Integer> first = numbers.stream()
        .filter(n -> n > 100)
        .findFirst();   // s'arrête dès le premier match, ne parcourt pas tout
```

C'est un avantage majeur sur une boucle naïve qui filtrerait toute la liste avant de prendre le premier.

### 4. Les opérations intermédiaires à connaître

| Opération | Rôle | Exemple |
|---|---|---|
| `filter(predicate)` | garde les éléments qui satisfont un test | `.filter(n -> n % 2 == 0)` |
| `map(function)` | **transforme** chaque élément (1→1) | `.map(String::length)` |
| `flatMap(function)` | aplati un stream de streams (1→N) | `.flatMap(List::stream)` |
| `sorted()` / `sorted(cmp)` | trie | `.sorted(Comparator.reverseOrder())` |
| `distinct()` | supprime les doublons (via `equals`) | `.distinct()` |
| `limit(n)` / `skip(n)` | tronque / saute des éléments | `.limit(5)` |
| `peek(consumer)` | inspecte sans modifier (debug) | `.peek(System.out::println)` |

`map` vs `flatMap` est le point subtil : `map` produit **un** élément par entrée ; `flatMap` produit **un stream** par entrée, puis les concatène. On utilise `flatMap` pour « aplatir » une `List<List<T>>` en `Stream<T>`.

### 5. Les opérations terminales à connaître

| Opération | Résultat |
|---|---|
| `collect(collector)` | ramasse le stream dans une structure (voir §6) |
| `forEach(consumer)` | effet de bord sur chaque élément |
| `count()` | nombre d'éléments (`long`) |
| `reduce(...)` | agrège en une seule valeur (somme, produit…) |
| `min` / `max(cmp)` | extremum, retourne un `Optional` |
| `anyMatch` / `allMatch` / `noneMatch` | test booléen |
| `findFirst` / `findAny` | premier élément, retourne un `Optional` |
| `toList()` (Java 16+) | raccourci vers une `List` immuable |

`reduce` est l'agrégateur générique : `numbers.stream().reduce(0, Integer::sum)` calcule la somme en partant de l'identité `0`.

### 6. Les `Collectors` : ramasser le résultat

`collect()` est l'opération terminale la plus riche. On lui passe un **`Collector`**, souvent fabriqué par les méthodes statiques de la classe utilitaire `Collectors` :

| Collector | Produit |
|---|---|
| `toList()` | une `List<T>` |
| `toSet()` | un `Set<T>` (dédoublonné) |
| `toMap(keyFn, valFn)` | une `Map<K,V>` |
| `joining(", ")` | une `String` concaténée |
| `counting()` | un compte (`Long`) |
| `groupingBy(classifier)` | une `Map<K, List<T>>` (regroupe) |
| `partitioningBy(predicate)` | une `Map<Boolean, List<T>>` |
| `summingInt` / `averagingInt` | agrégats numériques |

`groupingBy` est le collector vedette : il **classe** les éléments par une clé.

```java
Map<Integer, List<String>> byLength = words.stream()
        .collect(Collectors.groupingBy(String::length));
// {3=[cat, dog], 5=[apple], ...}
```

On peut composer un collector « aval » : `groupingBy(String::length, Collectors.counting())` donne une `Map<Integer, Long>` (combien de mots par longueur).

### 7. `Optional` : représenter l'absence sans `null`

`Optional<T>` est un **conteneur** qui contient soit **une** valeur, soit **rien**. Il rend l'absence **explicite dans le type** au lieu de laisser un `null` piégé qui explose en `NullPointerException` plus loin.

> **Analogie** : `Optional` est une **boîte fermée**. Elle peut contenir un objet ou être vide, mais dans les deux cas tu tiens une boîte réelle. Tu es *obligé* de l'ouvrir en te demandant « et si elle est vide ? » — c'est exactement la vérification qu'on oublie avec `null`.

Création :

```java
Optional<String> a = Optional.of("hi");        // valeur non-null obligatoire
Optional<String> b = Optional.empty();          // vide
Optional<String> c = Optional.ofNullable(may);  // vide si may == null
```

Consommation (du plus sûr au moins sûr) :

| Méthode | Comportement |
|---|---|
| `isPresent()` / `isEmpty()` | teste la présence |
| `ifPresent(consumer)` | exécute seulement si présent |
| `orElse(default)` | la valeur, ou une valeur par défaut |
| `orElseGet(supplier)` | idem mais le défaut est calculé paresseusement |
| `orElseThrow()` | la valeur, ou lève `NoSuchElementException` |
| `map(fn)` / `filter(pred)` | transforme le contenu s'il existe |
| `get()` | la valeur brute — **à éviter** (lève si vide) |

> **Règle d'or** : n'appelle jamais `get()` sans avoir testé `isPresent()`. Préfère `orElse`, `orElseThrow`, ou `map`. Un `Optional` mal utilisé (retour d'un `null` dans un `Optional`) trahit tout l'intérêt du type.

### 8. Interfaces fonctionnelles et références de méthode

Les streams reposent sur des **lambdas** et les interfaces fonctionnelles du package `java.util.function` :

| Interface | Signature | Usage typique |
|---|---|---|
| `Predicate<T>` | `T -> boolean` | `filter` |
| `Function<T,R>` | `T -> R` | `map` |
| `Consumer<T>` | `T -> void` | `forEach` |
| `Supplier<T>` | `() -> T` | `orElseGet` |
| `BinaryOperator<T>` | `(T,T) -> T` | `reduce` |

La **référence de méthode** `Classe::methode` est un raccourci de lambda : `String::toUpperCase` équivaut à `s -> s.toUpperCase()`, et `System.out::println` à `x -> System.out.println(x)`.

---

## Commandes & outils

### Compiler et exécuter

Comme tout chapitre Java Holberton, le flux reste `javac` puis `java` :

```bash
javac Main.java     # -> Main.class
java Main
```

Aucune dépendance externe : `java.util.stream`, `java.util.Optional` et `java.util.function` font partie de la bibliothèque standard (JDK 8+). Un simple `import java.util.stream.*;` suffit.

### Snippet 1 — Pipeline filter / map / collect

```java
import java.util.List;
import java.util.stream.Collectors;

public class Names {
    public static void main(String[] args) {
        List<String> names = List.of("ana", "bob", "cleo", "dan");
        List<String> result = names.stream()
                .filter(n -> n.length() > 3)     // "cleo"
                .map(String::toUpperCase)         // "CLEO"
                .collect(Collectors.toList());
        System.out.println(result);               // [CLEO]
    }
}
```

### Snippet 2 — Réduction et agrégats numériques

```java
import java.util.List;

public class Sum {
    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3, 4, 5);
        int total = nums.stream()
                .filter(n -> n % 2 == 0)   // 2, 4
                .reduce(0, Integer::sum);  // 6
        System.out.println(total);         // 6

        // Variante spécialisée : mapToInt donne un IntStream
        int total2 = nums.stream().mapToInt(Integer::intValue).sum();
        System.out.println(total2);        // 15
    }
}
```

### Snippet 3 — `groupingBy`

```java
import java.util.*;
import java.util.stream.Collectors;

public class Grouping {
    public static void main(String[] args) {
        List<String> words = List.of("cat", "dog", "apple", "sun", "kiwi");
        Map<Integer, List<String>> byLen = words.stream()
                .collect(Collectors.groupingBy(String::length));
        System.out.println(byLen);
        // {3=[cat, dog, sun], 4=[kiwi], 5=[apple]}

        Map<Integer, Long> countByLen = words.stream()
                .collect(Collectors.groupingBy(String::length, Collectors.counting()));
        System.out.println(countByLen);   // {3=3, 4=1, 5=1}
    }
}
```

### Snippet 4 — `Optional` proprement

```java
import java.util.List;
import java.util.Optional;

public class FindUser {
    public static void main(String[] args) {
        List<String> users = List.of("alice", "bob");
        Optional<String> found = users.stream()
                .filter(u -> u.startsWith("z"))
                .findFirst();

        String display = found
                .map(String::toUpperCase)
                .orElse("NO MATCH");
        System.out.println(display);   // NO MATCH

        found.ifPresent(u -> System.out.println("Found: " + u));  // ne s'affiche pas
    }
}
```

---

## Règles & style (linter)

Ce chapitre suit les conventions Java standard du cursus Holberton :

- **Nom de classe = nom de fichier.** Une classe `public class Main` doit vivre dans `Main.java`, casse comprise (`Main` ≠ `main`).
- **Pas de `package`.** Retire toute ligne `package ...;` ajoutée par l'IDE : elle casserait l'emplacement attendu du `.class`.
- **N'uploader que les fichiers `.java`.** Jamais les `.class` (bytecode généré, recompilé par le correcteur).
- **Compilation propre sur Ubuntu 20.04 avec `javac`**, sans warning, sans dépendance IDE.
- **Style : Google Java Style / checkstyle.** Indentation de 2 espaces (ou 4 selon la config du projet), accolade ouvrante sur la même ligne, noms `camelCase` pour variables/méthodes, `PascalCase` pour les classes. Pour vérifier localement :

  ```bash
  java -jar checkstyle.jar -c /google_checks.xml Main.java
  ```
- **Un `README.md` à la racine du projet** est obligatoire (règle du dépôt Holberton).
- Quand une tâche impose un **nombre de lignes** ou l'usage exclusif de l'API Stream (sans boucle `for`), respecte-le : c'est souvent le cœur de l'exercice.

---

## En pratique

### La démarche pour chaque exercice

1. Identifie la **source** (souvent une `List` ou un tableau) et le **résultat attendu** (une liste ? un compte ? une map ?).
2. Choisis les **intermédiaires** qui transforment la source vers ce résultat (`filter` pour trier, `map` pour transformer).
3. Termine par la **bonne opération terminale** (`collect`, `count`, `reduce`, `findFirst`…).
4. Si le résultat peut être absent (recherche, min/max), il te revient en `Optional` : gère le cas vide avec `orElse`/`orElseThrow`.

### Pièges classiques

- **Stream consommé deux fois** : après une terminale, le stream est mort. Recrée-le depuis la source si besoin.
- **Oublier la terminale** : le pipeline ne s'exécute jamais. `list.stream().map(...);` seul est inutile.
- **`Optional.get()` sans test** : source de `NoSuchElementException`. Passe par `orElse`/`orElseThrow`.
- **Modifier la source dans un `forEach`** (effet de bord) : va à l'encontre du style fonctionnel et peut être imprévisible avec un stream parallèle.
- **`toMap` avec clés en double** : lève `IllegalStateException`. Fournis une fonction de fusion : `toMap(k, v, (a, b) -> a)`.
- **Confondre `map` et `flatMap`** : `map` garde la même cardinalité, `flatMap` aplati des sous-collections.
- **`==` sur les objets** : `distinct` et `groupingBy` reposent sur `equals`/`hashCode`, pas sur l'identité mémoire.

---

## Ressources

Références fiables :

- [Oracle — Package `java.util.stream` (vue d'ensemble et sémantique des pipelines)](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/package-summary.html)
- [Oracle — The Java™ Tutorials : Aggregate Operations (Streams)](https://docs.oracle.com/javase/tutorial/collections/streams/index.html)
- [Oracle — Classe `Collectors` (tous les collectors)](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Collectors.html)
- [Oracle — Classe `Optional`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Optional.html)
- [Baeldung — The Java 8 Stream API Tutorial](https://www.baeldung.com/java-8-streams)
- [Baeldung — Guide To Java 8 Optional](https://www.baeldung.com/java-optional)
