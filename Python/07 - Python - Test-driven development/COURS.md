# Cours — Python : Test-driven development

Ce chapitre introduit le **développement piloté par les tests** (TDD) et la documentation exécutable avec `doctest` : on écrit la doc et les tests **avant** le code, puis on code pour les faire passer.

## À retenir

### Qu'est-ce que le TDD ?
Le TDD inverse l'ordre habituel : on **écrit les tests d'abord**, on constate qu'ils échouent, puis on écrit le minimum de code pour les faire passer. Cycle **Red → Green → Refactor** :
1. **Red** : un test qui échoue (le code n'existe pas encore).
2. **Green** : le code juste suffisant pour qu'il passe.
3. **Refactor** : nettoyer sans casser les tests.

Consigne Holberton explicite : **toujours écrire la documentation (modules + fonctions) et les tests avant de coder**.

### Pourquoi les tests sont importants
- Ils **spécifient** le comportement attendu, y compris les cas limites.
- Ils protègent contre les **régressions** : modifier le code sans casser l'existant.
- Ils servent de **documentation vivante** : un test lisible montre comment utiliser la fonction.

### Le test interactif : doctest
`doctest` exécute les exemples écrits dans les **docstrings** (ou dans des fichiers `.txt`) comme s'ils étaient tapés dans le REPL, et compare la sortie réelle à celle attendue. Un exemple :
```python
def add_integer(a, b=98):
    """Add two integers.

    >>> add_integer(1, 2)
    3
    >>> add_integer(100, -2)
    98
    """
    ...
```
La ligne `>>> ...` est l'appel, la ligne suivante la sortie attendue. Si elles diffèrent, le test échoue.

### Écrire de bonnes docstrings
Une docstring est une chaîne `"""..."""` placée juste après la définition d'un module, d'une fonction ou d'une classe. Chez Holberton elle est **obligatoire** et doit être **une vraie phrase** décrivant le but (sa longueur est vérifiée), pas un simple mot.
```python
"""Module that provides an integer addition function."""
```

### Trouver les cas limites (edge cases)
« Don't trust the user » : pensez à **tous** les cas possibles.
| Catégorie | Exemples à tester |
|---|---|
| Types invalides | `None`, string, list au lieu d'un nombre |
| Valeurs extrêmes | `0`, négatifs, très grands nombres |
| Flottants | `float('inf')`, `float('nan')`, arrondis |
| Vide | liste vide, chaîne vide |

Exemple : `add_integer(a, b=98)` doit lever `TypeError("a must be an integer")` si `a` n'est ni `int` ni `float`, et convertir les floats en int.

## Commandes & outils

- **Lancer les doctests d'un fichier `.txt`** (format Holberton) :
  ```bash
  python3 -m doctest ./tests/*
  ```
  Placez les tests dans un dossier `tests/`, fichiers `.txt`.
- **Lancer les doctests d'un module** (mode verbeux) :
  ```bash
  python3 -m doctest -v 0-add_integer.py
  ```
- **Vérifier la doc d'un module / d'une fonction** :
  ```bash
  python3 -c 'print(__import__("0-add_integer").__doc__)'
  python3 -c 'print(__import__("0-add_integer").add_integer.__doc__)'
  ```
- **Alternative `unittest`** (tests plus structurés) : classes héritant de `unittest.TestCase`, lancées par `python3 -m unittest`.

## Règles & style (linter)

Le projet impose **pycodestyle** (2.7.\*), norme **PEP 8**. Lancement :
```bash
pycodestyle 0-add_integer.py
```
Aucune sortie = conforme. En plus du style, ce chapitre **vérifie la présence et la longueur des docstrings** (module, classe, fonction). Un fichier sans docstring est rejeté même s'il passe pycodestyle.

## En pratique

- **Shebang** `#!/usr/bin/python3`, fichiers exécutables, Ubuntu 20.04 / python3 3.8.5.
- **Organisation** : le module dans le dossier du projet, les tests dans `tests/*.txt`.
- **Collaborer sur les tests, pas sur le code** : la consigne encourage à partager les cas de test, mais **pas** l'implémentation.
- **Piège du format doctest** : la sortie attendue doit correspondre **exactement** (espaces, quotes). Pour un message d'exception, écrivez la ligne `TypeError: a must be an integer` après une ligne `Traceback (most recent call last):` suivie de `...`.

## Ressources

- [doctest — Test interactive Python examples](https://docs.python.org/3.4/library/doctest.html)
- [doctest – Testing through documentation (PyMOTW)](https://pymotw.com/3/doctest/)
- [Unit Tests in Python (vidéo)](https://www.youtube.com/watch?v=1Lfv5tUGsn8)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
- [Module `unittest`](https://docs.python.org/3/library/unittest.html)
