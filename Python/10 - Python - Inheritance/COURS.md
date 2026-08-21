# Cours — Python : Inheritance

Ce chapitre traite de l'**héritage** : comment une classe peut en étendre une autre pour réutiliser et spécialiser son comportement, et les fonctions d'introspection (`isinstance`, `issubclass`, `type`, `super`).

## À retenir

### Le principe de l'héritage
L'héritage permet à une **sous-classe** (subclass) de réutiliser les attributs et méthodes d'une **super-classe** (base/parent class). Objectif : **factoriser** le code commun et **spécialiser** ce qui diffère.
```python
class Animal:
    def eat(self):
        return "eating"

class Dog(Animal):        # Dog hérite d'Animal
    def bark(self):
        return "Woof"

d = Dog()
d.eat()   # "eating" — hérité
d.bark()  # "Woof"   — propre à Dog
```
Vocabulaire : *superclass = baseclass = parentclass* ; *subclass = classe dérivée*.

### La classe racine : object
En Python 3, **toute classe hérite implicitement de `object`**. C'est la racine commune qui fournit `__init__`, `__str__`, `__eq__`, etc. Écrire `class Foo:` équivaut à `class Foo(object):`.

### Surcharge (override)
Une sous-classe peut **redéfinir** une méthode héritée pour changer son comportement. La version de la sous-classe « masque » celle du parent.
```python
class Rectangle(BaseGeometry):
    def area(self):              # override
        return self.__width * self.__height
```

### super() : appeler le parent
`super()` donne accès à la classe parente, typiquement pour **étendre** un comportement sans le réécrire entièrement — souvent dans `__init__` :
```python
class Square(Rectangle):
    def __init__(self, size):
        super().__init__(size, size)   # appelle Rectangle.__init__
```

### Héritage multiple
Une classe peut hériter de **plusieurs** parents : `class C(A, B):`. Python résout l'ordre de recherche des méthodes via la **MRO** (Method Resolution Order), consultable avec `C.__mro__`. Puissant mais à manier avec prudence.

### isinstance, issubclass, type
Trois outils d'introspection à bien distinguer :
| Fonction | Question posée | Tient compte de l'héritage ? |
|---|---|---|
| `type(obj) is C` | l'objet est-il **exactement** un `C` ? | non |
| `isinstance(obj, C)` | l'objet est-il un `C` **ou un sous-type** ? | oui |
| `issubclass(D, C)` | `D` est-elle une sous-classe de `C` ? | oui |
```python
isinstance(square, Rectangle)   # True (Square hérite de Rectangle)
type(square) is Rectangle       # False (c'est un Square)
```
Règle : préférez `isinstance` pour un test « est-ce compatible », `type(...) is ...` seulement pour « est-ce exactement ce type » (certaines tâches l'exigent).

### Lister attributs et méthodes
`dir(obj)` renvoie tous les noms accessibles. Pour un `lookup(obj)` qui retourne une liste : `return dir(obj)`.

## Commandes & outils

- **Introspection** : `dir(obj)`, `obj.__dict__`, `Class.__mro__`.
- **Lever une exception depuis un parent** : une base class `BaseGeometry` définit souvent `area(self)` qui fait `raise Exception("area() is not implemented")`, forçant les enfants à la surcharger.
- **Valider une valeur héritée** : méthode `integer_validator(self, name, value)` partagée, levant `TypeError`/`ValueError`.

## Règles & style (linter)

Le projet impose **pycodestyle** (2.7.\*), norme **PEP 8**. Lancement :
```bash
pycodestyle 1-my_list.py
```
Aucune sortie = conforme. **Documentation obligatoire** (module, classe, méthode, en phrase complète). Piège spécifique à ce chapitre : **n'écrivez pas les mots `import` ou `from` dans vos commentaires/docstrings** — le checker croirait que vous importez un module.

## En pratique

- **Shebang** `#!/usr/bin/python3`, fichiers exécutables, Ubuntu 20.04 / python3 3.8.5.
- **Progression** : `lookup` (dir), une classe `MyList(list)` qui étend `list`, une hiérarchie `BaseGeometry → Rectangle → Square` avec validation d'entiers.
- **Étendre un type intégré** : `class MyList(list):` hérite de toutes les méthodes de `list` ; on ajoute juste `print_sorted`.
- **Piège type vs isinstance** : la tâche « Is the same class » veut `type(obj) is a_class` ; « Is kind of class » veut `isinstance`. Ne les confondez pas.
- **Tests doctest** dans `tests/*.txt`, lancés par `python3 -m doctest ./tests/*`.

## Ressources

- [Inheritance (tutoriel officiel)](https://docs.python.org/3/tutorial/classes.html#inheritance)
- [Multiple inheritance](https://docs.python.org/3/tutorial/classes.html#multiple-inheritance)
- [Inheritance in Python (Packt)](https://www.packtpub.com/en-us/learning/how-to-tutorials/inheritance-python/)
- [Learn to Program 10 : Inheritance & Magic Methods (vidéo)](https://www.youtube.com/watch?v=d8kCdLCi6Lk)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
- [`isinstance` / `issubclass` (doc)](https://docs.python.org/3/library/functions.html#isinstance)
