# Cours — Java : Serialization

Ce chapitre traite de la **sérialisation** : le mécanisme qui permet de transformer un **objet Java vivant en mémoire** en une **suite d'octets** que l'on peut écrire dans un fichier, envoyer sur le réseau ou stocker en base — puis de reconstruire l'objet à l'identique plus tard (**désérialisation**). C'est la manière standard de rendre l'état d'un objet **persistant** ou **transportable**.

---

## À retenir

### 1. Le problème que résout la sérialisation

Un objet Java vit dans la **mémoire (heap)** : dès que le programme s'arrête, il disparaît. Comment sauvegarder l'état d'un objet — un `Account`, une partie de jeu, une configuration — pour le relire au prochain lancement, ou l'envoyer à une autre machine ?

La **sérialisation** répond à ça : elle **aplati** (« flatten ») le graphe d'objets en un flux d'octets structuré. La **désérialisation** fait l'inverse : elle reconstruit l'objet à partir de ces octets.

> **Analogie** : sérialiser, c'est **démonter un meuble IKEA** pour le mettre à plat dans un carton (les octets). Désérialiser, c'est le remonter à l'arrivée, identique. Le carton, lui, peut voyager ou être stocké au grenier.

| Terme | Sens |
|---|---|
| **Serialization** | objet en mémoire → suite d'octets |
| **Deserialization** | suite d'octets → objet en mémoire |
| **Persistence** | conserver l'état au-delà de la vie du programme |
| **Marshalling** | terme voisin, souvent employé pour l'envoi réseau |

### 2. L'interface `Serializable`

En Java, un objet n'est sérialisable que si sa classe **implémente l'interface `java.io.Serializable`**. C'est une **interface marqueur** (*marker interface*) : elle ne déclare **aucune méthode**. Elle sert uniquement de **drapeau** disant à la JVM « cette classe autorise la sérialisation ».

```java
import java.io.Serializable;

public class Account implements Serializable {
    private String owner;
    private double balance;
    // ...
}
```

Si on tente de sérialiser un objet dont la classe **n'implémente pas** `Serializable`, la JVM lève une **`NotSerializableException`** à l'exécution.

### 3. `serialVersionUID` : le contrôle de version

Chaque classe sérialisable possède un identifiant de version, le **`serialVersionUID`** (un `long`). Il est écrit dans le flux d'octets et **vérifié à la désérialisation** : si le `serialVersionUID` de la classe qui relit ne correspond pas à celui stocké, la JVM lève une **`InvalidClassException`**.

```java
public class Account implements Serializable {
    private static final long serialVersionUID = 1L;
    // ...
}
```

> **Pourquoi le déclarer explicitement ?** Si tu ne le fais pas, le compilateur en **génère un automatiquement** à partir de la structure de la classe (champs, méthodes…). Le moindre changement (ajouter un champ) change cet UID généré, et tous les objets déjà sérialisés deviennent illisibles. En le fixant à la main (`1L`), tu **maîtrises la compatibilité** entre versions de ta classe.

### 4. Le mot-clé `transient` : ce qu'on ne sauvegarde pas

Un champ marqué **`transient`** est **exclu** de la sérialisation. À la désérialisation, il reprend sa **valeur par défaut** (`null` pour un objet, `0` pour un `int`, `false` pour un `boolean`).

```java
public class User implements Serializable {
    private String name;
    private transient String password;   // NOT serialized
    private transient Connection db;      // NOT serializable anyway
}
```

On utilise `transient` pour :
- les données **sensibles** (mots de passe, clés) qu'on ne veut pas écrire sur disque ;
- les champs **dérivés/recalculables** (un cache, un total) ;
- les objets **non sérialisables** (une connexion réseau, un `Thread`, un flux) qui feraient échouer toute la sérialisation.

### 5. Le graphe d'objets et la transitivité

La sérialisation est **récursive** : sérialiser un objet sérialise aussi **tous les objets qu'il référence** (ses champs non-`transient`), et ainsi de suite. C'est le **graphe d'objets**.

Conséquence importante : si `Account` contient un champ `Address address`, alors **`Address` doit aussi être `Serializable`**, sinon `NotSerializableException`. La règle se propage à tout le graphe atteignable.

Java gère aussi les **références partagées et les cycles** : si deux objets pointent vers la même instance, elle n'est écrite qu'**une fois** ; à la relecture, le partage est restauré (pas de duplication, pas de boucle infinie).

### 6. Les champs `static` ne sont pas sérialisés

Un champ **`static`** appartient à la **classe**, pas à l'instance. La sérialisation ne concerne que l'**état de l'instance**, donc les champs `static` sont **ignorés**. À la désérialisation, ils gardent la valeur courante de la classe dans la JVM qui relit — pas celle du moment de la sérialisation.

### 7. Les flux : `ObjectOutputStream` et `ObjectInputStream`

La mécanique concrète repose sur deux classes du package `java.io`, qu'on **enveloppe** autour d'un flux de fichier :

- **`ObjectOutputStream`** + `writeObject(obj)` → écrit l'objet (sérialise).
- **`ObjectInputStream`** + `readObject()` → relit l'objet (désérialise). Il retourne un `Object` qu'il faut **caster**.

> **Analogie** : `FileOutputStream` est le tuyau vers le fichier ; `ObjectOutputStream` est l'**adaptateur** posé dessus qui sait « emballer » un objet entier. On empile les deux (pattern *decorator* des flux Java).

### 8. Sérialisation binaire vs autres formats

La sérialisation native de Java produit un format **binaire propre à Java** : compact, mais **illisible** par un humain et **non interopérable** avec d'autres langages. Pour des échanges entre systèmes hétérogènes ou un stockage lisible, on préfère souvent des formats **texte** comme **JSON** ou **XML** (via des bibliothèques comme Jackson ou Gson). La sérialisation native reste idéale pour la persistance **interne** à une application Java.

---

## Commandes & outils

### Compiler et exécuter

```bash
javac Account.java SerializeDemo.java
java SerializeDemo
```

Tout est dans la bibliothèque standard : `import java.io.*;`. Aucune dépendance externe.

### Snippet 1 — Une classe sérialisable

```java
import java.io.Serializable;

public class Account implements Serializable {
    private static final long serialVersionUID = 1L;

    private String owner;
    private double balance;
    private transient String pinCode;   // excluded from serialization

    public Account(String owner, double balance, String pinCode) {
        this.owner = owner;
        this.balance = balance;
        this.pinCode = pinCode;
    }

    @Override
    public String toString() {
        return owner + " : " + balance + " (pin=" + pinCode + ")";
    }
}
```

### Snippet 2 — Sérialiser dans un fichier (`writeObject`)

```java
import java.io.*;

public class SerializeDemo {
    public static void main(String[] args) {
        Account acc = new Account("Alice", 1250.0, "4321");

        try (ObjectOutputStream out =
                     new ObjectOutputStream(new FileOutputStream("account.ser"))) {
            out.writeObject(acc);
            System.out.println("Serialized: " + acc);
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
```

Le **try-with-resources** (`try (... )`) ferme automatiquement le flux, même en cas d'erreur.

### Snippet 3 — Désérialiser depuis le fichier (`readObject`)

```java
import java.io.*;

public class DeserializeDemo {
    public static void main(String[] args) {
        try (ObjectInputStream in =
                     new ObjectInputStream(new FileInputStream("account.ser"))) {
            Account acc = (Account) in.readObject();   // cast obligatoire
            System.out.println("Deserialized: " + acc);
            // pin=null : le champ transient n'a PAS été sauvegardé
        } catch (IOException | ClassNotFoundException e) {
            e.printStackTrace();
        }
    }
}
```

`readObject()` peut lever **deux** exceptions : `IOException` (problème de flux) et `ClassNotFoundException` (la classe de l'objet relu est introuvable dans le classpath). On les capture toutes les deux.

### Les exceptions à connaître

| Exception | Cause |
|---|---|
| `NotSerializableException` | un objet du graphe n'implémente pas `Serializable` |
| `InvalidClassException` | `serialVersionUID` incompatible entre écriture et lecture |
| `ClassNotFoundException` | classe absente du classpath à la désérialisation |
| `StreamCorruptedException` | flux d'entrée corrompu ou pas un flux d'objets valide |

---

## Règles & style (linter)

Conventions Java standard du cursus Holberton :

- **Nom de classe = nom de fichier.** `public class Account` → `Account.java`, casse comprise.
- **Pas de `package`.** Retire toute ligne `package ...;` : elle change l'emplacement attendu du `.class`.
- **N'uploader que les `.java`.** Jamais les `.class` ni les fichiers `.ser` générés.
- **Compilation propre sur Ubuntu 20.04 avec `javac`.**
- **Style : Google Java Style / checkstyle** — indentation régulière, `PascalCase` pour les classes, `camelCase` pour champs et méthodes, `UPPER_SNAKE_CASE` pour les constantes (`serialVersionUID` est une exception : nom imposé par l'API). Vérification locale :

  ```bash
  java -jar checkstyle.jar -c /google_checks.xml Account.java
  ```
- **Déclare toujours `serialVersionUID`** dans une classe sérialisable : bonne pratique attendue.
- **Toujours fermer les flux** (try-with-resources). Un flux non fermé peut laisser le fichier incomplet.
- **Un `README.md`** à la racine du projet est obligatoire (règle du dépôt Holberton).

---

## En pratique

### La démarche

1. Fais implémenter `Serializable` à la classe à sauvegarder, et à **toutes** les classes de ses champs (transitivité).
2. Déclare un `serialVersionUID`.
3. Marque `transient` les champs sensibles, dérivés ou non sérialisables.
4. Écris avec `ObjectOutputStream.writeObject`, relis avec `ObjectInputStream.readObject` + cast.
5. Vérifie qu'après un aller-retour, l'objet est bien reconstruit (et que les champs `transient` sont revenus à leur valeur par défaut).

### Pièges classiques

- **Oublier `implements Serializable`** sur une classe imbriquée → `NotSerializableException` au moment du `writeObject`, pas à la compilation.
- **Oublier le cast** après `readObject()` : la méthode retourne `Object`.
- **Croire que `transient` est sauvegardé** : non, il revient à `null`/`0`/`false`.
- **Changer la structure de la classe** après avoir sérialisé, sans gérer `serialVersionUID` → `InvalidClassException` à la relecture.
- **Ne pas gérer `ClassNotFoundException`** sur `readObject` : elle est *checked*, le code ne compile pas sans.
- **Attendre un fichier lisible** : le format est binaire ; l'ouvrir dans un éditeur texte n'a pas de sens.
- **Sérialiser des données sensibles en clair** : un `.ser` n'est pas chiffré. Marque `transient` (ou chiffre) les secrets.

---

## Ressources

Références fiables :

- [Oracle — Interface `Serializable`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/Serializable.html)
- [Oracle — Classe `ObjectOutputStream`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/ObjectOutputStream.html)
- [Oracle — Classe `ObjectInputStream`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/ObjectInputStream.html)
- [Oracle — Java Object Serialization Specification](https://docs.oracle.com/en/java/javase/17/docs/specs/serialization/index.html)
- [Baeldung — Introduction to Java Serialization](https://www.baeldung.com/java-serialization)
- [Baeldung — The `transient` Keyword in Java](https://www.baeldung.com/java-transient-keyword)
