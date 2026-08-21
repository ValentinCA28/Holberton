# Cours — SQL : More queries

Ce chapitre approfondit SQL : gestion des utilisateurs et des privilèges, contraintes d'intégrité (`PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`), puis interrogation de plusieurs tables à la fois avec les `JOIN`, les sous-requêtes et `UNION`.

## À retenir

### Utilisateurs et privilèges

Un serveur MySQL n'est pas ouvert à tous : chaque connexion se fait avec un **utilisateur** (`user`) identifié par un couple `'nom'@'hôte'` (ex. `'user_0d_1'@'localhost'`). L'hôte précise **d'où** l'utilisateur a le droit de se connecter ; `localhost` = depuis la machine locale.

Un **privilège** (privilege) est une autorisation d'effectuer une action. Le principe de sécurité fondamental est le **moindre privilège** : ne donner que ce qui est nécessaire.

| Privilège | Autorise |
|-----------|----------|
| `SELECT` | Lire des données |
| `INSERT` / `UPDATE` / `DELETE` | Écrire / modifier / supprimer |
| `ALL PRIVILEGES` | Tout (à réserver aux administrateurs) |
| `USAGE` | Aucun privilège (juste exister / se connecter) |

La portée s'écrit `base.table` :
- `*.*` = toutes les bases, toutes les tables.
- `hbtn_0d_2.*` = toutes les tables de la base `hbtn_0d_2`.

### Les contraintes d'intégrité

Une **contrainte** (constraint) est une règle que le SGBD fait respecter automatiquement à chaque insertion/modification. Elle garantit la **cohérence** des données : le garde-fou est dans la base, pas seulement dans le code applicatif.

| Contrainte | Garantit | Exemple |
|------------|----------|---------|
| `NOT NULL` | La colonne a toujours une valeur | un nom obligatoire |
| `UNIQUE` | Pas deux fois la même valeur | un email unique |
| `DEFAULT v` | Valeur par défaut si non fournie | `id INT DEFAULT 1` |
| `AUTO_INCREMENT` | Numéro généré automatiquement, +1 à chaque ligne | un `id` séquentiel |
| `PRIMARY KEY` | Identifiant unique de la ligne (UNIQUE + NOT NULL) | `id` |
| `FOREIGN KEY` | Référence valide vers une autre table | `state_id` pointe vers un `state` existant |

### Clé primaire (`PRIMARY KEY`)

La **clé primaire** identifie de manière unique chaque ligne d'une table. Elle combine implicitement `UNIQUE` (pas de doublon) et `NOT NULL` (jamais vide). Une table n'a qu'**une seule** clé primaire (mais elle peut porter sur plusieurs colonnes). On la couple presque toujours à `AUTO_INCREMENT` pour un identifiant technique.

### Clé étrangère (`FOREIGN KEY`)

La **clé étrangère** crée un **lien** entre deux tables : une colonne d'une table (`cities.state_id`) doit correspondre à une valeur existante de la clé primaire d'une autre table (`states.id`). C'est le cœur du modèle relationnel : l'**intégrité référentielle**.

Concrètement, si `state_id = 10` mais qu'aucun état n'a l'`id` 10, MySQL **refuse** l'insertion :

```
ERROR 1452 (23000): Cannot add or update a child row: a foreign key constraint fails
```

Analogie : on ne peut pas rattacher une ville à un état qui n'existe pas. La table « parent » (`states`) doit être créée **avant** la table « enfant » (`cities`).

### Interroger plusieurs tables : les JOIN

Quand l'information est répartie sur plusieurs tables reliées, on les **joint** (`JOIN`) sur leur colonne commune. C'est ce qui évite de dupliquer les données tout en pouvant les recombiner à la lecture.

| Type de JOIN | Ce qu'il renvoie |
|--------------|------------------|
| `INNER JOIN` | Uniquement les lignes ayant une correspondance dans les **deux** tables |
| `LEFT JOIN` | **Toutes** les lignes de la table de gauche + les correspondances de droite (`NULL` si aucune) |
| `RIGHT JOIN` | Toutes les lignes de droite + correspondances de gauche |
| `CROSS JOIN` | Produit cartésien (toutes les combinaisons) |

Le *pourquoi* de `LEFT JOIN` : il répond à des questions comme « liste TOUS les shows, même ceux sans genre » (le genre vaut alors `NULL`). Un `INNER JOIN` aurait masqué les shows sans genre.

```
tv_shows          tv_show_genres
+----+------+     +--------+---------+
| id | title|     |show_id |genre_id |
+----+------+     +--------+---------+
| 1  | Bad  | --- | 1      | 6       |
| 2  | Saul |  ?  |  (aucune ligne)   |   -> LEFT JOIN affiche Saul / NULL
+----+------+     +--------+---------+
```

### Sous-requêtes vs JOIN

Une **sous-requête** (`subquery`) répond à la même famille de besoins qu'un JOIN mais différemment : la requête interne calcule une valeur (ou une liste) utilisée par la requête externe. Certaines tâches interdisent le `JOIN` pour forcer l'usage d'une sous-requête (ex. « cities of California »).

### UNION et MINUS

- `UNION` **empile** les résultats de deux `SELECT` (colonnes compatibles) et **supprime les doublons** ; `UNION ALL` garde les doublons.
- `MINUS` (non supporté par MySQL — on l'émule avec `LEFT JOIN ... WHERE ... IS NULL` ou `NOT IN`) renvoie les lignes du premier `SELECT` absentes du second.

## Commandes & outils

### Créer des utilisateurs et accorder des privilèges

```sql
-- creates user_0d_1 (all privileges) with a password, idempotent
CREATE USER IF NOT EXISTS 'user_0d_1'@'localhost' IDENTIFIED BY 'user_0d_1_pwd';
GRANT ALL PRIVILEGES ON *.* TO 'user_0d_1'@'localhost';
FLUSH PRIVILEGES;

-- creates a read-only user on a specific database
CREATE DATABASE IF NOT EXISTS hbtn_0d_2;
CREATE USER IF NOT EXISTS 'user_0d_2'@'localhost' IDENTIFIED BY 'user_0d_2_pwd';
GRANT SELECT ON hbtn_0d_2.* TO 'user_0d_2'@'localhost';
FLUSH PRIVILEGES;

-- displays the privileges granted to a user
SHOW GRANTS FOR 'user_0d_1'@'localhost';
```

`FLUSH PRIVILEGES` recharge les tables de droits pour appliquer immédiatement les changements. `IDENTIFIED BY` définit le mot de passe.

### Créer des tables avec contraintes

```sql
-- name is mandatory
CREATE TABLE IF NOT EXISTS force_name (
    id INT,
    name VARCHAR(256) NOT NULL
);

-- id defaults to 1
CREATE TABLE IF NOT EXISTS id_not_null (
    id INT DEFAULT 1,
    name VARCHAR(256)
);

-- id must be unique
CREATE TABLE IF NOT EXISTS unique_id (
    id INT DEFAULT 1 UNIQUE,
    name VARCHAR(256)
);
```

### Clés primaires et étrangères

```sql
-- states: id is an auto-generated primary key
CREATE DATABASE IF NOT EXISTS hbtn_0d_usa;
USE hbtn_0d_usa;
CREATE TABLE IF NOT EXISTS states (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(256) NOT NULL,
    PRIMARY KEY (id)
);

-- cities: state_id references states(id)
CREATE TABLE IF NOT EXISTS cities (
    id INT NOT NULL AUTO_INCREMENT,
    state_id INT NOT NULL,
    name VARCHAR(256) NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (state_id) REFERENCES states(id)
);
```

### Sous-requête (sans JOIN)

```sql
-- lists all cities of California using a subquery
SELECT id, name FROM cities
WHERE state_id = (SELECT id FROM states WHERE name = 'California')
ORDER BY id ASC;
```

### INNER JOIN

```sql
-- each city with its state name
SELECT cities.id, cities.name, states.name
FROM cities
INNER JOIN states ON cities.state_id = states.id
ORDER BY cities.id ASC;
```

### LEFT JOIN (garder les lignes sans correspondance)

```sql
-- all shows, NULL genre_id if the show has no genre
SELECT tv_shows.title, tv_show_genres.genre_id
FROM tv_shows
LEFT JOIN tv_show_genres ON tv_shows.id = tv_show_genres.show_id
ORDER BY tv_shows.title ASC, tv_show_genres.genre_id ASC;

-- only the shows WITHOUT a genre
SELECT tv_shows.title, tv_show_genres.genre_id
FROM tv_shows
LEFT JOIN tv_show_genres ON tv_shows.id = tv_show_genres.show_id
WHERE tv_show_genres.genre_id IS NULL
ORDER BY tv_shows.title ASC, tv_show_genres.genre_id ASC;
```

### JOIN multiple + agrégation

```sql
-- number of shows linked to each genre, most popular first
SELECT tv_genres.name AS genre, COUNT(tv_show_genres.show_id) AS number_of_shows
FROM tv_genres
INNER JOIN tv_show_genres ON tv_genres.id = tv_show_genres.genre_id
GROUP BY tv_genres.name
ORDER BY number_of_shows DESC;
```

Ici trois tables sont en jeu via la table de liaison `tv_show_genres` (relation **plusieurs-à-plusieurs** : un show a plusieurs genres, un genre concerne plusieurs shows).

## Règles & style (linter)

Pas de linter SQL automatique standard, mais un **style imposé** vérifié à la correction :

- **Mots-clés SQL en MAJUSCULES** : `SELECT`, `FROM`, `INNER JOIN`, `WHERE`, `GRANT`, `CREATE`, etc.
- **Commentaire d'en-tête obligatoire** en première ligne du `.sql`, syntaxe `-- ` décrivant la tâche.
- **Un commentaire juste avant chaque requête**.
- **Newline final** sur tous les fichiers.
- **Noms de fichiers imposés** (ex. `9-cities_by_state_join.sql`) : respecter casse et tirets.
- La longueur est testée avec `wc`.
- Pour préfixer les colonnes ambiguës lors d'un JOIN, utilisez `table.colonne` (ex. `cities.name`, `states.name`) — indispensable quand deux tables ont une colonne de même nom.

Ressource de style recommandée par le projet : [SQL Style Guide](https://www.sqlstyle.guide/).

Vérifier le newline final :

```bash
tail -c1 9-cities_by_state_join.sql | xxd   # doit se terminer par 0a
```

## En pratique

**Contexte** : Ubuntu 20.04 LTS, MySQL 8.0 (8.0.25). Sandbox : identifiants `root/root`, démarrer avec `service mysql start`.

**Importer un dump SQL** (nécessaire pour les tâches sur `hbtn_0d_tvshows`) :

```bash
echo "CREATE DATABASE hbtn_0d_tvshows;" | mysql -uroot -p
curl "https://s3.eu-west-3.amazonaws.com/hbtn.intranet.project.files/holbertonschool-higher-level_programming+/274/hbtn_0d_tvshows.sql" -s | mysql -uroot -p hbtn_0d_tvshows
```

**Tester une requête :**

```bash
cat 8-cities_of_california_subquery.sql | mysql -hlocalhost -uroot -p hbtn_0d_usa
```

**Pièges classiques :**

- **Ordre de création des tables** : la table parent (`states`) doit exister avant la table enfant (`cities`) qui la référence, sinon la `FOREIGN KEY` échoue.
- **`INNER` vs `LEFT` JOIN** : « tous les shows même sans genre » impose `LEFT JOIN`. Un `INNER JOIN` supprimerait silencieusement les lignes sans correspondance. Relisez bien « at least one » (INNER) vs « if a show doesn't have a genre, display NULL » (LEFT).
- **Colonnes ambiguës** : `SELECT id ...` sur deux tables ayant `id` provoque `Column 'id' in field list is ambiguous`. Préfixez : `cities.id`.
- **Oublier `FLUSH PRIVILEGES`** après un `GRANT` peut retarder l'application des droits.
- **`GROUP BY` incohérent** : chaque colonne du `SELECT` non agrégée doit apparaître dans le `GROUP BY` (MySQL 8.0 est strict par défaut avec `ONLY_FULL_GROUP_BY`).
- **Tri multi-colonnes** : `ORDER BY title ASC, genre_id ASC` trie d'abord par titre, puis par genre. L'ordre des colonnes compte.
- **`SELECT` unique imposé** : plusieurs tâches exigent « one SELECT statement » — pas de requête intermédiaire séparée, tout doit tenir en une seule requête (d'où le JOIN).

## Ressources

- [How To Create a New User and Grant Permissions in MySQL (DigitalOcean)](https://www.digitalocean.com/community/tutorials/how-to-create-a-new-user-and-grant-permissions-in-mysql)
- [How To Use MySQL GRANT Statement (MySQLTutorial)](https://www.mysqltutorial.org/mysql-administration/mysql-grant/)
- [MySQL constraints (ZetCode)](https://zetcode.com/mysql/constraints/)
- [Basic query operation: the join](https://github.com/hs-hq/project_resources/blob/main/sql/database_design_join.md)
- [SQL technique: multiple joins and DISTINCT](https://github.com/hs-hq/project_resources/blob/main/sql/database_design_multiple_joins.md)
- [SQL technique: join types](https://github.com/hs-hq/project_resources/blob/main/sql/database_design_join_types.md)
- [SQL technique: subqueries](https://github.com/hs-hq/project_resources/blob/main/sql/database_design_subqueries.md)
- [SQL technique: union and minus](https://github.com/hs-hq/project_resources/blob/main/sql/database_design_union_minus.md)
- [The Seven Types of SQL Joins (TablePlus)](https://tableplus.com/blog/2018/09/a-beginners-guide-to-seven-types-of-sql-joins.html)
- [SQL Style Guide](https://www.sqlstyle.guide/)
- [MySQL 8.0 SQL Statement Syntax (doc officielle)](https://dev.mysql.com/doc/refman/8.0/en/sql-statements.html)
- Modélisation : [Design](https://www.guru99.com/database-design.html) · [Normalization](https://www.guru99.com/database-normalization.html) · [ER Modeling](https://www.guru99.com/er-modeling.html)

Références complémentaires fiables :

- [MySQL 8.0 — JOIN clause (doc officielle)](https://dev.mysql.com/doc/refman/8.0/en/join.html)
- [MySQL 8.0 — FOREIGN KEY constraints](https://dev.mysql.com/doc/refman/8.0/en/create-table-foreign-keys.html)
- [MySQL 8.0 — GRANT statement](https://dev.mysql.com/doc/refman/8.0/en/grant.html)
