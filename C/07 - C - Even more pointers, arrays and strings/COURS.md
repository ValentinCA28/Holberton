# Cours — C - Even more pointers, arrays and strings

Ce chapitre pousse deux idées plus loin : les **pointeurs de pointeurs** et les **tableaux multidimensionnels**. On ré-implémente des fonctions mémoire de bas niveau (`memset`, `memcpy`) et des fonctions de recherche dans les chaînes (`strchr`, `strspn`, `strpbrk`, `strstr`), puis on manipule un tableau 2D (échiquier, diagonales d'une matrice). L'objectif : comprendre **comment un tableau de tableaux est réellement rangé en mémoire** et comment un pointeur peut lui-même pointer vers un pointeur.

## À retenir

### Pointeur de pointeur : une adresse d'adresse
Un `int **pp` contient l'adresse d'une variable qui, elle, contient une adresse. On a donc **deux niveaux d'indirection** :
- `pp` → l'adresse du pointeur intermédiaire ;
- `*pp` → le pointeur intermédiaire (un `int *`) ;
- `**pp` → la valeur finale (un `int`).

À quoi ça sert ? Principalement à deux choses : (1) **modifier un pointeur depuis une fonction** (on passe l'adresse du pointeur), et (2) représenter des **tableaux dynamiques 2D** (`int **`, un tableau de pointeurs vers des lignes — vous le verrez au chapitre `malloc, free`). Analogie : `*p` est « la maison à cette adresse » ; `**pp` est « la maison à l'adresse écrite sur le papier rangé à cette adresse ».

### Tableau 2D statique : c'est de la mémoire **contiguë**
Quand vous écrivez `int m[3][3];`, les 9 entiers sont rangés **les uns à la suite des autres** en mémoire, ligne par ligne (row-major order). `m[1][2]` n'est pas « la 2e case d'un tableau séparé » : c'est l'élément d'index `1 * 3 + 2 = 5` dans un bloc linéaire de 9 entiers.

C'est exactement ce qu'exploite l'exercice 7 (`print_diagsums`) : on caste `int[][]` en `int *` et on accède à l'élément (i, j) par la formule **`a[i * size + j]`**. Retenez cette formule, c'est la clé du 2D « à plat » :

```
adresse de (i, j) = base + (i * nombre_de_colonnes + j)
```

### `char (*a)[8]` : un pointeur vers un tableau de 8 char
La signature de `print_chessboard` mérite qu'on s'y arrête : `char (*a)[8]`. Les parenthèses sont **obligatoires** et changent tout :
- `char (*a)[8]` → **un pointeur vers un tableau de 8 `char`** (c'est ce qu'on veut : `a` pointe la 1re ligne d'un `board[8][8]`, et `a++` saute de 8 char, soit une ligne entière).
- `char *a[8]` → **un tableau de 8 pointeurs vers char** (tout autre chose !).

Quand on passe `board` (de type `char[8][8]`) à une fonction, il « décay » en `char (*)[8]`. On peut alors écrire `a[i][j]` naturellement.

| Déclaration | Signification |
|-------------|---------------|
| `int *p`        | pointeur vers int |
| `int **pp`      | pointeur vers (pointeur vers int) |
| `char *a[8]`    | tableau de 8 pointeurs vers char |
| `char (*a)[8]`  | pointeur vers un tableau de 8 char |

### `memset`/`memcpy` : penser en **octets**, pas en caractères
`_memset` et `_memcpy` travaillent sur une zone mémoire brute de `n` octets, sans se soucier de `'\0'`. Différences essentielles avec les fonctions de string :
- Elles reçoivent une **longueur explicite `n`** (`unsigned int`) : aucun sentinelle, aucune terminaison.
- Elles peuvent contenir des `0` au milieu sans que ça arrête quoi que ce soit.

`_memset(s, b, n)` remplit `n` octets de `s` avec l'octet `b` ; `_memcpy(dest, src, n)` recopie `n` octets. Utilisez une boucle indexée par `unsigned int` (le type de `n`) pour éviter les warnings de comparaison signé/non-signé.

### Les fonctions de recherche dans une chaîne
Quatre fonctions, quatre contrats à ne pas confondre :

| Fonction | Cherche… | Renvoie |
|----------|----------|---------|
| `_strchr(s, c)` | **un caractère** `c` | pointeur sur la 1re occurrence, ou `NULL` |
| `_strspn(s, accept)` | longueur du **préfixe** ne contenant **que** des caractères de `accept` | un `unsigned int` (compteur) |
| `_strpbrk(s, accept)` | le 1er caractère de `s` présent **dans** `accept` | pointeur sur ce caractère, ou `NULL` |
| `_strstr(haystack, needle)` | une **sous-chaîne** `needle` | pointeur sur le début du match, ou `NULL` |

Points de vigilance :
- `_strchr` avec `c == '\0'` doit renvoyer un pointeur sur le `'\0'` final (comportement de la vraie `strchr`).
- `_strspn` s'arrête au **premier** caractère absent de `accept` et renvoie combien on en a validé avant.
- `_strstr` : si `needle` est vide, on renvoie `haystack`. L'algorithme naïf : pour chaque position de `haystack`, on tente de matcher `needle` caractère par caractère.

## Commandes & outils

### Compilation
```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 0-main.c 0-memset.c -o 0-memset
./0-memset
```

Pour les tâches qui affichent avec `_putchar` (échiquier), on ajoute `_putchar.c` :

```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 _putchar.c 7-main.c 7-print_chessboard.c -o 7-print_chessboard
```

### `man` pour les contrats
```bash
man memset
man memcpy
man strstr
```

### Visualiser la mémoire en hexadécimal
Les `main.c` de test affichent les buffers en hexa (`0x01`, `0x00`…) : c'est le moyen le plus fiable de vérifier `memset`/`memcpy`, car on voit exactement quels octets ont changé. Reproduisez cette technique pour déboguer.

### Header `main.h`
```c
#ifndef MAIN_H
#define MAIN_H

int _putchar(char c);
char *_memset(char *s, char b, unsigned int n);
char *_memcpy(char *dest, char *src, unsigned int n);
char *_strchr(char *s, char c);
unsigned int _strspn(char *s, char *accept);
char *_strpbrk(char *s, char *accept);
char *_strstr(char *haystack, char *needle);
void print_chessboard(char (*a)[8]);
void print_diagsums(int *a, int size);

#endif /* MAIN_H */
```

## Règles & style (linter)

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89` sur Ubuntu 20.04. Zéro warning toléré (`-Werror`).
- **Style Betty** vérifié par [`betty-style.pl`](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) et [`betty-doc.pl`](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl) : tabulations, accolades sur ligne propre, ≤ 80 colonnes, en-tête de documentation Doxygen par fonction.
- **Bibliothèque standard interdite** — sauf pour l'**exercice 7 (`print_diagsums`)** où l'énoncé autorise explicitement la libc (donc `printf` y est permis). Ailleurs, seul `_putchar`.
- **Pas de variables globales**, **max 5 fonctions par fichier**, fichiers terminés par une nouvelle ligne.
- Prototypes (dont `_putchar`) dans `main.h`.

Lancer Betty :
```bash
betty 0-memset.c
```

## En pratique

- **Type `unsigned int` pour `n`** dans `memset`/`memcpy` : déclarez votre compteur de boucle en `unsigned int` pour éviter le warning « comparison between signed and unsigned ».
- **`print_diagsums`** (exo 7) : deux diagonales. La principale accumule `a[i * size + i]` (haut-gauche → bas-droite). La secondaire accumule `a[i * size + (size - 1 - i)]` (haut-droite → bas-gauche). Format de sortie exact : `sum1, sum2\n`.
- **`print_chessboard`** : double boucle `i` sur les lignes, `j` sur les colonnes ; `_putchar(a[i][j])` puis `_putchar('\n')` en fin de ligne.
- **Piège des parenthèses** : n'écrivez jamais `char *a[8]` là où l'énoncé demande `char (*a)[8]` — le compilateur vous suivra mais la sémantique sera fausse.
- **`_strstr` naïf** : attention à ne pas sortir du buffer. Comparez `needle[i] == haystack[i]` tant que `needle[i] != '\0'` ; si vous atteignez la fin de `needle`, c'est un match.
- **`_strchr`** : n'oubliez pas le cas `c == '\0'`, sinon vous renverrez `NULL` là où la libc renvoie un pointeur.
- Le README précise : **pas besoin** encore de pointeurs de fonctions, de tableaux de structures, ni de `malloc`/`free`.

## Ressources

Liens de la section *Resources* du README :

- [C - Pointer to Pointer (TutorialsPoint)](https://www.tutorialspoint.com/cprogramming/c_pointer_to_pointer.htm)
- [C – Pointer to Pointer with example (BeginnersBook)](https://beginnersbook.com/2014/01/c-pointer-to-pointer/)
- [Multi-dimensional Arrays in C (TutorialsPoint)](https://www.tutorialspoint.com/cprogramming/c_multi_dimensional_arrays.htm)

Références complémentaires fiables :

- [`man 3 memcpy`](https://man7.org/linux/man-pages/man3/memcpy.3.html) et [`man 3 strstr`](https://man7.org/linux/man-pages/man3/strstr.3.html)
- [The C Book — Arrays and Pointers (GBdirect)](https://publications.gbdirect.co.uk/c_book/chapter5/)
- [Betty — le style Holberton](https://github.com/hs-hq/Betty)
