# C - More functions, more nested loops

> Holberton · projet #2154 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2154

## Resources

**Read or watch**:

- [Nested while loops](https://www.youtube.com/watch?v=Z3iGeQ1gIss) 
- [C - Functions](https://www.tutorialspoint.com/cprogramming/c_functions.htm) 
- [Learning to Program in C (Part 06)](https://www.youtube.com/watch?v=qMlnFwYdqIw) (*stop at 14:00*)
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

### 0. isupper

Write a function that checks for uppercase character.

- Prototype: `int _isupper(int c);`
- Returns `1` if `c` is uppercase
- Returns `0` otherwise

FYI: The standard library provides a similar function: `isupper`. Run `man isupper` to learn more.

```
julien@ubuntu:~/$ cat 0-main.c
#include "main.h"
#include <stdio.h>

/**
 * main - check the code.
 *
 * Return: Always 0.
 */
int main(void)
{
	char c;

	c = 'A';
	printf("%c: %d\n", c, _isupper(c));
	c = 'a';
	printf("%c: %d\n", c, _isupper(c));
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 0-main.c 0-isupper.c -o 0-isuper
julien@ubuntu:~/$ ./0-isuper 
A: 1
a: 0
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `more_functions_nested_loops`
-   File: `0-isupper.c`

**💡 Solution — `0-isupper.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * _isupper - Checks if a character is uppercase
 * @c: The character to check
 *
 * Return: 1 if c is uppercase, 0 otherwise
 */
int _isupper(int c)
{
	/* Vérifier si c est une lettre majuscule */
	if (c >= 'A' && c <= 'Z')
		return (1); /* C'est une majuscule */
	else
		return (0); /* Ce n'est pas une majuscule */
}
```
### 1. isdigit

Write a function that checks for a digit (`0` through `9`).

- Prototype: `int _isdigit(int c);`
- Returns `1` if `c` is a digit
- Returns `0` otherwise

FYI: The standard library provides a similar function: isdigit. Run man isdigit to learn more.

```
julien@ubuntu:~/$ cat 1-main.c 
#include "main.h"
#include <stdio.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	char c;

	c = '0';
	printf("%c: %d\n", c, _isdigit(c));
	c = 'a';
	printf("%c: %d\n", c, _isdigit(c));
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-main.c 1-isdigit.c -o 1-isdigit
julien@ubuntu:~/$ ./1-isdigit 
0: 1
a: 0
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `more_functions_nested_loops`
-   File: `1-isdigit.c`

**💡 Solution — `1-isdigit.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * _isdigit - Checks if a character is a digit (0-9)
 * @c: The character to check
 *
 * Return: 1 if c is a digit, 0 otherwise
 */
int _isdigit(int c)
{
	/* Vérifier si c est un chiffre de 0 à 9 */
	if (c >= '0' && c <= '9')
		return (1); /* C'est un chiffre */
	else
		return (0); /* Ce n'est pas un chiffre */
}
```
### 2. Collaboration is multiplication

Write a function that multiplies two integers.

- Prototype: `int mul(int a, int b);`

```
julien@ubuntu:~/$ cat 2-main.c
#include "main.h"
#include <stdio.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	printf("%d\n", mul(98, 1024));
	printf("%d\n", mul(-402, 4096));
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-main.c 2-mul.c -o 2-mul
julien@ubuntu:~/$ ./2-mul 
100352
-1646592
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `more_functions_nested_loops`
-   File: `2-mul.c`

**💡 Solution — `2-mul.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * mul - Multiplies two integers
 * @a: First integer
 * @b: Second integer
 *
 * Return: The product of a and b
 */
int mul(int a, int b)

{
	/* Retourner le produit de a et b */
	return (a * b);
}
```
### 3. The numbers speak for themselves

Write a function that prints the numbers, from `0` to `9`, followed by a new line.

- Prototype: `void print_numbers(void);`
- You can only use `_putchar` twice in your code

```
julien@ubuntu:~/$ cat 3-main.c 
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	print_numbers();
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 3-main.c 3-print_numbers.c -o 3-print_numbers
julien@ubuntu:~/$ ./3-print_numbers | cat -e
0123456789$
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `more_functions_nested_loops`
-   File: `3-print_numbers.c`

**💡 Solution — `3-print_numbers.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * print_numbers - Prints numbers from 0 to 9 followed by a new line
 *
 * Description: Uses _putchar to print each digit from 0 to 9
 * Return: void
 */
void print_numbers(void)
{
	int c;

	/* Afficher les chiffres de 0 à 9 */
	for (c = '0'; c <= '9'; c++)
	{
		_putchar(c);
	}
	/* Retour à la ligne */
	_putchar('\n');
}
```
### 4. I believe in numbers and signs

Write a function that prints the numbers, from `0` to `9`, followed by a new line.

- Prototype: `void print_most_numbers(void);`
- Do not print `2` and `4`
- You can only use `_putchar` twice in your code

```
julien@ubuntu:~/$ cat 4-main.c
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	print_most_numbers();
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 4-main.c 4-print_most_numbers.c -o 4-print_most_numbers
julien@ubuntu:~/$ ./4-print_most_numbers 
01356789
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `more_functions_nested_loops`
-   File: `4-print_most_numbers.c`

**💡 Solution — `4-print_most_numbers.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * print_most_numbers - Prints numbers from 0 to 9 (excluding 2 and 4)
 *
 * Description: Prints all single digits except 2 and 4,
 * followed by a new line, using _putchar
 * Return: void
 */
void print_most_numbers(void)
{
	int c;

	c = '0';

	/* Parcourir les chiffres de 0 à 9 */
	while (c <= '9')
	{
		/* Afficher uniquement si ce n'est ni 2 ni 4 */
		if (c != '2' && c != '4')
			_putchar(c);
		c++;
	}
	/* Retour à la ligne */
	_putchar('\n');
}
```
### 5. Numbers constitute the only universal language

Write a function that prints 10 times the numbers, from `0` to `14`, followed by a new line.

- Prototype: `void more_numbers(void);`
- You can only use `_putchar` three times in your code

```
julien@ubuntu:~/$ cat 5-main.c
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	more_numbers();
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 5-main.c 5-more_numbers.c -o 5-more_numbers
julien@ubuntu:~/$ ./5-more_numbers 
01234567891011121314
01234567891011121314
01234567891011121314
01234567891011121314
01234567891011121314
01234567891011121314
01234567891011121314
01234567891011121314
01234567891011121314
01234567891011121314
julien@ubuntu:~/
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `more_functions_nested_loops`
-   File: `5-more_numbers.c`

**💡 Solution — `5-more_numbers.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * more_numbers - Prints numbers from 0 to 14, ten times
 *
 * Description: Uses nested loops to print numbers 0-14
 * on ten separate lines. For numbers above 9, prints
 * both digits using _putchar
 * Return: void
 */
void more_numbers(void)
{
	int x, c;

	/* Répéter 10 fois */
	for (x = 0; x < 10; x++)
	{
		/* Afficher les nombres de 0 à 14 */
		for (c = 0; c <= 14; c++)
		{
			/* Si le nombre a 2 chiffres, afficher la dizaine */
			if (c >= 10)
				_putchar('0' + (c / 10));
			/* Afficher l'unité */
			_putchar('0' + (c % 10));
		}
		/* Retour à la ligne après chaque série */
		_putchar('\n');
	}
}
```
### 6. The shortest distance between two points is a straight line

Write a function that draws a straight line in the terminal.

- Prototype: `void print_line(int n);`
- You can only use `_putchar` function to print
- Where `n` is the number of times the character `_` should be printed
- The line should end with a `\n`
- If `n` is `0` or less, the function should only print `\n`

```
julien@ubuntu:~/$ cat 6-main.c
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	print_line(0);
	print_line(2);
	print_line(10);
	print_line(-4);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 6-main.c 6-print_line.c -o 6-lines
julien@ubuntu:~/$ ./6-lines | cat -e
$
__$
__________$
$
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `more_functions_nested_loops`
-   File: `6-print_line.c`

**💡 Solution — `6-print_line.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * print_line - Draws a straight line in the terminal
 * @n: Number of times the character '_' should be printed
 *
 * Description: If n is 0 or less, only prints a newline.
 * Otherwise, prints n underscores followed by a newline.
 * Return: void
 */
void print_line(int n)
{
	int i;

	/* Si n est négatif ou zéro, afficher seulement un retour à la ligne */
	if (n <= 0)
	{
		_putchar('\n');
		return;
	}

	/* Afficher n caractères underscore */
	for (i = 0; i < n; i++)
		_putchar('_');
	/* Retour à la ligne */
	_putchar('\n');
}
```
### 7. I feel like I am diagonally parked in a parallel universe

Write a function that draws a diagonal line on the terminal.

- Prototype: `void print_diagonal(int n);`
- You can only use `_putchar` function to print
- Where `n` is the number of times the character `\` should be printed
- The diagonal should end with a `\n`
- If `n` is `0` or less, the function should only print a `\n`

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
	print_diagonal(0);
	print_diagonal(2);
	print_diagonal(10);
	print_diagonal(-4);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 7-main.c 7-print_diagonal.c -o 7-diagonals
julien@ubuntu:~/$ ./7-diagonals | cat -e
$
\$
 \$
\$
 \$
  \$
   \$
    \$
     \$
      \$
       \$
        \$
         \$
$
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `more_functions_nested_loops`
-   File: `7-print_diagonal.c`

**💡 Solution — `7-print_diagonal.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * print_diagonal - Draws a diagonal line in the terminal
 * @n: Number of times the character \ should be printed
 *
 * Description: Prints a diagonal line using backslash characters.
 * Each line is indented with spaces based on its position.
 * If n is 0 or less, only prints a newline.
 * Return: void
 */
void print_diagonal(int n)
{
	int x;
	int y;

	/* Si n est négatif ou zéro, afficher seulement un retour à la ligne */
	if (n <= 0)
	{
		_putchar('\n');
		return;
	}
	/* Parcourir n lignes */
	for (x = 0; x < n; x++)
	{
		/* Afficher x espaces avant le backslash */
		for (y = 0; y < x; y++)
		{
			_putchar(' ');
		}

		/* Afficher le backslash */
		_putchar('\\');
		/* Retour à la ligne */
		_putchar('\n');
	}
}
```
### 8. You are so much sunshine in every square inch

Write a function that prints a square, followed by a new line.

- Prototype: `void print_square(int size);`
- You can only use `_putchar` function to print
- Where `size` is the size of the square
- If `size` is `0` or less, the function should print only a new line
- Use the character `#` to print the square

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
	print_square(2);
	print_square(10);
	print_square(0);
	return (0);
}

julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 8-main.c 8-print_square.c -o 8-squares
julien@ubuntu:~/$ ./8-squares 
##
##
##########
##########
##########
##########
##########
##########
##########
##########
##########
##########

julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `more_functions_nested_loops`
-   File: `8-print_square.c`

**💡 Solution — `8-print_square.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * print_square - Prints a square using the character #
 * @size: The size of the square (both width and height)
 *
 * Description: Uses nested loops to print a square of '#' characters.
 * If size is 0 or negative, only prints a newline.
 * Return: void
 */
void print_square(int size)
{
	int x;
	int y;

	/* Si size est négatif ou zéro, afficher seulement un retour à la ligne */
	if (size <= 0)
	{
		_putchar('\n');
		return;
	}

	/* Parcourir les lignes */
	for (x = 0; x < size; x++)
	{
		/* Afficher size caractères # par ligne */
		for (y = 0; y < size; y++)
		{
			_putchar('#');
		}
		/* Retour à la ligne après chaque ligne */
		_putchar('\n');
	}
}
```
### 9. Fizz-Buzz

The "Fizz-Buzz test" is an interview question designed to help filter out the 99.5% of programming job candidates who can't seem to program their way out of a wet paper bag.

Write a program that prints the numbers from `1` to `100`, followed by a new line. But for multiples of three print `Fizz` instead of the number and for the multiples of five print `Buzz`. For numbers which are multiples of both three and five print `FizzBuzz`.

- Each number or word should be separated by a space
- You are allowed to use the standard library

```
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 9-fizz_buzz.c -o 9-fizz_buzz
julien@ubuntu:~/$ ./9-fizz_buzz 
1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz 16 17 Fizz 19 Buzz Fizz 22 23 Fizz Buzz 26 Fizz 28 29 FizzBuzz 31 32 Fizz 34 Buzz Fizz 37 38 Fizz Buzz 41 Fizz 43 44 FizzBuzz 46 47 Fizz 49 Buzz Fizz 52 53 Fizz Buzz 56 Fizz 58 59 FizzBuzz 61 62 Fizz 64 Buzz Fizz 67 68 Fizz Buzz 71 Fizz 73 74 FizzBuzz 76 77 Fizz 79 Buzz Fizz 82 83 Fizz Buzz 86 Fizz 88 89 FizzBuzz 91 92 Fizz 94 Buzz Fizz 97 98 Fizz Buzz
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `more_functions_nested_loops`
-   File: `9-fizz_buzz.c`

**💡 Solution — `9-fizz_buzz.c`**

```c
#include <stdio.h>

/**
 * main - Prints numbers 1 to 100 following Fizz-Buzz rules
 *
 * Description: For multiples of 3, prints Fizz instead of the number
 * For multiples of 5, prints Buzz instead of the number
 * For multiples of both 3 and 5, prints FizzBuzz
 * Each number or word is separated by a space
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	int x;

	/* Parcourir les nombres de 1 à 100 */
	for (x = 1; x <= 100; x++)
	{
		/* Si multiple de 3 et de 5, afficher FizzBuzz */
		if (x % 3 == 0 && x % 5 == 0)
		{
			printf("FizzBuzz");
		}
		/* Si multiple de 3, afficher Fizz */
		else if (x % 3 == 0)
		{
			printf("Fizz");
		}
		/* Si multiple de 5, afficher Buzz */
		else if (x % 5 == 0)
		{
			printf("Buzz");
		}
		/* Sinon, afficher le nombre */
		else
		{
			printf("%d", x);
		}

		/* Ajouter un espace sauf pour le dernier nombre */
		if (x < 100)
			printf(" ");
	}
	printf("\n");
	return (0);
}
```
### 10. Triangles

Write a function that prints a triangle, followed by a new line.

- Prototype: `void print_triangle(int size);`
- You can only use `_putchar` function to print
- Where `size` is the size of the triangle
- If `size` is `0` or less, the function should print only a new line
- Use the character `#` to print the triangle

```
julien@ubuntu:~/$ cat 10-main.c 
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	print_triangle(2);
	print_triangle(10);
	print_triangle(1);
	print_triangle(0);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 10-main.c 10-print_triangle.c -o 10-triangles
julien@ubuntu:~/$ ./10-triangles 
 #
##
         #
        ##
       ###
      ####
     #####
    ######
   #######
  ########
 #########
##########
#

julien@ubuntu:~/$ ./10-triangles | tr ' ' . | cat -e
.#$
##$
.........#$
........##$
.......###$
......####$
.....#####$
....######$
...#######$
..########$
.#########$
##########$
#$
$
julien@ubuntu:~/$
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `more_functions_nested_loops`
-   File: `10-print_triangle.c`

**💡 Solution — `10-print_triangle.c`**

```c
/**
 * print_triangle - Prints a triangle using the character #
 * @size: The size of the triangle (number of lines)
 *
 * Description: This function prints a right-aligned triangle made of '#'
 * characters. The triangle's height and base width are equal to size.
 * If size is 0 or negative, only prints a newline.
 * Each line contains (size - line_number) spaces followed by line_number '#'s.
 */
#include "main.h"
#include <stdio.h>

void print_triangle(int size)
{
	int x;
	int y;
	int z;

	/* Si size est négatif ou zéro, afficher seulement un retour à la ligne */
	if (size <= 0)
	{
		_putchar('\n');
	}
	/* Parcourir les lignes du triangle */
	for (x = 1; x <= size; x++)
	{
		/* Afficher les espaces pour aligner à droite */
		for (z = 0; z < size - x; z++)
		{
			_putchar(' ');
		}
		/* Afficher les # pour cette ligne */
		for (y = 0; y < x; y++)
		{
			_putchar('#');
		}
		/* Retour à la ligne */
		_putchar('\n');
	}
}
```

<!-- solution -->
