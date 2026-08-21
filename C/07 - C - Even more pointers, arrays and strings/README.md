# C - Even more pointers, arrays and strings

> Holberton · projet #2157 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2157

![Pointers](assets/58fe6b229144b7fe5ebe88afe9ff5cabe2dd0863e1e79b2d02b4103c30b465dd.jpg)

## Resources

**Read or watch**:

- [C - Pointer to Pointer](https://www.tutorialspoint.com/cprogramming/c_pointer_to_pointer.htm) 
- [C – Pointer to Pointer with example](https://beginnersbook.com/2014/01/c-pointer-to-pointer/) 
- [Multi-dimensional Arrays in C](https://www.tutorialspoint.com/cprogramming/c_multi_dimensional_arrays.htm) 
- [Two dimensional (2D) arrays in C programming with example](https://web.archive.org/sry) 

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What are pointers to pointers and how to use them
- What are multidimensional arrays and how to use them
- What are the most common C standard library functions to manipulate strings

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

You do not need to learn about pointers to functions, arrays of structures, `malloc` and `free` - yet.


---

## Tasks

### 0. memset

Write a function that fills memory with a constant byte.

- Prototype: `char *_memset(char *s, char b, unsigned int n);`
- The `_memset()` function fills the first `n` bytes of the memory area pointed to by `s` with the constant byte `b`
- Returns a pointer to the memory area `s`

FYI: The standard library provides a similar function: `memset`. Run `man memset` to learn more.

```
julien@ubuntu:~/$ cat 0-main.c
#include "main.h"
#include <stdio.h>

/**
 * simple_print_buffer - prints buffer in hexa
 * @buffer: the address of memory to print
 * @size: the size of the memory to print
 *
 * Return: Nothing.
 */
void simple_print_buffer(char *buffer, unsigned int size)
{
        unsigned int i;

        i = 0;
        while (i < size)
        {
                if (i % 10)
                {
                        printf(" ");
                }
                if (!(i % 10) && i)
                {
                        printf("\n");
                }
                printf("0x%02x", buffer[i]);
                i++;
        }
        printf("\n");
}

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	char buffer[98] = {0x00};

	simple_print_buffer(buffer, 98);
	_memset(buffer, 0x01, 95);
	printf("-------------------------------------------------\n");
	simple_print_buffer(buffer, 98);	
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 0-main.c 0-memset.c -o 0-memset
julien@ubuntu:~/$ ./0-memset 
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
-------------------------------------------------
0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01
0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01
0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01
0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01
0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01
0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01
0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01
0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01
0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01 0x01
0x01 0x01 0x01 0x01 0x01 0x00 0x00 0x00
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `0-memset.c`

**💡 Solution — `0-memset.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * _memset - Fills the first n bytes of the memory area
 *           pointed to by @s with the constant byte @b.
 *
 * @s: A pointer to the memory area to be filled.

 *
 * Return: A pointer to the memory area @s.
 */
char *_memset(char *s, char b, unsigned int n)

{
	unsigned int i;

	/* Remplir les n premiers octets avec le caractère b */
	for (i = 0 ; i < n ; i++)
	{
		s[i] = b; /* Affecter b à chaque octet */
	}
	/* Retourner le pointeur vers la zone mémoire */
	return (s);
}
```
### 1. memcpy

Write a function that copies memory area.

- Prototype: `char *_memcpy(char *dest, char *src, unsigned int n);`
- The `_memcpy()`  function  copies `n` bytes from memory area `src` to memory area `dest`
- Returns a pointer to `dest`

FYI: The standard library provides a similar function: `memcpy`. Run `man memcpy` to learn more.

```
julien@ubuntu:~/$ cat 1-main.c
#include "main.h"
#include <stdio.h>

/**
 * simple_print_buffer - prints buffer in hexa
 * @buffer: the address of memory to print
 * @size: the size of the memory to print
 *
 * Return: Nothing.
 */
void simple_print_buffer(char *buffer, unsigned int size)
{
	unsigned int i;

	i = 0;
	while (i < size)
	{
		if (i % 10)
		{
			printf(" ");
		}
		if (!(i % 10) && i)
		{
			printf("\n");
		}
		printf("0x%02x", buffer[i]);
		i++;
	}
	printf("\n");
}

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	char buffer[98] = {0};
	char buffer2[98] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14};

	simple_print_buffer(buffer, 98);
	_memcpy(buffer + 50, buffer2, 10);
	printf("-------------------------------------------------\n");
	simple_print_buffer(buffer, 98);	
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-main.c 1-memcpy.c -o 1-memcpy
julien@ubuntu:~/$ ./1-memcpy 
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
-------------------------------------------------
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x01 0x02 0x03 0x04 0x05 0x06 0x07 0x08 0x09 0x0a
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `1-memcpy.c`

**💡 Solution — `1-memcpy.c`**

```c
#include "main.h"

/**
 * _memcpy - Copies n bytes from memory area src to memory area dest.
 *
 * @dest: Pointer to the destination memory area.
 * @src:  Pointer to the source memory area.
 * @n:    Number of bytes to copy.
 *
 * Return: A pointer to dest.
 */
char *_memcpy(char *dest, char *src, unsigned int n)

{
	unsigned int i;

	/* Copier n octets de src vers dest */
	for (i = 0; i < n; i++)
	{
		dest[i] = src[i]; /* Copier octet par octet */
	}
	/* Retourner le pointeur vers la destination */
	return (dest);
}
```
### 2. strchr

Write a function that locates a character in a string.

- Prototype: `char *_strchr(char *s, char c);`
- Returns a pointer to the first occurrence of the character `c` in the string `s`, or `NULL` if the character is not  found

FYI: The standard library provides a similar function: `strchr`. Run `man strchr` to learn more.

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
	char *s = "hello";
	char *f;

	f = _strchr(s, 'l');
	
	if (f != NULL)
	{
	    printf("%s\n", f);
	}
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-main.c 2-strchr.c -o 2-strchr
julien@ubuntu:~/$ ./2-strchr 
llo
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `2-strchr.c`

**💡 Solution — `2-strchr.c`**

```c
#include "main.h"

/**
 * _strchr - Locates the first occurrence of a character in a string
 * @s: Pointer to the string to search
 * @c: Character to locate
 *
 * Return: Pointer to the first occurrence of c in s,
 *         or NULL if the character is not found.
 *         If c is '\0', returns a pointer to the terminator.
 */
char *_strchr(char *s, char c)

{

	/* Parcourir la chaîne caractère par caractère */
	while (*s != '\0')
	{
		/* Si le caractère actuel correspond à c */
		if (*s == c)
		{
			return (s); /* Retourner un pointeur vers ce caractère */
		}
		s++; /* Passer au caractère suivant */
	}
	/* Si on cherche le caractère nul, le retourner */
	if (c == '\0')
	{
		return (s);
	}
	/* Caractère non trouvé */
	return (NULL);
	}
```
### 3. strspn

Write a function that gets the length of a prefix substring.

- Prototype: `unsigned int _strspn(char *s, char *accept);`
- Returns the number of bytes in the initial segment of `s` which consist only of bytes from `accept`

FYI: The standard library provides a similar function: `strspn`. Run `man strspn` to learn more.

```
julien@ubuntu:~/$ cat 3-main.c
#include "main.h"
#include <stdio.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	char *s = "hello, world";
	char *f = "oleh";
	unsigned int n;

	n = _strspn(s, f);
	printf("%u\n", n);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 3-main.c 3-strspn.c -o 3-strspn
julien@ubuntu:~/$ ./3-strspn 
5
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `3-strspn.c`

**💡 Solution — `3-strspn.c`**

```c
#include "main.h"

/**
 * _strspn - get length of prefix substring
 * @s: string to check
 * @accept: allowed characters
 *
 * Return: number of bytes in s that are in accept
 */
unsigned int _strspn(char *s, char *accept)
{
	unsigned int count = 0;

	/* Parcourir la chaîne s */
	while (s[count])
	{
		int ok = 0;
		int i = 0;

		/* Vérifier si le caractère actuel est dans accept */
		while (accept[i])
		{
			if (s[count] == accept[i])
			{
				ok = 1; /* Caractère trouvé dans accept */
				break;
			}
			i++;
		}
		/* Si le caractère n'est pas dans accept, s'arrêter */
		if (!ok)
		{
			return (count);
		}
		count++; /* Continuer avec le caractère suivant */
	}
	/* Retourner le nombre de caractères qui sont dans accept */
	return (count);
}
```
### 4. strpbrk

Write a function that searches a string for any of a set of bytes.

- Prototype: `char *_strpbrk(char *s, char *accept);`
- The `_strpbrk()`  function locates the first occurrence in the string `s` of any of the bytes in the string `accept`
- Returns a pointer to the byte in `s` that matches one of the bytes in `accept`,  or `NULL` if no such byte is found

FYI: The standard library provides a similar function: `strpbrk`. Run `man strpbrk` to learn more.

```
julien@ubuntu:~/$ cat 4-main.c
#include "main.h"
#include <stdio.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	char *s = "hello, world";
	char *f = "world";
	char *t;
	
	t = _strpbrk(s, f);
	printf("%s\n", t);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 4-main.c 4-strpbrk.c -o 4-strpbrk
julien@ubuntu:~/$ ./4-strpbrk 
llo, world
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `4-strpbrk.c`

**💡 Solution — `4-strpbrk.c`**

```c
#include "main.h"

/**
 * _strpbrk - Searches a string for any of a set of bytes
 * @s: The string to be searched
 * @accept: The string containing the bytes to look for
 *
 * Return: Pointer to the first byte in s that matches one in accept,
 *         or NULL if no such byte is found
 */
char *_strpbrk(char *s, char *accept)
{
	int i;

	/* Parcourir la chaîne s */
	while (*s != '\0')
	{
	/* Vérifier si le caractère actuel est dans accept */
	for (i = 0; accept[i] != '\0'; i++)
	{
		if (*s == accept[i])
		{
			return (s); /* Retourner un pointeur vers ce caractère */
		}
	}
	s++; /* Passer au caractère suivant */
	}
	/* Aucun caractère correspondant trouvé */
	return (NULL);
}
```
### 5. strstr

Write a function that locates a substring.

- Prototype: `char *_strstr(char *haystack, char *needle);`
- The `_strstr()` function finds the first occurrence of the substring `needle` in the string `haystack`.  The terminating null bytes (`\0`) are not compared
- Returns a pointer to the beginning of the located substring, or `NULL` if the substring is not found.

FYI: The standard library provides a similar function: `strstr`. Run `man strstr` to learn more.

```
julien@ubuntu:~/$ cat 5-main.c
#include "main.h"
#include <stdio.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	char *s = "hello, world";
	char *f = "world";
	char *t;
	
	t = _strstr(s, f);
	printf("%s\n", t);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 5-main.c 5-strstr.c -o 5-strstr
julien@ubuntu:~/$ ./5-strstr 
world
julien@ubuntu:~/$ 

```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `5-strstr.c`

**💡 Solution — `5-strstr.c`**

```c
#include "main.h"

/**
 * _strstr - Locate substring (only while loops, no for)
 * @haystack: String to search in
 * @needle:   Substring to find
 *
 * Return: Pointer to first match or NULL
 */
char *_strstr(char *haystack, char *needle)
{
	int i;

	/* Si needle est vide, retourner haystack */
	if (*needle == '\0')
	{
		return (haystack);
	}
	/* Parcourir haystack */
	while (*haystack != '\0')
	{
		i = 0;
		/* Comparer needle avec la portion actuelle de haystack */
		while (needle[i] == haystack[i] && needle[i] != '\0')
		{
			i++;
		}
			/* Si tous les caractères de needle correspondent */
			if (needle[i] == '\0')
			{
				return (haystack); /* Sous-chaîne trouvée */
			}
		haystack++; /* Passer au caractère suivant de haystack */
	}
	/* Sous-chaîne non trouvée */
	return (NULL);
}
```
### 6. Chess is mental torture

Write a function that prints the chessboard.

- Prototype: `void print_chessboard(char (*a)[8]);`

```
julien@ubuntu:~/$ cat 7-main.c 
#include "main.h"
#include <stdio.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	char board[8][8] = {
		{'r', 'k', 'b', 'q', 'k', 'b', 'k', 'r'},
		{'p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'},
		{' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '},
		{' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '},
		{' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '},
		{' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '},
		{'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'},
		{'R', 'K', 'B', 'Q', 'K', 'B', 'K', 'R'},
	};
	print_chessboard(board);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 7-main.c 7-print_chessboard.c -o 7-print_chessboard
julien@ubuntu:~/$ ./7-print_chessboard 
rkbqkbkr
pppppppp
        
        
        
        
PPPPPPPP
RKBQKBKR
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `7-print_chessboard.c`

**💡 Solution — `7-print_chessboard.c`**

```c
#include "main.h"

/**
 * print_chessboard - Prints an 8x8 chessboard stored in a 2D array.
 * @a: Pointer to an 8x8 array of characters representing the chessboard.
 */
void print_chessboard(char (*a)[8])

{
	int i;
	int j;

	/* Parcourir chaque ligne de l'échiquier */
	for (i = 0; i < 8 ; i++)
	{
		/* Parcourir chaque colonne de la ligne */
		for (j = 0; j < 8 ; j++)
		{
			_putchar(a[i][j]); /* Afficher la pièce ou case */
		}
		/* Passer à la ligne suivante après chaque rangée */
		_putchar('\n');
	}
}
```
### 7. The line of life is a ragged diagonal between duty and desire

Write a function that prints the sum of the two diagonals of a square matrix of integers.

- Prototype: `void print_diagsums(int *a, int size);`
- Format: see example
- You are allowed to use the standard library

Note that in the following example we are casting an `int[][]` into an `int*`. This is not something you should do. The goal here is to make sure you understand how an array of array is stored in memory.

```
julien@ubuntu:~/$ cat 8-main.c
#include "main.h"
#include <stdio.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	int c3[3][3] = {
		{0, 1, 5},
		{10, 11, 12},
		{1000, 101, 102},
	};
	int c5[5][5] = {
		{0, 1, 5, 12124, 1234},
		{10, 11, 12, 123521, 12512},
		{1000, 101, 102, 12545, 214543435},
		{100, 1012451, 11102, 12545, 214543435},
		{10, 12401, 10452, 11542545, 1214543435},
	};
	print_diagsums((int *)c3, 3);
	print_diagsums((int *)c5, 5);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 8-main.c 8-print_diagsums.c -o 8-print_diagsums
julien@ubuntu:~/$ ./8-print_diagsums 
113, 1016
1214556093, 1137318
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `8-print_diagsums.c`

**💡 Solution — `8-print_diagsums.c`**

```c
#include "main.h"

/**
 * print_diagsums - Prints the sum of the two diagonals of a square matrix.
 * @a: Pointer to the first element of the matrix (treated as 1D array).
 * @size: Size of the matrix (number of rows = number of columns).
 */
void print_diagsums(int *a, int size)
{
	int sum1 = 0; /* Somme de la diagonale principale */
	int sum2 = 0; /* Somme de la diagonale secondaire */
	int i;

	/* Parcourir les diagonales */
	for (i = 0; i < size; i++)
	{
		/* Diagonale principale (haut-gauche à bas-droite) */
		sum1 += a[i * size + i];
		/* Diagonale secondaire (haut-droite à bas-gauche) */
		sum2 += a[i * size + (size - 1 - i)];
	}
	/* Afficher les deux sommes */
	printf("%d, %d\n", sum1, sum2);
}
```

<!-- solution -->
