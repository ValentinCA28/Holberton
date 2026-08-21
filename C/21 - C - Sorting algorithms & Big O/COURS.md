# Cours — C - Sorting algorithms & Big O

Ce chapitre a deux objectifs entremêlés : implémenter plusieurs **algorithmes de tri** en C, et surtout apprendre à **raisonner sur leur coût** avec la notation **Big O**. Trier n'est pas qu'un exercice ; c'est le prétexte idéal pour comprendre pourquoi deux programmes qui donnent le même résultat peuvent être *radicalement* différents en performance.

## À retenir

### La notation Big O, en clair

La notation **Big O** décrit **comment le temps d'exécution (ou la mémoire) grandit quand la taille de l'entrée `n` grandit**. Ce n'est pas un chronomètre : c'est un ordre de grandeur, une *tendance*. On ignore volontairement les constantes et les termes secondaires, car seul le comportement à grande échelle compte.

L'analogie : peu importe que ta voiture démarre en 2 ou 3 secondes ; ce qui compte pour un Paris-Marseille, c'est sa vitesse de croisière. Big O, c'est la vitesse de croisière de ton algorithme.

**Règle de simplification** (exigée par le projet) : on garde le terme dominant, sans constantes ni facteurs. `O(2n)` → `O(n)`. `O(n² + n)` → `O(n²)`. `O(nk)` avec `k` négligeable → `O(n)`.

| Notation | Nom | Exemple concret | Verdict |
|---|---|---|---|
| `O(1)` | constant | accès `array[i]` | idéal |
| `O(log n)` | logarithmique | recherche dichotomique | excellent |
| `O(n)` | linéaire | parcourir un tableau | bon |
| `O(n log n)` | quasi-linéaire | tris efficaces (quick, merge) | très bon |
| `O(n²)` | quadratique | tris naïfs (bubble, selection) | lent dès n grand |
| `O(2ⁿ)`, `O(n!)` | exponentiel/factoriel | force brute combinatoire | catastrophique |

Comment l'évaluer en pratique ? **Compte les boucles imbriquées** qui dépendent de `n`. Une boucle sur `n` → `O(n)`. Deux boucles imbriquées sur `n` → `O(n²)`. Un algorithme qui divise le problème par deux à chaque étape → `O(log n)`.

### Best / average / worst case

Un même algorithme peut avoir **trois complexités** selon l'entrée :

- **Best case** : l'entrée la plus favorable (ex. tableau déjà trié pour bubble sort → un seul passage).
- **Average case** : entrée quelconque, typique.
- **Worst case** : l'entrée la plus défavorable (ex. tableau trié à l'envers).

Chaque tâche du projet te demande d'écrire ces trois notations dans un fichier `X-O` (une notation par ligne, dans l'ordre best/average/worst, avec une newline finale).

### Tri stable vs instable

Un tri est **stable** s'il **préserve l'ordre relatif des éléments égaux**. Imagine des cartes triées par valeur, puis re-triées par couleur : un tri stable garde, à couleur égale, l'ordre par valeur d'origine.

- **Stables** : bubble sort, insertion sort, merge sort.
- **Instables** : selection sort, quick sort (dans leur version classique).

Pourquoi ça compte ? Quand on trie des enregistrements sur plusieurs critères successifs, la stabilité évite de casser le tri précédent. Sur de simples entiers, ça n'a aucun effet visible — mais c'est un point d'examen fréquent.

### Les quatre algorithmes du projet

**Bubble sort** — On compare chaque paire d'éléments adjacents et on les échange s'ils sont dans le mauvais ordre. À chaque passage, le plus grand élément « remonte » (bubble) en fin de tableau. Simple mais lent.
- Best `O(n)` (déjà trié, avec drapeau d'arrêt), Average/Worst `O(n²)`. Stable.

**Insertion sort** — On construit la partie triée élément par élément : on prend l'élément courant et on l'insère à sa place dans la portion déjà triée à gauche, en décalant les plus grands. C'est ainsi qu'on trie une main de cartes.
- Best `O(n)` (déjà trié), Average/Worst `O(n²)`. Stable. Ici, sur une liste doublement chaînée, on échange les **nœuds eux-mêmes**, pas les valeurs.

**Selection sort** — À chaque tour, on cherche le **minimum** de la partie non triée et on le place au début de celle-ci par un échange. Peu d'échanges (au plus `n`), mais toujours `O(n²)` comparaisons.
- Best/Average/Worst `O(n²)` (il balaie tout le reste même si c'est déjà trié). Instable.

**Quick sort** — Stratégie *diviser pour régner*. On choisit un **pivot**, on **partitionne** le tableau (plus petits à gauche, plus grands à droite), puis on trie récursivement chaque moitié. Le projet impose le schéma de partition **Lomuto** avec le pivot = **dernier élément** de la partition.
- Best/Average `O(n log n)`, Worst `O(n²)` (pivot toujours mauvais, ex. tableau déjà trié). Instable.

| Algo | Best | Average | Worst | Stable | Idée clé |
|---|---|---|---|---|---|
| Bubble | O(n) | O(n²) | O(n²) | oui | échanger les voisins |
| Insertion | O(n) | O(n²) | O(n²) | oui | insérer dans la partie triée |
| Selection | O(n²) | O(n²) | O(n²) | non | sélectionner le min |
| Quick (Lomuto) | O(n log n) | O(n log n) | O(n²) | non | pivot + partition récursive |

### Choisir le bon tri

- **Petits tableaux** (< ~10) ou données **presque triées** : insertion sort est excellent (best case `O(n)`, faible surcoût).
- **Cas général, grand `n`** : quick sort (rapide en moyenne) ou merge sort (garanti `O(n log n)`, stable).
- **Minimiser le nombre d'écritures** (mémoire flash coûteuse en écriture) : selection sort (au plus `n` échanges).
- **Code le plus simple à écrire/comprendre** : bubble sort — mais jamais pour de la performance réelle.

## Commandes & outils

### Compilation

Chaque tâche se compile avec ta fonction, le `main` de test et la fonction d'affichage fournie (`print_array.c` ou `print_list.c`) :

```
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 \
    0-main.c 0-bubble_sort.c print_array.c -o bubble
./bubble
```

`print_array` et `print_list` sont fournis par Holberton et compilés avec ton code à la correction. Tu dois **déclarer leurs prototypes** dans `sort.h`, mais ne pas réécrire leur définition.

### L'affichage après chaque swap

La plupart des tâches exigent d'**afficher le tableau/la liste après *chaque* échange**. C'est ce qui permet au correcteur de vérifier que tu appliques réellement l'algorithme demandé (et pas un autre qui donnerait le même résultat final). Place l'appel à `print_array`/`print_list` **juste après le swap**, pas ailleurs.

### La structure de liste doublement chaînée

Pour insertion sort, on trie une liste doublement chaînée. Note le `const` sur `n` : tu **n'as pas le droit de modifier la valeur**, tu dois relier différemment les nœuds.

```c
typedef struct listint_s
{
    const int n;
    struct listint_s *prev;
    struct listint_s *next;
} listint_t;
```

### Tester avec de grands jeux de données

Pour vérifier robustesse et performance, génère des ensembles d'entiers aléatoires sur [Random.org](https://www.random.org/integer-sets/) et compare l'ordre de grandeur du nombre d'opérations affichées entre tes algos.

## Règles & style (linter)

- **Compilation imposée** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89` sur Ubuntu 20.04. (Certains exemples de l'énoncé omettent `-std=gnu89` mais garde-le : la correction l'utilise.)
- **Style Betty** : vérifié par [`betty-style.pl`](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) et [`betty-doc.pl`](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl). Chaque fonction doit avoir son bloc de documentation.
  ```
  betty sort.h *.c
  ```
- **Pas de variables globales.**
- **Maximum 5 fonctions par fichier.**
- ⚠️ **Bibliothèque standard INTERDITE** (sauf mention contraire) : pas de `printf`, `puts`, `malloc`, etc. dans tes fonctions de tri. La **seule** exception est l'appel aux fonctions d'affichage fournies (`print_array`/`print_list`) là où l'énoncé le demande. C'est une différence majeure avec la plupart des autres projets C.
- **Header obligatoire** `sort.h`, **include-guardé**, contenant les prototypes de tes fonctions **et** de `print_array`/`print_list` **et** la structure `listint_t` :
  ```c
  #ifndef SORT_H
  #define SORT_H
  #include <stdlib.h>

  typedef struct listint_s
  {
      const int n;
      struct listint_s *prev;
      struct listint_s *next;
  } listint_t;

  void print_array(const int *array, size_t size);
  void print_list(const listint_t *list);
  void bubble_sort(int *array, size_t size);
  /* ... */
  #endif /* SORT_H */
  ```
- **Fichiers `X-O`** : réponses Big O, une notation par ligne, notation « courte » (sans constantes), **newline finale** obligatoire.
- Tous les fichiers finissent par une **nouvelle ligne**.

## En pratique

- **Noms de fichiers exacts** : `0-bubble_sort.c`, `0-O`, `1-insertion_sort_list.c`, `1-O`, etc. Le fichier `X-O` accompagne chaque tri.
- **Un tableau/liste de taille < 2 n'a pas besoin d'être trié.** Teste ce cas en début de fonction pour éviter les débordements (`size - 1` avec `size = 0` sur un `size_t` donne un nombre gigantesque → boucle catastrophique).
- **Le débordement de `size_t`** est le piège n°1 : `for (i = 0; i < size - 1; i++)` explose si `size == 0` car `size - 1` vaut `SIZE_MAX`. Garde le `if (array == NULL || size < 2) return;`.
- **Affiche au bon moment** : après *chaque* swap, avec le tableau/la liste **complet(ète)**, pas seulement la portion modifiée. Un affichage mal placé fait échouer la correction même si le tri final est correct.
- **Insertion sort sur liste** : interdiction de toucher `n` (il est `const`). Tu dois **repointer** `prev`/`next` des nœuds. Pense à mettre à jour la **tête** (`*list`) si le premier nœud change.
- **Quick sort** : respecte **Lomuto** et **pivot = dernier élément**. L'ordre des échanges affichés dépend de l'implémentation ; celle attendue suit le schéma Lomuto standard. La récursion se fait sur `[min, pivot-1]` puis `[pivot+1, max]`.
- **Big O : justifie, ne devine pas.** Pour selection sort, même trié, les deux boucles s'exécutent → `O(n²)` dans *tous* les cas. Pour bubble avec drapeau, un tableau déjà trié sort en un passage → best `O(n)`.

## Ressources

- [Sorting algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Sorting_algorithm)
- [Plain English explanation of Big O (Stack Overflow)](https://stackoverflow.com/questions/487258/what-is-a-plain-english-explanation-of-big-o-notation)
- [Sorting algorithms animations (Toptal)](https://www.toptal.com/developers/sorting-algorithms) — *voir* chaque tri en action
- [15 sorting algorithms in 6 minutes (YouTube)](https://www.youtube.com/watch?v=kPRA0W1kECg) — *avertissement épilepsie, non requis*
- [Random.org — jeux d'entiers aléatoires](https://www.random.org/integer-sets/)
- [Big-O Cheat Sheet](https://www.bigocheatsheet.com/) — tableau récapitulatif des complexités de tous les tris courants
- [VisuAlgo — Sorting](https://visualgo.net/en/sorting) — animation pas à pas de bubble, insertion, selection, quick, merge
