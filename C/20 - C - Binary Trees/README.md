# C - Binary Trees

> Holberton · projet #2189 · **SEIP - Part 1**  
> https://intranet.hbtn.io/projects/2189

## Resources

**Read or watch**:

- [Binary tree](https://en.wikipedia.org/wiki/Binary_tree) (*note the first line: `Not to be confused with B-tree.`*)
- [Data Structure and Algorithms - Tree](https://www.tutorialspoint.com/data_structures_algorithms/tree_data_structure.htm) 
- [Tree Traversal](https://www.tutorialspoint.com/data_structures_algorithms/tree_traversal.htm) 
- [Binary Search Tree](https://en.wikipedia.org/wiki/Binary_search_tree) 
- [Data structures: Binary Tree](https://www.youtube.com/watch?v=H5JubkIy_p8) 

## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

### General

- What is a binary tree
- What is the difference between a binary tree and a Binary Search Tree
- What is the possible gain in terms of time complexity compared to linked lists
- What are the depth, the height, the size of a binary tree
- What are the different traversal methods to go through a binary tree
- What is a complete, a full, a perfect, a balanced binary tree

## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`
- All your files will be compiled on Ubuntu 20.04 LTS using gcc, using the options -Wall -Werror -Wextra -pedantic -std=gnu89
- All your files should end with a new line
- A `README.md` file, at the root of the folder of the project, is mandatory
- Your code should use the `Betty` style. It will be checked using [betty-style.pl](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) and [betty-doc.pl](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl)
- You are not allowed to use global variables
- No more than 5 functions per file
- You are allowed to use the standard library
- In the following examples, the `main.c` files are shown as examples. You can use them to test your functions, but you don't have to push them to your repo (if you do we won't take them into account). We will use our own `main.c` files at compilation. Our `main.c` files might be different from the one shown in the examples
- The prototypes of all your functions should be included in your header file called `binary_trees.h`
- Don't forget to push your header file
- All your header files should be include guarded

### GitHub
**There should be one project repository per group. If you clone/fork/whatever a project repository with the same name before the second deadline, you risk a 0% score.**

## More Info

### Data structures

Please use the following data structures and types for binary trees. Don't forget to include them in your header file.

#### Basic Binary Tree

```
/**
 * struct binary_tree_s - Binary tree node
 *
 * @n: Integer stored in the node
 * @parent: Pointer to the parent node
 * @left: Pointer to the left child node
 * @right: Pointer to the right child node
 */
struct binary_tree_s
{
	int n;
	struct binary_tree_s *parent;
	struct binary_tree_s *left;
	struct binary_tree_s *right;
};

typedef struct binary_tree_s binary_tree_t;
```

#### Binary Search Tree

```
typedef struct binary_tree_s bst_t;
```

#### AVL Tree

```
typedef struct binary_tree_s avl_t;
```

#### Max Binary Heap

```
typedef struct binary_tree_s heap_t;
```

**Note:** For tasks 0 to 23 (included), you have to deal with simple binary trees. They are not BSTs, thus they don't follow any kind of rule.

### Print function

To match the examples in the tasks, you are given [this function](https://github.com/hs-hq/0x1C.c)

This function is used only for visualization purposes. You don't have to push it to your repo. It may not be used during the correction


---

## Tasks

### 0. New node

Write a function that creates a binary tree node

- Prototype: `binary_tree_t *binary_tree_node(binary_tree_t *parent, int value);`
- Where `parent` is a pointer to the parent node of the node to create
- And `value` is the value to put in the new node
- When created, a node does not have any child
- Your function must return a pointer to the new node, or `NULL` on failure

```
alex@/tmp/binary_trees$ cat 0-main.c 
#include <stdlib.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;

	root = binary_tree_node(NULL, 98);

	root->left = binary_tree_node(root, 12);
	root->left->left = binary_tree_node(root->left, 6);
	root->left->right = binary_tree_node(root->left, 16);

	root->right = binary_tree_node(root, 402);
	root->right->left = binary_tree_node(root->right, 256);
	root->right->right = binary_tree_node(root->right, 512);

	binary_tree_print(root);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 0-main.c 0-binary_tree_node.c -o 0-node
alex@/tmp/binary_trees$ ./0-node
       .-------(098)-------.
  .--(012)--.         .--(402)--.
(006)     (016)     (256)     (512)
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `0-binary_tree_node.c`

**💡 Solution — `0-binary_tree_node.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_node - Creates a binary tree node
 * @parent: Pointer to the parent node of the node to create
 * @value: Value to put in the new node
 *
 * Return: Pointer to the new node, or NULL on failure
 *
 * Description: Allocates memory for a new binary tree node,
 *              initializes its value, parent, left and right pointers.
 *              When called for the root, parent is NULL.
 */
binary_tree_t *binary_tree_node(binary_tree_t *parent, int value)
{
	binary_tree_t *new;

	/* Allocation de mémoire pour le nouveau nœud */
	new = malloc(sizeof(binary_tree_t));

	/* Si l'allocation échoue, retourner NULL */
	if (!new)
		return (NULL);
	/* Initialisation de la valeur du nœud */
	new->n = value;
	/* Liaison avec le nœud parent */
	new->parent = parent;
	/* Initialisation des enfants à NULL (pas d'enfants pour l'instant) */
	new->left = NULL;
	new->right = NULL;

	/* Retourner le pointeur vers le nouveau nœud créé */
	return (new);
}
```
### 1. Insert left

Write a function that inserts a node as the left-child of another node

- Prototype: `binary_tree_t *binary_tree_insert_left(binary_tree_t *parent, int value);`
- Where `parent` is a pointer to the node to insert the left-child in
- And `value` is the value to store in the new node
- Your function must return a pointer to the created node, or `NULL` on failure or if `parent` is `NULL`
- If `parent` already has a left-child, the new node must take its place, and the old left-child must be set as the left-child of the new node.

```
alex@/tmp/binary_trees$ cat 1-main.c 
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_print(root);
	printf("\n");
	binary_tree_insert_left(root->right, 128);
	binary_tree_insert_left(root, 54);
	binary_tree_print(root);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 1-main.c 1-binary_tree_insert_left.c 0-binary_tree_node.c -o 1-left
alex@/tmp/binary_trees$ ./1-left
  .--(098)--.
(012)     (402)

       .--(098)-------.
  .--(054)       .--(402)
(012)          (128)                                            
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `1-binary_tree_insert_left.c`

**💡 Solution — `1-binary_tree_insert_left.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_insert_left - Inserts a node as the left-child of another node
 * @parent: Pointer to the node to insert the left-child in
 * @value: Value to store in the new node
 *
 * Return: Pointer to the created node, or NULL on failure or if parent is NULL
 */
binary_tree_t *binary_tree_insert_left(binary_tree_t *parent, int value)
{
	binary_tree_t *new_node;

	/* Vérifier si le parent existe */
	if (parent == NULL)
		return (NULL);

	/* Allocation de mémoire pour le nouveau nœud */
	new_node = malloc(sizeof(binary_tree_t));
	if (new_node == NULL) /* Si l'allocation échoue */
		return (NULL);

	/* Initialisation des valeurs du nouveau nœud */
	new_node->n = value;
	new_node->parent = parent;
	new_node->left = NULL;
	new_node->right = NULL;

	/* Si le parent a déjà un enfant gauche */
	if (parent->left != NULL)
	{
		/* Le nouveau nœud prend l'ancien enfant gauche comme son enfant gauche */
		new_node->left = parent->left;
		/* Mettre à jour le parent de l'ancien enfant gauche */
		parent->left->parent = new_node;
	}

	/* Le nouveau nœud devient l'enfant gauche du parent */
	parent->left = new_node;

	return (new_node);
}
```
### 2. Insert right

Write a function that inserts a node as the right-child of another node

- Prototype: `binary_tree_t *binary_tree_insert_right(binary_tree_t *parent, int value);`
- Where `parent` is a pointer to the node to insert the right-child in
- And `value` is the value to store in the new node
- Your function must return a pointer to the created node, or `NULL` on failure or if `parent` is `NULL`
- If `parent` already has a right-child, the new node must take its place, and the old right-child must be set as the right-child of the new node.

```
alex@/tmp/binary_trees$ cat 2-main.c 
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_print(root);
	printf("\n");
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	binary_tree_print(root);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 2-main.c 2-binary_tree_insert_right.c 0-binary_tree_node.c -o 2-right
alex@/tmp/binary_trees$ ./2-right 
  .--(098)--.
(012)     (402)

  .-------(098)--.
(012)--.       (128)--.
     (054)          (402)
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `2-binary_tree_insert_right.c`

**💡 Solution — `2-binary_tree_insert_right.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_insert_right - Inserts a node as the right-child of another node
 * @parent: Pointer to the node to insert the right-child in
 * @value: Value to store in the new node
 *
 * Return: Pointer to the created node, or NULL on failure or if parent is NULL
 *
 * Description: If parent already has a right-child,
 * the new node takes its place
 * and the old right-child is set as the right-child of the new node.
 */
binary_tree_t *binary_tree_insert_right(binary_tree_t *parent, int value)
{
	binary_tree_t *right_child;

	/* Vérifier si le parent existe */
	if (parent == NULL)
		return (NULL);

	/* Créer un nouveau nœud avec binary_tree_node */
	right_child = binary_tree_node(parent, value);
	if (right_child == NULL) /* Si la création échoue */
		return (NULL);

	/* Le nouveau nœud prend l'ancien enfant droit comme son enfant droit */
	right_child->right = parent->right;
	/* Si le parent avait déjà un enfant droit, mettre à jour son parent */
	if (parent->right != NULL)
		parent->right->parent = right_child;

	/* Le nouveau nœud devient l'enfant droit du parent */
	parent->right = right_child;

	return (right_child);
}
```
### 3. Delete

Write a function that deletes an entire binary tree

- Prototype: `void binary_tree_delete(binary_tree_t *tree);`
- Where `tree` is a pointer to the root node of the tree to delete
- If `tree` is `NULL`, do nothing

```
alex@/tmp/binary_trees$ cat 3-main.c 
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	binary_tree_print(root);
	binary_tree_delete(root);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 3-main.c 3-binary_tree_delete.c 0-binary_tree_node.c 2-binary_tree_insert_right.c -o 3-del
alex@/tmp/binary_trees$ valgrind ./3-del
==13264== Memcheck, a memory error detector
==13264== Copyright (C) 2002-2013, and GNU GPL'd, by Julian Seward et al.
==13264== Using Valgrind-3.10.1 and LibVEX; rerun with -h for copyright info
==13264== Command: ./3-del
==13264== 
  .-------(098)--.
(012)--.       (128)--.
     (054)          (402)
==13264== 
==13264== HEAP SUMMARY:
==13264==     in use at exit: 0 bytes in 0 blocks
==13264==   total heap usage: 9 allocs, 9 frees, 949 bytes allocated
==13264== 
==13264== All heap blocks were freed -- no leaks are possible
==13264== 
==13264== For counts of detected and suppressed errors, rerun with: -v
==13264== ERROR SUMMARY: 0 errors from 0 contexts (suppressed: 0 from 0)
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `3-binary_tree_delete.c`

**💡 Solution — `3-binary_tree_delete.c`**

```c
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * binary_tree_delete - Deletes an entire binary tree
 * @tree: Pointer to the root node of the tree to delete
 *
 * Description: Recursively deletes all nodes in the tree,
 * freeing the allocated memory. If tree is NULL, does nothing.
 */
void binary_tree_delete(binary_tree_t *tree)
{
	/* Si l'arbre est NULL, rien à faire */
	if (tree == NULL)
		return;

	/* Supprimer récursivement le sous-arbre gauche */
	binary_tree_delete(tree->left);

	/* Supprimer récursivement le sous-arbre droit */
	binary_tree_delete(tree->right);

	/* Libérer la mémoire du nœud actuel */
	free(tree);
}
```
### 4. Is leaf

Write a function that checks if a node is a leaf

- Prototype: `int binary_tree_is_leaf(const binary_tree_t *node);`
- Where `node` is a pointer to the node to check
- Your function must return `1` if `node` is a leaf, otherwise `0`
- If `node` is `NULL`, return `0`

```
alex@/tmp/binary_trees$ cat 4-main.c 
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	int ret;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	binary_tree_print(root);

	ret = binary_tree_is_leaf(root);
	printf("Is %d a leaf: %d\n", root->n, ret);
	ret = binary_tree_is_leaf(root->right);
	printf("Is %d a leaf: %d\n", root->right->n, ret);
	ret = binary_tree_is_leaf(root->right->right);
	printf("Is %d a leaf: %d\n", root->right->right->n, ret);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 4-binary_tree_is_leaf.c 4-main.c 0-binary_tree_node.c 2-binary_tree_insert_right.c -o 4-leaf
alex@/tmp/binary_trees$ ./4-leaf 
  .-------(098)--.
(012)--.       (128)--.
     (054)          (402)
Is 98 a leaf: 0
Is 128 a leaf: 0
Is 402 a leaf: 1
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `4-binary_tree_is_leaf.c`

**💡 Solution — `4-binary_tree_is_leaf.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_is_leaf - checks if a node is a leaf
 * @node: pointer to the node to check
 *
 * Return: 1 if node is a leaf, 0 otherwise (including if node is NULL)
 */
int binary_tree_is_leaf(const binary_tree_t *node)
{
	/* Si le nœud est NULL, ce n'est pas une feuille */
	if (node == NULL)
		return (0);

	/* Si le nœud n'a pas d'enfants (gauche et droit sont NULL) */
	if (node->left == NULL && node->right == NULL)
		return (1); /* C'est une feuille */

	/* Sinon, ce n'est pas une feuille */
	return (0);
}
```
### 5. Is root

Write a function that checks if a given node is a root

- Prototype: `int binary_tree_is_root(const binary_tree_t *node);`
- Where `node` is a pointer to the node to check
- Your function must return `1` if `node` is a root, otherwise `0`
- If `node` is `NULL`, return `0`

```
alex@/tmp/binary_trees$ cat 5-main.c 
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	int ret;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	binary_tree_print(root);

	ret = binary_tree_is_root(root);
	printf("Is %d a root: %d\n", root->n, ret);
	ret = binary_tree_is_root(root->right);
	printf("Is %d a root: %d\n", root->right->n, ret);
	ret = binary_tree_is_root(root->right->right);
	printf("Is %d a root: %d\n", root->right->right->n, ret);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 5-binary_tree_is_root.c 5-main.c 0-binary_tree_node.c 2-binary_tree_insert_right.c -o 5-root
alex@/tmp/binary_trees$ ./5-root 
  .-------(098)--.
(012)--.       (128)--.
     (054)          (402)
Is 98 a root: 1
Is 128 a root: 0
Is 402 a root: 0
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `5-binary_tree_is_root.c`

**💡 Solution — `5-binary_tree_is_root.c`**

```c
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * binary_tree_is_root - Checks if a given node is a root
 * @node: Pointer to the node to check
 *
 * Return: 1 if the node is a root, 0 otherwise
 * If node is NULL, return 0
 */
int binary_tree_is_root(const binary_tree_t *node)
{
	/* Si le nœud est NULL, ce n'est pas une racine */
	if (node == NULL)
		return (0);

	/* Si le nœud n'a pas de parent, c'est une racine */
	if (node->parent == NULL)
		return (1);

	/* Sinon, ce n'est pas une racine */
	return (0);
}
```
### 6. Pre-order traversal

Write a function that goes through a binary tree using pre-order traversal

- Prototype: `void binary_tree_preorder(const binary_tree_t *tree, void (*func)(int));`
- Where `tree` is a pointer to the root node of the tree to traverse
- And `func` is a pointer to a function to call for each node. The value in the node must be passed as a parameter to this function.
- If `tree` or `func` is `NULL`, do nothing

```
alex@/tmp/binary_trees$ cat 6-main.c
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * print_num - Prints a number
 *
 * @n: Number to be printed
 */
void print_num(int n)
{
	printf("%d\n", n);
}

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	root->left->left = binary_tree_node(root->left, 6);
	root->left->right = binary_tree_node(root->left, 56);
	root->right->left = binary_tree_node(root->right, 256);
	root->right->right = binary_tree_node(root->right, 512);

	binary_tree_print(root);
	binary_tree_preorder(root, &print_num);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 6-main.c 6-binary_tree_preorder.c 0-binary_tree_node.c -o 6-pre
alex@/tmp/binary_trees$ ./6-pre
       .-------(098)-------.
  .--(012)--.         .--(402)--.
(006)     (056)     (256)     (512)
98
12
6
56
402
256
512
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `6-binary_tree_preorder.c`

**💡 Solution — `6-binary_tree_preorder.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_preorder - Traverses a binary tree using pre-order traversal
 *                        (root -> left -> right)
 *
 * @tree: Pointer to the root node of the tree to traverse
 * @func: Pointer to a function to call for each node.
 *        The function takes the value of the node (int) as parameter.
 *
 * Description: If tree or func is NULL, do nothing.
 *              The value in each node is passed to the function func.
 */
void binary_tree_preorder(const binary_tree_t *tree, void (*func)(int))
{
	/* Si l'arbre ou la fonction est NULL, ne rien faire */
	if (tree == NULL || func == NULL)
		return;

	/* Traiter d'abord le nœud actuel (racine) */
	func(tree->n);
	/* Puis parcourir le sous-arbre gauche */
	binary_tree_preorder(tree->left, func);
	/* Enfin parcourir le sous-arbre droit */
	binary_tree_preorder(tree->right, func);
}
```
### 7. In-order traversal

Write a function that goes through a binary tree using in-order traversal

- Prototype: `void binary_tree_inorder(const binary_tree_t *tree, void (*func)(int));`
- Where `tree` is a pointer to the root node of the tree to traverse
- And `func` is a pointer to a function to call for each node. The value in the node must be passed as a parameter to this function.
- If `tree` or `func` is `NULL`, do nothing

```
alex@/tmp/binary_trees$ cat 7-main.c
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * print_num - Prints a number
 *
 * @n: Number to be printed
 */
void print_num(int n)
{
	printf("%d\n", n);
}

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	root->left->left = binary_tree_node(root->left, 6);
	root->left->right = binary_tree_node(root->left, 56);
	root->right->left = binary_tree_node(root->right, 256);
	root->right->right = binary_tree_node(root->right, 512);

	binary_tree_print(root);
	binary_tree_inorder(root, &print_num);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 7-main.c 7-binary_tree_inorder.c 0-binary_tree_node.c -o 7-in
alex@/tmp/binary_trees$ ./7-in
       .-------(098)-------.
  .--(012)--.         .--(402)--.
(006)     (056)     (256)     (512)
6
12
56
98
256
402
512
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `7-binary_tree_inorder.c`

**💡 Solution — `7-binary_tree_inorder.c`**

```c
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * binary_tree_inorder - Traverses a binary tree using in-order traversal
 * @tree: Pointer to the root node of the tree to traverse
 * @func: Pointer to a function to call for each node
 *
 * Description: Performs in-order traversal (Left, Node, Right) of the tree
 * and calls func for each node with the node's value as parameter.
 * If tree or func is NULL, does nothing.
 */
void binary_tree_inorder(const binary_tree_t *tree, void (*func)(int))
{
	/* Si l'arbre ou la fonction est NULL, ne rien faire */
	if (tree == NULL || func == NULL)
		return;

	/* Parcourir d'abord le sous-arbre gauche */
	binary_tree_inorder(tree->left, func);

	/* Traiter le nœud actuel */
	func(tree->n);

	/* Parcourir enfin le sous-arbre droit */
	binary_tree_inorder(tree->right, func);
}
```
### 8. Post-order traversal

Write a function that goes through a binary tree using post-order traversal

- Prototype: `void binary_tree_postorder(const binary_tree_t *tree, void (*func)(int));`
- Where `tree` is a pointer to the root node of the tree to traverse
- And `func` is a pointer to a function to call for each node. The value in the node must be passed as a parameter to this function.
- If `tree` or `func` is `NULL`, do nothing

```
alex@/tmp/binary_trees$ cat 8-main.c
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * print_num - Prints a number
 *
 * @n: Number to be printed
 */
void print_num(int n)
{
	printf("%d\n", n);
}

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	root->left->left = binary_tree_node(root->left, 6);
	root->left->right = binary_tree_node(root->left, 56);
	root->right->left = binary_tree_node(root->right, 256);
	root->right->right = binary_tree_node(root->right, 512);

	binary_tree_print(root);
	binary_tree_postorder(root, &print_num);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 8-main.c 8-binary_tree_postorder.c 0-binary_tree_node.c -o 8-post
alex@/tmp/binary_trees$ ./8-post
       .-------(098)-------.
  .--(012)--.         .--(402)--.
(006)     (056)     (256)     (512)
6
56
12
256
512
402
98
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `8-binary_tree_postorder.c`

**💡 Solution — `8-binary_tree_postorder.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_postorder - goes through a binary tree
 * using post-order traversal
 * @tree: pointer to the root node of the tree to traverse
 * @func: pointer to a function to call for each node
 *
 * Description: Post-order traversal visits left subtree, right subtree,
 *              then the root node.
 *              If tree or func is NULL, do nothing.
 */
void binary_tree_postorder(const binary_tree_t *tree, void (*func)(int))
{
	/* Si l'arbre ou la fonction est NULL, ne rien faire */
	if (tree == NULL || func == NULL)
		return;

	/* Parcourir d'abord le sous-arbre gauche */
	binary_tree_postorder(tree->left, func);
	/* Puis parcourir le sous-arbre droit */
	binary_tree_postorder(tree->right, func);
	/* Enfin traiter le nœud actuel */
	func(tree->n);
}
```
### 9. Height

Write a function that measures the height of a binary tree

- Prototype: `size_t binary_tree_height(const binary_tree_t *tree);`
- Where `tree` is a pointer to the root node of the tree to measure the height.
- If `tree` is `NULL`, your function must return `0`

```
alex@/tmp/binary_trees$ cat 9-main.c 
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	size_t height;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	binary_tree_print(root);

	height = binary_tree_height(root);
	printf("Height from %d: %lu\n", root->n, height);
	height = binary_tree_height(root->right);
	printf("Height from %d: %lu\n", root->right->n, height);
	height = binary_tree_height(root->left->right);
	printf("Height from %d: %lu\n", root->left->right->n, height);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 9-binary_tree_height.c 9-main.c 0-binary_tree_node.c 2-binary_tree_insert_right.c -o 9-height
alex@/tmp/binary_trees$ ./9-height 
  .-------(098)--.
(012)--.       (128)--.
     (054)          (402)
Height from 98: 2
Height from 128: 1
Height from 54: 0
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `9-binary_tree_height.c`

**💡 Solution — `9-binary_tree_height.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_height - Measures the height of a binary tree
 * @tree: Pointer to the root node of the tree to measure
 *
 * Return: Height of the tree, or 0 if tree is NULL
 *
 * Description: The height of a tree is defined as the number of edges
 * on the longest path from the root to a leaf node.
 * A tree with only one node has height 0.
 */
size_t binary_tree_height(const binary_tree_t *tree)
{
	size_t left_height = 0, right_height = 0;

	/* Si l'arbre est NULL, la hauteur est 0 */
	if (tree == NULL)
		return (0);

	/* Calculer la hauteur du sous-arbre gauche si il existe */
	if (tree->left != NULL)
		left_height = 1 + binary_tree_height(tree->left);

	/* Calculer la hauteur du sous-arbre droit si il existe */
	if (tree->right != NULL)
		right_height = 1 + binary_tree_height(tree->right);

	/* Retourner la hauteur maximale entre gauche et droite */
	if (left_height > right_height)
		return (left_height);

	return (right_height);
}
```
### 10. Depth

Write a function that measures the depth of a node in a binary tree

- Prototype: `size_t binary_tree_depth(const binary_tree_t *tree);`
- Where `tree` is a pointer to the node to measure the depth
- If `tree` is `NULL`, your function must return `0`

```
alex@/tmp/binary_trees$ cat 10-main.c 
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	size_t depth;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	binary_tree_print(root);

	depth = binary_tree_depth(root);
	printf("Depth of %d: %lu\n", root->n, depth);
	depth = binary_tree_depth(root->right);
	printf("Depth of %d: %lu\n", root->right->n, depth);
	depth = binary_tree_depth(root->left->right);
	printf("Depth of %d: %lu\n", root->left->right->n, depth);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 10-binary_tree_depth.c 10-main.c 0-binary_tree_node.c 2-binary_tree_insert_right.c -o 10-depth
alex@/tmp/binary_trees$ ./10-depth 
  .-------(098)--.
(012)--.       (128)--.
     (054)          (402)
Depth of 98: 0
Depth of 128: 1
Depth of 54: 2
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `10-binary_tree_depth.c`

**💡 Solution — `10-binary_tree_depth.c`**

```c
#include "binary_trees.h"
/**
 * binary_tree_depth - measures the depth of a node
 * in a binary tree
 * @tree: pointer to the node to measure the depth
 *
 * Return: depth of the node, or 0 if tree is NULL
 */
size_t binary_tree_depth(const binary_tree_t *tree)
{
	size_t count = 0;

	/* Si le nœud est NULL, la profondeur est 0 */
	if (tree == NULL)
		return (0);

	/* Remonter jusqu'à la racine en comptant les niveaux */
	while (tree->parent != NULL)
	{
		count++; /* Incrémenter le compteur à chaque niveau */
		tree = tree->parent; /* Passer au parent */
	}
	return (count);
}
```
### 11. Size

Write a function that measures the size of a binary tree

- Prototype: `size_t binary_tree_size(const binary_tree_t *tree);`
- Where `tree` is a pointer to the root node of the tree to measure the size
- If `tree` is `NULL`, the function must return 0

```
alex@/tmp/binary_trees$ cat 11-main.c 
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	size_t size;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	binary_tree_print(root);

	size = binary_tree_size(root);
	printf("Size of %d: %lu\n", root->n, size);
	size = binary_tree_size(root->right);
	printf("Size of %d: %lu\n", root->right->n, size);
	size = binary_tree_size(root->left->right);
	printf("Size of %d: %lu\n", root->left->right->n, size);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 11-binary_tree_size.c 11-main.c 0-binary_tree_node.c 2-binary_tree_insert_right.c -o 11-size
alex@/tmp/binary_trees$ ./11-size 
  .-------(098)--.
(012)--.       (128)--.
     (054)          (402)
Size of 98: 5
Size of 128: 2
Size of 54: 1
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `11-binary_tree_size.c`

**💡 Solution — `11-binary_tree_size.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_size - Measures the size of a binary tree
 * @tree: Pointer to the root node of the tree to measure
 *
 * Return: Size of the tree (number of nodes), or 0 if tree is NULL
 *
 * Description: The size of a tree is the total number of nodes it contains.
 * This includes the root node and all its descendants.
 */
size_t binary_tree_size(const binary_tree_t *tree)
{
	/* Si l'arbre est NULL, la taille est 0 */
	if (tree == NULL)
		return (0);

	/* Taille = 1 (nœud actuel) + taille sous-arbre gauche + taille sous-arbre droit */
	return (1 + binary_tree_size(tree->left) + binary_tree_size(tree->right));
}
```
### 12. Leaves

Write a function that counts the leaves in a binary tree

- Prototype: `size_t binary_tree_leaves(const binary_tree_t *tree);`
- Where `tree` is a pointer to the root node of the tree to count the number of leaves
- If `tree` is `NULL`, the function must return 0
- A `NULL` pointer is not a leaf

```
alex@/tmp/binary_trees$ cat 12-main.c 
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	size_t leaves;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	binary_tree_print(root);

	leaves = binary_tree_leaves(root);
	printf("Leaves in %d: %lu\n", root->n, leaves);
	leaves = binary_tree_leaves(root->right);
	printf("Leaves in %d: %lu\n", root->right->n, leaves);
	leaves = binary_tree_leaves(root->left->right);
	printf("Leaves in %d: %lu\n", root->left->right->n, leaves);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 12-binary_tree_leaves.c 12-main.c 0-binary_tree_node.c 2-binary_tree_insert_right.c -o 12-leaves
alex@/tmp/binary_trees$ ./12-leaves 
  .-------(098)--.
(012)--.       (128)--.
     (054)          (402)
Leaves in 98: 2
Leaves in 128: 1
Leaves in 54: 1
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `12-binary_tree_leaves.c`

**💡 Solution — `12-binary_tree_leaves.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_leaves - counts the leaves in a binary tree
 * @tree: pointer to the root node of the tree to count the leaves
 *
 * Description: A leaf is a node with no children
 * (left == NULL && right == NULL)
 * Return: number of leaves in the tree, or 0 if tree is NULL
 * Recrusion > return directly size_t
 */
size_t binary_tree_leaves(const binary_tree_t *tree)
{
	/* Si l'arbre est NULL, pas de feuilles */
	if (tree == NULL)
		return (0);
	/* Si pas d'enfant alors c'est une feuille = 1 */
	if (tree->left == NULL && tree->right == NULL)
		return (1);
	/* Compter les feuilles dans le sous-arbre gauche et droit */
	return (binary_tree_leaves(tree->left) + binary_tree_leaves(tree->right));
}
```
### 13. Nodes

Write a function that counts the nodes with at least 1 child in a binary tree

- Prototype: `size_t binary_tree_nodes(const binary_tree_t *tree);`
- Where `tree` is a pointer to the root node of the tree to count the number of nodes
- If `tree` is `NULL`, the function must return 0
- A `NULL` pointer is not a node

```
alex@/tmp/binary_trees$ cat 13-main.c
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	size_t nodes;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	binary_tree_print(root);

	nodes = binary_tree_nodes(root);
	printf("Nodes in %d: %lu\n", root->n, nodes);
	nodes = binary_tree_nodes(root->right);
	printf("Nodes in %d: %lu\n", root->right->n, nodes);
	nodes = binary_tree_nodes(root->left->right);
	printf("Nodes in %d: %lu\n", root->left->right->n, nodes);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 13-binary_tree_nodes.c 13-main.c 0-binary_tree_node.c 2-binary_tree_insert_right.c -o 13-nodes
alex@/tmp/binary_trees$ ./13-nodes
  .-------(098)--.
(012)--.       (128)--.
     (054)          (402)
Nodes in 98: 3
Nodes in 128: 1
Nodes in 54: 0
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `13-binary_tree_nodes.c`

**💡 Solution — `13-binary_tree_nodes.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_nodes - Counts the nodes with at least 1 child in a binary tree
 * @tree: Pointer to the root node of the tree to count nodes
 *
 * Return: Number of nodes with at least 1 child, or 0 if tree is NULL
 *
 * Description: A node with at least 1 child means it has either a left child,
 * a right child, or both. Leaf nodes (nodes with no children) are not counted.
 */
size_t binary_tree_nodes(const binary_tree_t *tree)
{
	if (tree == NULL)
		return (0);

	if (tree->left != NULL || tree->right != NULL)
		return (1 + binary_tree_nodes(tree->left) + binary_tree_nodes(tree->right));

	return (binary_tree_nodes(tree->left) + binary_tree_nodes(tree->right));
}
```
### 14. Balance factor

Write a function that measures the balance factor of a binary tree

- Prototype: `int binary_tree_balance(const binary_tree_t *tree);`
- Where `tree` is a pointer to the root node of the tree to measure the balance factor
- If `tree` is `NULL`, return `0`

```
alex@/tmp/binary_trees$ cat 14-main.c 
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	int balance;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	binary_tree_insert_left(root, 45);
	binary_tree_insert_right(root->left, 50);
	binary_tree_insert_left(root->left->left, 10);
	binary_tree_insert_left(root->left->left->left, 8);
	binary_tree_print(root);

	balance = binary_tree_balance(root);
	printf("Balance of %d: %+d\n", root->n, balance);
	balance = binary_tree_balance(root->right);
	printf("Balance of %d: %+d\n", root->right->n, balance);
	balance = binary_tree_balance(root->left->left->right);
	printf("Balance of %d: %+d\n", root->left->left->right->n, balance);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 14-binary_tree_balance.c 14-main.c 0-binary_tree_node.c 2-binary_tree_insert_right.c 1-binary_tree_insert_left.c -o 14-balance
alex@/tmp/binary_trees$ ./14-balance
                      .-------(098)--.
            .-------(045)--.       (128)--.
       .--(012)--.       (050)          (402)
  .--(010)     (054)
(008)
Balance of 98: +2
Balance of 128: -1
Balance of 54: +0
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `14-binary_tree_balance.c`

**💡 Solution — `14-binary_tree_balance.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_height - Measures the height of a binary tree
 * @tree: Pointer to the root node of the tree to measure
 *
 * Return: Height of the tree, or 0 if tree is NULL
 *
 * Description: The height of a tree is defined as the number of edges
 * on the longest path from the root to a leaf node.
 * A tree with only one node has height 0.
 */
size_t binary_tree_height(const binary_tree_t *tree)
{
	size_t left_height = 0, right_height = 0;

	if (tree == NULL)
		return (0);

	if (tree->left != NULL)
		left_height = 1 + binary_tree_height(tree->left);

	if (tree->right != NULL)
		right_height = 1 + binary_tree_height(tree->right);

	if (left_height > right_height)
		return (left_height);

	return (right_height);
}

/**
 * binary_tree_balance - Measures the balance factor of a binary tree
 * @tree: Pointer to the root node of the tree to measure
 *
 * Return: Balance factor (height_left - height_right), or 0 if tree is NULL
 */
int binary_tree_balance(const binary_tree_t *tree)
{
	int height_left = 0;
	int height_right = 0;

	/* Si l'arbre est NULL, le facteur d'équilibre est 0 */
	if (tree == NULL)
		return (0);

	/* Calculer la hauteur du sous-arbre gauche si il existe */
	if (tree->left != NULL)
		height_left = (int)binary_tree_height(tree->left) + 1;

	/* Calculer la hauteur du sous-arbre droit si il existe */
	if (tree->right != NULL)
		height_right = (int)binary_tree_height(tree->right) + 1;

	/* Retourner la différence (facteur d'équilibre) */
	return (height_left - height_right);
}
```
### 15. Is full

Write a function that checks if a binary tree is full

- Prototype: `int binary_tree_is_full(const binary_tree_t *tree);`
- Where `tree` is a pointer to the root node of the tree to check
- If `tree` is `NULL`, your function must return `0`

```
alex@/tmp/binary_trees$ cat 15-main.c
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	int full;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	root->left->left = binary_tree_node(root->left, 10);
	binary_tree_print(root);

	full = binary_tree_is_full(root);
	printf("Is %d full: %d\n", root->n, full);
	full = binary_tree_is_full(root->left);
	printf("Is %d full: %d\n", root->left->n, full);
	full = binary_tree_is_full(root->right);
	printf("Is %d full: %d\n", root->right->n, full);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 15-binary_tree_is_full.c 15-main.c 0-binary_tree_node.c 2-binary_tree_insert_right.c -o 15-full
alex@/tmp/binary_trees$ ./15-full
       .-------(098)--.
  .--(012)--.       (128)--.
(010)     (054)          (402)
Is 98 full: 0
Is 12 full: 1
Is 128 full: 0
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `15-binary_tree_is_full.c`

**💡 Solution — `15-binary_tree_is_full.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_size - Measures the size of a binary tree
 * @tree: Pointer to the root node of the tree to measure
 *
 * Return: Size of the tree (number of nodes), or 0 if tree is NULL
 *
 * Description: The size of a tree is the total number of nodes it contains.
 * This includes the root node and all its descendants.
 */
size_t binary_tree_size(const binary_tree_t *tree)
{
	if (tree == NULL)
		return (0);

	return (1 + binary_tree_size(tree->left) + binary_tree_size(tree->right));
}

/**
 * binary_tree_is_full - Checks if a binary tree is full
 * @tree: Pointer to the root node of the tree to check
 *
 * Description: A binary tree is full if every node has either 0 or 2 children
 *              (no node has only one child).
 *              Interestingly, in a binary tree, this property is equivalent
 *              to having an odd number of nodes.
 *
 * Return: 1 if the tree is full, 0 otherwise.
 *         If tree is NULL, returns 0.
 */
int binary_tree_is_full(const binary_tree_t *tree)
{
	/* Si l'arbre est NULL, ce n'est pas un arbre complet */
	if (tree == NULL)
		return (0);

	/* Un arbre binaire est complet si sa taille est impaire */
	/* (chaque nœud a 0 ou 2 enfants) */
	return (binary_tree_size(tree) % 2 == 1);
}
```
### 16. Is perfect

Write a function that checks if a binary tree is perfect

- Prototype: `int binary_tree_is_perfect(const binary_tree_t *tree);`
- Where `tree` is a pointer to the root node of the tree to check
- If `tree` is `NULL`, your function must return `0`

```
alex@/tmp/binary_trees$ cat 16-main.c
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	int perfect;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 402);
	binary_tree_insert_right(root->left, 54);
	binary_tree_insert_right(root, 128);
	root->left->left = binary_tree_node(root->left, 10);
	root->right->left = binary_tree_node(root->right, 10);

	binary_tree_print(root);
	perfect = binary_tree_is_perfect(root);
	printf("Perfect: %d\n\n", perfect);

	root->right->right->left = binary_tree_node(root->right->right, 10);
	binary_tree_print(root);
	perfect = binary_tree_is_perfect(root);
	printf("Perfect: %d\n\n", perfect);

	root->right->right->right = binary_tree_node(root->right->right, 10);
	binary_tree_print(root);
	perfect = binary_tree_is_perfect(root);
	printf("Perfect: %d\n", perfect);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 16-binary_tree_is_perfect.c 16-main.c 0-binary_tree_node.c 2-binary_tree_insert_right.c -o 16-perfect
alex@/tmp/binary_trees$ ./16-perfect 
       .-------(098)-------.
  .--(012)--.         .--(128)--.
(010)     (054)     (010)     (402)
Perfect: 1

       .-------(098)-------.
  .--(012)--.         .--(128)-------.
(010)     (054)     (010)       .--(402)
                              (010)
Perfect: 0

       .-------(098)-------.
  .--(012)--.         .--(128)-------.
(010)     (054)     (010)       .--(402)--.
                              (010)     (010)
Perfect: 0
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `16-binary_tree_is_perfect.c`

**💡 Solution — `16-binary_tree_is_perfect.c`**

```c
#include "binary_trees.h"

/**
 * tree_height - Helper function to calculate tree height
 * @tree: Pointer to the root node
 *
 * Return: Height of the tree
 */
static int tree_height(const binary_tree_t *tree)
{
	int left_height = 0, right_height = 0;

	if (tree == NULL)
		return (0);

	if (tree->left != NULL)
		left_height = 1 + tree_height(tree->left);

	if (tree->right != NULL)
		right_height = 1 + tree_height(tree->right);

	if (left_height > right_height)
		return (left_height);

	return (right_height);
}

/**
 * tree_size - Helper function to calculate tree size
 * @tree: Pointer to the root node
 *
 * Return: Number of nodes in the tree
 */
static size_t tree_size(const binary_tree_t *tree)
{
	if (tree == NULL)
		return (0);

	return (1 + tree_size(tree->left) + tree_size(tree->right));
}

/**
 * binary_tree_is_perfect - Checks if a binary tree is perfect
 * @tree: Pointer to the root node of the tree to check
 *
 * Return: 1 if the tree is perfect, 0 otherwise
 * If tree is NULL, return 0
 *
 * Description: A perfect binary tree is a binary tree in which all interior
 * nodes have two children and all leaves are at the same level. A perfect
 * tree with height h has 2^(h+1) - 1 nodes.
 */
int binary_tree_is_perfect(const binary_tree_t *tree)
{
	int height;
	size_t nodes, perfect_nodes;

	if (tree == NULL)
		return (0);

	height = tree_height(tree);
	nodes = tree_size(tree);
	perfect_nodes = (1 << (height + 1)) - 1;

	return (nodes == perfect_nodes ? 1 : 0);
}
```
### 17. Sibling

Write a function that finds the sibling of a node

- Prototype: `binary_tree_t *binary_tree_sibling(binary_tree_t *node);`
- Where `node` is a pointer to the node to find the sibling
- Your function must return a pointer to the sibling node
- If `node` is `NULL` or the parent is `NULL`, return `NULL`
- If `node` has no sibling, return `NULL`

```
alex@/tmp/binary_trees$ cat 17-main.c
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	binary_tree_t *sibling;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 128);
	root->left->right = binary_tree_node(root->left, 54);
	root->right->right = binary_tree_node(root->right, 402);
	root->left->left = binary_tree_node(root->left, 10);
	root->right->left = binary_tree_node(root->right, 110);
	root->right->right->left = binary_tree_node(root->right->right, 200);
	root->right->right->right = binary_tree_node(root->right->right, 512);

	binary_tree_print(root);
	sibling = binary_tree_sibling(root->left);
	printf("Sibling of %d: %d\n", root->left->n, sibling->n);
	sibling = binary_tree_sibling(root->right->left);
	printf("Sibling of %d: %d\n", root->right->left->n, sibling->n);
	sibling = binary_tree_sibling(root->left->right);
	printf("Sibling of %d: %d\n", root->left->right->n, sibling->n);
	sibling = binary_tree_sibling(root);
	printf("Sibling of %d: %p\n", root->n, (void *)sibling);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 17-main.c 17-binary_tree_sibling.c 0-binary_tree_node.c -o 17-sibling
alex@/tmp/binary_trees$ ./17-sibling
       .-------(098)-------.
  .--(012)--.         .--(128)-------.
(010)     (054)     (110)       .--(402)--.
                              (200)     (512)
Sibling of 12: 128
Sibling of 110: 402
Sibling of 54: 10
Sibling of 98: (nil)
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `17-binary_tree_sibling.c`

**💡 Solution — `17-binary_tree_sibling.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_sibling - Finds the sibling of a node
 * @node: Pointer to the node to find the sibling
 *
 * Return: Pointer to the sibling node, or NULL if no sibling exists
 * If node is NULL or parent is NULL, return NULL
 *
 * Description: A sibling is another node that shares the same parent.
 * If the given node is a left child, its sibling is the right child of
 * the parent. If it's a right child, its sibling is the left child.
 */
binary_tree_t *binary_tree_sibling(binary_tree_t *node)
{
	if (node == NULL || node->parent == NULL)
		return (NULL);

	if (node->parent->left == node)
		return (node->parent->right);

	return (node->parent->left);
}
```
### 18. Uncle

Write a function that finds the uncle of a node

- Prototype: `binary_tree_t *binary_tree_uncle(binary_tree_t *node);`
- Where `node` is a pointer to the node to find the uncle
- Your function must return a pointer to the uncle node
- If `node` is `NULL`, return `NULL`
- If `node` has no uncle, return `NULL`

```
alex@/tmp/binary_trees$ cat 18-main.c
#include <stdlib.h>
#include <stdio.h>
#include "binary_trees.h"

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	binary_tree_t *root;
	binary_tree_t *uncle;

	root = binary_tree_node(NULL, 98);
	root->left = binary_tree_node(root, 12);
	root->right = binary_tree_node(root, 128);
	root->left->right = binary_tree_node(root->left, 54);
	root->right->right = binary_tree_node(root->right, 402);
	root->left->left = binary_tree_node(root->left, 10);
	root->right->left = binary_tree_node(root->right, 110);
	root->right->right->left = binary_tree_node(root->right->right, 200);
	root->right->right->right = binary_tree_node(root->right->right, 512);

	binary_tree_print(root);
	uncle = binary_tree_uncle(root->right->left);
	printf("Uncle of %d: %d\n", root->right->left->n, uncle->n);
	uncle = binary_tree_uncle(root->left->right);
	printf("Uncle of %d: %d\n", root->left->right->n, uncle->n);
	uncle = binary_tree_uncle(root->left);
	printf("Uncle of %d: %p\n", root->left->n, (void *)uncle);
	return (0);
}
alex@/tmp/binary_trees$ gcc -Wall -Wextra -Werror -pedantic -std=gnu89 binary_tree_print.c 18-main.c 18-binary_tree_uncle.c 0-binary_tree_node.c -o 18-uncle
alex@/tmp/binary_trees$ ./18-uncle
       .-------(098)-------.
  .--(012)--.         .--(128)-------.
(010)     (054)     (110)       .--(402)--.
                              (200)     (512)
Uncle of 110: 12
Uncle of 54: 128
Uncle of 12: (nil)
alex@/tmp/binary_trees$
```

**Repo:**

-   GitHub repository: `holbertonschool-binary_trees`
-   File: `18-binary_tree_uncle.c`

**💡 Solution — `18-binary_tree_uncle.c`**

```c
#include "binary_trees.h"

/**
 * binary_tree_uncle - Finds the uncle of a node
 * @node: Pointer to the node to find the uncle
 *
 * Return: Pointer to the uncle node, or NULL if node is NULL
 *         or if node has no uncle (root or child of root)
 */
binary_tree_t *binary_tree_uncle(binary_tree_t *node)
{
	binary_tree_t *grandparent;

	/* Si le nœud est NULL, pas d'oncle */
	if (node == NULL)
		return (NULL);

	/* Si pas de parent ou pas de grand-parent, pas d'oncle */
	if (node->parent == NULL || node->parent->parent == NULL)
		return (NULL);

	/* Récupérer le grand-parent */
	grandparent = node->parent->parent;

	/* Si le parent est l'enfant gauche, l'oncle est l'enfant droit */
	if (grandparent->left == node->parent)
		return (grandparent->right);
	/* Sinon, l'oncle est l'enfant gauche */
	else
		return (grandparent->left);
}
```

<!-- solution -->
