# C - Doubly linked lists

> Holberton · projet #2176 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2176

## Resources

**Read or watch**:

- [What is a Doubly Linked List](https://www.youtube.com/watch?v=k0pjD12bzP0) 

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What is a doubly linked list
- How to use doubly linked lists
- Start to look for the right source of information without too much help

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be interpreted/compiled on Ubuntu 20.04 LTS using python3 (version 3.8.5)
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project is mandatory
- Your code should use the `Betty` style. It will be checked using [betty-style.pl](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) and [betty-doc.pl](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl)
- You are not allowed to use global variables
- No more than 5 functions per file
- The only C standard library functions allowed are `malloc`, `free`, `printf` and `exit`
- In the following examples, the `main.c` files are shown as examples. You can use them to test your functions, but you don't have to push them to your repo (if you do we won't take them into account). We will use our own `main.c` files at compilation. Our `main.c` files might be different from the one shown in the examples
- The prototypes of all your functions should be included in your header file called `lists.h`
- Don't forget to push your header file
- All your header files should be include guarded

## More Info

Please use this data structure for this project:

```
/**
 * struct dlistint_s - doubly linked list
 * @n: integer
 * @prev: points to the previous node
 * @next: points to the next node
 *
 * Description: doubly linked list node structure
 * 
 */
typedef struct dlistint_s
{
	int n;
	struct dlistint_s *prev;
	struct dlistint_s *next;
} dlistint_t;
```


---

## Tasks

### 0. Print list

Write a function that prints all the elements of a `dlistint_t` list.

- Prototype: `size_t print_dlistint(const dlistint_t *h);`
- Return: the number of nodes
- Format: see example

```
julien@ubuntu:~/Doubly linked lists$ cat 0-main.c 
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include "lists.h"

/**
 * main - check the code
 *
 * Return: Always EXIT_SUCCESS.
 */
int main(void)
{
	dlistint_t *head;
	dlistint_t *new;
	dlistint_t hello = {8, NULL, NULL};
	size_t n;

	head = &hello;
	new = malloc(sizeof(dlistint_t));
	if (new == NULL)
	{
		dprintf(2, "Error: Can't malloc\n");
		return (EXIT_FAILURE);
	}
	new->n = 9;
	head->prev = new;
	new->next = head;
	new->prev = NULL;
	head = new;
	n = print_dlistint(head);
	printf("-> %lu elements\n", n);
	free(new);
	return (EXIT_SUCCESS);
}
julien@ubuntu:~/Doubly linked lists$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 0-main.c 0-print_dlistint.c -o a
julien@ubuntu:~/Doubly linked lists$ ./a 
9
8
-> 2 elements
julien@ubuntu:~/Doubly linked lists$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `doubly_linked_lists`
-   File: `0-print_dlistint.c`

**💡 Solution — `0-print_dlistint.c`**

```c
#include "lists.h"

/**
 * print_dlistint - prints all elements of a dlistint_t list
 * @h: head of the doubly linked list
 *
 * Return: number of nodes
 */
size_t print_dlistint(const dlistint_t *h)
{
	size_t temp = 0; /* compteur de noeuds */

	while (h != NULL) /* parcourt la liste */
	{
		printf("%d\n", h->n); /* affiche la valeur du noeud */
		temp++; /* incremente le compteur */
		h = h->next; /* passe au noeud suivant */
	}
	return (temp); /* retourne le nombre de noeuds */
}
```
### 1. List length

Write a function that returns the number of elements in a linked `dlistint_t` list.

- Prototype: `size_t dlistint_len(const dlistint_t *h);`

```
julien@ubuntu:~/Doubly linked lists$ cat 1-main.c 
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include "lists.h"

/**
 * main - check the code
 *
 * Return: Always EXIT_SUCCESS.
 */
int main(void)
{
	dlistint_t *head;
	dlistint_t *new;
	dlistint_t hello = {8, NULL, NULL};
	size_t n;

	head = &hello;
	new = malloc(sizeof(dlistint_t));
	if (new == NULL)
	{
		dprintf(2, "Error: Can't malloc\n");
		return (EXIT_FAILURE);
	}
	new->n = 9;
	head->prev = new;
	new->next = head;
	new->prev = NULL;
	head = new;
	n = dlistint_len(head);
	printf("-> %lu elements\n", n);
	free(new);
	return (EXIT_SUCCESS);
}
julien@ubuntu:~/Doubly linked lists$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 1-main.c 1-dlistint_len.c -o b
julien@ubuntu:~/Doubly linked lists$ ./b 
-> 2 elements
julien@ubuntu:~/Doubly linked lists$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `doubly_linked_lists`
-   File: `1-dlistint_len.c`

**💡 Solution — `1-dlistint_len.c`**

```c
#include "lists.h"

/**
 * dlistint_len - returns the number of elements in a doubly linked list
 * @h: pointer to the head of the list
 *
 * Return: the number of nodes in the list
 */
size_t dlistint_len(const dlistint_t *h)
{
	size_t temp = 0; /* compteur de noeuds */

	while (h != NULL) /* parcourt la liste */
	{
		temp++; /* incremente le compteur */
		h = h->next; /* passe au noeud suivant */
	}
	return (temp); /* retourne le nombre de noeuds */
}
```
### 2. Add node

Write a function that adds a new node at the beginning of a `dlistint_t` list.

- Prototype: `dlistint_t *add_dnodeint(dlistint_t **head, const int n);`
- Return: the address of the new element, or `NULL` if it failed

```
julien@ubuntu:~/Doubly linked lists$ cat 2-main.c 
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include "lists.h"

/**
 * main - check the code
 *
 * Return: Always EXIT_SUCCESS.
 */
int main(void)
{
	dlistint_t *head;

	head = NULL;
	add_dnodeint(&head, 0);
	add_dnodeint(&head, 1);
	add_dnodeint(&head, 2);
	add_dnodeint(&head, 3);
	add_dnodeint(&head, 4);
	add_dnodeint(&head, 98);
	add_dnodeint(&head, 402);
	add_dnodeint(&head, 1024);
	print_dlistint(head);
	return (EXIT_SUCCESS);
}
julien@ubuntu:~/Doubly linked lists$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 2-main.c 2-add_dnodeint.c 0-print_dlistint.c -o c
julien@ubuntu:~/Doubly linked lists$ ./c 
1024
402
98
4
3
2
1
0
julien@ubuntu:~/Doubly linked lists$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `doubly_linked_lists`
-   File: `2-add_dnodeint.c`

**💡 Solution — `2-add_dnodeint.c`**

```c
#include "lists.h"

/**
 * add_dnodeint - Adds a new node at the beginning of a dlistint_t list
 * @head: Pointer to a pointer to the head of the list
 * @n: Value to be stored in the new node
 *
 * Return: Address of the new element, or NULL if it failed
 */
dlistint_t *add_dnodeint(dlistint_t **head, const int n)
{
	dlistint_t *new; /* nouveau noeud a creer */

	new = malloc(sizeof(dlistint_t)); /* alloue memoire pour le noeud */
	if (new == NULL) /* verifie si allocation reussie */
	{
		return (NULL);
	}
	new->n = n; /* stocke la valeur */
	new->prev = NULL; /* pas de noeud precedent (debut de liste) */
	new->next = *head; /* pointe vers l'ancien premier noeud */

	if (*head != NULL) /* si liste non vide */
	{
		(*head)->prev = new; /* ancien premier pointe vers le nouveau */
	}
	*head = new; /* met a jour la tete de liste */
	return (new); /* retourne le nouveau noeud */
}
```
### 3. Add node at the end

Write a function that adds a new node at the end of a `dlistint_t` list.

- Prototype: `dlistint_t *add_dnodeint_end(dlistint_t **head, const int n);`
- Return: the address of the new element, or `NULL` if it failed

```
julien@ubuntu:~/Doubly linked lists$ cat 3-main.c 
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include "lists.h"

/**
 * main - check the code
 *
 * Return: Always EXIT_SUCCESS.
 */
int main(void)
{
	dlistint_t *head;

	head = NULL;
	add_dnodeint_end(&head, 0);
	add_dnodeint_end(&head, 1);
	add_dnodeint_end(&head, 2);
	add_dnodeint_end(&head, 3);
	add_dnodeint_end(&head, 4);
	add_dnodeint_end(&head, 98);
	add_dnodeint_end(&head, 402);
	add_dnodeint_end(&head, 1024);
	print_dlistint(head);
	return (EXIT_SUCCESS);
}
julien@ubuntu:~/Doubly linked lists$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 3-main.c 3-add_dnodeint_end.c 0-print_dlistint.c -o d
julien@ubuntu:~/Doubly linked lists$ ./d 
0
1
2
3
4
98
402
1024
julien@ubuntu:~/Doubly linked lists$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `doubly_linked_lists`
-   File: `3-add_dnodeint_end.c`

**💡 Solution — `3-add_dnodeint_end.c`**

```c
#include "lists.h"

/**
 * add_dnodeint_end - adds a new node at the end of a dlistint_t list
 * @head: pointer to pointer to the head of the list
 * @n: value to store in the new node
 * Return: address of the new element, or NULL if it failed
 */
dlistint_t *add_dnodeint_end(dlistint_t **head, const int n)
{
	dlistint_t *new; /* nouveau noeud a creer */
	dlistint_t *end; /* pointeur pour trouver la fin */

	new = malloc(sizeof(dlistint_t)); /* alloue memoire */
	if (new == NULL) /* verifie allocation */
	{
		return (NULL);
	}
	new->n = n; /* stocke la valeur */
	new->next = NULL; /* pas de suivant (fin de liste) */

	if (*head == NULL) /* si liste vide */
	{
		new->prev = NULL; /* pas de precedent */
		*head = new; /* nouveau devient la tete */
		return (new);
	}
	end = *head; /* commence au debut */
	while (end->next != NULL) /* cherche le dernier noeud */
	{
		end = end->next;
	}
	end->next = new; /* lie le dernier au nouveau */
	new->prev = end; /* nouveau pointe vers l'ancien dernier */
	return (end);
}
```
### 4. Free list

Write a function that frees a `dlistint_t` list.

- Prototype: `void free_dlistint(dlistint_t *head);`

```
julien@ubuntu:~/Doubly linked lists$ cat 4-main.c
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include "lists.h"

/**
 * main - check the code
 *
 * Return: Always EXIT_SUCCESS.
 */
int main(void)
{
	dlistint_t *head;

	head = NULL;
	add_dnodeint_end(&head, 0);
	add_dnodeint_end(&head, 1);
	add_dnodeint_end(&head, 2);
	add_dnodeint_end(&head, 3);
	add_dnodeint_end(&head, 4);
	add_dnodeint_end(&head, 98);
	add_dnodeint_end(&head, 402);
	add_dnodeint_end(&head, 1024);
	print_dlistint(head);
	free_dlistint(head);
	head = NULL;
	return (EXIT_SUCCESS);
}
julien@ubuntu:~/Doubly linked lists$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 4-main.c 3-add_dnodeint_end.c 0-print_dlistint.c 4-free_dlistint.c -o e
julien@ubuntu:~/Doubly linked lists$ valgrind ./e 
==4197== Memcheck, a memory error detector
==4197== Copyright (C) 2002-2015, and GNU GPL'd, by Julian Seward et al.
==4197== Using Valgrind-3.11.0 and LibVEX; rerun with -h for copyright info
==4197== Command: ./e
==4197== 
0
1
2
3
4
98
402
1024
==4197== 
==4197== HEAP SUMMARY:
==4197==     in use at exit: 0 bytes in 0 blocks
==4197==   total heap usage: 9 allocs, 9 frees, 1,216 bytes allocated
==4197== 
==4197== All heap blocks were freed -- no leaks are possible
==4197== 
==4197== For counts of detected and suppressed errors, rerun with: -v
==4197== ERROR SUMMARY: 0 errors from 0 contexts (suppressed: 0 from 0)
julien@ubuntu:~/Doubly linked lists$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `doubly_linked_lists`
-   File: `4-free_dlistint.c`

**💡 Solution — `4-free_dlistint.c`**

```c
#include "lists.h"

/**
 * free_dlistint - frees a dlistint_t doubly linked list
 * @head: pointer to the head of the list
 *
 * Description: We can safely traverse using only ->next because
 *              each node is freed only after we have moved to the next one.
 *              No need to use ->prev here.
 */
void free_dlistint(dlistint_t *head)
{
	dlistint_t *current; /* noeud courant a liberer */

	while (head != NULL) /* parcourt la liste */
	{
		current = head; /* sauvegarde le noeud actuel */
		head = head->next; /* avance au suivant avant de liberer */
		free(current); /* libere le noeud */
	}
}
```
### 5. Get node at index

Write a function that returns the nth node of a `dlistint_t` linked list.

- Prototype: `dlistint_t *get_dnodeint_at_index(dlistint_t *head, unsigned int index);`
- where `index` is the index of the node, starting from `0`
- if the node does not exist, return `NULL`

```
julien@ubuntu:~/Doubly linked lists$ cat 5-main.c
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include "lists.h"

/**
 * main - check the code
 *
 * Return: Always EXIT_SUCCESS.
 */
int main(void)
{
	dlistint_t *head;
	dlistint_t *node;

	head = NULL;
	add_dnodeint_end(&head, 0);
	add_dnodeint_end(&head, 1);
	add_dnodeint_end(&head, 2);
	add_dnodeint_end(&head, 3);
	add_dnodeint_end(&head, 4);
	add_dnodeint_end(&head, 98);
	add_dnodeint_end(&head, 402);
	add_dnodeint_end(&head, 1024);
	print_dlistint(head);
	node = get_dnodeint_at_index(head, 5);
	printf("%d\n", node->n);
	free_dlistint(head);
	head = NULL;
	return (EXIT_SUCCESS);
}
julien@ubuntu:~/Doubly linked lists$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 5-main.c 3-add_dnodeint_end.c 0-print_dlistint.c 4-free_dlistint.c 5-get_dnodeint.c -o h
julien@ubuntu:~/Doubly linked lists$ ./h
0
1
2
3
4
98
402
1024
98
julien@ubuntu:~/Doubly linked lists$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `doubly_linked_lists`
-   File: `5-get_dnodeint.c`

**💡 Solution — `5-get_dnodeint.c`**

```c
#include "lists.h"

/**
 * get_dnodeint_at_index - returns the nth node of a dlistint_t linked list
 * @head: pointer to the head of the list
 * @index: index of the node to return (starting from 0)
 *
 * Return: pointer to the nth node, or NULL if the node does not exist
 */
dlistint_t *get_dnodeint_at_index(dlistint_t *head, unsigned int index)
{
	dlistint_t *current; /* noeud courant */
	unsigned int i = 0; /* compteur de position */

	current = head; /* commence au debut */
	while (current != NULL) /* parcourt la liste */
	{
		if (i == index) /* si index trouve */
		{
			return (current); /* retourne le noeud */
		}
		i++; /* incremente la position */
		current = current->next; /* passe au suivant */
	}
	return (NULL); /* index non trouve */
}
```
### 6. Sum list

Write a function that returns the sum of all the data (n) of a `dlistint_t` linked list.

- Prototype: `int sum_dlistint(dlistint_t *head);`
- if the list is empty, return `0`

```
julien@ubuntu:~/Doubly linked lists$ cat 6-main.c 
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include "lists.h"

/**
 * main - check the code
 *
 * Return: Always EXIT_SUCCESS.
 */
int main(void)
{
	dlistint_t *head;
	int sum;

	head = NULL;
	add_dnodeint_end(&head, 0);
	add_dnodeint_end(&head, 1);
	add_dnodeint_end(&head, 2);
	add_dnodeint_end(&head, 3);
	add_dnodeint_end(&head, 4);
	add_dnodeint_end(&head, 98);
	add_dnodeint_end(&head, 402);
	add_dnodeint_end(&head, 1024);
	sum = sum_dlistint(head);
	printf("sum = %d\n", sum);
	free_dlistint(head);
	head = NULL;
	return (EXIT_SUCCESS);
}
julien@ubuntu:~/Doubly linked lists$ gcc -Wall -pedantic -Werror -Wextra 6-main.c -std=gnu89 3-add_dnodeint_end.c 4-free_dlistint.c 6-sum_dlistint.c -o i
julien@ubuntu:~/Doubly linked lists$ ./i 
sum = 1534
julien@ubuntu:~/Doubly linked lists$ 

```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `doubly_linked_lists`
-   File: `6-sum_dlistint.c`

**💡 Solution — `6-sum_dlistint.c`**

```c
#include "lists.h"

/**
 * sum_dlistint - returns the sum of all the data (n) of a dlistint_t list
 * @head: pointer to the head of the doubly linked list
 *
 * Return: sum of all n values, or 0 if the list is empty
 */
int sum_dlistint(dlistint_t *head)
{
	int sum = 0; /* somme des valeurs */

	while (head != NULL) /* parcourt la liste */
	{
		sum += head->n; /* ajoute la valeur du noeud */
		head = head->next; /* passe au suivant */
	}
	return (sum); /* retourne la somme totale */
}
```
### 7. Insert at index

Write a function that inserts a new node at a given position.

- Prototype: `dlistint_t *insert_dnodeint_at_index(dlistint_t **h, unsigned int idx, int n);`
- where `idx` is the index of the list where the new node should be added. Index starts at `0`
- Returns: the address of the new node, or `NULL` if it failed
- if it is not possible to add the new node at index `idx`, do not add the new node and return `NULL`

Your files `2-add_dnodeint.c` and `3-add_dnodeint_end.c` will be compiled during the correction

```
julien@ubuntu:~/Doubly linked lists$ cat 7-main.c
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include "lists.h"

/**
 * main - check the code
 *
 * Return: Always EXIT_SUCCESS.
 */
int main(void)
{
	dlistint_t *head;

	head = NULL;
	add_dnodeint_end(&head, 0);
	add_dnodeint_end(&head, 1);
	add_dnodeint_end(&head, 2);
	add_dnodeint_end(&head, 3);
	add_dnodeint_end(&head, 4);
	add_dnodeint_end(&head, 98);
	add_dnodeint_end(&head, 402);
	add_dnodeint_end(&head, 1024);
	print_dlistint(head);
	printf("-----------------\n");
	insert_dnodeint_at_index(&head, 5, 4096);
	print_dlistint(head);
	free_dlistint(head);
	head = NULL;
	return (EXIT_SUCCESS);
}
julien@ubuntu:~/Doubly linked lists$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 7-main.c 2-add_dnodeint.c 3-add_dnodeint_end.c 0-print_dlistint.c 4-free_dlistint.c 7-insert_dnodeint.c -o j
julien@ubuntu:~/Doubly linked lists$ ./j 
0
1
2
3
4
98
402
1024
-----------------
0
1
2
3
4
4096
98
402
1024
julien@ubuntu:~/Doubly linked lists$
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `doubly_linked_lists`
-   File: `7-insert_dnodeint.c, 2-add_dnodeint.c, 3-add_dnodeint_end.c`

**💡 Solution — `7-insert_dnodeint.c`**

```c
#include "lists.h"

/**
 * insert_dnodeint_at_index - inserts a new node at a given position
 * @h: double pointer to the head of the list
 * @idx: index where the new node should be inserted (starting from 0)
 * @n: value to store in the new node
 *
 * Return: address of the new node, or NULL if it failed
 */
dlistint_t *insert_dnodeint_at_index(dlistint_t **h, unsigned int idx, int n)
{
	dlistint_t *current; /* noeud courant */
	dlistint_t *new; /* nouveau noeud */
	unsigned int i; /* compteur de position */

	if (idx == 0) /* insertion au debut */
	{
		return (add_dnodeint(h, n)); /* utilise add_dnodeint */
	}
	current = *h; /* commence au debut */
	i = 0;

	while (current != NULL && i < idx - 1) /* cherche position idx-1 */
	{
		current = current->next;
		i++;
	}
	if (current == NULL) /* index hors limites */
	{
		return (NULL);
	}
	if (current->next == NULL) /* insertion a la fin */
	{
		return (add_dnodeint_end(h, n)); /* utilise add_dnodeint_end */
	}

	new = malloc(sizeof(dlistint_t)); /* alloue memoire */
	if (new == NULL) /* verifie allocation */
	{
		return (NULL);
	}
	new->n = n; /* stocke la valeur */
	new->next = current->next; /* nouveau pointe vers le suivant */
	new->prev = current; /* nouveau pointe vers le precedent */

	if (current->next != NULL) /* si suivant existe */
	{
		current->next->prev = new; /* suivant pointe vers nouveau */
	}
	current->next = new; /* precedent pointe vers nouveau */
	return (new); /* retourne le nouveau noeud */
}
```

**💡 Solution — `2-add_dnodeint.c`**

```c
#include "lists.h"

/**
 * add_dnodeint - Adds a new node at the beginning of a dlistint_t list
 * @head: Pointer to a pointer to the head of the list
 * @n: Value to be stored in the new node
 *
 * Return: Address of the new element, or NULL if it failed
 */
dlistint_t *add_dnodeint(dlistint_t **head, const int n)
{
	dlistint_t *new; /* nouveau noeud a creer */

	new = malloc(sizeof(dlistint_t)); /* alloue memoire pour le noeud */
	if (new == NULL) /* verifie si allocation reussie */
	{
		return (NULL);
	}
	new->n = n; /* stocke la valeur */
	new->prev = NULL; /* pas de noeud precedent (debut de liste) */
	new->next = *head; /* pointe vers l'ancien premier noeud */

	if (*head != NULL) /* si liste non vide */
	{
		(*head)->prev = new; /* ancien premier pointe vers le nouveau */
	}
	*head = new; /* met a jour la tete de liste */
	return (new); /* retourne le nouveau noeud */
}
```

**💡 Solution — `3-add_dnodeint_end.c`**

```c
#include "lists.h"

/**
 * add_dnodeint_end - adds a new node at the end of a dlistint_t list
 * @head: pointer to pointer to the head of the list
 * @n: value to store in the new node
 * Return: address of the new element, or NULL if it failed
 */
dlistint_t *add_dnodeint_end(dlistint_t **head, const int n)
{
	dlistint_t *new; /* nouveau noeud a creer */
	dlistint_t *end; /* pointeur pour trouver la fin */

	new = malloc(sizeof(dlistint_t)); /* alloue memoire */
	if (new == NULL) /* verifie allocation */
	{
		return (NULL);
	}
	new->n = n; /* stocke la valeur */
	new->next = NULL; /* pas de suivant (fin de liste) */

	if (*head == NULL) /* si liste vide */
	{
		new->prev = NULL; /* pas de precedent */
		*head = new; /* nouveau devient la tete */
		return (new);
	}
	end = *head; /* commence au debut */
	while (end->next != NULL) /* cherche le dernier noeud */
	{
		end = end->next;
	}
	end->next = new; /* lie le dernier au nouveau */
	new->prev = end; /* nouveau pointe vers l'ancien dernier */
	return (end);
}
```
### 8. Delete at index

Write a function that deletes the node at index `index` of a `dlistint_t` linked list.

- Prototype: `int delete_dnodeint_at_index(dlistint_t **head, unsigned int index);`
- where `index` is the index of the node that should be deleted. Index starts at `0`
- Returns: `1` if it succeeded, `-1` if it failed

```
julien@ubuntu:~/Doubly linked lists$ cat 8-main.c
#include <stdlib.h>
#include <string.h>
#include <stdio.h>
#include "lists.h"

/**
 * main - check the code
 *
 * Return: Always EXIT_SUCCESS.
 */
int main(void)
{
	dlistint_t *head;

	head = NULL;
	add_dnodeint_end(&head, 0);
	add_dnodeint_end(&head, 1);
	add_dnodeint_end(&head, 2);
	add_dnodeint_end(&head, 3);
	add_dnodeint_end(&head, 4);
	add_dnodeint_end(&head, 98);
	add_dnodeint_end(&head, 402);
	add_dnodeint_end(&head, 1024);
	print_dlistint(head);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 5);
	print_dlistint(head);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	print_dlistint(head);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	print_dlistint(head);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	print_dlistint(head);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	print_dlistint(head);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	print_dlistint(head);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	print_dlistint(head);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	printf("-----------------\n");
	delete_dnodeint_at_index(&head, 0);
	print_dlistint(head);
	return (0);
}
julien@ubuntu:~/Doubly linked lists$ gcc -Wall -pedantic -Werror -Wextra -std=gnu89 8-main.c 3-add_dnodeint_end.c 0-print_dlistint.c 4-free_dlistint.c 8-delete_dnodeint.c -o k
julien@ubuntu:~/Doubly linked lists$ ./k
0
1
2
3
4
98
402
1024
-----------------
0
1
2
3
4
402
1024
-----------------
1
2
3
4
402
1024
-----------------
2
3
4
402
1024
-----------------
3
4
402
1024
-----------------
4
402
1024
-----------------
402
1024
-----------------
1024
-----------------
-----------------
-----------------
-----------------
-----------------
-----------------
-----------------
-----------------
-----------------
-----------------
julien@ubuntu:~/Doubly linked lists$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-low_level_programming`
-   Directory: `doubly_linked_lists`
-   File: `8-delete_dnodeint.c`

**💡 Solution — `8-delete_dnodeint.c`**

```c
#include "lists.h"

/**
 * delete_dnodeint_at_index - deletes the node at index of a dlistint_t list
 * @head: double pointer to the head of the list
 * @index: index of the node to delete, starting at 0
 *
 * Return: 1 if succeeded, -1 if failed
 */
int delete_dnodeint_at_index(dlistint_t **head, unsigned int index)
{
	dlistint_t *current; /* noeud a supprimer */
	unsigned int i; /* compteur de position */

	if (head == NULL || *head == NULL) /* liste vide ou invalide */
		return (-1);

	current = *head; /* commence au debut */

	for (i = 0; i < index; i++) /* cherche le noeud a l'index */
	{
		if (current == NULL) /* index hors limites */
			return (-1);
		current = current->next;
	}

	if (current == NULL) /* noeud n'existe pas */
		return (-1);

	if (current->prev == NULL) /* suppression du premier noeud */
	{
		*head = current->next; /* met a jour la tete */
		if (*head != NULL) /* si nouveau premier existe */
			(*head)->prev = NULL; /* pas de precedent */
	}
	else /* suppression au milieu ou fin */
	{
		current->prev->next = current->next; /* lie precedent au suivant */
		if (current->next != NULL) /* si suivant existe */
			current->next->prev = current->prev; /* lie suivant au precedent */
	}

	free(current); /* libere le noeud */
	return (1); /* succes */
}
```

<!-- solution -->
