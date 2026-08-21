# Cours — C - malloc, free

Ce chapitre introduit l'**allocation dynamique de mémoire** : la capacité à demander de la mémoire *pendant* l'exécution, dont la taille n'est pas connue à la compilation, et à la **rendre** quand on a fini. C'est un tournant : jusqu'ici toutes vos variables étaient gérées automatiquement par le compilateur ; désormais **vous** devenez responsable d'une partie de la mémoire, avec le pouvoir (et le devoir) de la libérer. On implémente `create_array`, `_strdup`, `str_concat`, `alloc_grid` et `free_grid`.

## À retenir

### Allocation automatique vs. dynamique
Deux façons pour un programme d'obtenir de la mémoire :

| | Automatique (la pile) | Dynamique (le tas / *heap*) |
|---|---|---|
| Déclaration | `int t[10];`, variables locales | `malloc(...)` |
| Taille | connue à la **compilation** | décidée à l'**exécution** |
| Durée de vie | jusqu'à la fin du **bloc** `{ }` | jusqu'à ce que **vous** fassiez `free` |
| Libération | **automatique** | **manuelle** (`free`) |
| Emplacement | la **pile** (*stack*) | le **tas** (*heap*) |

La mémoire automatique disparaît dès qu'on sort de la fonction : impossible d'y renvoyer un tableau créé localement (il serait détruit au `return`). La mémoire dynamique, elle, **survit** au-delà de la fonction — c'est justement ce qui permet à `_strdup` ou `str_concat` de renvoyer un buffer utilisable par l'appelant.

### `malloc` : demander de la mémoire au tas
`malloc(size)` réserve `size` **octets** contigus sur le tas et renvoie un **pointeur** vers le début de cette zone (`void *`, converti automatiquement).

```c
#include <stdlib.h>

char *array;
array = malloc(sizeof(char) * size);   /* size octets */
```

Deux règles d'or :
- **`sizeof` pour calculer la taille** : `malloc(sizeof(int) * n)` réserve `n` entiers. Ne codez jamais « 4 » en dur pour un `int` — utilisez `sizeof`, c'est portable.
- **`malloc` peut échouer** : si le système n'a plus de mémoire, il renvoie **`NULL`**. Vous devez **toujours** tester le retour avant de l'utiliser, sinon déréférencer `NULL` = crash (*segmentation fault*).

```c
array = malloc(sizeof(char) * size);
if (array == NULL)      /* échec d'allocation */
    return (NULL);
```

**`malloc` n'initialise pas** la mémoire : elle contient des octets quelconques (« garbage »). Si vous voulez des zéros ou une valeur précise, remplissez-la vous-même après (c'est ce que fait `create_array`, et ce qu'exige `alloc_grid` pour ses `0`).

### `free` : rendre la mémoire
`free(ptr)` restitue au système un bloc **précédemment obtenu par `malloc`**. Après quoi, ce pointeur ne doit plus être déréférencé.

```c
free(array);
```

Règles :
- On ne `free` **que** ce qui vient de `malloc` (jamais une variable automatique).
- **Un seul `free` par bloc** : libérer deux fois le même pointeur (*double free*) est un comportement indéfini.
- `free(NULL)` est **sans effet** (autorisé, ne plante pas) — pratique.
- `free` ne met **pas** le pointeur à `NULL` : la variable garde l'ancienne adresse (*dangling pointer*). Ne la réutilisez pas telle quelle.

### Fuite mémoire (*memory leak*)
Si vous allouez sans jamais libérer, la mémoire reste réservée jusqu'à la fin du programme : c'est une **fuite**. Sur un programme qui tourne longtemps, les fuites finissent par épuiser la mémoire. La règle : **à chaque `malloc` doit correspondre un `free`**. C'est pour cela que l'exercice 4 fournit `free_grid` en pendant de `alloc_grid`.

### Le pattern « allouer + 1 pour le `'\0'` »
Pour dupliquer/concaténer une chaîne, il faut de la place pour **tous les caractères visibles ET le `'\0'` final** :

```c
x = malloc(sizeof(char) * (len + 1));   /* +1 pour le terminateur */
```

Oublier ce `+ 1` est l'erreur classique : on écrit le `'\0'` un octet trop loin (*buffer overflow*), corruption mémoire. `_strdup` et `str_concat` en dépendent.

### Tableau 2D dynamique : un tableau de pointeurs vers des lignes
`alloc_grid` renvoie un `int **`. C'est une allocation **en deux temps** :
1. On alloue un tableau de `height` **pointeurs** (`int *`), un par ligne : `malloc(sizeof(int *) * height)`.
2. Pour **chaque** ligne, on alloue `width` entiers : `malloc(sizeof(int) * width)`.

```c
int **grid = malloc(sizeof(int *) * height);   /* le tableau de lignes */
for (h = 0; h < height; h++)
    grid[h] = malloc(sizeof(int) * width);     /* chaque ligne */
```

À l'inverse, `free_grid` libère **d'abord chaque ligne**, **puis** le tableau de pointeurs — jamais l'inverse (sinon on perd l'accès aux lignes et on fuit) :

```c
for (h = 0; h < height; h++)
    free(grid[h]);   /* chaque ligne */
free(grid);          /* puis le tableau de pointeurs */
```

**Gestion d'échec partiel** (bonne pratique montrée dans `alloc_grid`) : si l'allocation d'une ligne échoue en cours de route, il faut libérer toutes les lignes déjà allouées **et** le tableau avant de renvoyer `NULL`, pour ne pas fuir.

## Commandes & outils

### `malloc` / `free`
```c
#include <stdlib.h>   /* déclare malloc et free */

void *malloc(size_t size);   /* renvoie un pointeur, ou NULL si échec */
void free(void *ptr);        /* libère un bloc obtenu par malloc */
```

### Compilation
```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 0-main.c 0-create_array.c -o a
./a
```

Pour `free_grid`, on compile aussi `alloc_grid.c` (le test s'en sert) :

```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 4-main.c 3-alloc_grid.c 4-free_grid.c -o 4-free_grid
```

### `valgrind` : traquer les fuites et erreurs mémoire
C'est l'outil central de ce chapitre. Il exécute votre programme et signale fuites, doubles `free`, lectures/écritures hors bornes :

```bash
valgrind ./4-free_grid
```

La ligne à viser dans le rapport :

```
All heap blocks were freed -- no leaks are possible
ERROR SUMMARY: 0 errors from 0 contexts
```

`total heap usage: 6 allocs, 6 frees` : **autant de `free` que de `malloc`** = pas de fuite. Un déséquilibre (ex. `6 allocs, 5 frees`) signale une fuite à corriger.

### Header `main.h`
```c
#ifndef MAIN_H
#define MAIN_H

int _putchar(char c);
char *create_array(unsigned int size, char c);
char *_strdup(char *str);
char *str_concat(char *s1, char *s2);
int **alloc_grid(int width, int height);
void free_grid(int **grid, int height);

#endif /* MAIN_H */
```

## Règles & style (linter)

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89` sur Ubuntu 20.04, zéro warning.
- **Style Betty** : [`betty-style.pl`](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) + [`betty-doc.pl`](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl). Tabulations, accolades sur ligne propre, ≤ 80 colonnes, en-tête Doxygen par fonction.
- **Fonctions de la libc autorisées : uniquement `malloc` et `free`.** Tout le reste (`printf`, `puts`, `calloc`, `realloc`, `strdup`…) est **interdit**. Seul `_putchar` s'ajoute pour l'affichage.
- **Pas de variables globales**, **max 5 fonctions par fichier**, fichiers terminés par une nouvelle ligne.
- Prototypes (dont `_putchar`) dans `main.h`.
- `#include <stdlib.h>` est nécessaire pour déclarer `malloc`/`free`.

Lancer Betty :
```bash
betty 0-create_array.c
```

## En pratique

- **Toujours tester le retour de `malloc`** contre `NULL` avant de l'utiliser. C'est exigé par tous les énoncés (« returns NULL if it fails »).
- **Cas de bordure explicites** : `create_array(0, c)` → `NULL` ; `_strdup(NULL)` → `NULL` ; `alloc_grid` avec `width`/`height` ≤ 0 → `NULL` ; `str_concat` traite un argument `NULL` comme une chaîne vide `""`.
- **N'oubliez jamais le `+ 1`** pour le `'\0'` dans `_strdup` et `str_concat`.
- **Chaque `malloc` a son `free`** : vérifiez systématiquement avec `valgrind`. Objectif : `0 errors`, `no leaks are possible`.
- **`alloc_grid` : gérez l'échec partiel** — si une ligne échoue, libérez les lignes déjà allouées puis le tableau avant de renvoyer `NULL`.
- **`free_grid` : ordre correct** — lignes d'abord, tableau de pointeurs ensuite.
- **Ne libérez pas de mémoire automatique** et ne faites pas de *double free* : `valgrind` les détecte, mais visez un code juste dès le départ.
- **Nom de fichier exact** par tâche (`0-create_array.c`, `1-strdup.c`, `2-str_concat.c`, `3-alloc_grid.c`, `4-free_grid.c`). Le README précise : pas besoin d'apprendre `calloc`/`realloc` pour ce projet.

## Ressources

Liens de la section *Resources* du README :

- [malloc & free — quick overview (PDF, intranet Holberton)](https://intranet.hbtn.io/) — support de cours du projet
- [Dynamic memory allocation in C - malloc calloc realloc free (YouTube, *stop at 6:50*)](https://www.youtube.com/watch?v=xDVC3wKjS64)
- `man malloc` et `man free`

Références complémentaires fiables :

- [`man 3 malloc`](https://man7.org/linux/man-pages/man3/malloc.3.html)
- [Valgrind — Quick Start Guide](https://valgrind.org/docs/manual/quick-start.html)
- [Betty — le style Holberton](https://github.com/hs-hq/Betty)
