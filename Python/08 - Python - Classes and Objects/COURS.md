# Cours — Python : Classes and Objects

Ce chapitre est la porte d'entrée de la **programmation orientée objet** (POO) en Python : classes, instances, attributs, méthodes, `self`, `__init__`, encapsulation et la façon *pythonique* d'écrire des getters/setters avec `property`.

## À retenir

### La POO en une phrase
La POO consiste à regrouper des **données** (attributs) et les **comportements** qui agissent sur elles (méthodes) dans une même entité : la **classe**. On modélise le monde en objets qui se ressemblent.

### Classe, objet, instance
- Une **classe** est un moule, un plan (ex. `Square`).
- Un **objet** / une **instance** est un exemplaire concret produit par ce moule (ex. un carré de côté 5).
```python
class Square:
    pass

my_square = Square()      # instance
print(type(my_square))    # <class 'Square'>
```
Analogie : la classe est le plan d'architecte, les objets sont les maisons construites à partir de ce plan. « First-class everything » : en Python **tout est un objet** (nombres, fonctions, classes elles-mêmes).

### `self`, `__init__` et les attributs
- **`__init__`** est le **constructeur** : appelé automatiquement à la création, il initialise les attributs.
- **`self`** représente l'instance courante ; c'est le premier paramètre de toute méthode, le fil qui relie une méthode à l'objet sur lequel elle agit.
```python
class Square:
    def __init__(self, size):
        self.size = size      # attribut d'instance
```
Chaque instance a ses propres attributs, stockés dans son `__dict__`.

### Public, protected, private
Python n'a pas de vrai contrôle d'accès ; c'est une **convention** :
| Notation | Sens | Exemple |
|---|---|---|
| `size` | public | librement accessible |
| `_size` | protégé (convention) | « usage interne, évitez » |
| `__size` | privé | *name mangling* → `_Square__size` |

Le préfixe `__` déclenche un renommage qui rend l'attribut difficile à atteindre de l'extérieur : base de l'**encapsulation**.

### Abstraction, encapsulation, information hiding
- **Encapsulation** : cacher les détails internes derrière une interface.
- **Information hiding** : empêcher l'accès direct à l'état interne pour le protéger d'états invalides (ex. un côté négatif).
- **Abstraction** : exposer *ce que* fait l'objet, pas *comment*.

### La property : le getter/setter pythonique
Plutôt que des méthodes `get_size()` / `set_size()`, Python offre le décorateur `@property` : on accède à `obj.size` comme à un attribut, mais du code de validation tourne en coulisses.
```python
class Square:
    def __init__(self, size=0):
        self.size = size          # passe par le setter → validation

    @property
    def size(self):
        return self.__size

    @size.setter
    def size(self, value):
        if not isinstance(value, int):
            raise TypeError("size must be an integer")
        if value < 0:
            raise ValueError("size must be >= 0")
        self.__size = value
```
**Attribut vs property** : un attribut est une donnée brute ; une property est un attribut *calculé/contrôlé* par des méthodes, tout en gardant la syntaxe `obj.size`.

## Commandes & outils

- **Inspecter les attributs d'une instance** : `print(my_obj.__dict__)`.
- **Lire un attribut par son nom (string)** : `getattr(obj, "size")`, avec défaut : `getattr(obj, "x", 0)`.
- **Créer/modifier dynamiquement** : `setattr(obj, "color", "red")` — Python permet d'ajouter des attributs après coup.
- **Vérifier la doc** :
  ```bash
  python3 -c 'print(__import__("6-square").Square.__doc__)'
  ```

## Règles & style (linter)

Le projet impose **pycodestyle** (2.7.\*), norme **PEP 8**. Lancement :
```bash
pycodestyle 6-square.py
```
Aucune sortie = conforme. **Documentation obligatoire** : chaque module, chaque classe et chaque méthode doit avoir une docstring en **phrase complète** (longueur vérifiée). Autres points :
- Deux lignes vides avant une définition de classe/fonction au niveau module (`E302`).
- Une ligne vide entre les méthodes d'une classe (`E301`).
- Ligne max **79 caractères**.

## En pratique

- **Shebang** `#!/usr/bin/python3`, fichiers exécutables, Ubuntu 20.04 / python3 3.8.5.
- **Progression du chapitre** : de la classe vide (`Square`) vers une classe avec taille validée, aire (`area()`) et affichage.
- **Piège de la validation** : validez dans le **setter**, pas seulement dans `__init__`, pour protéger l'objet à toute modification ultérieure.
- **Ordre des vérifications** : testez le **type** (`TypeError`) avant la **valeur** (`ValueError`), comme l'attendent les correcteurs.
- **Docstring en phrase** : « size » ne suffit pas ; écrivez « Set the size of the square with validation. ».

## Ressources

- [Object Oriented Programming (swaroopch)](https://python.swaroopch.com/oop.html)
- [Object-Oriented Programming (python-course)](https://python-course.eu/oop/object-oriented-programming.php)
- [Properties vs. Getters and Setters](https://python-course.eu/oop/properties-vs-getters-and-setters.php)
- [Python Classes and Objects (vidéo)](https://www.youtube.com/watch?v=apACNr7DC_s)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
- [Google Style Python Docstrings](https://sphinxcontrib-napoleon.readthedocs.io/en/latest/example_google.html)
