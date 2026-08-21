# Cours — C - Doubly linked lists

L'objectif de ce chapitre est de maîtriser les **listes doublement chaînées** (*doubly linked lists*) : une évolution de la liste simple où chaque nœud connaît à la fois son **suivant** et son **précédent**, ce qui rend le parcours et les insertions/suppressions au milieu bien plus commodes.

## À retenir

### Simple vs double chaînage

Dans une liste **simple**, chaque nœud ne connaît que le suivant (`next`) : on ne circule que dans un sens et, pour supprimer un nœud, il faut retrouver son prédécesseur en repartant de la tête.

Dans une liste **double**, chaque nœud ajoute un pointeur `prev` vers le précédent. On gagne :
- le **parcours dans les deux sens** (de la tête vers la queue et inversement) ;
- la **suppression en O(1)** d'un nœud dont on a déjà l'adresse (on connaît directement ses deux voisins) ;
- l'insertion avant/après un nœud sans repartir de la tête.

Le prix : un pointeur de plus par nœud (plus de mémoire) et des mises à jour de liens plus nombreuses (il faut penser aux **deux** côtés à chaque opération).

**Analogie** : la liste simple est une rue à sens unique ; la liste double est une rue à double sens — depuis n'importe quel point on peut aller à gauche comme à droite.

### La structure du nœud

Structure imposée pour ce projet :

```c
typedef struct dlistint_s
{
	int n;                      /* valeur entière stockée */
	struct dlistint_s *prev;    /* nœud précédent */
	struct dlistint_s *next;    /* nœud suivant */
} dlistint_t;
```

Aux **deux extrémités**, un pointeur vaut `NULL` : `head->prev == NULL` (rien avant la tête) et `queue->next == NULL` (rien après la queue). Ces deux `NULL` sont les sentinelles qui bornent la liste.

### L'invariant à ne jamais casser

À tout instant, pour deux nœuds voisins `A` et `B` où `A->next == B`, on doit avoir `B->prev == A`. C'est la **cohérence des liens**. Chaque insertion ou suppression doit rétablir cet invariant des **deux côtés**. Une mise à jour oubliée (`next` mis à jour mais pas `prev`) donne une liste corrompue qui « marche » dans un sens et plante dans l'autre.

### Les quatre situations d'insertion/suppression

Presque tous les bugs viennent d'un cas limite mal traité. Il y en a quatre :

| Cas | Ce qu'il faut penser |
|---|---|
| Liste **vide** | `*head == NULL` : le nouveau nœud devient la tête, `prev` et `next` à `NULL` |
| En **tête** | mettre à jour `*head`, et `(*head)->prev = NULL` |
| Au **milieu** | recoudre les **deux** voisins (`prev->next` et `next->prev`) |
| En **queue** | `next == NULL`, mettre à jour uniquement `prev` du côté gauche |

### Réutiliser ses briques

Pour `insert_dnodeint_at_index`, on ne réécrit pas tout : si `idx == 0` on appelle `add_dnodeint` (insertion en tête), si la position tombe à la fin on appelle `add_dnodeint_end`. On ne code « à la main » que le cas du milieu. C'est de la **composition de fonctions** : moins de code, moins de bugs.

## Commandes & outils

### Compilation

On compile ensemble le `main.c` de test, la fonction cible et ses dépendances :

```
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 5-main.c 3-add_dnodeint_end.c \
    0-print_dlistint.c 4-free_dlistint.c 5-get_dnodeint.c -o h
./h
```

Certaines tâches (comme `insert_dnodeint_at_index`) exigent que `2-add_dnodeint.c` et `3-add_dnodeint_end.c` soient présents à la compilation, car elles les appellent.

### `printf` et `dprintf`

Ce chapitre autorise `malloc`, `free`, `printf` et `exit`. `print_dlistint` utilise `printf("%d\n", h->n)`. Les `main.c` d'exemple utilisent `dprintf(2, ...)` pour écrire un message d'erreur sur `stderr` (descripteur 2).

### `valgrind` — vérifier l'absence de fuites

Comme pour toute structure allouée dynamiquement, on valide `free_dlistint` avec valgrind :

```
valgrind ./e
```

On vise `All heap blocks were freed -- no leaks are possible`.

### Libérer une liste double

Bonne surprise : pour libérer, `->next` suffit. On n'a pas besoin de `->prev` puisqu'on avance toujours vers l'avant et qu'on libère chaque nœud **après** avoir mémorisé le suivant :

```c
void free_dlistint(dlistint_t *head)
{
	dlistint_t *current;

	while (head != NULL)
	{
		current = head;
		head = head->next;   /* avancer AVANT de libérer */
		free(current);
	}
}
```

## Règles & style (linter)

Contraintes obligatoires de ce projet Holberton :

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`. Aucun warning toléré (`-Werror`).
- **Style Betty** : vérifié par `betty-style.pl` et `betty-doc.pl` (tabulations, accolades sur leur ligne, lignes ≤ 80 colonnes, en-tête de doc obligatoire au-dessus de chaque fonction et de chaque structure).
- **Fonctions autorisées** : `malloc`, `free`, `printf` et `exit`.
- **Pas de variables globales**, **maximum 5 fonctions par fichier**.
- **Header** : tous les prototypes dans `lists.h`, **include-guardé**.
- Chaque fichier se termine par une **nouvelle ligne**.

Lancer le linter :

```
betty lists.h *.c
```

Betty exige aussi un en-tête documenté pour la **structure** dans le header :

```c
/**
 * struct dlistint_s - doubly linked list
 * @n: integer
 * @prev: points to the previous node
 * @next: points to the next node
 *
 * Description: doubly linked list node structure
 */
```

## En pratique

- **Nommer les fichiers exactement** : `0-print_dlistint.c`, `1-dlistint_len.c`, `2-add_dnodeint.c`, `3-add_dnodeint_end.c`, `4-free_dlistint.c`, `5-get_dnodeint.c`, `6-sum_dlistint.c`, `7-insert_dnodeint.c`, `8-delete_dnodeint.c`.
- **Pousser `lists.h`**, pas les `main.c` de test.

### Header type

```c
#ifndef LISTS_H
#define LISTS_H

#include <stdio.h>
#include <stdlib.h>

typedef struct dlistint_s
{
	int n;
	struct dlistint_s *prev;
	struct dlistint_s *next;
} dlistint_t;

size_t print_dlistint(const dlistint_t *h);
size_t dlistint_len(const dlistint_t *h);
dlistint_t *add_dnodeint(dlistint_t **head, const int n);
dlistint_t *add_dnodeint_end(dlistint_t **head, const int n);
void free_dlistint(dlistint_t *head);
dlistint_t *get_dnodeint_at_index(dlistint_t *head, unsigned int index);
int sum_dlistint(dlistint_t *head);
dlistint_t *insert_dnodeint_at_index(dlistint_t **h, unsigned int idx, int n);
int delete_dnodeint_at_index(dlistint_t **head, unsigned int index);

#endif /* LISTS_H */
```

### Insérer au milieu — l'ordre des liens

Pour insérer `new` entre `current` et `current->next`, les quatre liens à poser (attention à ne pas perdre le voisin de droite) :

```c
new->next = current->next;
new->prev = current;
if (current->next != NULL)
	current->next->prev = new;   /* voisin droit -> new */
current->next = new;             /* current -> new */
```

### Pièges classiques

- **Oublier un `prev`** : la liste semble correcte en avançant mais est cassée en arrière. Toujours recoudre les deux sens.
- **Cas de la tête** dans une suppression : si `current->prev == NULL`, on supprime la tête → mettre à jour `*head` et le `prev` du nouveau premier nœud.
- **`idx - 1` sur `unsigned int`** : si `idx == 0` et qu'on ne l'a pas traité en premier, `idx - 1` déborde vers un très grand nombre. Traiter `idx == 0` avant tout calcul.
- **Retourner la bonne valeur** : `delete_dnodeint_at_index` retourne `1` en succès, `-1` en échec ; les fonctions d'ajout retournent l'adresse du nouveau nœud (ou `NULL`).

## Ressources

- [What is a Doubly Linked List (YouTube)](https://www.youtube.com/watch?v=k0pjD12bzP0)
- [Betty style checker (hs-hq/Betty)](https://github.com/hs-hq/Betty)
- [Doubly linked list — Wikipedia](https://en.wikipedia.org/wiki/Doubly_linked_list)
- [Linked list operations — GeeksforGeeks](https://www.geeksforgeeks.org/doubly-linked-list/)
- [Feynman Learning Technique](https://fs.blog/feynman-learning-technique/)
