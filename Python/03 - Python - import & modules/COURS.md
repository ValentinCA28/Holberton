# Cours — Python : import & modules

Ce chapitre explique comment découper son code en **modules** réutilisables, les importer proprement, protéger le code exécutable et lire les **arguments de la ligne de commande**.

## À retenir

### Qu'est-ce qu'un module ?
Un module est simplement **un fichier `.py`**. Tout ce qu'il définit (fonctions, variables, classes) devient réutilisable ailleurs par un `import`. C'est le mécanisme fondamental de réutilisation et d'organisation en Python.

### Importer proprement
Plusieurs syntaxes, à choisir selon le besoin :
```python
import calculator_1                    # importe le module entier
from calculator_1 import add           # importe UNE fonction
from calculator_1 import add, sub, mul # plusieurs d'un coup
```
Ensuite on appelle `calculator_1.add(...)` (première forme) ou directement `add(...)` (formes `from`).

À éviter : `from module import *` importe tout sans nommer, pollue l'espace de noms et rend le code illisible. Les tâches l'**interdisent** explicitement.

### `dir()`, l'introspection
`dir(module)` liste tous les noms définis par un module. Utile pour découvrir ce qu'offre un module inconnu :
```python
import math
dir(math)   # ['acos', 'asin', ..., 'pi', 'sqrt', ...]
```
Les noms encadrés de `__` (comme `__name__`) sont des noms « spéciaux » internes ; on les filtre souvent (`if not name.startswith("__")`).

### `if __name__ == "__main__"` : le garde-fou
C'est le concept central du chapitre. Chaque module possède une variable `__name__` :
- Si le fichier est **exécuté directement**, `__name__` vaut `"__main__"`.
- Si le fichier est **importé**, `__name__` vaut le nom du module.

Envelopper le code de lancement dans `if __name__ == "__main__":` garantit qu'il **ne s'exécute pas** quand le fichier est importé — seulement quand on le lance directement.
```python
from calculator_1 import add, sub, mul, div

if __name__ == "__main__":
    a = 10
    b = 5
    print("{} + {} = {}".format(a, b, add(a, b)))
```
Analogie : c'est l'interrupteur qui distingue « on me lance » de « on me pioche dedans ».

### Arguments de la ligne de commande
Le module `sys` expose `sys.argv`, une **liste** contenant les arguments passés au script :
- `sys.argv[0]` = le nom du script lui-même.
- `sys.argv[1:]` = les vrais arguments.
- `len(sys.argv) - 1` = leur nombre.
```python
import sys

if __name__ == "__main__":
    for i in range(1, len(sys.argv)):
        print(f"{i}: {sys.argv[i]}")
```
Les arguments arrivent toujours en **string** ; on les convertit si besoin : `int(arg)`. Bonus Python : les entiers ont une précision arbitraire, donc `sum(int(a) for a in sys.argv[1:])` gère des nombres gigantesques sans débordement.

## Commandes & outils

- **Exécuter avec arguments** : `./2-args.py Hello World` → `sys.argv` vaut `['./2-args.py', 'Hello', 'World']`.
- **Vérifier qu'un import ne déclenche rien** : `python3 0-import_add.py` où le fichier contient `__import__("0-add")` ; si rien ne s'affiche, le garde `__main__` fonctionne.
- **Télécharger un `.pyc`** (tâche « Who are you? ») : `curl -Lso "hidden_4.pyc" "URL"`. Un `.pyc` est un module Python **compilé** ; on l'importe et on l'inspecte avec `dir()`.
- **Somme compacte** : `sum(int(arg) for arg in sys.argv[1:])`.

## Règles & style (linter)

Le projet impose **pycodestyle** (2.7.\*), norme **PEP 8**. Lancement :
```bash
pycodestyle 1-calculation.py
```
Aucune sortie = conforme. Points d'attention :
- Les `import` se placent **en haut du fichier**, un par ligne (`E401` sanctionne `import os, sys`).
- **`E302`** : deux lignes vides avant les définitions au niveau module.
- Ligne max **79 caractères**.

Note : ici l'environnement est **Ubuntu 22.04 LTS, python3 (3.10.\*)** — plus récent que les chapitres précédents.

## En pratique

- **Shebang** `#!/usr/bin/python3`, fichiers exécutables.
- **Piège d'ordre** : `import sys` doit précéder son utilisation. Certaines tâches placent l'import dans le bloc `__main__`, ce qui est accepté ici.
- **Compter les usages** : certaines tâches limitent le nombre de `print` ou imposent d'utiliser le nom du module **une seule fois** — d'où l'intérêt de `from module import fonction`.
- **Tâche « Who are you? »** : à faire dans `/tmp/`, trier la sortie avec `| sort`, et n'afficher que les noms ne commençant pas par `__`.

## Ressources

- [Modules (tutoriel officiel)](https://docs.python.org/3/tutorial/modules.html)
- [Command line arguments](https://docs.python.org/3/tutorial/stdlib.html#command-line-arguments)
- [Pycodestyle -- Style Guide for Python Code](https://pypi.org/project/pycodestyle/)
- [Python docs — module `sys`](https://docs.python.org/3/library/sys.html)
- [Documentation de `dir()`](https://docs.python.org/3/library/functions.html#dir)
