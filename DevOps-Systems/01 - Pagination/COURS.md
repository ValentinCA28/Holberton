# Cours — Pagination

Ce chapitre t'apprend à découper un gros jeu de données (ici ~19 000 prénoms de bébés new-yorkais) en **pages** consommables une par une, plutôt que de tout renvoyer d'un coup. On monte en trois marches : pagination simple par `page`/`page_size`, pagination **hypermedia** (avec métadonnées de navigation), puis pagination **résiliente aux suppressions**.

## À retenir

### Pourquoi paginer ?

Imagine une API qui renvoie 19 000 lignes à chaque requête. Le serveur peine, le réseau sature, et le client (navigateur, mobile) doit tout charger avant d'afficher quoi que ce soit. La pagination résout ça : on ne sert qu'une **tranche** du dataset à la fois. C'est le même principe que les pages d'un livre — tu ne lis pas les 500 pages simultanément, tu tournes les pages une à une.

### Les trois stratégies

| Stratégie | Paramètres | Ce qu'elle apporte | Sa faiblesse |
|---|---|---|---|
| **Offset simple** | `page`, `page_size` | Trivial à implémenter, URLs prévisibles (`?page=3`) | Casse si des lignes sont supprimées entre deux requêtes |
| **Hypermedia (HATEOAS)** | idem + métadonnées | Le client sait où aller ensuite sans deviner (`next_page`, `prev_page`, `total_pages`) | Toujours sensible aux suppressions |
| **Deletion-resilient** | `index`, `page_size` | Une ligne supprimée ne fait pas « sauter » un élément au client | Un peu plus de logique côté serveur |

### Le calcul d'index : la clé de tout

Les pages sont **1-indexed** (la première page est la page 1), mais les listes Python sont **0-indexed**. Il faut donc convertir. Pour une `page` et une `page_size` données :

```
start = (page - 1) * page_size
end   = page * page_size
```

On renvoie ensuite `data[start:end]`. En Python, le **slicing** est déjà exclusif à droite et tolère un `end` qui dépasse la longueur de la liste (il tronque silencieusement) — pas besoin de `min()`. Exemple : `page=3, page_size=15` donne `start=30, end=45`, soit les indices 30 à 44 inclus.

### Hypermedia et HATEOAS

**HATEOAS** (*Hypermedia As The Engine Of Application State*) est un principe REST : la réponse ne contient pas que les données, mais aussi les **liens/indices pour naviguer**. Concrètement, au lieu de forcer le client à calculer lui-même « quelle est la page suivante ? », le serveur le lui dit. C'est ce que fait `get_hyper` en renvoyant `next_page`, `prev_page` et `total_pages`.

Le nombre total de pages se calcule avec un plafond (ceil) car la dernière page est souvent incomplète :

```python
total_pages = math.ceil(len(dataset) / page_size)
```

### La résilience aux suppressions : le vrai problème

Avec l'offset simple, imagine : tu affiches la page 1 (indices 0-9). L'utilisateur clique « suivant » → page 2 (indices 10-19). Mais si entre-temps on supprime les lignes 3, 6 et 7, le dataset s'est décalé : ce qui était à l'index 10 est maintenant à l'index 7. L'utilisateur va **manquer** trois lignes qui ont glissé vers le haut.

La solution : indexer le dataset dans un **dictionnaire** `{position: ligne}` où les clés ne bougent jamais, même après suppression. On repart de l'`index` fourni et on collecte `page_size` éléments en **sautant les positions absentes** (`indexed.get(current)` renvoie `None` pour une clé supprimée). Le `next_index` renvoyé est la position juste après le dernier élément servi — le client la réutilise et ne rate rien.

```python
while len(data) < page_size and current < total:
    row = indexed.get(current)   # None si supprimé
    if row is not None:
        data.append(row)
    current += 1
```

## Commandes & outils

- **`index_range(page, page_size)`** — helper qui renvoie le tuple `(start, end)`.
  ```
  index_range(1, 7)          -> (0, 7)
  index_range(page=3, page_size=15) -> (30, 45)
  ```
- **`assert`** — valide les entrées aux frontières. Ici on vérifie que `page` et `page_size` sont des entiers `> 0` :
  ```python
  assert isinstance(page, int) and page > 0
  assert isinstance(page_size, int) and page_size > 0
  ```
  Un `assert` qui échoue lève une `AssertionError`, ce que les tests attendent explicitement.
- **`csv.reader`** — lit le fichier `Popular_Baby_Names.csv`. On ignore la première ligne (l'en-tête) avec `dataset[1:]`.
- **`math.ceil`** — arrondi au supérieur pour `total_pages`.
- **`wc -l Popular_Baby_Names.csv`** — vérifie le nombre de lignes du dataset (19419 avec l'en-tête).

## Règles & style (linter)

Ce projet est en **Python 3.9** et impose le style **pycodestyle version 2.5.\*** (l'ancien nom de `pep8`).

- Lancer le linter :
  ```bash
  pip install pycodestyle==2.5.0
  pycodestyle 0-simple_helper_function.py
  ```
  Aucune sortie = aucun problème. Les erreurs courantes : lignes > 79 caractères (`E501`), indentation, espaces autour des opérateurs.

- **Type annotations obligatoires** : toutes les fonctions et coroutines doivent être annotées. On importe les types depuis `typing` :
  ```python
  from typing import Tuple, List, Dict

  def index_range(page: int, page_size: int) -> Tuple[int, int]:
  ```

- **Documentation obligatoire** (vérifiée automatiquement) :
  - Chaque **module** doit avoir une docstring : `python3 -c 'print(__import__("0-simple_helper_function").__doc__)'`
  - Chaque **fonction** doit avoir une docstring : `python3 -c 'print(__import__("0-simple_helper_function").index_range.__doc__)'`
  - La docstring doit être une **vraie phrase** décrivant le but, pas un seul mot. Sa longueur est vérifiée.

## En pratique

Contraintes Holberton à respecter à la lettre :

- **Shebang** : la première ligne de chaque fichier est exactement `#!/usr/bin/env python3`.
- Chaque fichier se termine par un **saut de ligne**.
- Rends les fichiers exécutables si besoin : `chmod +x 0-simple_helper_function.py`.
- Le dataset `Popular_Baby_Names.csv` doit être dans le même dossier (téléchargé depuis l'intranet).

Pièges classiques :

- **Oublier le décalage 1-indexed** : renvoyer `page * page_size` comme start au lieu de `(page - 1) * page_size`.
- **Retourner autre chose qu'une liste vide** quand `start >= len(data)` : le README exige explicitement `[]` pour une page hors limites.
- **Recalculer au lieu de réutiliser** : `get_hyper` doit appeler `get_page`, et `get_page` doit appeler `index_range`. Le DRY est attendu ici.
- **Confondre `page_size` (l'argument) et la longueur réelle de la page** : dans `get_hyper`, la clé `page_size` renvoyée est `len(data)`, qui peut être inférieure à l'argument sur la dernière page.
- **Résilience** : ne jamais recalculer les index à partir de la longueur courante du dataset — c'est justement ce qui casse. On s'appuie sur les clés fixes du dictionnaire indexé.

## Ressources

- [REST API Design: Filtering, Sorting, and Pagination](https://www.moesif.com/blog/technical/api-design/REST-API-Design-Filtering-Sorting-and-Pagination/#pagination)
- [HATEOAS (Wikipedia)](https://en.wikipedia.org/wiki/HATEOAS)
- [pycodestyle — documentation officielle](https://pycodestyle.pycqa.org/en/latest/)
- [Python `typing` module](https://docs.python.org/3/library/typing.html)
- [Python slicing (Stack Overflow, explication de référence)](https://stackoverflow.com/questions/509211/how-slicing-in-python-works)
