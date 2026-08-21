# Cours — C - More functions, more nested loops

Ce chapitre prolonge le précédent : on écrit davantage de fonctions (tests de caractères, opérations arithmétiques) et surtout on maîtrise les **boucles imbriquées pour dessiner** — lignes, diagonales, carrés, triangles — en gérant l'**indentation** par des espaces.

## À retenir

### Réviser : fonction, prototype, header

On reste dans le même cadre que le chapitre 3. Chaque fonction a un **prototype** dans **`main.h`**, une **définition** dans son `.c`, et communique par **paramètres** et **valeur de retour**. Rappel des trois notions clés :

- **Déclaration/prototype** : la signature seule, terminée par `;` (`int mul(int a, int b);`).
- **Définition** : le code complet avec son corps.
- **Portée** : les variables locales n'existent que dans leur fonction ; **pas de variables globales**.

### Les fonctions de test de caractères

On réimplémente des fonctions de `<ctype.h>` en les préfixant de `_` (pour ne pas entrer en conflit avec la libc). Le principe : renvoyer `1` (vrai) ou `0` (faux) selon un **intervalle ASCII**.

```c
int _isupper(int c)
{
	if (c >= 'A' && c <= 'Z')
		return (1);
	return (0);
}
```

`_isdigit` teste `c >= '0' && c <= '9'`. On exploite ici le fait que les caractères sont des **entiers contigus** dans la table ASCII : les majuscules occupent 65–90, les chiffres 48–57.

### Dessiner avec des boucles imbriquées

C'est le cœur du chapitre. Le raisonnement est toujours le même : **la boucle externe gère les lignes, l'interne gère les colonnes**, et le nombre de colonnes peut **dépendre du numéro de ligne** pour créer des formes.

**Carré** (`size × size`) — nombre de colonnes fixe :

```c
for (x = 0; x < size; x++)       /* lignes */
{
	for (y = 0; y < size; y++)   /* colonnes */
		_putchar('#');
	_putchar('\n');
}
```

**Triangle rectangle aligné à droite** — la ligne `x` a `size - x` espaces PUIS `x` dièses :

```c
for (x = 1; x <= size; x++)
{
	for (z = 0; z < size - x; z++)   /* espaces de remplissage */
		_putchar(' ');
	for (y = 0; y < x; y++)          /* dièses croissants */
		_putchar('#');
	_putchar('\n');
}
```

**Diagonale** — la ligne `x` a `x` espaces puis un seul `\` :

```c
for (x = 0; x < n; x++)
{
	for (y = 0; y < x; y++)
		_putchar(' ');
	_putchar('\\');   /* '\\' représente UN backslash */
	_putchar('\n');
}
```

La clé du dessin est de **compter précisément** combien d'espaces précèdent le motif à chaque ligne. C'est un jeu d'index.

### Le cas limite `n <= 0`

Presque toutes les fonctions de dessin imposent : « si `size`/`n` est `0` ou négatif, n'afficher qu'un `\n` ». On traite ce cas **en premier**, souvent avec un `return` anticipé :

```c
if (n <= 0)
{
	_putchar('\n');
	return;
}
```

Cela évite d'entrer dans les boucles avec une taille absurde et garantit la sortie attendue.

### Les caractères à échapper

Certains caractères ont une signification spéciale dans une constante caractère et doivent être **échappés** avec `\` :

| Écriture | Caractère réel |
|----------|----------------|
| `'\n'` | saut de ligne |
| `'\\'` | un backslash `\` |
| `'\t'` | tabulation |
| `'\''` | une apostrophe |

D'où `_putchar('\\')` pour afficher **un** antislash (indispensable pour la diagonale).

### FizzBuzz : la logique des multiples

FizzBuzz combine `%` et l'ordre des conditions. **Tester le cas le plus restrictif d'abord** (multiple de 3 ET de 5) :

```c
if (x % 3 == 0 && x % 5 == 0)   printf("FizzBuzz");
else if (x % 3 == 0)            printf("Fizz");
else if (x % 5 == 0)            printf("Buzz");
else                            printf("%d", x);
```

Inverser l'ordre (tester `% 3` avant `% 15`) casserait le résultat pour 15, 30, 45…

## Commandes & outils

### Compiler et tester une forme

```
gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 8-main.c 8-print_square.c -o 8-squares
./8-squares
```

### Visualiser espaces et fins de ligne

Indispensable pour déboguer un dessin (un espace en trop est invisible à l'œil) :

```
./10-triangles | tr ' ' . | cat -e
```

`tr ' ' .` remplace chaque espace par un point, `cat -e` marque la fin de ligne par `$`. On voit alors exactement l'indentation.

### Une fonction de dessin complète

```c
#include "main.h"

/**
 * print_line - draws a straight line of n underscores
 * @n: number of '_' to print
 *
 * Return: void
 */
void print_line(int n)
{
	int i;

	if (n <= 0)
	{
		_putchar('\n');
		return;
	}
	for (i = 0; i < n; i++)
		_putchar('_');
	_putchar('\n');
}
```

## Règles & style (linter)

- **Style Betty** (`betty-style.pl` + `betty-doc.pl`) :

```
betty 8-print_square.c main.h
```

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`, zéro warning.
- **Bibliothèque standard interdite** : seul **`_putchar`** affiche (sauf tâches « standard library allowed » comme FizzBuzz, où `printf` est permis).
- **Variables globales interdites**, **maximum 5 fonctions par fichier**.
- **`main.h`** contient tous les prototypes + celui de `_putchar`, et doit être poussé.
- **Documentation Betty** au-dessus de chaque fonction (`@param`, `Return`).
- Respect strict du **nom de fichier** et du **prototype** imposés.

## En pratique

- **Compter les `_putchar`** limités par l'énoncé (souvent 2 ou 3). Une boucle contenant `_putchar` compte pour un appel écrit.
- **Un espace de trop = échec** : toujours vérifier avec `tr ' ' . | cat -e`.
- **`'\\'` et non `'\'`** pour un backslash : `'\'` seul est une erreur de syntaxe.
- **Traiter `n <= 0` en premier** et sortir immédiatement (`return;`), sinon les boucles produisent une sortie erronée.
- **Attention à l'exemple `print_triangle`** : sans `return` après le `\n` du cas `size <= 0`, le code peut continuer dans la boucle. Structurer proprement le cas limite.
- **FizzBuzz** : ordre des `if` du plus restrictif au plus général ; un espace entre chaque terme, pas après le dernier.
- **Ne pas pousser** les fichiers `X-main.c` ni `_putchar.c` : le correcteur fournit les siens.

## Ressources

- [Nested while loops (YouTube)](https://www.youtube.com/watch?v=Z3iGeQ1gIss)
- [C - Functions (TutorialsPoint)](https://www.tutorialspoint.com/cprogramming/c_functions.htm)
- [Learning to Program in C (Part 06) (YouTube)](https://www.youtube.com/watch?v=qMlnFwYdqIw)
- [What is the purpose of a function prototype? (GeeksforGeeks)](https://www.geeksforgeeks.org/c/c-programming-language/)
- [C - Header Files (TutorialsPoint)](https://www.tutorialspoint.com/cprogramming/c_header_files.htm)
- [_putchar.c (source Holberton)](https://github.com/hs-hq/_putchar.c/blob/master/_putchar.c)
- Références complémentaires : [cppreference — Escape sequences](https://en.cppreference.com/w/c/language/escape), [Fizz buzz (Wikipedia)](https://en.wikipedia.org/wiki/Fizz_buzz)
