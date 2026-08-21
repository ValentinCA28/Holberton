# Cours — Python : if/else, loops, functions

Ce chapitre introduit le contrôle du flux d'exécution : prendre des décisions (`if`/`elif`/`else`), répéter des actions (`while`, `for`) et structurer le code en fonctions réutilisables.

## À retenir

### L'indentation, structure du langage
En Python, **l'indentation n'est pas décorative : elle définit les blocs**. Là où le C utilise des accolades `{}`, Python utilise le niveau d'indentation. Un bloc mal indenté provoque une `IndentationError`. Convention absolue : **4 espaces** par niveau, jamais de tabulations mélangées.

```python
if x > 0:
    print("positif")   # ce bloc appartient au if
print("toujours")      # celui-ci est en dehors
```

### Les conditions : if / elif / else
On teste des conditions dans l'ordre ; la **première** vraie exécute son bloc, les autres sont ignorées.
```python
if number > 0:
    print(f"{number} is positive")
elif number == 0:
    print(f"{number} is zero")
else:
    print(f"{number} is negative")
```
`elif` = « sinon si ». On peut en enchaîner autant qu'on veut.

### Les boucles
- **`for`** parcourt une séquence. Avec `range`, on itère sur des nombres.
- **`while`** répète tant qu'une condition reste vraie.

`range(stop)` génère `0, 1, ..., stop-1`. `range(start, stop)` commence à `start`. `range(start, stop, step)` avance par pas de `step`.
```python
for i in range(97, 123):   # codes ASCII de 'a' à 'z'
    print(chr(i), end="")
```

### break, continue, pass, et else sur boucle
| Mot-clé | Effet |
|---|---|
| `break` | sort immédiatement de la boucle |
| `continue` | passe directement à l'itération suivante |
| `pass` | ne fait rien (placeholder pour un bloc qui ne peut être vide) |
| `else` (sur boucle) | s'exécute si la boucle se termine **sans** `break` |

### Les fonctions
Une fonction encapsule un traitement réutilisable. On la définit avec `def`, on lui passe des **paramètres**, elle peut **retourner** une valeur avec `return`.
```python
def add(a, b):
    """Adds two integers and returns the result."""
    return a + b
```
Point important : **une fonction sans `return` renvoie `None`**. C'est la valeur « rien » de Python.

### Portée des variables (scope)
Une variable créée **dans** une fonction est **locale** : elle n'existe pas à l'extérieur. Une fonction peut lire les variables globales, mais pas les réassigner sans le mot-clé `global` (à éviter). Cette isolation évite les effets de bord.

### Le traceback
Quand une erreur survient, Python affiche un **traceback** : la pile des appels menant à l'erreur, du plus général (en haut) au point précis de l'échec (en bas). On le lit **de bas en haut** pour trouver la cause.

### Opérateurs arithmétiques
`+ - * /` (division flottante), `//` (division entière), `%` (modulo/reste), `**` (puissance). Le modulo est clé pour « le dernier chiffre » : `abs(number) % 10`.

## Commandes & outils

- **Formatage `str.format`** : alternative aux f-strings, très utilisée ici.
  ```python
  print("{:02d}, ".format(i), end="")   # 00, 01, ... (2 chiffres, zéro devant)
  print("{:x}".format(255))             # ff (hexadécimal)
  print("{:c}".format(97))              # a  (caractère du code ASCII)
  ```
- **`ord` / `chr`** : `ord('a')` donne `97` (code ASCII), `chr(97)` redonne `'a'`. Base des tâches sur les majuscules/minuscules.
- **`end=` dans `print`** : `print("x", end="")` supprime le saut de ligne automatique ; `end=" "` le remplace par un espace.
- **Vérifier une sortie invisible** : `./12-main.py | cat -e` affiche les fins de ligne (`$`) et espaces, utile pour valider un format exact.

## Règles & style (linter)

Le projet impose **pycodestyle** (2.7.\*), basé sur **PEP 8**. Lancement :
```bash
pycodestyle 0-positive_or_negative.py
```
Aucune sortie = conforme. Règles fréquentes ici :
- **`E302`** : deux lignes vides avant une définition de fonction au niveau module.
- **`E111`** : indentation non multiple de 4.
- **`W291`** : espace en fin de ligne.
- Ligne max **79 caractères**.

Astuce : chaque fonction doit idéalement avoir une **docstring** (chaîne de documentation entre `"""`), bonne pratique encouragée dès ce chapitre.

## En pratique

- **Shebang** `#!/usr/bin/python3` en première ligne, fichiers exécutables (`chmod +x`).
- **Contraintes strictes** : de nombreuses tâches limitent le nombre de `print`, de boucles, ou interdisent de stocker des valeurs dans une variable ou d'importer un module. Lisez-les avant de coder.
- **Piège du format exact** : les sorties doivent correspondre au caractère près (espaces, virgules, absence de saut de ligne final). Testez avec `cat -e`.
- **`__import__`** apparaît dans les fichiers `-main.py` de test : vous n'avez pas à le comprendre, il sert juste à charger votre fonction.

## Ressources

- [More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html)
- [IndentationError (vidéo)](https://www.youtube.com/watch?v=1QXOd2ZQs-Q)
- [How To Use String Formatters in Python 3](https://www.digitalocean.com/community/tutorials/how-to-use-string-formatters-in-python-3)
- [Pycodestyle -- Style Guide for Python Code](https://pypi.org/project/pycodestyle/)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
- [Python docs — `range`](https://docs.python.org/3/library/stdtypes.html#range)
