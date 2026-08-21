# Cours — C - Hash tables

L'objectif de ce chapitre est de comprendre et d'implémenter une **table de hachage** (*hash table*) : la structure de données qui permet de retrouver une valeur à partir d'une clé en temps quasi constant. C'est le mécanisme qui se cache derrière les dictionnaires Python (`d = {'a': 1}`).

## À retenir

### Le problème que résout une table de hachage

On veut associer des **clés** à des **valeurs** (`"betty"` → `"cool"`) et pouvoir :
- **ajouter** une paire clé/valeur,
- **retrouver** une valeur à partir de sa clé,

le tout **très vite**, même avec des milliers d'entrées.

Avec un tableau classique, chercher une clé impose de parcourir tous les éléments : O(n). Une table de hachage vise le **O(1) en moyenne** : on calcule directement *où* ranger et retrouver chaque paire.

### La fonction de hachage

Une **fonction de hachage** transforme une clé (ici une chaîne) en un **grand entier** de façon déterministe. La même clé donne toujours le même nombre.

Un **bon** hash a deux propriétés :
1. **Déterministe** : même entrée → même sortie.
2. **Bonne dispersion** (*uniformité*) : il éparpille les clés le plus uniformément possible sur toute la plage de sortie, pour éviter que trop de clés atterrissent au même endroit.

Ce projet utilise l'algorithme **djb2** (de Daniel J. Bernstein), simple et réputé pour sa bonne dispersion :

```c
unsigned long int hash_djb2(const unsigned char *str)
{
	unsigned long int hash = 5381;
	int c;

	while ((c = *str++))
		hash = ((hash << 5) + hash) + c;   /* hash * 33 + c */
	return (hash);
}
```

`hash << 5` équivaut à `hash * 32`, donc `(hash << 5) + hash == hash * 33`. La constante de départ `5381` et le facteur `33` sont empiriquement excellents pour les chaînes.

### De la clé à l'index : le modulo

Le hash est un énorme nombre ; le tableau, lui, a une taille `size` limitée. On ramène le hash dans l'intervalle `[0, size - 1]` avec l'opérateur **modulo** :

```c
unsigned long int key_index(const unsigned char *key, unsigned long int size)
{
	return (hash_djb2(key) % size);
}
```

`index = hash % size` garantit un indice valide dans le tableau. C'est la case où la paire sera rangée.

### Les collisions

Comme on écrase un immense espace de hachage dans un petit tableau, **deux clés différentes peuvent tomber sur le même index** : c'est une **collision**. Elle est inévitable (principe des tiroirs). La question n'est pas de les éviter mais de les **gérer**.

Deux grandes familles :

| Méthode | Principe |
|---|---|
| **Chaînage** (*separate chaining*) | Chaque case du tableau pointe vers une **liste chaînée** de paires. En cas de collision, on ajoute un nœud à la liste. |
| **Adressage ouvert** (*open addressing*) | On range la paire dans une **autre case libre** du tableau (sondage linéaire, quadratique…). |

**Ce projet utilise le chaînage.** C'est pourquoi la structure est un tableau de **pointeurs de listes chaînées** — on réutilise tout ce qu'on a appris sur les listes.

### Les structures

```c
typedef struct hash_node_s
{
	char *key;                   /* clé, unique dans la table */
	char *value;                 /* valeur associée */
	struct hash_node_s *next;    /* nœud suivant en cas de collision */
} hash_node_t;

typedef struct hash_table_s
{
	unsigned long int size;      /* taille du tableau */
	hash_node_t **array;         /* tableau de listes chaînées */
} hash_table_t;
```

`array` est un **tableau de pointeurs** : `array[i]` est la tête de la liste des paires tombées à l'index `i` (ou `NULL` si la case est vide).

### Avantages et limites

**Avantages** : recherche/insertion/suppression en **O(1) en moyenne** ; idéal pour les dictionnaires, caches, index, comptage d'occurrences, détection de doublons.

**Limites** : pas d'ordre naturel des clés ; performance qui se dégrade en **O(n)** si trop de collisions (mauvais hash ou table trop petite) ; surcoût mémoire ; pas adapté aux recherches par intervalle (« toutes les clés entre X et Y »).

**Analogie** : une table de hachage est un vestiaire. Le numéro de votre ticket (le hash de votre nom) vous envoie directement au bon casier, sans fouiller tous les autres. Si deux personnes tombent sur le même casier, on y accroche plusieurs manteaux (la liste chaînée).

## Commandes & outils

### `malloc` / `calloc` / `free`

Ce chapitre **autorise toute la bibliothèque standard C**. Pour créer la table, `calloc` est idéal car il **initialise la mémoire à zéro** — donc toutes les cases du tableau sont à `NULL` d'emblée :

```c
hash_table_t *ht = malloc(sizeof(hash_table_t));
ht->size = size;
ht->array = calloc(size, sizeof(hash_node_t *));   /* toutes les cases à NULL */
```

Vérifier chaque allocation, et `free` proprement dans `hash_table_delete` (chaque nœud : `key`, `value`, puis le nœud ; enfin `array` et la table).

### `strdup` — dupliquer clé et valeur

Les clés et valeurs doivent être **copiées** (la table en est propriétaire) :

```c
node->key = strdup(key);
node->value = strdup(value);
```

En cas de **mise à jour** d'une clé existante, on remplace la valeur : `free(node->value)` puis `node->value = strdup(value)`.

### Compilation et test mémoire

```
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 5-main.c 0-hash_table_create.c \
    1-djb2.c 2-key_index.c 3-hash_table_set.c 4-hash_table_get.c \
    5-hash_table_print.c -o f
./f
valgrind ./f          # vérifier 0 fuite après hash_table_delete
```

### Chaînes qui entrent en collision (pour tester)

Utiles pour vérifier la gestion des collisions avec djb2 :

- **hetairas** ↔ **mentioner**
- **heliotropes** ↔ **neurospora**
- **depravement** ↔ **serafins**
- **stylist** ↔ **subgenera**
- **joyful** ↔ **synaphea**
- **redescribed** ↔ **urites**
- **dram** ↔ **vivency**

## Règles & style (linter)

Contraintes obligatoires de ce projet Holberton :

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`. Aucun warning (`-Werror`).
- **Style Betty** : `betty-style.pl` et `betty-doc.pl` (tabulations, accolades sur leur ligne, ≤ 80 colonnes, en-tête de doc au-dessus de chaque fonction **et** de chaque structure).
- **Bibliothèque standard C autorisée** : contrairement aux autres projets bas niveau, ici `printf`, `malloc`, `calloc`, `strdup`, `strcmp`… sont **permis**.
- **Pas de variables globales**, **maximum 5 fonctions par fichier**.
- **Header** : tous les prototypes dans `hash_tables.h`, **include-guardé**.
- Chaque fichier finit par une **nouvelle ligne**.

Lancer le linter :

```
betty hash_tables.h *.c
```

## En pratique

- **Nommer les fichiers exactement** : `0-hash_table_create.c`, `1-djb2.c`, `2-key_index.c`, `3-hash_table_set.c`, `4-hash_table_get.c`, `5-hash_table_print.c`, `6-hash_table_delete.c`.
- **Pousser `hash_tables.h`** avec les deux structures documentées et tous les prototypes.

### Header type

```c
#ifndef HASH_TABLES_H
#define HASH_TABLES_H

#include <stdlib.h>
#include <stdio.h>
#include <string.h>

typedef struct hash_node_s
{
	char *key;
	char *value;
	struct hash_node_s *next;
} hash_node_t;

typedef struct hash_table_s
{
	unsigned long int size;
	hash_node_t **array;
} hash_table_t;

hash_table_t *hash_table_create(unsigned long int size);
unsigned long int hash_djb2(const unsigned char *str);
unsigned long int key_index(const unsigned char *key, unsigned long int size);
int hash_table_set(hash_table_t *ht, const char *key, const char *value);
char *hash_table_get(const hash_table_t *ht, const char *key);
void hash_table_print(const hash_table_t *ht);
void hash_table_delete(hash_table_t *ht);

#endif /* HASH_TABLES_H */
```

### Logique de `hash_table_set`

1. Rejeter les cas invalides : `ht == NULL`, `key == NULL` ou clé vide (`*key == '\0'`).
2. Calculer `index = key_index(key, ht->size)`.
3. Parcourir la liste `ht->array[index]` : si la clé **existe déjà**, mettre à jour sa valeur (`free` l'ancienne, `strdup` la nouvelle) et retourner `1`.
4. Sinon créer un nœud, `strdup` clé et valeur, et l'insérer **en tête** de la liste (`node->next = ht->array[index]; ht->array[index] = node;`).

### `hash_table_print` — le format exact

On parcourt le tableau **case par case**, puis chaque liste, en affichant `'key': 'value'` séparés par `, `, le tout entre accolades :

```
{'Betty': 'Cool', 'python': 'awesome', '98': 'Battery Street'}
```

Une table vide affiche `{}`. Astuce : un booléen « premier élément déjà affiché ? » pour gérer les virgules.

### Pièges classiques

- **Modulo par zéro** : si `size == 0`, `hash % size` plante. `hash_table_create` doit retourner `NULL` pour `size == 0`.
- **Fuite sur mise à jour** : quand on remplace la valeur d'une clé existante, `free` l'ancienne `value` sinon fuite mémoire.
- **Ordre de libération dans `delete`** : pour chaque nœud, `free(node->key)`, `free(node->value)`, puis `free(node)` — après avoir sauvegardé `node->next`. Enfin `free(ht->array)` puis `free(ht)`.
- **Clé vide** : `hash_table_set` doit refuser une clé vide (retourner `0`), mais accepter une **valeur** vide.
- **`hash_table_get` sur clé absente** : retourner `NULL`, ne pas planter.

## Ressources

- [What is a HashTable Data Structure — Part 0 (YouTube)](https://www.youtube.com/watch?v=MfhjkfocRR0)
- [Hash function — Wikipedia](https://en.wikipedia.org/wiki/Hash_function)
- [Hash table — Wikipedia](https://en.wikipedia.org/wiki/Hash_table)
- [Fonction djb2 (gist)](https://gist.github.com/papamuziko/7bb52dfbb859fdffc4bd0f95b76f71e8)
- [Python dictionary implementation (Laurent Luce)](https://www.laurentluce.com/posts/python-dictionary-implementation/)
- [Dictionary vs hash table (StackOverflow)](https://stackoverflow.com/questions/2061222/what-is-the-true-difference-between-a-dictionary-and-a-hash-table)
- [Betty style checker (hs-hq/Betty)](https://github.com/hs-hq/Betty)
