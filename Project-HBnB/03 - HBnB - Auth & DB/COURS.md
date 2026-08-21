# Cours — HBnB · Auth & DB

Ce chapitre transforme le backend HBnB : on passe d'un prototype à stockage en mémoire à une application sécurisée et persistante. Objectif : ajouter l'**authentification JWT**, le **contrôle d'accès par rôle**, et remplacer le dépôt en mémoire par une base **SQLite/MySQL** pilotée par l'ORM **SQLAlchemy**.

---

## À retenir

### 1. Pourquoi quitter le stockage en mémoire ?

Dans les parties précédentes, les objets vivaient dans un dictionnaire Python (`InMemoryRepository`). C'est parfait pour prototyper, mais **tout disparaît à l'arrêt du serveur** et rien n'est partageable entre plusieurs processus. Une base de données relationnelle apporte la **persistance** (les données survivent au redémarrage), les **contraintes d'intégrité** (unicité d'un email, clés étrangères) et la **concurrence** (plusieurs requêtes simultanées).

La stratégie retenue est classique en entreprise : **SQLite en développement** (un simple fichier, zéro configuration) et **MySQL en production** (serveur robuste, multi-utilisateurs). Grâce à l'ORM, le même code Python fonctionne sur les deux — seule l'URL de connexion change.

### 2. Le pattern Application Factory et la configuration

`create_app(config_class)` est une **fonction fabrique** : au lieu de créer l'objet Flask au niveau module (variable globale), on l'instancie dans une fonction qui reçoit une **classe de configuration**. Avantages :

- On peut créer plusieurs instances avec des réglages différents (une pour la prod, une pour les tests).
- Les extensions (`db`, `bcrypt`, `jwt`) sont initialisées proprement via `extension.init_app(app)`.

| Config | `SQLALCHEMY_DATABASE_URI` | Usage |
|--------|---------------------------|-------|
| `DevelopmentConfig` | `sqlite:///development.db` | Dév local |
| `ProductionConfig` | `mysql+mysqlconnector://...` | Prod |
| `TestingConfig` | `sqlite:///:memory:` | Tests |

### 3. Hachage des mots de passe avec bcrypt

**On ne stocke JAMAIS un mot de passe en clair.** Si la base fuite, tous les comptes sont compromis. Un **hachage** est une transformation à sens unique : impossible de retrouver le mot de passe à partir du hash.

`bcrypt` (via `flask-bcrypt`) est conçu spécifiquement pour les mots de passe :

- Il intègre un **salt** aléatoire dans chaque hash → deux utilisateurs avec le même mot de passe ont des hashs différents (protection contre les *rainbow tables*).
- Il est **délibérément lent** (facteur de coût) → ralentit les attaques par force brute.

Règle métier essentielle du projet : le champ `password` est **accepté en entrée** (POST) mais **jamais renvoyé** dans les réponses GET.

### 4. JWT : authentification sans état (stateless)

Un **JWT** (JSON Web Token) est un jeton signé que le serveur remet au client après un login réussi. Le client le renvoie ensuite dans l'en-tête `Authorization: Bearer <token>` de chaque requête protégée.

Le serveur **ne stocke aucune session** : il vérifie simplement la **signature** du token avec sa clé secrète (`JWT_SECRET_KEY`). D'où le terme *stateless* — idéal pour la scalabilité.

Un JWT a trois parties séparées par des points : `header.payload.signature`.

- **header** : algorithme (HS256).
- **payload** : les *claims* (données), par ex. l'identité et `is_admin`.
- **signature** : garantit que le payload n'a pas été altéré (mais **n'est pas chiffré** — ne jamais y mettre de secret).

```
eyJhbGciOiJIUzI1Ni...  .  eyJzdWIiOiIxMjM0Ii...  .  SflKxwRJSMeKKF2QT4...
     header                      payload                    signature
```

### 5. Authorization et contrôle d'accès par rôle (RBAC)

**Authentification** = « qui es-tu ? » (login). **Authorization** = « as-tu le droit de faire ça ? ».

Deux niveaux de règles dans HBnB :

- **Propriété (ownership)** : un utilisateur ne peut modifier/supprimer que **ses propres** places et reviews. On compare l'identité du token (`get_jwt_identity()`) au `owner_id` de la ressource.
- **Rôle admin** (`is_admin`) : un administrateur **contourne** les vérifications de propriété, peut créer/modifier n'importe quel utilisateur (y compris email et password) et gérer les amenities. On lit le claim via `get_jwt().get('is_admin')`.

Règles métier notables : on ne peut pas *reviewer* une place qu'on possède, ni la *reviewer deux fois*.

### 6. L'ORM SQLAlchemy et le mapping objet-relationnel

Un **ORM** (Object-Relational Mapper) fait le pont entre le monde objet (classes Python) et le monde relationnel (tables SQL). Une **classe** devient une **table**, un **attribut** devient une **colonne**, une **instance** devient une **ligne**.

```python
class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.String(36), primary_key=True)
    email = db.Column(db.String(120), nullable=False, unique=True)
```

On centralise `id`, `created_at`, `updated_at` dans une classe `BaseModel` mappée, dont héritent tous les modèles métier (DRY).

### 7. Les relations : one-to-many et many-to-many

| Relation | Exemple HBnB | Mécanisme SQL |
|----------|--------------|---------------|
| One-to-many | Un `User` possède plusieurs `Place` | Clé étrangère `user_id` dans `places` |
| One-to-many | Une `Place` a plusieurs `Review` | Clé étrangère `place_id` dans `reviews` |
| Many-to-many | Une `Place` a plusieurs `Amenity` et réciproquement | **Table d'association** `place_amenity` |

En SQLAlchemy, `db.relationship()` crée le lien côté objet, `db.ForeignKey()` l'impose côté base, et `backref`/`back_populates` rend la navigation **bidirectionnelle** (`user.places` ET `place.owner`).

### 8. Le pattern Repository et la Facade

L'architecture reste en couches : **API → Facade (service) → Repository → base**. Le *repository* expose une interface stable (`add`, `get`, `update`, `delete`, `get_by_attribute`). On remplace `InMemoryRepository` par `SQLAlchemyRepository` **sans toucher à la Facade** — c'est tout l'intérêt du pattern : la logique métier ignore d'où viennent les données.

---

## Commandes & outils

### Installer les dépendances

```bash
pip install flask flask-restx flask-bcrypt flask-jwt-extended \
            flask-sqlalchemy sqlalchemy mysql-connector-python
```

### Application Factory et initialisation des extensions

```python
# app/__init__.py
from flask import Flask
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager
from flask_sqlalchemy import SQLAlchemy

bcrypt = Bcrypt()
jwt = JWTManager()
db = SQLAlchemy()

def create_app(config_class="config.DevelopmentConfig"):
    app = Flask(__name__)
    app.config.from_object(config_class)
    bcrypt.init_app(app)
    jwt.init_app(app)
    db.init_app(app)
    # register namespaces here...
    return app
```

### Hacher et vérifier un mot de passe

```python
class User(BaseModel):
    def hash_password(self, password):
        """Hash the password before storing it."""
        self.password = bcrypt.generate_password_hash(password).decode('utf-8')

    def verify_password(self, password):
        """Check a plaintext password against the stored hash."""
        return bcrypt.check_password_hash(self.password, password)
```

### Émettre un JWT au login

```python
from flask_jwt_extended import create_access_token

@api.route('/login')
class Login(Resource):
    def post(self):
        credentials = api.payload
        user = facade.get_user_by_email(credentials['email'])
        if not user or not user.verify_password(credentials['password']):
            return {'error': 'Invalid credentials'}, 401
        # additional_claims embeds the role inside the token
        token = create_access_token(
            identity=str(user.id),
            additional_claims={'is_admin': user.is_admin}
        )
        return {'access_token': token}, 200
```

### Protéger un endpoint et lire l'identité

```python
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt

@api.route('/places')
class PlaceList(Resource):
    @jwt_required()
    def post(self):
        current_user_id = get_jwt_identity()      # owner
        is_admin = get_jwt().get('is_admin', False)
        # ...create place owned by current_user_id
```

### Tester l'API avec cURL

```bash
# 1) Login -> récupérer le token
curl -X POST http://localhost:5000/api/v1/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email": "admin@hbnb.io", "password": "admin1234"}'

# 2) Appeler un endpoint protégé avec le token
curl -X POST http://localhost:5000/api/v1/places/ \
     -H "Authorization: Bearer eyJ0eXAiOiJKV1Qi..." \
     -H "Content-Type: application/json" \
     -d '{"title": "Cozy loft", "price": 120}'
```

### Le SQLAlchemyRepository

```python
class SQLAlchemyRepository(Repository):
    def __init__(self, model):
        self.model = model

    def add(self, obj):
        db.session.add(obj)
        db.session.commit()

    def get(self, obj_id):
        return self.model.query.get(obj_id)

    def get_by_attribute(self, attr_name, value):
        return self.model.query.filter_by(**{attr_name: value}).first()
```

### Relations et table d'association (many-to-many)

```python
place_amenity = db.Table(
    'place_amenity',
    db.Column('place_id', db.String(36), db.ForeignKey('places.id'), primary_key=True),
    db.Column('amenity_id', db.String(36), db.ForeignKey('amenities.id'), primary_key=True)
)

class Place(BaseModel):
    __tablename__ = 'places'
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)
    reviews = db.relationship('Review', backref='place', lazy=True)
    amenities = db.relationship('Amenity', secondary=place_amenity, lazy='subquery')
```

### Script SQL brut (tâche 9)

```sql
CREATE TABLE IF NOT EXISTS users (
    id CHAR(36) PRIMARY KEY,
    first_name VARCHAR(255),
    last_name  VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE
);

INSERT INTO users (id, email, password, is_admin)
VALUES ('36c9050e-...', 'admin@hbnb.io', '$2b$12$...', TRUE);
```

### Diagramme ER en Mermaid (tâche 10)

````markdown
```mermaid
erDiagram
    USER ||--o{ PLACE : owns
    USER ||--o{ REVIEW : writes
    PLACE ||--o{ REVIEW : receives
    PLACE }o--o{ AMENITY : has
    USER {
        string id PK
        string email UK
        boolean is_admin
    }
```
````

`||--o{` = un-à-plusieurs ; `}o--o{` = plusieurs-à-plusieurs ; `PK` = clé primaire, `FK` = étrangère, `UK` = unique.

---

## Règles & style (linter)

- **PEP 8** est la norme de style Python. Le linter du projet est **pycodestyle**. Depuis la racine de `part3` :

```bash
python3 -m pycodestyle .
```

Points de vigilance récurrents :

| Règle | Détail |
|-------|--------|
| E501 | Ligne trop longue → **max 79 caractères** |
| E302 | Deux lignes vides avant une définition top-level |
| E305 | Deux lignes vides après une fonction/classe |
| W291/W293 | Pas d'espaces en fin de ligne |
| E231 | Espace requis après une virgule |
| W605 | Séquence d'échappement invalide dans une regex |

- **Sécurité** (au-delà du linter, exigé par le projet) :
  - Mots de passe **hachés avec bcrypt**, jamais en clair, jamais renvoyés en GET.
  - Clés `SECRET_KEY` et `JWT_SECRET_KEY` lues depuis l'environnement, **jamais commitées**.
  - Contraintes `nullable=False` et `unique=True` au niveau du modèle **et** validation dans la logique métier (défense en profondeur).
- **Documentation** : chaque module, classe et fonction publique porte une **docstring**.
- **Nommage** : `snake_case` pour fonctions/variables, `PascalCase` pour les classes.

---

## En pratique

**Ordre de travail conseillé** (les tâches sont volontairement progressives) :

1. Brancher la config dans `create_app()` (tâche 0) — socle de tout le reste.
2. Ajouter le hachage bcrypt au modèle `User` (tâche 1).
3. Login + émission JWT (tâche 2), puis protection des endpoints (tâches 3-4).
4. Introduire `SQLAlchemyRepository` **sans** encore mapper les modèles (tâche 5).
5. Mapper `BaseModel` puis `User` (tâche 6), puis `Place`/`Review`/`Amenity` **sans relations** (tâche 7).
6. Ajouter les relations (tâche 8), les scripts SQL (tâche 9), le diagramme ER (tâche 10).

**Pièges classiques :**

- **Oublier `.decode('utf-8')`** après `generate_password_hash` : on stocke alors des `bytes`, ce qui casse la sérialisation JSON.
- **`identity` non-string dans le JWT** : `flask-jwt-extended` v4 exige une identité de type string → `identity=str(user.id)`.
- **Renvoyer le password en GET** : penser à exclure le champ dans la sérialisation (`to_dict` sans `password`).
- **Import circulaire** : `db`, `bcrypt`, `jwt` sont déclarés dans `app/__init__.py` et importés là où on en a besoin — ne pas les recréer.
- **`db.create_all()`** doit tourner dans un `app.app_context()` pour créer les tables SQLite.
- **Mapping incohérent** : le nom de table (`__tablename__`) et les `ForeignKey('users.id')` doivent correspondre exactement.

**Contraintes Holberton :**

- Dépôt : `holbertonschool-hbnb`, répertoire `part3`.
- Interpréteur **Python 3**, fichiers exécutables commençant par `#!/usr/bin/python3` si applicable.
- Chaque fichier se termine par une **nouvelle ligne**.
- Code conforme à **pycodestyle**, docstrings partout.

---

## Ressources

- [Flask-JWT-Extended Documentation](https://flask-jwt-extended.readthedocs.io/en/stable/)
- [SQLAlchemy Documentation](https://docs.sqlalchemy.org/en/20/)
- [SQLite Documentation](https://sqlite.org/docs.html)
- [Flask Official Documentation](https://flask.palletsprojects.com/en/stable/)
- [Flask — Application Factories](https://flask.palletsprojects.com/en/stable/patterns/appfactories/)
- [Flask — Configuration Handling](https://flask.palletsprojects.com/en/stable/config/)
- [Flask-Bcrypt Documentation](https://flask-bcrypt.readthedocs.io/en/latest/)
- [Flask-SQLAlchemy Documentation](https://flask-sqlalchemy.palletsprojects.com/en/stable/)
- [SQLAlchemy ORM Relationships](https://docs.sqlalchemy.org/en/20/orm/relationships.html)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [JWT.io — inspecter/décoder un token](https://www.jwt.io/)
- [Mermaid.js Documentation](http://mermaid.js.org/) · [Mermaid Live Editor](https://mermaid.live/)
- [Everything cURL](https://everything.curl.dev/)
- [W3Schools SQL Tutorial](https://www.w3schools.com/sql/)

Références complémentaires fiables :

- [PEP 8 — Style Guide for Python Code](https://peps.python.org/pep-0008/)
- [SQLAlchemy — Basic Relationship Patterns](https://docs.sqlalchemy.org/en/20/orm/basic_relationships.html)
- [MDN — HTTP Authorization header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Authorization)
