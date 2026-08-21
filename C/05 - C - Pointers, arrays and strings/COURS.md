# Cours — C - Pointers, arrays and strings

Ce chapitre aborde le concept le plus puissant — et le plus redouté — du C : les **pointeurs**. On apprend à manipuler des adresses mémoire, à modifier une variable depuis une autre fonction, et à comprendre que **tableaux** et **chaînes de caractères** ne sont, au fond, que des zones mémoire parcourues via des pointeurs.

## À retenir

### Qu'est-ce qu'un pointeur

La mémoire d'un programme est une immense suite de cases numérotées ; chaque numéro est une **adresse**. Une variable ordinaire stocke une **valeur** ; un **pointeur** stocke l'**adresse** d'une autre variable.

Analogie : si une variable est une **maison** (elle contient des habitants = la valeur), le pointeur est un **bout de papier où est écrite l'adresse** de cette maison. Avec l'adresse, on peut retrouver la maison et changer ses habitants.

Deux opérateurs indissociables :

- **`&` (adresse de)** : donne l'adresse d'une variable. `&n` = « l'adresse de n ».
- **`*` (déréférencement)** : à la déclaration, marque un pointeur ; à l'usage, accède à la **valeur** pointée. `*p` = « la valeur rangée à l'adresse contenue dans p ».

```c
int n = 402;
int *p;      /* p est un pointeur vers un int */
p = &n;      /* p contient l'adresse de n */
*p = 98;     /* on écrit 98 À l'adresse pointée => n vaut maintenant 98 */
```

`int *p` se lit « `*p` est un int », donc « p est un pointeur vers int ».

### À quoi servent les pointeurs : modifier « à distance »

En C, les arguments sont passés **par copie** (*call by value*). Une fonction qui reçoit `int x` travaille sur une **copie** : modifier `x` ne change rien chez l'appelant. Pour qu'une fonction **modifie réellement** une variable de l'appelant, on lui passe son **adresse** (*call by reference*), et elle écrit via `*` :

```c
void reset_to_98(int *n)
{
	*n = 98;        /* modifie la variable d'origine, pas une copie */
}
/* appel : */ reset_to_98(&n);
```

C'est ainsi qu'on écrit `swap_int` (échanger deux valeurs), impossible sans pointeurs :

```c
void swap_int(int *a, int *b)
{
	int tmp = *a;
	*a = *b;
	*b = tmp;
}
```

### Les tableaux

Un **tableau** est une suite d'éléments **de même type**, contigus en mémoire, accessibles par un **indice** commençant à **0**.

```c
int t[5];        /* 5 int : t[0] à t[4] */
t[0] = 98;
t[4] = -1024;    /* le dernier est à l'indice 4, pas 5 */
```

`t[i]` désigne le `i`-ème élément. Les indices vont de `0` à `taille - 1` : dépasser (écrire `t[5]`) est un **débordement** au comportement indéfini.

### Le lien profond tableau / pointeur

Le nom d'un tableau se « décompose » en un **pointeur vers son premier élément**. Ainsi `t` équivaut à `&t[0]`, et l'on peut écrire indifféremment :

```c
t[i]      /* notation tableau */
*(t + i)  /* notation pointeur : strictement équivalent */
```

C'est pourquoi une fonction reçoit un tableau **en réalité comme un pointeur** : `void print_array(int *a, int n)`. Elle ne connaît **pas** la taille du tableau — d'où le paramètre `n` qui la lui indique.

**Différences clés** entre tableau et pointeur, malgré leur proximité :

| | Tableau `int t[5]` | Pointeur `int *p` |
|---|---|---|
| Mémoire | réserve la place des 5 éléments | réserve seulement une adresse |
| Réassignable | non (`t = ...` interdit) | oui (`p = &n`) |
| `sizeof` | taille totale (ex 20) | taille d'une adresse (ex 8) |

### Les chaînes de caractères (strings)

En C, une **string** n'est pas un type dédié : c'est un **tableau de `char` terminé par le caractère nul `'\0'`** (valeur 0). Ce `'\0'` marque la **fin** de la chaîne ; c'est lui qui permet de savoir où elle s'arrête sans en connaître la longueur d'avance.

```c
char *s = "Hello";   /* en mémoire : 'H' 'e' 'l' 'l' 'o' '\0' */
```

Le motif fondamental pour parcourir une chaîne : **avancer jusqu'au `'\0'`**.

```c
int _strlen(char *s)
{
	int len = 0;

	while (s[len] != '\0')   /* tant qu'on n'a pas atteint la fin */
		len++;
	return (len);
}
```

Ce même motif (`while (s[i])`, car `'\0'` vaut 0 donc « faux ») sert à afficher (`_puts`), inverser (`rev_string`), copier (`_strcpy`), convertir (`_atoi`). **Oublier de copier ou de tester le `'\0'`** est LA source de bugs des chaînes.

### Copier une chaîne : penser au `'\0'`

`_strcpy` copie `src` dans `dest`, **y compris** le `'\0'` final, sinon `dest` ne serait pas une chaîne valide :

```c
char *_strcpy(char *dest, char *src)
{
	int i = 0;

	while (src[i] != '\0')
	{
		dest[i] = src[i];
		i++;
	}
	dest[i] = '\0';   /* NE PAS oublier le terminateur */
	return (dest);
}
```

### La portée (scope)

Rappel : les variables déclarées dans une fonction sont **locales**. Passer un pointeur est justement le moyen de franchir cette frontière de portée pour agir sur une variable extérieure. **Variables globales interdites**.

## Commandes & outils

### Compiler et exécuter

```
gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-main.c 1-swap.c -o 1-swap
./1-swap
```

### Un `main.h` typique

```c
#ifndef MAIN_H
#define MAIN_H

int _putchar(char c);
void reset_to_98(int *n);
void swap_int(int *a, int *b);
int _strlen(char *s);
char *_strcpy(char *dest, char *src);

#endif /* MAIN_H */
```

### Le flag anti-overflow pour `_atoi`

La tâche `_atoi` est compilée avec un flag supplémentaire qui fait **planter** le programme en cas de débordement d'entier signé :

```
gcc -Wall -pedantic -Werror -Wextra -std=gnu89 -fsanitize=signed-integer-overflow 100-main.c 100-atoi.c -o 100-atoi
```

D'où l'usage d'un `unsigned int` intermédiaire pour accumuler la valeur sans déclencher le sanitizer.

## Règles & style (linter)

- **Style Betty** (`betty-style.pl` + `betty-doc.pl`) :

```
betty 2-strlen.c main.h
```

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`, zéro warning.
- **Bibliothèque standard interdite** : seul **`_putchar`** pour afficher (sauf tâches autorisant `printf`, comme `print_array`).
- **Variables globales interdites**, **maximum 5 fonctions par fichier**.
- **`main.h`** contient tous les prototypes (+ `_putchar`) et doit être poussé.
- **Documentation Betty** au-dessus de chaque fonction : ligne `@param:` par paramètre, ligne `Return:`.
- Contraintes spécifiques `_atoi` : **pas de `long`**, **pas de nouveau tableau**, pas de valeurs « hard-codées ».

## En pratique

- **`*` a deux rôles** : à la déclaration (`int *p`) il crée un pointeur ; dans le code (`*p`) il accède à la valeur. Ne pas confondre avec la multiplication.
- **Déréférencer un pointeur non initialisé** = crash (segmentation fault). Toujours faire pointer vers une variable valide avant `*p = ...`.
- **Passer `&variable`** à une fonction qui attend un pointeur, pas `variable`.
- **Le `'\0'` est invisible mais capital** : une chaîne sans terminateur fait boucler `_strlen` à l'infini ou déborder. Toujours l'ajouter dans `_strcpy`.
- **Indices de 0 à n-1** : le dernier élément d'un tableau de taille `n` est `t[n-1]`.
- **`rev_string` modifie en place** : on échange `s[i]` et `s[len-1-i]` jusqu'au milieu (`i < len/2`).
- **`puts_half`** : début de la seconde moitié à l'indice `(len + 1) / 2` (gère correctement les longueurs paires et impaires).
- **`_atoi`** : gérer plusieurs signes successifs (chaque `-` inverse le signe), ignorer les caractères avant le nombre, s'arrêter au premier non-chiffre **après** avoir commencé à lire des chiffres.

## Ressources

- [C - Arrays (TutorialsPoint)](https://www.tutorialspoint.com/cprogramming/c_arrays.htm)
- [C - Pointers (TutorialsPoint)](https://www.tutorialspoint.com/cprogramming/c_pointers.htm)
- [C - Strings (TutorialsPoint)](https://www.tutorialspoint.com/cprogramming/c_strings.htm)
- [Memory Layout of C program (aticleworld)](https://aticleworld.com/memory-layout-of-c-program/)
- [_putchar.c (source Holberton)](https://github.com/hs-hq/_putchar.c/blob/master/_putchar.c)
- Références complémentaires : `man strlen`, `man strcpy`, `man atoi`, [cppreference — Pointers](https://en.cppreference.com/w/c/language/pointer), [Beej's Guide to C — Pointers](https://beej.us/guide/bgc/html/split/pointers.html)
