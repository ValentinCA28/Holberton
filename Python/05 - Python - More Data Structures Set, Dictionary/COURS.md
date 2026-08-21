# Cours — Python : More Data Structures — Set, Dictionary

Ce chapitre complète la boîte à outils avec deux structures clés — l'**ensemble** (`set`) et le **dictionnaire** (`dict`) — et introduit la programmation fonctionnelle avec `lambda`, `map`, `filter`, `reduce`.

## À retenir

### Les ensembles (set)
Un `set` est une collection **non ordonnée** d'éléments **uniques**, notée `{...}`. Deux propriétés le définissent :
- **Pas de doublons** : ajouter un élément déjà présent ne change rien.
- **Non ordonné** : pas d'indexation (`s[0]` est une erreur).
```python
s = {1, 2, 2, 3}     # {1, 2, 3}
s.add(4)
s.discard(2)
1 in s               # True — test d'appartenance en temps quasi constant
```
Cas d'usage typique : **dédoublonner** une liste (`set(my_list)`) ou tester rapidement l'appartenance.

Méthodes utiles : `add`, `remove`/`discard`, `union` (`|`), `intersection` (`&`), `difference` (`-`).

### set vs list
| Critère | list | set |
|---|---|---|
| Ordonné | oui | non |
| Doublons | autorisés | interdits |
| Test `x in ...` | lent (O(n)) | rapide (O(1)) |
| Indexation | oui | non |

Utilisez un `set` quand l'unicité ou le test d'appartenance rapide prime ; une `list` quand l'ordre et les répétitions comptent.

### Les dictionnaires (dict)
Un `dict` associe des **clés** à des **valeurs**, noté `{clé: valeur}`. C'est une table de correspondance ultra-rapide.
```python
d = {"name": "Alex", "age": 20}
d["name"]              # "Alex" — accès par clé
d["city"] = "Paris"    # ajout
del d["age"]           # suppression
d.get("job", "N/A")    # valeur par défaut si clé absente
```
Une **clé** doit être immuable (string, nombre, tuple) et unique. Les valeurs peuvent être de n'importe quel type.

### Itérer sur un dict
```python
for key in d:                 # itère sur les clés
    print(key, d[key])
for key, value in d.items():  # clés + valeurs ensemble
    print(key, value)
```
`d.keys()`, `d.values()`, `d.items()` donnent respectivement les clés, valeurs et paires.

### dict vs list/set
Le dictionnaire brille quand on veut **retrouver une donnée par une étiquette** (le nom d'un utilisateur, un identifiant) plutôt que par une position numérique.

### Les fonctions lambda
Une `lambda` est une **fonction anonyme** en une ligne, pratique comme argument :
```python
square = lambda x: x ** 2
square(5)   # 25
```

### map, filter, reduce
Trois outils de programmation fonctionnelle :
| Fonction | Rôle | Exemple |
|---|---|---|
| `map(f, seq)` | applique `f` à chaque élément | `list(map(lambda x: x*2, [1,2,3]))` → `[2,4,6]` |
| `filter(f, seq)` | garde les éléments où `f` est vrai | `list(filter(lambda x: x>0, [-1,2,3]))` → `[2,3]` |
| `reduce(f, seq)` | agrège en une seule valeur | `reduce(lambda a,b: a+b, [1,2,3])` → `6` |

`map` et `filter` renvoient des itérateurs paresseux : on les entoure de `list()` pour matérialiser. `reduce` doit être importé : `from functools import reduce`.

## Commandes & outils

- **Dédoublonner** : `unique = set(my_list)`.
- **Compter les occurrences** avec un dict :
  ```python
  counts = {}
  for word in words:
      counts[word] = counts.get(word, 0) + 1
  ```
- **Carré d'une matrice** (sans muter l'original) via `map` :
  ```python
  new = [list(map(lambda x: x ** 2, row)) for row in matrix]
  ```

## Règles & style (linter)

Le projet impose **pycodestyle** (2.7.\*), norme **PEP 8**. Lancement :
```bash
pycodestyle 0-square_matrix_simple.py
```
Aucune sortie = conforme. Attention :
- Espace après `:` dans un dict littéral (`{"a": 1}`), pas avant (`E203`).
- Les `lambda` affectées à une variable déclenchent `E731` (« do not assign a lambda expression ») — dans le cadre pédagogique Holberton c'est toléré, mais préférez `def` en code réel.
- Ligne max **79 caractères**.

## En pratique

- **Shebang** `#!/usr/bin/python3`, fichiers exécutables, Ubuntu 20.04 / python3 3.8.5.
- **Docstring de module** obligatoire en tête de fichier.
- **Ne pas modifier l'entrée** : quand on transforme une matrice, construisez une **nouvelle** structure (compréhension ou `map`), ne mutez pas l'originale.
- **Piège du set non ordonné** : ne comptez jamais sur un ordre d'itération stable dans un `set`.

## Ressources

- [Data structures — Sets & Dictionaries](https://docs.python.org/3/tutorial/datastructures.html)
- [Lambda, filter, reduce and map](https://python-course.eu/advanced-python/lambda-filter-reduce-map.php)
- [Learn to Program 12 : Lambda Map Filter Reduce (vidéo)](https://www.youtube.com/watch?v=1GAC6KQUPeg)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
- [`functools.reduce`](https://docs.python.org/3/library/functools.html#functools.reduce)
