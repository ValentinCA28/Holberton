# Cours — Python : More Classes and Objects

Ce chapitre approfondit la POO : représentation textuelle des objets (`__str__`, `__repr__`), destructeur (`__del__`), **attributs de classe** vs d'instance, et les **méthodes de classe** (`classmethod`) et **statiques** (`staticmethod`).

## À retenir

### `__str__` vs `__repr__`
Deux méthodes spéciales qui définissent comment un objet s'affiche :
| Méthode | Public visé | Appelée par |
|---|---|---|
| `__str__` | l'utilisateur final | `print(obj)`, `str(obj)` |
| `__repr__` | le développeur | `repr(obj)`, le REPL |
`__str__` doit être **lisible** ; `__repr__` doit idéalement être **sans ambiguïté** et, dans l'idéal, permettre de recréer l'objet.
```python
class Rectangle:
    def __str__(self):
        return "[Rectangle] {}/{}".format(self.width, self.height)

    def __repr__(self):
        return "Rectangle({}, {})".format(self.width, self.height)
```
Si seul `__repr__` est défini, `print` s'en sert par défaut.

### Le destructeur `__del__`
`__del__` est appelée quand l'objet est détruit (ramassé par le *garbage collector*). Utile pour un message ou un nettoyage :
```python
def __del__(self):
    print("Bye rectangle...")
```
À utiliser avec parcimonie : le moment exact de destruction n'est pas garanti.

### Attribut de classe vs attribut d'instance
- **Attribut d'instance** : propre à chaque objet, défini via `self.x = ...`.
- **Attribut de classe** : **partagé par toutes** les instances, défini directement dans le corps de la classe.
```python
class Rectangle:
    number_of_instances = 0     # attribut de CLASSE, partagé

    def __init__(self, width=0, height=0):
        self.width = width       # attribut d'INSTANCE
        Rectangle.number_of_instances += 1

    def __del__(self):
        Rectangle.number_of_instances -= 1
```
Un compteur d'instances est l'exemple canonique : incrémenté à la création, décrémenté à la destruction.

### Comment Python trouve un attribut
Python cherche d'abord dans le `__dict__` de l'**instance**, puis dans celui de la **classe**, puis dans les classes parentes. C'est la **résolution d'attributs**.

### classmethod et staticmethod
| Décorateur | 1er paramètre | Accès à | Usage |
|---|---|---|---|
| méthode normale | `self` (instance) | l'instance | comportement d'un objet |
| `@classmethod` | `cls` (classe) | la classe | *factory*, manipuler l'état de classe |
| `@staticmethod` | aucun | rien | fonction utilitaire logiquement liée à la classe |
```python
class Rectangle:
    @staticmethod
    def bigger_or_equal(rect_1, rect_2):
        """Return the bigger rectangle based on area."""
        if rect_1.area() >= rect_2.area():
            return rect_1
        return rect_2

    @classmethod
    def square(cls, size=0):
        """Create a Rectangle with width == height == size."""
        return cls(size, size)
```
`@classmethod` reçoit `cls` et sert souvent de **constructeur alternatif** (factory) ; `@staticmethod` ne reçoit ni `self` ni `cls`.

## Commandes & outils

- **Comparer str et repr** :
  ```python
  print(str(r))    # via __str__
  print(repr(r))   # via __repr__
  r                # dans le REPL → __repr__
  ```
- **Compter les instances** : lire l'attribut de classe `Rectangle.number_of_instances`.
- **Inspecter** : `obj.__dict__` (attributs d'instance), `Rectangle.__dict__` (attributs et méthodes de classe).
- **`getattr`** : `getattr(obj, "width")` pour un accès par nom.

## Règles & style (linter)

Le projet impose **pycodestyle** (2.7.\*), norme **PEP 8**. Lancement :
```bash
pycodestyle 2-rectangle.py
```
Aucune sortie = conforme. **Documentation obligatoire** : module, classe et chaque méthode doivent avoir une docstring en phrase complète. Rappels :
- Deux lignes vides avant la classe (`E302`), une entre méthodes (`E301`).
- Ligne max **79 caractères**.

## En pratique

- **Shebang** `#!/usr/bin/python3`, fichiers exécutables, Ubuntu 20.04 / python3 3.8.5.
- **Progression** : le `Rectangle` gagne width/height validés (property), `area()`, `perimeter()`, `__str__`, `__repr__`, `__del__`, un compteur d'instances, un symbole d'affichage personnalisable, puis les méthodes `bigger_or_equal` et `square`.
- **Piège classe vs instance** : modifiez le compteur via `Rectangle.number_of_instances`, jamais `self.number_of_instances = ...` (ce dernier créerait un attribut d'instance masquant celui de classe).
- **Symbole d'affichage** : la tâche « print_symbol » est typiquement un attribut de classe (`print_symbol = "#"`) modifiable globalement ou par instance.

## Ressources

- [str vs repr](https://shipit.dev/posts/python-str-vs-repr.html)
- [Class and Instance Attributes](https://python-course.eu/oop/class-instance-attributes.php)
- [classmethods and staticmethods (vidéo)](https://www.youtube.com/watch?v=rq8cL2XMM5M)
- [Object-Oriented Programming (python-course)](https://python-course.eu/oop/object-oriented-programming.php)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
- [Documentation du modèle de données (`__str__`, `__repr__`, `__del__`)](https://docs.python.org/3/reference/datamodel.html)
