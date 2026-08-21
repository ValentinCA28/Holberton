# Cours — Python : Hello, World

Ce premier chapitre pose les fondations : lancer l'interpréteur Python, afficher du texte avec `print`, manipuler les chaînes de caractères (indexation, slicing, f-strings) et vérifier son style avec `pycodestyle`.

## À retenir

### L'interpréteur Python
Python est un langage **interprété** : il n'y a pas d'étape de compilation manuelle comme en C. On écrit du code, on l'exécute directement. Deux façons de l'utiliser :
- **Mode interactif** (le REPL) : on tape `python3` dans le terminal, et chaque ligne est évaluée immédiatement. Idéal pour tester une idée.
- **Mode script** : on écrit le code dans un fichier `.py` et on l'exécute avec `python3 fichier.py` ou, si le fichier est exécutable et porte le bon shebang, directement avec `./fichier.py`.

### `print`, la sortie standard
`print()` affiche ses arguments puis ajoute **automatiquement un retour à la ligne** (`\n`). C'est le comportement par défaut à connaître : `print("a")` écrit `a` suivi d'un saut de ligne.

### Les chaînes de caractères (strings)
Une string est une **séquence ordonnée et immuable** de caractères. « Immuable » veut dire qu'on ne peut pas modifier un caractère en place : toute transformation crée une nouvelle chaîne.

Trois opérations essentielles :
| Opération | Exemple | Résultat |
|---|---|---|
| Concaténation | `"Hol" + "berton"` | `"Holberton"` |
| Répétition | `"ab" * 3` | `"ababab"` |
| Longueur | `len("abc")` | `3` |

### Indexation et slicing
Chaque caractère a un **indice**, en commençant à `0`. Les indices négatifs comptent depuis la fin (`-1` = dernier caractère).

Le **slicing** extrait une sous-chaîne avec la syntaxe `s[début:fin]` — `début` inclus, `fin` **exclue**.

```python
word = "Holberton"
word[0]      # 'H'
word[-1]     # 'n'
word[:3]     # 'Hol'   (du début à l'indice 3 exclu)
word[-2:]    # 'on'    (des 2 derniers)
word[1:-1]   # 'olberto' (sans le premier ni le dernier)
```
Analogie : imaginez des ciseaux qui se placent *entre* les caractères. `s[2:5]` coupe avant l'indice 2 et avant l'indice 5.

### Les f-strings
La f-string (Python 3.6+) est la façon moderne et lisible de formater du texte : on préfixe la chaîne par `f` et on insère des expressions entre accolades `{}`.

```python
number = 98
print(f"{number} Battery street")     # 98 Battery street
print(f"Float: {3.14159:.2f}")        # Float: 3.14  (précision 2 décimales)
```
Le `:.2f` est un **spécificateur de format** : `f` pour flottant, `.2` pour 2 chiffres après la virgule. C'est aussi ce qui permet d'afficher un float sans le convertir explicitement en string.

## Commandes & outils

- **Lancer un script** : `python3 2-print.py` ou `./2-print.py` (nécessite le shebang + droits d'exécution).
- **Rendre exécutable** : `chmod +x 2-print.py`.
- **Compter les lignes** (souvent testé par Holberton) : `wc -l 6-concat.py`.
- **Compter les caractères** : `wc -m 9-easter_egg.py`.
- **Le Zen de Python** : `import this` affiche la philosophie du langage (tâche « Easter Egg »).

Exemple complet minimal :
```python
#!/usr/bin/python3
print("\"Programming is like building a multilingual puzzle")
```
Le `\"` est un **échappement** : le backslash indique que le guillemet fait partie du texte et ne ferme pas la chaîne.

## Règles & style (linter)

Le projet impose **pycodestyle** (version 2.7.\*), l'outil officiel de vérification du style Python, fondé sur la norme **PEP 8**.

Installation et lancement :
```bash
pip install pycodestyle
pycodestyle 2-print.py
```
Sans sortie = aucune erreur de style. Sinon, chaque ligne signalée indique `fichier:ligne:colonne: CODE message` (ex. `E302 expected 2 blank lines`).

Points PEP 8 à retenir dès maintenant :
- Indentation de **4 espaces** (jamais de tabulations).
- Pas d'espace superflu en fin de ligne.
- Une ligne vide finale à la fin du fichier.
- Lignes de **79 caractères** maximum.

## En pratique

- **Shebang obligatoire** : la toute première ligne de chaque fichier doit être exactement `#!/usr/bin/python3`.
- **Nouvelle ligne finale** : tous les fichiers doivent se terminer par un saut de ligne.
- **Fichiers exécutables** : `chmod +x` sur chaque script.
- **Contraintes de longueur** : plusieurs tâches imposent un nombre exact de lignes (`wc -l`) ou de caractères (`wc -m`). Lisez bien la consigne.
- **Piège du cast** : plusieurs tâches interdisent de convertir un nombre en string avec `str()`. Utilisez les f-strings, qui formatent sans cast explicite.
- **Environnement** : Ubuntu 20.04 LTS, python3 (3.8.\*).

## Ressources

- [Whetting Your Appetite](https://docs.python.org/3/tutorial/appetite.html)
- [Using the Python Interpreter](https://docs.python.org/3/tutorial/interpreter.html)
- [An Informal Introduction to Python](https://docs.python.org/3/tutorial/introduction.html)
- [How To Use String Formatters in Python 3](https://realpython.com/python-f-strings/)
- [Pycodestyle -- Style Guide for Python Code](https://pypi.org/project/pycodestyle/)
- [PEP 8 — Style Guide for Python Code (officiel)](https://peps.python.org/pep-0008/)
- [Python docs — string methods](https://docs.python.org/3/library/stdtypes.html#string-methods)
