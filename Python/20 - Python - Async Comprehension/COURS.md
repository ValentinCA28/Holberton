# Cours — Python : Async Comprehension

Ce chapitre prolonge l'asynchrone avec les **générateurs asynchrones**, les **compréhensions asynchrones** (`async for`) et le typage des générateurs.

## À retenir

### Rappel : générateur classique
Un **générateur** produit des valeurs **une à une** avec `yield`, sans tout garder en mémoire. On l'itère avec un `for` normal :
```python
def count():
    for i in range(3):
        yield i
```

### Le générateur asynchrone
Un **générateur asynchrone** combine `async def` et `yield` : il peut **attendre** (`await`) entre deux valeurs produites. On l'itère avec `async for` :
```python
import asyncio
import random
from typing import AsyncGenerator


async def async_generator() -> AsyncGenerator[float, None]:
    """Yield 10 random floats, waiting 1 second between each."""
    for _ in range(10):
        await asyncio.sleep(1)
        yield random.uniform(0, 10)
```
À chaque tour, il attend 1 seconde (sans bloquer) puis produit un nombre. C'est un flux de données asynchrone.

### La compréhension asynchrone
La syntaxe `[expr async for x in aiter]` (PEP 530) construit une liste à partir d'un itérateur **asynchrone**, en attendant chaque valeur :
```python
async def async_comprehension() -> list:
    """Collect 10 values from async_generator using an async comprehension."""
    return [value async for value in async_generator()]
```
`async for` remplace le `for` classique dès que la source est un générateur/itérateur asynchrone. La compréhension async ne fonctionne que **dans une coroutine**.

### async for vs for
| | `for` | `async for` |
|---|---|---|
| Source | itérable normal | itérable **asynchrone** |
| Peut `await` entre éléments ? | non | oui |
| Contexte requis | n'importe où | dans une `async def` |

### Concurrence de plusieurs générateurs
On peut lancer plusieurs collectes en parallèle avec `asyncio.gather` :
```python
async def measure_runtime() -> float:
    """Run four async_comprehension coroutines in parallel and time them."""
    start = time.perf_counter()
    await asyncio.gather(*(async_comprehension() for _ in range(4)))
    return time.perf_counter() - start
```
Bien que quatre coroutines tournent, le temps total avoisine **~10 secondes** (pas 40), car les attentes se recouvrent : preuve de la concurrence coopérative.

### Typer les générateurs
Le module `typing` fournit les types adaptés :
| Type | Usage |
|---|---|
| `AsyncGenerator[YieldType, SendType]` | générateur asynchrone (ex. `AsyncGenerator[float, None]`) |
| `Generator[Yield, Send, Return]` | générateur synchrone |
| `AsyncIterator[T]` | itérateur asynchrone |
Pour un générateur async qui produit des floats et ne reçoit rien : `AsyncGenerator[float, None]`.

## Commandes & outils

- **Consommer un générateur async** :
  ```python
  async def main():
      async for value in async_generator():
          print(value)
  asyncio.run(main())
  ```
- **Collecter en liste** : compréhension `[v async for v in aiter]`.
- **Paralléliser + chronométrer** : `asyncio.gather(*coros)` + `time.perf_counter()`.

## Règles & style (linter)

Le projet impose **pycodestyle** (version **2.5.x**), norme **PEP 8**. Lancement :
```bash
pycodestyle 0-async_generator.py
```
Aucune sortie = conforme. **Documentation obligatoire** (module + fonctions/coroutines, en phrase) **et** toutes les fonctions/coroutines doivent être **type-annotées**. Lignes ≤ 79 caractères.

## En pratique

- **Shebang** `#!/usr/bin/env python3`, fichiers exécutables, Ubuntu 20.04 / python3 3.8.
- **Import du type** : `from typing import AsyncGenerator` (ou `List` pour le retour d'une compréhension).
- **Piège `async for` hors coroutine** : `async for` et les compréhensions async ne sont valides qu'à l'intérieur d'une `async def`.
- **Piège du typage** : un générateur async ne se type pas `List[float]` ; utilisez `AsyncGenerator[float, None]`. Le retour d'une compréhension async, lui, est bien une `List[float]`.
- **Piège de la mesure** : pour prouver la concurrence, comparez le temps mesuré (~10 s pour 4 collectes de 10 s) à la somme naïve (40 s).

## Ressources

- [PEP 530 — Asynchronous Comprehensions](https://peps.python.org/pep-0530/)
- [What's New: Asynchronous Comprehensions / Generators](https://www.blog.pythonlibrary.org/2017/02/14/whats-new-in-python-asynchronous-comprehensions-generators/)
- [Type-hints for generators (Stack Overflow)](https://stackoverflow.com/questions/42531143/how-can-i-type-hint-a-generator-in-python-3)
- [asyncio — Asynchronous I/O (doc)](https://docs.python.org/3/library/asyncio.html)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
