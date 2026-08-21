# Cours — Java with Databases: Introduction

Ce chapitre pose les fondations du dialogue entre une application **Java** et une **base de données relationnelle**. On y comprend *pourquoi* une application a besoin de persister ses données, ce qu'est une base relationnelle, et par quel mécanisme standard — **JDBC** — Java s'y connecte. C'est un chapitre surtout théorique : il prépare le terrain des chapitres suivants (JDBC en pratique, création de tables, JPA/Hibernate).

## À retenir

### Pourquoi une base de données ?

Un programme Java garde ses données en mémoire (dans des objets, des `List`, des `Map`). Dès que la JVM s'arrête, **tout disparaît**. Une base de données offre la **persistance** : les données survivent à l'arrêt du programme, peuvent être partagées entre plusieurs applications, interrogées efficacement, et protégées par des règles d'intégrité.

| Sans base de données | Avec base de données |
|----------------------|----------------------|
| Données en mémoire volatile | Données persistées sur disque |
| Perdues à l'arrêt du programme | Conservées durablement |
| Recherche = parcours manuel | Recherche optimisée (index) |
| Pas de partage entre apps | Accès concurrent multi-clients |
| Cohérence à la charge du dev | Contraintes gérées par le SGBD |

### Base de données relationnelle (RDBMS)

Une base **relationnelle** organise les données en **tables** (relations). Chaque table a des **colonnes** (attributs, typés) et des **lignes** (enregistrements). Les exemples de SGBD relationnels : **MySQL**, **PostgreSQL**, **MariaDB**, **Oracle Database**, **SQL Server**, **SQLite**.

- **Table** : une entité (ex. `users`, `products`).
- **Colonne** : un champ typé (`INT`, `VARCHAR`, `DATE`…).
- **Ligne (row / tuple)** : un enregistrement.
- **Primary key** : identifiant unique d'une ligne (souvent auto-incrémenté).
- **Foreign key** : référence vers la clé primaire d'une autre table — c'est ce qui crée les **relations**.

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE
);
```

### SQL : le langage des bases relationnelles

**SQL** (Structured Query Language) est le langage standard pour interroger et manipuler les données. On le découpe généralement en sous-langages :

| Catégorie | Rôle | Commandes typiques |
|-----------|------|--------------------|
| **DDL** (Data Definition) | Définir la structure | `CREATE`, `ALTER`, `DROP` |
| **DML** (Data Manipulation) | Manipuler les données | `INSERT`, `UPDATE`, `DELETE`, `SELECT` |
| **DQL** (Data Query) | Interroger | `SELECT` |
| **DCL** (Data Control) | Droits d'accès | `GRANT`, `REVOKE` |
| **TCL** (Transaction Control) | Transactions | `COMMIT`, `ROLLBACK` |

### JDBC : le pont entre Java et la base

**JDBC** (*Java Database Connectivity*) est l'**API standard** de Java pour se connecter à n'importe quelle base relationnelle et exécuter du SQL. C'est un ensemble d'interfaces (dans le package `java.sql`) que Java définit, et que chaque éditeur de base implémente via un **driver**.

L'analogie utile : JDBC est une **prise électrique standardisée**. Ton code Java branche sa fiche sur la prise (l'API `java.sql`), et derrière la prise, le **driver** spécifique (MySQL, PostgreSQL…) fait la traduction vers le protocole réel de la base. Changer de base = changer de driver et d'URL, sans réécrire toute la logique.

```
[ Code Java ]  →  [ API JDBC (java.sql) ]  →  [ Driver JDBC ]  →  [ Base de données ]
```

### Les acteurs de JDBC

| Interface / classe | Rôle |
|--------------------|------|
| `DriverManager` | Ouvre une connexion à partir d'une URL |
| `Connection` | La session ouverte avec la base |
| `Statement` / `PreparedStatement` | Porte une requête SQL à exécuter |
| `ResultSet` | Le résultat tabulaire d'un `SELECT` |
| `SQLException` | L'exception levée par toute opération JDBC |

### Le driver JDBC

Le **driver** est une bibliothèque `.jar` fournie par l'éditeur de la base. Pour MySQL, c'est **MySQL Connector/J** (`mysql-connector-j`). Sans lui sur le classpath, `DriverManager` ne saura pas parler à MySQL. Depuis JDBC 4.0, le driver est **auto-chargé** dès qu'il est sur le classpath (plus besoin de `Class.forName(...)` explicite, même si on le voit encore souvent).

## Commandes & outils

### Installer / démarrer MySQL (environnement Holberton)

```bash
# Installer le serveur MySQL
sudo apt-get install mysql-server

# Démarrer le service
sudo service mysql start

# Se connecter au client SQL
mysql -h localhost -u root -p
```

### Créer une base et un utilisateur

```sql
CREATE DATABASE IF NOT EXISTS holberton;
CREATE USER 'app'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON holberton.* TO 'app'@'localhost';
FLUSH PRIVILEGES;
```

### Récupérer le driver JDBC MySQL

Le driver est un `.jar`. On le télécharge manuellement ou (mieux) via **Maven** :

```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <version>8.3.0</version>
</dependency>
```

### Anatomie d'une URL JDBC

L'URL décrit *où* et *comment* se connecter. Format général :

```
jdbc:mysql://<host>:<port>/<database>?<params>
```

Exemple concret :

```
jdbc:mysql://localhost:3306/holberton?useSSL=false&serverTimezone=UTC
```

| Segment | Signification |
|---------|---------------|
| `jdbc:` | Protocole racine JDBC |
| `mysql:` | Sous-protocole = quel driver |
| `//localhost:3306` | Hôte et port du serveur |
| `/holberton` | Nom de la base |
| `?useSSL=false...` | Paramètres de connexion |

### Premier contact : ouvrir puis fermer une connexion

Même si le code complet arrive au chapitre suivant, voici le flux minimal qui illustre le pont JDBC. Le **try-with-resources** garantit la fermeture de la connexion.

```java
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class TestConnection {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/holberton";
        String user = "app";
        String password = "password";

        try (Connection conn = DriverManager.getConnection(url, user, password)) {
            System.out.println("Connected to the database!");
        } catch (SQLException e) {
            System.err.println("Connection failed: " + e.getMessage());
        }
    }
}
```

### Compiler et exécuter avec le driver sur le classpath

Le driver `.jar` doit figurer dans le classpath **à l'exécution**, sinon `DriverManager` échoue avec « No suitable driver found ».

```bash
# Compilation
javac TestConnection.java

# Exécution : le driver DOIT être dans le classpath
java -cp .:mysql-connector-j-8.3.0.jar TestConnection
```

Sous Windows, le séparateur de classpath est `;` au lieu de `:` :

```bash
java -cp ".;mysql-connector-j-8.3.0.jar" TestConnection
```

## Règles & style (linter)

Ce chapitre étant introductif, les règles restent celles du standard Java attendu par Holberton :

- **Google Java Style Guide** (vérifié par **checkstyle**) : indentation de 2 espaces, accolades sur la même ligne (K&R), une déclaration par ligne, noms de classes en `PascalCase`, méthodes/variables en `camelCase`, constantes en `UPPER_SNAKE_CASE`.
- **Pas de `package`** en tête de fichier si l'énoncé l'interdit (fréquent chez Holberton) : les fichiers doivent compiler à la racine. Ne déclare `package ...;` que si la tâche le demande explicitement.
- **Un fichier public = une classe publique** portant exactement le nom du fichier (`TestConnection.java` → `public class TestConnection`).
- **Nom des fichiers** : respecte au caractère près le nom imposé par la tâche.

Lancer checkstyle avec la config Google :

```bash
# Télécharger checkstyle-x.x-all.jar et google_checks.xml
java -jar checkstyle-10.12.1-all.jar -c /google_checks.xml TestConnection.java
```

Avec **Maven**, brancher le plugin checkstyle dans le `pom.xml` puis :

```bash
mvn checkstyle:check
```

## En pratique

- **« No suitable driver found »** : le `.jar` du driver n'est pas dans le classpath d'exécution. Ajoute-le avec `-cp` ou déclare-le comme dépendance Maven. Rappelle-toi que le classpath de compilation (`javac`) et d'exécution (`java`) sont distincts.
- **Ne jamais coder en dur les identifiants** dans un vrai projet : passe-les par variables d'environnement ou fichier de config. Pour les exercices Holberton, ils sont souvent passés en arguments `main(String[] args)`.
- **Toujours fermer** `Connection`, `Statement` et `ResultSet`. Le **try-with-resources** le fait automatiquement et dans le bon ordre (inverse de l'ouverture).
- **`SQLException` est une checked exception** : tu es obligé de la `catch` ou de la déclarer avec `throws`. Ce n'est pas optionnel.
- **En-têtes / commentaires** : ajoute une Javadoc sur chaque classe et méthode publique si l'énoncé l'exige (checkstyle Google le réclame par défaut).
- **Fuseau horaire et SSL** : avec MySQL Connector/J récent, ajoute `serverTimezone=UTC` et éventuellement `useSSL=false` à l'URL pour éviter les avertissements en développement local.

## Ressources

- [Projet Holberton #3280 — Java with Databases: Introduction](https://intranet.hbtn.io/projects/3280)
- [JDBC Basics — The Java Tutorials (Oracle)](https://docs.oracle.com/javase/tutorial/jdbc/basics/index.html)
- [Package `java.sql` — Java SE API](https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/package-summary.html)
- [MySQL Connector/J — Developer Guide](https://dev.mysql.com/doc/connector-j/en/)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
