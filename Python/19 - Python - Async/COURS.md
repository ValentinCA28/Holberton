# Cours — Python : Async

Ce chapitre introduit la **programmation asynchrone** avec `asyncio` : les mots-clés `async`/`await`, l'exécution concurrente de coroutines et la création de tâches.

## À retenir

### Pourquoi l'asynchrone ?
Beaucoup de programmes passent leur temps à **attendre** (réseau, disque, base de données). En mode synchrone, cette attente **bloque** tout. L'asynchrone permet, pendant qu'une opération attend, de **faire progresser d'autres tâches** — sur un **seul thread**. C'est de la **concurrence coopérative**, idéale pour du code **I/O-bound**.

Analogie : un serveur de restaurant qui, pendant que la cuisine prépare un plat (attente), va prendre la commande d'une autre table, au lieu de rester planté devant la cuisine.

### async et await
- **`async def`** définit une **coroutine** : une fonction spéciale qui peut se suspendre.
- **`await`** suspend la coroutine en attendant qu'une autre opération asynchrone se termine, **en rendant la main** à la boucle d'événements pendant ce temps.
```python
import asyncio
import random


async def wait_random(max_delay: int = 10) -> float:
    """Wait a random delay between 0 and max_delay and return it."""
    delay = random.uniform(0, max_delay)
    await asyncio.sleep(delay)
    return delay
```
`await asyncio.sleep(delay)` simule une attente non bloquante : pendant ces secondes, d'autres coroutines peuvent s'exécuter.

⚠️ On ne peut utiliser `await` **que** dans une fonction `async def`. Appeler une coroutine sans `await` (ni la lancer) ne l'exécute pas : elle renvoie juste un objet coroutine.

### La boucle d'événements : asyncio.run
Une coroutine ne s'exécute pas seule ; il faut une **event loop**. `asyncio.run(coro())` démarre la boucle, exécute la coroutine, puis ferme la boucle :
```python
print(asyncio.run(wait_random(5)))
```

### Exécuter des coroutines en concurrence
Pour lancer plusieurs coroutines « en parallèle » (concurrence coopérative), on utilise `asyncio.gather` :
```python
async def wait_n(n: int, max_delay: int) -> list:
    """Spawn wait_random n times and return the delays in completion order."""
    tasks = [wait_random(max_delay) for _ in range(n)]
    return [await task for task in asyncio.as_completed(tasks)]
```
`asyncio.as_completed` renvoie les résultats **dans l'ordre où ils se terminent** (le plus court d'abord) — utile quand les délais diffèrent. `asyncio.gather(*coros)` les renvoie dans l'ordre de départ.

### Les tasks
Une **Task** enveloppe une coroutine et la **planifie immédiatement** sur la boucle. On la crée avec `asyncio.create_task(coro())` (ou l'ancienne `asyncio.ensure_future`) :
```python
def task_wait_random(max_delay: int) -> asyncio.Task:
    """Create and return an asyncio Task for wait_random."""
    return asyncio.create_task(wait_random(max_delay))
```
Différence coroutine / task : appeler une coroutine ne la lance pas ; créer une task la met **en route** tout de suite, et on peut l'`await` plus tard.

### Le module random
- `random.uniform(a, b)` : un **float** aléatoire entre `a` et `b`.
- `random.randint(a, b)` : un **int** entre `a` et `b` inclus.

## Commandes & outils

- **Lancer un programme async** : `asyncio.run(main())`.
- **Concurrence** : `asyncio.gather(*coros)` (ordre de départ) ou `asyncio.as_completed(coros)` (ordre d'arrivée).
- **Créer une task** : `asyncio.create_task(coro())`.
- **Mesurer un temps d'exécution** (pour prouver la concurrence) :
  ```python
  import time
  start = time.perf_counter()
  asyncio.run(wait_n(5, 5))
  print(time.perf_counter() - start)   # ~= max_delay, pas la somme
  ```

## Règles & style (linter)

Le projet impose **pycodestyle** (version **2.5.x**), norme **PEP 8**. Lancement :
```bash
pycodestyle 0-basic_async_syntax.py
```
Aucune sortie = conforme. **Documentation obligatoire** (module + fonctions/coroutines, en phrase) **et** toutes les fonctions/coroutines doivent être **type-annotées** avec des types compatibles **Python 3.8** (module `typing` : `List`, etc.). Lignes ≤ 79 caractères.

## En pratique

- **Shebang** `#!/usr/bin/env python3`, fichiers exécutables, Ubuntu 20.04 / python3 3.8.
- **Piège de l'oubli d'`await`** : sans `await`, la coroutine ne s'exécute pas ; vous manipulez un objet coroutine inerte (et un `RuntimeWarning: coroutine was never awaited`).
- **Piège du type de retour** : `wait_random` renvoie un `float`, annotez-le `-> float`. Une task se type `asyncio.Task`.
- **Concurrence ≠ parallélisme** : asyncio ne crée pas de threads ; tout tourne sur un thread, en se relayant sur les points `await`. Excellent pour l'I/O, inutile pour du calcul pur (CPU-bound).

## Ressources

- [Async IO in Python: A Complete Walkthrough (Real Python)](https://realpython.com/async-io-python/)
- [asyncio — Asynchronous I/O (doc officielle)](https://docs.python.org/3/library/asyncio.html)
- [`random.uniform`](https://docs.python.org/3/library/random.html#random.uniform)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
