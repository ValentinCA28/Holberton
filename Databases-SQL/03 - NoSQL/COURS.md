# Cours — NoSQL

Ce chapitre change de paradigme : après le relationnel (SQL), on découvre le **NoSQL** à travers **MongoDB**, une base orientée documents. On apprend à créer, interroger, modifier et supprimer des documents depuis le shell `mongo`, puis à piloter MongoDB en Python avec **PyMongo**.

## À retenir

### NoSQL, ça veut dire quoi ?

**NoSQL** = « **Not only SQL** ». C'est une famille de bases de données qui abandonnent (totalement ou partiellement) le modèle relationnel en tables/lignes rigides. Elles sont nées du besoin de gérer d'énormes volumes de données, souvent peu ou pas structurées, avec une montée en charge **horizontale** (ajouter des serveurs plutôt que muscler un seul).

### SQL vs NoSQL : la différence de fond

| | SQL (relationnel) | NoSQL (ex. MongoDB) |
|---|---|---|
| Structure | Tables, lignes, colonnes | Collections, documents |
| Schéma | **Rigide**, défini à l'avance | **Souple** (schema-less) |
| Langage | SQL standard | API propre à chaque base |
| Relations | `JOIN`, clés étrangères | Documents imbriqués / références |
| Scalabilité | Plutôt **verticale** | Plutôt **horizontale** (sharding) |
| Cohérence | **ACID** fort | Souvent **BASE** (éventuelle) |

Le *pourquoi* : dans une base document, chaque enregistrement (document) peut avoir ses propres champs. Ajouter un attribut `address` à un seul document ne casse rien — impossible en SQL sans `ALTER TABLE` sur toute la table.

### ACID

**ACID** décrit les garanties d'une transaction fiable (au cœur du monde SQL) :

| Lettre | Propriété | Signification |
|--------|-----------|---------------|
| **A** | Atomicity (atomicité) | Tout ou rien : la transaction réussit entièrement ou est annulée |
| **C** | Consistency (cohérence) | La base passe d'un état valide à un autre état valide |
| **I** | Isolation | Les transactions concurrentes ne se marchent pas dessus |
| **D** | Durability (durabilité) | Une fois validé, c'est écrit durablement (survit à un crash) |

Beaucoup de bases NoSQL relâchent certaines de ces garanties (modèle **BASE** : *Basically Available, Soft state, Eventual consistency*) pour gagner en performance et en scalabilité. MongoDB moderne supporte toutefois des transactions ACID multi-documents.

### Le document et le stockage documentaire

Un **document storage** stocke les données sous forme de **documents** au format **BSON** (Binary JSON), très proche du JSON :

```json
{
  "_id": ObjectId("5a8fad532b69437b63252406"),
  "name": "Holberton school",
  "address": "972 Mission street",
  "topics": ["Sys admin", "AI", "Algorithm"]
}
```

- Un document = un ensemble de paires clé/valeur (comme un objet JSON ou un dictionnaire Python).
- Une **collection** regroupe des documents (équivalent souple d'une table).
- Le champ **`_id`** est la clé primaire : MongoDB le génère automatiquement (`ObjectId`) si on ne le fournit pas. Il est **unique** dans la collection.

Correspondance des vocabulaires :

| SQL | MongoDB |
|-----|---------|
| Database | Database |
| Table | Collection |
| Row / record | Document |
| Column / field | Field |
| Primary key | `_id` |

### Les types de NoSQL

| Type | Principe | Exemples |
|------|----------|----------|
| **Document** | Documents JSON/BSON | MongoDB, CouchDB |
| **Key-Value** | Une clé → une valeur | Redis, DynamoDB |
| **Column-family** | Colonnes groupées en familles | Cassandra, HBase |
| **Graph** | Nœuds et relations | Neo4j |

### Bénéfices d'une base NoSQL

- **Schéma flexible** : on fait évoluer la structure sans migration lourde.
- **Scalabilité horizontale** : répartition (sharding) sur plusieurs machines.
- **Performance** en lecture/écriture sur de gros volumes.
- **Proximité avec le code** : un document ressemble à un objet/dictionnaire, moins de « traduction » (pas d'ORM lourd).

## Commandes & outils

### Le shell mongo

On exécute un fichier de commandes en le pipant dans `mongo`. La base peut être passée en option :

```bash
cat 2-insert | mongo my_db
```

**Bases et collections :**

```javascript
// lists all databases in MongoDB
show databases

// creates or switches to the database my_db
use my_db
```

En MongoDB, une base ou une collection n'existe réellement qu'à la **première écriture** d'un document. `use my_db` bascule dessus même si elle n'existe pas encore.

**CRUD dans le shell :**

```javascript
// insert one document in the collection "school"
db.school.insert({ name: "Holberton school" })

// list all documents
db.school.find()

// list documents matching a filter
db.school.find({ name: "Holberton school" })

// count documents
db.school.count()

// add a field to all matching documents
db.school.update(
  { name: "Holberton school" },
  { $set: { address: "972 Mission street" } },
  { multi: true }
)

// delete all matching documents
db.school.deleteMany({ name: "Holberton school" })
```

Points clés :
- `db` désigne la base courante (celle passée à `mongo`).
- L'opérateur **`$set`** modifie/ajoute un champ **sans écraser** le reste du document. Sans `$set`, `update` remplacerait tout le document.
- L'option `{ multi: true }` applique la mise à jour à **tous** les documents correspondants (sinon seul le premier).

### PyMongo (Python 3 + MongoDB)

On se connecte avec `MongoClient`, puis on accède à `client.<db>.<collection>` :

```python
from pymongo import MongoClient
client = MongoClient('mongodb://127.0.0.1:27017')
school_collection = client.my_db.school
```

**Lister tous les documents :**

```python
#!/usr/bin/env python3
"""Module that lists all documents in a collection."""


def list_all(mongo_collection):
    """Return all documents of a collection, or [] if empty."""
    return list(mongo_collection.find())
```

**Insérer un document depuis `**kwargs` :**

```python
#!/usr/bin/env python3
"""Module that inserts a document in a collection."""


def insert_school(mongo_collection, **kwargs):
    """Insert a document built from kwargs, return its new _id."""
    result = mongo_collection.insert_one(kwargs)
    return result.inserted_id
```

**Mettre à jour les topics par nom :**

```python
#!/usr/bin/env python3
"""Module that updates the topics of a school by name."""


def update_topics(mongo_collection, name, topics):
    """Replace the topics list of every document matching name."""
    mongo_collection.update_many(
        {"name": name},
        {"$set": {"topics": topics}}
    )
```

**Chercher les écoles ayant un topic donné :**

```python
#!/usr/bin/env python3
"""Module that finds schools by topic."""


def schools_by_topic(mongo_collection, topic):
    """Return the list of schools having a specific topic."""
    return list(mongo_collection.find({"topics": topic}))
```

Note : quand on filtre sur un champ qui est une **liste** (`topics`), `find({"topics": "Python"})` renvoie tous les documents dont la liste `topics` **contient** "Python". MongoDB gère cela nativement.

**Statistiques sur des logs (agrégation simple avec `count_documents`) :**

```python
#!/usr/bin/env python3
"""Script that displays stats about Nginx logs stored in MongoDB."""
from pymongo import MongoClient


if __name__ == "__main__":
    client = MongoClient('mongodb://127.0.0.1:27017')
    nginx = client.logs.nginx

    print("{} logs".format(nginx.count_documents({})))
    print("Methods:")
    for method in ["GET", "POST", "PUT", "PATCH", "DELETE"]:
        count = nginx.count_documents({"method": method})
        print("\tmethod {}: {}".format(method, count))

    status = nginx.count_documents({"method": "GET", "path": "/status"})
    print("{} status check".format(status))
```

`count_documents({})` (filtre vide) compte tout ; `count_documents({"method": "GET"})` compte selon un critère. La sortie doit être **exactement** identique à l'exemple (attention à la **tabulation** `\t` devant chaque méthode).

### Importer un dump

```bash
curl -o dump.zip -s "https://s3.eu-west-3.amazonaws.com/hbtn.intranet.project.files/holbertonschool-webstack/411/dump.zip"
unzip dump.zip
mongorestore dump
```

`mongorestore` recharge un dump BSON dans le serveur (ici la base `logs`, collection `nginx`).

## Règles & style (linter)

Deux jeux de règles selon le type de fichier.

### Fichiers de commandes MongoDB

- **Ubuntu 20.04 LTS, MongoDB version 4.4.**
- **Première ligne = un commentaire** au format `// my comment`.
- Tous les fichiers **finissent par une nouvelle ligne**.
- `README.md` obligatoire à la racine du projet.
- Longueur testée avec `wc`.
- Pas d'extension imposée sur les noms (ex. `0-list_databases`, `2-insert`).

### Scripts Python (PyMongo)

- **Ubuntu 20.04 LTS, `python3` 3.9, `PyMongo` 4.8.0.**
- **Première ligne exactement** `#!/usr/bin/env python3`.
- Style **`pycodestyle`** (PEP 8), version 2.5.\*.
- **Docstring de module obligatoire** et **docstring de chaque fonction obligatoire** :
  ```bash
  python3 -c 'print(__import__("8-all").__doc__)'
  python3 -c 'print(__import__("8-all").list_all.__doc__)'
  ```
  Ces deux commandes doivent afficher une documentation non vide.
- Ne pas exécuter de code à l'import : envelopper le code d'exécution dans `if __name__ == "__main__":`.
- Fichiers finissant par une nouvelle ligne ; longueur testée avec `wc`.

Lancer le linter :

```bash
pycodestyle 8-all.py 9-insert_school.py 10-update_topics.py
# aucune sortie = aucune erreur de style
```

## En pratique

**Installation MongoDB 4.4 sur sandbox Ubuntu 22.04** : MongoDB 4.x réclame OpenSSL 1.1 (`libssl1.1`), absent d'Ubuntu 22.04. Il faut donc ajouter le dépôt `focal-security`, installer `libssl1.1`, ajouter le dépôt MongoDB 4.4, installer `mongodb-org`, préparer `/var/lib/mongodb` et `/var/log/mongodb`, puis démarrer :

```bash
sudo -u mongodb /usr/bin/mongod --config /etc/mongod.conf &
mongod --version   # doit afficher v4.4.xx
```

**Tester un script mongo :**

```bash
cat 3-all | mongo my_db
```

**Tester un script Python** (via un `*-main.py` qui importe la fonction) :

```bash
./8-main.py
```

**Pièges classiques :**

- **Oublier `$set`** dans un `update` : on écrase tout le document au lieu d'ajouter un champ.
- **Oublier `multi: true`** (shell) / utiliser `update_one` au lieu de `update_many` (PyMongo) : seule la première correspondance est modifiée.
- **Commentaire d'en-tête au mauvais format** : `//` pour mongo, `#!/usr/bin/env python3` pour Python (et pas l'inverse).
- **Docstrings manquantes** en Python : c'est un échec de correction garanti (module ET fonctions).
- **Sortie non exacte** dans `12-log_stats.py` : respecter l'ordre des méthodes, la tabulation `\t`, les libellés (`x logs`, `Methods:`, `x status check`).
- **Code exécuté à l'import** : toujours protéger avec `if __name__ == "__main__":`.
- **`count()` déprécié** : en PyMongo récent, préférer `count_documents(filtre)` à l'ancien `count()`.
- **Nom de connexion** : `MongoClient('mongodb://127.0.0.1:27017')` — le serveur écoute par défaut sur le port `27017`.

## Ressources

- [NoSQL Databases Explained (Riak)](https://riak.com/resources/nosql-databases/)
- [What is NoSQL? (YouTube)](https://www.youtube.com/watch?v=qUV2j3XBRHc)
- [MongoDB with Python Crash Course (YouTube)](https://www.youtube.com/watch?v=E-1xI85Zog8)
- [MongoDB Tutorial 2: Insert, Update, Remove, Query (YouTube)](https://www.youtube.com/watch?v=CB9G5Dvv-EE)
- [Aggregation (doc officielle MongoDB)](https://www.mongodb.com/docs/manual/aggregation/)
- [Introduction to MongoDB and Python (Real Python)](https://realpython.com/introduction-to-mongodb-and-python/)
- [mongo Shell Methods (doc officielle)](https://www.mongodb.com/docs/manual/reference/method/)
- [The mongo Shell (doc officielle)](https://www.mongodb.com/docs/mongodb-shell/)

Références complémentaires fiables :

- [PyMongo Tutorial (doc officielle)](https://pymongo.readthedocs.io/en/stable/tutorial.html)
- [MongoDB CRUD Operations (doc officielle)](https://www.mongodb.com/docs/manual/crud/)
- [PEP 8 — Style Guide for Python Code](https://peps.python.org/pep-0008/)
