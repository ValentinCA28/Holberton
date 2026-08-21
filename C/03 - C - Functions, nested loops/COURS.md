# Cours — C - Functions, nested loops

Ce chapitre apprend à **découper** un programme en fonctions réutilisables, à les **déclarer** proprement via un header (`main.h`), et à combiner des **boucles imbriquées** pour produire des affichages en deux dimensions (tables, grilles, minutes du jour).

## À retenir

### Qu'est-ce qu'une fonction

Une **fonction** est un bloc de code nommé qui réalise une tâche précise et qu'on peut **rappeler** autant de fois qu'on veut. Elle évite la répétition, rend le code lisible et testable. Elle a :

- un **type de retour** (ce qu'elle renvoie : `int`, `char`, `void` si rien),
- un **nom**,
- des **paramètres** (les données qu'elle reçoit, entre parenthèses ; `void` si aucun).

```c
int add(int a, int b)   /* retourne un int, reçoit a et b */
{
	return (a + b);     /* renvoie la valeur au code appelant */
}
```

`void` signifie « aucune valeur » : `void print_alphabet(void)` ne retourne rien et ne reçoit rien.

### Déclaration vs définition vs prototype

C'est le point conceptuel central du chapitre.

| Terme | Ce que c'est | Où |
|-------|--------------|-----|
| **Définition** | Le code complet de la fonction (avec son corps `{ ... }`) | dans un fichier `.c` |
| **Déclaration / prototype** | L'annonce de la fonction : type, nom, types des paramètres, terminée par `;`, **sans corps** | en général dans le header `.h` |

Le **prototype** dit au compilateur : « cette fonction existe, voici sa signature, fais-moi confiance, le code viendra à l'édition de liens ». Exemple : `int add(int, int);`. Sans prototype visible avant l'appel, le compilateur proteste (`-Wall`/`-Werror`).

Analogie : le prototype est l'**entrée dans le sommaire** d'un livre (titre + numéro de page) ; la définition est le **chapitre lui-même**.

### Les header files et `#include`

Un **fichier header** (`.h`) regroupe les prototypes des fonctions et est inclus dans les `.c` avec `#include`. Deux syntaxes :

- `#include <stdio.h>` — chevrons : header **système** (cherché dans les répertoires standard).
- `#include "main.h"` — guillemets : header **local** (cherché d'abord dans le dossier courant).

Ici, tous tes prototypes (plus celui de `_putchar`) vont dans **`main.h`**, que chaque `.c` inclut. Flux de compilation typique :

```
gcc _putchar.c 1-main.c 1-alphabet.c -o 1-alphabet
```

Les trois `.c` sont compilés puis **liés** ensemble : `1-main.c` appelle `print_alphabet` (défini dans `1-alphabet.c`) et `_putchar` (défini dans `_putchar.c`), le tout cohérent grâce aux prototypes de `main.h`.

### `_putchar` : la seule fonction d'affichage autorisée

La bibliothèque standard (`printf`, `puts`…) est **interdite** dans ce chapitre. À la place, on utilise **`_putchar`**, une fonction fournie par Holberton qui affiche un caractère via l'appel système `write`. Son prototype vit dans `main.h` :

```c
int _putchar(char c);
```

On ne pousse pas `_putchar.c` (le correcteur fournit le sien), mais son prototype **doit** figurer dans `main.h`.

### La portée (scope) des variables

La **portée** d'une variable est la région du code où elle existe. Une variable déclarée **dans** une fonction (variable **locale**) n'existe que là : les autres fonctions ne la voient pas. Deux fonctions peuvent avoir chacune un `int i` sans conflit. Les **variables globales sont interdites** dans ce projet : chaque fonction reçoit ses données par paramètres et communique par sa valeur de retour. Cela force un code modulaire et sans effets de bord cachés.

### Les boucles imbriquées (nested loops)

Une boucle **dans** une autre. La boucle **externe** avance lentement (les lignes), l'**interne** tourne complètement à chaque tour de l'externe (les colonnes). Pour afficher l'alphabet 10 fois :

```c
int x;
char c;

for (x = 0; x < 10; x++)        /* 10 lignes */
{
	for (c = 'a'; c <= 'z'; c++) /* 26 lettres à chaque ligne */
		_putchar(c);
	_putchar('\n');             /* fin de ligne */
}
```

Total : 10 × 26 caractères. C'est le mécanisme derrière la table de multiplication, la grille des minutes (`24 × 60 = 1440`), les triangles et carrés.

> Rappel : la boucle `for` (`for (init; condition; increment)`) condense en une ligne l'initialisation, le test et l'incrément d'un `while`. Elle est très pratique pour les boucles à compteur.

## Commandes & outils

### Compiler un programme multi-fichiers

```
gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 1-main.c 1-alphabet.c -o 1-alphabet
./1-alphabet
```

### Un `main.h` correct

```c
#ifndef MAIN_H
#define MAIN_H

int _putchar(char c);
void print_alphabet(void);
int _islower(int c);
int _abs(int);
int add(int, int);

#endif /* MAIN_H */
```

Les gardes `#ifndef / #define / #endif` (*include guards*) empêchent le header d'être inclus deux fois.

### Une fonction typique

```c
#include "main.h"

/**
 * _islower - checks for lowercase character
 * @c: the character to check
 *
 * Return: 1 if c is lowercase, 0 otherwise
 */
int _islower(int c)
{
	if (c >= 'a' && c <= 'z')
		return (1);
	return (0);
}
```

### Vérifier une sortie tabulée

```
./9-times_table | cat -e          # montre les fins de ligne
./8-24 | wc -l                    # doit afficher 1440
```

## Règles & style (linter)

- **Style Betty** (`betty-style.pl` + `betty-doc.pl`) :

```
betty 1-alphabet.c main.h
```

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`, aucun warning.
- **Bibliothèque standard interdite** : pas de `printf`, `puts`, etc. Seul **`_putchar`** est autorisé pour afficher (sauf tâches indiquant explicitement « standard library allowed », ex : `print_to_98`).
- **Variables globales interdites**.
- **Maximum 5 fonctions par fichier**.
- **`main.h` obligatoire** : il doit contenir **tous** les prototypes, y compris celui de `_putchar`, et être poussé dans le repo.
- **En-tête de documentation** au-dessus de chaque fonction, avec une ligne `@param:` par paramètre et une ligne `Return:` :

```c
/**
 * add - adds two integers
 * @a: first integer
 * @b: second integer
 *
 * Return: the sum a + b
 */
```

- **Fichier terminé par une ligne vide**.

## En pratique

- **Ne pas pousser les `main.c` d'exemple** ni `_putchar.c` : le correcteur utilise les siens. On les garde en local seulement pour tester.
- **Respecter le prototype exact** donné dans l'énoncé (nom, types, ordre) : le `main.c` du correcteur en dépend.
- **Compter les appels à `_putchar`** quand l'énoncé le limite (souvent 2 ou 3).
- **Le `return` interrompt la fonction** : après `return (1);`, rien ne s'exécute plus dans la fonction. Utile pour `print_line` (`if (n <= 0) { _putchar('\n'); return; }`).
- **Alignement des sorties** (table de multiplication, triangles) : gérer les nombres à un vs deux chiffres (`if (produit >= 10)`) et les espaces de remplissage.
- **Modulo/division pour extraire les chiffres** : dizaine `n / 10`, unité `n % 10` — indispensable pour afficher un nombre ≥ 10 avec `_putchar`.
- **Oublier le prototype dans `main.h`** provoque un warning `implicit declaration` fatal avec `-Werror`.

## Ressources

- [Nested while loops (YouTube)](https://www.youtube.com/watch?v=Z3iGeQ1gIss)
- [C - Functions (TutorialsPoint)](https://www.tutorialspoint.com/cprogramming/c_functions.htm)
- [Learning to Program in C (Part 06) (YouTube)](https://www.youtube.com/watch?v=qMlnFwYdqIw)
- [What is a function prototype (Programiz)](https://www.programiz.com/c-programming/c-user-defined-functions)
- [C - Header Files (TutorialsPoint)](https://www.tutorialspoint.com/cprogramming/c_header_files.htm)
- [_putchar.c (source Holberton)](https://github.com/hs-hq/_putchar.c/blob/master/_putchar.c)
- Références complémentaires : [cppreference — Functions](https://en.cppreference.com/w/c/language/functions), [GeeksforGeeks — C Header Files](https://www.geeksforgeeks.org/c/header-files-in-c-cpp-and-its-uses/)
