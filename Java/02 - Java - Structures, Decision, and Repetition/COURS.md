# Cours — Java : Structures, Decision, and Repetition

Ce chapitre couvre le **flux de contrôle** en Java : les opérateurs qui produisent des valeurs et des booléens, les structures de **décision** (`if`, `else`, `switch`) qui font emprunter un chemin plutôt qu'un autre, et les structures de **répétition** (`while`, `do-while`, `for`, for-each) qui répètent un bloc. Ce sont les briques qui transforment une suite d'instructions linéaire en un vrai programme qui *raisonne*.

---

## À retenir

### 1. Un programme suit un flux d'exécution

Par défaut, la JVM exécute les instructions **de haut en bas, une par une**. Le flux de contrôle permet de **casser cette linéarité** : sauter un bloc (décision), le répéter (boucle), ou en sortir plus tôt. Tout repose sur l'évaluation d'**expressions booléennes** — des conditions qui valent `true` ou `false`.

> **Analogie** : un programme sans contrôle de flux est une recette qu'on lit dans l'ordre sans jamais réfléchir. Les décisions sont les « si la pâte est trop sèche, ajoute de l'eau » ; les boucles sont les « remue jusqu'à ébullition ». Sans elles, on ne fait qu'exécuter, on ne s'adapte pas.

### 2. Les opérateurs

Une condition se construit avec des opérateurs. Il faut les distinguer nettement.

**Arithmétiques** — produisent un nombre :

| Opérateur | Rôle | Exemple |
|---|---|---|
| `+` `-` `*` `/` | opérations de base | `7 / 2` → `3` (division **entière** !) |
| `%` | reste (modulo) | `7 % 2` → `1` |

> **Piège de la division entière** : `int / int` donne un `int`, la partie décimale est **tronquée**. `7 / 2` vaut `3`, pas `3.5`. Pour obtenir `3.5`, un opérande doit être décimal : `7.0 / 2`. Le modulo `%` sert à tester la parité (`n % 2 == 0`) ou la divisibilité.

**Relationnels (de comparaison)** — produisent un `boolean` :

| Opérateur | Signifie |
|---|---|
| `==` | égal à |
| `!=` | différent de |
| `<` `>` `<=` `>=` | ordre |

> **Attention** : `==` compare des **valeurs** pour les primitifs, mais des **références** pour les objets (dont `String`). Pour comparer le contenu de deux `String`, on utilise **`.equals()`**, jamais `==` (voir chapitre 01).

**Logiques** — combinent des booléens :

| Opérateur | Nom | Résultat |
|---|---|---|
| `&&` | ET | `true` si les **deux** sont vrais |
| `\|\|` | OU | `true` si **au moins un** est vrai |
| `!` | NON | inverse la valeur |

> **Court-circuit (short-circuit)** : `&&` et `||` **arrêtent l'évaluation dès que le résultat est connu**. Dans `a != null && a.length() > 0`, si `a` est `null`, la partie droite n'est **pas** évaluée — ce qui évite une `NullPointerException`. C'est un idiome de sécurité fondamental.

**Assignation** — `=` affecte ; les versions composées `+=`, `-=`, `*=`, `/=`, `%=` combinent opération et affectation : `x += 3` équivaut à `x = x + 3`.

**Unaires — incrément/décrément** : `++` et `--`.

```java
int i = 5;
int a = i++;   // post-increment: a = 5, THEN i becomes 6
int b = ++i;   // pre-increment: i becomes 7 FIRST, THEN b = 7
```

- `i++` (postfixé) : utilise la valeur **puis** incrémente.
- `++i` (préfixé) : incrémente **puis** utilise la valeur.

**Ternaire** — un `if/else` condensé qui **retourne une valeur** :

```java
int max = (a > b) ? a : b;   // condition ? valueIfTrue : valueIfFalse
```

### 3. Précédence des opérateurs

Comme en maths, tous les opérateurs n'ont pas la même priorité. Ordre (du plus fort au plus faible) : `!` et unaires → `* / %` → `+ -` → comparaisons → `&&` → `||` → assignation. En cas de doute, **mets des parenthèses** : elles clarifient l'intention et évitent les bugs silencieux.

```java
boolean ok = a > 0 && b > 0 || c > 0;      // ambigu à lire
boolean ok2 = (a > 0 && b > 0) || c > 0;   // explicite
```

### 4. La décision : `if` / `else if` / `else`

C'est la structure de décision de base. Elle exécute un bloc **seulement si** la condition est vraie.

```java
if (score >= 90) {
    grade = 'A';
} else if (score >= 80) {
    grade = 'B';
} else {
    grade = 'C';
}
```

- La condition est **obligatoirement** entre parenthèses et **doit** être un `boolean` (contrairement à C, on ne peut pas écrire `if (x)` avec `x` entier).
- `else if` chaîne les cas : **le premier vrai gagne**, les suivants sont ignorés.
- `else` est le cas « par défaut », optionnel.
- **Toujours mettre des accolades `{}`**, même pour une seule instruction. Sans elles, seule la première instruction est conditionnée — source classique de bugs.

### 5. La décision : `switch`

Quand on teste **une seule variable** contre plusieurs valeurs constantes, `switch` est plus lisible qu'une longue chaîne de `else if`.

```java
switch (day) {
    case 1:
        System.out.println("Monday");
        break;
    case 6:
    case 7:
        System.out.println("Weekend");   // fall-through volontaire
        break;
    default:
        System.out.println("Weekday");
        break;
}
```

- **`break` est essentiel** : sans lui, l'exécution « tombe » (`fall-through`) dans le `case` suivant et continue. C'est parfois voulu (regrouper `case 6:` et `case 7:`), mais le plus souvent c'est un bug quand on l'oublie.
- `default` gère « aucun cas ne correspond » (optionnel mais recommandé).
- `switch` accepte `int`, `char`, `String` (depuis Java 7), et les `enum`.

### 6. La répétition : `while` et `do-while`

**`while`** teste la condition **avant** chaque tour. Le corps peut ne jamais s'exécuter.

```java
int i = 0;
while (i < 5) {
    System.out.println(i);
    i++;                 // sans cela → boucle infinie !
}
```

**`do-while`** teste la condition **après** : le corps s'exécute **au moins une fois**.

```java
int n;
do {
    n = readInput();
} while (n < 0);          // repeats while input is invalid
```

> **Piège n°1 des boucles** : la **boucle infinie**. Il faut que la condition finisse par devenir fausse — donc que quelque chose **progresse** dans le corps (incrément, changement d'état). Oublier `i++` est l'erreur classique.

### 7. La répétition : `for`

`for` regroupe en une ligne les trois éléments d'une boucle à compteur : **initialisation ; condition ; mise à jour**.

```java
for (int i = 0; i < 5; i++) {
    System.out.println(i);   // 0 1 2 3 4
}
```

1. `int i = 0` : exécuté **une seule fois**, au début.
2. `i < 5` : testé **avant** chaque tour ; si faux, on sort.
3. `i++` : exécuté **à la fin** de chaque tour.

C'est la boucle idéale quand on connaît le **nombre d'itérations** ou qu'on a besoin de l'**index** (parcourir un tableau, compter).

### 8. La répétition : `for-each` (enhanced for)

Pour parcourir **tous** les éléments d'un tableau ou d'une collection **sans gérer d'index**, le for-each est plus court et plus sûr.

```java
int[] nums = {2, 4, 6};
for (int n : nums) {          // "for each n in nums"
    System.out.println(n);
}
```

- Se lit « pour chaque `n` dans `nums` ».
- On ne peut **pas** modifier le tableau via la variable de boucle, ni connaître l'index. Si tu as besoin de l'index ou de modifier les éléments, reviens au `for` classique.

### 9. `break` et `continue`

Ces deux mots-clés altèrent le déroulement **à l'intérieur** d'une boucle :

- **`break`** : **sort immédiatement** de la boucle (ou du `switch`).
- **`continue`** : **saute le reste du tour** et passe directement à l'itération suivante.

```java
for (int i = 0; i < 10; i++) {
    if (i == 5) break;        // stops the loop entirely at 5
    if (i % 2 == 0) continue; // skips even numbers
    System.out.println(i);    // prints 1, 3
}
```

### 10. Portée (scope) des blocs

Une variable déclarée dans un bloc `{ }` (y compris dans l'en-tête d'un `for`) **n'existe qu'à l'intérieur** de ce bloc. En dehors, le compilateur ne la connaît plus.

```java
for (int i = 0; i < 3; i++) { /* ... */ }
// System.out.println(i);   // ERROR: i is out of scope here
```

Si tu as besoin de la valeur **après** la boucle, déclare la variable **avant**.

---

## Commandes & outils

Le flux reste celui du chapitre 01 : compiler avec `javac`, exécuter avec `java`.

```bash
javac Loops.java   # -> creates Loops.class
java Loops         # -> runs it
```

### Snippet 1 — décision complète avec opérateurs

```java
public class Grade {
    public static void main(String[] args) {
        int score = 76;
        char grade;

        if (score >= 90) {
            grade = 'A';
        } else if (score >= 80) {
            grade = 'B';
        } else if (score >= 70) {
            grade = 'C';
        } else {
            grade = 'F';
        }
        System.out.println("Grade: " + grade);   // Grade: C
    }
}
```

### Snippet 2 — `switch` avec regroupement de cas

```java
public class DayType {
    public static void main(String[] args) {
        int day = 6;
        switch (day) {
            case 6:
            case 7:
                System.out.println("Weekend");
                break;
            default:
                System.out.println("Weekday");
        }
    }
}
```

### Snippet 3 — les trois boucles pour le même résultat

```java
public class Count {
    public static void main(String[] args) {
        // for
        for (int i = 1; i <= 3; i++) System.out.print(i + " ");
        System.out.println();                  // 1 2 3

        // while
        int j = 1;
        while (j <= 3) { System.out.print(j + " "); j++; }
        System.out.println();                  // 1 2 3

        // do-while
        int k = 1;
        do { System.out.print(k + " "); k++; } while (k <= 3);
        System.out.println();                  // 1 2 3
    }
}
```

### Snippet 4 — boucles imbriquées (table de multiplication)

```java
public class MultTable {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                System.out.printf("%d ", i * j);
            }
            System.out.println();   // newline after each row
        }
    }
}
// 1 2 3
// 2 4 6
// 3 6 9
```

### Snippet 5 — `break` / `continue` et modulo

```java
public class Evens {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1; i <= 100; i++) {
            if (i % 2 != 0) continue;   // skip odd
            if (i > 20) break;          // stop after 20
            sum += i;
        }
        System.out.println("Sum: " + sum);   // 2+4+...+20 = 110
    }
}
```

---

## Règles & style (linter)

Pour les projets Java Holberton, les contraintes de forme sont constantes :

- **Nom de classe = nom du fichier.** `public class Loops` doit être dans `Loops.java`, casse comprise. Sinon `javac` refuse : `class Loops is public, should be declared in a file named Loops.java`.
- **Pas de `package`.** Supprime toute ligne `package ...;` ajoutée par l'IDE : elle change l'emplacement attendu du `.class`.
- **N'uploader que les `.java`**, jamais les `.class` (bytecode généré, recompilé par le correcteur).
- **Compilation sur Ubuntu 20.04 avec `javac`** : ton code doit compiler proprement dans cet environnement, sans dépendance à un IDE.
- **Conventions Google Java Style / checkstyle** : indentation de 2 (ou 4) espaces cohérente, accolades `{` en fin de ligne, un espace après les mots-clés (`if (`, `for (`), `camelCase` pour variables/méthodes, `UPPER_CASE` pour les constantes `final`. Vérification :

```bash
# checkstyle avec la config Google (si fournie par le projet)
java -jar checkstyle.jar -c /google_checks.xml *.java
```

- **Toujours des accolades `{}`** autour des corps de `if`/`for`/`while`, même sur une ligne : lisibilité et évitement de bugs.
- **Contraintes de lignes** : certaines tâches imposent un nombre maximum de lignes — respecte-le à la lettre, il est vérifié automatiquement.

---

## En pratique

- **Choisir la bonne boucle** : nombre d'itérations connu ou besoin de l'index → `for` ; répéter tant qu'une condition tient sans compteur → `while` ; exécuter au moins une fois → `do-while` ; parcourir tous les éléments → `for-each`.
- **Éviter la boucle infinie** : vérifie qu'une variable de la condition **change** dans le corps et que la condition finira par devenir fausse.
- **Ne jamais oublier `break`** dans un `switch`, sauf fall-through volontaire (et commente-le alors).
- **`=` vs `==`** : `=` affecte, `==` compare. `if (x = 5)` ne compile pas en Java (bonne nouvelle : le compilateur t'attrape, contrairement à C).
- **Division entière** : `moyenne = total / count` tronque si les deux sont des `int`. Convertis (`(double) total / count`) si tu veux des décimales.
- **Parenthèses** dans les conditions complexes : la clarté prime sur la concision.
- **`char` dans un `switch`** : `case 'A':` compare bien un caractère ; n'oublie pas les apostrophes simples.
- **En-têtes / `README.md`** : un `README.md` à la racine du projet est requis par le dépôt Holberton.

---

## Ressources

Références fiables :

- [Oracle — The Java™ Tutorials : Operators](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html)
- [Oracle — Control Flow Statements (`if`, `switch`, `for`, `while`, `break`, `continue`)](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html)
- [Oracle — Expressions, Statements, and Blocks](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/expressions.html)
- [Oracle — The `switch` Statement](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html)
- [W3Schools — Java Conditions et Loops](https://www.w3schools.com/java/java_conditions.asp)
