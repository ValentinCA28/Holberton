# Cours — RNCP Backend : Conception et développement de Base De Données

Volet Backend de la préparation au titre RNCP. L'énoncé archivé ne contient pas de tâche : ce chapitre est un **rappel de compétences** attendu au rapport de projet et à l'entretien technique. L'objectif est de savoir **concevoir** une base de données (du besoin au schéma), la **développer** (SQL, contraintes, index), et l'**exploiter proprement** dans une application — et de **justifier ces choix devant le jury**. Ce cours synthétise l'essentiel du cycle conception → implémentation.

## À retenir

### Les deux grandes familles de bases de données
| | **Relationnel (SQL)** | **NoSQL** |
|---|---|---|
| Modèle | Tables, lignes, colonnes, relations | Documents, clé-valeur, colonnes, graphes |
| Schéma | Strict, défini à l'avance | Souple, dynamique |
| Exemples | MySQL, PostgreSQL, MariaDB, SQLite | MongoDB, Redis, Cassandra |
| Points forts | Intégrité, transactions **ACID**, requêtes complexes (jointures) | Scalabilité horizontale, flexibilité |
| Quand ? | Données structurées, cohérence critique | Gros volumes, structure changeante |

Pour un projet RNCP web classique, le **relationnel** est le choix par défaut. Savoir **justifier** son choix est plus important que le choix lui-même.

### Le cycle de conception : MCD → MLD → MPD
La démarche **Merise**, à connaître pour le jury :
- **MCD** (Modèle Conceptuel de Données) : le **quoi**, indépendant de la technique. Entités (Client, Commande), associations (« un client passe des commandes »), cardinalités (1,1 / 0,n). C'est le **diagramme entité-association**.
- **MLD** (Modèle Logique de Données) : traduction en **tables et clés**. Les associations deviennent des clés étrangères ou des tables de liaison.
- **MPD** (Modèle Physique de Données) : le **SQL réel** (`CREATE TABLE`), avec types, contraintes et index, pour un SGBD précis.

### Clés primaires et étrangères
- **Clé primaire** (`PRIMARY KEY`) : identifie **de façon unique** chaque ligne d'une table (souvent un `id` auto-incrémenté). Obligatoire, unique, non nulle.
- **Clé étrangère** (`FOREIGN KEY`) : une colonne qui **référence** la clé primaire d'une autre table. C'est elle qui crée les **relations** et garantit l'**intégrité référentielle** (impossible de référencer un client qui n'existe pas).

### Les cardinalités et types de relations
- **1:1** — une ligne A pour une ligne B (rare).
- **1:N** — une ligne A liée à plusieurs B (un client → plusieurs commandes). La FK va côté « N ».
- **N:M** — plusieurs des deux côtés (étudiants ↔ cours) : se résout par une **table de liaison** (table d'association) portant les deux FK.

### La normalisation
Organiser les tables pour **éviter la redondance** et les anomalies. Les 3 formes normales usuelles :
- **1NF** : valeurs atomiques (pas de liste dans une cellule), une clé.
- **2NF** : 1NF + chaque colonne dépend de **toute** la clé primaire.
- **3NF** : 2NF + aucune colonne ne dépend d'une autre colonne non-clé.

En pratique, viser la **3NF** évite la plupart des problèmes. La **dénormalisation** (réintroduire de la redondance) se fait sciemment, pour la performance, et se justifie.

### ACID : la fiabilité transactionnelle
Une **transaction** est un groupe d'opérations tout-ou-rien. Propriétés **ACID** :
- **Atomicity** : tout ou rien.
- **Consistency** : la base reste valide (contraintes respectées).
- **Isolation** : les transactions concurrentes ne se corrompent pas.
- **Durability** : une fois validée (`COMMIT`), c'est persistant.

Exemple type : un virement (débit + crédit) doit être atomique — sinon l'argent disparaît.

### Index : la performance des requêtes
Un **index** est une structure qui accélère les recherches sur une colonne (comme l'index d'un livre). On indexe les colonnes souvent utilisées en `WHERE`, `JOIN`, `ORDER BY`. Contrepartie : chaque index **ralentit** les écritures et occupe de l'espace — ne pas tout indexer.

## Commandes & outils

### Créer une base et des tables (DDL)
```sql
CREATE DATABASE shop CHARACTER SET utf8mb4;

CREATE TABLE customers (
    id    INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    name  VARCHAR(120) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    total       DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);
```

### Manipuler les données (DML)
```sql
INSERT INTO customers (email, name) VALUES ('a@ex.com', 'Alice');
SELECT * FROM customers WHERE email = 'a@ex.com';
UPDATE customers SET name = 'Alicia' WHERE id = 1;
DELETE FROM customers WHERE id = 1;
```

### Une jointure (relation 1:N)
```sql
-- Toutes les commandes avec le nom du client
SELECT o.id, o.total, c.name
FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE c.email = 'a@ex.com';
```

### Table de liaison (relation N:M)
```sql
CREATE TABLE enrollments (
    student_id INT NOT NULL,
    course_id  INT NOT NULL,
    PRIMARY KEY (student_id, course_id),          -- clé composite
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id)  REFERENCES courses(id)
);
```

### Index et transaction
```sql
CREATE INDEX idx_orders_customer ON orders(customer_id);   -- accélère la jointure

START TRANSACTION;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;   -- atomique : les deux ou aucune
```

### Sécurité : requêtes paramétrées (anti-injection SQL)
```python
# JAMAIS de concaténation. Le driver sépare la requête des valeurs.
cur.execute("SELECT * FROM customers WHERE email = %s", (email,))
```
Point transverse avec la sécurité backend (chapitre 12) : **toute entrée utilisateur passe par des requêtes paramétrées**, jamais par du string building.

## Règles & style (conventions BDD)

Pas de linter dédié, mais des **conventions professionnelles** attendues au rapport :

- **Nommage cohérent** : tables au pluriel ou singulier mais **de façon uniforme**, `snake_case`, noms explicites en anglais.
- **Une clé primaire par table**, systématiquement.
- **Contraintes d'intégrité** : `NOT NULL`, `UNIQUE`, `FOREIGN KEY`, `CHECK` — la base protège ses données elle-même.
- **Types adaptés** : `DECIMAL` pour l'argent (pas `FLOAT`), `DATETIME`/`DATE`, `VARCHAR` dimensionné, `utf8mb4` pour l'encodage.
- **Normalisation en 3NF** par défaut ; dénormalisation justifiée.
- **Index raisonnés** sur les colonnes de recherche/jointure.
- **Migrations versionnées** (outil de migration, scripts SQL dans le dépôt Git) plutôt que des modifications manuelles.
- **Jamais de secrets en dur** : identifiants de connexion en variables d'environnement.
- **Requêtes paramétrées obligatoires** (sécurité).

## En pratique

- **Pour le RNCP** : présentez un **MCD/MLD** de votre base dans le rapport, expliquez vos **relations, clés et choix de types**, et sachez justifier SQL vs NoSQL. Le jury demande souvent de commenter le schéma.
- **Piège n°1 : oublier les clés étrangères.** Sans elles, pas d'intégrité : des commandes peuvent pointer vers des clients inexistants.
- **Piège n°2 : `FLOAT` pour l'argent.** Erreurs d'arrondi ; utiliser `DECIMAL`.
- **Piège n°3 : concaténer les entrées dans le SQL** → injection SQL. Toujours paramétrer.
- **Piège n°4 : sur-indexer.** Les index accélèrent les lectures mais pénalisent les écritures.
- **Piège n°5 : schéma non normalisé** → données dupliquées et incohérentes. Viser la 3NF.
- **Sauvegardes** : savoir faire un `mysqldump` (ou équivalent) et restaurer — question classique.

## Ressources

- [MySQL — Documentation officielle](https://dev.mysql.com/doc/)
- [PostgreSQL — Documentation officielle](https://www.postgresql.org/docs/)
- [Merise / MCD — introduction (SQL.sh)](https://sql.sh/apprendre/merise)
- [Les formes normales et la normalisation (Wikipédia)](https://fr.wikipedia.org/wiki/Forme_normale_(bases_de_donn%C3%A9es_relationnelles))
- [Propriétés ACID (Wikipédia)](https://fr.wikipedia.org/wiki/Propri%C3%A9t%C3%A9s_ACID)
- [MongoDB — Documentation (NoSQL)](https://www.mongodb.com/docs/)
- [OWASP — SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
