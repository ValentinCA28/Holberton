# Cours — Python : Data Structures — Lists, Tuples

Ce chapitre présente les deux séquences fondamentales de Python : la **liste** (mutable) et le **tuple** (immuable), ainsi que les techniques idiomatiques pour les manipuler.

## À retenir

### Les listes
Une liste est une **séquence ordonnée et mutable** d'éléments, notée entre crochets `[]`. « Mutable » = on peut la modifier en place (ajouter, retirer, changer un élément) sans en créer une nouvelle.
```python
my_list = [1, 2, 3]
my_list[0] = 99          # modification en place → [99, 2, 3]
my_list.append(4)        # → [99, 2, 3, 4]
```
Comme les strings, les listes supportent l'**indexation** et le **slicing** (`my_list[1:3]`), mais contrairement aux strings elles sont modifiables.

### Listes vs strings
| | String | Liste |
|---|---|---|
| Éléments | caractères | n'importe quel type |
| Mutable ? | non | oui |
| Indexation/slicing | oui | oui |
| `len`, `+`, `*`, `in` | oui | oui |

### Méthodes courantes des listes
| Méthode | Effet |
|---|---|
| `append(x)` | ajoute `x` à la fin |
| `insert(i, x)` | insère `x` à l'indice `i` |
| `pop()` / `pop(i)` | retire et renvoie le dernier / l'élément `i` |
| `remove(x)` | retire la première occurrence de `x` |
| `sort()` / `reverse()` | trie / inverse **en place** |
| `index(x)` / `count(x)` | position / nombre d'occurrences |

### Piles et files
- **Pile (stack)** : LIFO. `append()` pour empiler, `pop()` pour dépiler.
- **File (queue)** : FIFO. `append()` pour enfiler, `pop(0)` pour défiler.

### Les compréhensions de liste (list comprehensions)
Syntaxe concise pour construire une liste à partir d'une autre :
```python
squares = [x ** 2 for x in range(5)]        # [0, 1, 4, 9, 16]
evens   = [x for x in range(10) if x % 2 == 0]  # filtrage
```
Pour une matrice (liste de listes), on imbrique :
```python
new = [[x ** 2 for x in row] for row in matrix]
```
La compréhension **crée une nouvelle liste** : l'originale n'est pas modifiée (utile quand la consigne l'exige).

### Les tuples
Un tuple est une **séquence ordonnée mais immuable**, notée entre parenthèses `()`. On l'utilise pour des données figées (coordonnées, retours multiples d'une fonction).
```python
point = (3, 4)
point[0]        # 3
# point[0] = 5  → TypeError : immuable
```

### Packing / unpacking
- **Tuple packing** : `t = 1, 2, 3` regroupe plusieurs valeurs en un tuple.
- **Sequence unpacking** : `a, b, c = t` répartit les éléments dans des variables. Le nombre de variables doit correspondre.
```python
a, b = b, a   # échange élégant sans variable temporaire
```

### Le mot-clé `del`
`del` supprime un élément par son indice, une tranche, ou une variable entière :
```python
del my_list[2]      # supprime l'élément d'indice 2
del my_list[1:3]    # supprime une tranche
```

## Commandes & outils

- **Afficher une liste avec format** : `print("{:d}".format(x))` par élément (interdiction fréquente de `str()`).
- **Copier sans modifier l'original** : `new = matrix[:]` copie superficielle, ou une compréhension pour une nouvelle structure.
- **`map`** : applique une fonction à chaque élément — `list(map(lambda x: x**2, row))`.
- **Vérifier la longueur** des fichiers : `wc -l 0-print_list_integer.py`.

## Règles & style (linter)

Le projet impose **pycodestyle** (2.7.\*), norme **PEP 8**. Lancement :
```bash
pycodestyle 0-print_list_integer.py
```
Aucune sortie = conforme. Points fréquents :
- Espace **après** la virgule dans `[1, 2, 3]`, pas avant (`E231`).
- Pas d'espace juste à l'intérieur des crochets (`E201`/`E202`).
- **`E302`** : deux lignes vides avant une définition de fonction.
- Ligne max **79 caractères**.

## En pratique

- **Shebang** `#!/usr/bin/python3`, fichiers exécutables, environnement Ubuntu 20.04 / python3 3.8.5.
- **Docstring de module** : commencez vos fichiers par une docstring `"""..."""`, attendue par les correcteurs.
- **Piège de l'argument par défaut mutable** : `def f(my_list=[]):` — ne réassignez jamais et évitez de muter ce défaut partagé ; ici, on lit seulement ou on crée une nouvelle liste.
- **Ne pas modifier l'original** : quand la consigne dit « Initial matrix should not be modified », préférez une compréhension qui construit une **nouvelle** structure plutôt que de muter en place.

## Ressources

- [3.1.3. Lists](https://docs.python.org/3/tutorial/introduction.html#lists)
- [Data structures (tutoriel officiel)](https://docs.python.org/3/tutorial/datastructures.html)
- [Learn to Program 6 : Lists (vidéo)](https://www.youtube.com/watch?v=A1HUzrvS-Pw)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
- [List comprehensions](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)
