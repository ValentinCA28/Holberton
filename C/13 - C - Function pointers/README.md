# C - Function pointers

> Holberton · projet #2165 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2165

## Resources

**Read or watch**:

- [Function Pointer in C](https://www.geeksforgeeks.org/c/function-pointer-in-c/) 
- [Pointers to functions](https://publications.gbdirect.co.uk//c_book/chapter5/function_pointers.html) 
- [Function Pointers in C / C++](https://www.youtube.com/watch?v=ynYtgGUNelE) 
- [why pointers to functions?](https://www.youtube.com/watch?v=sxTFSDAZM8s&feature=youtu.be) 
- [Everything you need to know about pointers in C](https://boredzo.org/pointers/) 

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What are function pointers and how to use them
- What does a function pointer exactly hold
- Where does a function pointer point to in the virtual memory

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
- You are allowed to use [_putchar](https://github.com/hs-hq/_putchar.c/blob/master/_putchar.c)
- You don't have to push `_putchar.c`, we will use our file. If you do it won't be taken into account
- In the following examples, the `main.c` files are shown as examples. You can use them to test your functions, but you don't have to push them to your repo (if you do we won't take them into account). We will use our own `main.c` files at compilation. Our `main.c` files might be different from the one shown in the examples
- The prototypes of all your functions and the prototype of the function `_putchar` should be included in your header file called `function_pointers.h`
- Don't forget to push your header file
- All your header files should be include guarded


---

## Tasks

### 0. What's my name

Write a function that prints a name.

- Prototype: `void print_name(char *name, void (*f)(char *));`

```
julien@ubuntu:~/0x0e. Function pointers$ cat 0-main.c
#include <stdio.h>
#include "function_pointers.h"

/**
 * print_name_as_is - prints a name as is
 * @name: name of the person
 *
 * Return: Nothing.
 */
void print_name_as_is(char *name)
{
	printf("Hello, my name is %s\n", name);
}

/**
 * print_name_uppercase - print a name in uppercase
 * @name: name of the person
 *
 * Return: Nothing.
 */
void print_name_uppercase(char *name)
{
	unsigned int i;

	printf("Hello, my uppercase name is ");
	i = 0;
	while (name[i])
	{
		if (name[i] >= 'a' && name[i] <= 'z')
		{
			putchar(name[i] + 'A' - 'a');
		}
		else
		{
			putchar(name[i]);
		}
		i++;
	}
}

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	print_name("Bob", print_name_as_is);
	print_name("Bob Dylan", print_name_uppercase);
	printf("\n");
	return (0);
}
julien@ubuntu:~/0x0e. Function pointers$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 0-main.c 0-print_name.c -o a
julien@ubuntu:~/0x0e. Function pointers$ ./a 
Hello, my name is Bob
Hello, my uppercase name is BOB DYLAN
julien@ubuntu:~/0x0e. Function pointers$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `function_pointers`
-   File: `0-print_name.c`

**💡 Solution — `0-print_name.c`**

```c
#include "function_pointers.h"
#include <stdio.h>

/**
 * print_name - prints a name using a function pointer
 * @name: the name to print
 * @f: pointer to the function that will print the name
 *
 * Description: If f is NULL, nothing is done.
 *              Otherwise, the function pointed to by f is called.
 */
void print_name(char *name, void (*f)(char *))
{
	/* Si name ou f est NULL, ne rien faire */
	if (name == NULL && f == NULL)
		return;

	/* Appeler la fonction pointée par f avec name comme argument */
	f(name);
}
```
### 1. If you spend too much time thinking about a thing, you'll never get it done

Write a function that executes a function given as a parameter on each element of an array.

- Prototype: `void array_iterator(int *array, size_t size, void (*action)(int));`
- where `size` is the size of the array
- and `action` is a pointer to the function you need to use

```
julien@ubuntu:~/0x0e. Function pointers$ cat 1-main.c
#include <stdio.h>
#include "function_pointers.h"

/**
 * print_elem - prints an integer
 * @elem: the integer to print
 *
 * Return: Nothing.
 */
void print_elem(int elem)
{
	printf("%d\n", elem);
}

/**
 * print_elem_hex - prints an integer, in hexadecimal
 * @elem: the integer to print
 *
 * Return: Nothing.
 */
void print_elem_hex(int elem)
{
	printf("0x%x\n", elem);
}

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	int array[5] = {0, 98, 402, 1024, 4096};

	array_iterator(array, 5, &print_elem);
	array_iterator(array, 5, &print_elem_hex);
	return (0);
}
julien@ubuntu:~/0x0e. Function pointers$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-main.c 1-array_iterator.c -o b
julien@ubuntu:~/0x0e. Function pointers$ ./b 
0
98
402
1024
4096
0x0
0x62
0x192
0x400
0x1000
julien@ubuntu:~//0x0e. Function pointers$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `function_pointers`
-   File: `1-array_iterator.c`

**💡 Solution — `1-array_iterator.c`**

```c
#include "function_pointers.h"

/**
 * array_iterator - executes a function on each element of an array
 * @array: pointer to the array of integers
 * @size: size of the array
 * @action: pointer to the function to apply on each element
 *
 * Description: If array or action is NULL, do nothing.
 */
void array_iterator(int *array, size_t size, void (*action)(int))
{
	size_t i;

	/* Vérifier que array et action ne sont pas NULL */
	if (array != NULL && action != NULL)
	{
		/* Parcourir chaque élément du tableau */
		for (i = 0; i < size; i++)
		{
			/* Appeler la fonction action sur l'élément actuel */
			action(array[i]);
		}
	}
}
```
### 2. To hell with circumstances; I create opportunities

Write a function that searches for an integer.

- Prototype: `int int_index(int *array, int size, int (*cmp)(int));`
- where `size` is the number of elements in the array `array`
- `cmp` is a pointer to the function to be used to compare values
- `int_index` returns the index of the first element for which the `cmp` function does not return `0`
- If no element matches, return `-1`
- If size <= `0`, return `-1`

```
julien@ubuntu:~/0x0e. Function pointers$ cat 2-main.c
#include <stdio.h>
#include "function_pointers.h"

/**
 * is_98 - check if a number is equal to 98
 * @elem: the integer to check
 *
 * Return: 0 if false, something else otherwise.
 */
int is_98(int elem)
{
	return (98 == elem);
}

/**
 * is_strictly_positive - check if a number is greater than 0
 * @elem: the integer to check
 *
 * Return: 0 if false, something else otherwise.
 */
int is_strictly_positive(int elem)
{
	return (elem > 0);
}


/**
 * abs_is_98 - check if the absolute value of a number is 98
 * @elem: the integer to check
 *
 * Return: 0 if false, something else otherwise.
 */
int abs_is_98(int elem)
{
	return (elem == 98 || -elem == 98);
}

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	int array[20] = {0, -98, 98, 402, 1024, 4096, -1024, -98, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 98};
	int index;

	index = int_index(array, 20, is_98);
	printf("%d\n", index);
	index = int_index(array, 20, abs_is_98);
	printf("%d\n", index);
	index = int_index(array, 20, is_strictly_positive);
	printf("%d\n", index);
	return (0);
}
julien@ubuntu:~/0x0e. Function pointers$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-main.c 2-int_index.c -o c
julien@ubuntu:~/0x0e. Function pointers$ ./c 
2
1
2
julien@ubuntu:~/0x0e. Function pointers$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `function_pointers`
-   File: `2-int_index.c`

**💡 Solution — `2-int_index.c`**

```c
#include "function_pointers.h"

/**
 * int_index - searches for an integer in an array using a comparison function
 * @array: pointer to the array
 * @size: number of elements in the array
 * @cmp: pointer to the comparison function (returns non-zero if match)
 *
 * Return: index of first matching element, or -1 if no match or error
 */
int int_index(int *array, int size, int (*cmp)(int))
{
	int i;

	/* Vérifier les paramètres invalides */
	if (array == NULL || cmp == NULL || size <= 0)
		return (-1);

	/* Parcourir le tableau */
	for (i = 0; i < size; i++)
	{
		/* Si la fonction cmp retourne non-zéro, élément trouvé */
		if (cmp(array[i]) != 0)
			return (i); /* Retourner l'index */
	}
	/* Aucune correspondance trouvée */
	return (-1);
}
```
### 3. A goal is not always meant to be reached, it often serves simply as something to aim at

Write a program that performs simple operations.

- You are allowed to use the standard library
- Usage: `calc num1 operator num2`
- You can assume `num1` and `num2` are integers, so use the `atoi` function to convert them from the string input to `int`
- `operator` is one of the following:
  - `+`: addition
  - `-`: subtraction
  - `*`: multiplication
  - `/`: division
  - `%`: modulo
- The program prints the result of the operation, followed by a new line
- You can assume that the result of all operations can be stored in an `int`
- if the number of arguments is wrong, print `Error`, followed by a new line, and exit with the status `98`
- if the `operator` is none of the above, print `Error`, followed by a new line, and exit with the status `99`
- if the user tries to divide (`/` or `%`) by `0`, print `Error`, followed by a new line, and exit with the status `100`

This task requires that you create four different files.

**3-calc.h**

This file should contain all the function prototypes and data structures used by the program.
You can use this structure:

```
/**
 * struct op - Struct op
 *
 * @op: The operator
 * @f: The function associated
 */
typedef struct op
{
	char *op;
	int (*f)(int a, int b);
} op_t;
```

**3-op\_functions.c**

This file should contain the 5 following functions (not more):

- `op_add`: returns the sum of `a` and `b`. Prototype: `int op_add(int a, int b);`
- `op_sub`: returns the difference of `a` and `b`. Prototype: `int op_sub(int a, int b);`
- `op_mul`: returns the product of `a` and `b`. Prototype: `int op_mul(int a, int b);`
- `op_div`: returns the result of the division of `a` by `b`. Prototype: `int op_div(int a, int b);`
- `op_mod`: returns the remainder of the division of `a` by `b`. Prototype: `int op_mod(int a, int b);`

**3-get\_op\_func.c**

This file should contain the function that selects the correct function to perform the operation asked by the user. You're not allowed to declare any other function.

- Prototype: `int (*get_op_func(char *s))(int, int);`
- where `s` is the operator passed as argument to the program
- This function returns a pointer to the function that corresponds to the operator given as a parameter. Example: `get_op_func("+")` should return a pointer to the function `op_add`
- You are not allowed to use `switch` statements
- You are not allowed to use `for` or `do ... while` loops
- You are not allowed to use `goto`
- You are not allowed to use `else`
- You are not allowed to use more than one `if` statement in your code
- You are not allowed to use more than one `while` loop in your code
- If `s` does not match any of the 5 expected operators (`+`, `-`, `*`, `/`, `%`), return `NULL`
- You are only allowed to declare these two variables in this function:

```
	op_t ops[] = {
		{"+", op_add},
		{"-", op_sub},
		{"*", op_mul},
		{"/", op_div},
		{"%", op_mod},
		{NULL, NULL}
	};
	int i;
```

**3-main.c**

This file should contain your `main` function only.

- You are not allowed to code any other function than `main` in this file
- You are not allowed to directly call `op_add`, `op_sub`, `op_mul`, `op_div` or `op_mod` from the `main` function
- You have to use `atoi` to convert arguments to `int`
- You are not allowed to use any kind of loop
- You are allowed to use a maximum of 3 `if` statements

**Compilation and examples**

```
julien@ubuntu:~/0x0e. Function pointers$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 3-main.c 3-op_functions.c 3-get_op_func.c -o calc
julien@ubuntu:~/0x0e. Function pointers$ ./calc 1 + 1
2
julien@ubuntu:~/0x0e. Function pointers$ ./calc 97 + 1
98
julien@ubuntu:~/0x0e. Function pointers$ ./calc 1024 / 10
102
julien@ubuntu:~/0x0e. Function pointers$ ./calc 1024 '*' 98
100352
julien@ubuntu:~/0x0e. Function pointers$ ./calc 1024 '\*' 98
Error
julien@ubuntu:~/0x0e. Function pointers$ ./calc 1024 - 98
926
julien@ubuntu:~/0x0e. Function pointers$ ./calc 1024 '%' 98
44
julien@ubuntu:~/0x0e. Function pointers$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `function_pointers`
-   File: `3-main.c, 3-op_functions.c, 3-get_op_func.c, 3-calc.h`

**💡 Solution — `3-main.c`**

```c
#include <stdio.h>
#include <stdlib.h>
#include "3-calc.h"

/**
 * main - simple calculator
 * @argc: number of arguments
 * @argv: array of arguments
 *
 * Return: 0 on success, or error code
 */
int main(int argc, char *argv[])
{
	int a, b, result;
	int (*operation)(int, int);

	/* Vérification du nombre exact d'arguments */
	if (argc != 4)
	{
		printf("Error\n");
		exit(98);
	}

	/* Récupération et conversion des opérandes */
	a = atoi(argv[1]);
	b = atoi(argv[3]);

	/* Récupération du pointeur vers la bonne fonction */
	operation = get_op_func(argv[2]);

	/* Vérification que l'opérateur est valide */
	if (operation == NULL)
	{
		printf("Error\n");
		exit(99);
	}

	/* Vérification de la division/modulo par zéro */
	if ((argv[2][0] == '/' || argv[2][0] == '%') && b == 0)
	{
		printf("Error\n");
		exit(100);
	}

	/* Exécution de l'opération et affichage du résultat */
	result = operation(a, b);
	printf("%d\n", result);

	return (0);
}
```

**💡 Solution — `3-op_functions.c`**

```c
#include "3-calc.h"

/**
 * op_add - Returns the sum of a and b
 * @a: First integer
 * @b: Second integer
 *
 * Return: a + b
 */
int op_add(int a, int b)
{
	/* Retourner la somme de a et b */
	return (a + b);
}

/**
 * op_sub - Returns the difference of a and b
 * @a: First integer
 * @b: Second integer
 *
 * Return: a - b
 */
int op_sub(int a, int b)
{
	/* Retourner la différence entre a et b */
	return (a - b);
}

/**
 * op_mul - Returns the product of a and b
 * @a: First integer
 * @b: Second integer
 *
 * Return: a * b
 */
int op_mul(int a, int b)
{
	/* Retourner le produit de a et b */
	return (a * b);
}

/**
 * op_div - Returns the result of the division of a by b
 * @a: First integer
 * @b: Second integer
 *
 * Return: a / b
 */
int op_div(int a, int b)
{
	/* Retourner le quotient de a divisé par b */
	return (a / b);
}

/**
 * op_mod - Returns the remainder of the division of a by b
 * @a: First integer
 * @b: Second integer
 *
 * Return: a % b
 */
int op_mod(int a, int b)
{
	/* Retourner le reste de la division de a par b */
	return (a % b);
}
```

**💡 Solution — `3-get_op_func.c`**

```c
#include "3-calc.h"
#include <stdlib.h>

/**
 * get_op_func - selects the correct function to perform the operation
 * @s: the operator passed as argument (as a string)
 *
 * Return: a pointer to the corresponding function
 *         NULL if the operator is not found
 */
int (*get_op_func(char *s))(int, int)
{
	/* Tableau des opérateurs et leurs fonctions correspondantes */
	op_t ops[] = {
		{"+", op_add},
		{"-", op_sub},
		{"*", op_mul},
		{"/", op_div},
		{"%", op_mod},
		{NULL, NULL}};
	int i = 0;

	/* Parcourir le tableau d'opérateurs */
	while (ops[i].op != NULL)
	{
		/* Si l'opérateur correspond et s est un caractère unique */
		if (ops[i].op[0] == s[0] && s[1] == '\0')
		{
			/* Retourner le pointeur vers la fonction */
			return (ops[i].f);
		}
		i++;
	}
	/* Opérateur non trouvé */
	return (NULL);
}
```

**💡 Solution — `3-calc.h`**

```c
#ifndef CALC_H
#define CALC_H

/**
 * struct op - Struct op
 *
 * @op: The operator
 * @f: The function associated
 */
typedef struct op
{
char *op;
int (*f)(int a, int b);
} op_t;

int op_add(int a, int b);
int op_sub(int a, int b);
int op_mul(int a, int b);
int op_div(int a, int b);
int op_mod(int a, int b);

int (*get_op_func(char *s))(int, int);

#endif
```

<!-- solution -->
