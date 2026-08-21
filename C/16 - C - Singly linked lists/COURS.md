# Cours — C - Singly linked lists

L'objectif de ce chapitre est de comprendre les **listes chaînées simples** (*singly linked lists*) : une structure de données dynamique qui remplace le tableau quand on ne connaît pas le nombre d'éléments à l'avance et qu'on veut insérer/supprimer sans tout recopier.

## À retenir

### Pourquoi une liste chaînée plutôt qu'un tableau ?

Un **tableau** est un bloc de mémoire contigu : tous les éléments sont côte à côte. C'est rapide à parcourir (accès direct `tab[i]`), mais rigide :
- sa taille est fixée à l'allocation (ou coûteuse à changer avec `realloc`) ;
- insérer/supprimer au milieu oblige à **décaler** tous les éléments suivants.

Une **liste chaînée** éclate les éléments partout en mémoire. Chaque élément (un *node*, nœud) contient sa donnée **et** l'adresse du nœud suivant. On ne connaît que le premier (la *head*), et on saute de nœud en nœud en suivant les pointeurs `next`.

| Critère | Tableau | Liste chaînée simple |
|---|---|---|
| Accès à l'élément `i` | O(1) direct | O(n) : il faut parcourir |
| Insertion/suppression en tête | O(n) (décalage) | **O(1)** |
| Taille | fixe / `realloc` | dynamique, un `malloc` par nœud |
| Mémoire | compacte | surcoût (un pointeur par nœud) |
| Parcours arrière | possible | **impossible** (un seul sens) |

**Analogie** : le tableau, c'est une rangée de casiers numérotés — on va directement au casier 7. La liste chaînée, c'est une chasse au trésor : chaque indice ne donne que l'emplacement du suivant, il faut les suivre dans l'ordre.

### La structure du nœud

Pour ce projet, la structure imposée est :

```c
typedef struct list_s
{
	char *str;              /* chaîne allouée dynamiquement (malloc'ed) */
	unsigned int len;       /* longueur de la chaîne */
	struct list_s *next;    /* pointeur vers le nœud suivant */
} list_t;
```

Le point crucial est `struct list_s *next` : une structure qui **contient un pointeur vers elle-même**. C'est ce qui crée le chaînage. Le dernier nœud a `next == NULL`, ce qui marque la **fin de liste** — c'est la condition d'arrêt de tous les parcours.

### Le parcours : le geste de base

Tout algorithme sur une liste chaînée repose sur la même boucle idiomatique :

```c
list_t *current = head;
while (current != NULL)
{
	/* faire quelque chose avec current */
	current = current->next;   /* avancer d'un cran */
}
```

On part de la tête, on avance tant qu'on n'a pas atteint `NULL`. Oublier `current = current->next` provoque une **boucle infinie**.

### `head` vs `*head` : simple ou double pointeur ?

- Pour **lire** la liste (afficher, compter, sommer), un simple pointeur `list_t *head` suffit : on veut juste l'adresse du premier nœud.
- Pour **modifier la tête elle-même** (ajouter/supprimer en tête), il faut un **double pointeur** `list_t **head`. Pourquoi ? En C, les arguments sont passés **par copie**. Si la fonction reçoit `list_t *head` et fait `head = new`, elle ne change qu'une copie locale : le `head` de l'appelant reste inchangé. En passant `list_t **head`, on peut écrire `*head = new` et modifier réellement la variable d'origine.

C'est pour cela que `add_node` a le prototype `list_t *add_node(list_t **head, const char *str);`.

### Dupliquer la chaîne : pourquoi `strdup` ?

Quand on stocke une chaîne dans un nœud, on ne garde pas le pointeur reçu tel quel : cette mémoire peut être temporaire ou modifiée par l'appelant. On en fait une **copie possédée par le nœud** avec `strdup`, qui `malloc` un nouveau bloc et y recopie la chaîne. Conséquence : à la libération, il faudra `free(node->str)` **avant** `free(node)`.

## Commandes & outils

### Compilation

Chaque fonction est dans son propre fichier `.c`. On compile ensemble le `main.c` de test, le fichier de la fonction, et toute dépendance :

```
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 0-main.c 0-print_list.c -o print
./print
```

Pour l'ajout en fin de liste avec test d'affichage, on lie les trois fichiers :

```
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 3-main.c 3-add_node_end.c 0-print_list.c -o d
```

### `malloc` / `free` — l'allocation dynamique

Chaque nœud vit sur le **tas** (*heap*). On l'alloue avec `malloc(sizeof(list_t))` et on **vérifie toujours** le retour :

```c
list_t *new = malloc(sizeof(list_t));
if (new == NULL)
	return (NULL);   /* échec d'allocation */
```

Tout ce qui est `malloc`é doit être `free`é une seule fois. C'est le rôle de `free_list`.

### `valgrind` — traquer les fuites mémoire

`valgrind` exécute le programme et détecte les fuites (mémoire allouée jamais libérée) et les accès invalides :

```
valgrind ./e
```

L'objectif est la ligne magique : `All heap blocks were freed -- no leaks are possible` et `ERROR SUMMARY: 0 errors`. Si `free_list` oublie de libérer `node->str`, valgrind signalera des octets perdus.

### `printf` — autorisé ici uniquement pour l'affichage

Ce chapitre autorise `printf` pour la tâche d'affichage (`print_list`). C'est une exception : la plupart des projets Holberton bas niveau l'interdisent.

## Règles & style (linter)

Contraintes obligatoires de ce projet Holberton :

- **Compilation** : Ubuntu 20.04 LTS, `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`. `-Werror` transforme tout warning en erreur : le code doit compiler **sans le moindre warning**.
- **Style Betty** : le code est vérifié par `betty-style.pl` et `betty-doc.pl`. Betty impose l'indentation par tabulations, les accolades sur leur propre ligne, des lignes ≤ 80 colonnes, un commentaire de documentation (header Doxygen-like) au-dessus de **chaque** fonction, etc.
- **Fonctions autorisées** : uniquement `malloc`, `free` et `exit` de la bibliothèque standard. `printf`, `puts`, `calloc`, `realloc`… sont **interdits** (sauf `printf` explicitement autorisé pour `print_list`, et `strdup` pour les tâches d'ajout).
- **Pas de variables globales**, **maximum 5 fonctions par fichier**.
- **Header** : tous les prototypes (plus celui de `_putchar`) vont dans `lists.h`, qui doit être **include-guardé**.
- Chaque fichier se termine par une **nouvelle ligne**.

Lancer le linter Betty :

```
betty lists.h *.c
```

(ou directement `./betty-style.pl 0-print_list.c` et `./betty-doc.pl 0-print_list.c` si les scripts sont clonés localement).

Un en-tête de fonction Betty valide ressemble à ceci :

```c
/**
 * print_list - prints all the elements of a list_t list
 * @h: pointer to the head of the list
 *
 * Return: the number of nodes
 */
```

## En pratique

- **Nommer les fichiers exactement** comme demandé : `0-print_list.c`, `1-list_len.c`, `2-add_node.c`, etc. Un nom faux = 0.
- **Ne pas pusher les `main.c`** de test : Holberton utilise les siens. Pousser en revanche `lists.h`.
- **Guard d'include** dans `lists.h` :

```c
#ifndef LISTS_H
#define LISTS_H

#include <stddef.h>   /* pour size_t */

typedef struct list_s
{
	char *str;
	unsigned int len;
	struct list_s *next;
} list_t;

size_t print_list(const list_t *h);
size_t list_len(const list_t *h);
list_t *add_node(list_t **head, const char *str);
list_t *add_node_end(list_t **head, const char *str);
void free_list(list_t *head);

#endif /* LISTS_H */
```

### Pièges classiques

- **Fuite mémoire sur échec** : si `strdup` échoue après `malloc`, il faut `free(new)` avant de retourner `NULL`, sinon on fuit le nœud.
- **Ordre de libération** : dans `free_list`, sauvegarder `next` **avant** de libérer le nœud courant. Sinon on lit une mémoire déjà libérée (*use-after-free*) :

```c
while (current != NULL)
{
	next = current->next;   /* sauvegarder AVANT */
	free(current->str);
	free(current);
	current = next;
}
```

- **`str` à NULL** : `print_list` doit afficher `[0] (nil)` quand `h->str == NULL`, pas planter.
- **Insertion en tête** : `new->next = *head;` **puis** `*head = new;` — dans cet ordre, sinon on perd le reste de la liste.
- **Insertion en fin** : cas particulier de la liste vide (`*head == NULL`) à traiter séparément, sinon on déréférence `NULL`.

## Ressources

- [Linked Lists (YouTube)](https://www.youtube.com/watch?v=udapt4FGY20&feature=youtu.be&t=2m10s)
- [Google — linked lists](https://www.google.com/#q=linked+lists)
- [YouTube — linked lists](https://www.youtube.com/results?search_query=linked+lists)
- [Betty style checker (hs-hq/Betty)](https://github.com/hs-hq/Betty)
- [`strdup(3)` — manuel Linux](https://man7.org/linux/man-pages/man3/strdup.3.html)
- [Feynman Learning Technique](https://fs.blog/feynman-learning-technique/) — pour savoir expliquer sans Google
