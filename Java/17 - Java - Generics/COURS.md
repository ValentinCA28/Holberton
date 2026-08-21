# Cours — Java : Generics

Les **génériques** permettent d'écrire des classes et des méthodes **paramétrées par un type** : un seul code qui fonctionne pour `String`, `Integer`, ou n'importe quel type, tout en gardant la **sûreté de type** à la compilation. Ce chapitre explique le *pourquoi* (éviter les casts et les erreurs de type), la syntaxe (`<T>`), les bornes (`extends`), les wildcards (`?`), et les limites (type erasure).

---

## À retenir

### 1. Le problème que les génériques résolvent

Avant Java 5, une collection stockait des `Object`. Il fallait **caster** à la sortie, et rien n'empêchait de mélanger les types — l'erreur explosait à l'exécution :

```java
List list = new ArrayList();     // raw type
list.add("hello");
list.add(42);                    // oops, allowed!
String s = (String) list.get(1); // ClassCastException at RUNTIME
```

Avec les génériques, le type est **vérifié à la compilation** et le cast disparaît :

```java
List<String> list = new ArrayList<>();
list.add("hello");
// list.add(42);   // compile error — caught immediately
String s = list.get(0);          // no cast needed
```

> **Analogie** : une boîte étiquetée. `List` sans générique, c'est un carton « divers » où l'on met tout et n'importe quoi ; on ne sait ce qu'on sort qu'en l'ouvrant (et parfois ça casse). `List<String>` est un carton étiqueté « verres » : la douane (le compilateur) refuse d'y glisser autre chose.

### 2. Une classe générique

On paramètre une classe par une **variable de type**, écrite entre chevrons. Par convention : `T` (Type), `E` (Element), `K`/`V` (Key/Value), `N` (Number).

```java
public class Box<T> {
    private T content;

    public void set(T content) { this.content = content; }
    public T get()             { return content; }
}

Box<String> b = new Box<>();
b.set("hi");
String v = b.get();        // typed, no cast
```

Le `T` est remplacé par le type réel à l'usage. Une même classe `Box` sert pour tous les types.

### 3. Une méthode générique

Une méthode peut déclarer son propre paramètre de type, **avant** le type de retour :

```java
public static <T> T firstOf(List<T> list) {
    return list.get(0);
}

String s = firstOf(List.of("a", "b"));   // T inferred as String
Integer n = firstOf(List.of(1, 2, 3));   // T inferred as Integer
```

Le compilateur **infère** `T` à partir des arguments : pas besoin de le préciser.

### 4. Les bornes (`extends`) — restreindre `T`

Souvent on veut que `T` ait certaines capacités. Une **borne supérieure** avec `extends` impose que `T` soit un sous-type d'une classe/interface :

```java
public static <T extends Number> double sum(List<T> nums) {
    double total = 0;
    for (T n : nums) {
        total += n.doubleValue();   // OK: T is a Number
    }
    return total;
}
```

`<T extends Comparable<T>>` est un idiome courant pour pouvoir appeler `compareTo`. On peut cumuler : `<T extends A & B>`.

### 5. Les wildcards `?`

Le **wildcard** représente un type inconnu. Il sert dans les **signatures de méthode** quand on ne nomme pas le type précis :

- `List<?>` — liste de **quelque chose** (lecture seule d'`Object`).
- `List<? extends Number>` — **upper bound** : « un Number ou un sous-type ». On peut **lire** des `Number`, mais pas ajouter (à part `null`).
- `List<? super Integer>` — **lower bound** : « Integer ou un super-type ». On peut **ajouter** des `Integer`.

> **Règle PECS** : *Producer Extends, Consumer Super*. Si la collection **produit** des valeurs qu'on lit → `? extends`. Si elle **consomme** des valeurs qu'on écrit → `? super`.

```java
// reads from src (producer), writes to dst (consumer)
public static <T> void copy(List<? super T> dst, List<? extends T> src) {
    for (T item : src) {
        dst.add(item);
    }
}
```

### 6. `List<Object>` n'est PAS `List<String>`

Point contre-intuitif : les génériques ne sont **pas covariants**. `List<String>` n'est **pas** un sous-type de `List<Object>`, même si `String` l'est d'`Object`. C'est précisément pour empêcher d'insérer un `Integer` dans une liste censée ne contenir que des `String`. Les wildcards (`? extends`) servent à retrouver un peu de souplesse en toute sécurité.

### 7. Type erasure — la limite à connaître

Les génériques existent **à la compilation** seulement. À l'exécution, l'information de type est **effacée** (*type erasure*) : `List<String>` et `List<Integer>` sont, à l'exécution, la même classe `List`. Conséquences :

- On ne peut pas faire `new T()` ni `new T[]`.
- `if (obj instanceof List<String>)` est interdit (seul `instanceof List<?>` passe).
- Pas de surcharge distinguant `method(List<String>)` et `method(List<Integer>)`.

---

## Commandes & outils

### Compiler et exécuter

```bash
javac Box.java Main.java
java Main
```

Le compilateur signale les usages non sûrs des types bruts par un avertissement « unchecked ». Le corriger en paramétrant les collections.

### Snippet complet — une paire générique

```java
public class Pair<K, V> {
    private final K key;
    private final V value;

    public Pair(K key, V value) {
        this.key = key;
        this.value = value;
    }

    public K getKey()   { return key; }
    public V getValue() { return value; }

    @Override public String toString() {
        return "(" + key + ", " + value + ")";
    }
}
```

```java
import java.util.List;

public class Main {
    // generic method with a bounded type parameter
    public static <T extends Comparable<T>> T max(List<T> list) {
        T best = list.get(0);
        for (T item : list) {
            if (item.compareTo(best) > 0) {
                best = item;
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Pair<String, Integer> p = new Pair<>("age", 30);
        System.out.println(p);                       // (age, 30)
        System.out.println(max(List.of(3, 9, 1)));   // 9
        System.out.println(max(List.of("b", "z", "a"))); // z
    }
}
```

---

## Règles & style (linter)

Contraintes Holberton / Java standard :

- **Nom de fichier = nom du type public.** `public class Box` → `Box.java`.
- **Pas de `package`** : supprimer toute ligne `package ...;`.
- **N'uploader que les `.java`**, jamais les `.class`.
- **Compilation sur Ubuntu 20.04 avec `javac`.**
- **Jamais de raw type** : `Box<String>`, pas `Box`. Les types bruts déclenchent un warning « unchecked ».
- **Convention des variables de type** : une seule lettre majuscule (`T`, `E`, `K`, `V`, `N`, `R`).
- **Style Google Java Style / checkstyle** :

```bash
java -jar checkstyle.jar -c /google_checks.xml Box.java
```

- **README.md obligatoire** à la racine du projet.

---

## En pratique

### Marche à suivre

1. Repérer le code qui se répète pour plusieurs types → candidat à un générique.
2. Introduire un paramètre de type (`<T>`) sur la classe ou la méthode.
3. Ajouter une borne (`<T extends ...>`) si tu as besoin d'appeler des méthodes sur `T`.
4. Utiliser les wildcards (`? extends` / `? super`) dans les signatures selon la règle PECS.
5. Tester avec au moins deux types différents.

### Pièges classiques

- **`new T()` ou `new T[]`** : interdits (type erasure).
- **Croire que `List<Dog>` est un `List<Animal>`** : non, pas de covariance ; utiliser `? extends Animal`.
- **Oublier le `<T>` avant le type de retour** d'une méthode générique.
- **Ajouter dans un `List<? extends X>`** : impossible (sauf `null`).
- **Raw types** hérités de vieux code → warnings et perte de sûreté.
- **`instanceof` avec un type paramétré** : refusé, utiliser `instanceof List<?>`.

---

## Ressources

- [Oracle — The Java™ Tutorials : Generics](https://docs.oracle.com/javase/tutorial/java/generics/index.html)
- [Oracle — Bounded Type Parameters](https://docs.oracle.com/javase/tutorial/java/generics/bounded.html)
- [Oracle — Wildcards](https://docs.oracle.com/javase/tutorial/java/generics/wildcards.html)
- [Oracle — Type Erasure](https://docs.oracle.com/javase/tutorial/java/generics/erasure.html)
- [Baeldung — The Basics of Java Generics](https://www.baeldung.com/java-generics)
- [Baeldung — Java Generics PECS](https://www.baeldung.com/java-generics-interview-questions)
