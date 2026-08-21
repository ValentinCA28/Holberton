# Cours — Java : Creating Your First Program

Ce premier chapitre pose les fondations de Java : comprendre **comment le langage s'exécute** (compilation vers du bytecode, puis exécution par la JVM), puis écrire, compiler et lancer un premier programme en manipulant les briques de base — types primitifs, variables, affichage, `String`, tableaux et découpage de chaînes.

---

## À retenir

### 1. La plateforme Java : « write once, run anywhere »

La grande idée de Java, c'est l'**indépendance vis-à-vis de la machine**. Un programme C compilé pour Windows ne tourne pas tel quel sur Linux : le compilateur produit du code machine spécifique au processeur et à l'OS. Java résout ce problème avec une **couche intermédiaire**.

Le code source Java n'est pas compilé directement en code machine, mais en **bytecode**, un format intermédiaire universel. Ce bytecode est ensuite exécuté par la **JVM** (Java Virtual Machine), un programme installé sur chaque machine. C'est la JVM — et non ton code — qui est spécifique à la plateforme.

> **Analogie** : le bytecode est comme un texte écrit en *espéranto*. Il ne dépend d'aucun pays. Chaque personne (chaque OS) a son propre *traducteur* (la JVM) qui lit l'espéranto et le comprend dans sa langue locale. Tu écris ton texte une seule fois, et il est compris partout où un traducteur existe.

Java se décline en plusieurs **plateformes** (au sens « éditions »), selon le type d'application :

| Plateforme | Usage |
|---|---|
| **Java SE** (Standard Edition) | Le cœur du langage : applications de bureau et en ligne de commande. C'est celle qu'on utilise ici. |
| **Java EE** (Enterprise Edition) | Applications serveur d'entreprise (web, services distribués). Construite au-dessus de SE. |
| **Java ME** (Micro Edition) | Petits appareils à ressources limitées (embarqué, anciens mobiles). |
| **JavaFX** | Interfaces graphiques riches. |

### 2. JRE vs JDK : consommer ou produire

C'est **la** distinction classique du chapitre, et elle est simple une fois posée :

- **JRE** (Java Runtime Environment) = tout ce qu'il faut pour **exécuter** un programme Java déjà compilé. Il contient la **JVM** + les bibliothèques standard (les classes toutes prêtes comme `String`, `System`, etc.). C'est le paquet de l'**utilisateur**.
- **JDK** (Java Development Kit) = tout ce qu'il faut pour **développer**. Il contient **le JRE en entier** + les **outils du développeur**, dont le compilateur `javac`. C'est le paquet du **programmeur**.

> **Formule à retenir** : `JDK = JRE + outils de développement (javac, jdb…)` et `JRE = JVM + bibliothèques`.

> **Analogie** : le JRE est un lecteur DVD — il sait *lire* un film. Le JDK est le studio de cinéma complet — caméras, montage, plus le lecteur DVD pour vérifier le résultat. Pour *coder*, il faut le JDK ; le JRE seul ne compile rien.

### 3. Bytecode : le format intermédiaire

Le **bytecode** est le résultat de la compilation d'un `.java`. Il est stocké dans un fichier `.class`. Ce n'est ni du texte lisible par un humain, ni du code machine natif : c'est un jeu d'instructions compact conçu pour la JVM.

Points clés :
- Un fichier `.class` est **portable** : le même `.class` tourne sur n'importe quel OS disposant d'une JVM.
- La JVM peut l'exécuter en l'interprétant, et la plupart des JVM modernes utilisent en plus un compilateur **JIT** (Just-In-Time) qui traduit à la volée les portions les plus utilisées en code machine natif, pour la vitesse.

### 4. Rôle de la JVM

La **JVM** est le moteur d'exécution. Ses responsabilités principales :
- **Charger** les fichiers `.class` (class loader).
- **Vérifier** le bytecode (sécurité : s'assurer qu'il ne fait rien d'interdit avant de l'exécuter).
- **Exécuter** les instructions.
- **Gérer la mémoire automatiquement** grâce au **Garbage Collector** : en Java, on n'alloue/libère pas la mémoire à la main comme en C. Le GC récupère automatiquement les objets qui ne sont plus utilisés.

### 5. Les types primitifs

Java est un langage **statiquement et fortement typé** : chaque variable a un type fixé à la déclaration, connu dès la compilation. Il existe **8 types primitifs** — des valeurs « brutes » stockées directement (pas des objets) :

| Type | Taille | Contenu | Exemple |
|---|---|---|---|
| `byte` | 8 bits | entier −128 à 127 | `byte b = 100;` |
| `short` | 16 bits | entier | `short s = 1000;` |
| `int` | 32 bits | entier (le défaut) | `int age = 27;` |
| `long` | 64 bits | grand entier | `long big = 9000000000L;` |
| `float` | 32 bits | décimal simple précision | `float f = 3.14f;` |
| `double` | 64 bits | décimal double précision (défaut) | `double pi = 3.14159;` |
| `char` | 16 bits | un caractère Unicode | `char c = 'A';` |
| `boolean` | 1 bit (logique) | `true` / `false` | `boolean ok = true;` |

Détails à ne pas oublier :
- Un littéral entier est un `int` par défaut ; ajoute le suffixe `L` pour un `long`.
- Un littéral décimal est un `double` par défaut ; ajoute le suffixe `f` pour un `float`.
- Un `char` s'écrit avec des **apostrophes simples** : `'A'`. Une `String` s'écrit avec des **guillemets doubles** : `"A"`. Ce n'est pas la même chose.
- Attention `boolean` : c'est `true`/`false`, **pas** `0`/`1` comme en C.

> **Note** : `String` **n'est pas** un type primitif, c'est un **objet** (une classe). Mais on l'utilise tellement souvent qu'on l'apprend en même temps.

### 6. Variables et constantes

Une **variable** est une case mémoire nommée et typée. On la **déclare** (type + nom), puis on l'**initialise** (valeur) :

```java
int score;        // declaration
score = 10;       // initialization
int level = 1;    // both at once
```

Une **constante** est une variable dont la valeur **ne peut plus changer** après affectation. On utilise le mot-clé `final` :

```java
final double PI = 3.14159;
// PI = 3; // ERROR: cannot assign a value to final variable PI
```

Convention : les constantes s'écrivent en `UPPER_CASE`. Les variables en `camelCase`. Utiliser `final` communique ton intention (« cette valeur ne bouge pas ») et laisse le compilateur t'empêcher de te tromper.

### 7. Affichage : `print`, `println`, `printf`

Le canal de sortie standard est `System.out`. Trois méthodes à distinguer :

- **`System.out.print(x)`** : affiche `x` **sans** passer à la ligne. Le curseur reste à la suite.
- **`System.out.println(x)`** : affiche `x` **puis passe à la ligne** (`ln` = *line*). C'est le cas le plus courant.
- **`System.out.printf(format, args...)`** : affiche selon un **format** avec des marqueurs (`%d`, `%s`, `%f`…). Hérité du `printf` de C.

```java
System.out.print("Hello ");
System.out.println("World");        // Hello World\n
System.out.printf("%s has %d points%n", "Alex", 42);
```

Marqueurs de format utiles : `%d` (entier), `%s` (String), `%f` (décimal), `%c` (char), `%b` (boolean), `%n` (saut de ligne portable). On peut préciser la précision : `%.2f` affiche 2 décimales.

### 8. Les `String` et leurs méthodes

Une `String` est une **séquence de caractères**, et c'est un **objet immuable** : une fois créée, son contenu ne change jamais. Toute méthode qui « modifie » une String **retourne en réalité une nouvelle String**, sans toucher l'originale.

```java
String s = "Hello";
s.toUpperCase();          // returns "HELLO" but does NOT change s
System.out.println(s);    // still "Hello" !
s = s.toUpperCase();      // now s becomes "HELLO"
```

Méthodes essentielles :

| Méthode | Rôle | Exemple (`"Holberton"`) |
|---|---|---|
| `length()` | nombre de caractères | `9` |
| `charAt(i)` | le caractère à l'index `i` | `charAt(0)` → `'H'` |
| `substring(a, b)` | sous-chaîne de `a` (inclus) à `b` (exclu) | `substring(0, 4)` → `"Holb"` |
| `indexOf("x")` | index de la 1ère occurrence, ou `-1` | `indexOf("b")` → `3` |
| `toUpperCase()` / `toLowerCase()` | change la casse | `"HOLBERTON"` |
| `equals(other)` | **comparaison de contenu** | voir ci-dessous |
| `trim()` | enlève les espaces en début/fin | `"  hi  "` → `"hi"` |
| `replace(a, b)` | remplace des caractères | `replace('o', '0')` |
| `split(regex)` | découpe en tableau | voir section 10 |

> **Piège majeur — comparer des Strings** : on compare **toujours** avec `.equals()`, jamais avec `==`. L'opérateur `==` compare les **références** (les deux variables pointent-elles vers le même objet en mémoire ?), pas le contenu. Deux Strings identiques peuvent être stockées à deux endroits différents.
>
> ```java
> String a = "hi";
> String b = new String("hi");
> System.out.println(a == b);       // false (references differ)
> System.out.println(a.equals(b));  // true  (same content) <-- correct way
> ```

- **Indexation à partir de 0** : le premier caractère est à l'index `0`, le dernier à `length() - 1`.
- **Concaténation** avec `+` : `"Hello " + name`. Java convertit automatiquement les autres types en texte lors d'une concaténation avec une String.

### 9. Les tableaux (arrays)

Un **tableau** est une collection **de taille fixe** d'éléments **du même type**, rangés côte à côte et accessibles par index (à partir de 0).

```java
int[] numbers = new int[3];   // 3 ints, all 0 by default
numbers[0] = 10;
numbers[1] = 20;
numbers[2] = 30;

int[] primes = {2, 3, 5, 7, 11};   // declaration + initialization
String[] names = {"Ana", "Bob"};
```

Points clés :
- La syntaxe recommandée en Java est `int[] tab` (crochets collés au type), plutôt que `int tab[]`.
- On accède/modifie un élément par son index : `primes[0]`, `names[1] = "Bea";`.
- La taille se lit avec l'attribut **`.length`** (sans parenthèses — ce n'est pas une méthode, contrairement à `String.length()`).
- La taille est **immuable** : un tableau ne peut pas grandir. Pour une taille dynamique, on utiliserait plus tard une `ArrayList`.
- Accéder à un index hors limites lève une `ArrayIndexOutOfBoundsException` à l'exécution.

Parcours classique :

```java
int[] primes = {2, 3, 5, 7, 11};
for (int i = 0; i < primes.length; i++) {
    System.out.println(primes[i]);
}

// enhanced for (for-each): plus lisible quand l'index n'est pas nécessaire
for (int p : primes) {
    System.out.println(p);
}
```

### 10. Découper une String : `split`

`split` transforme une String en **tableau de String** en la coupant à chaque **séparateur**. Le séparateur est une **expression régulière** (regex), pas un simple texte — attention aux caractères spéciaux.

```java
String csv = "red,green,blue";
String[] colors = csv.split(",");
// colors = {"red", "green", "blue"}
System.out.println(colors[1]);   // green

String sentence = "one two three";
String[] words = sentence.split(" ");   // split on space
```

Pièges regex à connaître :
- Le point `.` et le pipe `|` sont **spéciaux** en regex. Pour couper sur un vrai point, il faut l'échapper : `text.split("\\.")` (les deux backslashes produisent `\.` transmis à la regex).
- Pour découper sur **un ou plusieurs espaces** : `split("\\s+")`.

---

## Commandes & outils

### Le flux d'exécution : `.java` → `.class` → JVM

C'est le schéma central du chapitre. Trois étapes :

```
  MyProgram.java          MyProgram.class            output
 (source, texte)   →       (bytecode)         →     (résultat)
                   javac                     java
                (compilation)          (exécution par la JVM)
```

1. Tu écris le **source** dans `MyProgram.java`.
2. **`javac`** (le compilateur du JDK) le traduit en **bytecode** : il crée `MyProgram.class`.
3. **`java`** lance la **JVM**, qui charge et exécute `MyProgram.class`.

### `javac` — compiler

```bash
javac MyProgram.java
```

- Prend un fichier source `.java` en entrée.
- Produit un fichier `.class` (bytecode) dans le même dossier.
- S'il y a des erreurs de syntaxe/type, `javac` les affiche et **ne génère pas** le `.class`. Pas de `.class` = programme jamais exécutable.

### `java` — exécuter

```bash
java MyProgram
```

- On donne le **nom de la classe**, **sans** l'extension `.class`. Écrire `java MyProgram.class` est une erreur classique.
- La JVM cherche `MyProgram.class`, y trouve la méthode `main`, et l'exécute.

> Note : les JDK récents (11+) permettent aussi `java MyProgram.java` pour compiler-et-lancer en une commande (mode « source-file »). Mais pour ce projet Holberton on suit le flux explicite `javac` puis `java`.

### Cycle complet, en pratique

```bash
javac Hello.java   # -> creates Hello.class
java Hello         # -> runs it, prints the output
```

### Snippet 1 — Hello World (le squelette minimal)

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, World");
    }
}
```

À décoder ligne par ligne :
- `public class Hello` : tout code Java vit dans une **classe**. Ici elle s'appelle `Hello` — donc le fichier **doit** s'appeler `Hello.java`.
- `public static void main(String[] args)` : le **point d'entrée**. La JVM cherche exactement cette signature pour démarrer. `String[] args` reçoit les arguments passés en ligne de commande.
- `System.out.println(...)` : l'affichage sur la sortie standard.
- Chaque instruction se termine par un `;`.

### Snippet 2 — variables, constante, printf

```java
public class Info {
    public static void main(String[] args) {
        final String SCHOOL = "Holberton";   // constant
        int students = 42;                    // variable
        double average = 15.5;

        System.out.println(SCHOOL);
        System.out.printf("%d students, avg %.1f%n", students, average);
        // -> 42 students, avg 15.5
    }
}
```

### Snippet 3 — un tableau et son parcours

```java
public class Arr {
    public static void main(String[] args) {
        int[] scores = {12, 18, 9, 20};
        int total = 0;
        for (int i = 0; i < scores.length; i++) {
            total += scores[i];
        }
        System.out.println("Total: " + total);   // Total: 59
    }
}
```

### Snippet 4 — découper une String

```java
public class Splitter {
    public static void main(String[] args) {
        String data = "Ana,Bob,Cleo";
        String[] parts = data.split(",");
        for (String name : parts) {
            System.out.println(name);
        }
        // Ana
        // Bob
        // Cleo
    }
}
```

---

## En pratique

### Ce qu'il faut faire pour chaque exercice

1. Créer un fichier `NomClasse.java`.
2. Y écrire une classe `public` **du même nom** que le fichier, avec une méthode `main`.
3. Compiler : `javac NomClasse.java`.
4. Exécuter : `java NomClasse`.
5. Vérifier la sortie.

### Les pièges classiques (et les règles Holberton)

- **Nom de classe = nom de fichier.** Une classe `public class Foo` **doit** être dans `Foo.java`. Sinon `javac` refuse de compiler (`class Foo is public, should be declared in a file named Foo.java`). Respecte la casse : `Foo` ≠ `foo`.
- **Pas de `package`.** Les IDE ajoutent souvent une ligne `package com.example;` en haut du fichier. L'énoncé l'**interdit** : supprime-la. Un package changerait l'emplacement attendu du `.class` et casserait la correction.
- **N'uploader que le `.java`.** On ne dépose **jamais** le `.class` (bytecode généré), seulement le code source `.java`. Le correcteur recompile lui-même.
- **Compilation sur Ubuntu 20.04 avec `javac`.** Ton code doit compiler proprement dans cet environnement — pas de dépendance à une fonctionnalité d'IDE.
- **`==` vs `.equals()` sur les Strings** : compare le contenu avec `.equals()`. `==` est un bug silencieux qui « marche parfois » (à cause du cache de littéraux) et échoue quand tu ne t'y attends pas.
- **`.length` (array) vs `.length()` (String)** : tableau = attribut sans parenthèses ; String = méthode avec parenthèses. Facile à confondre.
- **Index à partir de 0.** Le dernier élément est à `length - 1`. Dépasser lève une exception à l'exécution.
- **`char` vs `String`** : `'A'` (apostrophes) est un `char` ; `"A"` (guillemets) est une `String`. Le compilateur refuse de les confondre.
- **Le `;` en fin d'instruction** et l'équilibre des accolades `{}` : la majorité des erreurs de compilation d'un débutant sont là.
- **Un `README.md` à la racine du projet est obligatoire** (règle du dépôt Holberton).

---

## Ressources

Liens de l'énoncé :

- [Java: Everything You Need to Know to Get Started](https://web.archive.org/sry)
- [What is the Difference Between JRE and JDK? (IBM Technology, YouTube)](https://www.youtube.com/watch?v=fDXMo3lX-Ug&ab_channel=IBMTechnology)
- [The Java Programming Language Platforms (Oracle)](https://docs.oracle.com/javaee/6/firstcup/doc/gkhoy.html)

Références fiables ajoutées :

- [Oracle — The Java™ Tutorials : Language Basics (variables, types, arrays)](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/index.html)
- [Oracle — Documentation de la classe `String` (toutes les méthodes)](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [Oracle — « Hello World! » Application (compiler et lancer avec `javac`/`java`)](https://docs.oracle.com/javase/tutorial/getStarted/cupojava/index.html)
- [W3Schools — Java Tutorial (référence rapide et exemples)](https://www.w3schools.com/java/)
