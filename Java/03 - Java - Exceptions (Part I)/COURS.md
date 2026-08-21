# Cours — Java : Exceptions (Part I)

Ce chapitre introduit la **gestion des erreurs à l'exécution** en Java. Un programme correct à la compilation peut échouer *pendant* qu'il tourne : division par zéro, accès à un index inexistant, fichier absent… Java modélise ces incidents par des **exceptions**, des objets qu'on peut **attraper** et traiter au lieu de laisser le programme planter. Cette première partie pose les fondations : la hiérarchie des exceptions, le trio `try` / `catch` / `finally`, et la différence checked vs unchecked.

---

## À retenir

### 1. Qu'est-ce qu'une exception ?

Une **exception** est un **événement anormal** qui interrompt le déroulement normal d'un programme pendant son exécution. Quand une instruction ne peut pas aboutir (diviser par zéro, lire un tableau hors limites…), la JVM **crée un objet exception** et le « lance » (`throw`). Si personne ne l'attrape, le programme s'arrête et affiche une **stack trace**.

> **Analogie** : imagine une chaîne d'assemblage. Si une pièce est défectueuse, l'ouvrier ne continue pas comme si de rien n'était : il **signale** le problème (lance l'exception) et le passe à son responsable. Si personne ne sait quoi en faire, toute la chaîne s'arrête. Le `try/catch`, c'est le responsable qui **prend en charge** le problème pour que la chaîne reparte.

Une exception n'est pas forcément un bug : c'est une **condition exceptionnelle** qu'un programme robuste doit **anticiper** (un fichier peut manquer, un utilisateur peut taper des lettres au lieu d'un nombre).

### 2. Error vs Exception : la hiérarchie `Throwable`

Tout ce qui peut être lancé en Java descend de la classe **`Throwable`**. Elle a deux grandes branches :

```
                Throwable
                /        \
            Error       Exception
         (grave, on ne     /       \
         récupère pas)  RuntimeException   (autres : checked)
                        (unchecked)
```

| Branche | Exemples | On les gère ? |
|---|---|---|
| **`Error`** | `OutOfMemoryError`, `StackOverflowError` | **Non** : problèmes graves de la JVM, hors de notre contrôle. On ne les attrape pas. |
| **`Exception`** (checked) | `IOException`, `FileNotFoundException`, `SQLException` | **Oui, obligatoire** : le compilateur force à les traiter. |
| **`RuntimeException`** (unchecked) | `NullPointerException`, `ArithmeticException`, `ArrayIndexOutOfBoundsException` | **Optionnel** : le compilateur ne force pas, mais on peut les attraper. |

### 3. Checked vs Unchecked : la distinction clé

C'est **le** concept central de ce chapitre.

- **Checked exceptions** (vérifiées) : sous-classes de `Exception` **hors** `RuntimeException`. Le **compilateur exige** que tu les gères — soit avec un `try/catch`, soit en les déclarant avec `throws` (chapitre 04). Elles représentent des situations **externes et prévisibles** : un fichier absent, une connexion réseau qui échoue. Ignorer une checked exception = **erreur de compilation**.

- **Unchecked exceptions** (non vérifiées) : sous-classes de `RuntimeException`. Le compilateur **ne force pas** leur gestion. Elles signalent en général des **bugs de programmation** : oubli d'un test `null`, index hors limites, mauvaise conversion. La bonne réponse est souvent de **corriger le code**, pas de les attraper.

> **Règle mentale** : *checked* = « le monde extérieur peut mal se passer, prévois-le » ; *unchecked* = « ton code a une faille, répare-la ». Attraper une `NullPointerException` cache souvent un vrai bug au lieu de le résoudre.

### 4. Le bloc `try` / `catch`

On **entoure** le code risqué d'un `try`, et on **attrape** l'exception dans un `catch`.

```java
try {
    int result = 10 / divisor;      // risky: divisor might be 0
    System.out.println(result);
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
}
```

Fonctionnement :
1. Le code du `try` s'exécute normalement.
2. Si une exception survient, le reste du `try` est **abandonné** et la JVM cherche un `catch` **dont le type correspond**.
3. Si un `catch` correspond, son bloc s'exécute, puis le programme **continue** après le `try/catch`.
4. Si aucun ne correspond, l'exception **remonte** à l'appelant (propagation).

### 5. Attraper plusieurs types

On peut enchaîner plusieurs `catch`. Le **premier qui correspond** est exécuté.

```java
try {
    int[] tab = new int[2];
    tab[5] = 10 / Integer.parseInt(args[0]);
} catch (ArithmeticException e) {
    System.out.println("Division error");
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Index error");
}
```

> **Ordre important** : du **plus spécifique au plus général**. Un `catch (Exception e)` attrape *tout* ; s'il est placé avant un `catch` plus précis, ce dernier devient **inatteignable** et le code ne compile pas. La classe parente va toujours **en dernier**.

### 6. Le bloc `finally`

`finally` s'exécute **toujours**, qu'une exception ait été lancée ou non, qu'elle ait été attrapée ou non — même s'il y a un `return` dans le `try`. Il sert à **libérer des ressources** (fermer un fichier, une connexion).

```java
try {
    file = open("data.txt");
    process(file);
} catch (IOException e) {
    System.out.println("Read failed");
} finally {
    close(file);        // ALWAYS runs, even on error
}
```

Les combinaisons valides : `try/catch`, `try/finally`, `try/catch/finally`. Un `try` seul ne compile pas.

### 7. L'objet exception : lire l'information

L'exception attrapée (`e`) est un **objet** porteur d'informations utiles :

| Méthode | Rôle |
|---|---|
| `getMessage()` | le message décrivant l'erreur |
| `printStackTrace()` | affiche la pile d'appels menant à l'erreur (débogage) |
| `toString()` | nom de la classe + message |
| `getCause()` | l'exception d'origine, si chaînage (chapitre 04) |

```java
catch (ArithmeticException e) {
    System.out.println("Error: " + e.getMessage());   // Error: / by zero
    e.printStackTrace();                               // full trace to stderr
}
```

### 8. Lire une stack trace

Quand une exception n'est **pas** attrapée, la JVM affiche une **stack trace** avant de s'arrêter :

```
Exception in thread "main" java.lang.ArithmeticException: / by zero
    at Main.divide(Main.java:8)
    at Main.main(Main.java:4)
```

Elle se lit **de haut en bas** : la première ligne est **l'endroit exact** où l'exception a été lancée ; les suivantes remontent la chaîne d'appels. C'est l'outil de débogage n°1 : la ligne du haut te dit **quoi** et **où**.

### 9. Les exceptions unchecked courantes

À reconnaître immédiatement :

| Exception | Cause typique |
|---|---|
| `NullPointerException` | appeler une méthode sur une référence `null` |
| `ArithmeticException` | division entière par zéro |
| `ArrayIndexOutOfBoundsException` | index de tableau invalide |
| `StringIndexOutOfBoundsException` | `charAt` / `substring` hors limites |
| `NumberFormatException` | `Integer.parseInt("abc")` |
| `ClassCastException` | conversion de type invalide |

---

## Commandes & outils

Le flux de compilation/exécution est inchangé : `javac` puis `java`.

```bash
javac Divide.java
java Divide
```

### Snippet 1 — protéger une division

```java
public class Divide {
    public static void main(String[] args) {
        int a = 10, b = 0;
        try {
            System.out.println(a / b);
        } catch (ArithmeticException e) {
            System.out.println("Error: " + e.getMessage());   // Error: / by zero
        }
        System.out.println("Program continues");               // still runs
    }
}
```

### Snippet 2 — plusieurs `catch`, du spécifique au général

```java
public class Parse {
    public static void main(String[] args) {
        try {
            int n = Integer.parseInt(args[0]);   // may throw NumberFormatException
            System.out.println(100 / n);         // may throw ArithmeticException
        } catch (NumberFormatException e) {
            System.out.println("Not a number");
        } catch (ArithmeticException e) {
            System.out.println("Division by zero");
        } catch (Exception e) {                  // catch-all, LAST
            System.out.println("Unexpected: " + e);
        }
    }
}
```

### Snippet 3 — `finally` qui s'exécute toujours

```java
public class Cleanup {
    public static void main(String[] args) {
        try {
            System.out.println("Working...");
            int x = 5 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Caught");
        } finally {
            System.out.println("Cleanup done");   // ALWAYS printed
        }
    }
}
// Working...
// Caught
// Cleanup done
```

### Snippet 4 — checked exception : le compilateur force la gestion

```java
import java.io.FileReader;
import java.io.IOException;

public class ReadFile {
    public static void main(String[] args) {
        try {
            FileReader fr = new FileReader("data.txt");   // FileNotFoundException (checked)
            fr.close();                                   // IOException (checked)
        } catch (IOException e) {
            System.out.println("File error: " + e.getMessage());
        }
    }
}
// Sans le try/catch (ou un throws), ce code NE COMPILE PAS.
```

---

## Règles & style (linter)

Contraintes de forme habituelles des projets Java Holberton :

- **Nom de classe = nom du fichier** (casse comprise) ; `public class Divide` → `Divide.java`.
- **Pas de `package`** en tête de fichier.
- **N'uploader que les `.java`**, jamais les `.class`.
- **Compilation sur Ubuntu 20.04 avec `javac`**, sans dépendance IDE.
- **Google Java Style / checkstyle** : indentation cohérente, accolades en fin de ligne, `camelCase`, un espace après `try`, `catch`, `finally`. Lancement type :

```bash
java -jar checkstyle.jar -c /google_checks.xml *.java
```

- **Bonnes pratiques d'exceptions** (souvent vérifiées à la lecture) : ne pas laisser un `catch` **vide** (avaler l'erreur en silence est un anti-pattern), attraper le **type précis** plutôt que `Exception` fourre-tout, placer la classe parente **en dernier**.
- **Contraintes de lignes** par tâche : à respecter strictement quand l'énoncé les impose.

---

## En pratique

- **Entoure uniquement le code risqué** d'un `try`, pas tout le programme : un `try` trop large rend le diagnostic difficile.
- **Attrape le type le plus précis** possible. `catch (Exception e)` cache la nature réelle du problème.
- **Ne masque pas les bugs** : une `NullPointerException` se **corrige** (teste le `null`), elle ne s'attrape pas pour « faire disparaître » l'erreur.
- **`finally` pour le nettoyage** : ferme fichiers/connexions ici, car il s'exécute même en cas d'erreur (ou utilise le try-with-resources du chapitre 04).
- **Ordre des `catch`** : du spécifique au général, sinon erreur de compilation (`exception ... has already been caught`).
- **Lis la stack trace de haut en bas** : la première ligne pointe la cause exacte et le numéro de ligne.
- **Checked = obligatoire** : si `javac` réclame « unreported exception ... must be caught or declared », tu as affaire à une checked exception ; entoure-la ou déclare-la avec `throws`.
- **`README.md`** à la racine requis par le dépôt.

---

## Ressources

Références fiables :

- [Oracle — The Java™ Tutorials : Exceptions (leçon complète)](https://docs.oracle.com/javase/tutorial/essential/exceptions/index.html)
- [Oracle — Catching and Handling Exceptions (`try`/`catch`/`finally`)](https://docs.oracle.com/javase/tutorial/essential/exceptions/handling.html)
- [Oracle — The Catch or Specify Requirement (checked vs unchecked)](https://docs.oracle.com/javase/tutorial/essential/exceptions/catchOrDeclare.html)
- [Oracle — API : classe `Throwable`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html)
- [W3Schools — Java Exceptions (`try/catch/finally`)](https://www.w3schools.com/java/java_try_catch.asp)
