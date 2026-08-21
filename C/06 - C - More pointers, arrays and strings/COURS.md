# Cours — C - More pointers, arrays and strings

Ce chapitre approfondit la manipulation des chaînes de caractères et des tableaux en C : on ré-implémente à la main les grandes fonctions de `<string.h>` (`strcat`, `strncat`, `strncpy`, `strcmp`) et on apprend à parcourir/modifier un buffer octet par octet à l'aide de pointeurs. L'objectif profond : comprendre qu'une « string » n'est rien d'autre qu'un tableau de `char` terminé par un octet nul `'\0'`, et qu'un pointeur est une adresse qu'on peut faire avancer.

## À retenir

### Une string C = un tableau de `char` + un sentinelle `'\0'`
En C il n'existe pas de type « chaîne ». Une chaîne est une suite de `char` contigus en mémoire, dont le **dernier octet vaut `0`** (le caractère nul, noté `'\0'`). Ce zéro n'est pas affiché : c'est un **marqueur de fin**. Toutes les fonctions de string (`printf("%s")`, `strlen`, etc.) parcourent la mémoire jusqu'à rencontrer ce `'\0'`.

Conséquence capitale : une chaîne de `n` caractères visibles occupe **`n + 1` octets**. Oublier de placer le `'\0'` de fin, ou écrire au-delà du buffer, produit un comportement indéfini (lecture qui « part en vrille », corruption mémoire).

### Le pointeur : une adresse qu'on déréférence et qu'on déplace
Un `char *p` contient l'**adresse** d'un octet. Deux opérations fondamentales :
- `*p` (**déréférencement**) : lit ou écrit l'octet pointé.
- `p++` : fait avancer le pointeur **d'un `char`** (l'arithmétique de pointeur est typée : `+1` sur un `int *` avance de `sizeof(int)` octets).

Le pattern qui revient dans tout ce chapitre :

```c
while (*s != '\0')  /* tant qu'on n'a pas atteint la fin */
    s++;            /* avancer d'un caractère */
```

Astuce fréquente : on **sauvegarde le pointeur de départ** dans une variable avant de le faire avancer, pour pouvoir renvoyer le début de la chaîne à la fin.

```c
char *start = s;    /* mémoriser le début */
while (*s) s++;     /* *s vaut 0 => faux, la boucle s'arrête à la fin */
return (start);
```

Note : `while (*s)` équivaut à `while (*s != '\0')` car `'\0'` vaut `0`, donc « faux ».

### `s[i]` et `*(s + i)` sont la même chose
L'indexation de tableau est du sucre syntaxique sur l'arithmétique de pointeur : `s[i]` est défini comme `*(s + i)`. On peut donc parcourir une chaîne indifféremment avec un index `i` ou avec un pointeur qu'on incrémente. Les deux styles sont corrects ; choisissez le plus lisible pour l'algorithme.

### Modifier en place vs. renvoyer une copie
Beaucoup de fonctions ici **modifient le buffer reçu** (`dest`) et renvoient un pointeur vers ce même buffer (par convenance, pour chaîner les appels). Elles n'allouent rien : c'est l'appelant qui doit fournir un buffer **assez grand**. C'est le cas de `_strcat`, `_strncat`, `_strncpy`, `string_toupper`, `cap_string`, `leet`. Le pointeur renvoyé et l'argument pointent alors vers la **même** zone mémoire (d'où, dans les exemples, `str` et `ptr` affichent la même chose).

### La table ASCII : des lettres qui sont des nombres
Un `char` est un petit entier. `'A'` vaut 65, `'a'` vaut 97 : l'écart minuscule→majuscule est donc **32**. D'où `*s -= 32;` pour passer en majuscule. De même `'0'` vaut 48, ce qui permet de tester un chiffre avec `*s >= '0' && *s <= '9'`. Toujours raisonner en intervalles (`>= 'a' && <= 'z'`) plutôt qu'avec des valeurs magiques quand c'est possible.

| Caractère | Valeur ASCII |
|-----------|--------------|
| `'\0'`    | 0            |
| `'0'`     | 48           |
| `'A'`     | 65           |
| `'a'`     | 97           |
| écart min↔maj | 32       |

### Différence `strcpy`/`strcat` vs. `strncpy`/`strncat`
Les variantes en `n` bornent le nombre d'octets traités. Deux subtilités à connaître (c'est le cœur des exercices 1 et 2) :
- **`_strncat(dest, src, n)`** : copie **au plus** `n` octets de `src`, puis ajoute **toujours** un `'\0'` final. `src` peut ne pas être terminé si elle contient ≥ `n` octets.
- **`_strncpy(dest, src, n)`** : copie **exactement** `n` octets. Si `src` est plus courte que `n`, le reste est **comblé de `'\0'`** ; si `src` est plus longue, `dest` **n'est pas** null-terminée. C'est le piège classique de `strncpy` : le résultat n'est pas garanti terminé.

### `strcmp` : comparer, ce n'est pas dire « égal ou non »
`_strcmp` renvoie un **entier signé** : `0` si égales, une valeur `< 0` si `s1` est « plus petite », `> 0` sinon. La valeur retournée est la **différence ASCII** entre les premiers caractères qui diffèrent (`s1[i] - s2[i]`). C'est pour ça que l'exemple affiche `-15` et `15` (`'H'`−`'W'`).

## Commandes & outils

### Compiler une fonction avec son `main` de test
On compile ensemble le fichier de test (`0-main.c`) et l'implémentation (`0-strcat.c`) :

```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 0-main.c 0-strcat.c -o 0-strcat
./0-strcat
```

Le `main.c` n'est **pas** à pousser sur le repo : Holberton utilise le sien à la correction.

### `man` : la doc de référence des fonctions standard
Chaque exercice imite une fonction de la libc. Lisez le manuel pour connaître le contrat exact (bornes, valeur de retour, terminaison) :

```bash
man strcat     # section 3 : fonctions de la bibliothèque C
man strncpy
man strcmp
```

### `_putchar` : la seule sortie autorisée
La bibliothèque standard étant interdite (voir plus bas), on affiche caractère par caractère avec `_putchar`, fournie par Holberton :

```c
int _putchar(char c);   /* écrit c sur stdout, à déclarer dans main.h */
```

Exemple minimal et correct de parcours/affichage :

```c
#include "main.h"

void print_string(char *s)
{
    while (*s)          /* jusqu'au '\0' */
        _putchar(*s++); /* affiche puis avance */
}
```

### Le header `main.h`
Tous les prototypes (dont `_putchar`) vivent dans `main.h`, protégé par un include guard :

```c
#ifndef MAIN_H
#define MAIN_H

int _putchar(char c);
char *_strcat(char *dest, char *src);
char *_strncat(char *dest, char *src, int n);
char *_strncpy(char *dest, char *src, int n);
int _strcmp(char *s1, char *s2);
void reverse_array(int *a, int n);
char *string_toupper(char *s);
char *cap_string(char *s);
char *leet(char *s);

#endif /* MAIN_H */
```

## Règles & style (linter)

Contraintes Holberton pour ce projet (`pointers_arrays_strings`) :

- **Compilation** : Ubuntu 20.04 LTS, `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`. `-Werror` transforme le moindre warning en erreur : votre code doit compiler **sans aucun avertissement**.
- **Style Betty** obligatoire, vérifié par [`betty-style.pl`](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) et [`betty-doc.pl`](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl). Betty impose : indentation par **tabulations**, accolades sur leur propre ligne, lignes ≤ 80 colonnes, une ligne vide après les déclarations, et un **commentaire de documentation** au format Doxygen au-dessus de chaque fonction (description + `@param` + `Return:`).
- **Bibliothèque standard interdite** : pas de `printf`, `puts`, `strcat`, etc. Seul `_putchar` est autorisé.
- **Pas de variables globales.**
- **Max 5 fonctions par fichier.**
- Tout fichier **se termine par une nouvelle ligne**.
- Les **prototypes** de toutes vos fonctions **et** de `_putchar` sont dans `main.h`.

Lancer le linter Betty :

```bash
betty 0-strcat.c            # après installation de Betty
# ou directement les scripts Perl :
./betty-style.pl 0-strcat.c
./betty-doc.pl 0-strcat.c
```

## En pratique

- **Nommage strict** : chaque tâche impose son nom de fichier (`0-strcat.c`, `4-rev_array.c`, `7-leet.c`…). Une faute de nom = 0.
- **Toujours écrire le `'\0'` final** quand vous construisez ou copiez une chaîne. C'est l'erreur n°1.
- **Ne débordez pas le buffer** : `_strcat`/`_strncat` supposent que `dest` a la place. C'est la responsabilité de l'appelant, mais votre boucle ne doit pas ajouter plus que prévu.
- Pour **`reverse_array`** (exo 4) : deux pointeurs qui convergent (`a` au début, `a + n - 1` à la fin), on échange puis on rapproche jusqu'à ce qu'ils se croisent. Pas besoin de buffer temporaire pour tout le tableau, juste une variable `temp` pour l'échange.
- **`cap_string`** (exo 6) : maintenez un booléen « le prochain caractère commence un mot ». Il passe à vrai après tout séparateur (espace, `\t`, `\n`, `,` `;` `.` `!` `?` `"` `(` `)` `{` `}`) et provoque la capitalisation de la première minuscule rencontrée. Attention : un chiffre n'est pas une lettre, donc `0123456hello` ne capitalise pas le `h`.
- **`leet`** (exo 7) : contraintes imposées — un seul `if`, deux boucles max, ni `switch` ni ternaire. L'astuce élégante : deux chaînes parallèles `"aAeEoOtTlL"` et `"4433007711"`, une boucle externe sur la chaîne, une boucle interne pour trouver l'index, et un unique `if` pour le remplacement.
- **Piège Betty fréquent** : ne laissez pas de code mort après un `return` (comme un `printf("\n");` inaccessible visible dans un exemple du README — à ne **pas** reproduire).
- Testez au fur et à mesure ; ne codez pas les 8 tâches avant de compiler.

## Ressources

Le README de ce chapitre ne liste pas de section *Resources* dédiée ; voici les références utiles :

- [The C Book — Arrays and Pointers (GBdirect)](https://publications.gbdirect.co.uk/c_book/chapter5/)
- [`man 3 string`](https://man7.org/linux/man-pages/man3/string.3.html) — vue d'ensemble des fonctions de chaînes
- [`man 3 strncpy`](https://man7.org/linux/man-pages/man3/strncpy.3.html) — le contrat exact (le piège de la non-terminaison)
- [Betty — le style Holberton](https://github.com/hs-hq/Betty)
- [Table ASCII (Wikipedia)](https://en.wikipedia.org/wiki/ASCII)
