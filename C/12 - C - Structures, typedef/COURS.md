# Cours — C - Structures, typedef

Ce chapitre introduit la façon dont le C **regroupe plusieurs données de types différents sous un même nom** : la structure (`struct`). On apprend à la définir, à la manipuler par pointeur, à en créer une version allouée dynamiquement, puis à donner un alias lisible à son type avec `typedef`. C'est la brique qui, plus tard, rendra possibles les listes chaînées, les arbres et les tables de hachage.

## À retenir

### Qu'est-ce qu'une structure ?
Un tableau regroupe des éléments **du même type**. Une structure regroupe des éléments de **types différents** sous une seule entité logique. Un chien, c'est un `name` (chaîne), un `age` (flottant) et un `owner` (chaîne) : trois informations hétérogènes qui vont ensemble. Sans structure, on trimballerait trois variables séparées ; avec, on manipule un seul objet `struct dog`.

```c
struct dog
{
    char *name;
    float age;
    char *owner;
};
```
`name`, `age`, `owner` sont les **membres** (ou champs). Cette déclaration crée un *type*, pas une variable ; on instancie ensuite avec `struct dog my_dog;`.

### Accéder aux membres : `.` vs `->`
Deux opérateurs, selon qu'on tient la structure ou un pointeur vers elle :

| On a… | Opérateur | Exemple |
|-------|-----------|---------|
| la structure directement | `.` (point) | `my_dog.age = 3.5;` |
| un **pointeur** vers la structure | `->` (flèche) | `d->age = 3.5;` |

`d->age` est un raccourci pour `(*d).age` : « déréférence `d`, puis prends le membre `age` ». On utilise la flèche en permanence parce qu'on passe presque toujours les structures **par pointeur** aux fonctions (voir plus bas).

### Pourquoi passer une structure par pointeur ?
Passer une structure « par valeur » à une fonction en **copie** tous les membres — coûteux, et surtout la fonction travaille sur la copie, pas sur l'original. En passant un `struct dog *`, la fonction reçoit l'**adresse** : elle peut *modifier* l'objet réel (`init_dog`) sans le dupliquer. C'est plus rapide et c'est ce qui permet à `init_dog` de remplir votre variable.

### `typedef` : donner un alias à un type
Écrire `struct dog` partout est verbeux. `typedef` crée un synonyme :
```c
typedef struct dog dog_t;
```
Désormais `dog_t` et `struct dog` désignent le même type. On peut écrire `dog_t my_dog;` au lieu de `struct dog my_dog;`. La convention `_t` (comme `size_t`, `dog_t`) signale « c'est un nom de type ». `typedef` ne crée aucune donnée : c'est un simple renommage à la compilation, pour la lisibilité.

### Structure allouée dynamiquement
`new_dog` illustre le motif « constructeur » : on `malloc` la structure *elle-même*, puis on `malloc` séparément la mémoire de chaque champ chaîne pour en **stocker une copie** (l'énoncé exige une copie de `name` et `owner`, pas juste le pointeur d'origine qui pourrait disparaître). Chaque allocation se teste, et en cas d'échec on **libère ce qui a déjà été alloué** avant de renvoyer `NULL` — sinon on fuit.

```
new_dog:  malloc(dog_t)  →  malloc(name)  →  malloc(owner)
free_dog: free(owner)    →  free(name)    →  free(dog_t)   (ordre inverse)
```

### Libérer dans le bon ordre
`free_dog` doit libérer **d'abord les champs internes, puis la structure**. Si on libère `d` d'abord, on perd l'accès à `d->name` et `d->owner` : on ne peut plus les libérer → fuite. La règle : on libère de l'intérieur vers l'extérieur.

## Commandes & outils

### Compiler et tester
```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 4-main.c 4-new_dog.c -o e
./e
```

### Définir et utiliser une structure
```c
#include <stdio.h>
#include "dog.h"

int main(void)
{
    struct dog my_dog;          /* instanciation sur la pile */

    my_dog.name = "Poppy";       /* accès par '.' */
    my_dog.age = 3.5;
    printf("%s a %.1f ans\n", my_dog.name, my_dog.age);
    return (0);
}
```

### Vérifier l'absence de fuite
```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 5-main.c 5-free_dog.c 4-new_dog.c -o f
valgrind ./f
```
Cible : `All heap blocks were freed -- no leaks are possible`. Dans l'exemple du README, `4 allocs, 4 frees` : la structure + `name` + `owner` (+ une alloc interne de la libc) sont tous libérés.

## Règles & style (linter)

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`. `-Werror` : zéro warning toléré.
- **Style Betty** — `betty-style.pl` et `betty-doc.pl` :
  ```bash
  betty-style.pl dog.h 4-new_dog.c
  betty-doc.pl dog.h 4-new_dog.c
  ```
- **Documentation des structures** : Betty impose un commentaire au-dessus de chaque `struct`, décrivant chaque membre avec `@nom:`. C'est vérifié par `betty-doc.pl` :
  ```c
  /**
   * struct dog - information about a dog
   * @name: dog name
   * @age: dog age
   * @owner: dog owner
   */
  ```
  (voir la [page Betty sur la documentation des data structures](https://github.com/hs-hq/Betty/wiki/Documentation:-Data-structures)).
- **Fonctions autorisées** : `printf`, `malloc`, `free`, `exit` (ce chapitre autorise `printf`, contrairement au précédent).
- **Header include-guarded obligatoire** (`#ifndef DOG_H` / `#define DOG_H` / `#endif`).
- **Pas de variables globales**, **max 5 fonctions par fichier**.

## En pratique

- **Noms de fichiers exacts** : `dog.h`, `1-init_dog.c`, `2-print_dog.c`, `4-new_dog.c`, `5-free_dog.c`. Le header s'appelle bien `dog.h` (pas `main.h`).
- **Le header centralise tout** : définition de `struct dog`, le `typedef ... dog_t`, et les prototypes de `init_dog`, `print_dog`, `new_dog`, `free_dog`. Chaque `.c` fait `#include "dog.h"`.
- **Include guard** : sans lui, inclure `dog.h` deux fois redéfinit `struct dog` → erreur de compilation. Le `#ifndef/#define/#endif` garantit une seule inclusion.
- **Gérer `NULL` défensivement** : `init_dog`, `print_dog`, `free_dog` doivent tester si `d` est `NULL` et ne rien faire dans ce cas. Pour `print_dog`, un membre `name`/`owner` à `NULL` s'affiche `(nil)`.
- **Le point-virgule après `}`** : une définition de `struct` se termine par `};`. L'oublier casse tout — erreur classique.
- **Pièges d'allocation dans `new_dog`** :
  - Copier le *pointeur* au lieu de copier le *contenu* (l'énoncé veut une copie).
  - Oublier le `+1` pour le `'\0'` en allouant les chaînes.
  - Ne pas libérer les allocations déjà réussies quand une allocation suivante échoue → fuite en cas d'erreur.
- **Ne pas pousser les `main.c`** de test : Holberton fournit les siens.

## Ressources

- [struct (C programming language) — Wikipedia](https://en.wikipedia.org/wiki/Struct_(C_programming_language))
- [typedef — The C Book (GBdirect)](https://publications.gbdirect.co.uk//c_book/chapter8/typedef.html)
- [Betty — Documentation des data structures](https://github.com/hs-hq/Betty/wiki/Documentation:-Data-structures)
- [The Lost Art of C Structure Packing (avancé)](http://www.catb.org/esr/structure-packing/)
- *Programming in C*, Stephen Kochan — chapitre 8, « Working with Structures » (p.163-189)
- [cppreference — struct declaration](https://en.cppreference.com/w/c/language/struct)
