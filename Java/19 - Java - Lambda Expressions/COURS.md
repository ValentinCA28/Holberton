# Cours — Java : Lambda Expressions

Les **lambda expressions** (Java 8+) permettent d'écrire une fonction **sans nom**, directement là où on en a besoin, et de la passer comme un argument. C'est le pilier de la **programmation fonctionnelle** en Java : au lieu de dire *comment* faire une boucle, on décrit *quel comportement* appliquer. Ce chapitre couvre la syntaxe des lambdas, les **interfaces fonctionnelles**, les **functional interfaces standard** du JDK (`Predicate`, `Function`, `Consumer`, `Supplier`…) et les **method references**.

---

## À retenir

### 1. Pourquoi les lambdas : du comportement passé en paramètre

Avant Java 8, pour passer un « bout de code » à une méthode, il fallait une **classe anonyme** : verbeux et bruyant.

```java
// before Java 8: anonymous class, lots of boilerplate
button.addActionListener(new ActionListener() {
    @Override
    public void actionPerformed(ActionEvent e) {
        System.out.println("clicked");
    }
});
```

La même chose avec une lambda tient sur une ligne :

```java
button.addActionListener(e -> System.out.println("clicked"));
```

> **Idée centrale** : une lambda est une **fonction anonyme** — des paramètres, une flèche `->`, un corps. Elle capture l'intention (« afficher clicked au clic ») sans la cérémonie de la classe. On traite le **comportement comme une donnée** : on peut le stocker, le passer, le retourner.

### 2. Anatomie d'une lambda

```
(paramètres)  ->  corps
```

Plusieurs formes, de la plus explicite à la plus concise :

```java
// full form: typed params, block body with return
(int a, int b) -> { return a + b; }

// types inferred (usual case)
(a, b) -> a + b

// single parameter: parentheses optional
x -> x * x

// no parameter: empty parentheses required
() -> System.out.println("hi")

// block body when several statements
(a, b) -> {
    int sum = a + b;
    return sum * 2;
}
```

Règles de syntaxe :
- **Un seul paramètre** : les parenthèses sont facultatives (`x -> ...`).
- **Zéro ou plusieurs paramètres** : parenthèses obligatoires (`() -> ...`, `(a, b) -> ...`).
- **Corps d'une expression** : pas d'accolades ni de `return`, la valeur de l'expression est retournée (`a + b`).
- **Corps de plusieurs instructions** : accolades `{}` obligatoires, et `return` explicite si la fonction renvoie une valeur.
- Les **types des paramètres sont inférés** depuis le contexte : on les omet presque toujours.

### 3. Interface fonctionnelle : ce à quoi une lambda se rattache

Une lambda n'a pas de type propre. Elle est l'**implémentation d'une interface fonctionnelle** : une interface avec **exactement une méthode abstraite** (Single Abstract Method, *SAM*).

```java
@FunctionalInterface
interface Calculator {
    int operate(int a, int b);   // the single abstract method
}

Calculator add = (a, b) -> a + b;
Calculator mul = (a, b) -> a * b;
System.out.println(add.operate(2, 3)); // 5
System.out.println(mul.operate(2, 3)); // 6
```

La lambda `(a, b) -> a + b` **est** une instance de `Calculator` : sa signature correspond à celle de `operate`.

> **`@FunctionalInterface`** est une annotation optionnelle mais recommandée : elle demande au compilateur de **vérifier** qu'il n'y a bien qu'une seule méthode abstraite. Si quelqu'un en ajoute une deuxième, la compilation échoue. C'est un garde-fou.

Une interface fonctionnelle peut avoir autant de méthodes `default` ou `static` qu'elle veut : seules les méthodes **abstraites** comptent. Une seule abstraite = fonctionnelle.

### 4. Les functional interfaces standard (`java.util.function`)

Le JDK fournit un jeu d'interfaces prêtes à l'emploi. Les connaître évite d'en réécrire :

| Interface | Méthode | Prend | Retourne | Rôle |
|---|---|---|---|---|
| `Predicate<T>` | `test(T)` | un `T` | `boolean` | un test / une condition |
| `Function<T,R>` | `apply(T)` | un `T` | un `R` | une transformation |
| `Consumer<T>` | `accept(T)` | un `T` | rien (`void`) | un effet de bord |
| `Supplier<T>` | `get()` | rien | un `T` | fournir/produire une valeur |
| `UnaryOperator<T>` | `apply(T)` | un `T` | un `T` | transformer T → même T |
| `BinaryOperator<T>` | `apply(T,T)` | deux `T` | un `T` | combiner deux T |
| `BiFunction<T,U,R>` | `apply(T,U)` | `T` et `U` | un `R` | transformer deux entrées |

```java
Predicate<Integer> isEven = n -> n % 2 == 0;
Function<String, Integer> length = s -> s.length();
Consumer<String> printer = s -> System.out.println(s);
Supplier<Double> random = () -> Math.random();

System.out.println(isEven.test(4));       // true
System.out.println(length.apply("hello")); // 5
printer.accept("world");                   // world
System.out.println(random.get());          // 0.37...
```

> **Analogie** : ces interfaces sont des **prises normalisées**. `Predicate` = la prise « oui/non », `Function` = la prise « je transforme », `Consumer` = la prise « je consomme sans rien rendre », `Supplier` = la prise « je fournis sur demande ». Tu branches ta lambda sur la bonne prise selon la forme d'entrée/sortie.

### 5. Composer des functional interfaces

Ces interfaces ont des méthodes `default` pour se **combiner**, ce qui rend le code déclaratif :

```java
Predicate<Integer> isPositive = n -> n > 0;
Predicate<Integer> isEven = n -> n % 2 == 0;

Predicate<Integer> positiveAndEven = isPositive.and(isEven);
Predicate<Integer> positiveOrEven  = isPositive.or(isEven);
Predicate<Integer> notPositive     = isPositive.negate();

Function<Integer, Integer> plus1  = x -> x + 1;
Function<Integer, Integer> times2 = x -> x * 2;
Function<Integer, Integer> combo  = plus1.andThen(times2); // (x+1)*2
Function<Integer, Integer> compo  = plus1.compose(times2); // (x*2)+1

System.out.println(combo.apply(3)); // 8
System.out.println(compo.apply(3)); // 7
```

- `Predicate` : `.and()`, `.or()`, `.negate()`.
- `Function` : `.andThen(g)` (applique `this` puis `g`), `.compose(g)` (applique `g` puis `this`).
- `Consumer` : `.andThen(c)` (enchaîne deux effets).

### 6. Method references : la lambda encore plus courte

Quand une lambda ne fait **qu'appeler une méthode existante**, on la remplace par une **method reference** avec `::`. C'est purement du sucre syntaxique, plus lisible.

| Type | Syntaxe | Équivaut à la lambda |
|---|---|---|
| Méthode statique | `Integer::parseInt` | `s -> Integer.parseInt(s)` |
| Méthode d'instance (objet donné) | `System.out::println` | `x -> System.out.println(x)` |
| Méthode d'instance (objet arbitraire du type) | `String::toUpperCase` | `s -> s.toUpperCase()` |
| Constructeur | `ArrayList::new` | `() -> new ArrayList<>()` |

```java
Function<String, Integer> parse = Integer::parseInt;    // instead of s -> Integer.parseInt(s)
Consumer<String> print = System.out::println;           // instead of s -> System.out.println(s)
Function<String, String> upper = String::toUpperCase;   // instead of s -> s.toUpperCase()
Supplier<List<String>> maker = ArrayList::new;          // instead of () -> new ArrayList<>()
```

### 7. Capture de variables (effectively final)

Une lambda peut **utiliser** les variables locales de l'endroit où elle est écrite, mais seulement si elles sont **`final` ou effectively final** (jamais réaffectées après initialisation).

```java
int factor = 3;                 // effectively final: never reassigned
Function<Integer, Integer> scale = x -> x * factor;  // OK, captures factor
System.out.println(scale.apply(5)); // 15

// factor = 4;  // would make the above a COMPILE ERROR
```

Raison : la lambda peut survivre à la méthode qui l'a créée. Autoriser une variable mutable créerait une incohérence entre la valeur capturée et la valeur courante. À l'inverse, une lambda peut lire et modifier les **champs d'instance** (`this.x`) sans restriction.

### 8. Lambda vs classe anonyme

| | Classe anonyme | Lambda |
|---|---|---|
| Verbosité | élevée (bloc `new ... { }`) | minimale (`->`) |
| `this` | désigne l'**instance anonyme** | désigne la **classe englobante** |
| Interfaces | 0, 1 ou plusieurs méthodes | uniquement interface fonctionnelle (1 méthode) |
| Champs propres | possible | impossible |

Retenir surtout le piège du `this` : dans une lambda, `this` renvoie à l'objet extérieur, pas à un objet anonyme.

---

## Commandes & outils

### Compiler et exécuter

Rien de spécial, le flux Java habituel — les lambdas nécessitent Java 8+ (largement le cas sur Ubuntu 20.04) :

```bash
javac Demo.java
java Demo
```

### Programme complet illustratif

```java
import java.util.function.Predicate;
import java.util.function.Function;
import java.util.List;
import java.util.Arrays;

public class Demo {
    // a method that takes behavior as a parameter
    public static void printMatching(List<Integer> nums, Predicate<Integer> cond) {
        for (int n : nums) {
            if (cond.test(n)) System.out.println(n);
        }
    }

    public static void main(String[] args) {
        List<Integer> nums = Arrays.asList(1, 2, 3, 4, 5, 6);

        // pass different behaviors without writing new classes
        printMatching(nums, n -> n % 2 == 0);   // even -> 2 4 6
        printMatching(nums, n -> n > 3);         // >3   -> 4 5 6

        Function<Integer, Integer> square = x -> x * x;
        System.out.println(square.apply(7));     // 49
    }
}
```

### `forEach` avec lambda et method reference

```java
import java.util.List;

List<String> names = List.of("Ana", "Bob", "Cleo");
names.forEach(n -> System.out.println(n));   // lambda
names.forEach(System.out::println);          // method reference (same result)
```

### Trier avec `Comparator` (lambda)

`Comparator<T>` est une interface fonctionnelle : parfait terrain pour les lambdas et method references.

```java
import java.util.List;
import java.util.ArrayList;
import java.util.Comparator;

List<String> words = new ArrayList<>(List.of("banana", "apple", "cherry"));
words.sort((a, b) -> a.compareTo(b));            // lambda
words.sort(Comparator.naturalOrder());           // built-in
words.sort(Comparator.comparingInt(String::length)); // by length, method ref
```

---

## Règles & style (linter)

Contraintes Holberton pour Java :

- **Nom de classe = nom de fichier** : `public class Demo` → `Demo.java` (casse respectée).
- **Pas de `package`** : retirer toute ligne `package ...;`.
- **N'uploader que les `.java`** : jamais les `.class`.
- **Compilation `javac` sur Ubuntu 20.04**, sans dépendance IDE.
- **Contraintes de lignes** : si une tâche fixe un maximum, le vérifier (`wc -l`).
- **Style Google Java / checkstyle** : `UpperCamelCase` (classes), `lowerCamelCase` (méthodes, variables, paramètres de lambda), `UPPER_SNAKE_CASE` (constantes). Indentation cohérente, accolade ouvrante en fin de ligne.

Bonnes pratiques propres aux lambdas :
- Annoter les interfaces fonctionnelles maison avec **`@FunctionalInterface`**.
- Préférer une **method reference** quand la lambda ne fait qu'appeler une méthode (`System.out::println` plutôt que `x -> System.out.println(x)`).
- Garder les lambdas **courtes** : si le corps dépasse quelques lignes, extraire une méthode nommée.

Lancer checkstyle si fourni :

```bash
java -jar checkstyle.jar -c google_checks.xml Demo.java
```

---

## En pratique

Marche à suivre typique :
1. Identifier la **forme** du comportement (entrée → sortie) et choisir la bonne interface fonctionnelle (`Predicate`, `Function`, `Consumer`, `Supplier`…) — ou définir la sienne avec `@FunctionalInterface`.
2. Écrire la lambda, en laissant les types inférés.
3. La passer à la méthode qui l'attend, ou la stocker dans une variable du type de l'interface.

Pièges classiques :
- **Confondre les interfaces** : `Predicate` retourne un `boolean`, `Function` retourne un `R`, `Consumer` ne retourne rien, `Supplier` ne prend rien. Se tromper donne une erreur de compilation « incompatible types ».
- **`return` mal placé** : dans un corps-expression, **pas** de `return` ; dans un corps `{}`, `return` obligatoire s'il faut renvoyer une valeur.
- **Variable capturée réassignée** : `x -> x + factor` échoue si `factor` est modifié ailleurs (doit être effectively final).
- **`this` dans une lambda** = classe englobante, pas un objet anonyme.
- **Parenthèses** : obligatoires pour zéro ou plusieurs paramètres, facultatives pour un seul.
- **Interface non fonctionnelle** : une lambda ne peut cibler qu'une interface à **une seule** méthode abstraite. Deux méthodes abstraites = pas de lambda possible.
- Un **`README.md`** à la racine du projet est requis par le dépôt Holberton.

---

## Ressources

Références fiables :

- [Oracle — The Java™ Tutorials : Lambda Expressions](https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html)
- [Oracle — Method References](https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html)
- [Oracle — Package `java.util.function` (toutes les functional interfaces)](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/function/package-summary.html)
- [Baeldung — Java 8 Lambda Expressions](https://www.baeldung.com/java-8-lambda-expressions-tips)
- [Baeldung — Method References in Java](https://www.baeldung.com/java-method-references)
