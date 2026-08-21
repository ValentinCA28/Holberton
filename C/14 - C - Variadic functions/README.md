# C - Variadic functions

> Holberton · projet #2166 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2166

## Resources

**Read or watch**:

- [stdarg.h](https://en.wikipedia.org/wiki/Stdarg.h) 
- [Variadic Functions](https://sourceware.org/glibc/manual/) 
- [Const Keyword](https://www.youtube.com/watch?v=1W4oyuOdXv8) 

<!-- - [C - Variable Arguments](https://www.tutorialspoint.com/cprogramming/c_variable_arguments.htm) 
- [Functions with Variable Argument Lists in C using va_list](https://www.cprogramming.com/tutorial/c/lesson17.html) -->

**man or help**:

- `stdarg`

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What are variadic functions
- How to use `va_start`, `va_arg` and `va_end` macros
- Why and how to use the `const` type qualifier

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be compiled on Ubuntu 20.04 LTS using `gcc`, using the options `-Wall -Werror -Wextra -pedantic -std=gnu89`
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project is mandatory
- Your code should use the `Betty` style. It will be checked using [betty-style.pl](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) and [betty-doc.pl](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl)
- You are not allowed to use global variables
- No more than 5 functions per file
- The only C standard library functions allowed are `malloc`, `free` and `exit`. Any use of functions like `printf`, `puts`, `calloc`, `realloc` etc... is forbidden
- You are allowed to use the following macros: `va_start`, `va_arg` and `va_end`
- You are allowed to use [_putchar](https://github.com/hs-hq/_putchar.c/blob/master/_putchar.c)
- You don't have to push `_putchar.c`, we will use our file. If you do it won't be taken into account
- In the following examples, the `main.c` files are shown as examples. You can use them to test your functions, but you don't have to push them to your repo (if you do we won't take them into account). We will use our own `main.c` files at compilation. Our `main.c` files might be different from the one shown in the examples
- The prototypes of all your functions and the prototype of the function `_putchar` should be included in your header file called `variadic_functions.h`
- Don't forget to push your header file
- All your header files should be include guarded


---

## Tasks

### 0. Beauty is variable, ugliness is constant

Write a function that returns the sum of all its parameters.

- Prototype: `int sum_them_all(const unsigned int n, ...);`
- If `n == 0`, return `0`

```
julien@ubuntu:~/0x0f. variadic functions$ cat 0-main.c
#include <stdio.h>
#include "variadic_functions.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	int sum;

	sum = sum_them_all(2, 98, 1024);
	printf("%d\n", sum);
	sum = sum_them_all(4, 98, 1024, 402, -1024);
	printf("%d\n", sum);	
	return (0);
}
julien@ubuntu:~/0x0f. variadic functions$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 0-main.c 0-sum_them_all.c -o a
julien@ubuntu:~/0x0f. variadic functions$ ./a 
1122
500
julien@ubuntu:~/0x0f. variadic functions$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `variadic_functions`
-   File: `0-sum_them_all.c`

**💡 Solution — `0-sum_them_all.c`**

```c
#include "variadic_functions.h"
#include <stdarg.h>
#include <stdlib.h>
#include <stdio.h>

/**
 * sum_them_all - Returns the sum of all its parameters.
 * @n: Number of arguments
 * Return: The sum, or 0 if n == 0
 */
int sum_them_all(const unsigned int n, ...)
{

	int sum = 0;
	unsigned int i;
	va_list ptr;

	/* Si aucun paramètre, retourner 0 */
	if (n == 0)
		return (0);
	/* Initialiser la liste d'arguments variadiques */
	va_start(ptr, n);

	/* Parcourir tous les arguments et les additionner */
	for (i = 0; i < n; i++)
	{
		sum += va_arg(ptr, int); /* Récupérer l'argument suivant */
	}
	/* Nettoyer la liste d'arguments */
	va_end(ptr);
	/* Retourner la somme totale */
	return (sum);
}
```
### 1. To be is to be the value of a variable

Write a function that prints numbers, followed by a new line.

- Prototype: `void print_numbers(const char *separator, const unsigned int n, ...);`
- where `separator` is the string to be printed between numbers
- and `n` is the number of integers passed to the function
- You are allowed to use `printf`
- If `separator` is `NULL`, don't print it
- Print a new line at the end of your function

```
julien@ubuntu:~/0x0f. variadic functions$ cat 1-main.c
#include "variadic_functions.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	print_numbers(", ", 4, 0, 98, -1024, 402);
	return (0);
}
julien@ubuntu:~/0x0f. variadic functions$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-main.c 1-print_numbers.c -o b
julien@ubuntu:~/0x0f. variadic functions$ ./b
0, 98, -1024, 402
julien@ubuntu:~/0x0f. variadic functions$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `variadic_functions`
-   File: `1-print_numbers.c`

**💡 Solution — `1-print_numbers.c`**

```c
#include "variadic_functions.h"
#include <stdio.h>
#include <stdlib.h>

/**
 * print_numbers - prints numbers followed by a new line
 * @separator: string to be printed between numbers
 * @n: number of integers passed
 * @...: variable arguments
 */
void print_numbers(const char *separator, const unsigned int n, ...)
{
	va_list args;
	unsigned int i;
	int x;

	/* Initialiser la liste d'arguments */
	va_start(args, n);

	/* Parcourir et afficher tous les nombres */
	for (i = 0; i < n; i++)
	{
		x = va_arg(args, int); /* Récupérer le nombre */
		printf("%d", x); /* Afficher le nombre */
		/* Afficher le séparateur (si non-NULL et pas le dernier) */
		if (separator != NULL && i < n - 1)
		{
			printf("%s", separator);
		}
	}
	/* Afficher un retour à la ligne */
	printf("\n");
	/* Nettoyer la liste d'arguments */
	va_end(args);
}
```
### 2. One woman's constant is another woman's variable

Write a function that prints strings, followed by a new line.

- Prototype: `void print_strings(const char *separator, const unsigned int n, ...);`
- where `separator` is the string to be printed between the strings
- and `n` is the number of strings passed to the function
- You are allowed to use `printf`
- If separator is NULL, don't print it
- If one of the string is NULL, print `(nil)` instead
- Print a new line at the end of your function

```
julien@ubuntu:~/0x0f. Variadic functions$ cat 2-main.c
#include "variadic_functions.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	print_strings(", ", 2, "Jay", "Django");
	return (0);
}
julien@ubuntu:~/0x0f. Variadic functions$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-main.c 2-print_strings.c -o c
julien@ubuntu:~/0x0f. Variadic functions$ ./c 
Jay, Django
julien@ubuntu:~/0x0f. Variadic functions$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `variadic_functions`
-   File: `2-print_strings.c`

**💡 Solution — `2-print_strings.c`**

```c
#include "variadic_functions.h"
#include <stdarg.h>
#include <stdio.h>

/**
 * print_strings - Prints strings, followed by a new line.
 * @separator: The string to be printed between the strings (can be NULL).
 * @n: The number of strings passed to the function.
 * @...: A variable number of string arguments.
 *
 * Description: If separator is NULL, it is not printed.
 *              If one of the strings is NULL, "(nil)" is printed instead.
 *              A new line is printed at the end.
 */
void print_strings(const char *separator, const unsigned int n, ...)
{
	unsigned int i;
	va_list args;

	/* Initialiser la liste d'arguments */
	va_start(args, n);

	/* Parcourir et afficher toutes les chaînes */
	for (i = 0; i < n; i++)
	{
		const char *x = va_arg(args, const char *); /* Récupérer la chaîne */

		/* Si la chaîne est NULL, afficher (nil) */
		if (x == NULL)
		{
			printf("(nil)");
		}
		else
		{
			printf("%s", x); /* Afficher la chaîne */
		}
		/* Afficher le séparateur (si non-NULL et pas le dernier) */
		if (separator != NULL && i < n - 1)
		{
			printf("%s", separator);
		}
	}
	/* Afficher un retour à la ligne */
	printf("\n");
}
```
### 3. To be is a to be the value of a variable

Write a function that prints anything.

- Prototype: `void print_all(const char * const format, ...);`
- where `format` is a list of types of arguments passed to the function
  - `c`: `char`
  - `i`: `integer`
  - `f`: `float`
  - `s`: `char *` (if the string is NULL, print `(nil)` instead
  - any other char should be ignored
  - see example
- You are not allowed to use `for`, `goto`, ternary operator, `else`, `do ... while`
- You can use a maximum of
  - 2 `while` loops
  - 2 `if`
- You can declare a maximum of `9` variables
- You are allowed to use `printf`
- Print a new line at the end of your function

```
julien@ubuntu:~/0x0f. Variadic functions$ cat 3-main.c
#include "variadic_functions.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	print_all("ceis", 'B', 3, "stSchool");
	return (0);
}
julien@ubuntu:~/0x0f. Variadic functions$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 3-main.c 3-print_all.c -o d
julien@ubuntu:~/0x0f. Variadic functions$ ./d 
B, 3, stSchool
julien@ubuntu:~/0x0f. Variadic functions$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `variadic_functions`
-   File: `3-print_all.c`

**💡 Solution — `3-print_all.c`**

```c
#include "variadic_functions.h"
#include <stdarg.h>
#include <stdio.h>

/**
 * print_all - Prints anything based on a format string
 * @format: A string containing format specifiers for the arguments
 *          'c' - prints a char
 *          'i' - prints an integer
 *          'f' - prints a float
 *          's' - prints a string (prints "(nil)" if string is NULL)
 *          Any other character in format is ignored
 *
 * Description: This function takes a variable number of arguments and prints
 *              them according to the format specifiers in the format string.
 *              Arguments are separated by ", " and a newline is printed at
 *              the end.
 *
 * Return: Nothing (void)
 */
void print_all(const char *const format, ...)
{
	va_list args;
	int i = 0;
	char *sep = ""; /* Séparateur (vide au début, ", " après) */

	/* Initialiser la liste d'arguments */
	va_start(args, format);

	/* Parcourir la chaîne de format */
	while (format && format[i])
	{
		/* Si c'est un spécificateur de format valide */
		if (format[i] == 'c' || format[i] == 'i' ||
			format[i] == 'f' || format[i] == 's')
		{
			printf("%s", sep); /* Afficher le séparateur */
			sep = ", "; /* Après le premier, le séparateur devient ", " */
		}
		/* Traiter selon le type de format */
		switch (format[i])
		{
		case 'c': /* Caractère */
			printf("%c", va_arg(args, int));
			break;
		case 'i': /* Entier */
			printf("%d", va_arg(args, int));
			break;
		case 'f': /* Flottant */
			printf("%f", va_arg(args, double));
			break;
		case 's': /* Chaîne */
		{
			char *str = va_arg(args, char *);

			if (!str) /* Si NULL, afficher (nil) */
				str = "(nil)";
			printf("%s", str);
			break;
		}
		}
		i++;
	}
	/* Afficher un retour à la ligne */
	printf("\n");
	/* Nettoyer la liste d'arguments */
	va_end(args);
}
```
### 4. Real programmers can write assembly code in any language #advanced

Write a 64-bit program in assembly that prints `Hello, World`, followed by a new line.

- You are only allowed to use the system call `write` (use `int` or `syscall`, not a call)
- Your program will be compiled using `nasm` and `gcc` (as follows)

```
julien@ubuntu:~/0x0f. Variadic functions$ nasm -f elf64 100-hello_world.asm && gcc -no-pie -std=gnu89 100-hello_world.o -o hello
julien@ubuntu:~/0x0f. Variadic functions$ ./hello 
Hello, World
julien@ubuntu:~/0x0f. Variadic functions$ 
```


`Note:` GCC may display an error because it will soon remove this functionality from its environment. You can try to compile with

```
julien@ubuntu:~/0x0f. Variadic functions$ nasm -f elf64 100-hello_world.asm && ld -s -o 100-hello_world hello.o
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `variadic_functions`
-   File: `100-hello_world.asm`

**⚠️ Solution `100-hello_world.asm` introuvable** _(repo `holbertonschool-low_level_programming`, file-absent — l'exercice a peut-être changé)._

<!-- solution -->
