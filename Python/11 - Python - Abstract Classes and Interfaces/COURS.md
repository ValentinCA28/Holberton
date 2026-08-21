# Cours — Python : Abstract Classes and Interfaces

Ce chapitre approfondit la POO avec les **classes abstraites** (module `abc`), les **interfaces**, le **duck typing**, l'extension des types intégrés, l'**héritage multiple** et les **mixins**.

## À retenir

### Les classes abstraites (ABC)
Une **classe abstraite** définit un **contrat** : elle liste des méthodes que ses enfants **doivent** implémenter, mais ne peut pas être instanciée directement. En Python, on utilise le module `abc`.
```python
from abc import ABC, abstractmethod

class Animal(ABC):
    @abstractmethod
    def sound(self):
        pass

class Dog(Animal):
    def sound(self):
        return "Bark"

class Cat(Animal):
    def sound(self):
        return "Meow"
```
Points clés :
- Hériter de `ABC` marque la classe comme abstraite.
- `@abstractmethod` désigne une méthode **sans corps** que les enfants doivent fournir.
- Instancier `Animal()` directement lève un **`TypeError`** : c'est le contrat qui protège contre une classe incomplète.

Analogie : une classe abstraite est un formulaire à trous ; on ne peut pas s'en servir tant qu'on n'a pas rempli tous les champs obligatoires (les méthodes abstraites).

### Interfaces et duck typing
Python n'a pas de mot-clé `interface`. À la place :
- Une **interface** est simplement l'ensemble des méthodes qu'un objet expose (un protocole implicite).
- Le **duck typing** résume la philosophie : *« If it walks like a duck and quacks like a duck, it's a duck. »* Peu importe le **type** exact d'un objet ; s'il possède la méthode attendue, il convient.
```python
def make_it_speak(thing):
    return thing.sound()   # marche pour tout objet ayant .sound()
```
On ne vérifie pas le type, on fait confiance au comportement.

### Étendre les types intégrés
On peut créer des structures spécialisées en héritant de `list`, `dict`, etc., et en **surchargeant** leurs méthodes :
```python
class VerboseList(list):
    def append(self, item):
        super().append(item)
        print(f"Added [{item}] to the list.")
```
`super().append(item)` conserve le comportement d'origine tout en l'enrichissant.

### Surcharge de méthode (override)
Redéfinir une méthode héritée pour la modifier ou l'améliorer, en appelant si besoin la version parente via `super()`.

### Héritage multiple et MRO
Une classe peut hériter de plusieurs parents (`class C(A, B):`). L'ordre de résolution (**MRO**, visible via `C.__mro__`) détermine quelle méthode l'emporte en cas de conflit. Utile mais source d'ambiguïté : à utiliser avec discernement.

### Les mixins
Un **mixin** est une petite classe qui apporte un **comportement réutilisable** à d'autres classes via l'héritage multiple, sans être conçue pour être instanciée seule. Exemple : un `SwimMixin` et un `FlyMixin` combinés dans un `Duck(SwimMixin, FlyMixin)`. Le mixin *compose* du comportement entre classes non liées.

## Commandes & outils

- **Tester l'abstraction** : instancier la classe abstraite doit lever `TypeError` ; vérifiez-le explicitement.
- **Vérifier l'appartenance** : `isinstance(d, Animal)` reste `True` pour un `Dog`.
- **Inspecter la MRO** : `print(Duck.__mro__)`.
- **`hasattr`** pour du duck typing défensif : `if hasattr(obj, "sound"):`.

## Règles & style (linter)

Le README ne fixe pas de version, mais la convention Holberton pour Python reste **pycodestyle / PEP 8**. Lancement :
```bash
pycodestyle task_00_abc.py
```
Aucune sortie = conforme. Conservez les bonnes pratiques des chapitres précédents : docstrings en phrase complète pour modules, classes et méthodes ; deux lignes vides avant les définitions au niveau module ; lignes ≤ 79 caractères.

## En pratique

- **Shebang** : les exemples de ce chapitre utilisent parfois `#!/usr/bin/env python3` dans les fichiers de test ; suivez la consigne exacte de chaque tâche.
- **Nommage des fichiers** : ici les tâches livrent des fichiers `task_0X_*.py` importés par des `main_*.py`.
- **Piège de l'ABC** : oublier `@abstractmethod` ou ne pas hériter de `ABC` rend la classe instanciable — le contrat n'est plus vérifié.
- **Piège du mixin** : gardez chaque mixin **focalisé** sur une seule capacité, et attention à l'ordre des parents (il détermine la MRO).

## Ressources

- [Python 3 Object-Oriented Programming](https://docs.python.org/3/tutorial/classes.html)
- [ABC — Abstract Base Classes (doc officielle)](https://docs.python.org/3/library/abc.html)
- [Real Python — OOP in Python 3](https://realpython.com/python3-object-oriented-programming/)
- [Corey Schafer — OOP Playlist (vidéos)](https://www.youtube.com/playlist?list=PL-osiE80TeTsqhIuOqKhwlXsIBIdSeYtc)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
