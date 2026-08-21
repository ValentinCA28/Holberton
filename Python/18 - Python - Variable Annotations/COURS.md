# Cours — Python : Variable Annotations

Ce chapitre introduit les **annotations de type** de Python 3 : documenter les types des variables et des signatures de fonctions, et vérifier la cohérence du code avec `mypy`.

## À retenir

### Pourquoi annoter les types ?
Python est **dynamiquement typé** : une variable n'a pas de type figé. Les annotations ajoutent une couche de **documentation formelle** sur les types attendus. Elles n'imposent **rien à l'exécution** (Python ne les vérifie pas tout seul), mais elles :
- rendent le code **plus lisible** et auto-documenté ;
- permettent à des outils comme **mypy** de détecter des erreurs de type **avant** l'exécution ;
- améliorent l'autocomplétion des éditeurs.

### Annoter une variable
```python
age: int = 25
name: str = "Alex"
pi: float = 3.14
is_ok: bool = True
```
La syntaxe est `nom: type = valeur`. Le type peut être présent sans valeur : `count: int`.

### Annoter une fonction (signature)
On annote chaque paramètre et le type de retour (`-> type`) :
```python
def add(a: float, b: float) -> float:
    """Add two floats and return their sum."""
    return a + b
```
Ces annotations sont stockées dans `add.__annotations__` :
```python
{'a': <class 'float'>, 'b': <class 'float'>, 'return': <class 'float'>}
```
Une fonction sans valeur de retour utilise `-> None`.

### Types composés : le module typing
Pour les conteneurs, on précise le type des éléments via le module `typing` (obligatoire pour la compatibilité **Python 3.8/3.9**) :
```python
from typing import List, Tuple, Dict, Union, Optional, Callable, Any, Sequence, Iterable, Mapping

names: List[str]                       # liste de strings
pair: Tuple[int, str]                  # tuple (int, str)
scores: Dict[str, int]                 # dict clé str → valeur int
value: Union[int, str]                 # int OU str
maybe: Optional[int]                   # int OU None (= Union[int, None])
fn: Callable[[float, float], float]    # fonction (float, float) -> float
```
| Annotation | Signifie |
|---|---|
| `List[int]` | liste d'entiers |
| `Tuple[int, float]` | tuple de longueur fixe et types donnés |
| `Dict[str, int]` | dictionnaire str → int |
| `Union[A, B]` | A ou B |
| `Optional[A]` | A ou None |
| `Callable[[args], ret]` | fonction (callable) |

Exemple concret :
```python
from typing import List, Tuple

def to_kv(k: str, v: float) -> Tuple[str, float]:
    return (k, v ** 2)

def sum_list(input_list: List[float]) -> float:
    return sum(input_list)
```

### Duck typing
Rappel : le **duck typing** signifie qu'un objet est acceptable dès lors qu'il possède les méthodes/attributs attendus, indépendamment de son type déclaré. Les annotations le complètent sans le remplacer ; pour du duck typing typé, on utilise des types abstraits comme `Iterable`, `Sequence`, `Mapping`.

## Commandes & outils

- **Voir les annotations** : `print(add.__annotations__)`.
- **Vérifier avec mypy** :
  ```bash
  pip install mypy
  mypy 0-add.py
  ```
  `mypy` analyse statiquement le code et signale les incohérences de type (`error: Argument 1 has incompatible type ...`). `Success: no issues found` = tout va bien.
- **Callable retourné par une factory** :
  ```python
  from typing import Callable

  def make_multiplier(multiplier: float) -> Callable[[float], float]:
      def multiplier_fn(x: float) -> float:
          return x * multiplier
      return multiplier_fn
  ```

## Règles & style (linter)

Le projet impose **pycodestyle** (version **2.5.\***), norme **PEP 8**. Lancement :
```bash
pycodestyle 0-add.py
```
Aucune sortie = conforme. **Documentation obligatoire** (module + fonctions, en phrase complète) **et** toutes les fonctions doivent être **type-annotées**. Points de style liés aux annotations : un espace après le `:` (`x: int`, pas `x:int`), espaces autour de `->`. Lignes ≤ 79 caractères.

## En pratique

- **Shebang** `#!/usr/bin/env python3` (attention : `env`, différent des chapitres Foundations), fichiers exécutables, Ubuntu 20.04 / python3 3.9.
- **Compatibilité 3.8/3.9** : utilisez les types du module `typing` (`List`, `Dict`...) et non les génériques natifs `list[int]` (réservés à 3.9+ en annotation directe, à éviter ici).
- **Piège mypy vs exécution** : une annotation fausse ne plante pas à l'exécution ; seul `mypy` la détecte. Lancez-le systématiquement.
- **Piège de l'espace** : `def f(a:int)` déclenche une erreur pycodestyle ; écrivez `def f(a: int)`.

## Ressources

- [Python 3 typing documentation](https://docs.python.org/3/library/typing.html)
- [MyPy cheat sheet](https://mypy.readthedocs.io/en/latest/cheat_sheet_py3.html)
- [PEP 484 — Type Hints](https://peps.python.org/pep-0484/)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
