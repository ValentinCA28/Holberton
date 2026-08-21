# Cours — Java with Databases: Java Database Connectivity (JDBC)

Ce chapitre passe de la théorie à la pratique : on écrit du **vrai code JDBC**. On apprend à ouvrir une `Connection`, à envoyer une requête avec `Statement` ou `PreparedStatement`, à lire un résultat via `ResultSet`, à gérer proprement les `SQLException`, et à tout refermer sans fuite de ressources. C'est le socle technique de toute application Java parlant à une base relationnelle.

## À retenir

### Le flux JDBC, de bout en bout

Toute interaction JDBC suit le même enchaînement. Le retenir, c'est comprendre 90 % de l'API :

```
1. Charger le driver         (auto depuis JDBC 4.0, driver sur le classpath)
2. Ouvrir une Connection     (DriverManager.getConnection)
3. Créer un Statement        (conn.createStatement / conn.prepareStatement)
4. Exécuter la requête       (executeQuery pour SELECT, executeUpdate pour le reste)
5. Traiter le ResultSet      (rs.next(), rs.getXxx(...))
6. Fermer les ressources     (ResultSet, Statement, Connection — via try-with-resources)
```

### `DriverManager` et `Connection`

`DriverManager` est l'usine à connexions. On lui donne une **URL JDBC**, un utilisateur et un mot de passe ; il renvoie une `Connection`, c'est-à-dire une **session ouverte** avec la base.

```java
String url = "jdbc:mysql://localhost:3306/holberton";
Connection conn = DriverManager.getConnection(url, "app", "password");
```

Une `Connection` est une ressource **coûteuse et limitée** : on l'ouvre le plus tard possible, on la ferme le plus tôt possible. En production, on utilise un **pool de connexions** (HikariCP, etc.) pour les réutiliser.

### `Statement` vs `PreparedStatement` — la distinction capitale

| | `Statement` | `PreparedStatement` |
|---|---|---|
| SQL | Chaîne construite à la volée | Requête paramétrée avec `?` |
| Injection SQL | **Vulnérable** | **Protégé** |
| Compilation | À chaque exécution | Pré-compilée, réutilisable |
| Usage recommandé | SQL statique sans données externes | Dès qu'il y a une valeur variable |

**Statement** — à réserver au SQL fixe :

```java
Statement stmt = conn.createStatement();
ResultSet rs = stmt.executeQuery("SELECT id, name FROM users");
```

**PreparedStatement** — la bonne pratique par défaut. Les `?` sont des **placeholders** remplis par `setXxx(index, value)`, l'index commençant à **1** :

```java
String sql = "SELECT id, name FROM users WHERE name = ?";
PreparedStatement pstmt = conn.prepareStatement(sql);
pstmt.setString(1, userName);   // le driver échappe la valeur → pas d'injection
ResultSet rs = pstmt.executeQuery();
```

**Pourquoi c'est sûr** : avec `PreparedStatement`, la valeur n'est jamais concaténée dans le texte SQL. Le driver l'envoie comme **paramètre** distinct de la requête compilée. Un utilisateur malveillant qui saisit `'; DROP TABLE users; --` verra sa saisie traitée comme une simple chaîne, pas comme du SQL exécutable. La concaténation manuelle (`"... WHERE name = '" + userName + "'"`) est, elle, une **faille d'injection SQL**.

### `executeQuery` vs `executeUpdate` vs `execute`

| Méthode | Pour quoi | Retour |
|---------|-----------|--------|
| `executeQuery(sql)` | `SELECT` | un `ResultSet` |
| `executeUpdate(sql)` | `INSERT` / `UPDATE` / `DELETE` / DDL | un `int` (nombre de lignes affectées) |
| `execute(sql)` | Cas générique / inconnu | un `boolean` (`true` si un `ResultSet` existe) |

### `ResultSet` : lire les résultats

Un `ResultSet` est un **curseur** qui pointe *avant* la première ligne. `rs.next()` avance d'une ligne et renvoie `false` quand il n'y en a plus — d'où le pattern `while (rs.next())`.

```java
while (rs.next()) {
    int id = rs.getInt("id");           // par nom de colonne
    String name = rs.getString(2);      // ou par index (commence à 1)
    System.out.println(id + ": " + name);
}
```

On récupère chaque colonne avec le `getXxx` correspondant à son type SQL :

| Type SQL | Méthode Java |
|----------|--------------|
| `INT`, `INTEGER` | `getInt` |
| `BIGINT` | `getLong` |
| `VARCHAR`, `TEXT`, `CHAR` | `getString` |
| `DECIMAL`, `NUMERIC` | `getBigDecimal` |
| `FLOAT`, `DOUBLE` | `getDouble` |
| `BOOLEAN`, `TINYINT(1)` | `getBoolean` |
| `DATE` | `getDate` |
| `TIMESTAMP`, `DATETIME` | `getTimestamp` |

### Gestion des ressources : try-with-resources

`Connection`, `Statement` et `ResultSet` implémentent `AutoCloseable`. Le **try-with-resources** les ferme automatiquement, dans l'ordre inverse d'ouverture, **même en cas d'exception**. C'est la seule façon fiable d'éviter les fuites de connexions.

```java
String sql = "SELECT id, name FROM users WHERE active = ?";
try (Connection conn = DriverManager.getConnection(url, user, pwd);
     PreparedStatement pstmt = conn.prepareStatement(sql)) {

    pstmt.setBoolean(1, true);
    try (ResultSet rs = pstmt.executeQuery()) {
        while (rs.next()) {
            System.out.println(rs.getInt("id") + " " + rs.getString("name"));
        }
    }
} catch (SQLException e) {
    System.err.println("SQL error: " + e.getMessage());
}
```

### `SQLException` : l'exception de toute opération JDBC

Presque chaque appel JDBC déclare `throws SQLException` (**checked exception**). Il faut donc soit la `catch`, soit la propager. Elle expose des infos de diagnostic :

```java
catch (SQLException e) {
    System.err.println("Message : " + e.getMessage());
    System.err.println("SQLState: " + e.getSQLState());       // code standardisé
    System.err.println("Vendor  : " + e.getErrorCode());      // code propre au SGBD
}
```

## Commandes & outils

### Compiler

```bash
javac UserQuery.java
```

Si le code compile contre des classes du driver (rare — l'API `java.sql` suffit en général), ajoute le `.jar` au classpath de compilation :

```bash
javac -cp .:mysql-connector-j-8.3.0.jar UserQuery.java
```

### Exécuter avec le driver JDBC

Le driver **doit** être sur le classpath à l'exécution :

```bash
java -cp .:mysql-connector-j-8.3.0.jar UserQuery localhost holberton app password
```

Les arguments de connexion (host, base, user, mot de passe) sont souvent passés via `args[]` dans les exercices Holberton.

### Squelette complet d'un programme JDBC

```java
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public class UserQuery {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/" + args[0];
        String user = args[1];
        String password = args[2];
        String sql = "SELECT id, name FROM users ORDER BY id ASC";

        try (Connection conn = DriverManager.getConnection(url, user, password);
             PreparedStatement pstmt = conn.prepareStatement(sql);
             ResultSet rs = pstmt.executeQuery()) {

            while (rs.next()) {
                System.out.println(rs.getInt("id") + ": " + rs.getString("name"));
            }
        } catch (SQLException e) {
            System.err.println("Database error: " + e.getMessage());
        }
    }
}
```

### Construire et lancer avec Maven

Avec le driver déclaré en dépendance dans le `pom.xml` :

```bash
mvn clean package            # compile + tests + jar
mvn exec:java -Dexec.mainClass="UserQuery"
```

## Règles & style (linter)

- **Google Java Style Guide** contrôlé par **checkstyle** : indentation 2 espaces, imports explicites (pas de `import java.sql.*` si l'énoncé demande des imports précis), Javadoc sur classes et méthodes publiques, largeur de ligne ≤ 100 colonnes.
- **Pas de `package`** en tête si l'énoncé l'interdit : les classes restent au *default package* pour compiler à la racine du dépôt. N'ajoute `package` que si la tâche le réclame.
- **Nom de fichier = nom de la classe publique**, au caractère près.
- **Ne jamais concaténer** de valeurs dans une requête SQL : c'est autant une règle de qualité qu'une règle de sécurité — utilise `PreparedStatement`.
- **Fermer les ressources** : un `Statement`/`ResultSet` laissé ouvert est une fuite ; checkstyle et les analyseurs (SpotBugs) le signalent.

Lancer le linter :

```bash
# Checkstyle en ligne de commande
java -jar checkstyle-10.12.1-all.jar -c /google_checks.xml UserQuery.java

# Ou via Maven
mvn checkstyle:check
```

## En pratique

- **Index à partir de 1** : dans `PreparedStatement.setXxx(i, ...)` et `ResultSet.getXxx(i)`, la première position est `1`, pas `0`. Erreur classique de débutant.
- **Ordre du curseur** : oublier `rs.next()` avant le premier `getXxx` lève une `SQLException` (« before start of result set »).
- **Un `PreparedStatement` par requête logique** : ne réutilise pas un `Statement` fermé.
- **`executeQuery` pour `SELECT` seulement** ; utiliser `executeUpdate` pour `SELECT` (ou l'inverse) lève une exception.
- **`getInt` sur `NULL`** renvoie `0` : pour distinguer un vrai `0` d'un `NULL`, appelle `rs.wasNull()` juste après.
- **En-têtes / Javadoc** : documente chaque classe publique et chaque méthode publique si checkstyle Google est exigé.
- **Fuseau horaire** : avec MySQL Connector/J récent, ajoute `?serverTimezone=UTC` à l'URL pour éviter l'erreur « The server time zone value... ».
- **Ne pas hardcoder** les credentials en dehors des exercices : préfère `args[]`, variables d'environnement ou fichier de configuration.

## Ressources

- [Projet Holberton #3281 — Java with Databases: JDBC](https://intranet.hbtn.io/projects/3281)
- [JDBC Basics — The Java Tutorials (Oracle)](https://docs.oracle.com/javase/tutorial/jdbc/basics/index.html)
- [Interface `PreparedStatement` — Java SE API](https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/PreparedStatement.html)
- [Interface `ResultSet` — Java SE API](https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/ResultSet.html)
- [The try-with-resources Statement — Oracle Tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html)
- [MySQL Connector/J — Developer Guide](https://dev.mysql.com/doc/connector-j/en/)
