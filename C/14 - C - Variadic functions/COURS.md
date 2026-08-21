# Cours — C - Variadic functions

Ce chapitre explique comment une fonction peut accepter un **nombre variable d'arguments** — comme `printf`, qui prend un format puis « autant d'arguments qu'il faut ». On découvre les macros de `<stdarg.h>` (`va_start`, `va_arg`, `va_end`) qui donnent accès à ces arguments cachés, et le qualificateur `const` qui protège ce qui ne doit pas changer. C'est la préparation directe au projet `_printf`.

## À retenir

### Qu'est-ce qu'une fonction variadique ?
Une fonction variadique accepte un nombre d'arguments non fixé à l'avance. Sa signature se termine par `...` (l'ellipse) :
```c
int sum_them_all(const unsigned int n, ...);
```
`sum_them_all(2, 98, 1024)` et `sum_them_all(4, 98, 1024, 402, -1024)` sont deux appels valides de *la même* fonction. Il faut **au moins un paramètre nommé** avant le `...` — ici `n` — qui sert de point de départ pour retrouver les autres.

### Le problème : le C ne compte pas pour vous
Le compilateur ne stocke nulle part *combien* d'arguments ont été passés, ni *de quel type*. La fonction doit le savoir par un autre moyen. Deux conventions classiques :
- un **compteur explicite** (`n` = nombre d'arguments à lire), comme dans `sum_them_all` ;
- une **chaîne de format** qui décrit les types, comme le `"ceis"` de `print_all` ou le `"%d %s"` de `printf`.

Sans cette information, `va_arg` lit n'importe quoi (comportement indéfini). **C'est votre responsabilité, pas celle du langage.**

### Les trois macros de `<stdarg.h>`
On accède aux arguments variables via un objet opaque de type `va_list` et trois macros, toujours dans cet ordre :

| Macro | Rôle |
|-------|------|
| `va_start(ap, last)` | initialise `ap` ; `last` = **dernier paramètre nommé** avant `...` |
| `va_arg(ap, type)` | renvoie l'argument suivant, interprété comme `type`, et avance |
| `va_end(ap)` | libère/invalide `ap` — **obligatoire**, nettoyage final |

Schéma d'utilisation :
```c
#include <stdarg.h>

int sum_them_all(const unsigned int n, ...)
{
    va_list ap;
    unsigned int i;
    int sum = 0;

    va_start(ap, n);                 /* n = dernier paramètre nommé */
    for (i = 0; i < n; i++)
        sum += va_arg(ap, int);      /* lit un int à chaque tour */
    va_end(ap);                      /* toujours refermer */
    return (sum);
}
```

### Le type passé à `va_arg` doit être exact — attention aux promotions
`va_arg(ap, type)` lit les octets *en supposant* le type indiqué. Deux règles cruciales imposées par les **promotions par défaut des arguments** (default argument promotions) qui s'appliquent aux arguments passés dans le `...` :
- un `char` ou un `short` est **promu en `int`** → on lit un `%c` avec `va_arg(ap, int)`, jamais `va_arg(ap, char)` ;
- un `float` est **promu en `double`** → on lit un `%f` avec `va_arg(ap, double)`, jamais `va_arg(ap, float)`.

Se tromper de type = lecture décalée et valeurs aberrantes. C'est le piège n°1 des variadiques.

### `const` : le contrat « je ne modifierai pas »
`const` qualifie une donnée comme **non modifiable** via cette variable. `const unsigned int n` promet que la fonction ne changera pas `n`. Pour un pointeur, la position du `const` compte :

| Déclaration | Ce qui est constant |
|-------------|---------------------|
| `const char *s` | les **caractères** pointés (pas le pointeur) |
| `char * const s` | le **pointeur** (pas les caractères) |
| `const char * const s` | les deux |

`print_all(const char * const format, ...)` : ni le pointeur `format` ni les caractères qu'il désigne ne seront modifiés. `const` sert la **sécurité** (le compilateur refuse une écriture accidentelle), la **documentation** (le lecteur sait que ça ne bouge pas), et l'**optimisation**.

### Dispatcher les types (`print_all`)
`print_all` combine tout : elle parcourt le format, et pour chaque caractère reconnu (`c`, `i`, `f`, `s`) lit l'argument du bon type et l'imprime, en insérant `", "` entre eux. Les caractères inconnus sont ignorés. C'est un `printf` miniature — et une bonne façon d'utiliser un **tableau de structures {type, fonction}** (pointeurs de fonction du chapitre précédent) pour associer chaque spécificateur à son handler.

## Commandes & outils

### Compilation
```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 0-main.c 0-sum_them_all.c -o a
./a
```

### Consulter la doc
```bash
man 3 stdarg      # va_start, va_arg, va_end, va_copy
```

### Le squelette variadique à mémoriser
```c
type f(int count, ...)          /* au moins un paramètre nommé */
{
    va_list ap;
    va_start(ap, count);        /* 2e arg = dernier paramètre nommé */
    /* ... boucles de va_arg(ap, TYPE_EXACT) ... */
    va_end(ap);                 /* ne jamais oublier */
}
```

### La tâche `#advanced` en assembleur
La tâche 4 demande un `Hello, World` en assembleur x86-64 via l'appel système `write`, compilé avec `nasm` :
```bash
nasm -f elf64 100-hello_world.asm && gcc -no-pie -std=gnu89 100-hello_world.o -o hello
./hello
```

## Règles & style (linter)

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`, zéro warning.
- **Style Betty** :
  ```bash
  betty-style.pl variadic_functions.h 0-sum_them_all.c
  betty-doc.pl variadic_functions.h 0-sum_them_all.c
  ```
- **Fonctions autorisées** : `malloc`, `free`, `exit`, plus les macros `va_start`, `va_arg`, `va_end`. `printf` est **interdit sauf mention explicite** de la tâche : les tâches 1, 2 et 3 (`print_numbers`, `print_strings`, `print_all`) autorisent `printf` ; la tâche 0 (`sum_them_all`) ne l'utilise pas. `_putchar` reste disponible.
- **Contraintes de style de `print_all`** (tâche 3) : interdiction de `for`, `goto`, opérateur ternaire, `else`, `do…while` ; **max 2 boucles `while`**, **max 2 `if`**, **max 9 variables déclarées**.
- **Header include-guarded** : `variadic_functions.h`, avec tous les prototypes (dont `_putchar`).
- **Pas de variables globales**, **max 5 fonctions par fichier**.

## En pratique

- **Noms de fichiers exacts** : `0-sum_them_all.c`, `1-print_numbers.c`, `2-print_strings.c`, `3-print_all.c`, `100-hello_world.asm`, et le header `variadic_functions.h`.
- **Toujours refermer avec `va_end`** : l'oublier est un comportement indéfini, même si « ça marche » chez vous. Un `va_start` = un `va_end`.
- **Le bon type dans `va_arg`** (rappel critique) : `int` pour `%c` et `%i`, `double` pour `%f`, `char *` pour `%s`. Une erreur de type ne produit pas de warning mais des résultats faux.
- **Gérer les cas limites** : `sum_them_all` renvoie `0` si `n == 0` (et il ne faut alors *pas* lire d'argument). `print_strings` affiche `(nil)` pour une chaîne `NULL`. `print_numbers`/`print_strings` n'affichent pas le séparateur avant le premier élément ni après le dernier.
- **Séparateur `NULL`** : si `separator` est `NULL`, on ne l'imprime pas — testez-le avant chaque affichage.
- **Piège du dernier séparateur** : la condition `i < n - 1` évite le séparateur après le dernier élément. Attention : `n` étant `unsigned`, si `n == 0` alors `n - 1` déborde — d'où l'intérêt de traiter `n == 0` en amont ou d'itérer avec `i < n`.
- **Ne pas pousser les `main.c`** de test.

## Ressources

- [stdarg.h — Wikipedia](https://en.wikipedia.org/wiki/Stdarg.h)
- [Variadic Functions — glibc manual](https://sourceware.org/glibc/manual/)
- [Const Keyword (vidéo)](https://www.youtube.com/watch?v=1W4oyuOdXv8)
- `man 3 stdarg`
- [cppreference — Variadic functions](https://en.cppreference.com/w/c/variadic)
