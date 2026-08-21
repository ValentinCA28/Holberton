# C - Structures, typedef

> Holberton · projet #2164 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2164

![50af78a28a081e809856d4cdbde2d7ca9d4aa93d.jpg](assets/c1fd3eaab072576392e5842c090cadc8b4be7dd3.jpg)

## Resources

**Read or watch**:

- [0x0d. Structures.pdf](https://s3.eu-west-3.amazonaws.com/hbtn.intranet/uploads/misc/2021/1/6eb80c79c99f6125450a0dc11b300d46238d1a5a.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIA4MYA5JM5DUTZGMZG%2F20260821%2Feu-west-3%2Fs3%2Faws4_request&X-Amz-Date=20260821T091054Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=b5f463645fea1a4ac9fb7e990b390624791aeb2d27686d73ac805d4e35bee79e)
- [struct (C programming language)](https://en.wikipedia.org/wiki/Struct_(C_programming_language)) 
- [Documentation: structures](https://github.com/hs-hq/Betty/wiki/Documentation:-Data-structures) 
- [0x0d. Typedef and structures.pdf](https://s3.eu-west-3.amazonaws.com/hbtn.intranet/uploads/misc/2021/1/c8ff3e6f7202be7fa489a584e41d005504a07c23.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIA4MYA5JM5DUTZGMZG%2F20260821%2Feu-west-3%2Fs3%2Faws4_request&X-Amz-Date=20260821T091054Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=3b795cea2cf08d369361b91ccdbe69636b53ffa381682ea5abb260afa8278ba4)
- [typedef](https://publications.gbdirect.co.uk//c_book/chapter8/typedef.html) 
- **Programming in C** by Stephen Kochan - *Chapter 8, Working with Structures p163-189*
- [The Lost Art of C Structure Packing](http://www.catb.org/esr/structure-packing/) (*Advanced - not mandatory*)

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What are structures, when, why and how to use them
- How to use `typedef`

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be compiled on Ubuntu 20.04 LTS using `gcc`, using the options `-Wall -Werror -Wextra -pedantic -std=gnu89`
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project is mandatory
- Your code should use the `Betty` style. It will be checked using [betty-style.pl](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) and [betty-doc.pl](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl)
- You are not allowed to use global variables
- No more than 5 functions per file
- The only C standard library functions allowed are `printf`, `malloc`, `free` and `exit`. 
- In the following examples, the `main.c` files are shown as examples. You can use them to test your functions, but you don't have to push them to your repo (if you do we won't take them into account). We will use our own `main.c` files at compilation. Our `main.c` files might be different from the one shown in the examples
- Don't forget to push your header file
- All your header files should be include guarded


---

## Tasks

### 0. Poppy

![3b534d73d79949ef8b7535d462014518256953f2.jpg](assets/0bc92fd53fc819bfeb6592c25e480fcba3086a2f.jpg)

Define a new type `struct dog` with the following elements:

- `name`, type = `char *`
- `age`, type = `float`
- `owner`, type = `char *`

```
julien@ubuntu:~/0x0d. structures, typedef$ cat 0-main.c
#include <stdio.h>
#include "dog.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	struct dog my_dog;
	
	my_dog.name = "Poppy";
	my_dog.age = 3.5;
	my_dog.owner = "Bob";
	printf("My name is %s, and I am %.1f :) - Woof!\n", my_dog.name, my_dog.age);
	return (0);
}
julien@ubuntu:~/0x0d. structures, typedef$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 0-main.c -o a
julien@ubuntu:~/0x0d. structures, typedef$ ./a 
My name is Poppy, and I am 3.5 :) - Woof!
julien@ubuntu:~/0x0d. structures, typedef$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `structures_typedef`
-   File: `dog.h`

**💡 Solution — `dog.h`**

```c
#ifndef DOG_H
#define DOG_H

/**
 * struct dog - information about a dog
 * @name: dog name
 * @age: dog age
 * @owner: dog owner
 */
struct dog
{
	char *name;
	float age;
	char *owner;
};

typedef struct dog dog_t;

void init_dog(struct dog *d, char *name, float age, char *owner);
void print_dog(struct dog *d);
dog_t *new_dog(char *name, float age, char *owner);
void free_dog(dog_t *d);
#endif
```
### 1. A dog is the only thing on earth that loves you more than you love yourself

Write a function that initialize a variable of type `struct dog`

- Prototype: `void init_dog(struct dog *d, char *name, float age, char *owner);`

```
julien@ubuntu:~/0x0d. structures, typedef$ cat 1-main.c
#include <stdio.h>
#include "dog.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	struct dog my_dog;

	init_dog(&my_dog, "Poppy", 3.5, "Bob");
	printf("My name is %s, and I am %.1f :) - Woof!\n", my_dog.name, my_dog.age);
	return (0);
}
julien@ubuntu:~/0x0d. structures, typedef$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-main.c 1-init_dog.c -o b
julien@ubuntu:~/0x0d. structures, typedef$ ./b 
My name is Poppy, and I am 3.5 :) - Woof!
julien@ubuntu:~/0x0d. structures, typedef$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `structures_typedef`
-   File: `1-init_dog.c`

**💡 Solution — `1-init_dog.c`**

```c
#include "dog.h"
#include <stddef.h>

/**
 * init_dog - initializes a variable of type struct dog
 * @d: pointer to struct dog to initialize
 * @name: name to set
 * @age: age to set
 * @owner: owner to set
 *
 * Description: This function initializes the members of a struct dog
 *              with the provided values. If d is NULL, the function
 *              does nothing.
 */
void init_dog(struct dog *d, char *name, float age, char *owner)
{
	/* Si le pointeur est NULL, ne rien faire */
	if (d == NULL)
	{
		return;
	}

	/* Initialiser les membres de la structure */
	d->name = name;
	d->age = age;
	d->owner = owner;
}
```
### 2. A dog will teach you unconditional love. If you can have that in your life, things won't be too bad

![133059444_191705449326844_5921640612658819686_n.jpg](https://s3.eu-west-3.amazonaws.com/hbtn.intranet/uploads/medias/2021/3/bb940d2ab10c3a4740f3c154cb980133e65e438e.jpg%20%7C%20width%3A%20450px?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIA4MYA5JM5DUTZGMZG%2F20260821%2Feu-west-3%2Fs3%2Faws4_request&X-Amz-Date=20260821T090434Z&X-Amz-Expires=345600&X-Amz-SignedHeaders=host&X-Amz-Signature=a9c232f91bac57521228d22144a5d12bf27a3b9d55e752dd392f6655731fcb59)

Write a function that prints a `struct dog`

- Prototype: `void print_dog(struct dog *d);`
- Format: see example bellow
- You are allowed to use the standard library
- If an element of `d` is `NULL`, print `(nil)` instead of this element. (if `name` is `NULL`, print `Name: (nil)`)
- If `d` is `NULL` print nothing.

```
julien@ubuntu:~/0x0d. structures, typedef$ cat 2-main.c
#include <stdio.h>
#include "dog.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	struct dog my_dog;
	
	my_dog.name = "Poppy";
	my_dog.age = 3.5;
	my_dog.owner = "Bob";
	print_dog(&my_dog);
	return (0);
}
julien@ubuntu:~/0x0d. structures, typedef$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-main.c 2-print_dog.c -o c
julien@ubuntu:~/0x0d. structures, typedef$ ./c 
Name: Poppy
Age: 3.500000
Owner: Bob
julien@ubuntu:~/0x0d. structures, typedef$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `structures_typedef`
-   File: `2-print_dog.c`

**💡 Solution — `2-print_dog.c`**

```c
#include "dog.h"
#include <stdio.h>


/**
 * print_dog - prints a struct dog
 * @d: pointer to struct dog to print
 *
 * Description: If d is NULL, the function does nothing.
 * If a member (name or owner) is NULL, it prints (nil) instead.
*/
void print_dog(struct dog *d)
{
	/* Si le pointeur est NULL, ne rien faire */
	if (d == NULL)
	{
		return;
	}
	/* Afficher le nom (ou (nil) si NULL) */
	if (d->name == NULL)
	{
		printf("Name: (nil)\n");
	}
	else
	{
		printf("Name: %s\n", d->name);
	}
	/* Afficher l'âge */
	printf("Age: %f\n", d->age);
	/* Afficher le propriétaire (ou (nil) si NULL) */
	if (d->owner == NULL)
	{
		printf("Owner: (nil)\n");
	}
	else
	{
		printf("Owner: %s\n", d->owner);
	}

}
```
### 3. Outside of a dog, a book is a man's best friend. Inside of a dog it's too dark to read

![102883349_626931557904559_2916639952737765343_n.jpg](assets/9ef84b3fd1636992602868e45d3062719326de0e.jpg)

Define a new type `dog_t` as a new name for the type `struct dog`.

```
julien@ubuntu:~/0x0d. structures, typedef$ cat 3-main.c
#include <stdio.h>
#include "dog.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	dog_t my_dog;
	
	my_dog.name = "Poppy";
	my_dog.age = 3.5;
	my_dog.owner = "Bob";
	printf("My name is %s, and I am %.1f :) - Woof!\n", my_dog.name, my_dog.age);
	return (0);
}
julien@ubuntu:~/0x0d. structures, typedef$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 3-main.c -o d
julien@ubuntu:~/0x0d. structures, typedef$ ./d 
My name is Poppy, and I am 3.5 :) - Woof!
julien@ubuntu:~/0x0d. structures, typedef$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `structures_typedef`
-   File: `dog.h`

**💡 Solution — `dog.h`**

```c
#ifndef DOG_H
#define DOG_H

/**
 * struct dog - information about a dog
 * @name: dog name
 * @age: dog age
 * @owner: dog owner
 */
struct dog
{
	char *name;
	float age;
	char *owner;
};

typedef struct dog dog_t;

void init_dog(struct dog *d, char *name, float age, char *owner);
void print_dog(struct dog *d);
dog_t *new_dog(char *name, float age, char *owner);
void free_dog(dog_t *d);
#endif
```
### 4. A door is what a dog is perpetually on the wrong side of

![67389591_122832152350027_6797662334469847835_n.jpg](assets/8c1e394774fb8d25e0bbbb73a75ebc7de0c80745.jpg)

Write a function that creates a new dog.

- Prototype: `dog_t *new_dog(char *name, float age, char *owner);`
- You have to store a copy of `name` and `owner`
- Return `NULL` if the function fails

```
julien@ubuntu:~/0x0d. structures, typedef$ cat 4-main.c
#include <stdio.h>
#include "dog.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	dog_t *my_dog;

	my_dog = new_dog("Poppy", 3.5, "Bob");
	printf("My name is %s, and I am %.1f :) - Woof!\n", my_dog->name, my_dog->age);
	return (0);
}
julien@ubuntu:~/0x0d. structures, typedef$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 4-main.c 4-new_dog.c -o e
julien@ubuntu:~/0x0d. structures, typedef$ ./e
My name is Poppy, and I am 3.5 :) - Woof!
julien@ubuntu:~/0x0d. structures, typedef$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `structures_typedef`
-   File: `4-new_dog.c`

**💡 Solution — `4-new_dog.c`**

```c
#include <stdlib.h>
#include "dog.h"

/**
 * new_dog - creates a new dog
 * @name: name of the dog
 * @age: age of the dog
 * @owner: owner of the dog
 *
 * Return: pointer to new dog, or NULL if fail
 */
dog_t *new_dog(char *name, float age, char *owner)
{
	dog_t *d;
	int len1 = 0, len2 = 0, i;

	/* Vérifier que name et owner ne sont pas NULL */
	if (!name || !owner)
		return (NULL);

	/* Calculer la longueur de name */
	while (name[len1])
		len1++;
	/* Calculer la longueur de owner */
	while (owner[len2])
		len2++;

	/* Allouer la mémoire pour la structure dog */
	d = malloc(sizeof(dog_t));
	if (!d)
		return (NULL);

	/* Allouer la mémoire pour name */
	d->name = malloc(len1 + 1);
	if (!d->name)
	{
		free(d); /* Libérer la structure si l'allocation échoue */
		return (NULL);
	}

	/* Copier name */
	for (i = 0; i < len1; i++)
		d->name[i] = name[i];
	d->name[i] = '\0';

	/* Allouer la mémoire pour owner */
	d->owner = malloc(len2 + 1);
	if (!d->owner)
	{
		free(d->name); /* Libérer name */
		free(d); /* Libérer la structure */
		return (NULL);
	}

	/* Copier owner */
	for (i = 0; i < len2; i++)
		d->owner[i] = owner[i];
	d->owner[i] = '\0';

	/* Définir l'âge */
	d->age = age;
	/* Retourner le pointeur vers la nouvelle structure */
	return (d);
}
```
### 5. How many legs does a dog have if you call his tail a leg? Four. Saying that a tail is a leg doesn't make it a leg

![27880293_1138002236334999_8963123372636504064_n.jpg](assets/683112dbdd805c36a9b366cede0653dd80da5ec3.jpg)

Write a function that frees dogs.

- Prototype: `void free_dog(dog_t *d);`

```
julien@ubuntu:~/0x0d. structures, typedef$ cat 5-main.c
#include <stdio.h>
#include "dog.h"

/**
 * main - check the code
 *
 * Return: Always 0.
 */
int main(void)
{
	dog_t *my_dog;

	my_dog = new_dog("Poppy", 3.5, "Bob");
	printf("My name is %s, and I am %.1f :) - Woof!\n", my_dog->name, my_dog->age);
	free_dog(my_dog);
	return (0);
}
julien@ubuntu:~/0x0d. structures, typedef$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 5-main.c 5-free_dog.c 4-new_dog.c -o f
julien@ubuntu:~/0x0d. structures, typedef$ valgrind ./f
==22840== Memcheck, a memory error detector
==22840== Copyright (C) 2002-2015, and GNU GPL'd, by Julian Seward et al.
==22840== Using Valgrind-3.11.0 and LibVEX; rerun with -h for copyright info
==22840== Command: ./f
==22840== 
My name is Poppy, and I am 3.5 :) - Woof!
==22840== 
==22840== HEAP SUMMARY:
==22840==     in use at exit: 0 bytes in 0 blocks
==22840==   total heap usage: 4 allocs, 4 frees, 1,059 bytes allocated
==22840== 
==22840== All heap blocks were freed -- no leaks are possible
==22840== 
==22840== For counts of detected and suppressed errors, rerun with: -v
==22840== ERROR SUMMARY: 0 errors from 0 contexts (suppressed: 0 from 0)
julien@ubuntu:~/0x0d. structures, typedef$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `structures_typedef`
-   File: `5-free_dog.c`

**💡 Solution — `5-free_dog.c`**

```c
#include <stdlib.h>
#include "dog.h"

/**
 * free_dog - frees a dog
 * @d: pointer to dog to free
 */
void free_dog(dog_t *d)
{
	/* Si le pointeur est NULL, ne rien faire */
	if (d == NULL)
	{
		return;
	}
	/* Libérer la mémoire allouée pour name */
	free(d->name);
	/* Libérer la mémoire allouée pour owner */
	free(d->owner);
	/* Libérer la structure elle-même */
	free(d);
}
```

<!-- solution -->
