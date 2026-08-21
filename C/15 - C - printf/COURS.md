# Cours — C - printf

Le projet phare de bas niveau : **réimplémenter `printf`**. On écrit `_printf`, une fonction variadique qui lit une chaîne de format, reconnaît les spécificateurs (`%c`, `%s`, `%d`…) et écrit le résultat sur la sortie standard via l'appel système `write`. C'est un projet de **groupe** qui synthétise tout : pointeurs, chaînes, allocation, fonctions variadiques et pointeurs de fonction. L'enjeu réel n'est pas seulement de coder, mais de **concevoir une architecture** propre et extensible.

## À retenir

### Ce que fait `printf`, décomposé
`printf` parcourt son format caractère par caractère. Deux cas :
- un caractère **ordinaire** → on l'écrit tel quel ;
- le caractère `%` → il **introduit une conversion** : on lit le caractère suivant (le *spécificateur*), on récupère l'argument correspondant dans la liste variadique, on le convertit en texte, et on l'écrit.

`_printf` renvoie le **nombre total de caractères écrits** (comme le vrai `printf`). Tout le projet consiste à gérer proprement ce parcours et ce comptage.

### Écrire sans `printf` : `write` et le `_putchar`
Interdiction d'utiliser `printf` (on le réécrit !). La sortie se fait avec l'appel système `write(1, &c, 1)` (fd `1` = stdout). On l'enveloppe typiquement dans un `_putchar` :
```c
#include <unistd.h>

int _putchar(char c)
{
    return (write(1, &c, 1));
}
```
Chaque handler renvoie le nombre de caractères qu'il a émis, et `_printf` additionne le tout pour produire sa valeur de retour.

### Variadique + comptage
`_printf(const char *format, ...)` est **variadique** (chapitre précédent). On ouvre `va_start(args, format)`, on lit chaque argument avec le **bon type** (`va_arg(args, int)` pour `%c`/`%d`/`%i`, `va_arg(args, char *)` pour `%s`, `va_arg(args, unsigned int)` pour `%u`/`%o`/`%x`, `va_arg(args, void *)` pour `%p`), et on `va_end` à la fin. Rappel des promotions : un `char` arrive promu en `int`, donc `%c` se lit avec `va_arg(args, int)`.

### L'architecture : table de dispatch
Le cœur de qualité du projet. Plutôt qu'un `if/else if` géant, on associe chaque spécificateur à une **fonction handler** dans un tableau de structures (pointeurs de fonction, chapitre 13) :
```c
typedef struct specifier
{
    char c;                       /* le caractère de conversion */
    int (*f)(va_list args);       /* le handler correspondant */
} spe_tab;
```
`_printf` (ou un moteur `_core_printf`) parcourt le format ; à chaque `%`, un *dispatcher* (`get_specifier`) cherche le spécificateur dans la table et appelle son handler. **Ajouter un format = ajouter une ligne + une fonction**, sans toucher au moteur. C'est extensible, testable, et chaque handler tient dans son propre fichier (respect de « max 5 fonctions par fichier »).

### Convertir un nombre en texte
Aucune fonction de la libc ne le fait pour vous. Pour afficher un entier, on extrait les chiffres par divisions/modulos successifs. Le motif générique, réutilisable pour toutes les bases :
```c
/* affiche 'n' en base 'base' avec l'alphabet 'digits' ; renvoie le nb de caractères */
int print_unsigned_base(unsigned int n, unsigned int base, char *digits)
{
    int count = 0;

    if (n / base)
        count += print_unsigned_base(n / base, base, digits);  /* récursion */
    count += _putchar(digits[n % base]);
    return (count);
}
```
Base 10 → décimal (`%u`), base 8 → octal (`%o`), base 2 → binaire (`%b`), base 16 avec `"0123456789abcdef"` → `%x`, avec la version majuscule → `%X`. Pour `%d`/`%i`, gérer le signe : afficher `-` puis la valeur absolue (attention à `INT_MIN` dont l'opposé déborde — travailler en `long` ou avec précaution).

### Les spécificateurs par palier
| Spéc. | Type de l'argument | Sortie |
|-------|--------------------|--------|
| `%c` | `int` (char promu) | un caractère |
| `%s` | `char *` | la chaîne (`(null)` si `NULL`) |
| `%%` | *(aucun)* | un `%` littéral |
| `%d`, `%i` | `int` | décimal signé |
| `%u` | `unsigned int` | décimal non signé |
| `%o` | `unsigned int` | octal |
| `%x`, `%X` | `unsigned int` | hexadécimal (min./MAJ.) |
| `%b` *(custom)* | `unsigned int` | binaire |
| `%p` | `void *` | adresse (hexa préfixé `0x`) |
| `%S` *(custom)* | `char *` | chaîne, non-imprimables en `\xHH` |
| `%r` *(custom)* | `char *` | chaîne inversée |
| `%R` *(custom)* | `char *` | chaîne « rot13 » |

Cas non géré / spécificateur inconnu (`%r` non implémenté, `%z`…) : **reproduire le comportement de `printf`**, c'est-à-dire afficher `%` suivi du caractère (`%z` → `%z`). Format se terminant par un `%` seul, ou `format == NULL` : renvoyer `-1`.

## Commandes & outils

### Compilation (attention au flag spécial)
```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 -Wno-format *.c -o printf_test
./printf_test
```
`-Wno-format` : quand vous comparez `_printf` et le vrai `printf` dans un fichier de test, `printf("%b", ...)` déclencherait un warning « format inconnu » → `-Werror` ferait échouer la compilation. `-Wno-format` désactive juste cette vérification. **Ne mettez aucun `main` dans un `.c` à la racine** : Holberton compile tous les `*.c` et un second `main` casserait le build (mettez vos tests dans un dossier `test/`).

### Le squelette de `_printf`
```c
#include "main.h"

int _printf(const char *format, ...)
{
    va_list args;
    int count = 0;

    if (format == NULL)
        return (-1);
    va_start(args, format);
    /* parcours du format, dispatch, accumulation dans count */
    va_end(args);
    return (count);
}
```

### Consulter et documenter
```bash
man 3 printf          # la référence à imiter
groff -man -Tascii man_3_printf | less   # tester votre propre page man (tâche 2)
```

## Règles & style (linter)

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89 -Wno-format *.c`. Zéro warning.
- **Style Betty** — `betty-style.pl` et `betty-doc.pl` sur *tous* vos `.c` et le `main.h` :
  ```bash
  betty-style.pl *.c main.h
  betty-doc.pl *.c main.h
  ```
- **Fonctions/macros autorisées** (et *elles seules*) : `write`, `malloc`, `free`, `va_start`, `va_end`, `va_copy`, `va_arg`. **`printf` interdit** (on le réimplémente). Pas de `puts`, `putchar` standard, etc.
- **Header include-guarded** : `main.h`, contenant tous les prototypes et la définition de la structure de dispatch.
- **Pas de variables globales**, **max 5 fonctions par fichier** — d'où le découpage en de nombreux petits fichiers (un handler = un fichier).
- **Page man obligatoire** (tâche 2) : `man_3_printf`, au format troff/man.
- **Projet de groupe** : *un seul dépôt par groupe*. Cloner/forker un dépôt homonyme avant la 2ᵉ deadline expose à un 0.

## En pratique

- **Dépôt** : `holbertonschool-printf` (et non `holbertonschool-low_level_programming`). Fichiers cœur typiques : `_printf.c`, un moteur/dispatcher, un fichier par handler, `main.h`, `man_3_printf`, `README.md`, `AUTHORS`.
- **Commencer minimal** : tâche 0 = `%c`, `%s`, `%%` seulement. Faites marcher ce socle *parfaitement* (retour = nombre de caractères, `%%`, `(null)` pour `%s` NULL) avant d'ajouter `%d`/`%i`, puis `%u`/`%o`/`%x`/`%X`, etc. Les paliers suivants (`#advanced` : buffer, flags, largeur, précision, longueurs) se greffent après.
- **Le buffer (tâche 5)** : appeler `write` caractère par caractère est lent. Un buffer local de 1024 octets accumule la sortie et ne `write` qu'une fois plein (ou à la fin) — pensez à le **vider avant le `return`**.
- **Pièges classiques** :
  - Mauvais type dans `va_arg` (le n°1) : `%c` se lit en `int`, `%f` en `double`.
  - `%s` avec argument `NULL` → afficher `(null)`, pas déréférencer.
  - Oublier de compter les caractères → mauvais retour.
  - `INT_MIN` en `%d` : `-n` déborde ; gérer ce cas à part.
  - Format finissant par `%` ou `format == NULL` → renvoyer `-1`.
  - Un `main` oublié dans un `.c` racine → échec de compilation (`multiple definition of main`).
- **Travailler les tests en groupe** : comparez systématiquement `_printf(...)` et `printf(...)` côte à côte (avec `-Wno-format`) sur tous les cas limites.

## Ressources

- `man 3 printf` — la spécification de référence
- [Secrets of printf (PDF Holberton)](https://s3.eu-west-3.amazonaws.com/hbtn.intranet/uploads/misc/2022/11/d38f88e96a617135804dca9f9c49632751e06aa7.pdf)
- [cppreference — printf / fprintf family](https://en.cppreference.com/w/c/io/fprintf)
- [Betty coding style (dépôt officiel)](https://github.com/hs-hq/Betty)
- [man(7) — format des pages de manuel (pour `man_3_printf`)](https://man7.org/linux/man-pages/man7/man.7.html)
- `man 2 write` · `man 3 stdarg`
