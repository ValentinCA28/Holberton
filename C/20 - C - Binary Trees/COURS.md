# Cours — C - Binary Trees

Ce chapitre t'apprend à représenter, parcourir et mesurer des **arbres binaires** en C. C'est ta première vraie structure de données non linéaire : au lieu d'aligner les éléments comme dans une liste chaînée, tu les organises en hiérarchie, ce qui ouvre la porte à des recherches beaucoup plus rapides.

## À retenir

### Qu'est-ce qu'un arbre binaire ?

Un **arbre binaire** est un ensemble de nœuds reliés par des liens *parent → enfant*, où **chaque nœud a au plus deux enfants** : un enfant gauche (`left`) et un enfant droit (`right`). Le nœud tout en haut, sans parent, s'appelle la **racine** (*root*). Un nœud sans enfant est une **feuille** (*leaf*).

L'analogie de l'arbre généalogique fonctionne bien, mais dessiné à l'envers : la racine en haut, les feuilles en bas. Chaque nœud « connaît » son parent et ses deux enfants via des pointeurs.

La structure utilisée dans tout le projet :

```c
struct binary_tree_s
{
    int n;                        /* valeur stockée */
    struct binary_tree_s *parent; /* pointeur vers le parent */
    struct binary_tree_s *left;   /* enfant gauche */
    struct binary_tree_s *right;  /* enfant droit */
};
typedef struct binary_tree_s binary_tree_t;
```

Le pointeur `parent` (absent d'une liste simplement chaînée) est précieux : il permet de *remonter* dans l'arbre (calcul de profondeur, recherche de frère/oncle) sans repartir de la racine.

### Arbre binaire vs Binary Search Tree (BST)

Un **arbre binaire simple** ne suit **aucune règle** sur les valeurs : n'importe quel nombre peut être placé n'importe où. C'est le cas des tâches 0 à 23 de ce projet.

Un **Binary Search Tree (BST)** ajoute une **règle d'ordre** : pour tout nœud, *toutes* les valeurs du sous-arbre gauche sont **inférieures** à la sienne, et *toutes* celles du sous-arbre droit lui sont **supérieures**. Cette invariante est ce qui rend le BST utile : elle permet de chercher une valeur en éliminant la moitié de l'arbre à chaque étape (comme une recherche dichotomique).

| | Arbre binaire simple | Binary Search Tree |
|---|---|---|
| Ordre des valeurs | aucun | gauche < nœud < droite |
| Recherche | O(n) (tout parcourir) | O(h) ≈ O(log n) si équilibré |
| Insertion | libre | à une position imposée par l'ordre |

### Le gain de complexité face aux listes chaînées

Dans une liste chaînée, chercher un élément coûte **O(n)** : dans le pire cas tu parcours toute la liste. Dans un BST **équilibré**, chercher coûte **O(h)** où `h` est la hauteur — et un arbre équilibré de `n` nœuds a une hauteur de l'ordre de **log₂(n)**.

Concrètement : chercher dans 1 000 000 d'éléments, c'est ~1 000 000 d'étapes dans une liste, contre ~20 dans un BST équilibré (2²⁰ ≈ 1 000 000). C'est **exponentiellement** mieux. Attention : ce gain n'existe que si l'arbre reste équilibré — un BST dégénéré (chaque nœud n'a qu'un enfant) redevient une liste chaînée en O(n). D'où l'intérêt des arbres AVL (auto-équilibrés), abordés plus loin dans le projet complet.

### Profondeur, hauteur, taille

Ces trois mesures reviennent partout, ne les confonds pas :

- **Profondeur (*depth*)** d'un nœud = nombre d'**arêtes** entre ce nœud et la racine. La racine est à la profondeur `0`. On la calcule en **remontant** via `parent`.
- **Hauteur (*height*)** d'un arbre (ou d'un sous-arbre) = nombre d'arêtes sur le **plus long chemin** de la racine vers une feuille. Un arbre à un seul nœud a une hauteur de `0`. On la calcule en **descendant** récursivement.
- **Taille (*size*)** = nombre **total** de nœuds de l'arbre.

> Piège Holberton classique : ici la hauteur se compte en **arêtes**, pas en nœuds. Un nœud seul a hauteur 0, pas 1. Vérifie toujours cette convention car d'autres cours comptent en nœuds.

Le **balance factor** (facteur d'équilibre) d'un nœud = `hauteur(sous-arbre gauche) − hauteur(sous-arbre droit)`. S'il vaut 0, ±1 partout, l'arbre est équilibré (au sens AVL).

### Les méthodes de parcours (traversal)

Parcourir un arbre, c'est visiter chaque nœud exactement une fois. Trois parcours **en profondeur** (DFS) se distinguent par le *moment* où on traite le nœud courant par rapport à ses enfants :

| Parcours | Ordre | Mnémonique | Usage typique |
|---|---|---|---|
| **Pre-order** | Nœud → Gauche → Droite | on traite *avant* de descendre | copier/sérialiser un arbre |
| **In-order** | Gauche → Nœud → Droite | on traite *entre* les deux | sur un **BST**, sort les valeurs **triées** ! |
| **Post-order** | Gauche → Droite → Nœud | on traite *après* être remonté | **libérer** un arbre (enfants avant parent) |

Retiens la logique : le préfixe (*pre/in/post*) indique quand la **racine** est visitée. Le parcours in-order d'un BST produit la liste triée — c'est la propriété la plus utile à connaître. Le post-order est indispensable pour `delete` : on ne peut libérer un parent qu'après ses enfants, sinon on perd l'accès à eux.

Il existe aussi un parcours **en largeur** (BFS, *level-order*) qui visite niveau par niveau, mais il nécessite une file (queue).

### Les formes particulières d'arbres

Ces définitions sont testées dans les fonctions `is_full`, `is_perfect`, `is_complete` :

- **Full (plein)** : chaque nœud a **0 ou 2 enfants**, jamais un seul.
- **Perfect (parfait)** : *full* **et** toutes les feuilles sont au **même niveau**. Un arbre parfait de hauteur `h` a exactement `2^(h+1) − 1` nœuds.
- **Complete (complet)** : tous les niveaux sont remplis, sauf peut-être le dernier, rempli de **gauche à droite**.
- **Balanced (équilibré)** : pour chaque nœud, la différence de hauteur entre les deux sous-arbres est **au plus 1**.

Relations utiles : *perfect ⟹ full* et *perfect ⟹ complete*, mais les réciproques sont fausses.

## Commandes & outils

### Compilation

Toujours la même ligne, en incluant **tous** les `.c` nécessaires (ta fonction + les dépendances + le `main` de test + la fonction d'affichage fournie) :

```
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 \
    binary_tree_print.c 0-main.c 0-binary_tree_node.c -o 0-node
./0-node
```

`binary_tree_print.c` est fourni **uniquement pour visualiser** l'arbre pendant tes tests. Tu ne le pushes pas, il ne sert pas à la correction.

### Le fichier main de test

Les `*-main.c` de l'énoncé sont des **exemples** : tu peux les créer pour tester, mais ne les pushe pas (Holberton utilise ses propres `main.c`). Un main type construit un petit arbre à la main puis appelle ta fonction.

### valgrind — traquer les fuites

Dès qu'il y a du `malloc`/`free` (tâches `node`, `delete`), vérifie l'absence de fuite :

```
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 \
    binary_tree_print.c 3-main.c 3-binary_tree_delete.c \
    0-binary_tree_node.c 2-binary_tree_insert_right.c -o 3-del
valgrind ./3-del
```

Tu vises `All heap blocks were freed -- no leaks are possible` et `ERROR SUMMARY: 0 errors`.

### La récursivité : ton outil principal

Presque toutes les fonctions de ce projet s'écrivent naturellement en **récursif**, car un arbre est une structure récursive (chaque enfant est lui-même la racine d'un sous-arbre). Le squelette est toujours le même :

```c
size_t binary_tree_size(const binary_tree_t *tree)
{
    if (tree == NULL)          /* cas de base : arbre vide */
        return (0);
    /* cas général : 1 + résultat sur gauche + résultat sur droite */
    return (1 + binary_tree_size(tree->left) + binary_tree_size(tree->right));
}
```

Le **cas de base** (`tree == NULL`) arrête la descente ; le **cas général** combine les résultats des deux sous-arbres.

## Règles & style (linter)

- **Compilation imposée** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89` sur Ubuntu 20.04. Le moindre warning devient une erreur (`-Werror`), donc ton code doit compiler *propre*.
- **Style Betty** : ton code est vérifié par [`betty-style.pl`](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) (indentation en tabulations, accolades, longueur de ligne ≤ 80, etc.) et [`betty-doc.pl`](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl) (chaque fichier et chaque fonction doit avoir un **commentaire de documentation** au format Betty).
- Lancer le linter (après avoir installé Betty) :
  ```
  betty binary_trees.h *.c
  ```
- **Pas de variables globales.**
- **Maximum 5 fonctions par fichier.**
- La bibliothèque standard est **autorisée** (`malloc`, etc.).
- **Header obligatoire** : tous les prototypes vont dans `binary_trees.h`, qui doit être **include-guardé** :
  ```c
  #ifndef BINARY_TREES_H
  #define BINARY_TREES_H
  #include <stdlib.h>
  /* structs + typedefs + prototypes ici */
  #endif /* BINARY_TREES_H */
  ```
- Tous les fichiers finissent par une **nouvelle ligne**.

### Exemple de documentation Betty attendue

```c
/**
 * binary_tree_node - Creates a binary tree node
 * @parent: Pointer to the parent node of the node to create
 * @value: Value to put in the new node
 *
 * Return: Pointer to the new node, or NULL on failure
 */
```

Le bloc `/** ... */`, avec `@param` pour chaque argument et une ligne `Return:` si la fonction renvoie une valeur, est **obligatoire** pour passer `betty-doc`.

## En pratique

- **Respecte scrupuleusement les noms de fichiers** de l'énoncé (`0-binary_tree_node.c`, `9-binary_tree_height.c`, …). La correction attend ces noms exacts.
- **Gère toujours le cas `NULL`** en premier dans chaque fonction : c'est à la fois le cas de base de ta récursion et une exigence explicite de la plupart des tâches (retourner `0` ou `NULL`).
- **`depth` remonte, `height` descend.** Ne mélange pas les deux : la profondeur s'obtient en suivant `parent`, la hauteur en explorant `left`/`right`.
- **Réutilise tes fonctions.** `is_perfect` s'appuie sur `height` et `size` ; `balance` sur `height`. Comme Holberton compile fichier par fichier, tu dois parfois **recopier** un helper (ex. `binary_tree_height`) dans le `.c` courant, en le passant `static` s'il n'est pas exposé dans le header — sinon tu auras une erreur de symbole dupliqué ou de fonction manquante.
- **Insert left/right** : si le parent a déjà un enfant de ce côté, le nouveau nœud prend sa place et l'ancien enfant devient l'enfant *du même côté* du nouveau nœud. N'oublie pas de mettre à jour le pointeur `parent` de l'ancien enfant.
- **Pièges de récursion** : oublier le cas de base = boucle infinie/segfault. Traiter le nœud au mauvais moment = mauvais parcours. Pour `delete`, impérativement en **post-order** (libérer les enfants avant le parent).
- **`size_t` vs `int`** : hauteur, profondeur, taille renvoient `size_t` (jamais négatif) ; le balance factor renvoie `int` (car il peut être négatif).

## Ressources

- [Binary tree (Wikipedia)](https://en.wikipedia.org/wiki/Binary_tree) — *à ne pas confondre avec un B-tree*
- [Data Structure and Algorithms - Tree (TutorialsPoint)](https://www.tutorialspoint.com/data_structures_algorithms/tree_data_structure.htm)
- [Tree Traversal (TutorialsPoint)](https://www.tutorialspoint.com/data_structures_algorithms/tree_traversal.htm)
- [Binary Search Tree (Wikipedia)](https://en.wikipedia.org/wiki/Binary_search_tree)
- [Data structures: Binary Tree (YouTube, mycodeschool)](https://www.youtube.com/watch?v=H5JubkIy_p8)
- [Fonction `binary_tree_print` fournie par Holberton](https://github.com/hs-hq/0x1C.c)
- [Betty — le linter de style Holberton](https://github.com/hs-hq/Betty)
- [Visualisation interactive d'arbres binaires (VisuAlgo)](https://visualgo.net/en/bst) — pour *voir* insertions et parcours en animation
