# Cours — Python : Object-relational mapping

Ce chapitre relie Python et les bases de données MySQL de deux façons : d'abord avec des **requêtes SQL brutes** via `MySQLdb`, puis avec un **ORM** (`SQLAlchemy`) qui fait disparaître le SQL au profit d'objets Python.

## À retenir

### Deux mondes : SQL brut vs ORM
- Avec **MySQLdb**, on écrit soi-même le SQL et on manipule des tuples de résultats. On doit savoir « comment » les données sont stockées.
- Avec un **ORM** (Object-Relational Mapper), on manipule des **objets Python** ; l'ORM traduit ces opérations en SQL. On se concentre sur « quoi faire avec mes objets », pas sur « où/comment ils sont stockés ». Bonus : le code devient **indépendant du moteur de stockage**.

### Partie 1 — MySQLdb (SQL brut)
Connexion et requête :
```python
import MySQLdb

db = MySQLdb.connect(host="localhost", port=3306,
                     user="root", passwd="root", db="my_db", charset="utf8")
cur = db.cursor()
cur.execute("SELECT * FROM states ORDER BY id ASC")
for row in cur.fetchall():
    print(row)
cur.close()
db.close()
```
Étapes : **connect → cursor → execute → fetch → close**.

⚠️ **Sécurité — injection SQL** : ne **jamais** construire une requête par concaténation de chaînes avec une entrée utilisateur. Utilisez des **requêtes paramétrées** :
```python
cur.execute("SELECT * FROM states WHERE name LIKE %s", (name,))
```
Le driver échappe la valeur : c'est la seule façon sûre de passer un argument.

### Partie 2 — SQLAlchemy (ORM)
On **mappe une classe Python sur une table** en héritant d'une base déclarative :
```python
from sqlalchemy import Column, Integer, String
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class State(Base):
    __tablename__ = "states"
    id = Column(Integer, primary_key=True, autoincrement=True, nullable=False)
    name = Column(String(128), nullable=False)
```
Chaque **attribut de classe** (`Column`) devient une **colonne** ; chaque instance devient une **ligne**.

### Engine, session, requêtes
```python
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

engine = create_engine(
    'mysql+mysqldb://{}:{}@localhost/{}'.format(user, pwd, db),
    pool_pre_ping=True)
Base.metadata.create_all(engine)          # crée les tables

Session = sessionmaker(bind=engine)
session = Session()

for state in session.query(State).order_by(State.id).all():
    print("{}: {}".format(state.id, state.name))   # aucun SQL écrit !
session.close()
```
- **engine** : la connexion/config vers la base.
- **session** : l'espace de travail où l'on ajoute, interroge, modifie des objets.
- **query** : construit la requête via des méthodes chaînées (`filter`, `order_by`, `first`, `all`).

### CRUD avec l'ORM
```python
session.add(State(name="California"))      # INSERT
session.commit()                           # valide les changements
obj = session.query(State).filter(State.id == 1).first()  # SELECT
obj.name = "New Name"; session.commit()    # UPDATE
session.delete(obj); session.commit()      # DELETE
```
`commit()` est essentiel : sans lui, rien n'est écrit en base.

## Commandes & outils

- **Installer** : `pip install mysqlclient SQLAlchemy`.
- **Passer des arguments** au script : `./script.py <user> <password> <db>` via `sys.argv`.
- **Filtrer** : `session.query(State).filter(State.name.like("a%"))`.
- **Créer/mettre à jour le schéma** : `Base.metadata.create_all(engine)`.

## Règles & style (linter)

Le projet impose **pycodestyle** (2.7.\*), norme **PEP 8**. Lancement :
```bash
pycodestyle 0-select_states.py
```
Aucune sortie = conforme. Rappels : imports en tête, docstrings de module/classe/fonction en phrase, deux lignes vides avant les définitions au niveau module, lignes ≤ 79 caractères.

## En pratique

- **Shebang** `#!/usr/bin/python3`, fichiers exécutables.
- **Exécution imports** : entourez le code de lancement de `if __name__ == "__main__":` pour qu'il ne s'exécute pas à l'import.
- **Piège injection SQL** : pour la tâche « states starting with N » et surtout la version *safe*, utilisez `%s` paramétré, **jamais** de format string dans la requête.
- **Piège `commit`** : un `add`/`delete`/modification sans `commit()` ne persiste pas.
- **Base de données de test** : les tâches fournissent des scripts SQL pour créer `hbtn_0e_*`. Chargez-les avec `mysql -u root -p < file.sql`.

## Ressources

- [Object-relational mappers (Full Stack Python)](https://www.fullstackpython.com/object-relational-mappers-orms.html)
- [mysqlclient / MySQLdb (doc)](https://mysqlclient.readthedocs.io)
- [SQLAlchemy ORM Tutorial](https://docs.sqlalchemy.org/en/13/orm/tutorial.html)
- [SQLAlchemy ORM Tutorial for Python Developers (Auth0)](https://auth0.com/blog/sqlalchemy-orm-tutorial-for-python-developers/)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
