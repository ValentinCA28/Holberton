# Cours — C - Variables, if, else, while

Ce chapitre introduit les briques de tout programme : **stocker** des données dans des variables, les **combiner** avec des opérateurs, **prendre des décisions** avec `if`/`else`, et **répéter** des actions avec la boucle `while`.

## À retenir

### Les variables et leurs types

Une **variable** est une boîte nommée en mémoire qui contient une valeur d'un **type** donné. En C, il faut **déclarer** la variable (annoncer son type et son nom) avant de l'utiliser. Trois types au programme ici :

| Type | Contient | Exemple | Format `printf` |
|------|----------|---------|-----------------|
| `char` | un caractère (en réalité un petit entier, 1 octet) | `'A'`, `'z'`, `'\n'` | `%c` (caractère) ou `%d` (code) |
| `int` | un entier signé (positif ou négatif) | `42`, `-7` | `%d` |
| `unsigned int` | un entier **non signé** (≥ 0 uniquement) | `42u` | `%u` |

Le mot `unsigned` retire le signe : au lieu d'aller de `-2 milliards` à `+2 milliards`, un `unsigned int` va de `0` à `~4 milliards`. On l'utilise quand une valeur ne peut jamais être négative (un compteur, une taille).

**Déclaration puis affectation** :

```c
int age;        /* déclaration */
age = 25;       /* affectation avec l'opérateur = */
int n = 25;     /* les deux en une ligne */
```

### L'ASCII : les caractères sont des nombres

Chaque `char` est en fait un **entier** correspondant à un code de la table **ASCII**. `'A'` vaut `65`, `'a'` vaut `97`, `'0'` (le caractère zéro) vaut `48`. Conséquences puissantes :

- Les lettres se suivent : `'a'`, `'b'`, ..., `'z'` sont les codes `97` à `122`. On peut donc **boucler** de `'a'` à `'z'`.
- **Convertir un chiffre en caractère** : `putchar(n + '0')`. Si `n = 5`, `5 + 48 = 53` = le caractère `'5'`. C'est l'astuce clé quand `printf` est interdit et qu'on ne peut utiliser que `putchar`.
- Passer de minuscule à majuscule : différence de 32 entre `'a'` (97) et `'A'` (65).

### Les opérateurs arithmétiques

`+`, `-`, `*`, `/`, et le **modulo `%`** (reste de la division entière). Deux pièges essentiels :

- **La division entière tronque** : `7 / 2` vaut `3` (pas `3.5`), car deux `int` donnent un `int`.
- **Le modulo donne le reste** : `7 % 2` vaut `1`, `10 % 10` vaut `0`. Pour obtenir le **dernier chiffre** d'un nombre : `n % 10`. Pour obtenir sa **dizaine** : `n / 10`. Ces deux opérations reviennent constamment.

### Vrai et faux en C

Le C n'a pas de type booléen dédié (en gnu89). La règle est simple : **`0` est faux, toute autre valeur est vraie**. `1`, `-5`, `42` sont tous « vrais ».

### Opérateurs relationnels et logiques

Les **relationnels** comparent et produisent `1` (vrai) ou `0` (faux) :

`==` (égal), `!=` (différent), `<`, `>`, `<=`, `>=`.

Piège classique : **`==` compare, `=` affecte**. `if (n = 5)` affecte 5 à n (toujours vrai) au lieu de tester.

Les **logiques (booléens)** combinent des conditions :

- `&&` (ET) : vrai si **les deux** côtés sont vrais.
- `||` (OU) : vrai si **au moins un** côté est vrai.
- `!` (NON) : inverse la valeur.

Exemple : `if (c != 'e' && c != 'q')` = « si c n'est ni e ni q ».

### Les décisions : `if` / `else if` / `else`

`if` exécute un bloc **si** une condition est vraie ; `else` fournit l'alternative ; `else if` enchaîne plusieurs cas :

```c
if (n > 0)
	printf("%d is positive\n", n);
else if (n == 0)
	printf("%d is zero\n", n);
else
	printf("%d is negative\n", n);
```

Les cas sont testés **dans l'ordre** ; dès qu'un est vrai, les autres sont ignorés.

### La boucle `while`

`while` répète un bloc **tant que** sa condition reste vraie :

```c
int i = 0;
while (i < 5)      /* condition testée AVANT chaque tour */
{
	putchar(i + '0');
	i++;           /* on progresse vers la sortie */
}
```

Trois ingrédients indispensables : **initialiser** le compteur (`i = 0`), **tester** (`i < 5`), et **modifier** le compteur dans la boucle (`i++`). Oublier le dernier crée une **boucle infinie**. `i++` est le raccourci de `i = i + 1`.

> Note : `for`, `do...while`, `scanf`, `getchar` ne sont **pas** au programme de ce chapitre. On travaille uniquement avec `while`.

### `-m32` et `-m64`

Ces flags gcc demandent de compiler en **32 bits** ou **64 bits**, ce qui change la taille de certains types (voir chapitre précédent) et le jeu d'instructions cible.

## Commandes & outils

### Compiler et exécuter

```
gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-print_alphabet.c -o 2-print_alphabet
./2-print_alphabet
```

### Afficher l'alphabet avec `putchar` seulement

Motif fondamental du chapitre (`putchar` utilisé exactement deux fois : dans la boucle + le `\n`) :

```c
#include <stdio.h>

int main(void)
{
	char c;

	c = 'a';
	while (c <= 'z')
	{
		putchar(c);
		c++;
	}
	putchar('\n');
	return (0);
}
```

### Afficher un entier chiffre par chiffre sans `char`

```c
int n = 0;
while (n < 10)
{
	putchar(n + '0');   /* convertit 0..9 en '0'..'9' */
	n++;
}
putchar('\n');
```

### Inspecter la sortie invisible

```
./prog | cat -e      # matérialise les fins de ligne ($) et espaces
./prog | grep [eq]   # vérifie qu'aucun e ni q n'est affiché
```

## Règles & style (linter)

- **Style Betty** obligatoire, vérifié par `betty-style.pl` et `betty-doc.pl` :

```
betty 0-positive_or_negative.c
```

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`, zéro warning (`-Werror`).
- **En-tête de fonction obligatoire** au-dessus de `main`, avec `Description` et `Return`.
- **Déclarer les variables en début de bloc** (contrainte `gnu89`), pas au milieu du code.
- **Commentaires `/* ... */`** uniquement, jamais `//`.
- `system` **interdit**.
- **Contraintes par tâche** à lire attentivement : nombre maximal d'appels à `putchar` (souvent 2, 3 ou 4), interdiction d'utiliser `printf`/`puts`, interdiction du type `char`, obligation de tout mettre dans `main`.
- **Fichier terminé par une ligne vide**.

## En pratique

- **Compter les `putchar`** : quand l'énoncé dit « au maximum 2 fois », cela vise le nombre d'appels **écrits dans le code source**, pas le nombre d'exécutions. Une boucle contenant `putchar(c)` compte pour un.
- **Piège `/` vs `%`** : pour le dernier chiffre, c'est `% 10` ; pour la dizaine, `/ 10`.
- **Dernier chiffre d'un négatif** : `-7 % 10` vaut `-7` en C. Les sorties attendues gardent parfois ce signe (bien lire l'exemple).
- **Boucle infinie** : toujours vérifier que le compteur évolue vers la condition de sortie.
- **`=` au lieu de `==`** dans un `if` : bug silencieux très courant. `-Wall` aide parfois à le détecter.
- **Ne pas toucher au code `rand`/`srand`** fourni dans certaines tâches : on complète seulement la logique demandée.
- **Reproduire l'espacement exact** (`, ` virgule + espace) dans les combinaisons.

## Ressources

- [Everything you need to know to start with C (PDF Holberton)](https://s3.eu-west-3.amazonaws.com/hbtn.intranet/uploads/misc/2023/10/6cc7d824b12e60d8a83955cd03bcf333b248a66b.pdf)
- [Keywords and identifiers](https://publications.gbdirect.co.uk//c_book/chapter2/keywords_and_identifiers.html)
- [Integer types](https://publications.gbdirect.co.uk//c_book/chapter2/integral_types.html)
- [Arithmetic Operators in C](https://www.tutorialspoint.com/cprogramming/c_arithmetic_operators.htm)
- [If statements in C](https://www.cprogramming.com/tutorial/c/lesson2.html)
- [if...else statement](https://www.tutorialspoint.com/cprogramming/if_else_statement_in_c.htm)
- [Relational operators](https://www.tutorialspoint.com/cprogramming/c_relational_operators.htm)
- [Logical operators](https://www.tutorialspoint.com/cprogramming/c_logical_operators.htm)
- [while loop in C](https://www.tutorialspoint.com/cprogramming/c_while_loop.htm)
- Référence complémentaire : `man ascii` (table des codes), [Table ASCII (asciitable.com)](https://www.asciitable.com/), [cppreference — while](https://en.cppreference.com/w/c/language/while)
