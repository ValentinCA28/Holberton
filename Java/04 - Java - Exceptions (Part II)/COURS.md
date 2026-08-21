# Cours — Java : Exceptions (Part II)

Ce deuxième chapitre sur les exceptions va plus loin que la simple capture avec `try/catch`. On y apprend à **propager** une exception avec `throw`, à **déclarer** qu'une méthode peut en lever une avec `throws`, à **créer ses propres exceptions**, à exploiter `finally` et le `try-with-resources`, et surtout à distinguer les **checked** des **unchecked** — la distinction la plus structurante du modèle d'exceptions de Java.

---

## À retenir

### 1. Rappel : la hiérarchie des exceptions

Tout ce qui peut être « lancé » en Java descend de `Throwable`. En dessous, deux branches :

```
Throwable
├── Error            (problèmes graves de la JVM : OutOfMemoryError…) — on ne les gère pas
└── Exception
    ├── RuntimeException   (unchecked : NullPointerException, IllegalArgumentException…)
    └── (autres)           (checked : IOException, SQLException…)
```

> **Analogie** : `Error`, c'est le feu dans le bâtiment — on évacue, on ne « rattrape » pas. `Exception`, c'est une porte fermée à clé : c'est prévisible, on doit avoir un plan (clé de secours, message à l'utilisateur).

### 2. Checked vs unchecked — la distinction clé

| | **Checked** | **Unchecked** (`RuntimeException`) |
|---|---|---|
| Vérifiée par le compilateur ? | **Oui** | Non |
| Doit être `catch` ou `throws` ? | **Obligatoire** | Facultatif |
| Représente… | une condition externe récupérable (fichier absent, réseau coupé) | une **erreur de programmation** (index hors bornes, `null` déréférencé) |
| Exemples | `IOException`, `SQLException`, `ParseException` | `NullPointerException`, `IllegalArgumentException`, `ArithmeticException` |

Règle mentale : **checked = « ça peut mal tourner même si mon code est parfait »** ; **unchecked = « j'ai un bug »**. On ne rattrape pas un `NullPointerException`, on corrige le code qui l'a provoqué.

### 3. `throw` — lever une exception soi-même

`throw` crée et propage une exception. On l'utilise pour **signaler qu'un contrat est violé** :

```java
public void setAge(int age) {
    if (age < 0) {
        throw new IllegalArgumentException("age must be >= 0, got " + age);
    }
    this.age = age;
}
```

`throw` interrompt immédiatement la méthode : le reste ne s'exécute pas, l'exception remonte la pile d'appels jusqu'à un `catch` compatible (ou termine le programme).

### 4. `throws` — déclarer qu'une méthode peut échouer

`throws` (avec un **s**) est une **déclaration** dans la signature : elle prévient l'appelant qu'une exception **checked** peut sortir. C'est obligatoire pour les checked non rattrapées dans la méthode :

```java
public String readFirstLine(String path) throws IOException {
    BufferedReader r = new BufferedReader(new FileReader(path));
    return r.readLine();   // may throw IOException
}
```

L'appelant est alors forcé, à son tour, de `catch` ou de re-déclarer `throws IOException`. C'est la **propagation contrôlée**.

> Ne confonds pas : **`throw`** *lance* une instance ; **`throws`** *annonce* un type dans la signature.

### 5. `finally` — le bloc qui s'exécute toujours

Le bloc `finally` s'exécute **quoi qu'il arrive** — succès, exception rattrapée, exception non rattrapée, et même après un `return`. C'est là qu'on **libère les ressources** :

```java
BufferedReader r = null;
try {
    r = new BufferedReader(new FileReader("data.txt"));
    return r.readLine();
} catch (IOException e) {
    return null;
} finally {
    if (r != null) {
        try { r.close(); } catch (IOException ignored) { }
    }
}
```

### 6. `try-with-resources` — la version moderne

Depuis Java 7, tout objet qui implémente `AutoCloseable` peut être déclaré dans les parenthèses du `try`. Il est **fermé automatiquement** à la sortie, même en cas d'exception — plus besoin du `finally` verbeux ci-dessus :

```java
try (BufferedReader r = new BufferedReader(new FileReader("data.txt"))) {
    return r.readLine();
} catch (IOException e) {
    return null;
}
// r.close() is called automatically here
```

C'est **la** façon recommandée de gérer fichiers, flux, connexions.

### 7. Multi-catch et ordre des `catch`

On peut regrouper plusieurs types dans un seul `catch` avec `|` :

```java
try {
    risky();
} catch (IOException | ParseException e) {   // multi-catch
    System.out.println("Recoverable: " + e.getMessage());
}
```

**Ordre imposé** : un `catch` d'un type plus spécifique doit venir **avant** son parent. Sinon le compilateur refuse (« exception has already been caught ») :

```java
try { ... }
catch (FileNotFoundException e) { ... }  // subclass first
catch (IOException e) { ... }            // superclass after
```

### 8. Créer ses propres exceptions

Une exception personnalisée est une classe qui étend `Exception` (checked) ou `RuntimeException` (unchecked). On expose des constructeurs qui appellent `super(...)` :

```java
public class InsufficientFundsException extends Exception {
    public InsufficientFundsException(String message) {
        super(message);
    }
}
```

Usage :

```java
if (amount > balance) {
    throw new InsufficientFundsException("Balance too low: " + balance);
}
```

Choisir `extends Exception` (checked) si l'appelant **doit** gérer le cas ; `extends RuntimeException` si c'est une erreur de programmation.

### 9. Chaîner les exceptions (`cause`)

Pour ne pas perdre l'information d'origine quand on **relance** une exception d'un type différent, on passe la cause :

```java
try {
    parseConfig();
} catch (IOException e) {
    throw new ConfigException("Cannot load config", e);  // e = cause
}
```

La stack trace affichera alors « Caused by: … », ce qui est précieux au débogage.

### 10. Bonnes pratiques

- **Ne jamais avaler une exception** : un `catch (Exception e) { }` vide masque les bugs.
- **Attraper le plus précis possible**, pas un `Exception` générique fourre-tout.
- **Messages utiles** : inclure la valeur fautive, pas juste « erreur ».
- **Ne pas utiliser les exceptions comme flux de contrôle** normal (c'est lent et illisible).
- **Libérer les ressources** avec `try-with-resources`.

---

## Commandes & outils

### Compiler et exécuter

```bash
javac Main.java      # -> Main.class ; compile errors if a checked exception is unhandled
java Main
```

Le compilateur **refuse** de compiler si une exception checked n'est ni rattrapée ni déclarée : c'est le cœur du mécanisme « checked ».

### Snippet complet

```java
public class BankAccount {
    private double balance;

    public BankAccount(double balance) {
        this.balance = balance;
    }

    public void withdraw(double amount) throws InsufficientFundsException {
        if (amount <= 0) {
            throw new IllegalArgumentException("amount must be positive");
        }
        if (amount > balance) {
            throw new InsufficientFundsException("Cannot withdraw " + amount
                + ", balance is " + balance);
        }
        balance -= amount;
    }

    public double getBalance() {
        return balance;
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        BankAccount acc = new BankAccount(100);
        try {
            acc.withdraw(150);
        } catch (InsufficientFundsException e) {
            System.out.println("Denied: " + e.getMessage());
        }
        System.out.println("Balance: " + acc.getBalance());
    }
}
```

### Inspecter une stack trace

```java
catch (Exception e) {
    e.printStackTrace();        // full trace to stderr
    // or e.getMessage(), e.getClass().getSimpleName()
}
```

---

## Règles & style (linter)

Contraintes Holberton / Java standard :

- **Nom de fichier = nom de la classe publique.** `public class BankAccount` → `BankAccount.java`.
- **Pas de `package`** : supprimer toute ligne `package ...;`.
- **N'uploader que les `.java`**, jamais les `.class` générés.
- **Compilation sur Ubuntu 20.04 avec `javac`.**
- **Convention de nommage** : classes en `PascalCase` (exceptions suffixées par `Exception`), méthodes/variables en `camelCase`.
- **Style Google Java Style / checkstyle** : indentation 4 espaces, accolade ouvrante en fin de ligne, un espace après `catch`, `try`, etc. Si un fichier de config est fourni :

```bash
java -jar checkstyle.jar -c /google_checks.xml BankAccount.java
```

- **Ne jamais laisser un `catch` vide** — c'est signalé par la plupart des linters et par les correcteurs.
- **README.md obligatoire** à la racine du projet.

---

## En pratique

### Marche à suivre

1. Identifier ce qui peut échouer et **quel type** d'exception convient (checked si récupérable, unchecked si bug).
2. Lever avec `throw new ...` en donnant un message clair.
3. Déclarer `throws` sur la signature si l'exception checked doit remonter.
4. Rattraper au bon niveau avec un `try/catch` précis ; libérer les ressources via `try-with-resources`.

### Pièges classiques

- **Oublier `throws`** sur une méthode qui laisse échapper une checked → erreur de compilation.
- **Ordre des `catch`** : sous-classe avant super-classe, sinon refus du compilateur.
- **`finally` qui contient un `return`** : il écrase la valeur/l'exception du `try` — à éviter.
- **Rattraper `Exception` ou `Throwable`** de façon trop large masque les vrais problèmes.
- **Créer une exception mais ne jamais la `throw`** : la classe ne sert alors à rien.
- **Confondre `throw` et `throws`.**

---

## Ressources

- [Oracle — The Java™ Tutorials : Exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/)
- [Oracle — Unchecked Exceptions: The Controversy](https://docs.oracle.com/javase/tutorial/essential/exceptions/runtime.html)
- [Oracle — The try-with-resources Statement](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html)
- [Oracle — Creating Exception Classes](https://docs.oracle.com/javase/tutorial/essential/exceptions/creating.html)
- [Baeldung — Exception Handling in Java](https://www.baeldung.com/java-exceptions)
- [Baeldung — Checked and Unchecked Exceptions](https://www.baeldung.com/java-checked-unchecked-exceptions)
