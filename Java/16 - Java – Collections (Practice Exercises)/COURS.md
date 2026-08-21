# Cours — Java : Collections (Practice Exercises)

Chapitre d'**entraînement** sur le Java Collections Framework. Après avoir vu séparément les `List`, `Set` et `Map`, on les met en pratique ensemble : choisir la bonne structure selon le besoin, combiner collections et boucles/`Comparator`, éviter les pièges classiques. Ce cours récapitule l'arbre de décision et la boîte à outils, puis donne une méthode de résolution.

---

## À retenir

### 1. Vue d'ensemble du framework

Toutes les collections dérivent de deux racines : `Collection` (éléments) et `Map` (paires clé→valeur, à part).

```
Iterable
└── Collection
    ├── List   (ordonné, doublons OK)      -> ArrayList, LinkedList
    ├── Set    (pas de doublon)            -> HashSet, LinkedHashSet, TreeSet
    └── Queue  (file)                       -> ArrayDeque, LinkedList
Map (clé unique -> valeur)                  -> HashMap, LinkedHashMap, TreeMap
```

### 2. Choisir la bonne structure — l'arbre de décision

C'est **la** compétence de ce chapitre : traduire un besoin en structure.

| Besoin | Structure | Pourquoi |
|---|---|---|
| Séquence ordonnée, doublons autorisés, accès par index | `ArrayList` | rapide en lecture indexée |
| Éliminer les doublons, ordre sans importance | `HashSet` | test d'appartenance O(1) |
| Doublons éliminés, ordre d'insertion conservé | `LinkedHashSet` | prévisible |
| Ensemble **trié** | `TreeSet` | ordre naturel/`Comparator` |
| Associer une clé à une valeur (dictionnaire) | `HashMap` | recherche O(1) par clé |
| Associer, avec clés **triées** | `TreeMap` | parcours ordonné des clés |
| File FIFO / pile | `ArrayDeque` | efficace des deux côtés |

> **Analogie** : `List` = une file d'attente numérotée (place 1, 2, 3…). `Set` = un carnet d'invités (chaque nom une fois). `Map` = un annuaire (nom → numéro).

### 3. Le contrat `equals`/`hashCode`

`HashSet` et `HashMap` reposent sur **`hashCode()` puis `equals()`** pour ranger et retrouver les éléments. Si tu stockes tes propres objets, tu **dois** redéfinir **les deux ensemble**, sinon deux objets « égaux » métier seront vus comme distincts :

```java
public class Point {
    int x, y;
    // ...
    @Override public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Point)) return false;
        Point p = (Point) o;
        return x == p.x && y == p.y;
    }
    @Override public int hashCode() {
        return Objects.hash(x, y);
    }
}
```

**Règle d'or** : si `a.equals(b)` alors `a.hashCode() == b.hashCode()`.

### 4. Parcourir une `Map`

Le patron le plus utile est le parcours des paires via `entrySet()` :

```java
Map<String, Integer> ages = new HashMap<>();
ages.put("Ana", 30);
ages.put("Bob", 25);

for (Map.Entry<String, Integer> e : ages.entrySet()) {
    System.out.println(e.getKey() + " -> " + e.getValue());
}
// keySet() for keys only, values() for values only
```

### 5. Les méthodes `Map` modernes utiles

Elles évitent des `if (containsKey...)` verbeux :

```java
ages.getOrDefault("Zoe", 0);            // 0 if absent
ages.putIfAbsent("Ana", 99);            // no-op, Ana exists
ages.computeIfAbsent("Ivan", k -> 0);   // insert default then return
ages.merge("Ana", 1, Integer::sum);     // increment Ana's value by 1
```

Le patron `merge` est idéal pour **compter les occurrences** (comptage de mots, histogrammes).

### 6. Trier une collection

```java
List<String> names = new ArrayList<>(List.of("Zoe", "Ana", "Bob"));
Collections.sort(names);                          // natural order
names.sort(Comparator.reverseOrder());            // Z -> A
names.sort(Comparator.comparingInt(String::length)); // by length
```

Pour trier une `Map` par valeur, on passe par ses `entrySet()` transformés en liste, triés avec un `Comparator`.

### 7. Conversions courantes

```java
List<Integer> list = new ArrayList<>(Set.of(3, 1, 2));  // Set -> List
Set<Integer> set = new HashSet<>(list);                 // List -> Set (dedupe!)
Integer[] arr = list.toArray(new Integer[0]);           // List -> array
List<String> back = Arrays.asList(strArray);            // array -> List (fixed)
```

Astuce classique : **dédupliquer** une liste = la passer dans un `HashSet` puis reconstruire une liste (`LinkedHashSet` si on veut garder l'ordre).

---

## Commandes & outils

### Compiler et exécuter

```bash
javac Main.java
java Main
```

Imports typiques :

```java
import java.util.*;   // List, ArrayList, Map, HashMap, Set, HashSet, Collections, Comparator...
```

### Snippet complet — comptage de mots (List + Map)

```java
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        List<String> words = List.of("apple", "banana", "apple", "cherry", "banana", "apple");

        Map<String, Integer> counts = new HashMap<>();
        for (String w : words) {
            counts.merge(w, 1, Integer::sum);   // count occurrences
        }

        counts.forEach((word, n) -> System.out.println(word + ": " + n));
        // apple: 3, banana: 2, cherry: 1  (order may vary with HashMap)
    }
}
```

### Snippet — trier une Map par valeur décroissante

```java
counts.entrySet().stream()
      .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
      .forEach(e -> System.out.println(e.getKey() + " = " + e.getValue()));
```

---

## Règles & style (linter)

Contraintes Holberton / Java standard :

- **Nom de fichier = nom de la classe publique.** `public class Main` → `Main.java`.
- **Pas de `package`** : supprimer toute ligne `package ...;`.
- **N'uploader que les `.java`**, jamais les `.class`.
- **Compilation sur Ubuntu 20.04 avec `javac`.**
- **Toujours paramétrer les collections** (`Map<String, Integer>`, jamais de raw type).
- **Programmer contre l'interface** : `List`, `Set`, `Map` en type de variable ; l'implémentation à droite du `=`.
- **Redéfinir `equals`+`hashCode` ensemble** pour tout objet stocké dans un `HashSet`/clé de `HashMap`.
- **Style Google Java Style / checkstyle** :

```bash
java -jar checkstyle.jar -c /google_checks.xml Main.java
```

- **README.md obligatoire** à la racine du projet.

---

## En pratique

### Méthode pour un exercice « collections »

1. **Identifier le besoin** : ordre ? doublons ? recherche par clé ? tri ? → choisir la structure (arbre de décision).
2. Déclarer avec l'interface et l'implémentation adaptées.
3. Remplir et manipuler avec les méthodes idiomatiques (`merge`, `getOrDefault`, `computeIfAbsent`).
4. Parcourir (for-each, `entrySet`, `forEach`) et/ou trier (`Comparator`).
5. Tester dans `Main`.

### Pièges classiques

- **Mauvais choix de structure** : utiliser une `List` là où un `Set` (déduplication) ou une `Map` (association) s'impose.
- **Oublier `equals`/`hashCode`** → doublons fantômes dans un `HashSet`, clés introuvables dans une `HashMap`.
- **Compter sur l'ordre d'un `HashMap`/`HashSet`** : il n'est pas garanti. Utiliser `LinkedHashMap`/`TreeMap` si l'ordre compte.
- **`ConcurrentModificationException`** en modifiant pendant un for-each.
- **`remove(int)` vs `remove(Object)`** sur `List<Integer>`.
- **`NullPointerException`** avec `TreeMap`/`TreeSet` qui refusent `null` comme clé/élément.

---

## Ressources

- [Oracle — The Java™ Tutorials : Collections](https://docs.oracle.com/javase/tutorial/collections/index.html)
- [Oracle — Choosing an Implementation](https://docs.oracle.com/javase/tutorial/collections/implementations/index.html)
- [Oracle — API `Map<K,V>`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)
- [Baeldung — Java Collections Guide](https://www.baeldung.com/java-collections)
- [Baeldung — Guide to hashCode() in Java](https://www.baeldung.com/java-hashcode)
- [Baeldung — Sorting in Java](https://www.baeldung.com/java-sorting)
