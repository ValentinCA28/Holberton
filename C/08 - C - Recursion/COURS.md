# Cours — C - Recursion

Ce chapitre est consacré à la **récursivité** : une fonction qui s'appelle elle-même pour résoudre un problème en le réduisant à une version plus petite du même problème. La contrainte forte du projet — **aucune boucle, aucune variable `static`** — vous force à penser récursivement plutôt qu'itérativement. On implémente `_puts_recursion`, `_print_rev_recursion`, `_strlen_recursion`, `factorial`, `_pow_recursion`, `_sqrt_recursion` et `is_prime_number`.

## À retenir

### La récursivité, c'est « déléguer une version plus petite du problème »
Une fonction récursive résout un problème `P(n)` en supposant qu'elle sait déjà résoudre `P(n-1)` (ou plus petit) — puis en combinant ce résultat. Analogie : pour connaître votre place dans une file, vous demandez à la personne devant vous la sienne, et vous ajoutez 1. Elle fait pareil. La première personne (qui n'a personne devant) répond « je suis 1er » : c'est le **cas de base**.

Toute fonction récursive correcte a **deux parties obligatoires** :

1. **Le cas de base** (*base case*) : la condition d'arrêt, où l'on renvoie une valeur **sans** se rappeler. Sans lui, la récursion est infinie → **stack overflow** (débordement de pile).
2. **Le cas récursif** : on s'appelle sur une entrée **strictement plus proche** du cas de base, et on combine.

```c
int _strlen_recursion(char *s)
{
    if (*s == '\0')                       /* cas de base */
        return (0);
    return (1 + _strlen_recursion(s + 1));/* cas récursif : on avance */
}
```

### La pile d'appels : comment ça marche « sous le capot »
Chaque appel de fonction crée un **cadre de pile** (*stack frame*) qui mémorise ses variables locales et où reprendre au retour. En récursivité, les cadres **s'empilent** jusqu'au cas de base, puis se **dépilent** en sens inverse. C'est ce qui explique un phénomène clé :

- Ce qu'on fait **avant** l'appel récursif s'exécute à la **descente** (ordre normal).
- Ce qu'on fait **après** l'appel récursif s'exécute à la **remontée** (ordre inverse).

D'où l'astuce de `_print_rev_recursion` : on **descend** d'abord jusqu'à la fin de la chaîne (appel récursif), puis on affiche chaque caractère **en remontant**, ce qui l'inverse :

```c
void _print_rev_recursion(char *s)
{
    if (*s == '\0')
        return;                       /* cas de base */
    _print_rev_recursion(s + 1);      /* d'abord descendre jusqu'au bout */
    _putchar(*s);                     /* puis afficher en remontant */
}
```

Comparez avec `_puts_recursion` qui affiche **avant** de descendre → ordre normal.

### La récurrence mathématique se traduit directement
Beaucoup de définitions mathématiques sont déjà récursives, la traduction en C est mécanique :

| Problème | Cas de base | Cas récursif |
|----------|-------------|--------------|
| `factorial(n)` | `0! = 1` | `n! = n * (n-1)!` |
| `_pow_recursion(x, y)` | `x^0 = 1` | `x^y = x * x^(y-1)` |
| `_strlen(s)` | `""` → 0 | `1 + longueur(s+1)` |

N'oubliez pas les cas d'erreur exigés par les énoncés : `factorial(n<0)` renvoie `-1`, `_pow_recursion(x, y<0)` renvoie `-1`.

### La fonction auxiliaire (*helper*) : contourner l'absence de boucle et de `static`
Certains problèmes ont besoin d'un **accumulateur** ou d'un **compteur** qui évolue à chaque étape. Sans boucle ni variable `static`, on l'encode dans un **paramètre supplémentaire** porté par une fonction helper. C'est le pattern de `_sqrt_recursion` et `is_prime_number` :

```c
/* helper avec un paramètre "essai courant" */
int find_sqrt(int n, int x)
{
    if (x * x == n)     /* trouvé */
        return (x);
    if (x * x > n)      /* dépassé sans tomber juste => pas de racine naturelle */
        return (-1);
    return (find_sqrt(n, x + 1)); /* essayer x+1 */
}

int _sqrt_recursion(int n)
{
    if (n < 0)
        return (-1);
    return (find_sqrt(n, 0));
}
```

Le paramètre `x` joue le rôle qu'aurait tenu une variable de boucle. On l'incrémente à chaque appel : c'est ce qui garantit qu'on progresse vers le cas de base.

Même logique pour `is_prime_number` : un helper `check_prime(n, div)` teste les diviseurs successifs ; le cas de base « `div * div > n` » signifie qu'aucun diviseur n'a été trouvé, donc `n` est premier.

### Quand utiliser la récursivité (et quand l'éviter)
- **Adaptée** : problèmes naturellement définis en termes d'eux-mêmes (arbres, parcours, factorielle, diviser-pour-régner). Le code est souvent plus court et plus lisible.
- **À éviter** : quand une simple boucle suffit et que la profondeur peut être grande — chaque appel consomme de la pile, et une récursion trop profonde provoque un **stack overflow**. Une boucle, elle, réutilise le même cadre. (Ici, l'énoncé impose la récursivité à titre d'exercice.)

## Commandes & outils

### Compilation
Les tâches utilisant `_putchar` doivent inclure `_putchar.c` :

```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 _putchar.c 0-main.c 0-puts_recursion.c -o 0-puts_recursion
./0-puts_recursion
```

Les tâches qui renvoient un `int` et testent via `printf` dans le `main` n'ont pas besoin de `_putchar.c` :

```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 3-main.c 3-factorial.c -o 3-factorial
./3-factorial
```

### `_putchar` : afficher sans la libc
```c
int _putchar(char c);   /* à déclarer dans main.h */
```

### Header `main.h`
```c
#ifndef MAIN_H
#define MAIN_H

int _putchar(char c);
void _puts_recursion(char *s);
void _print_rev_recursion(char *s);
int _strlen_recursion(char *s);
int factorial(int n);
int _pow_recursion(int x, int y);
int _sqrt_recursion(int n);
int is_prime_number(int n);

#endif /* MAIN_H */
```

## Règles & style (linter)

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89` sur Ubuntu 20.04, zéro warning.
- **Style Betty** : [`betty-style.pl`](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) + [`betty-doc.pl`](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl). Tabulations, accolades sur ligne propre, ≤ 80 colonnes, en-tête Doxygen par fonction (y compris pour vos fonctions helper).
- **Interdictions spécifiques à ce projet** :
  - **Aucune boucle** (`for`, `while`, `do…while`) — tout doit être récursif.
  - **Aucune variable `static`** — l'état se porte par les paramètres.
  - Bibliothèque standard interdite (seul `_putchar` autorisé).
  - Pas de variables globales, max 5 fonctions par fichier.
- Fichiers terminés par une nouvelle ligne ; prototypes (dont `_putchar`) dans `main.h`.

Lancer Betty :
```bash
betty 0-puts_recursion.c
```

## En pratique

- **Écrivez le cas de base en premier.** Demandez-vous : « quelle est la plus petite entrée que je sais résoudre sans me rappeler ? » Puis vérifiez que chaque appel récursif s'en **rapproche** (une entrée qui ne décroît jamais = boucle infinie sur la pile).
- **Si vous avez besoin d'un compteur/accumulateur**, créez une fonction helper avec un paramètre en plus, appelée par la fonction publique. Documentez le helper (Betty l'exige).
- **`_sqrt_recursion`** : n'utilisez pas de nombres flottants. On cherche une racine **entière** : on teste `x*x == n` en incrémentant `x` ; si `x*x` dépasse `n`, il n'y a pas de racine naturelle → `-1`. Gérez `n < 0` en amont.
- **`is_prime_number`** : traitez les cas particuliers (`n <= 1` → 0, `n == 2` → 1). Il suffit de tester les diviseurs jusqu'à `√n`, ce qu'exprime la condition `div * div > n`.
- **Attention au dépassement d'`int`** : `factorial(13)` déborde déjà un `int` 32 bits ; les tests restent dans des bornes raisonnables, mais sachez-le.
- **Piège Betty** : chaque fonction, helper compris, a besoin de son bloc de documentation complet (`@param`, `Return:`), sinon `betty-doc.pl` échoue.

## Ressources

Liens de la section *Resources* du README :

- [What on Earth is Recursion? (YouTube — Computerphile)](https://www.youtube.com/watch?v=Mv9NEXX1VHc)
- [C - Recursion (TutorialsPoint)](https://www.tutorialspoint.com/cprogramming/c_recursion.htm)
- [C Programming Tutorial 85, Recursion pt.1 (YouTube)](https://www.youtube.com/watch?v=XGxbXMP6k8k)
- [C Programming Tutorial 86, Recursion pt.2 (YouTube)](https://www.youtube.com/watch?v=7XiIS6HobNs)

Références complémentaires fiables :

- [Recursion (Wikipedia — informatique)](https://en.wikipedia.org/wiki/Recursion_(computer_science))
- [Betty — le style Holberton](https://github.com/hs-hq/Betty)
