# Cours — HBnB : Business Logic & API

Cette partie fait passer HBnB du plan (les diagrammes UML de la Partie 1) au **code qui tourne**. On construit deux couches en Python : la **Business Logic** (les modèles `User`, `Place`, `Review`, `Amenity`) et la **Presentation** (une API REST avec Flask et `flask-restx`). Pas encore d'authentification ni de base de données : la persistance reste un dépôt en mémoire, et JWT viendra en Partie 3. L'objectif : une base modulaire, testable et prête à évoluer.

## À retenir

### La structure de projet modulaire
Un projet Python bien rangé se lit comme une table des matières : chaque dossier correspond à une couche de l'architecture. On y retrouve directement les trois couches de la Partie 1.

```
hbnb/
├── app/
│   ├── __init__.py          # create_app() : usine Flask
│   ├── api/                 # Presentation Layer
│   │   └── v1/              # versionnage de l'API
│   │       ├── users.py
│   │       ├── places.py
│   │       ├── reviews.py
│   │       └── amenities.py
│   ├── models/              # Business Logic Layer
│   │   ├── base_model.py
│   │   ├── user.py
│   │   ├── place.py
│   │   ├── review.py
│   │   └── amenity.py
│   ├── services/            # Facade
│   │   └── facade.py
│   └── persistence/         # Persistence Layer
│       └── repository.py    # InMemoryRepository (fourni)
├── run.py                   # point d'entrée
├── config.py
└── requirements.txt
```

Un dossier = une responsabilité (**separation of concerns**). Le versionnage `api/v1/` permet de faire évoluer l'API plus tard sans casser les clients existants.

### La couche Business Logic : modèles et héritage
Toutes les entités partagent trois besoins : un identifiant unique et deux horodatages. On factorise donc dans une classe de base `BaseModel`, dont héritent les entités concrètes (principe **DRY**).

```python
import uuid
from datetime import datetime


class BaseModel:
    """Common attributes and behaviour for all entities."""

    def __init__(self):
        self.id = str(uuid.uuid4())        # unique identifier
        self.created_at = datetime.now()
        self.updated_at = datetime.now()

    def save(self):
        """Update the modification timestamp."""
        self.updated_at = datetime.now()

    def update(self, data):
        """Update attributes from a dict, then touch updated_at."""
        for key, value in data.items():
            if hasattr(self, key):
                setattr(self, key, value)
        self.save()
```

**Pourquoi UUID4 et pas un entier auto-incrémenté ?** Un UUID est unique à l'échelle mondiale, généré côté application sans consulter la base, et ne révèle ni l'ordre ni le nombre d'objets (moins d'info exposée). Indispensable pour des systèmes distribués.

### La validation aux frontières
Chaque modèle doit **garantir son propre état**. On valide dans le constructeur (ou des setters) : un objet invalide ne doit jamais exister. Règles typiques HBnB :

| Entité | Contrainte |
|---|---|
| `User` | `email` au bon format, `first_name`/`last_name` non vides |
| `Place` | `price` ≥ 0, `latitude` ∈ [-90, 90], `longitude` ∈ [-180, 180] |
| `Review` | `rating` entre 1 et 5, `text` non vide, liée à un `user` et un `place` |
| `Amenity` | `name` non vide et longueur bornée |

```python
class Place(BaseModel):
    def __init__(self, title, price, latitude, longitude, owner):
        super().__init__()
        if not title or len(title) > 100:
            raise ValueError("title is required (max 100 chars)")
        if price < 0:
            raise ValueError("price must be non-negative")
        if not (-90 <= latitude <= 90):
            raise ValueError("latitude must be between -90 and 90")
        if not (-180 <= longitude <= 180):
            raise ValueError("longitude must be between -180 and 180")
        self.title = title
        self.price = price
        self.latitude = latitude
        self.longitude = longitude
        self.owner = owner        # a User instance
        self.reviews = []         # composition: reviews of this place
        self.amenities = []       # aggregation: amenities offered
```

### Le patron Facade en pratique
La façade est **l'unique porte** entre l'API et le reste. L'API ne connaît que `facade.create_user(...)`, jamais le repository ni la construction des modèles. Cela concentre la coordination en un seul point.

```python
from app.persistence.repository import InMemoryRepository
from app.models.user import User


class HBnBFacade:
    def __init__(self):
        self.user_repo = InMemoryRepository()
        self.place_repo = InMemoryRepository()

    def create_user(self, user_data):
        user = User(**user_data)      # validation happens here
        self.user_repo.add(user)
        return user

    def get_user(self, user_id):
        return self.user_repo.get(user_id)
```

### Le repository en mémoire (fourni)
La couche Persistence est abstraite derrière une interface. En Partie 2 c'est un simple `dict` ; en Partie 3, SQLAlchemy remplacera l'implémentation **sans changer** la façade ni l'API — c'est tout l'intérêt de programmer contre une interface.

```python
class InMemoryRepository:
    def __init__(self):
        self._storage = {}

    def add(self, obj):
        self._storage[obj.id] = obj

    def get(self, obj_id):
        return self._storage.get(obj_id)

    def get_all(self):
        return list(self._storage.values())

    def update(self, obj_id, data):
        obj = self.get(obj_id)
        if obj:
            obj.update(data)

    def get_by_attribute(self, attr_name, attr_value):
        return next(
            (o for o in self._storage.values()
             if getattr(o, attr_name) == attr_value), None
        )
```

### L'API REST avec flask-restx
REST associe des **verbes HTTP** à des **ressources** identifiées par des URLs. `flask-restx` ajoute à Flask le **Namespace** (regroupement d'endpoints), le **model** (schéma de validation/sérialisation) et une **doc Swagger** générée automatiquement.

| Verbe | URL | Action | Code succès |
|---|---|---|---|
| POST | `/api/v1/users/` | Créer un user | 201 |
| GET | `/api/v1/users/` | Lister les users | 200 |
| GET | `/api/v1/users/<id>` | Lire un user | 200 |
| PUT | `/api/v1/users/<id>` | Modifier un user | 200 |
| DELETE | `/api/v1/reviews/<id>` | Supprimer une review | 200 |

Portée du chapitre : **CRU** (Create, Read, Update) pour User, Amenity, Place. Le **DELETE n'existe que pour Review** — c'est la seule entité supprimable dans cette partie.

```python
from flask_restx import Namespace, Resource, fields
from app.services import facade

api = Namespace('users', description='User operations')

user_model = api.model('User', {
    'first_name': fields.String(required=True),
    'last_name': fields.String(required=True),
    'email': fields.String(required=True),
})


@api.route('/')
class UserList(Resource):
    @api.expect(user_model, validate=True)
    @api.response(201, 'User successfully created')
    @api.response(400, 'Email already registered')
    def post(self):
        """Register a new user."""
        data = api.payload
        existing = facade.get_user_by_email(data['email'])
        if existing:
            return {'error': 'Email already registered'}, 400
        user = facade.create_user(data)
        return {
            'id': user.id,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'email': user.email
        }, 201       # note: password is never returned
```

### Sérialisation et données composées
Une réponse API n'expose pas l'objet brut : on choisit **quels champs** sortir. Deux règles HBnB :
- **Ne jamais renvoyer le `password`** d'un user.
- **Enrichir les objets liés** : un `Place` renvoyé inclut les détails de son `owner` (`first_name`, `last_name`, `email`) et la liste de ses `amenities`, plutôt que de simples IDs.

```python
def serialize_place(place):
    return {
        'id': place.id,
        'title': place.title,
        'price': place.price,
        'owner': {
            'id': place.owner.id,
            'first_name': place.owner.first_name,
            'last_name': place.owner.last_name,
        },
        'amenities': [{'id': a.id, 'name': a.name}
                      for a in place.amenities],
    }
```

## Commandes & outils

### Installation et lancement
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt      # flask, flask-restx
python3 run.py                       # démarre sur http://127.0.0.1:5000
```

### La doc Swagger (auto-générée)
`flask-restx` expose une interface interactive à la racine de l'API (souvent `http://127.0.0.1:5000/api/v1/`). On y teste chaque endpoint sans écrire de client : c'est aussi la doc de référence pour le black-box testing.

### Tester avec cURL
```bash
# Create a user
curl -X POST http://127.0.0.1:5000/api/v1/users/ \
  -H "Content-Type: application/json" \
  -d '{"first_name": "Ada", "last_name": "Lovelace", "email": "ada@hbnb.io"}'

# Get all users
curl http://127.0.0.1:5000/api/v1/users/

# Update a user
curl -X PUT http://127.0.0.1:5000/api/v1/users/<user_id> \
  -H "Content-Type: application/json" \
  -d '{"first_name": "Grace"}'

# Delete a review (only Review supports DELETE)
curl -X DELETE http://127.0.0.1:5000/api/v1/reviews/<review_id>
```

### Tests automatisés
```bash
python3 -m unittest discover tests    # ou : pytest
```
Écrire des tests pour les cas valides **et** les cas limites (email dupliqué, price négatif, latitude hors bornes, champ manquant → 400). Documenter les résultats dans un rapport de test.

## Règles & style (linter)

Le code Python doit respecter **PEP 8**, vérifié par `pycodestyle`.

```bash
python3 -m pycodestyle .
# ou avec la limite Holberton usuelle :
pycodestyle --max-line-length=99 app/
```

### Points de style clés
- **Longueur de ligne** : 79 caractères (PEP 8 strict) ou 99 selon la consigne du dépôt — rester cohérent.
- **Indentation** : 4 espaces, jamais de tabulations.
- **Imports** : un par ligne, groupés dans l'ordre standard → tiers → local, en haut du fichier.
- **Docstrings** : chaque module, classe et fonction publique en possède une (`"""..."""`). Exigence Holberton stricte.
- **Nommage** : `snake_case` pour fonctions/variables/méthodes, `PascalCase` pour les classes, `UPPER_CASE` pour les constantes.
- **Deux lignes vides** entre définitions de haut niveau, une seule entre méthodes.

### Structure de projet imposée
- Packages séparés : `app/api/`, `app/models/`, `app/services/`, `app/persistence/`.
- Chaque dossier de package contient un `__init__.py` (sinon Python ne le reconnaît pas comme package).
- L'API versionnée sous `api/v1/`.
- La façade dans `services/`, instanciée une seule fois et partagée.

### Bonnes pratiques de sécurité (déjà maintenant)
- **Ne jamais sérialiser le `password`** dans une réponse.
- **Valider tous les inputs** aux frontières (payload API, données externes) : ne pas faire confiance au client.
- Renvoyer des **codes HTTP corrects** : 201 création, 200 succès, 400 données invalides, 404 introuvable.

## En pratique

**Structure du dépôt Holberton :**
- Dépôt GitHub : `holbertonschool-hbnb`
- Répertoire : `part2`
- Le repository en mémoire et les instructions détaillées de chaque tâche sont fournis (liens `task_00` à `task_06` dans le README).

**Ordre de travail recommandé :**
1. **Task 0** — arborescence + `InMemoryRepository` fourni + `create_app()`.
2. **Task 1** — modèles métier (`BaseModel` puis les 4 entités) avec validation et relations.
3. **Tasks 2-5** — endpoints, entité par entité : User → Amenity → Place → Review. Réutiliser le POST/GET user fourni comme patron.
4. **Task 6** — validation + tests cURL + tests unitaires + rapport.

**Rappel des règles CRUD par entité :**

| Entité | C | R | U | D |
|---|:-:|:-:|:-:|:-:|
| User | ✓ | ✓ | ✓ | ✗ |
| Amenity | ✓ | ✓ | ✓ | ✗ |
| Place | ✓ | ✓ | ✓ | ✗ |
| Review | ✓ | ✓ | ✓ | **✓** |

**Pièges classiques :**
- **Court-circuiter la façade** : l'API ne doit jamais toucher le repository directement. Toujours passer par `facade.xxx()`.
- **Password qui fuit** dans la réponse GET — l'exclure explicitement de la sérialisation.
- **`__init__.py` manquant** → `ModuleNotFoundError` à l'import.
- **Oublier `validate=True`** dans `@api.expect(...)` : la validation flask-restx ne s'active pas et les payloads invalides passent.
- **Relations mal branchées** : le `Place` doit référencer une **instance** `User` (owner) et une liste d'instances `Amenity`, pas seulement des IDs. Mettre à jour `places.py` pour inclure la collection de reviews (Task 5).
- **Latitude/longitude non bornées** ou **price négatif** acceptés faute de validation.
- **Codes HTTP incohérents** : le black-box testing vérifie le code exact autant que le corps de la réponse.

## Ressources

**Flask & flask-restx**
- [Flask Official Documentation](https://flask.palletsprojects.com/en/stable/)
- [flask-restx Documentation](https://flask-restx.readthedocs.io/en/latest/)

**Conception d'API REST**
- [Best Practices for a Pragmatic RESTful API (Vinay Sahni)](https://www.vinaysahni.com/best-practices-for-a-pragmatic-restful-api)
- [REST API Tutorial](https://restfulapi.net/)
- [Testing REST APIs with cURL (everything.curl.dev)](https://everything.curl.dev/)

**Structure de projet & Python OOP**
- [Structuring Your Python Project (Hitchhiker's Guide)](https://docs.python-guide.org/writing/structure/)
- [Modular Programming with Python (Real Python)](https://realpython.com/python-modules-packages/)
- [Python 3 Object-Oriented Programming (Real Python)](https://realpython.com/python3-object-oriented-programming/)
- [Classes — Python Tutorial](https://docs.python.org/3/tutorial/classes.html)

**Patron Facade & UUID**
- [Facade Pattern in Python (Refactoring Guru)](https://refactoring.guru/design-patterns/facade/python/example)
- [RFC 4122 — UUIDs](https://datatracker.ietf.org/doc/html/rfc4122)

**Style (références fiables)**
- [PEP 8 — Style Guide for Python Code](https://peps.python.org/pep-0008/)
- [pycodestyle Documentation](https://pycodestyle.pycqa.org/en/latest/)
