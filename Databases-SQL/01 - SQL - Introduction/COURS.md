# Cours — SQL : Introduction

Ce chapitre pose les fondations : comprendre ce qu'est une base de données relationnelle, installer MySQL, et manipuler données et tables avec le langage SQL (créer, lire, insérer, modifier, supprimer, agréger).

## À retenir

### Qu'est-ce qu'une base de données ?

Une **base de données** (database) est un ensemble organisé de données stockées de façon durable et interrogeable. Plutôt que d'éparpiller l'information dans des fichiers texte, on la range dans une structure qui garantit cohérence, recherche rapide et accès concurrent (plusieurs utilisateurs en même temps).

Le programme qui gère cette base s'appelle un **SGBD** (Système de Gestion de Base de Données), ou *DBMS* en anglais. **MySQL** est l'un des SGBD relationnels les plus répandus (open source, appartenant à Oracle).

### Base de données relationnelle

Le modèle **relationnel** organise les données en **tables** (relations). Une bonne analogie : une table est une feuille de tableur.

| Terme SQL | Analogie tableur | Description |
|-----------|------------------|-------------|
| Table | Feuille | Un ensemble de données de même nature (ex. `students`) |
| Row / record | Ligne | Une entité individuelle (un étudiant) |
| Column / field | Colonne | Un attribut (`id`, `name`, `score`) |
| Type | Format de cellule | La nature de la donnée (`INT`, `VARCHAR`) |

La force du modèle relationnel : les tables peuvent être **reliées** entre elles (on le verra en détail au chapitre suivant avec les clés étrangères), ce qui évite de dupliquer l'information.

### SQL, ça veut dire quoi ?

**SQL** = **Structured Query Language** (langage de requête structuré). C'est le langage standard pour parler à un SGBD relationnel. On distingue deux grandes familles d'instructions :

| Sigle | Nom complet | Rôle | Mots-clés typiques |
|-------|-------------|------|--------------------|
| **DDL** | Data Definition Language | Définir la *structure* (le schéma) | `CREATE`, `ALTER`, `DROP` |
| **DML** | Data Manipulation Language | Manipuler les *données* | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |

Le *pourquoi* de cette distinction : le DDL touche au contenant (les tables, les colonnes, les types), le DML touche au contenu (les lignes). Comprendre à quelle famille appartient une commande aide à raisonner sur ce qu'elle modifie réellement.

### Les grandes opérations sur les données : le CRUD

Toute application manipule des données selon quatre verbes, résumés par l'acronyme **CRUD** :

| CRUD | SQL | Exemple |
|------|-----|---------|
| **C**reate | `INSERT` | Ajouter un étudiant |
| **R**ead | `SELECT` | Lister les étudiants |
| **U**pdate | `UPDATE` | Corriger une note |
| **D**elete | `DELETE` | Retirer un étudiant |

### Les fonctions et l'agrégation

Une **fonction** SQL calcule une valeur à partir d'une ou plusieurs lignes. Les **fonctions d'agrégation** (aggregate functions) sont centrales : elles condensent plusieurs lignes en une seule valeur.

| Fonction | Rôle |
|----------|------|
| `COUNT(*)` | Compte le nombre de lignes |
| `AVG(col)` | Moyenne d'une colonne numérique |
| `SUM(col)` | Somme |
| `MIN(col)` / `MAX(col)` | Plus petite / plus grande valeur |

L'agrégation prend tout son sens avec `GROUP BY` : on regroupe les lignes par valeur commune, puis on agrège chaque groupe. Par exemple « combien d'étudiants par score ».

### Les sous-requêtes (subqueries)

Une **sous-requête** est une requête `SELECT` imbriquée à l'intérieur d'une autre. Le résultat de la requête interne sert à la requête externe. Analogie : on répond d'abord à une question intermédiaire (« quel est l'`id` de la Californie ? ») pour ensuite répondre à la vraie question (« quelles villes ont ce `state_id` ? »). Ce chapitre les introduit ; le chapitre 2 les approfondit.

### Backtick vs apostrophe : un piège classique

- Les **apostrophes** (`'...'`) délimitent une **chaîne de caractères** (une valeur), ex. `'Best School'`.
- Les **backticks** (`` `...` ``) délimitent un **identifiant** (nom de table ou colonne), utiles quand le nom contient un espace ou est un mot réservé, ex. `` `first_table` ``.

Confondre les deux est une erreur fréquente : `WHERE name = "Bob"` compare à la chaîne Bob, tandis que `` WHERE name = `Bob` `` chercherait une colonne nommée Bob (et échouerait).

## Commandes & outils

Tous les exemples ci-dessous sont écrits pour **MySQL 8.0**. On exécute un script en le redirigeant vers le client `mysql` :

```
cat mon_script.sql | mysql -hlocalhost -uroot -p [nom_de_la_base]
```

### Gérer les bases de données (DDL)

```sql
-- lists all databases of the MySQL server
SHOW DATABASES;

-- creates the database hbtn_0c_0 if it does not already exist
CREATE DATABASE IF NOT EXISTS hbtn_0c_0;

-- deletes the database hbtn_0c_0 if it exists
DROP DATABASE IF EXISTS hbtn_0c_0;
```

La clause `IF NOT EXISTS` / `IF EXISTS` est essentielle chez Holberton : elle rend le script **idempotent** (on peut le relancer sans erreur si l'objet existe déjà ou pas).

### Gérer les tables (DDL)

```sql
-- lists all tables of the current database
SHOW TABLES;

-- creates the table first_table if it does not already exist
CREATE TABLE IF NOT EXISTS first_table (
    id INT,
    name VARCHAR(256)
);

-- displays the CREATE statement of the table (structure)
SHOW CREATE TABLE first_table;
```

`INT` stocke un entier ; `VARCHAR(256)` une chaîne de longueur variable jusqu'à 256 caractères. `SHOW CREATE TABLE` affiche la définition complète (types, moteur `InnoDB`, jeu de caractères).

### Lire des données (DML)

```sql
-- displays all rows and all columns of first_table
SELECT * FROM first_table;

-- displays only the score and name columns, best score first
SELECT score, name FROM second_table ORDER BY score DESC;

-- filters rows: only scores greater than or equal to 10
SELECT score, name FROM second_table WHERE score >= 10 ORDER BY score DESC;
```

- `SELECT *` : toutes les colonnes ; `SELECT col1, col2` : colonnes choisies, dans l'ordre demandé.
- `WHERE` filtre les lignes selon une condition.
- `ORDER BY col DESC` trie (décroissant) ; `ASC` = croissant (par défaut).

### Insérer, modifier, supprimer (DML)

```sql
-- inserts a new row in first_table
INSERT INTO first_table (id, name) VALUES (89, 'Best School');

-- updates the score of Bob (matched by name, not by id)
UPDATE second_table SET score = 10 WHERE name = 'Bob';

-- deletes all records whose score is 5 or lower
DELETE FROM second_table WHERE score <= 5;
```

⚠️ **`UPDATE` et `DELETE` sans `WHERE` touchent TOUTES les lignes.** C'est l'erreur la plus destructrice en SQL. Toujours vérifier la clause `WHERE` avant d'exécuter.

### Agréger et grouper

```sql
-- counts the rows where id = 89
SELECT COUNT(*) FROM first_table WHERE id = 89;

-- computes the average score, result column named "average"
SELECT AVG(score) AS average FROM second_table;

-- number of records per score, most frequent first
SELECT score, COUNT(*) AS number
FROM second_table
GROUP BY score
ORDER BY number DESC;
```

`AS` donne un **alias** (un nom) à la colonne de résultat — souvent imposé par l'énoncé (ex. `average`, `number`).

### Gérer les valeurs `NULL` et vides

```sql
-- lists rows whose name is neither NULL nor empty, best score first
SELECT score, name FROM second_table
WHERE name IS NOT NULL AND name != ''
ORDER BY score DESC;
```

`NULL` signifie « absence de valeur » — ce n'est pas la même chose qu'une chaîne vide `''`. On teste `NULL` avec `IS NULL` / `IS NOT NULL`, **jamais** avec `=` (car `x = NULL` vaut toujours « inconnu »).

## Règles & style (linter)

Il n'existe pas de linter SQL automatique standard chez Holberton, mais les corrections vérifient un **style imposé**. À respecter scrupuleusement :

- **Mots-clés SQL en MAJUSCULES** : `SELECT`, `FROM`, `WHERE`, `INSERT`, `CREATE`, `ORDER BY`, etc.
- **Commentaire d'en-tête obligatoire** : la première ligne du fichier `.sql` est un commentaire qui décrit la tâche, précédé de `-- ` :
  ```sql
  -- 3 first students in the Batch ID=3
  SELECT id, name FROM students WHERE batch_id = 3 ORDER BY created_at DESC LIMIT 3;
  ```
- **Un commentaire juste avant chaque requête** (syntaxe `-- `).
- **Tous les fichiers finissent par une nouvelle ligne** (newline final). Vérifiable avec `wc` ou un éditeur configuré.
- **Noms de fichiers imposés** par l'énoncé (ex. `0-list_databases.sql`) : la casse et les tirets comptent.
- La longueur des fichiers est testée avec `wc` — restez concis, une requête par tâche sauf indication contraire.

Vérifier le newline final :

```bash
tail -c1 0-list_databases.sql | xxd   # doit se terminer par 0a
```

## En pratique

**Contexte d'exécution** : Ubuntu 22.04 LTS, MySQL 8.0 (version 8.0.25 pour la correction). Dans le sandbox, les identifiants sont `root/root`.

**Démarrer et se connecter :**

```bash
service mysql start
mysql -uroot          # ou: mysql -uroot -p  (mot de passe: root)
```

**Tester une requête** — le motif Holberton consiste à piper le fichier `.sql` dans `mysql` :

```bash
cat 4-first_table.sql | mysql -hlocalhost -uroot -p hbtn_0c_0
```

Le dernier argument (`hbtn_0c_0`) est la base sur laquelle s'exécute le script. C'est pourquoi certains scripts n'ont pas besoin de `USE` : la base est passée en argument.

**Pièges classiques à éviter :**

- **Oublier `IF NOT EXISTS` / `IF EXISTS`** : le script échoue à la deuxième exécution. Les corrections relancent vos scripts plusieurs fois.
- **Utiliser `SELECT`/`SHOW` quand c'est interdit** : plusieurs tâches interdisent explicitement ces mots-clés (créer/supprimer sans afficher). Lisez bien la consigne.
- **Confondre `'` (valeur) et `` ` `` (identifiant)** : voir plus haut.
- **`AVG (score)` avec un espace** : fonctionne en MySQL mais restez cohérent, préférez `AVG(score)`.
- **Oublier l'alias `AS`** quand l'énoncé impose un nom de colonne précis (`average`, `number`).
- **Mauvais tri** : `ORDER BY score DESC` = du plus haut au plus bas. Relisez « top first » (DESC) vs « ascending » (ASC).
- **Oublier le point-virgule `;`** en fin de requête.

## Ressources

- [What is Database & SQL? (YouTube)](https://www.youtube.com/watch?v=FR4QIeZaPeM)
- [Install MySQL (YouTube)](https://www.youtube.com/watch?v=9h3ctGFTz9w)
- [A Basic MySQL Tutorial (DigitalOcean)](https://www.digitalocean.com/community/tutorials/how-to-install-mysql-on-ubuntu-20-04)
- [Basic SQL statements: DDL and DML](https://github.com/hs-hq/project_resources/blob/main/sql/database_design_ddl_dml.md)
- [Basic queries: SQL and RA](https://github.com/hs-hq/project_resources/blob/main/sql/database_design_queries.md)
- [SQL technique: functions](https://github.com/hs-hq/project_resources/blob/main/sql/database_design_functions.md)
- [SQL technique: subqueries](https://github.com/hs-hq/project_resources/blob/main/sql/database_design_subqueries.md)
- [Backtick vs apostrophe (Stack Overflow)](https://stackoverflow.com/questions/29402361/what-makes-the-big-difference-between-a-backtick-and-an-apostrophe/29402458)
- [MySQL Cheat Sheet (PDF)](https://intellipaat.com/mediaFiles/2019/02/SQL-Commands-Cheat-Sheet.pdf?US)
- [MySQL 8.0 SQL Statement Syntax (doc officielle)](https://dev.mysql.com/doc/refman/8.0/en/sql-statements.html)
- [W3Schools SQL Tutorial](https://www.w3schools.com/sql/default.asp)

Références complémentaires fiables :

- [MySQL 8.0 Reference Manual — Data Types](https://dev.mysql.com/doc/refman/8.0/en/data-types.html)
- [SQL Style Guide (Simon Holywell)](https://www.sqlstyle.guide/)
- [MDN — SQL basics (en)](https://developer.mozilla.org/en-US/docs/Glossary/SQL)
