# C - Pointers, arrays and strings

> Holberton · projet #2155 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2155

<img src="assets/IMG_2410.JPG" />

## Resources

**Read or watch**:

- [C - Arrays](https://www.tutorialspoint.com/cprogramming/c_arrays.htm) 
- [C - Pointers](https://www.tutorialspoint.com/cprogramming/c_pointers.htm) 
- [C - Strings](https://www.tutorialspoint.com/cprogramming/c_strings.htm) 
- [Memory Layout](https://aticleworld.com/memory-layout-of-c-program/)


## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What are pointers and how to use them
- What are arrays and how to use them
- What are the differences between pointers and arrays
- How to use strings and how to manipulate them
- Scope of variables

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

You do not need to learn about pointers to functions, pointers to pointers, multidimensional arrays, arrays of structures, `malloc` and `free` - yet.


---

## Tasks

### 0. 98 Battery st.

Write a function that takes a pointer to an `int` as parameter and updates the value it points to to `98`.

- Prototype: `void reset_to_98(int *n);` 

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
	int n;

	n = 402;
	printf("n=%d\n", n);
	reset_to_98(&n);
	printf("n=%d\n", n);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 0-main.c 0-reset_to_98.c -o 0-98
julien@ubuntu:~/$ ./0-98 
n=402
n=98
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `0-reset_to_98.c`

**💡 Solution — `0-reset_to_98.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * reset_to_98 - set the value an integer pointer points to to 98
 * @n: pointer to an int to be updated
 *
 * Stores the value 98 at the memory location pointed to by @n.
 * Return: void
 */
void reset_to_98(int *n)
{
	/* Modifier la valeur à l'adresse pointée par n pour qu'elle soit 98 */
	*n = 98;
}
```
### 1. Don't swap horses in crossing a stream

Write a function that swaps the values of two integers.

- Prototype: `void swap_int(int *a, int *b);`  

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
	int a;
	int b;

	a = 98;
	b = 42;
	printf("a=%d, b=%d\n", a, b);
	swap_int(&a, &b);
	printf("a=%d, b=%d\n", a, b);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-main.c 1-swap.c -o 1-swap
julien@ubuntu:~/$ ./1-swap 
a=98, b=42
a=42, b=98
julien@ubuntu:~/$
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `1-swap.c`

**💡 Solution — `1-swap.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * swap_int - swaps the values of two integers
 * @a: pointer to first integer
 * @b: pointer to second integer
 *
 * Description: Takes two integer pointers and swaps the values
 * they point to using a temporary variable
 * Return: void
 */
void swap_int(int *a, int *b)
{
	int x;

	/* Sauvegarder la valeur de a dans une variable temporaire */
	x = *a;
	/* Copier la valeur de b dans a */
	*a = *b;
	/* Copier l'ancienne valeur de a (stockée dans x) dans b */
	*b = x;
}
```
### 2. This report, by its very length, defends itself against the risk of being read

Write a function that returns the length of a string.

- Prototype: `int _strlen(char *s);`

FYI: The standard library provides a similar function: `strlen`. Run `man strlen` to learn more.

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
	char *str;
	int len;

	str = "My first strlen!";
	len = _strlen(str);
	printf("%d\n", len);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-main.c 2-strlen.c -o 2-strlen
julien@ubuntu:~/$ ./2-strlen 
16
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `2-strlen.c`

**💡 Solution — `2-strlen.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * _strlen - calculates the length of a string
 * @s: pointer to the string to measure
 *
 * Description: Counts the number of characters in a string
 * until it reaches the null terminator
 * Return: the length of the string (number of characters)
 */
int _strlen(char *s)
{
	int x;

	/* Initialiser le compteur à 0 */
	x = 0;

	/* Parcourir la chaîne jusqu'au caractère nul */
	while (*s != '\0')
	{
		s++; /* Passer au caractère suivant */
		x++; /* Incrémenter le compteur */
	}
	/* Retourner la longueur de la chaîne */
	return (x);
}
```
### 3. I do not fear computers. I fear the lack of them

Write a function that prints a string, followed by a new line, to `stdout`.

- Prototype: `void _puts(char *str);`

FYI: The standard library provides a similar function: `puts`. Run `man puts` to learn more.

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
	char *str;

	str = "I do not fear computers. I fear the lack of them - Isaac Asimov";
	_puts(str);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 3-main.c 3-puts.c -o 3-puts
julien@ubuntu:~/$ ./3-puts 
I do not fear computers. I fear the lack of them - Isaac Asimov
julien@ubuntu:~/$ 

```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `3-puts.c`

**💡 Solution — `3-puts.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * _puts - prints a string followed by a new line
 * @str: pointer to the string to be printed
 *
 * Description: Prints each character of the string using _putchar
 * until it reaches the null terminator, then prints a newline
 * Return: void
 */
void _puts(char *str)
{
	/* Parcourir la chaîne jusqu'au caractère nul */
	while (*str != '\0')
	{
		_putchar(*str); /* Afficher le caractère actuel */
		str++; /* Passer au caractère suivant */
	}
	/* Afficher un retour à la ligne */
	_putchar('\n');
}
```
### 4. I can only go one way. I've not got a reverse gear

Write a function that prints a string, in reverse, followed by a new line.

- Prototype: `void print_rev(char *s);`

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
	char *str;

	str = "I do not fear computers. I fear the lack of them - Isaac Asimov";
	print_rev(str);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 4-main.c 4-print_rev.c -o 4-print_rev
julien@ubuntu:~/$ ./4-print_rev 
vomisA caasI - meht fo kcal eht raef I .sretupmoc raef ton od I
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `4-print_rev.c`

**💡 Solution — `4-print_rev.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * print_rev - prints a string in reverse followed by a new line
 * @s: pointer to the string to be printed in reverse
 *
 * Description: First counts the string length, then prints
 * each character from last to first using _putchar
 * Return: void
 */
void print_rev(char *s)
{

	int i = 0;

	/* Trouver la longueur de la chaîne */
	while (s[i])
	{
		i++;
	}
	/* Afficher la chaîne en sens inverse */
	while (i--)
	{
		_putchar(s[i]); /* Afficher le caractère à l'index i */
	}
	/* Afficher un retour à la ligne */
	_putchar('\n');
}
```
### 5. A good engineer thinks in reverse and asks himself about the stylistic consequences of the components and systems he 

Write a function that reverses a string.  

- Prototype: `void rev_string(char *s);`  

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
	char s[10] = "My School";

	printf("%s\n", s);
	rev_string(s);
	printf("%s\n", s);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 5-main.c 5-rev_string.c -o 5-rev_string
julien@ubuntu:~/$ ./5-rev_string 
My School
loohcS yM
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `5-rev_string.c`

**💡 Solution — `5-rev_string.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * rev_string - reverses a string in place
 * @s: pointer to the string to be reversed
 *
 * Description: First finds string length, then swaps characters
 * from both ends moving towards the center until the entire
 * string is reversed
 * Return: void
 */
void rev_string(char *s)
{
	int len = 0;
	int i;
	char temp;

	/* Calculer la longueur de la chaîne */
	while (s[len] != '\0')
	{
		len++;
	}
	/* Échanger les caractères du début et de la fin */
	for (i = 0; i < len / 2; i++)
	{
		temp = s[i]; /* Sauvegarder le caractère au début */
		s[i] = s[len - 1 - i]; /* Copier le caractère de la fin au début */
		s[len - 1 - i] = temp; /* Copier le caractère sauvegardé à la fin */
	}
}
```
### 6. Half the lies they tell about me aren't true

Write a function that prints every other character of a string, starting with the first character, followed by a new line.

- Prototype: `void puts2(char *str);`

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
	char *str;

	str = "0123456789";
	puts2(str);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 6-main.c 6-puts2.c -o 6-puts2
julien@ubuntu:~/$ ./6-puts2 
02468
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `6-puts2.c`

**💡 Solution — `6-puts2.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * puts2 - prints every other character of a string
 * @str: pointer to the string to be processed
 *
 * Description: Prints the first character and then every second
 * character of the string (0, 2, 4...), followed by a new line
 * Return: void
 */
void puts2(char *str)
{
	int len = 0;
	int i = 0;

	/* Calculer la longueur de la chaîne */
	while (str[len] != '\0')
		len++;

	/* Afficher un caractère sur deux (indices 0, 2, 4, etc.) */
	while (i < len)
	{
		_putchar(str[i]); /* Afficher le caractère */
		i += 2; /* Sauter au caractère suivant (pas à pas de 2) */
	}
	/* Afficher un retour à la ligne */
	_putchar('\n');
}
```
### 7. Winning is only half of it. Having fun is the other half

Write a function that prints half of a string, followed by a new line.

- Prototype: `void puts_half(char *str);`
- The function should print the second half of the string
- If the number of characters is odd, the function should print the last `n` characters of the string, where `n = (length_of_the_string + 1) / 2`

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
	char *str;

	str = "0123456789";
	puts_half(str);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 7-main.c 7-puts_half.c -o 7-puts_half
julien@ubuntu:~/$ ./7-puts_half 
56789
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `7-puts_half.c`

**💡 Solution — `7-puts_half.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * puts_half - prints the second half of a string
 * @str: pointer to the string to be processed
 *
 * Description: If the length is odd, prints the last (length-1)/2
 * characters. If even, prints the last length/2 characters.
 * Followed by a new line.
 * Return: void
 */
void puts_half(char *str)
{
	int len = 0;
	int n;

	/* Calculer la longueur de la chaîne */
	while (str[len] != '\0')
	{
		len++;
	}

	/* Calculer l'indice de début de la seconde moitié */
	n = (len + 1) / 2;

	/* Afficher la seconde moitié de la chaîne */
	while (str[n] != '\0')
	{
		_putchar(str[n]); /* Afficher le caractère */
		n++; /* Passer au caractère suivant */
	}
	/* Afficher un retour à la ligne */
	_putchar('\n');
}
```
### 8. Arrays are not pointers

Write a function that prints `n` elements of an array of integers, followed by a new line.

- Prototype: `void print_array(int *a, int n);`  
- where `n` is the number of elements of the array to be printed
- Numbers must be separated by comma, followed by a space
- The numbers should be displayed in the same order as they are stored in the array
- You are allowed to use `printf`

```
julien@ubuntu:~/$ cat 8-main.c
#include "main.h"

/**
 * main - check the code for
 *
 * Return: Always 0.
 */
int main(void)
{
	int array[5];

	array[0] = 98;
	array[1] = 402;
	array[2] = -198;
	array[3] = 298;
	array[4] = -1024;
	print_array(array, 5);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 8-main.c 8-print_array.c -o 8-print_array
julien@ubuntu:~/$ ./8-print_array 
98, 402, -198, 298, -1024
julien@ubuntu:~/$
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `8-print_array.c`

**💡 Solution — `8-print_array.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * print_array - prints n elements of an integer array
 * @a: pointer to the array of integers
 * @n: number of elements to print
 *
 * Description: Prints the specified number of elements
 * from the array, separated by commas and spaces,
 * followed by a new line
 * Return: void
 */
void print_array(int *a, int n)
{

	int i;

	/* Parcourir et afficher les n éléments du tableau */
	for (i = 0; i < n; i++)
	{
		printf("%d", a[i]); /* Afficher l'élément */
		/* Ajouter une virgule et un espace sauf après le dernier élément */
		if (i < n - 1)
		{
			printf(", ");
		}
	}
	/* Afficher un retour à la ligne */
	printf("\n");
}
```
### 9. strcpy

- Prototype: `char *_strcpy(char *dest, char *src);` 

Write a function that copies the string pointed to by `src`, including the terminating null byte (`\0`), to the buffer pointed to by `dest`.

- Return value: the pointer to `dest`

FYI: The standard library provides a similar function: `strcpy`. Run `man strcpy` to learn more.

```
julien@ubuntu:~/$ cat 9-main.c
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

	ptr = _strcpy(s1, "First, solve the problem. Then, write the code\n");
	printf("%s", s1);
	printf("%s", ptr);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 9-main.c 9-strcpy.c -o 9-strcpy
julien@ubuntu:~/$ ./9-strcpy 
First, solve the problem. Then, write the code
First, solve the problem. Then, write the code
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `9-strcpy.c`

**💡 Solution — `9-strcpy.c`**

```c
#include "main.h"
#include <stdio.h>

/**
 * _strcpy - copies a string from source to destination
 * @dest: pointer to the destination buffer
 * @src: pointer to the source string
 *
 * Description: Copies the string pointed to by src,
 * including the terminating null byte ('\0'),
 * to the buffer pointed to by dest
 * Return: pointer to dest (the destination string)
 */
char *_strcpy(char *dest, char *src)
{
	int i = 0;

	/* Copier chaque caractère de src vers dest */
	while (src[i] != '\0')
	{
		dest[i] = src[i]; /* Copier le caractère */
		i++; /* Passer au caractère suivant */
	}
	/* Ajouter le caractère nul de fin */
	dest[i] = '\0';

	/* Retourner le pointeur vers la chaîne de destination */
	return (dest);
}
```
### 10. Great leaders are willing to sacrifice the numbers to save the people. Poor leaders sacrifice the people to save the

Write a function that convert a string to an integer.

- Prototype: `int _atoi(char *s);`
- The number in the string can be preceded by an infinite number of characters
- You need to take into account all the `-` and `+` signs before the number
- If there are no numbers in the string, the function must return `0`
- You are not allowed to use `long`
- You are not allowed to declare new variables of "type" array
- You are not allowed to hard-code special values
- We will use the `-fsanitize=signed-integer-overflow` gcc flag to compile your code.

FYI: The standard library provides a similar function: `atoi`. Run `man atoi` to learn more.

```
julien@ubuntu:~/$ cat 100-main.c
#include "main.h"
#include <stdio.h>

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	int nb;

	nb = _atoi("98");
	printf("%d\n", nb);
	nb = _atoi("-402");
	printf("%d\n", nb);
	nb = _atoi("          ------++++++-----+++++--98");
	printf("%d\n", nb);
	nb = _atoi("214748364");
	printf("%d\n", nb);
	nb = _atoi("0");
	printf("%d\n", nb);
	nb = _atoi("Suite 402");
	printf("%d\n", nb);
	nb = _atoi("         +      +    -    -98 Battery Street; San Francisco, CA 94111 - USA             ");
	printf("%d\n", nb);
	nb = _atoi("---++++ -++ Sui - te -   402 #cisfun :)");
	printf("%d\n", nb);
	return (0);
}
julien@ubuntu:~/$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 -fsanitize=signed-integer-overflow 100-main.c 100-atoi.c -o 100-atoi
julien@ubuntu:~/$ ./100-atoi 
98
-402
-98
214748364
0
402
98
402
julien@ubuntu:~/$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `pointers_arrays_strings`
-   File: `100-atoi.c`

**💡 Solution — `100-atoi.c`**

```c
#include "main.h"
#include <limits.h>
#include <stdio.h>

/**
 * _atoi - Convert a string to an integer
 * @s: The string to convert
 *
 * Description: This function converts a string to an integer, handling:
 * - Leading whitespace (ignored)
 * - Optional +/- signs (multiple signs are evaluated)
 * - Numerical digits
 * - Non-numerical characters after digits (stops conversion)
 * - Integer overflow (returns INT_MAX or INT_MIN)
 *
 * Return: The converted integer value, or 0 if no valid conversion
 */

int _atoi(char *s)
{
	int i = 0;
	int signe = 1; /* Signe du nombre (1 ou -1) */
	unsigned int temp = 0; /* Valeur temporaire pour éviter l'overflow */
	int found_digit = 0; /* Flag pour savoir si on a trouvé des chiffres */

	/* Parcourir la chaîne */
	while (s[i])
	{
		/* Si c'est un signe moins, inverser le signe */
		if (s[i] == '-')
			signe = -signe;
		/* Si c'est un signe plus, ne rien faire */
		else if (s[i] == '+')
			;
		/* Si c'est un chiffre */
		else if (s[i] >= '0' && s[i] <= '9')
		{
			found_digit = 1; /* On a trouvé un chiffre */
			/* Vérifier le dépassement de capacité */
			if (temp >= (unsigned int)INT_MAX / 10 && (s[i] - '0') > (INT_MAX % 10))
			{
				return (signe == 1 ? INT_MAX : INT_MIN);
			}
			/* Ajouter le chiffre au nombre */
			temp = temp * 10 + (s[i] - '0');
		}
		/* Si on a déjà trouvé des chiffres et qu'on rencontre autre chose */
		else if (found_digit)
			break;
		i++;
	}
	/* Retourner le nombre avec son signe */
	return (signe * (int)temp);
}
```

<!-- solution -->
