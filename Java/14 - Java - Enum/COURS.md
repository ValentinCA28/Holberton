# Cours — Java : Enum

Ce chapitre présente les **enums** (types énumérés) : une manière propre et sûre de représenter un **ensemble fixe et fini de valeurs nommées** — les jours de la semaine, les points cardinaux, les états d'une commande. On verra pourquoi un enum vaut mieux que des constantes `int` ou `String`, comment le déclarer, l'utiliser dans un `switch`, lui ajouter des champs et des méthodes, et comment il s'intègre au reste du langage.

---

## À retenir

### 1. Le problème que l'enum résout

Avant les enums, on représentait un ensemble de valeurs fixes avec des **constantes** :

```java
public static final int MONDAY = 0;
public static final int TUESDAY = 1;
// ...
```

Cette approche est fragile — on l'appelle l'**anti-pattern des constantes entières** :

- **Aucune sûreté de type** : une méthode `setDay(int day)` accepte `42` ou `-1` sans broncher. Le compilateur ne peut rien vérifier.
- **Aucun affichage lisible** : afficher la variable donne `0`, pas `MONDAY`.
- **Fragile** : si on insère une constante au milieu, toutes les valeurs suivantes se décalent.

L'**enum** règle tout ça d'un coup : c'est un **type à part entière** dont les seules valeurs possibles sont celles que tu déclares. Toute autre valeur est refusée **à la compilation**.

> **Analogie** : une constante `int` est un billet vierge sur lequel on écrit un numéro au crayon — rien n'empêche d'écrire n'importe quoi. Un enum est un jeu de cartes préimprimées : il n'existe que celles de la boîte, et on ne peut pas en fabriquer d'autres.

### 2. Déclarer et utiliser un enum

Un enum se déclare avec le mot-clé `enum`. Par convention, les **constantes sont en `UPPER_CASE`** :

```java
public enum Day {
    MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY
}
```

On l'utilise comme un type, et on accède aux valeurs via le nom de l'enum :

```java
Day today = Day.WEDNESDAY;
System.out.println(today);            // WEDNESDAY  (affichage lisible !)

if (today == Day.WEDNESDAY) {         // comparaison avec == : OK et recommandé
    System.out.println("Mid-week");
}
```

> **Point important — `==` vs `.equals()`** : contrairement aux `String`, on compare les enums avec `==`. C'est sûr **et** recommandé, parce qu'il n'existe **qu'une seule instance** de chaque constante (un enum est un singleton par valeur). `==` ne lève jamais de `NullPointerException`, là où `.equals()` planterait sur une référence `null`.

### 3. Ce qu'un enum est vraiment

Un enum n'est pas un simple alias : c'est une **classe spéciale** qui hérite implicitement de `java.lang.Enum`. Chaque constante (`MONDAY`, `TUESDAY`…) est une **instance unique** de ce type, créée automatiquement une seule fois. C'est pour cela qu'un enum :

- ne peut **pas** être instancié avec `new` (le constructeur est implicitement `private`) ;
- ne peut **pas** hériter d'une autre classe (il hérite déjà d'`Enum`) — mais **peut implémenter des interfaces** ;
- est **immuable** et **thread-safe** par nature.

### 4. Les méthodes offertes par tout enum

Comme tout enum hérite d'`Enum`, il dispose gratuitement de méthodes utiles :

| Méthode | Rôle | Exemple |
|---|---|---|
| `values()` | tableau de **toutes** les constantes, dans l'ordre de déclaration | `Day[] all = Day.values();` |
| `valueOf(String)` | la constante dont le nom correspond exactement | `Day.valueOf("MONDAY")` → `MONDAY` |
| `name()` | le nom exact de la constante (String) | `Day.MONDAY.name()` → `"MONDAY"` |
| `ordinal()` | la position (index 0-based) dans la déclaration | `Day.WEDNESDAY.ordinal()` → `2` |
| `compareTo()` | compare selon l'`ordinal` | ordre naturel de déclaration |

> **Attention à `valueOf`** : si le nom n'existe pas, elle lève une `IllegalArgumentException` (pas `null`). Et elle est **sensible à la casse** : `valueOf("monday")` échoue.
>
> **Attention à `ordinal()`** : ne t'appuie **jamais** dessus pour de la logique métier ou une persistance. Réordonner les constantes change tous les `ordinal`, ce qui casse silencieusement le code qui en dépend.

### 5. Parcourir un enum

`values()` rend le parcours trivial, souvent avec un for-each :

```java
for (Day d : Day.values()) {
    System.out.println(d.ordinal() + " -> " + d.name());
}
// 0 -> MONDAY
// 1 -> TUESDAY
// ...
```

### 6. Enum et `switch`

Le `switch` est le compagnon naturel de l'enum. Dans les `case`, on écrit le nom **nu** de la constante (sans préfixe `Day.`) — le compilateur connaît déjà le type :

```java
switch (today) {
    case SATURDAY:
    case SUNDAY:
        System.out.println("Weekend");
        break;
    default:
        System.out.println("Weekday");
}
```

Avantage majeur : si tu ajoutes une constante à l'enum, beaucoup d'outils/IDE t'avertissent que ton `switch` ne la couvre pas. C'est une sûreté qu'aucun `switch` sur des `int` ne t'offre.

### 7. Enums enrichis : champs, constructeur, méthodes

Un enum peut porter des **données** et un **comportement**. Chaque constante peut recevoir des arguments passés à un **constructeur** (toujours `private`) :

```java
public enum Planet {
    MERCURY(3.303e+23, 2.4397e6),
    EARTH(5.976e+24, 6.37814e6);

    private final double mass;     // in kilograms
    private final double radius;   // in meters

    Planet(double mass, double radius) {   // constructor is implicitly private
        this.mass = mass;
        this.radius = radius;
    }

    public double surfaceGravity() {
        final double G = 6.67300E-11;
        return G * mass / (radius * radius);
    }
}
```

Usage :

```java
System.out.printf("%.2f%n", Planet.EARTH.surfaceGravity());
```

Ici chaque constante est un objet à part entière, avec son état (`mass`, `radius`) et ses méthodes. C'est ce qui fait la puissance des enums Java par rapport à ceux d'autres langages.

> **Ordre imposé** : si l'enum a des champs/méthodes, la **liste des constantes doit venir en premier** et se terminer par un `;` avant de déclarer les champs.

### 8. Comportement spécifique par constante (méthodes abstraites)

On peut donner à **chaque constante son propre corps de méthode** en déclarant une méthode `abstract` dans l'enum. C'est une forme élégante de polymorphisme, souvent utilisée pour éviter un gros `switch` :

```java
public enum Operation {
    PLUS  { public int apply(int a, int b) { return a + b; } },
    MINUS { public int apply(int a, int b) { return a - b; } },
    TIMES { public int apply(int a, int b) { return a * b; } };

    public abstract int apply(int a, int b);
}
// Operation.TIMES.apply(3, 4) -> 12
```

### 9. `EnumSet` et `EnumMap`

Le paquet `java.util` fournit deux collections **optimisées** pour les enums :

- **`EnumSet`** : un `Set` ultra-compact (implémenté avec des bits) pour un ensemble de constantes d'un même enum. `EnumSet.of(Day.SATURDAY, Day.SUNDAY)`.
- **`EnumMap`** : une `Map` très rapide dont les clés sont les constantes d'un enum. `new EnumMap<>(Day.class)`.

Ils sont plus rapides et plus lisibles que `HashSet`/`HashMap` quand la clé est un enum.

### 10. Quand utiliser un enum ?

Utilise un enum dès que tu as un **ensemble de valeurs connu et figé à la compilation** :

| Bon cas d'usage | Exemple |
|---|---|
| États finis | `Status { PENDING, SHIPPED, DELIVERED }` |
| Catégories fixes | `Suit { HEARTS, DIAMONDS, CLUBS, SPADES }` |
| Options de configuration | `LogLevel { DEBUG, INFO, WARN, ERROR }` |
| Singletons | `enum Singleton { INSTANCE; }` (idiome recommandé) |

Ne l'utilise **pas** pour un ensemble qui change à l'exécution (liste d'utilisateurs, produits d'un catalogue) — là il faut une collection.

---

## Commandes & outils

### Compiler et exécuter

Un enum se compile et s'exécute comme toute classe Java :

```bash
javac Day.java        # -> creates Day.class
javac Main.java       # if Main uses Day
java Main
```

Si l'enum est `public`, il doit être dans un fichier **du même nom** : `public enum Day` → `Day.java`.

### Snippet complet — un enum et son pilote

```java
public enum TrafficLight {
    RED(30), YELLOW(5), GREEN(25);

    private final int durationSeconds;

    TrafficLight(int durationSeconds) {
        this.durationSeconds = durationSeconds;
    }

    public int getDuration() {
        return durationSeconds;
    }

    public TrafficLight next() {
        // cycle: RED -> GREEN -> YELLOW -> RED
        switch (this) {
            case RED:    return GREEN;
            case GREEN:  return YELLOW;
            default:     return RED;
        }
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        for (TrafficLight t : TrafficLight.values()) {
            System.out.printf("%s lasts %d s, then %s%n",
                t.name(), t.getDuration(), t.next());
        }
    }
}
```

### `values()` + `valueOf()` en pratique

```java
TrafficLight light = TrafficLight.valueOf("GREEN"); // parse from text
System.out.println(light.ordinal());                // 2
System.out.println(TrafficLight.values().length);   // 3
```

---

## Règles & style (linter)

Contraintes Holberton / Java standard à respecter :

- **Nom de fichier = nom du type public.** `public enum Color` doit vivre dans `Color.java`. Sinon `javac` refuse : `class Color is public, should be declared in a file named Color.java`.
- **Pas de `package`.** Supprime toute ligne `package ...;` ajoutée par l'IDE.
- **N'uploader que les `.java`** — jamais les `.class` générés. Le correcteur recompile.
- **Compilation sur Ubuntu 20.04 avec `javac`.**
- **Convention de nommage** : constantes d'enum en `UPPER_CASE` (`MONDAY`), nom de l'enum en `PascalCase` (`Day`), méthodes/champs en `camelCase`.
- **Style** : Java suit le **Google Java Style** / conventions checkstyle : indentation, accolades, un espace après les mots-clés. Si un `checkstyle` est fourni, on le lance ainsi :

```bash
java -jar checkstyle.jar -c /google_checks.xml Day.java
```

Sinon, applique la convention standard (indentation 4 espaces, accolade ouvrante en fin de ligne, un fichier = un type public).

- **README.md obligatoire** à la racine du projet (règle du dépôt Holberton).

---

## En pratique

### Marche à suivre pour chaque exercice

1. Créer `NomEnum.java` avec `public enum NomEnum { ... }`.
2. Ajouter au besoin champs, constructeur `private`, méthodes.
3. Écrire une classe pilote (souvent `Main.java`) avec `main` pour tester.
4. Compiler (`javac`) puis exécuter (`java`).

### Pièges classiques

- **`;` après la liste des constantes** : obligatoire **uniquement** si l'enum contient ensuite des champs/méthodes. Sinon il est facultatif.
- **Constructeur toujours `private`** (implicitement) — tenter `public` est refusé, et `new MonEnum()` est interdit.
- **`ordinal()` est fragile** : ne l'utilise pas pour de la persistance ni de la logique. Préfère un champ explicite (`private final int code`).
- **`valueOf` lève une exception** sur un nom inconnu ou une mauvaise casse — valide/entoure d'un `try/catch` si l'entrée vient de l'utilisateur.
- **Comparaison** : `==` est correct et sûr pour les enums. Inutile d'utiliser `.equals()`.
- **Ne réordonne pas les constantes à la légère** si du code (ou une base) s'appuie sur leur position.
- Un enum **peut implémenter une interface** mais **ne peut pas** étendre une classe.

---

## Ressources

Références fiables :

- [Oracle — The Java™ Tutorials : Enum Types](https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html)
- [Oracle — API `java.lang.Enum`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Enum.html)
- [Oracle — API `java.util.EnumSet`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/EnumSet.html)
- [Oracle — API `java.util.EnumMap`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/EnumMap.html)
- [Baeldung — A Guide to Java Enums](https://www.baeldung.com/a-guide-to-java-enums)
- [W3Schools — Java Enums](https://www.w3schools.com/java/java_enums.asp)
