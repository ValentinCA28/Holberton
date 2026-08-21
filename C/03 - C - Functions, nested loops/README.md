# C - Functions, nested loops

> Holberton · projet #2153 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2153

## Resources

**Read or watch**:

- [Nested while loops](https://www.youtube.com/watch?v=Z3iGeQ1gIss) 
- [C - Functions](https://www.tutorialspoint.com/cprogramming/c_functions.htm) 
- [Learning to Program in C (Part 06)](https://www.youtube.com/watch?v=qMlnFwYdqIw) (*stop at 14:00*)
- [What is a function prototype (read only the "Function prototype paragraph")](https://www.programiz.com/c-programming/c-user-defined-functions#:~:text=A%20function%20prototype%20is%20simply,be%20used%20in%20the%20program.)
- [What is the purpose of a function prototype?](https://www.geeksforgeeks.org/c/c-programming-language/) 
- [C - Header Files](https://www.tutorialspoint.com/cprogramming/c_header_files.htm) (*stop before the "Once-Only Headers" paragraph*)

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What are nested loops and how to use them
- What is a function and how do you use functions
- What is the difference between a declaration and a definition of a function
- What is a prototype
- Scope of variables
- What are the `gcc` flags `-Wall -Werror -pedantic -Wextra -std=gnu89`
- What are header files and how to to use them with `#include`

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be compiled on Ubuntu 20.04 LTS using `gcc`, using the options `-Wall -Werror -Wextra -pedantic -std=gnu89`
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project is mandatory
- Your code should use the `Betty` style. It will be checked using [betty-style.pl](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) and [betty-doc.pl](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl)
- You are not allowed to use global variables
- No more than 5 functions per file
- You are not allowed to use the standard library. Any use of functions like `printf`, `puts`, etc... is forbidden
- You are allowed to use [_putchar](https://github.com/hs-hq/_putchar.c/blob/master/_putchar.c)
- You don't have to push `_putchar.c`, we will use our file. If you do it won't be taken into account
- In the following examples, the `main.c` files are shown as examples. You can use them to test your functions, but you don't have to push them to your repo (if you do we won't take them into account). We will use our own `main.c` files at compilation. Our `main.c` files might be different from the one shown in the examples
- The prototypes of all your functions and the prototype of the function `_putchar` should be included in your header file called `main.h`
- Don't forget to push your header file

## More Info

You do not have to understand the call by reference (address), stack, static variables, recursions or arrays, yet.


---

## Tasks

### 0. _putchar

Write a program that prints `_putchar`, followed by a new line.

- The program should return `0`

```
julien@ubuntu:~/$  gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 0-putchar.c -o 0-putchar
julien@ubuntu:~/$ ./0-putchar 
_putchar
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `0-putchar.c`

**💡 Solution — `0-putchar.c`**

```c
#include "main.h"
/**
	* main - Entry point
	*
	* Description: print _putchar
	* Return: Always 0 (Success)
	*/
int main(void)

{
/* Afficher chaque lettre du mot "_putchar" */
_putchar ('_');
_putchar ('p');
_putchar ('u');
_putchar ('t');
_putchar ('c');
_putchar ('h');
_putchar ('a');
_putchar ('r');
/* Afficher un retour à la ligne */
_putchar ('\n');
return (0);
}
```
### 1. I sometimes suffer from insomnia. And when I can't fall asleep, I play what I call the alphabet game

Write a function that prints the alphabet, in lowercase, followed by a new line.

- Prototype: `void print_alphabet(void);`
- You can only use `_putchar` twice in your code

```
julien@ubuntu:~/$ cat 1-main.c
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	print_alphabet();
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 1-main.c 1-alphabet.c -o 1-alphabet
julien@ubuntu:~/$ ./1-alphabet 
abcdefghijklmnopqrstuvwxyz
julien@ubuntu:~/$
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `1-alphabet.c`

**💡 Solution — `1-alphabet.c`**

```c
#include "main.h"
/**
* print_alphabet - print alphabet in lower cases and return line
* Description
*
* Return: void
*/
void print_alphabet(void)

{
	/* Commencer par 'a' */
	char c = 'a';

	/* Parcourir de 'a' à 'z' */
	while (c <= 'z')

	{
		_putchar(c); /* Afficher la lettre */
		c++; /* Passer à la lettre suivante */
	}
	/* Afficher un retour à la ligne */
	_putchar('\n');
}
```
### 2. 10 x alphabet

Write a function that prints 10 times the alphabet, in lowercase, followed by a new line.

- Prototype: `void print_alphabet_x10(void);`
- You can only use `_putchar` twice in your code

```
julien@ubuntu:~/$ cat 2-main.c
#include "main.h"

/**
 * main - check the code.
 *
 * Return: Always 0.
 */
int main(void)
{
	print_alphabet_x10();
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 2-main.c 2-print_alphabet_x10.c -o 2-alphabet_x10
julien@ubuntu:~/$ ./2-alphabet_x10 
abcdefghijklmnopqrstuvwxyz
abcdefghijklmnopqrstuvwxyz
abcdefghijklmnopqrstuvwxyz
abcdefghijklmnopqrstuvwxyz
abcdefghijklmnopqrstuvwxyz
abcdefghijklmnopqrstuvwxyz
abcdefghijklmnopqrstuvwxyz
abcdefghijklmnopqrstuvwxyz
abcdefghijklmnopqrstuvwxyz
abcdefghijklmnopqrstuvwxyz
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `2-print_alphabet_x10.c`

**💡 Solution — `2-print_alphabet_x10.c`**

```c
#include "main.h"
/**
* print_alphabet_x10 - print alphabet in lower cases 10 times
* return line each time
*
* Return: void
*/
void print_alphabet_x10(void)

{
int x;
char c;

/* Répéter 10 fois */
for (x = 0; x < 10; x++)

{
	/* Afficher l'alphabet de 'a' à 'z' */
	for (c = 'a'; c <= 'z'; c++)
	{
		_putchar(c); /* Afficher chaque lettre */
	}
/* Retour à la ligne après chaque alphabet */
_putchar('\n');
}
}
```
### 3. islower

Write a function that checks for lowercase character. 

- Prototype: `int _islower(int c);`
- Returns `1` if `c` is lowercase
- Returns `0` otherwise

FYI: The standard library provides a similar function: `islower`. Run `man islower` to learn more.

```
julien@ubuntu:~/$ cat 3-main.c 
#include "main.h"

/**
 * main - check the code.
 *
 * Return: Always 0.
 */
int main(void)
{
	int r;
	
	r = _islower('H');
	_putchar(r + '0');
	r = _islower('o');
	_putchar(r + '0');
	r = _islower(108);
	_putchar(r + '0');
	_putchar('\n');
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 3-main.c 3-islower.c -o 3-islower
julien@ubuntu:~/$ ./3-islower 
011
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `3-islower.c`

**💡 Solution — `3-islower.c`**

```c
#include "main.h"
/**
* _islower - checks for lowercase character
* @c: The character to check
*
* Return: 1 if c is lowercase, 0 otherwise
*/
int _islower(int c)

{
/* Vérifier si c est entre 'a' et 'z' */
if (c >= 'a' && c <= 'z')

	return (1); /* C'est une minuscule */

else

	return (0); /* Ce n'est pas une minuscule */

}
```
### 4. isalpha

Write a function that checks for alphabetic character. 

- Prototype: `int _isalpha(int c);`
- Returns `1` if `c` is a letter, lowercase or uppercase
- Returns `0` otherwise

FYI: The standard library provides a similar function: `isalpha`. Run `man isalpha` to learn more.

```
julien@ubuntu:~/$ cat 4-main.c 
#include "main.h"

/**
 * main - check the code.
 *
 * Return: Always 0.
 */
int main(void)
{
	int r;
	
	r = _isalpha('H');
	_putchar(r + '0');
	r = _isalpha('o');
	_putchar(r + '0');
	r = _isalpha(108);
	_putchar(r + '0');
	r = _isalpha(';');
	_putchar(r + '0');
	_putchar('\n');
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 4-main.c 4-isalpha.c -o 4-isalpha
julien@ubuntu:~/$ ./4-isalpha 
1110
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `4-isalpha.c`

**💡 Solution — `4-isalpha.c`**

```c
#include "main.h"
/**
 * _isalpha - Vérifie si le caractère passé est une lettre de l'alphabet
 * @c: Le caractère à vérifier
 *
 * Return: 1 si c est une lettre (majuscule ou minuscule), 0 sinon.
 */
int _isalpha(int c)

{
	/* Vérifier si c'est une minuscule */
	if (c >= 'a' && c <= 'z')
	{
		return (1); /* C'est une lettre minuscule */
	}
	/* Vérifier si c'est une majuscule */
	else if (c >= 'A' && c <= 'Z')
	{
		return (1); /* C'est une lettre majuscule */
	}
	else
	{
		return (0); /* Ce n'est pas une lettre */
	}
}
```
### 5. Sign

Write a function that prints the sign of a number.

- Prototype: `int print_sign(int n);`
- Returns `1` and prints `+` if `n` is greater than zero
- Returns `0` and prints `0` if `n` is zero
- Returns `-1` and prints `-` if `n` is less than zero

```
julien@ubuntu:~/$ cat 5-main.c
#include "main.h"

/**
 * main - check the code.
 *
 * Return: Always 0.
 */
int main(void)
{
	int r;
	
	r = print_sign(98);
	_putchar(',');
	_putchar(' ');
	_putchar(r + '0');
	_putchar('\n');
	r = print_sign(0);
	_putchar(',');
	_putchar(' ');
	_putchar(r + '0');
	_putchar('\n');
	r = print_sign(0xff);
	_putchar(',');
	_putchar(' ');
	_putchar(r + '0');
	_putchar('\n');
	r = print_sign(-1);
	_putchar(',');
	_putchar(' ');
	_putchar(r + '0');
	_putchar('\n');
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 5-main.c 5-sign.c -o 5-sign
julien@ubuntu:~/$ ./5-sign 
+, 1
0, 0
+, 1
-, /
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `5-sign.c`

**💡 Solution — `5-sign.c`**

```c
#include "main.h"
/**
 * print_sign - Affiche le signe d'un nombre
 * @n: Le nombre à vérifier
 *
 * Return: 1 si n est positif, 0 si n est zéro, -1 si n est négatif
 */

int print_sign(int n)

{
	/* Vérifier si n est positif */
	if (n > 0)
	{
		_putchar('+'); /* Afficher le signe plus */
		return (1);
	}
	/* Vérifier si n est zéro */
	else if (n == 0)
	{
		_putchar('0'); /* Afficher zéro */
		return (0);
	}
	/* n est négatif */
	else
	{
		_putchar('-'); /* Afficher le signe moins */
		return (-1);
	}
}
```
### 6. There is no such thing as absolute value in this world. You can only estimate what a thing is worth to you

Write a function that computes the absolute value of an integer.

- Prototype: `int _abs(int);`

FYI: The standard library provides a similar function: `abs`. Run `man abs` to learn more.

```
julien@ubuntu:~/$ cat 6-main.c
#include "main.h"
#include <stdio.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	int r;
	
	r = _abs(-1);
	printf("%d\n", r);
	r = _abs(0);
	printf("%d\n", r);
	r = _abs(1);
	printf("%d\n", r);
	r = _abs(-98);
	printf("%d\n", r);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 6-main.c 6-abs.c -o 6-abs
julien@ubuntu:~/$ ./6-abs 
1
0
1
98
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `6-abs.c`

**💡 Solution — `6-abs.c`**

```c
#include "main.h"
/**
 * _abs - computes the absolute value of an integer
 * @a: The integer to check
 *
 * Return: The absolute value of the integer
 */

int _abs(int a)
{
	/* Si a est négatif, retourner sa valeur positive */
	if (a < 0)
	{
		return (-a); /* Inverser le signe */
	}
	/* Sinon, retourner a tel quel */
	return (a);
}
```
### 7. There are only 3 colors, 10 digits, and 7 notes; it's what we do with them that's important

Write a function that prints the last digit of a number.

- Prototype: `int print_last_digit(int);`
- Returns the value of the last digit

```
julien@ubuntu:~/$ cat 7-main.c
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	int r;

	print_last_digit(98);
	print_last_digit(0);
	r = print_last_digit(-1024);
	_putchar('0' + r);
	_putchar('\n');
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 7-main.c 7-print_last_digit.c -o 7-last_digit
julien@ubuntu:~/$ ./7-last_digit 
8044
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `7-print_last_digit.c`

**💡 Solution — `7-print_last_digit.c`**

```c
#include "main.h"

/**
 * print_last_digit - prints the last digit of a number
 * @n: The number to check
 *
 * Return: The value of the last digit
 */
int print_last_digit(int n)
{
	int last_digit;

	/* Obtenir le dernier chiffre en utilisant le modulo 10 */
	last_digit = n % 10;

	/* Si le dernier chiffre est négatif, le rendre positif */
	if (last_digit < 0)
		last_digit = -last_digit;

	/* Afficher le dernier chiffre en le convertissant en caractère */
	_putchar('0' + last_digit);

	/* Retourner le dernier chiffre */
	return (last_digit);
}
```
### 8. I'm federal agent Jack Bauer, and today is the longest day of my life

Write a function that prints every minute of the day of Jack Bauer, starting from 00:00 to 23:59.

- Prototype: `void jack_bauer(void);`
- You can listen to [this soundtrack](https://www.youtube.com/watch?v=btAfXqgMkPs) while coding :)

```
julien@ubuntu:~/$ cat 8-main.c
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	jack_bauer();
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 8-main.c 8-24_hours.c -o 8-24
julien@ubuntu:~/$ ./8-24 | head
00:00
00:01
00:02
00:03
00:04
00:05
00:06
00:07
00:08
00:09
julien@ubuntu:~/$ ./8-24 | tail
23:50
23:51
23:52
23:53
23:54
23:55
23:56
23:57
23:58
23:59
julien@ubuntu:~/$ ./8-24 | wc -l
1440
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `8-24_hours.c`

**💡 Solution — `8-24_hours.c`**

```c
#include "main.h"
#include <unistd.h>

/**
 * jack_bauer - prints every minute of the day
 *
 * Description: Parcourt les heures de 0 à 23 et les minutes de 0 à 59.
 * Pour chaque couple (heure, minute) il remplit un petit buffer de 6
 * octets avec le format "HH:MM\n" et écrit ce buffer sur la sortie
 * standard en utilisant la fonction système write(2).
 *
 * Return: void
 */
void jack_bauer(void)

{
	char buffer[6]; /* Buffer pour stocker l'heure formatée */
	int a, b;

	/* Parcourir les 24 heures */
	for (a = 0; a < 24; a++)
	{
		/* Parcourir les 60 minutes */
		for (b = 0; b < 60; b++)
		{
			buffer[0] = ('0' + (a / 10)); /* Dizaine de l'heure */
			buffer[1] = ('0' + (a % 10)); /* Unité de l'heure */
			buffer[2] = (':'); /* Séparateur */
			buffer[3] = ('0' + (b / 10)); /* Dizaine des minutes */
			buffer[4] = ('0' + (b % 10)); /* Unité des minutes */
			buffer[5] = ('\n'); /* Retour à la ligne */
			write(1, buffer, 6); /* Écrire le buffer */
		}
	}
}
```
### 9. Learn your times table

Write a function that prints the 9 times table, starting with 0.

- Prototype: `void times_table(void);`
- Format: see example

```
julien@ubuntu:~/$ cat 9-main.c
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	times_table();
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 9-main.c 9-times_table.c -o 9-times_table
ulien@ubuntu:~/$ ./9-times_table | cat -e
0,  0,  0,  0,  0,  0,  0,  0,  0,  0$
0,  1,  2,  3,  4,  5,  6,  7,  8,  9$
0,  2,  4,  6,  8, 10, 12, 14, 16, 18$
0,  3,  6,  9, 12, 15, 18, 21, 24, 27$
0,  4,  8, 12, 16, 20, 24, 28, 32, 36$
0,  5, 10, 15, 20, 25, 30, 35, 40, 45$
0,  6, 12, 18, 24, 30, 36, 42, 48, 54$
0,  7, 14, 21, 28, 35, 42, 49, 56, 63$
0,  8, 16, 24, 32, 40, 48, 56, 64, 72$
0,  9, 18, 27, 36, 45, 54, 63, 72, 81$
julien@ubuntu:~/$ ./9-times_table | tr ' ' . | cat -e
0,..0,..0,..0,..0,..0,..0,..0,..0,..0$
0,..1,..2,..3,..4,..5,..6,..7,..8,..9$
0,..2,..4,..6,..8,.10,.12,.14,.16,.18$
0,..3,..6,..9,.12,.15,.18,.21,.24,.27$
0,..4,..8,.12,.16,.20,.24,.28,.32,.36$
0,..5,.10,.15,.20,.25,.30,.35,.40,.45$
0,..6,.12,.18,.24,.30,.36,.42,.48,.54$
0,..7,.14,.21,.28,.35,.42,.49,.56,.63$
0,..8,.16,.24,.32,.40,.48,.56,.64,.72$
0,..9,.18,.27,.36,.45,.54,.63,.72,.81$
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `9-times_table.c`

**💡 Solution — `9-times_table.c`**

```c
#include "main.h"
#include <unistd.h>
#include <stdio.h>

/**
 * times_table - prints the 9 times table, starting with 0
 *
 * Description: Affiche la table de multiplication de 0 à 9. Pour chaque
 * ligne x (0..9), la fonction parcourt y de 0 à 9 et affiche le produit
 * x * y séparé par des virgules et des espaces, puis termine la ligne
 * par un saut de ligne.
 *
 * Return: void
 */
void times_table(void)
{
    int x;
    int y;
    int produit;
    char buffer[42]; /* Buffer pour stocker la ligne de la table */
    int i = 0;

    /* Parcourir les lignes de 0 à 9 */
    for (x = 0; x <= 9; x++)
    {
        i = 0; /* Réinitialiser l'index du buffer */
        /* Parcourir les colonnes de 0 à 9 */
        for (y = 0; y <= 9; y++)
        {
            produit = x * y; /* Calculer le produit */
            /* Si le produit a 2 chiffres */
            if (produit >= 10)
            {
                buffer[i++] = '0' + (produit / 10); /* Dizaine */
                buffer[i++] = '0' + (produit % 10); /* Unité */
            }
            else
            {
				buffer[i++] = ' '; /* Espace pour alignement */
                buffer[i++] = '0' + produit; /* Unité */
            }
			/* Ajouter virgule et espace sauf pour le dernier élément */
			if (y < 9)
			{
				buffer[i++] = ','; buffer[i++] = ' ';
			}
		}
        _putchar('\n'); /* Retour à la ligne */
        write(1, buffer, i); /* Écrire le buffer */
    }
}
```
### 10. a + b

Write a function that adds two integers and returns the result.

- Prototype: `int add(int, int);`


```
julien@ubuntu:~/$ cat 10-main.c
#include "main.h"
#include <stdio.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	int n;

	n = add(89, 9);
	printf("%d\n", n);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 10-main.c 10-add.c -o 10-add
julien@ubuntu:~/$ ./10-add 
98
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `10-add.c`

**💡 Solution — `10-add.c`**

```c
#include "main.h"
/**
 * add - Add 2 variables
 * @a: first variable
 * @b: second variable
 *
 * Return: sum a + b
 */

int add(int a, int b)
{
	/* Retourner la somme de a et b */
	return (a + b);
}
```
### 11. 98 Battery Street, the OG

Write a function that prints all integers from `n` to `98`, followed by a new line.

- Prototype: `void print_to_98(int n);`
- Numbers must be separated by a comma, followed by a space
- Numbers should be printed in order
- The first printed number should be the number passed to your function
- The last printed number should be `98`
- You are allowed to use the standard library

```
julien@ubuntu:~/$ cat 11-main.c
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	print_to_98(0);
	print_to_98(98);
	print_to_98(111);
	print_to_98(81);
	print_to_98(-10);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 11-main.c 11-print_to_98.c -o 11-98
julien@ubuntu:~/$ ./11-98 
0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98
98
111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101, 100, 99, 98
81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98
-10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `functions_nested_loops`
-   File: `11-print_to_98.c`

**💡 Solution — `11-print_to_98.c`**

```c
#include "main.h"
#include <stdio.h>
/**
 * print_to_98 - prints all natural numbers from n to 98
 * @n: the starting integer
 *
 * Description: This function prints all natural numbers from the input
 * integer n to 98, followed by a new line. If n is less than or equal to 98,
 * it prints in ascending order. If n is greater than 98, it prints in
 * descending order. Numbers are separated by a comma and a space, except
 * for the last number (98).
 */

void print_to_98(int n)
{
	/* Si n est inférieur ou égal à 98, compter en croissant */
	if (n <= 98)
	{
		while (n <= 98)
		{
			printf("%d", n); /* Afficher le nombre */
			{
				/* Ajouter une virgule sauf pour 98 */
				if (n != 98)
					printf(", ");
			}
			n++; /* Incrémenter n */
		}
	}
	/* Si n est supérieur à 98, compter en décroissant */
	else
	{
		while (n >= 98)
		{
			printf("%d", n); /* Afficher le nombre */
			{
				/* Ajouter une virgule sauf pour 98 */
				if (n != 98)
					printf(", ");
			}
			n--; /* Décrémenter n */
		}
	}
	printf("\n"); /* Retour à la ligne final */
}
```

<!-- solution -->
