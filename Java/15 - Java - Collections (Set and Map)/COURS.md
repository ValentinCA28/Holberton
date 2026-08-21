# Cours — Java : Collections (Set and Map)

Ce chapitre poursuit l'exploration du **Java Collections Framework**, après les `List`. On y étudie deux familles centrales : les **`Set`** (ensembles sans doublon) et les **`Map`** (dictionnaires clé → valeur). L'objectif est de savoir **choisir la bonne structure** selon le besoin — unicité, ordre, vitesse d'accès — et de comprendre le rôle crucial du couple **`equals()` / `hashCode()`**.

---

## À retenir

### 1. Le paysage : `Collection`, `Set`, `Map`

Le Collections Framework est un ensemble d'interfaces et d'implémentations standardisées. Deux grandes branches :

- **`Collection`** — une famille d'éléments. Ses sous-interfaces principales sont `List` (ordonnée, doublons autorisés) et **`Set`** (sans doublon).
- **`Map`** — **n'hérite pas** de `Collection`. C'est une structure d'**associations clé → valeur**. On la traite à part.

> **Analogie** : une `List` est une file d'attente numérotée (des places, des doublons possibles). Un `Set` est un carnet d'invités : chaque nom n'y figure qu'une fois. Une `Map` est un annuaire : à chaque nom (clé) correspond un numéro (valeur), et on retrouve le numéro instantanément à partir du nom.

### 2. `Set` : l'ensemble sans doublon

Un `Set` modélise un **ensemble mathématique** : chaque élément est **unique**. Ajouter un élément déjà présent ne fait rien (`add` renvoie `false`). Trois implémentations à connaître, qui diffèrent par l'**ordre** et la **performance** :

| Implémentation | Ordre des éléments | Perf. add/contains | Autorise `null` |
|---|---|---|---|
| **`HashSet`** | **aucun** (imprévisible) | O(1) moyen — le plus rapide | oui (un seul) |
| **`LinkedHashSet`** | **ordre d'insertion** | O(1) moyen | oui (un seul) |
| **`TreeSet`** | **ordre trié** (naturel ou `Comparator`) | O(log n) | non (NPE) |

```java
Set<String> tags = new HashSet<>();
tags.add("java");
tags.add("java");        // ignored, already present
tags.add("collections");
System.out.println(tags.size());        // 2
System.out.println(tags.contains("java")); // true
```

Choix rapide : `HashSet` par défaut (le plus rapide) ; `LinkedHashSet` si l'ordre d'insertion compte ; `TreeSet` si on veut les éléments **triés**.

### 3. `Map` : le dictionnaire clé → valeur

Une `Map` associe à chaque **clé unique** une **valeur**. Les clés forment un ensemble (pas de doublon) ; les valeurs peuvent se répéter. Mêmes trois variantes que pour `Set`, pour les mêmes raisons :

| Implémentation | Ordre des clés | Perf. | `null` clé/valeur |
|---|---|---|---|
| **`HashMap`** | aucun | O(1) moyen | clé `null` OK (une), valeurs `null` OK |
| **`LinkedHashMap`** | ordre d'insertion | O(1) moyen | idem |
| **`TreeMap`** | clés triées | O(log n) | clé `null` interdite |

```java
Map<String, Integer> ages = new HashMap<>();
ages.put("Alice", 30);
ages.put("Bob", 25);
ages.put("Alice", 31);          // overwrites: key is unique
System.out.println(ages.get("Alice"));      // 31
System.out.println(ages.get("Zoe"));        // null (absent key)
System.out.println(ages.containsKey("Bob")); // true
System.out.println(ages.size());            // 2
```

### 4. Méthodes essentielles

**`Set` (hérite de `Collection`)** :

| Méthode | Rôle |
|---|---|
| `add(e)` | ajoute ; renvoie `false` si déjà présent |
| `remove(e)` | retire l'élément |
| `contains(e)` | test d'appartenance |
| `size()` / `isEmpty()` | taille / vacuité |
| `clear()` | vide l'ensemble |
| `addAll` / `retainAll` / `removeAll` | union / intersection / différence |

**`Map`** :

| Méthode | Rôle |
|---|---|
| `put(k, v)` | associe ; renvoie l'ancienne valeur ou `null` |
| `get(k)` | valeur de la clé, ou `null` si absente |
| `getOrDefault(k, def)` | valeur, ou `def` si clé absente |
| `containsKey(k)` / `containsValue(v)` | tests |
| `remove(k)` | supprime l'entrée |
| `keySet()` | l'ensemble des clés (`Set`) |
| `values()` | la collection des valeurs |
| `entrySet()` | l'ensemble des paires (`Set<Map.Entry>`) |
| `putIfAbsent(k, v)` | n'écrit que si la clé est absente |

### 5. Le cœur du chapitre : `equals()` et `hashCode()`

`HashSet` et `HashMap` reposent sur le **hachage**. Pour décider si deux éléments/clés sont « les mêmes », ils utilisent **deux méthodes ensemble** :

1. **`hashCode()`** — un entier qui range l'objet dans un « casier » (bucket). Deux objets égaux **doivent** avoir le même hashCode.
2. **`equals()`** — l'égalité réelle de contenu, testée à l'intérieur du casier.

> **Le contrat, à retenir absolument** : si `a.equals(b)` est `true`, alors `a.hashCode() == b.hashCode()` **doit** être vrai. L'inverse n'est pas exigé (deux objets différents peuvent partager un hashCode : c'est une *collision*, tolérée).

**Conséquence pratique** : si tu utilises tes **propres objets** comme éléments d'un `HashSet` ou clés d'une `HashMap`, tu **dois redéfinir** `equals()` **et** `hashCode()`. Sinon Java utilise l'identité mémoire par défaut, et deux objets « logiquement égaux » seront considérés distincts — les doublons ne seront pas détectés.

```java
public class Point {
    private final int x, y;
    public Point(int x, int y) { this.x = x; this.y = y; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Point)) return false;
        Point p = (Point) o;
        return x == p.x && y == p.y;
    }

    @Override
    public int hashCode() {
        return Objects.hash(x, y);   // consistent with equals
    }
}
```

Sans ces deux méthodes, `set.add(new Point(1,2))` puis `set.contains(new Point(1,2))` renverrait `false`.

### 6. Parcourir un `Set` et une `Map`

Un `Set` se parcourt comme toute `Collection` :

```java
for (String tag : tags) {
    System.out.println(tag);
}
```

Une `Map` se parcourt via `entrySet()` (le plus efficace, une seule lecture par entrée) :

```java
for (Map.Entry<String, Integer> e : ages.entrySet()) {
    System.out.println(e.getKey() + " -> " + e.getValue());
}

// ou par clés :
for (String name : ages.keySet()) {
    System.out.println(name + " = " + ages.get(name));
}

// Java 8+ :
ages.forEach((name, age) -> System.out.println(name + " " + age));
```

> **Piège** : ne modifie **pas** une collection (ajout/suppression) pendant qu'un for-each la parcourt — cela lève une `ConcurrentModificationException`. Utilise un `Iterator` et sa méthode `remove()` si tu dois supprimer en cours de route.

### 7. Idiome fréquent : compter des occurrences

Un usage très courant de `Map` — compter, avec `getOrDefault` ou `merge` :

```java
Map<String, Integer> counts = new HashMap<>();
for (String word : words) {
    counts.merge(word, 1, Integer::sum);
    // équivalent : counts.put(word, counts.getOrDefault(word, 0) + 1);
}
```

### 8. `Set` vs `List` vs `Map` : lequel choisir ?

| Besoin | Structure |
|---|---|
| Séquence ordonnée, doublons OK, accès par index | `List` (`ArrayList`) |
| Éléments uniques, test d'appartenance rapide | `Set` (`HashSet`) |
| Uniques **et** triés | `TreeSet` |
| Association clé → valeur, recherche par clé | `Map` (`HashMap`) |
| Association triée par clé | `TreeMap` |
| Conserver l'ordre d'insertion | variante `Linked...` |

---

## Commandes & outils

### Imports nécessaires

Ces classes vivent dans `java.util` — pense à les importer :

```java
import java.util.Set;
import java.util.HashSet;
import java.util.Map;
import java.util.HashMap;
import java.util.TreeMap;
import java.util.Objects;
```

### Programmer sur l'interface

Bonne pratique : déclarer la variable avec le **type interface**, instancier avec l'implémentation. On peut ainsi changer d'implémentation sans toucher au reste :

```java
Set<String> s = new HashSet<>();   // interface Set, impl HashSet
Map<String, Integer> m = new HashMap<>();
```

### Snippet complet — Set et Map ensemble

```java
import java.util.*;

public class Demo {
    public static void main(String[] args) {
        // Set : unique elements
        Set<String> langs = new LinkedHashSet<>();
        langs.add("Java");
        langs.add("Python");
        langs.add("Java");                 // ignored
        System.out.println(langs);         // [Java, Python]

        // Map : key -> value, sorted by key
        Map<String, Integer> lines = new TreeMap<>();
        lines.put("Java", 1200);
        lines.put("Python", 800);
        lines.put("Go", 300);

        for (Map.Entry<String, Integer> e : lines.entrySet()) {
            System.out.printf("%-8s %d%n", e.getKey(), e.getValue());
        }
        // Go       300
        // Java     1200
        // Python   800   (sorted alphabetically by key)
    }
}
```

### Compiler / exécuter

```bash
javac Demo.java     # -> Demo.class
java Demo
```

---

## Règles & style (linter)

- **Nom de fichier = nom de la classe publique.** `public class Demo` → `Demo.java`.
- **Pas de `package`** dans les fichiers rendus.
- **Uploader uniquement les `.java`**, jamais les `.class`.
- **Compilation sur Ubuntu 20.04 avec `javac`.**
- **Nommage** : classes en `PascalCase`, méthodes/variables en `camelCase`, constantes en `UPPER_CASE`.
- **Redéfinir `equals` ET `hashCode` ensemble** pour toute classe utilisée comme élément de `Set` ou clé de `Map` — un linter/IDE sérieux avertit si l'une est présente sans l'autre.
- **Style checkstyle / Google Java Style** : indentation 4 espaces, accolades en fin de ligne, imports explicites. Lancement type si un fichier de règles est fourni :

```bash
java -jar checkstyle.jar -c /google_checks.xml Demo.java
```

- **README.md obligatoire** à la racine du projet.

---

## En pratique

### Marche à suivre

1. Choisir la structure selon le besoin (unicité → `Set` ; association → `Map` ; tri → variante `Tree`).
2. Déclarer sur l'interface, instancier l'implémentation.
3. Pour des objets maison en clé/élément : implémenter `equals` + `hashCode`.
4. Compiler et tester avec un `main`.

### Pièges classiques

- **Oublier `hashCode()`** quand on redéfinit `equals()` (ou l'inverse) : les doublons ne sont plus détectés dans un `HashSet`/`HashMap`. **Toujours les deux.**
- **`get()` renvoie `null`** pour une clé absente — distingue « clé absente » de « clé présente avec valeur `null` » via `containsKey` si nécessaire.
- **`TreeSet`/`TreeMap` interdisent `null`** (ils doivent comparer les éléments) et exigent des éléments `Comparable` ou un `Comparator`.
- **`ConcurrentModificationException`** : ne modifie pas la collection pendant un for-each ; passe par un `Iterator`.
- **Ordre non garanti** avec `HashSet`/`HashMap` : ne présume jamais d'un ordre d'itération. Utilise `Linked...` pour l'ordre d'insertion, `Tree...` pour l'ordre trié.
- **Générique = sûreté de type** : préfère `Map<String, Integer>` à une `Map` brute — le compilateur t'évitera des `ClassCastException`.

---

## Ressources

Références fiables :

- [Oracle — The Java™ Tutorials : The Set Interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/set.html)
- [Oracle — The Java™ Tutorials : The Map Interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/map.html)
- [Oracle — API `java.util.HashMap`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html)
- [Oracle — API `java.util.HashSet`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashSet.html)
- [Oracle — Object.hashCode() : le contrat](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode())
- [Baeldung — Java HashMap Guide](https://www.baeldung.com/java-hashmap)
- [W3Schools — Java HashSet](https://www.w3schools.com/java/java_hashset.asp)
