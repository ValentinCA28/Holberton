# C - Sorting algorithms & Big O

> Holberton · projet #2179 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2179

<img src="assets/willy-wonka.png" /><br />
<br />

## Background Context

This project is meant to be done by groups of two students. Each group of two should [pair program](https://en.wikipedia.org/wiki/Pair_programming) for at least the mandatory part.

## Resources

**Read or watch**:

- [Sorting algorithm](https://en.wikipedia.org/wiki/Sorting_algorithm) 
- [Big O notation](https://stackoverflow.com/questions/487258/what-is-a-plain-english-explanation-of-big-o-notation) 
- [Sorting algorithms animations](https://www.toptal.com/developers/sorting-algorithms) 
- [15 sorting algorithms in 6 minutes](https://www.youtube.com/watch?v=kPRA0W1kECg) (*<b>WARNING</b>: The following video can trigger seizure/epilepsy. It is not required for the project, as it is only a funny visualization of different sorting algorithms*)

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- At least four different sorting algorithms
- What is the Big O notation, and how to evaluate the time complexity of an algorithm
- How to select the best sorting algorithm for a given input
- What is a stable sorting algorithm

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be compiled on Ubuntu 20.04 LTS using gcc, using the options -Wall -Werror -Wextra -pedantic -std=gnu89
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project, is mandatory
- Your code should use the `Betty` style. It will be checked using [betty-style.pl](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) and [betty-doc.pl](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl)
- You are not allowed to use global variables
- No more than 5 functions per file
- Unless specified otherwise, you are not allowed to use the standard library. Any use of functions like *printf, puts, ...* is totally forbidden.
- In the following examples, the `main.c` files are shown as examples. You can use them to test your functions, but you don't have to push them to your repo (if you do we won't take them into account). We will use our own `main.c` files at compilation. Our `main.c` files might be different from the one shown in the examples
- The prototypes of all your functions should be included in your header file called `sort.h`
- Don't forget to push your header file
- All your header files should be include guarded
- A list/array does not need to be sorted if its size is less than 2.

### GitHub
**There should be one project repository per group. If you clone/fork/whatever a project repository with the same name before the second deadline, you risk a 0% score.**

## More Info

### Data Structure and Functions

- For this project you are given the following `print_array`, and `print_list` functions:

```
#include <stdlib.h>
#include <stdio.h>

/**
 * print_array - Prints an array of integers
 *
 * @array: The array to be printed
 * @size: Number of elements in @array
 */
void print_array(const int *array, size_t size)
{
	size_t i;

	i = 0;
	while (array && i < size)
	{
		if (i > 0)
			printf(", ");
		printf("%d", array[i]);
		++i;
	}
	printf("\n");
}
```

```
#include <stdio.h>
#include "sort.h"

/**
 * print_list - Prints a list of integers
 *
 * @list: The list to be printed
 */
void print_list(const listint_t *list)
{
	int i;

	i = 0;
	while (list)
	{
		if (i > 0)
			printf(", ");
		printf("%d", list->n);
		++i;
		list = list->next;
	}
	printf("\n");
}
```

- Our files `print_array.c` and `print_list.c` (containing the `print_array` and `print_list` functions) will be compiled with your functions during the correction.
- Please declare the prototype of the functions `print_array` and `print_list` in your `sort.h` header file
- Please use the following data structure for doubly linked list:

```
/**
 * struct listint_s - Doubly linked list node
 *
 * @n: Integer stored in the node
 * @prev: Pointer to the previous element of the list
 * @next: Pointer to the next element of the list
 */
typedef struct listint_s
{
	const int n;
	struct listint_s *prev;
	struct listint_s *next;
} listint_t;
```

Please, note this format is used for Quiz and Task questions.
    
- `O(1)`
- `O(n)`
- `O(n!)`
- n square -> `O(n^2)`
- log(n) -> `O(log(n))`
- n * log(n) -> `O(nlog(n))`
- n + k -> `O(n+k)`
- ...

Please use the "short" notation (don't use constants). Example: `O(nk)` or `O(wn)` should be written `O(n)`.
If an answer is required within a file, all your answers files must have a newline at the end.


### Tests

Here is a quick tip to help you test your sorting algorithms with big sets of random integers: [Random.org](https://www.random.org/integer-sets/)


---

## Tasks

### 0. Bubble sort

<iframe width="560" height="315" src="https://www.youtube.com/embed/lyZQPjUT5B4" frameborder="0" allowfullscreen></iframe><br />
<br />

Write a function that sorts an array of integers in ascending order using the [Bubble sort](https://en.wikipedia.org/wiki/Bubble_sort) algorithm

- Prototype: `void bubble_sort(int *array, size_t size);`
- You're expected to print the `array` after each time you swap two elements (See example below)

Write in the file `0-O`, the big O notations of the time complexity of the Bubble sort algorithm, with 1 notation per line:

- in the best case
- in the average case
- in the worst case

```
alex@/tmp/sort$ cat 0-main.c 
#include <stdio.h>
#include <stdlib.h>
#include "sort.h"

/**
 * main - Entry point
 *
 * Return: Always 0
 */
int main(void)
{
	int array[] = {19, 48, 99, 71, 13, 52, 96, 73, 86, 7};
	size_t n = sizeof(array) / sizeof(array[0]);

	print_array(array, n);
	printf("\n");
	bubble_sort(array, n);
	printf("\n");
	print_array(array, n);
	return (0);
}
alex@/tmp/sort$ gcc -Wall -Wextra -Werror -pedantic 0-bubble_sort.c 0-main.c print_array.c -o bubble
alex@/tmp/sort$ ./bubble
19, 48, 99, 71, 13, 52, 96, 73, 86, 7

19, 48, 71, 99, 13, 52, 96, 73, 86, 7
19, 48, 71, 13, 99, 52, 96, 73, 86, 7
19, 48, 71, 13, 52, 99, 96, 73, 86, 7
19, 48, 71, 13, 52, 96, 99, 73, 86, 7
19, 48, 71, 13, 52, 96, 73, 99, 86, 7
19, 48, 71, 13, 52, 96, 73, 86, 99, 7
19, 48, 71, 13, 52, 96, 73, 86, 7, 99
19, 48, 13, 71, 52, 96, 73, 86, 7, 99
19, 48, 13, 52, 71, 96, 73, 86, 7, 99
19, 48, 13, 52, 71, 73, 96, 86, 7, 99
19, 48, 13, 52, 71, 73, 86, 96, 7, 99
19, 48, 13, 52, 71, 73, 86, 7, 96, 99
19, 13, 48, 52, 71, 73, 86, 7, 96, 99
19, 13, 48, 52, 71, 73, 7, 86, 96, 99
13, 19, 48, 52, 71, 73, 7, 86, 96, 99
13, 19, 48, 52, 71, 7, 73, 86, 96, 99
13, 19, 48, 52, 7, 71, 73, 86, 96, 99
13, 19, 48, 7, 52, 71, 73, 86, 96, 99
13, 19, 7, 48, 52, 71, 73, 86, 96, 99
13, 7, 19, 48, 52, 71, 73, 86, 96, 99
7, 13, 19, 48, 52, 71, 73, 86, 96, 99

7, 13, 19, 48, 52, 71, 73, 86, 96, 99
alex@/tmp/sort$ 
```

**Repo:**

-   GitHub repository: `holbertonschool-sorting_algorithms`
-   File: `0-bubble_sort.c, 0-O`

**💡 Solution — `0-bubble_sort.c`**

```c
#include "sort.h"
/**
 * bubble_sort - Sorts an array of integers
 * in ascending order using Bubble Sort
 * @array: Pointer to the array to sort
 * @size: Number of elements in the array
 *
 * Description: Prints the array after each swap
 */
void bubble_sort(int *array, size_t size)
{
	size_t i, j;
	int temp;
	int swapped;

	/* Si le tableau est NULL ou a moins de 2 éléments, rien à trier */
	if (array == NULL || size < 2)
		return;

	/* Parcourir le tableau plusieurs fois */
	for (i = 0; i < size - 1; i++)
	{
		swapped = 0; /* Flag pour détecter si un échange a eu lieu */

		/* Comparer les éléments adjacents */
		for (j = 0; j < size - i - 1; j++)
		{
			/* Si l'élément actuel est plus grand que le suivant */
			if (array[j] > array[j + 1])
			{
				/* Échanger les deux éléments */
				temp = array[j];
				array[j] = array[j + 1];
				array[j + 1] = temp;
				swapped = 1; /* Marquer qu'un échange a eu lieu */
				print_array(array, size); /* Afficher le tableau après l'échange */
			}
		}
		/* Si aucun échange n'a eu lieu, le tableau est déjà trié */
		if (swapped == 0)
			break;
	}
}
```

**💡 Solution — `0-O`**

```
O(n)
O(n^2)
O(n^2)
```
### 1. Insertion sort

<iframe width="560" height="315" src="https://www.youtube.com/embed/ROalU379l3U" frameborder="0" allowfullscreen></iframe><br />
<br />

Write a function that sorts a doubly linked list of integers in ascending order using the [Insertion sort](https://en.wikipedia.org/wiki/Insertion_sort) algorithm

- Prototype: `void insertion_sort_list(listint_t **list);`
- You are not allowed to modify the integer `n` of a node. You have to swap the nodes themselves.
- You're expected to print the `list` after each time you swap two elements (See example below)

Write in the file `1-O`, the big O notations of the time complexity of the Insertion sort algorithm, with 1 notation per line:

- in the best case
- in the average case
- in the worst case

```
alex@/tmp/sort$ cat 1-main.c
#include <stdio.h>
#include <stdlib.h>
#include "sort.h"

/**
 * create_listint - Creates a doubly linked list from an array of integers
 *
 * @array: Array to convert to a doubly linked list
 * @size: Size of the array
 *
 * Return: Pointer to the first element of the created list. NULL on failure
 */
listint_t *create_listint(const int *array, size_t size)
{
	listint_t *list;
	listint_t *node;
	int *tmp;

	list = NULL;
	while (size--)
	{
		node = malloc(sizeof(*node));
		if (!node)
			return (NULL);
		tmp = (int *)&node->n;
		*tmp = array[size];
		node->next = list;
		node->prev = NULL;
		list = node;
		if (list->next)
			list->next->prev = list;
	}
	return (list);
}

/**
 * main - Entry point
 *
 * Return: Always 0
 */
int main(void)
{
	listint_t *list;
	int array[] = {19, 48, 99, 71, 13, 52, 96, 73, 86, 7};
	size_t n = sizeof(array) / sizeof(array[0]);

	list = create_listint(array, n);
	if (!list)
		return (1);
	print_list(list);
	printf("\n");
	insertion_sort_list(&list);
	printf("\n");
	print_list(list);
	return (0);
}
alex@/tmp/sort$ gcc -Wall -Wextra -Werror -pedantic 1-main.c 1-insertion_sort_list.c print_list.c -o insertion
alex@/tmp/sort$ ./insertion
19, 48, 99, 71, 13, 52, 96, 73, 86, 7

19, 48, 71, 99, 13, 52, 96, 73, 86, 7
19, 48, 71, 13, 99, 52, 96, 73, 86, 7
19, 48, 13, 71, 99, 52, 96, 73, 86, 7
19, 13, 48, 71, 99, 52, 96, 73, 86, 7
13, 19, 48, 71, 99, 52, 96, 73, 86, 7
13, 19, 48, 71, 52, 99, 96, 73, 86, 7
13, 19, 48, 52, 71, 99, 96, 73, 86, 7
13, 19, 48, 52, 71, 96, 99, 73, 86, 7
13, 19, 48, 52, 71, 96, 73, 99, 86, 7
13, 19, 48, 52, 71, 73, 96, 99, 86, 7
13, 19, 48, 52, 71, 73, 96, 86, 99, 7
13, 19, 48, 52, 71, 73, 86, 96, 99, 7
13, 19, 48, 52, 71, 73, 86, 96, 7, 99
13, 19, 48, 52, 71, 73, 86, 7, 96, 99
13, 19, 48, 52, 71, 73, 7, 86, 96, 99
13, 19, 48, 52, 71, 7, 73, 86, 96, 99
13, 19, 48, 52, 7, 71, 73, 86, 96, 99
13, 19, 48, 7, 52, 71, 73, 86, 96, 99
13, 19, 7, 48, 52, 71, 73, 86, 96, 99
13, 7, 19, 48, 52, 71, 73, 86, 96, 99
7, 13, 19, 48, 52, 71, 73, 86, 96, 99

7, 13, 19, 48, 52, 71, 73, 86, 96, 99
alex@/tmp/sort$
```

**Repo:**

-   GitHub repository: `holbertonschool-sorting_algorithms`
-   File: `1-insertion_sort_list.c, 1-O`

**💡 Solution — `1-insertion_sort_list.c`**

```c
#include "sort.h"

/**
 * swap_nodes - Swaps two adjacent nodes in a doubly linked list
 * @list: Pointer to the head of the list (to update if head changes)
 * @node1: First node (will become after node2 after swap)
 * @node2: Second node (will become before node1 after swap)
 */
void swap_nodes(listint_t **list, listint_t *node1, listint_t *node2)
{
	/* Vérifier que les deux nœuds existent */
	if (!node1 || !node2)
		return;

	/* Connecter le nœud précédent de node1 à node2 */
	if (node1->prev)
		node1->prev->next = node2;
	/* Mettre à jour les liens de node2 pour prendre la place de node1 */
	node2->prev = node1->prev;
	node1->prev = node2;
	node1->next = node2->next;
	/* Connecter le nœud suivant de node2 à node1 */
	if (node2->next)
		node2->next->prev = node1;
	node2->next = node1;

	/* Si node2 devient le premier nœud, mettre à jour la tête de liste */
	if (!node2->prev)
		*list = node2;
}

/**
 * insertion_sort_list - Sorts a doubly linked list of integers in ascending
 * order using the Insertion sort algorithm
 * @list: Pointer to the head of the list
 */
void insertion_sort_list(listint_t **list)
{
	listint_t *current, *insertion;

	/* Vérifier que la liste existe et contient au moins 2 éléments */
	if (!list || !*list || !(*list)->next)
		return;

	/* Commencer avec le deuxième nœud */
	current = (*list)->next;
	while (current)
	{
		insertion = current;
		current = current->next; /* Passer au nœud suivant avant les échanges */
		/* Tant que le nœud est plus petit que son précédent, l'échanger */
		while (insertion->prev && insertion->n < insertion->prev->n)
		{
			swap_nodes(list, insertion->prev, insertion);
			print_list(*list); /* Afficher après chaque échange */
		}
	}
}
```

**💡 Solution — `1-O`**

```
O(n)
O(n^2)
O(n^2)
```
### 2. Selection sort

<iframe width="560" height="315" src="https://www.youtube.com/embed/Ns4TPTC8whw" frameborder="0" allowfullscreen></iframe><br />
<br />

Write a function that sorts an array of integers in ascending order using the [Selection sort](https://en.wikipedia.org/wiki/Selection_sort) algorithm

- Prototype: `void selection_sort(int *array, size_t size);`
- You're expected to print the `array` after each time you swap two elements (See example below)

Write in the file `2-O`, the big O notations of the time complexity of the Selection sort algorithm, with 1 notation per line:

- in the best case
- in the average case
- in the worst case

```
alex@/tmp/sort$ cat 2-main.c
#include <stdio.h>
#include <stdlib.h>
#include "sort.h"

/**
 * main - Entry point
 *
 * Return: Always 0
 */
int main(void)
{
	int array[] = {19, 48, 99, 71, 13, 52, 96, 73, 86, 7};
	size_t n = sizeof(array) / sizeof(array[0]);

	print_array(array, n);
	printf("\n");
	selection_sort(array, n);
	printf("\n");
	print_array(array, n);
	return (0);
}
alex@/tmp/sort$ gcc -Wall -Wextra -Werror -pedantic 2-main.c 2-selection_sort.c print_array.c -o select
alex@/tmp/sort$ ./select
19, 48, 99, 71, 13, 52, 96, 73, 86, 7

7, 48, 99, 71, 13, 52, 96, 73, 86, 19
7, 13, 99, 71, 48, 52, 96, 73, 86, 19
7, 13, 19, 71, 48, 52, 96, 73, 86, 99
7, 13, 19, 48, 71, 52, 96, 73, 86, 99
7, 13, 19, 48, 52, 71, 96, 73, 86, 99
7, 13, 19, 48, 52, 71, 73, 96, 86, 99
7, 13, 19, 48, 52, 71, 73, 86, 96, 99

7, 13, 19, 48, 52, 71, 73, 86, 96, 99
alex@/tmp/sort$
```

**Repo:**

-   GitHub repository: `holbertonschool-sorting_algorithms`
-   File: `2-selection_sort.c, 2-O`

**💡 Solution — `2-selection_sort.c`**

```c
#include <stdio.h>
#include "sort.h"

/**
 * selection_sort - Sorts an array using selection sort algorithm
 * @array: Pointer to the array to sort
 * @size: Number of elements in the array
 *
 * Description: Sorts array in ascending order, prints after each swap
 */
void selection_sort(int *array, size_t size)
{
	size_t minIdx;
	int temp;
	size_t i, j;

	/* Parcourir chaque position du tableau */
	for (i = 0; i < size - 1; i++)
	{
		/* Considérer la position actuelle comme le minimum */
		minIdx = i;

		/* Chercher le plus petit élément dans la partie non triée */
		for (j = i + 1; j < size; j++)
		{
			if (array[j] < array[minIdx])
				minIdx = j; /* Mettre à jour l'index du minimum */
		}

		/* Si un élément plus petit a été trouvé, l'échanger */
		if (minIdx != i)
		{
			temp = array[i];
			array[i] = array[minIdx];
			array[minIdx] = temp;

			print_array(array, size); /* Afficher après l'échange */
		}
	}
}
```

**💡 Solution — `2-O`**

```
O(n^2)
O(n^2)
O(n^2)
```
### 3. Quick sort

<iframe width="560" height="315" src="https://www.youtube.com/embed/ywWBy6J5gz8" frameborder="0" allowfullscreen></iframe><br />
<br />

Write a function that sorts an array of integers in ascending order using the [Quick sort](https://en.wikipedia.org/wiki/Quicksort) algorithm

- Prototype: `void quick_sort(int *array, size_t size);`
- You must implement the `Lomuto` partition scheme.
- The pivot should always be the last element of the partition being sorted.
- You're expected to print the `array` after each time you swap two elements (See example below)

Write in the file `3-O`, the big O notations of the time complexity of the Quick sort algorithm, with 1 notation per line:

- in the best case
- in the average case
- in the worst case

```
alex@/tmp/sort$ cat 3-main.c
#include <stdio.h>
#include <stdlib.h>
#include "sort.h"

/**
 * main - Entry point
 *
 * Return: Always 0
 */
int main(void)
{
	int array[] = {19, 48, 99, 71, 13, 52, 96, 73, 86, 7};
	size_t n = sizeof(array) / sizeof(array[0]);

	print_array(array, n);
	printf("\n");
	quick_sort(array, n);
	printf("\n");
	print_array(array, n);
	return (0);
}
alex@/tmp/sort$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 3-main.c 3-quick_sort.c print_array.c -o quick

alex@/tmp/sort$ ./quick
19, 48, 99, 71, 13, 52, 96, 73, 86, 7

7, 48, 99, 71, 13, 52, 96, 73, 86, 19
7, 13, 99, 71, 48, 52, 96, 73, 86, 19
7, 13, 19, 71, 48, 52, 96, 73, 86, 99
7, 13, 19, 71, 48, 52, 73, 96, 86, 99
7, 13, 19, 71, 48, 52, 73, 86, 96, 99
7, 13, 19, 48, 71, 52, 73, 86, 96, 99
7, 13, 19, 48, 52, 71, 73, 86, 96, 99

7, 13, 19, 48, 52, 71, 73, 86, 96, 99
alex@/tmp/sort$
```

**Repo:**

-   GitHub repository: `holbertonschool-sorting_algorithms`
-   File: `3-quick_sort.c, 3-O`

**💡 Solution — `3-quick_sort.c`**

```c
#include "sort.h"

/**
* swap_node - Swaps the values of two integers using their pointers.
*
* This function exchanges the values pointed to by node1 and node2.
* It uses a temporary variable to hold one value during the swap.
* @node1: Pointer to the first integer.
* @node2: Pointer to the second integer.
*/
void swap_node(int *node1, int *node2)
{
	/* Échanger les valeurs de deux entiers */
	int temp = *node1;
	*node1 = *node2;
	*node2 = temp;
}

/**
* partition - Partitions the array around a pivot for QuickSort.
* @array: The array to partition.
* @min: The starting index of the subarray.
* @max: The ending index of the subarray.
* @size: Elements of array
* Return: The final index of the pivot.
*/
int partition(int array[], int min, int max, size_t size)
{
	int j;
	int pivot = array[max]; /* Choisir le dernier élément comme pivot */
	int i = min - 1; /* Index du plus petit élément */

	/* Parcourir le sous-tableau */
	for (j = min; j < max; j++)
	{
		/* Si l'élément est plus petit que le pivot */
		if (array[j] < pivot)
		{
			i++; /* Incrémenter l'index du plus petit élément */
			/* Échanger si les indices sont différents et les valeurs aussi */
			if (i != j && array[i] != array[j])
			{
				swap_node(&array[i], &array[j]);
				print_array(array, size);
			}
		}
	}
	/* Placer le pivot à sa position finale */
	if ((i + 1) != max && array[i + 1] != array[max])
	{
		swap_node(&array[i + 1], &array[max]);
		print_array(array, size);
	}
	return (i + 1); /* Retourner la position finale du pivot */
}

/**
* quicksort_index - Recursively sorts a subarray using QuickSort.
* @array: The array to sort.
* @min: The starting index of the subarray.
* @max: The ending index of the subarray.
* @size: Elements of array
*/
void quicksort_index(int *array, int min, int max, size_t size)
{
	/* Si le sous-tableau contient plus d'un élément */
	if (min < max)
	{
		/* Partitionner et obtenir l'index du pivot */
		int pivot_index = partition(array, min, max, size);

		/* Trier récursivement la partie gauche (avant le pivot) */
		quicksort_index(array, min, pivot_index - 1, size);
		/* Trier récursivement la partie droite (après le pivot) */
		quicksort_index(array, pivot_index + 1, max, size);
	}
}

/**
* quick_sort - Sorts an array of integers using QuickSort.
* @array: The array of integers to sort.
* @size: The number of elements in the array.
*/
void quick_sort(int *array, size_t size)
{
	/* Si le tableau est NULL ou a moins de 2 éléments, rien à trier */
	if (array == NULL || size < 2)
		return;
	/* Lancer le tri rapide sur tout le tableau */
	quicksort_index(array, 0, (int)size - 1, size);
}
```

**💡 Solution — `3-O`**

```
O(nlog(n))
O(nlog(n))
O(n^2)
```

<!-- solution -->
