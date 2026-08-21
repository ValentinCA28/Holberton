# C - Recursion

> Holberton · projet #2158 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2158

<img src="assets/a88.jpg" />

## Resources

**Read or watch**:

- [Recursion, introduction](https://s3.eu-west-3.amazonaws.com/hbtn.intranet/uploads/misc/2021/1/2818ba6f14f644b871dcbd746925fa15b8cd5937.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIA4MYA5JM5DUTZGMZG%2F20260821%2Feu-west-3%2Fs3%2Faws4_request&X-Amz-Date=20260821T091052Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=7807eb5ab2acfe9207def27de408630ff729b1d04047c0a91d4abca050a47850)
- [What on Earth is Recursion?](https://www.youtube.com/watch?v=Mv9NEXX1VHc) 
- [C - Recursion](https://www.tutorialspoint.com/cprogramming/c_recursion.htm) 
- [C Programming Tutorial 85, Recursion pt.1](https://www.youtube.com/watch?v=XGxbXMP6k8k) 
- [C Programming Tutorial 86, Recursion pt.2](https://www.youtube.com/watch?v=7XiIS6HobNs) 

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What is recursion
- How to implement recursion
- In what situations you should implement recursion
- In what situations you shouldn't implement recursion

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
- <strong>You are not allowed to use any kind of loops</strong>
- You are not allowed to use `static` variables


---

## Tasks

### 0. She locked away a secret, deep inside herself, something she once knew to be true... but chose to forget

Write a function that prints a string, followed by a new line.

- Prototype: `void _puts_recursion(char *s);`

FYI: The standard library provides a similar function: `puts`. Run `man puts` to learn more.

<pre>
julien@ubuntu:~/Recursion$ cat 0-main.c
include "main.h"

/**
 * main - check the code
 * 
 * Return: Always 0.
 */
int main(void)
{
	_puts_recursion("Puts with recursion");
	return (0);
}
julien@ubuntu:~/Recursion$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 0-main.c 0-puts_recursion.c -o 0-puts_recursion
julien@ubuntu:~/Recursion$ ./0-puts_recursion 
Puts with recursion
julien@ubuntu:~/Recursion$ 
</pre>

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `recursion`
-   File: `0-puts_recursion.c`

**💡 Solution — `0-puts_recursion.c`**

```c
#include "main.h"

/**
 * _puts_recursion - Prints a string followed by a newline using recursion.
 * @s: Pointer to the string to print.
 */
void _puts_recursion(char *s)
{
	/* Cas de base: si on atteint la fin de la chaîne */
	if (*s == '\0')
	{
		_putchar('\n'); /* Afficher un retour à la ligne */
		return;
	}
	/* Afficher le caractère actuel */
	_putchar(*s);

	/* Appel récursif avec le caractère suivant */
	_puts_recursion(s + 1);
}
```
### 1. Why is it so important to dream? Because, in my dreams we are together

Write a function that prints a string in reverse.

- Prototype: `void _print_rev_recursion(char *s);`

```
julien@ubuntu:~/Recursion$ cat 1-main.c
#include "main.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	_print_rev_recursion("\nColton Walker");
	return (0);
}
julien@ubuntu:~/Recursion$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 _putchar.c 1-main.c 1-print_rev_recursion.c -o 1-print_rev_recursion
julien@ubuntu:~/Recursion$ ./1-print_rev_recursion 
reklaW notloC
julien@ubuntu:~/Recursion$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `recursion`
-   File: `1-print_rev_recursion.c`

**💡 Solution — `1-print_rev_recursion.c`**

```c
#include "main.h"

/**
 * _print_rev_recursion - Prints a reverse string
 * followed by a newline using recursion.
 * @s: Pointer to the string to print.
 */
void _print_rev_recursion(char *s)
{

	/* Cas de base: si on atteint la fin de la chaîne, arrêter */
	if (*s == '\0')
	{
		return;
	}
	/* D'abord aller jusqu'à la fin de la chaîne (récursion) */
	_print_rev_recursion(s + 1);

	/* Puis afficher le caractère en remontant (ordre inverse) */
	_putchar(*s);
}
```
### 2. Dreams feel real while we're in them. It's only when we wake up that we realize something was actually strange

Write a function that returns the length of a string.

- Prototype: `int _strlen_recursion(char *s);`

FYI: The standard library provides a similar function: `strlen`. Run `man strlen` to learn more.

```
julien@ubuntu:~/Recursion$ cat 2-main.c 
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

	n = _strlen_recursion("Corbin Coleman");
	printf("%d\n", n);
	return (0);
}
julien@ubuntu:~/Recursion$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89  2-main.c 2-strlen_recursion.c -o 2-strlen_recursion
julien@ubuntu:~/Recursion$ ./2-strlen_recursion 
14
julien@ubuntu:~/Recursion$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `recursion`
-   File: `2-strlen_recursion.c`

**💡 Solution — `2-strlen_recursion.c`**

```c
#include "main.h"

/**
 * _strlen_recursion - Returns the length of a string using recursion.
 * @s: The string to measure.
 *
 * Return: The length of the string (number of characters before '\0').
 */
int _strlen_recursion(char *s)
{

	/* Cas de base: si on atteint la fin, la longueur est 0 */
	if (*s == '\0')
	{
		return (0);
	}
	/* Sinon: 1 caractère + longueur du reste de la chaîne */
	return (1 + _strlen_recursion(s + 1));
}
```
### 3. You mustn't be afraid to dream a little bigger, darling

Write a function that returns the factorial of a given number.

- Prototype: `int factorial(int n);`  
- If `n` is lower than `0`, the function should return `-1` to indicate an error  
- Factorial of `0` is `1`

```
julien@ubuntu:~/Recursion$ cat 3-main.c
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

	r = factorial(1);
	printf("%d\n", r);
	r = factorial(5);
	printf("%d\n", r);
	r = factorial(10);
	printf("%d\n", r);
	r = factorial(-1024);
	printf("%d\n", r);
	return (0);
}
julien@ubuntu:~/Recursion$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 3-main.c 3-factorial.c -o 3-factorial
julien@ubuntu:~/Recursion$ ./3-factorial 
1
120
3628800
-1
julien@ubuntu:~/Recursion$
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `recursion`
-   File: `3-factorial.c`

**💡 Solution — `3-factorial.c`**

```c
#include "main.h"

/**
 * factorial - computes the factorial of a non-negative integer
 * @n: the integer to compute factorial for
 *
 * Return: factorial of n, or -1 if n is negative
 */
int factorial(int n)
{
	/* Si n est négatif, erreur (factorielle non définie) */
	if (n < 0)
	{
		return (-1);
	}
	/* Cas de base: 0! = 1 */
	if (n == 0)
	{
		return (1);
	}
	/* Cas récursif: n! = n * (n-1)! */
	return (n * factorial(n - 1));
}
```
### 4. Once an idea has taken hold of the brain it's almost impossible to eradicate

Write a function that returns the value of `x` raised to the power of `y`.

- Prototype: `int _pow_recursion(int x, int y);`  
- If `y` is lower than `0`, the function should return `-1`

FYI: The standard library provides a different function: `pow`. Run `man pow` to learn more.

```
julien@ubuntu:~/Recursion$ cat 4-main.c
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

	r = _pow_recursion(1, 10);
	printf("%d\n", r);
	r = _pow_recursion(1024, 0);
	printf("%d\n", r);
	r = _pow_recursion(2, 16);
	printf("%d\n", r);
	r = _pow_recursion(5, 2);
	printf("%d\n", r);
	r = _pow_recursion(5, -2);
	printf("%d\n", r);
	r = _pow_recursion(-5, 3);
	printf("%d\n", r);
	return (0);
}
julien@ubuntu:~/Recursion$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 4-main.c 4-pow_recursion.c -o 4-pow
julien@ubuntu:~/Recursion$ ./4-pow 
1
1
65536
25
-1
-125
julien@ubuntu:~/Recursion$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `recursion`
-   File: `4-pow_recursion.c`

**💡 Solution — `4-pow_recursion.c`**

```c
#include "main.h"

/**
 * _pow_recursion - Returns the value of x raised to the power of y.
 * @x: The base number.
 * @y: The exponent (power).
 *
 * This function computes x^y using recursion.
 * - If y is negative, returns -1 (as required by the task).
 * - If y is 0, returns 1 (since any number to the power of 0 is 1).
 * - Otherwise, recursively calculates x * x^(y-1).
 *
 * Return:
 *   - x raised to the power of y (if y >= 0)
 *   - -1 if y is negative
 */
int _pow_recursion(int x, int y)

{
	/* Si l'exposant est négatif, erreur */
	if (y < 0)
	{
		return (-1);
	}
	/* Cas de base: x^0 = 1 */
	if (y == 0)
	{
		return (1);
	}
		/* Cas récursif: x^y = x * x^(y-1) */
		return (x * _pow_recursion(x, y - 1));
}
```
### 5. Your subconscious is looking for the dreamer

Write a function that returns the natural square root of a number.

- Prototype: `int _sqrt_recursion(int n);`  
- If `n` does not have a natural square root, the function should return `-1`

FYI: The standard library provides a different function: `sqrt`. Run `man sqrt` to learn more.

```
julien@ubuntu:~/Recursion$ cat 5-main.c 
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

	r = _sqrt_recursion(1);
	printf("%d\n", r);
	r = _sqrt_recursion(1024);
	printf("%d\n", r);
	r = _sqrt_recursion(16);
	printf("%d\n", r);
	r = _sqrt_recursion(17);
	printf("%d\n", r);
	r = _sqrt_recursion(25);
	printf("%d\n", r);
	r = _sqrt_recursion(-1);
	printf("%d\n", r);
	return (0);
}
julien@ubuntu:~/gcc -Wall -pedantic -Werror -Wextra -std=gnu89 5-main.c 5-sqrt_recursion.c -o 5-sqrt
julien@ubuntu:~/Recursion$ ./5-sqrt 
1
32
4
-1
5
-1
julien@ubuntu:~/Recursion$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `recursion`
-   File: `5-sqrt_recursion.c`

**💡 Solution — `5-sqrt_recursion.c`**

```c
#include "main.h"

/**
 * find_sqrt - recursively finds if x^2 == n
 * @n: number to find square root of
 * @x: current guess (starts at 1)
 *
 * Return: the natural square root, or -1 if none
 */
int find_sqrt(int n, int x)
{
	/* Si x² = n, on a trouvé la racine carrée */
	if (x * x == n)
		return (x);
	/* Si x² > n, pas de racine naturelle */
	if (x * x > n)
		return (-1);
	/* Essayer avec x+1 */
	return (find_sqrt(n, x + 1));
}

/**
 * _sqrt_recursion - returns the natural square root of a number
 * @n: number to calculate the square root of
 *
 * Return: the resulting square root, or -1 if no natural root
 */
int _sqrt_recursion(int n)
{
	/* Pas de racine carrée pour les nombres négatifs */
	if (n < 0)
		return (-1);
	/* Racine de 0 est 0 */
	if (n == 0)
		return (0);
	/* Racine de 1 est 1 */
	if (n == 1)
		return (1);
	/* Commencer la recherche à partir de 1 */
	return (find_sqrt(n, 1));
}
```
### 6. Inception. Is it possible?

Write a function that returns `1` if the input integer is a [prime number](https://en.wikipedia.org/wiki/Prime_number), otherwise return `0`.

- Prototype: `int is_prime_number(int n);`

```
julien@ubuntu:~/Recursion$ cat 6-main.c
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

	r = is_prime_number(1);
	printf("%d\n", r);
	r = is_prime_number(1024);
	printf("%d\n", r);
	r = is_prime_number(16);
	printf("%d\n", r);
	r = is_prime_number(17);
	printf("%d\n", r);
	r = is_prime_number(25);
	printf("%d\n", r);
	r = is_prime_number(-1);
	printf("%d\n", r);
	r = is_prime_number(113);
	printf("%d\n", r);
	r = is_prime_number(7919);
	printf("%d\n", r);
	return (0);
}
julien@ubuntu:~/Recursion$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 6-main.c 6-is_prime_number.c -o 6-prime
julien@ubuntu:~/Recursion$ ./6-prime 
0
0
0
1
0
0
1
1
julien@ubuntu:~/Recursion$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `recursion`
-   File: `6-is_prime_number.c`

**💡 Solution — `6-is_prime_number.c`**

```c
#include "main.h"

/**
 * check_prime - recursively checks if n is prime
 * @n: number to check
 * @div: current divisor
 *
 * Return: 1 if prime, 0 otherwise
 */
int check_prime(int n, int div)

{
	/* Si div² > n, n'a pas de diviseurs, donc n est premier */
	if (div * div > n)
	{
		return (1);
	}
	/* Si n est divisible par div, n n'est pas premier */
	if (n % div == 0)
	{
		return (0);
	}
	/* Vérifier avec le diviseur impair suivant */
	return (check_prime(n, div + 2));
}

/**
 * is_prime_number - checks if a number is prime
 * @n: the number to check
 *
 * Return: 1 if prime, 0 otherwise
 */
int is_prime_number(int n)

{
	/* Les nombres <= 1 ne sont pas premiers */
	if (n <= 1)
	{
		return (0);
	}
	/* 2 est le seul nombre premier pair */
	if (n == 2)
	{
		return (1);
	}
	/* Si n est pair (et n'est pas 2), n'est pas premier */
	if (n % 2 == 0)
	{
		return (0);
	}
		/* Vérifier les diviseurs impairs à partir de 3 */
		return (check_prime(n, 3));

}
```

<!-- solution -->
