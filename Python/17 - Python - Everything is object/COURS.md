# Cours — Python : Everything is object

Ce chapitre théorique décortique la façon dont Python gère les objets en mémoire : références, alias, identité, et la distinction cruciale entre objets **mutables** et **immuables**.

## À retenir

### Tout est objet
En Python, **absolument tout** est un objet : les nombres, les strings, les listes, les fonctions, les classes elles-mêmes. Chaque objet possède trois choses : une **identité** (son adresse mémoire), un **type**, et une **valeur**.

### Variable = référence, pas boîte
Une variable n'est **pas** une boîte contenant une valeur : c'est une **étiquette** (référence) collée sur un objet en mémoire. L'affectation `b = a` ne copie pas l'objet ; elle colle une **deuxième étiquette** sur le même objet.
```python
a = 1
b = a        # b pointe vers le même objet que a
```

### Alias et mutation : le piège central
Deux variables qui référencent le **même** objet sont des **alias**. Ce qui se passe ensuite dépend de la **mutabilité** de l'objet :
```python
# Immuable (int) : réaffecter crée un NOUVEL objet
a = 1
b = a
a = 2        # a pointe vers un autre objet
print(b)     # 1  → b inchangé

# Mutable (list) : muter modifie l'objet partagé
l = [1, 2, 3]
m = l        # alias
l[0] = 'x'   # mutation en place
print(m)     # ['x', 2, 3]  → m voit le changement !
```
La différence : réaffecter (`a = 2`) déplace l'étiquette ; muter (`l[0] = 'x'`) modifie l'objet lui-même, visible par tous ses alias.

### Mutable vs immuable
| | Immuable | Mutable |
|---|---|---|
| Modifiable en place ? | non | oui |
| Types intégrés | `int`, `float`, `bool`, `str`, `tuple`, `frozenset`, `bytes` | `list`, `dict`, `set`, `bytearray` |
| Conséquence | sûr à partager | attention aux alias |

Un objet immuable ne peut **jamais** changer de valeur ; toute « modification » produit un nouvel objet. Un objet mutable peut évoluer, ce qui rend les alias dangereux si on n'y prête pas attention.

### Identité vs égalité
| Opérateur | Question | Compare |
|---|---|---|
| `is` | même objet ? | l'**identité** (`id`) |
| `==` | même valeur ? | la **valeur** |
```python
a = [1, 2]
b = [1, 2]
a == b       # True  (mêmes valeurs)
a is b       # False (objets distincts)
```

### id() et l'identité
`id(obj)` renvoie l'identifiant unique de l'objet — en CPython, son **adresse mémoire**. `x is y` équivaut à `id(x) == id(y)`.

### Les subtilités à connaître
- **Petits entiers mis en cache** : CPython pré-alloue les entiers de −5 à 256, donc `a = 256; b = 256; a is b` peut être `True`, mais `257 is 257` non garanti. Ne comptez jamais sur `is` pour comparer des valeurs.
- **Arguments par défaut mutables** : `def f(l=[]):` — le `[]` est créé **une seule fois** et partagé entre appels. Piège classique ; préférez `def f(l=None): l = l or []`.
- **Cloner une liste** : `new = old[:]` ou `list(old)` crée une **copie superficielle** (nouveaux alias vers les mêmes éléments). Pour une copie totale, `copy.deepcopy`.
- **Tuple immuable mais contenant du mutable** : `t = ([1], 2)` — on ne peut pas réaffecter `t[0]`, mais on peut muter la liste `t[0].append(9)`.

## Commandes & outils

- **Afficher l'identité** : `print(id(a))`.
- **Tester l'identité / l'égalité** : `a is b`, `a == b`.
- **Connaître le type** : `type(a)`.
- **Cloner** : `l[:]`, `list(l)`, `dict(d)`, ou `import copy; copy.deepcopy(l)`.

## Règles & style (linter)

Ce chapitre est majoritairement **théorique** : les réponses sont des fichiers d'**une seule ligne**, sans espace avant ni après. Pour les rares fichiers de code, la convention reste **pycodestyle / PEP 8** :
```bash
pycodestyle fichier.py
```

## En pratique

- **Format des réponses** : une seule ligne par fichier (ex. `Yes`, `No`, `1`), aucun espace superflu.
- **Méthode conseillée par le README** : lire, réfléchir, brainstormer **avant** de tester dans l'interpréteur — ces questions tombent en entretien.
- **Piège du raisonnement** : distinguez systématiquement « je réaffecte l'étiquette » de « je mute l'objet ». C'est la clé de toutes les réponses.
- **Ne vous fiez pas à `is` sur des valeurs** : le caching des petits entiers/strings donne des résultats trompeurs.

## Ressources

- [Objects and values (Think CS)](http://www.openbookproject.net/thinkcs/python/english2e/ch09.html#objects-and-values)
- [Aliasing (Think CS)](http://www.openbookproject.net/thinkcs/python/english2e/ch09.html#aliasing)
- [Immutable vs mutable types (Stack Overflow)](https://stackoverflow.com/questions/8056130/immutable-vs-mutable-types)
- [Cloning lists (Think CS)](http://www.openbookproject.net/thinkcs/python/english2e/ch09.html#cloning-lists)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
- [Data model — `id`, identité (doc)](https://docs.python.org/3/reference/datamodel.html)
