# C - argc, argv

> Holberton · projet #2160 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2160

## Resources

**Read or watch**:

- [Arguments to main](https://publications.gbdirect.co.uk//c_book/chapter10/arguments_to_main.html) 
- [argc and argv](http://crasseux.com/books/ctutorial/argc-and-argv.html) 
- [What does argc and argv mean?](https://www.youtube.com/watch?v=aP1ijjeZc24) 
- [how to compile with unused variables](https://www.google.com/webhp?q=unused+variable+C) 

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- How to use arguments passed to your program
- What are two prototypes of `main` that you know of, and in which case do you use one or the other
- How to use `__attribute__((unused))` or `(void)` to compile functions with unused variables or parameters

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be compiled on Ubuntu 20.04 LTS using `gcc`, using the options `-Wall -Werror -Wextra -pedantic -std=gnu89`
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project is mandatory
- Your code should use the `Betty` style. It will be checked using [betty-style.pl](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) and [betty-doc.pl](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl)
- You are not allowed to use global variables
- No more than 5 functions per file
- The prototypes of all your functions and the prototype of the function `_putchar` should be included in your header file called `main.h`
- Don't forget to push your header file
- You are allowed to use the standard library


---

## Tasks

### 0. It ain't what they call you, it's what you answer to

Write a program that prints its name, followed by a new line.

- If you rename the program, it will print the new name, without having to compile it again
- You should not remove the path before the name of the program

```
julien@ubuntu:~/argc, argv$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 0-whatsmyname.c -o mynameis
julien@ubuntu:~/argc, argv$ ./mynameis 
./mynameis
julien@ubuntu:~/argc, argv$ mv mynameis mynewnameis
julien@ubuntu:~/argc, argv$ ./mynewnameis 
./mynewnameis
julien@ubuntu:~/argc, argv$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `argc_argv`
-   File: `0-whatsmyname.c`

**💡 Solution — `0-whatsmyname.c`**

```c
#include <stdio.h>

/**
 * main - prints the name of the program
 * @argc: number of arguments (unused)
 * @argv: array of arguments
 *
 * Return: Always 0
 */
int main(int argc, char *argv[])
{
	(void)argc; /* ignore argc car non utilise */
	printf("%s\n", argv[0]); /* affiche le nom du programme */
return (0);
}
```
### 1. Silence is argument carried out by other means

Write a program that prints the number of arguments passed into it.

- Your program should print a number, followed by a new line

```
julien@ubuntu:~/argc, argv$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-args.c -o nargs
julien@ubuntu:~/argc, argv$ ./nargs 
0
julien@ubuntu:~/argc, argv$ ./nargs hello
1
julien@ubuntu:~/argc, argv$ ./nargs "hello, world"
1
julien@ubuntu:~/argc, argv$ ./nargs hello, world
2
julien@ubuntu:~/argc, argv$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `argc_argv`
-   File: `1-args.c`

**💡 Solution — `1-args.c`**

```c
#include <stdio.h>

/**
 * main - prints the number of arguments passed to it
 * @argc: number of arguments
 * @argv: array of arguments (unused)
 *
 * Return: Always 0
 */
int main(int argc, char *argv[])
{
	(void)argv; /* ignore argv car non utilise */
	printf("%d\n", argc - 1); /* affiche nombre d'args sans le nom du prog */
return (0);
}
```
### 2. The best argument against democracy is a five-minute conversation with the average voter

Write a program that prints all arguments it receives.

- All arguments should be printed, including the first one
- Only print one argument per line, ending with a new line

```
julien@ubuntu:~/argc, argv$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-args.c -o args
julien@ubuntu:~/argc, argv$ ./args 
./args
julien@ubuntu:~/argc, argv$ ./args You can do anything, but not everything.
./args
You
can
do
anything,
but
not
everything.
julien@ubuntu:~/argc, argv$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `argc_argv`
-   File: `2-args.c`

**💡 Solution — `2-args.c`**

```c
#include <stdio.h>

/**
 * main - prints all arguments, one per line
 * @argc: number of arguments
 * @argv: array of arguments
 *
 * Return: Always 0
 */
int main(int argc, char *argv[])

{
	int i; /* compteur de boucle */

	for (i = 0; i < argc; i++) /* parcourt tous les arguments */
	{
		printf("%s\n", argv[i]); /* affiche chaque argument */
	}
	return (0);
}
```
### 3. Neither irony nor sarcasm is argument

Write a program that multiplies two numbers.

- Your program should print the result of the multiplication, followed by a new line
- You can assume that the two numbers and result of the multiplication can be stored in an integer
- If the program does not receive two arguments, your program should print `Error`, followed by a new line, and return `1`

```
julien@ubuntu:~/argc, argv$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 3-mul.c -o mul
julien@ubuntu:~/argc, argv$ ./mul 2 3
6
julien@ubuntu:~/argc, argv$ ./mul 2 -3
-6
julien@ubuntu:~/argc, argv$ ./mul 2 0
0
julien@ubuntu:~/argc, argv$ ./mul 245 3245342
795108790
julien@ubuntu:~/argc, argv$ ./mul
Error
julien@ubuntu:~/argc, argv$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `argc_argv`
-   File: `3-mul.c`

**💡 Solution — `3-mul.c`**

```c
#include <stdio.h>

/**
 * check_num - checks if string is a valid integer
 * @str: input string
 * Return: 1 if number, 0 otherwise
 */
int check_num(char *str)
{
	if (*str == '\0') /* chaine vide */
	{
		return (0);
	}
	if (*str == '-' || *str == '+') /* gere le signe */
	{
		str++;
	}
	while (*str) /* parcourt chaque caractere */
	{
		if (*str < '0' || *str > '9') /* verifie si c'est un chiffre */
		{
			return (0);
		}
		str++;
	}
	return (1); /* c'est un nombre valide */
}
/**
 * conv - converts string to integer
 * @str: input string
 * Return: integer value
 */
int conv(char *str)
{
	int result = 0; /* resultat de la conversion */
	int signe = 1; /* signe du nombre (1 ou -1) */

	if (*str == '-') /* nombre negatif */
	{
		signe = -1;
		str++;
	}
	else if (*str == '+') /* signe + explicite */
	{
		str++;
	}
	while (*str >= '0' && *str <= '9') /* convertit chaque chiffre */
	{
		result = result * 10 + (*str - '0'); /* construit le nombre */
		str++;
	}
	return (signe * result); /* applique le signe */
}

/**
 * main - multiplies two numbers
 * @argc: argument count
 * @argv: argument vector
 *
 * Return: 0 on success, 1 on error
 */
int main(int argc, char *argv[])
{
	int a, b, result; /* operandes et resultat */

	if (argc != 3) /* verifie qu'il y a 2 arguments */
	{
		printf("Error\n");
		return (1);
	}

	if (!check_num(argv[1]) || !check_num(argv[2])) /* valide les nombres */
	{
		printf("Error\n");
		return (1);
	}

	a = conv(argv[1]); /* convertit premier argument */
	b = conv(argv[2]); /* convertit deuxieme argument */
	result = a * b; /* multiplie */

	printf("%d\n", result); /* affiche le resultat */
	return (0);

}
```
### 4. To infinity and beyond

Write a program that adds positive numbers.

- Print the result, followed by a new line
- If no number is passed to the program, print `0`, followed by a new line
- If one of the number contains symbols that are not digits, print `Error`, followed by a new line, and return `1`
- You can assume that numbers and the addition of all the numbers can be stored in an `int`

```
julien@ubuntu:~/argc, argv$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 4-add.c -o add
julien@ubuntu:~/argc, argv$ ./add 1 1
2
julien@ubuntu:~/argc, argv$ ./add 1 10 100 1000
1111
julien@ubuntu:~/argc, argv$ ./add 1 2 3 e 4 5
Error
julien@ubuntu:~/argc, argv$ ./add
0
julien@ubuntu:~/argc, argv$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `argc_argv`
-   File: `4-add.c`

**💡 Solution — `4-add.c`**

```c
#include <stdio.h>

/**
 * check_num - checks if string is a valid integer
 * @str: input string
 * Return: 1 if number, 0 otherwise
 */
int check_num(char *str)
{
	if (*str == '\0') /* chaine vide */
	{
		return (0);
	}
	if (*str == '-' || *str == '+') /* gere le signe */
	{
		str++;
	}
	while (*str) /* parcourt chaque caractere */
	{
		if (*str < '0' || *str > '9') /* verifie si c'est un chiffre */
		{
			return (0);
		}
		str++;
	}
	return (1); /* c'est un nombre valide */
}
/**
 * conv - converts string to integer
 * @str: input string
 * Return: integer value
 */
int conv(char *str)
{
	int result = 0; /* resultat de la conversion */
	int signe = 1; /* signe du nombre (1 ou -1) */

	if (*str == '-') /* nombre negatif */
	{
		signe = -1;
		str++;
	}
	else if (*str == '+') /* signe + explicite */
	{
		str++;
	}
	while (*str >= '0' && *str <= '9') /* convertit chaque chiffre */
	{
		result = result * 10 + (*str - '0'); /* construit le nombre */
		str++;
	}
	return (signe * result); /* applique le signe */
}

/**
 * main - adds positive numbers
 * @argc: argument count
 * @argv: argument vector
 *
 * Return: 0 on success, 1 on error
 */
int main(int argc, char *argv[])
{
	int i = 0; /* compteur de boucle */
	int sum = 0; /* somme des nombres */

	if (argc == 1) /* aucun argument fourni */
	{
		printf("0\n");
		return (0);
	}

	for (i = 1; i < argc; i++) /* parcourt tous les arguments */
	{
		if (!check_num(argv[i])) /* verifie si c'est un nombre valide */
		{
			printf("Error\n");
			return (1);
		}
		sum += conv(argv[i]); /* ajoute le nombre a la somme */
	}
	printf("%d\n", sum); /* affiche le total */
	return (0);

}
```

<!-- solution -->
