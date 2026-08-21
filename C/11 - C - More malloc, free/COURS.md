# Cours — C - More malloc, free

Ce chapitre approfondit la gestion mémoire dynamique : au-delà du simple `malloc`, on apprend à **sécuriser une allocation** (que faire si elle échoue ?), à **réinitialiser la mémoire à zéro** (`_calloc`), et à **construire des tableaux dynamiques** dont la taille n'est connue qu'à l'exécution. L'objectif transversal : un programme robuste ne suppose *jamais* qu'une allocation réussit.

## À retenir

### Pourquoi la mémoire dynamique ?
En C, la mémoire vient de deux endroits. La **pile** (stack) contient les variables locales : le compilateur connaît leur taille à la compilation, elles disparaissent à la fin de la fonction. Le **tas** (heap) est une réserve que *vous* gérez à la main via `malloc` : vous demandez `n` octets à l'exécution (quand `n` dépend d'une saisie, d'un calcul, d'un fichier), et ils restent valides jusqu'à ce que *vous* appeliez `free`. C'est la seule façon de créer une donnée qui survit à la fonction qui l'a créée, ou dont la taille n'est pas connue d'avance.

### Toute allocation peut échouer
`malloc` renvoie `NULL` quand le système ne peut pas satisfaire la demande (mémoire épuisée, taille aberrante). **Déréférencer un pointeur `NULL` provoque une erreur de segmentation** (`Segmentation fault`). D'où la règle absolue : *après chaque `malloc`, tester le retour avant de l'utiliser*. La tâche « Trust no one » (ne fais confiance à personne) résume l'état d'esprit : on ne fait pas confiance à `malloc`, on vérifie.

### `exit` : terminer proprement le processus
`exit(status)` arrête immédiatement le programme et renvoie `status` au shell (récupérable via `echo $?`). Contrairement à `return` qui ne quitte que la fonction courante, `exit` termine *tout le processus*, quel que soit l'endroit d'où on l'appelle. Elle exécute au passage le nettoyage standard (vidage des buffers, fonctions enregistrées avec `atexit`).

| Fonction | Portée | Usage typique |
|----------|--------|---------------|
| `return` | quitte la fonction courante | valeur de retour normale |
| `exit(n)` | quitte tout le processus | erreur fatale, code de sortie précis |

Convention Holberton fréquente : `exit(98)` en cas d'échec d'allocation.

### `calloc` vs `malloc`
`malloc(size)` renvoie de la mémoire **non initialisée** (elle contient des octets « poubelle » aléatoires). `calloc(nmemb, size)` fait deux choses de plus : elle alloue `nmemb * size` octets *et* **met tous les octets à zéro**. Utile pour un tableau qu'on veut « propre » dès le départ (compteurs, pointeurs initialisés à `NULL`, chaînes). Reproduire `_calloc` = comprendre que c'est juste `malloc` + une boucle de remise à zéro, avec deux garde-fous : renvoyer `NULL` si `nmemb` ou `size` vaut `0`, et propager `NULL` si le `malloc` interne échoue.

### `realloc` : redimensionner
`realloc(ptr, new_size)` change la taille d'un bloc déjà alloué en préservant son contenu (jusqu'à la plus petite des deux tailles). Elle peut déplacer le bloc ailleurs et renvoyer une **nouvelle adresse** — c'est pourquoi on écrit toujours `tmp = realloc(ptr, n); if (tmp) ptr = tmp;` et jamais `ptr = realloc(ptr, n);` (sinon en cas d'échec on perd l'ancien pointeur *et* on fuit la mémoire). `realloc(NULL, n)` équivaut à `malloc(n)`.

### Dois-je caster le retour de `malloc` ?
En C, **non**. `malloc` renvoie un `void *` qui se convertit implicitement vers n'importe quel type de pointeur. Caster (`(char *)malloc(...)`) est inutile, alourdit la lecture, et peut masquer un oubli d'inclure `<stdlib.h>`. (En C++, c'est différent — mais ici on est en C.)

### Le tableau dynamique
`array_range(min, max)` illustre le motif central : calculer une taille (`max - min + 1`), allouer `sizeof(int) * taille`, vérifier le retour, remplir. Toujours multiplier par `sizeof(type)` pour être portable : `sizeof(int)` n'est pas garanti égal à 4 partout.

## Commandes & outils

### Compilation
```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 0-main.c 0-malloc_checked.c -o a
./a
echo $?   # affiche le code de sortie (0 = OK, 98 = échec d'alloc ici)
```
Chaque `.c` métier est compilé avec un `main.c` de test. Le `-o a` nomme l'exécutable.

### Squelette d'une allocation sécurisée
```c
#include <stdlib.h>
#include "main.h"

void *malloc_checked(unsigned int b)
{
    void *ptr;

    ptr = malloc(b);
    if (ptr == NULL)      /* on ne fait jamais confiance à malloc */
        exit(98);
    return (ptr);
}
```

### Consulter la documentation
```bash
man 3 malloc     # malloc, calloc, realloc, free au même endroit
man 3 exit        # exit et son comportement
man 3 calloc
```

### Vérifier les fuites mémoire avec Valgrind
```bash
valgrind ./a
```
Objectif : `All heap blocks were freed -- no leaks are possible`. Chaque `malloc` doit avoir son `free`.

## Règles & style (linter)

- **Compilation stricte** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`. `-Werror` transforme le moindre warning en erreur : le code doit être *parfaitement* propre.
- **Style Betty** : indentation par tabulations, accolades sur leur propre ligne, lignes ≤ 80 colonnes, une ligne vide après les déclarations de variables. Vérification :
  ```bash
  betty-style.pl 0-malloc_checked.c
  betty-doc.pl 0-malloc_checked.c
  ```
  (les scripts sont [betty-style.pl](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) et [betty-doc.pl](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl)).
- **Documentation obligatoire** : chaque fichier et chaque fonction porte un commentaire au format Betty (`/** ... */` avec description des paramètres et du `Return:`).
- **Fonctions autorisées** : *uniquement* `malloc`, `free` et `exit`. `printf`, `puts`, `calloc`, `realloc` sont **interdits** (c'est justement pourquoi on réécrit `_calloc`). Le `_putchar` fourni est autorisé.
- **Pas de variables globales**, **maximum 5 fonctions par fichier**.
- **Header `main.h`** obligatoire, include-guarded, contenant tous les prototypes (dont `_putchar`).

## En pratique

- **Noms de fichiers exacts** : `0-malloc_checked.c`, `1-string_nconcat.c`, `2-calloc.c`, `3-array_range.c`, plus `main.h`. Un nom faux = tâche non évaluée.
- **Header include-guarded** :
  ```c
  #ifndef MAIN_H
  #define MAIN_H
  void *malloc_checked(unsigned int b);
  char *string_nconcat(char *s1, char *s2, unsigned int n);
  /* ... */
  #endif
  ```
- **Traiter `NULL` comme chaîne vide** (`string_nconcat`) : avant de calculer une longueur, remplacez un `s1`/`s2` `NULL` par `""` pour éviter le déréférencement.
- **Le `+ 1` du `'\0'`** : pour une chaîne de `len` caractères, allouez `len + 1` octets et posez `ptr[len] = '\0'`. Oublier ce `+1` est le bug classique (débordement d'un octet).
- **Ne pas pousser les `main.c` de test** : Holberton utilise les siens. Poussez seulement les `.c` demandés et `main.h`.
- **Pièges** :
  - Utiliser un pointeur sans tester `NULL` → `Segmentation fault`.
  - Oublier `free` → fuite mémoire (détectée par Valgrind).
  - `nmemb * size` peut déborder pour de très grandes valeurs ; ici on reste sur l'implémentation simple demandée.
  - Renvoyer `NULL` (et pas `exit`) quand l'énoncé le demande (`_calloc`, `array_range`) : lisez bien la consigne de chaque tâche, le comportement d'échec varie.

## Ressources

- [Do I cast the result of malloc? (Stack Overflow)](https://stackoverflow.com/questions/605845/should-i-cast-the-result-of-malloc-in-c)
- `man 3 exit` · `man 3 calloc` · `man 3 realloc`
- [cppreference — malloc / calloc / realloc / free](https://en.cppreference.com/w/c/memory)
- [Betty coding style (dépôt officiel)](https://github.com/hs-hq/Betty)
- [Valgrind Quick Start](https://valgrind.org/docs/manual/quick-start.html)
