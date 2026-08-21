# Cours — Java : Collections (List)

Ce chapitre ouvre le **Java Collections Framework** par sa structure la plus utilisée : la **`List`**. On y apprend ce qu'est une collection, la différence avec un tableau, l'interface `List` et ses implémentations `ArrayList` et `LinkedList`, comment ajouter/lire/supprimer/parcourir, et les outils de la classe `Collections`. C'est la boîte à outils quotidienne du développeur Java.

---

## À retenir

### 1. Pourquoi une collection plutôt qu'un tableau ?

Un tableau (`int[]`, `String[]`) a une **taille fixe** décidée à la création. Une `List` est **dynamique** : elle grandit et rétrécit toute seule. Elle offre aussi des méthodes prêtes à l'emploi (`add`, `remove`, `contains`, `indexOf`…) qu'un tableau n'a pas.

| | Tableau `T[]` | `List<T>` |
|---|---|---|
| Taille | fixe | dynamique |
| Ajout/suppression | manuel, recopie | `add` / `remove` intégrés |
| Type primitif | oui (`int[]`) | non → wrappers (`Integer`) |
| Syntaxe d'accès | `a[i]` | `list.get(i)` |

> **Analogie** : un tableau est un carton d'œufs à 12 alvéoles — ni plus, ni moins. Une `List` est un sac extensible : tu y ajoutes autant d'éléments que tu veux, il s'adapte.

### 2. `List` est une interface

`List<E>` est une **interface** ; on programme contre elle et on choisit une **implémentation** concrète à l'instanciation :

```java
List<String> names = new ArrayList<>();   // program to the interface
```

Bonne pratique : déclarer la variable avec le type `List`, pas `ArrayList`. On peut ainsi changer d'implémentation sans toucher au reste du code.

### 3. `ArrayList` vs `LinkedList`

Les deux implémentent `List`, mais avec des structures internes différentes :

| Opération | `ArrayList` (tableau dynamique) | `LinkedList` (liste doublement chaînée) |
|---|---|---|
| `get(i)` accès direct | **O(1)** rapide | O(n) lent |
| `add`/`remove` en **fin** | O(1) amorti | O(1) |
| `add`/`remove` au **milieu/début** | O(n) (décalage) | O(1) une fois positionné |
| Mémoire | compacte | surcoût (pointeurs) |

**En pratique : `ArrayList` est le choix par défaut.** On ne prend `LinkedList` que pour des insertions/suppressions fréquentes en tête (files, deques).

### 4. Les opérations essentielles

```java
List<String> fruits = new ArrayList<>();
fruits.add("apple");             // append
fruits.add("banana");
fruits.add(0, "kiwi");           // insert at index 0

String first = fruits.get(0);    // "kiwi"
fruits.set(1, "mango");          // replace at index 1
fruits.remove("banana");         // remove by value
fruits.remove(0);                // remove by index

int n = fruits.size();           // number of elements
boolean has = fruits.contains("mango");   // true
int idx = fruits.indexOf("mango");        // position or -1
boolean empty = fruits.isEmpty();
fruits.clear();                  // empty the list
```

> **Piège `remove`** : `remove(int)` supprime **par index**, `remove(Object)` **par valeur**. Sur une `List<Integer>`, `list.remove(2)` retire l'élément d'**index** 2, pas la valeur 2 ! Pour la valeur : `list.remove(Integer.valueOf(2))`.

### 5. Parcourir une liste

Trois façons courantes :

```java
// 1. for-each (le plus lisible)
for (String f : fruits) {
    System.out.println(f);
}

// 2. boucle indexée (quand on a besoin de l'index)
for (int i = 0; i < fruits.size(); i++) {
    System.out.println(i + ": " + fruits.get(i));
}

// 3. forEach + lambda (Java 8+)
fruits.forEach(f -> System.out.println(f));
```

> **Piège** : ne **jamais** modifier une liste (`add`/`remove`) pendant qu'on la parcourt avec un for-each → `ConcurrentModificationException`. Pour supprimer en cours de parcours, utiliser un `Iterator` et `iterator.remove()`, ou `list.removeIf(...)`.

### 6. Les génériques rendent la liste typée

`List<String>` ne contient **que** des `String` : le compilateur le vérifie, et on récupère les éléments sans cast. Sans génériques (`List` brut), tout est `Object` et on perd la sûreté de type. **Toujours** paramétrer ses collections.

### 7. Créer des listes rapidement

```java
List<Integer> a = new ArrayList<>(List.of(1, 2, 3));  // mutable copy
List<String> b = Arrays.asList("x", "y");             // fixed-size view
List<String> c = List.of("x", "y");                   // immutable (Java 9+)
```

> `List.of(...)` et `Arrays.asList(...)` renvoient des listes **non extensibles** : `add`/`remove` y lèvent une exception. Pour une liste modifiable, enveloppe dans `new ArrayList<>(...)`.

### 8. La classe utilitaire `Collections`

`java.util.Collections` fournit des algorithmes tout faits :

```java
Collections.sort(list);                 // natural order (needs Comparable)
Collections.sort(list, comparator);     // custom order
Collections.reverse(list);
Collections.shuffle(list);
Collections.max(list);
Collections.min(list);
int i = Collections.binarySearch(sortedList, key);
```

Depuis Java 8, on peut aussi trier directement : `list.sort(Comparator.naturalOrder())`.

---

## Commandes & outils

### Compiler et exécuter

```bash
javac Main.java
java Main
```

Les imports nécessaires en tête de fichier :

```java
import java.util.List;
import java.util.ArrayList;
import java.util.Collections;
```

### Snippet complet

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> scores = new ArrayList<>(List.of(42, 7, 19, 88, 3));

        Collections.sort(scores);                 // [3, 7, 19, 42, 88]
        System.out.println("Sorted: " + scores);
        System.out.println("Max: " + Collections.max(scores));   // 88
        System.out.println("Size: " + scores.size());            // 5

        scores.removeIf(n -> n < 10);             // drop small values
        System.out.println("Filtered: " + scores);   // [19, 42, 88]
    }
}
```

---

## Règles & style (linter)

Contraintes Holberton / Java standard :

- **Nom de fichier = nom de la classe publique.** `public class Main` → `Main.java`.
- **Pas de `package`** : supprimer toute ligne `package ...;`.
- **N'uploader que les `.java`**, jamais les `.class`.
- **Compilation sur Ubuntu 20.04 avec `javac`.**
- **Toujours paramétrer les collections** (`List<String>`, jamais `List` brut) — le raw type est signalé (« unchecked ») et souvent refusé.
- **Programmer contre l'interface** : déclarer `List<...>`, pas `ArrayList<...>`.
- **Convention de nommage** : classes en `PascalCase`, variables/méthodes en `camelCase`.
- **Style Google Java Style / checkstyle** :

```bash
java -jar checkstyle.jar -c /google_checks.xml Main.java
```

- **README.md obligatoire** à la racine du projet.

---

## En pratique

### Marche à suivre

1. Importer `java.util.List` et l'implémentation voulue (`ArrayList`).
2. Déclarer `List<Type> x = new ArrayList<>();`.
3. Manipuler avec `add`, `get`, `set`, `remove`, `size`, `contains`.
4. Parcourir en for-each (ou boucle indexée si l'index compte).
5. Trier/rechercher via `Collections` ou `list.sort(...)`.

### Pièges classiques

- **`remove(int)` vs `remove(Object)`** sur `List<Integer>` — le piège n°1.
- **`ConcurrentModificationException`** : modifier la liste pendant un for-each → utiliser `removeIf` ou un `Iterator`.
- **`UnsupportedOperationException`** : tenter `add` sur `List.of(...)` ou `Arrays.asList(...)`.
- **`IndexOutOfBoundsException`** : `get(size())` ou index négatif.
- **Oublier les génériques** → casts partout et perte de sûreté.
- **Choisir `LinkedList` par réflexe** alors que `ArrayList` est presque toujours meilleur.

---

## Ressources

- [Oracle — The Java™ Tutorials : The List Interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html)
- [Oracle — Collections Framework Overview](https://docs.oracle.com/javase/tutorial/collections/intro/index.html)
- [Oracle — API `List<E>`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Oracle — API `ArrayList<E>`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayList.html)
- [Baeldung — A Guide to the Java ArrayList](https://www.baeldung.com/java-arraylist)
- [Baeldung — ArrayList vs LinkedList](https://www.baeldung.com/java-arraylist-linkedlist)
