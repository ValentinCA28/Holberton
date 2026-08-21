# C - malloc, free

> Holberton · projet #2161 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2161

## Resources

**Read or watch**:

- [0x0a - malloc & free - quick overview.pdf](https://s3.eu-west-3.amazonaws.com/hbtn.intranet/uploads/misc/2021/1/a094c90e7f466bbeaa49cb24c8f04e7f27aaad41.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIA4MYA5JM5DUTZGMZG%2F20260821%2Feu-west-3%2Fs3%2Faws4_request&X-Amz-Date=20260821T091053Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=efaae0ead10b61555c28fda7249bba1099372f5e9b4de9312e3fd5787df10dad)
- [Dynamic memory allocation in C - malloc calloc realloc free](https://www.youtube.com/watch?v=xDVC3wKjS64) (*stop at 6:50*)

**man or help**:

- `malloc`
- `free`

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What is the difference between automatic and dynamic allocation
- What is `malloc` and `free` and how to use them
- Why and when use `malloc`
- How to use `valgrind` to check for memory leak

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be compiled on Ubuntu 20.04 LTS using `gcc`, using the options `-Wall -Werror -Wextra -pedantic -std=gnu89`
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project is mandatory
- Your code should use the `Betty` style. It will be checked using [betty-style.pl](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) and [betty-doc.pl](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl)
- You are not allowed to use global variables
- No more than 5 functions per file
- The only C standard library functions allowed are `malloc` and `free`. Any use of functions like `printf`, `puts`, `calloc`, `realloc` etc... is forbidden
- You are allowed to use [_putchar](https://github.com/hs-hq/_putchar.c/blob/master/_putchar.c)
- You don't have to push `_putchar.c`, we will use our file. If you do it won't be taken into account
- In the following examples, the `main.c` files are shown as examples. You can use them to test your functions, but you don't have to push them to your repo (if you do we won't take them into account). We will use our own `main.c` files at compilation. Our `main.c` files might be different from the one shown in the examples
- The prototypes of all your functions and the prototype of the function `_putchar` should be included in your header file called `main.h`
- Don't forget to push your header file

## More Info

You do not have to learn about `calloc` and `realloc`.


---

## Tasks

### 0. Float like a butterfly, sting like a bee

Write a function that creates an array of chars, and initializes it with a specific char.

- Prototype: `char *create_array(unsigned int size, char c);`
- Returns `NULL` if size = `0`
- Returns a pointer to the array, or `NULL` if it fails

```
julien@ubuntu:~/0x0a. malloc, free$ cat 0-main.c 
#include "main.h"
#include <stdio.h>
#include <stdlib.h>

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
	char *buffer;

	buffer = create_array(98, 'H');
	if	(buffer == NULL)
	{
		printf("failed to allocate memory\n");
		return (1);
	}
	simple_print_buffer(buffer, 98);
	free(buffer);
	return (0);
}
julien@ubuntu:~/0x0a. malloc, free$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 0-main.c 0-create_array.c -o a
julien@ubuntu:~/0x0a. malloc, free$ ./a 
0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48
0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48
0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48
0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48
0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48
0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48
0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48
0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48
0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48
0x48 0x48 0x48 0x48 0x48 0x48 0x48 0x48
julien@ubuntu:~/0x0a. malloc, free$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `malloc_free`
-   File: `0-create_array.c`

**💡 Solution — `0-create_array.c`**

```c
#include <stdio.h>
#include <stdlib.h>
#include "main.h"

/**
 * create_array - creates an array of chars
 * and initializes it with a specific char
 * @size: size of the array to create
 * @c: char to initialize the array with
 *
 * Return: NULL if size = 0 or if malloc fails,
 * otherwise a pointer to the array
 */
char *create_array(unsigned int size, char c)

{
	char *array;
	unsigned int i;

	/* Si la taille est 0, retourner NULL */
	if (size == 0)
	{
		return (NULL);
	}

	/* Allouer de la mémoire pour le tableau */
	array = malloc(sizeof(char) * size);

	/* Si l'allocation échoue, retourner NULL */
	if (array == NULL)
	{
		return (NULL);
	}

	/* Initialiser chaque élément du tableau avec le caractère c */
	for (i = 0; i < size; i++)
	{
		array[i] = c;
	}
	/* Retourner le pointeur vers le tableau alloué */
	return (array);
}
```
### 1. The woman who has no imagination has no wings

Write a function that returns a pointer to a newly allocated space in memory, which contains a copy of the string given as a parameter.

- Prototype: `char *_strdup(char *str);`
- The `_strdup()` function returns a pointer to a new string which is a duplicate of the string `str`.  Memory for the new string is obtained with `malloc`, and can be freed with `free`.
- Returns `NULL` if str = NULL
- On success, the `_strdup` function returns a pointer to the duplicated string.  It returns `NULL` if insufficient memory was available

FYI: The standard library provides a similar function: `strdup`. Run `man strdup` to learn more.

```
julien@ubuntu:~/0x0a. malloc, free$ cat 1-main.c
#include "main.h"
#include <stdio.h>
#include <stdlib.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	char *s;

	s = _strdup("Duplicated");
	if (s == NULL)
	{
		printf("failed to allocate memory\n");
		return (1);
	}
	printf("%s\n", s);
	free(s);
	return (0);
}
julien@ubuntu:~/0x0a. malloc, free$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-main.c 1-strdup.c -o s
julien@ubuntu:~/0x0a. malloc, free$ ./s 
Duplicated
julien@ubuntu:~/0x0a. malloc, free$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `malloc_free`
-   File: `1-strdup.c`

**💡 Solution — `1-strdup.c`**

```c
#include <stdio.h>
#include <stdlib.h>
#include "main.h"

/**
 * _strdup - Returns a pointer to a newly allocated space in memory,
 *           which contains a copy of the string given as a parameter.
 * @str: The string to duplicate.
 *
 * Return: On success, a pointer to the duplicated string.
 *         NULL if str is NULL or if insufficient memory was available.
 */
char *_strdup(char *str)
{
	char *x;
	int i;
	int len = 0;

	/* Si la chaîne est NULL, retourner NULL */
	if (str == NULL)
	{
		return (NULL);
	}
	/* Calculer la longueur de la chaîne */
	while (str[len] != '\0')
	{
		len++;
	}
	/* Allouer de la mémoire pour la copie (+1 pour le '\0') */
	x = malloc(sizeof(char) * (len + 1));
	if (x  == NULL)
	{
		return (NULL); /* Si l'allocation échoue */
	}
	/* Copier chaque caractère, y compris le '\0' */
	for (i = 0; i <= len; i++)
	{
		x[i] = str[i];
	}
	/* Retourner le pointeur vers la chaîne dupliquée */
	return (x);
}
```
### 2. He who is not courageous enough to take risks will accomplish nothing in life

Write a function that concatenates two strings.

- Prototype: `char *str_concat(char *s1, char *s2);`
- The returned pointer should point to a newly allocated space in memory which contains the contents of `s1`, followed by the contents of `s2`, and null terminated
- if `NULL` is passed, treat it as an empty string
- The function should return `NULL` on failure

```
julien@ubuntu:~/0x0a. malloc, free$ cat 2-main.c
#include "main.h"
#include <stdio.h>
#include <stdlib.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	char *s;

	s = str_concat("Best ", "School");
	if (s == NULL)
	{
		printf("failed\n");
		return (1);
	}
	printf("%s\n", s);
	free(s);
	return (0);
}
julien@ubuntu:~/0x0a. malloc, free$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-main.c 2-str_concat.c -o 2-str_concat
julien@ubuntu:~/0x0a. malloc, free$ ./2-str_concat | cat -e
Best School$
julien@ubuntu:~/0x0a. malloc, free$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `malloc_free`
-   File: `2-str_concat.c`

**💡 Solution — `2-str_concat.c`**

```c
#include <stdio.h>
#include <stdlib.h>
#include "main.h"

/**
 * str_concat - Concatenates two strings into
 * a newly allocated space in memory.
 * @s1: First string (NULL is treated as an empty string).
 * @s2: Second string (NULL is treated as an empty string).
 *
 * Return: Pointer to the newly allocated
 * concatenated string (null-terminated),
 *         or NULL if memory allocation fails.
 */
char *str_concat(char *s1, char *s2)
{
	char *x;
	int i;
	int j;
	int len1 = 0;
	int len2 = 0;

	/* Traiter NULL comme une chaîne vide */
	if (s1 == NULL)
	{
		s1 = "";
	}
	if (s2 == NULL)
	{
		s2 = "";
	}
	/* Calculer la longueur de s1 */
	while (s1[len1])
	{
		len1++;
	}
	/* Calculer la longueur de s2 */
	while (s2[len2])
	{
		len2++;
	}

	/* Allouer la mémoire pour la concaténation (+1 pour '\0') */
	x = malloc(len1 + len2 + 1);
	if (x == NULL)
	{
		return (NULL); /* Si l'allocation échoue */
	}

	/* Copier s1 dans x */
	for (i = 0; i < len1; i++)
	{
		x[i] = s1[i];
	}
	/* Copier s2 à la suite de s1 dans x */
	for (j = 0; j < len2; j++)
	{
		x[i++] = s2[j];
	}
	/* Ajouter le caractère nul de fin */
	x[i] = '\0';
	/* Retourner le pointeur vers la chaîne concaténée */
	return (x);
}
```
### 3. If you even dream of beating me you'd better wake up and apologize

Write a function that returns a pointer to a 2 dimensional array of integers.

- Prototype: `int **alloc_grid(int width, int height);`
- Each element of the grid should be initialized to `0`
- The function should return `NULL` on failure
- If `width` or `height` is `0` or negative, return `NULL`

```
julien@ubuntu:~/0x0a. malloc, free$ cat 3-main.c
#include "main.h"
#include <stdio.h>
#include <stdlib.h>

/**
 * print_grid - prints a grid of integers
 * @grid: the address of the two dimensional grid
 * @width: width of the grid
 * @height: height of the grid
 *
 * Return: Nothing.
 */
void print_grid(int **grid, int width, int height)
{
	int w;
	int h;

	h = 0;
	while (h < height)
	{
		w = 0;
		while (w < width)
		{
			printf("%d ", grid[h][w]);
			w++;
		}
		printf("\n");
		h++;
	}	
}

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	int **grid;

	grid = alloc_grid(6, 4);
	if (grid == NULL)
	{
		return (1);
	}
	print_grid(grid, 6, 4);
	printf("\n");
	grid[0][3] = 98;
	grid[3][4] = 402;
	print_grid(grid, 6, 4);
	return (0);
}
julien@ubuntu:~/0x0a. malloc, free$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 3-main.c 3-alloc_grid.c -o 3-alloc_grid
julien@ubuntu:~/0x0a. malloc, free$ ./3-alloc_grid
0 0 0 0 0 0 
0 0 0 0 0 0 
0 0 0 0 0 0 
0 0 0 0 0 0 

0 0 0 98 0 0 
0 0 0 0 0 0 
0 0 0 0 0 0 
0 0 0 0 402 0 
julien@ubuntu:~/0x0a. malloc, free$
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `malloc_free`
-   File: `3-alloc_grid.c`

**💡 Solution — `3-alloc_grid.c`**

```c
#include <stdio.h>
#include <stdlib.h>
#include "main.h"

/**
 * alloc_grid - Returns a pointer to a 2D array of integers (width x height),
 *              all elements initialized to 0.
 * @width:  Number of columns
 * @height: Number of rows
 *
 * Return: Pointer to 2D array (int **), or NULL on failure
 */
int **alloc_grid(int width, int height)
{
	int h, w;
	int **grid;

	/* Si les dimensions sont invalides, retourner NULL */
	if (height <= 0 || width <= 0)
	{
		return (NULL);
	}

	/* Allouer un tableau de pointeurs (une ligne par pointeur) */
	grid = malloc(sizeof(int *) * height);
	if (grid == NULL)
	{
		return (NULL); /* Si l'allocation échoue */
	}
	/* Pour chaque ligne */
	for (h = 0; h < height; h++)
	{
		/* Allouer la mémoire pour une ligne */
		grid[h] = malloc(sizeof(int) * width);
		if (grid[h] == NULL)
		{
			/* Si l'allocation échoue, libérer ce qui a déjà été alloué */
			for (w = 0; w < h; w++)
			{
				free(grid[w]);
			}
			free(grid);
			return (NULL);
		}
		/* Initialiser chaque élément de la ligne à 0 */
		for (w = 0; w < width; w++)
		{
			grid[h][w] = 0;
		}
	}
	/* Retourner le pointeur vers le tableau 2D */
	return (grid);
}
```
### 4. It's not bragging if you can back it up

Write a function that frees a 2 dimensional grid previously created by your `alloc_grid` function.

- Prototype: `void free_grid(int **grid, int height);`
- Note that we will compile with your `alloc_grid.c` file. Make sure it compiles.

```
julien@ubuntu:~/0x0a. malloc, free$ cat 4-main.c
#include "main.h"
#include <stdio.h>
#include <stdlib.h>

/**
 * print_grid - prints a grid of integers
 * @grid: the address of the two dimensional grid
 * @width: width of the grid
 * @height: height of the grid
 *
 * Return: Nothing.
 */
void print_grid(int **grid, int width, int height)
{
	int w;
	int h;

	h = 0;
	while (h < height)
	{
		w = 0;
		while (w < width)
		{
			printf("%d ", grid[h][w]);
			w++;
		}
		printf("\n");
		h++;
	}	
}

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	int **grid;

	grid = alloc_grid(6, 4);
	if (grid == NULL)
	{
		return (1);
	}
	print_grid(grid, 6, 4);
	printf("\n");
	grid[0][3] = 98;
	grid[3][4] = 402;
	print_grid(grid, 6, 4);
	free_grid(grid, 4);
	return (0);
}
julien@ubuntu:~/0x0a. malloc, free$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 4-main.c 3-alloc_grid.c 4-free_grid.c -o 4-free_grid
julien@ubuntu:~/0x0a. malloc, free$ valgrind ./4-free_grid
==5013== Memcheck, a memory error detector
==5013== Copyright (C) 2002-2015, and GNU GPL'd, by Julian Seward et al.
==5013== Using Valgrind-3.11.0 and LibVEX; rerun with -h for copyright info
==5013== Command: ./f
==5013== 
0 0 0 0 0 0 
0 0 0 0 0 0 
0 0 0 0 0 0 
0 0 0 0 0 0 

0 0 0 98 0 0 
0 0 0 0 0 0 
0 0 0 0 0 0 
0 0 0 0 402 0 
==5013== 
==5013== HEAP SUMMARY:
==5013==     in use at exit: 0 bytes in 0 blocks
==5013==   total heap usage: 6 allocs, 6 frees, 1,248 bytes allocated
==5013== 
==5013== All heap blocks were freed -- no leaks are possible
==5013== 
==5013== For counts of detected and suppressed errors, rerun with: -v
==5013== ERROR SUMMARY: 0 errors from 0 contexts (suppressed: 0 from 0)
julien@ubuntu:~/0x0a. malloc, free$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `malloc_free`
-   File: `4-free_grid.c`

**💡 Solution — `4-free_grid.c`**

```c
#include <stdio.h>
#include <stdlib.h>
#include "main.h"

/**
 * free_grid - Frees a 2D grid previously created by alloc_grid.
 * @grid:   Pointer to the 2D array of integers (array of pointers to rows)
 * @height: Number of rows in the grid
 *
 * Description:
 *   This function deallocates the memory of a dynamically allocated
 *   2D grid. It first frees each row (grid[h]) individually, then frees
 *   the main array of pointers (grid). This ensures no memory leaks.
 */
void free_grid(int **grid, int height)
{
	int h;

	/* Libérer chaque ligne du tableau 2D */
	for (h = 0; h < height; h++)
	{
		free(grid[h]);
	}
	/* Libérer le tableau de pointeurs lui-même */
	free(grid);
}
```

<!-- solution -->
