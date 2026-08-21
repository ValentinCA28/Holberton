# Cours — Java with Databases: Creating Tables and Manipulating Data with JDBC

Après avoir appris à *lire* une base avec JDBC, ce chapitre apprend à la *façonner* et à la *modifier* : créer des tables (**DDL**), insérer, mettre à jour et supprimer des lignes (**DML**), récupérer les clés générées, exécuter des lots (**batch**) et sécuriser un ensemble d'opérations avec les **transactions**. C'est le chapitre où JDBC devient réellement opérationnel pour une application complète.

## À retenir

### DDL vs DML : deux façons de toucher la base

| | DDL (Data Definition Language) | DML (Data Manipulation Language) |
|---|---|---|
| But | Définir/modifier la **structure** | Modifier les **données** |
| Commandes | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` | `INSERT`, `UPDATE`, `DELETE` |
| Méthode JDBC | `executeUpdate` (renvoie 0) | `executeUpdate` (renvoie le nb de lignes) |
| Transactionnel ? | En MySQL/InnoDB, souvent **auto-commit implicite** | Oui, annulable par `ROLLBACK` |

Point clé : côté JDBC, **DDL et DML passent tous deux par `executeUpdate`**. La différence est dans le SQL, pas dans l'appel Java.

### Créer une table (DDL)

```java
String ddl = "CREATE TABLE IF NOT EXISTS users ("
           + "  id INT AUTO_INCREMENT PRIMARY KEY,"
           + "  name VARCHAR(255) NOT NULL,"
           + "  email VARCHAR(255) UNIQUE,"
           + "  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP"
           + ")";
try (Statement stmt = conn.createStatement()) {
    stmt.executeUpdate(ddl);      // renvoie 0 pour un CREATE
}
```

Une commande DDL est **statique** (pas de valeur externe) : un `Statement` suffit et il n'y a pas de risque d'injection. `IF NOT EXISTS` rend l'opération **idempotente** — la relancer ne plante pas.

### Insérer des données (INSERT)

Dès qu'il y a des **valeurs externes**, on utilise `PreparedStatement`. `executeUpdate` renvoie le nombre de lignes insérées.

```java
String sql = "INSERT INTO users (name, email) VALUES (?, ?)";
try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
    pstmt.setString(1, "Alice");
    pstmt.setString(2, "alice@example.com");
    int rows = pstmt.executeUpdate();
    System.out.println(rows + " row(s) inserted");
}
```

### Récupérer la clé auto-générée

Après un `INSERT` sur une colonne `AUTO_INCREMENT`, on récupère l'`id` créé en demandant les **generated keys** :

```java
String sql = "INSERT INTO users (name, email) VALUES (?, ?)";
try (PreparedStatement pstmt =
         conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
    pstmt.setString(1, "Bob");
    pstmt.setString(2, "bob@example.com");
    pstmt.executeUpdate();

    try (ResultSet keys = pstmt.getGeneratedKeys()) {
        if (keys.next()) {
            long newId = keys.getLong(1);
            System.out.println("New user id = " + newId);
        }
    }
}
```

### Mettre à jour (UPDATE) et supprimer (DELETE)

Même schéma, toujours avec `PreparedStatement` et `executeUpdate` :

```java
// UPDATE
String upd = "UPDATE users SET email = ? WHERE id = ?";
try (PreparedStatement pstmt = conn.prepareStatement(upd)) {
    pstmt.setString(1, "alice.new@example.com");
    pstmt.setInt(2, 1);
    int updated = pstmt.executeUpdate();   // nb de lignes modifiées
}

// DELETE
String del = "DELETE FROM users WHERE id = ?";
try (PreparedStatement pstmt = conn.prepareStatement(del)) {
    pstmt.setInt(1, 42);
    int deleted = pstmt.executeUpdate();   // nb de lignes supprimées
}
```

**Piège majeur** : un `UPDATE` ou `DELETE` **sans clause `WHERE`** affecte *toutes* les lignes de la table. À vérifier systématiquement.

### Les transactions : tout ou rien

Par défaut, JDBC est en mode **auto-commit** : chaque `executeUpdate` est validé immédiatement et définitivement. Pour grouper plusieurs opérations en une unité **atomique** (transfert bancaire : débit + crédit doivent réussir ensemble ou échouer ensemble), on désactive l'auto-commit :

```java
try {
    conn.setAutoCommit(false);            // début de transaction

    // ... plusieurs executeUpdate ...
    debit.executeUpdate();
    credit.executeUpdate();

    conn.commit();                        // tout est validé d'un coup
} catch (SQLException e) {
    conn.rollback();                      // annule TOUT en cas d'échec
    throw e;
} finally {
    conn.setAutoCommit(true);             // restaure le mode par défaut
}
```

Les transactions garantissent les propriétés **ACID** (Atomicité, Cohérence, Isolation, Durabilité), à condition d'utiliser un moteur transactionnel (InnoDB en MySQL, pas MyISAM).

### Les batchs : exécuter beaucoup d'un coup

Insérer 10 000 lignes une par une = 10 000 allers-retours réseau. Le **batch** empile les opérations et les envoie en un seul lot, bien plus rapide :

```java
String sql = "INSERT INTO users (name, email) VALUES (?, ?)";
try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
    conn.setAutoCommit(false);
    for (User u : users) {
        pstmt.setString(1, u.getName());
        pstmt.setString(2, u.getEmail());
        pstmt.addBatch();                 // empile
    }
    int[] results = pstmt.executeBatch(); // envoie tout le lot
    conn.commit();
}
```

## Commandes & outils

### Récapitulatif des méthodes d'exécution

| Méthode | Type de SQL | Retour |
|---------|-------------|--------|
| `executeUpdate(sql)` | `CREATE`, `INSERT`, `UPDATE`, `DELETE`, `DROP` | `int` (lignes affectées) |
| `executeQuery(sql)` | `SELECT` | `ResultSet` |
| `executeBatch()` | Lot d'`addBatch()` | `int[]` (une entrée par commande) |
| `getGeneratedKeys()` | Après INSERT avec `RETURN_GENERATED_KEYS` | `ResultSet` des clés |

### Compiler

```bash
javac CreateUsers.java
```

### Exécuter avec le driver JDBC MySQL

Le driver `.jar` doit être sur le classpath d'exécution :

```bash
java -cp .:mysql-connector-j-8.3.0.jar CreateUsers localhost holberton app password
```

### Programme complet : créer une table puis insérer

```java
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.Statement;
import java.sql.SQLException;

public class CreateUsers {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/" + args[0];
        String user = args[1];
        String password = args[2];

        String ddl = "CREATE TABLE IF NOT EXISTS users ("
                   + "id INT AUTO_INCREMENT PRIMARY KEY,"
                   + "name VARCHAR(255) NOT NULL,"
                   + "email VARCHAR(255) UNIQUE)";
        String insert = "INSERT INTO users (name, email) VALUES (?, ?)";

        try (Connection conn = DriverManager.getConnection(url, user, password)) {
            try (Statement stmt = conn.createStatement()) {
                stmt.executeUpdate(ddl);
            }
            try (PreparedStatement pstmt = conn.prepareStatement(insert)) {
                pstmt.setString(1, "Alice");
                pstmt.setString(2, "alice@example.com");
                int rows = pstmt.executeUpdate();
                System.out.println(rows + " row(s) inserted");
            }
        } catch (SQLException e) {
            System.err.println("Database error: " + e.getMessage());
        }
    }
}
```

### Vérifier le résultat côté MySQL

```bash
mysql -u app -p holberton -e "SELECT * FROM users;"
```

### Avec Maven

```bash
mvn clean package
mvn exec:java -Dexec.mainClass="CreateUsers" -Dexec.args="localhost holberton app password"
```

## Règles & style (linter)

- **Google Java Style Guide** via **checkstyle** : 2 espaces d'indentation, imports explicites, Javadoc sur les membres publics, lignes ≤ 100 colonnes, accolades K&R.
- **Pas de `package`** en tête si l'énoncé l'interdit — garder les classes au default package pour qu'elles compilent à la racine. N'ajoute `package` que si la tâche le demande.
- **Nom de fichier = classe publique** exactement.
- **`PreparedStatement` obligatoire** dès qu'une valeur variable entre dans une requête : c'est à la fois une règle de style et la protection contre l'**injection SQL**. La concaténation de chaînes SQL est proscrite.
- **`WHERE` explicite** sur tout `UPDATE`/`DELETE` : un analyseur statique (SpotBugs) et les reviewers le vérifient.
- **Ressources fermées** via try-with-resources : aucune `Connection`/`Statement`/`ResultSet` laissée ouverte.

Lancer le linter :

```bash
# En ligne de commande
java -jar checkstyle-10.12.1-all.jar -c /google_checks.xml CreateUsers.java

# Via Maven
mvn checkstyle:check
```

## En pratique

- **`IF NOT EXISTS` / `IF EXISTS`** rendent les scripts DDL rejouables : indispensable pour que le checker Holberton puisse relancer ton programme sans erreur.
- **Auto-commit par défaut** : chaque `executeUpdate` est validé aussitôt. Ne t'attends pas à pouvoir « annuler » sans avoir désactivé l'auto-commit au préalable.
- **`rollback()` uniquement si `setAutoCommit(false)`** a été appelé, sinon il n'y a rien à annuler.
- **Toujours restaurer `setAutoCommit(true)`** dans un `finally` si tu réutilises la connexion (surtout avec un pool).
- **`executeUpdate` renvoie `0` pour du DDL** : c'est normal, ça ne veut pas dire échec. Un `CREATE TABLE` réussi renvoie `0`.
- **Contrainte `UNIQUE` violée** → `SQLIntegrityConstraintViolationException` (sous-classe de `SQLException`) : à attraper si tu insères des doublons potentiels.
- **Batch + transaction** vont ensemble : encadre un `executeBatch()` d'un `setAutoCommit(false)` / `commit()` pour la performance *et* l'atomicité.
- **En-têtes / Javadoc** : documente classes et méthodes publiques si checkstyle Google est requis.
- **Fuseau horaire MySQL** : ajoute `?serverTimezone=UTC` à l'URL si tu manipules des colonnes `TIMESTAMP`/`DATETIME`.

## Ressources

- [Projet Holberton #3282 — Creating Tables and Manipulating Data with JDBC](https://intranet.hbtn.io/projects/3282)
- [JDBC Basics: Updating Tables — The Java Tutorials (Oracle)](https://docs.oracle.com/javase/tutorial/jdbc/basics/prepared.html)
- [Using Transactions — The Java Tutorials (Oracle)](https://docs.oracle.com/javase/tutorial/jdbc/basics/transactions.html)
- [Interface `Statement` — Java SE API](https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/Statement.html)
- [Retrieving AUTO_INCREMENT Values — MySQL Connector/J](https://dev.mysql.com/doc/connector-j/en/connector-j-usagenotes-last-insert-id.html)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
