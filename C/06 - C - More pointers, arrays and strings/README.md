# C - More pointers, arrays and strings

> Holberton · projet #2156 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2156

![pointers](assets/happy-clapping.gif)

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


---

## Tasks

### 0. strcat

Write a function that concatenates two strings.

- Prototype: `char *_strcat(char *dest, char *src);`
- This function appends the `src` string to the `dest` string, overwriting the terminating null byte (`\0`) at the end of `dest`, and then adds a terminating null byte
- Returns a pointer to the resulting string `dest`

FYI: The standard library provides a similar function: `strcat`. Run `man strcat` to learn more.

```
julien@ubuntu:~/$ cat 0-main.c
#include "main.h"
#include <stdio.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	char s1[98] = "Hello ";
	char s2[] = "World!\n";
	char *ptr;

	printf("%s\n", s1);
	printf("%s", s2);
	ptr = _strcat(s1, s2);
	printf("%s", s1);
	printf("%s", s2);
	printf("%s", ptr);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 0-main.c 0-strcat.c -o 0-strcat
julien@ubuntu:~/$ ./0-strcat 
Hello 
World!
Hello World!
World!
Hello World!
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `0-strcat.c`

**💡 Solution — `0-strcat.c`**

```c
#include "main.h"
/**
 * _strcat - Concatenates two strings.
 * @dest: The destination string.
 * @src: The source string to append.
 *
 * Return: Pointer to the resulting string dest.
 */
char *_strcat(char *dest, char *src)

{
	/* Sauvegarder le pointeur de début de dest */
	char *comb = dest;

	/* Aller à la fin de la chaîne dest */
	while (*dest != '\0')
	{
		dest++;
	}
	/* Copier src à la fin de dest */
	while (*src != '\0')
	{
		*dest = *src; /* Copier le caractère */
		dest++; /* Avancer dans dest */
		src++; /* Avancer dans src */
	}
	/* Ajouter le caractère nul de fin */
	*dest = '\0';

	/* Retourner le pointeur de début */
	return (comb);
}
```
### 1. strncat

Write a function that concatenates two strings.

- Prototype: `char *_strncat(char *dest, char *src, int n);` 
- The `_strncat` function is similar to the `_strcat` function, except that
  - it will use at most `n` bytes from `src`; and
  - `src` does not need to be null-terminated if it contains `n` or more bytes
- Return a pointer to the resulting string `dest`

FYI: The standard library provides a similar function: `strncat`. Run `man strncat` to learn more.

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
	char s1[98] = "Hello ";
	char s2[] = "World!\n";
	char *ptr;

	printf("%s\n", s1);
	printf("%s", s2);
	ptr = _strncat(s1, s2, 1);
	printf("%s\n", s1);
	printf("%s", s2);
	printf("%s\n", ptr);
	ptr = _strncat(s1, s2, 1024);
	printf("%s", s1);
	printf("%s", s2);
	printf("%s", ptr);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-main.c 1-strncat.c -o 1-strncat
julien@ubuntu:~/$ ./1-strncat 
Hello 
World!
Hello W
World!
Hello W
Hello WWorld!
World!
Hello WWorld!
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `1-strncat.c`

**💡 Solution — `1-strncat.c`**

```c
#include "main.h"
#include <stdio.h>
/**
 * _strncat - Concatenates two strings using at most n bytes from src
 * @dest: The destination string
 * @src: The source string to be appended
 * @n: The maximum number of bytes from src to concatenate
 *
 * Return: A pointer to the resulting string dest
 */
char *_strncat(char *dest, char *src, int n)


{
	/* Sauvegarder le pointeur de début */
	char *comb = dest;

	/* Aller à la fin de la chaîne dest */
	while (*dest != '\0')
	{
		dest++;
	}
	/* Copier au maximum n caractères de src vers dest */
	while (n > 0 && *src != '\0')
	{
		*dest = *src; /* Copier le caractère */
		src++; /* Avancer dans src */
		dest++; /* Avancer dans dest */
		n--; /* Décrémenter le compteur */
	}
	/* Ajouter le caractère nul de fin */
	*dest = '\0';
	return (comb);
	printf("\n");
}
```
### 2. strncpy

Write a function that copies a string.

- Prototype: `char *_strncpy(char *dest, char *src, int n);`  
- Your function should work exactly like `strncpy`

FYI: The standard library provides a similar function: `strncpy`. Run `man strncpy` to learn more.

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
	char s1[98];
	char *ptr;
	int i;

	for (i = 0; i < 98 - 1; i++)
	{
		s1[i] = '*';
	}
	s1[i] = '\0';
	printf("%s\n", s1);
	ptr = _strncpy(s1, "First, solve the problem. Then, write the code\n", 5);
	printf("%s\n", s1);
	printf("%s\n", ptr);
	ptr = _strncpy(s1, "First, solve the problem. Then, write the code\n", 90);
	printf("%s", s1);
	printf("%s", ptr);
	for (i = 0; i < 98; i++)
	{
		if (i % 10)
		{
			printf(" ");
		}
		if (!(i % 10) && i)
		{
			printf("\n");
		}
		printf("0x%02x", s1[i]);
	}
	printf("\n");
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-main.c 2-strncpy.c -o 2-strncpy
julien@ubuntu:~/$ ./2-strncpy 
*************************************************************************************************
First********************************************************************************************
First********************************************************************************************
First, solve the problem. Then, write the code
First, solve the problem. Then, write the code
0x46 0x69 0x72 0x73 0x74 0x2c 0x20 0x73 0x6f 0x6c
0x76 0x65 0x20 0x74 0x68 0x65 0x20 0x70 0x72 0x6f
0x62 0x6c 0x65 0x6d 0x2e 0x20 0x54 0x68 0x65 0x6e
0x2c 0x20 0x77 0x72 0x69 0x74 0x65 0x20 0x74 0x68
0x65 0x20 0x63 0x6f 0x64 0x65 0x0a 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
0x2a 0x2a 0x2a 0x2a 0x2a 0x2a 0x2a 0x00
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `2-strncpy.c`

**💡 Solution — `2-strncpy.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * _strncpy - copies a string
 * @dest: destination buffer where the string will be copied
 * @src: source string to copy from
 * @n: maximum number of bytes to copy from src
 *
 * Return: pointer to dest
 */
char *_strncpy(char *dest, char *src, int n)

{
	int i;

	/* Copier jusqu'à n caractères ou jusqu'à la fin de src */
	for (i = 0; i < n && src[i] != '\0'; i++)
	{
		dest[i] = src[i]; /* Copier le caractère */
	}

	/* Remplir le reste avec des caractères nuls si nécessaire */
	for (; i < n; i++)
	{
		dest[i] = '\0';
	}

	/* Retourner le pointeur vers la destination */
	return (dest);
}
```
### 3. strcmp

Write a function that compares two strings.

- Prototype: `int _strcmp(char *s1, char *s2);`
- Your function should work exactly like `strcmp`

FYI: The standard library provides a similar function: `strcmp`. Run `man strcmp` to learn more.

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
	char s1[] = "Hello";
	char s2[] = "World!";

	printf("%d\n", _strcmp(s1, s2));
	printf("%d\n", _strcmp(s2, s1));
	printf("%d\n", _strcmp(s1, s1));
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 3-main.c 3-strcmp.c -o 3-strcmp
julien@ubuntu:~/$ ./3-strcmp 
-15
15
0
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `3-strcmp.c`

**💡 Solution — `3-strcmp.c`**

```c
#include "main.h"

/**
 * _strcmp - Compares two strings.
 * @s1: First string to compare.
 * @s2: Second string to compare.
 *
 * Description: Compares s1 and s2 character by character.
 * Returns the difference between the first differing characters.
 * If a string ends, the difference is based on '\0' vs the other char.
 *
 * Return: Negative if s1 < s2, zero if s1 == s2, positive if s1 > s2.
 */
int _strcmp(char *s1, char *s2)

{
	int i = 0;

	/* Comparer caractère par caractère jusqu'à trouver une différence */
	while (s1[i] != '\0' && s2[i])
	{
		/* Si les caractères sont différents */
		if (s1[i] != s2[i])
		{
			return (s1[i] - s2[i]); /* Retourner la différence */
		}
		i++; /* Passer au caractère suivant */
	}

	/* Retourner la différence (0 si égales, sinon basé sur les longueurs) */
	return (s1[i] - s2[i]);
}
```
### 4. I am a kind of paranoid in reverse. I suspect people of plotting to make me happy

Write a function that reverses the content of an array of integers.

- Prototype: `void reverse_array(int *a, int n);`
- Where `n` is the number of elements of the array

```
julien@ubuntu:~/$ cat 4-main.c
#include "main.h"
#include <stdio.h>

/**
 * print_array - print an array of integers
 * @a: an array of integers
 * @n: the number of elements to swap
 *
 * Return: nothing.
 */
void print_array(int *a, int n)
{
	int i;

	i = 0;
	while (i < n)
	{
		if (i != 0)
		{
			printf(", ");
		}
		printf("%d", a[i]);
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
	int a[] = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 98, 1024, 1337};

	print_array(a, sizeof(a) / sizeof(int));
	reverse_array(a, sizeof(a) / sizeof(int));
	print_array(a, sizeof(a) / sizeof(int));
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 4-main.c 4-rev_array.c -o 4-rev_array
julien@ubuntu:~/$ ./4-rev_array 
0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 98, 1024, 1337
1337, 1024, 98, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `4-rev_array.c`

**💡 Solution — `4-rev_array.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * reverse_array - Reverses an array of integers
 * @a: Array to reverse
 * @n: Number of elements
 */
void reverse_array(int *a, int n)

{
	/* Pointeur vers le début du tableau */
	int *x = a;
	/* Pointeur vers la fin du tableau */
	int *y = a + n - 1;
	int temp;

	/* Échanger les éléments du début et de la fin jusqu'au milieu */
	while (x < y)
	{
		temp = *y; /* Sauvegarder l'élément de fin */
		*y = *x; /* Copier l'élément de début vers la fin */
		*x = temp; /* Copier l'élément sauvegardé au début */
		x++; /* Avancer le pointeur de début */
		y--; /* Reculer le pointeur de fin */
	}
}
```
### 5. Always look up

Write a function that changes all lowercase letters of a string to uppercase.

- Prototype: `char *string_toupper(char *);`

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
	char str[] = "Look up!\n";
	char *ptr;

	ptr = string_toupper(str);
	printf("%s", ptr);
	printf("%s", str);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 5-main.c 5-string_toupper.c -o 5-string_toupper
julien@ubuntu:~/$ ./5-string_toupper 
LOOK UP!
LOOK UP!
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `5-string_toupper.c`

**💡 Solution — `5-string_toupper.c`**

```c
#include "main.h"

/**
 * string_toupper - Change toutes les minuscules en majuscules
 * @s: La chaîne à modifier
 *
 * Return: Pointeur vers la chaîne modifiée
 */
char *string_toupper(char *s)

{
	/* Sauvegarder le pointeur de début */
	char *x = s;

	/* Parcourir la chaîne */
	for (; *s; s++)
	{
		/* Si le caractère est une minuscule */
		if (*s >= 'a' && *s <= 'z')
			*s -= 32; /* Convertir en majuscule (différence ASCII) */
	}
	/* Retourner le pointeur de début */
	return (x);
}
```
### 6. Expect the best. Prepare for the worst. Capitalize on what comes

Write a function that capitalizes all words of a string.

- Prototype: `char *cap_string(char *);`
- Separators of words: space, tabulation, new line, `,`, `;`, `.`, `!`, `?`, `"`, `(`, `)`, `{`, and `}`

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
	char str[] = "Expect the best. Prepare for the worst. Capitalize on what comes.\nhello world! hello-world 0123456hello world\thello world.hello world\n";
	char *ptr;

	ptr = cap_string(str);
	printf("%s", ptr);
	printf("%s", str);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 6-main.c 6-cap_string.c -o 6-cap
julien@ubuntu:~/$ ./6-cap 
Expect The Best. Prepare For The Worst. Capitalize On What Comes.
Hello World! Hello-world 0123456hello World	Hello World.Hello World
Expect The Best. Prepare For The Worst. Capitalize On What Comes.
Hello World! Hello-world 0123456hello World	Hello World.Hello World
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `6-cap_string.c`

**💡 Solution — `6-cap_string.c`**

```c
#include "main.h"

/**
 * cap_string - Capitalizes all words of a string
 * @s: String to modify
 * Return: Pointer to modified string
 */
char *cap_string(char *s)

{
	/* Sauvegarder le pointeur de début */
	char *start = s;
	int temp = 1; /* Flag indiquant si on doit capitaliser le prochain caractère */

	/* Parcourir la chaîne */
	for (; *s; s++)
	{
		/* Si c'est un séparateur de mots */
		if (*s == ' ' || *s == '\t' || *s == '\n' ||
			*s == ',' || *s == ';' || *s == '.' ||
			*s == '!' || *s == '?' || *s == '"' ||
			*s == '(' || *s == ')' || *s == '{' || *s == '}')
		{
			temp = 1; /* Capitaliser le prochain caractère */
		}

		/* Si on doit capitaliser et que c'est une minuscule */
		else if (temp && *s >= 'a' && *s <= 'z')
		{
			*s -= 32; /* Convertir en majuscule */
			temp = 0; /* Ne plus capitaliser jusqu'au prochain séparateur */
		}

		else
		{
			temp = 0; /* Continuer sans capitaliser */
		}
	}
	/* Retourner le pointeur de début */
	return (start);
}
```
### 7. Mozart composed his music not for the elite, but for everybody

Write a function that encodes a string into [1337](https://en.wikipedia.org/wiki/Leet).

- Letters `a` and `A` should be replaced by `4`  
- Letters `e` and `E` should be replaced by `3`  
- Letters `o` and `O` should be replaced by `0`  
- Letters `t` and `T` should be replaced by `7`  
- Letters `l` and `L` should be replaced by `1`  
- Prototype: `char *leet(char *);`
- You can only use one `if` in your code
- You can only use two loops in your code
- You are not allowed to use `switch`
- You are not allowed to use any ternary operation

```
julien@ubuntu:~/$ cat 7-main.c
#include "main.h"
#include <stdio.h>

/**
 * main - check the code for
 *
 * Return: Always 0.
 */
int main(void)
{
	char s[] = "Expect the best. Prepare for the worst. Capitalize on what comes.\n";
	char *p;

	p = leet(s);
	printf("%s", p);
	printf("%s", s);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 7-main.c 7-leet.c -o 7-1337
julien@ubuntu:~/$ ./7-1337 
3xp3c7 7h3 b3s7. Pr3p4r3 f0r 7h3 w0rs7. C4pi741iz3 0n wh47 c0m3s.
3xp3c7 7h3 b3s7. Pr3p4r3 f0r 7h3 w0rs7. C4pi741iz3 0n wh47 c0m3s.
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `7-leet.c`

**💡 Solution — `7-leet.c`**

```c
#include "main.h"

/**
 * leet - Encodes a string into 1337
 * @s: String to encode
 * Return: Pointer to encoded string
 */
char *leet(char *s)
{
	/* Sauvegarder le pointeur de début */
	char *start = s;
	/* Lettres à remplacer (minuscules et majuscules) */
	char *letters = "aAeEoOtTlL";
	/* Chiffres de remplacement correspondants */
	char *numb = "4433007711";
	int i;

	/* Parcourir la chaîne */
	for (i = 0; *s; s++)
	{
		/* Vérifier si le caractère actuel doit être remplacé */
		for (i = 0; letters[i]; i++)
		{
			if (*s == letters[i])
			{
				*s = numb[i]; /* Remplacer par le chiffre correspondant */
				break;
			}
		}
	}
	/* Retourner le pointeur de début */
	return (start);
}
```

<!-- solution -->
