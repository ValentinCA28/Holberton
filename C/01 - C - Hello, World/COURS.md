# Cours — C - Hello, World

Ce premier chapitre pose les fondations du langage C : comprendre comment un fichier `.c` se transforme en programme exécutable, écrire son premier programme, afficher du texte à l'écran, et adopter dès le départ le style de code imposé par Holberton (Betty).

## À retenir

### Pourquoi le C, et par qui

Le C a été inventé au début des années 1970 par **Dennis Ritchie** aux Bell Labs, pour réécrire le système UNIX. **Brian Kernighan** est le co-auteur du livre de référence « The C Programming Language » (le « K&R »). **Linus Torvalds** est l'auteur du noyau Linux, écrit en C. Le C est « awesome » parce qu'il est **proche de la machine** (on manipule directement la mémoire) tout en restant **portable** : le même code se recompile sur des architectures différentes. C'est le langage des systèmes d'exploitation, des drivers, de l'embarqué.

### Ce qui se passe quand on tape `gcc main.c`

`gcc` n'est pas une seule opération : c'est une **chaîne de 4 étapes**. Comprendre ce découpage est l'objectif central du chapitre.

| Étape | Rôle | Entrée → Sortie | Flag gcc pour s'arrêter là |
|-------|------|-----------------|----------------------------|
| **Préprocesseur** | Traite les lignes `#` (`#include`, `#define`, macros), retire les commentaires | `.c` → `.i` (texte C pur) | `-E` |
| **Compilation** | Traduit le C en assembleur | `.i` → `.s` (assembleur) | `-S` |
| **Assemblage** | Traduit l'assembleur en code machine (objet) | `.s` → `.o` (binaire non lié) | `-c` |
| **Édition de liens (link)** | Relie ton `.o` aux bibliothèques (ex : `printf` de la libc) et produit l'exécutable | `.o` + libs → `a.out` | *(aucun : c'est la fin)* |

Analogie : préparer un plat. Le préprocesseur **rassemble tous les ingrédients** (les `#include` collent le contenu des headers dans ton fichier). La compilation **écrit la recette en langage du chef** (assembleur). L'assemblage **exécute chaque geste** en instructions machine. Le link **dresse l'assiette finale** en y ajoutant les sauces déjà préparées (les fonctions des bibliothèques).

### Le point d'entrée : `main`

Un programme C commence **toujours** son exécution par la fonction `main`. C'est le **point d'entrée** (*entry point*) : le système d'exploitation appelle `main` pour lancer le programme. Sa forme canonique ici est `int main(void)` : elle ne prend **aucun argument** (`void`) et **retourne un `int`**.

Cette valeur de retour est le **code de sortie** du programme, récupérable dans le shell avec `echo $?`. Par convention **`0` = succès**, toute autre valeur = erreur. C'est pourquoi on écrit `return (0);` à la fin d'un programme qui a bien fonctionné (et `return (1);` pour signaler une erreur, comme dans la tâche 9).

### Afficher du texte : `printf`, `puts`, `putchar`

Trois fonctions, trois usages :

- **`putchar(c)`** — affiche **un seul caractère**. `putchar('A');` affiche `A`. C'est la brique de base.
- **`puts(str)`** — affiche **une chaîne** ET ajoute automatiquement un **`\n`** à la fin. `puts("Hello");` affiche `Hello` suivi d'un saut de ligne.
- **`printf(format, ...)`** — la plus riche : affiche une chaîne **formatée** avec des *spécificateurs* (`%d` pour un entier, `%s` pour une chaîne, `%c` pour un caractère…). N'ajoute **pas** de `\n` automatiquement : il faut l'écrire soi-même. `printf("Age: %d\n", 42);` affiche `Age: 42`.

Toutes trois sont déclarées dans le header **`<stdio.h>`** (*standard input/output*). Sans `#include <stdio.h>`, le compilateur ne connaît pas leur prototype et émet un warning.

### `sizeof` : la taille des types

`sizeof` est un **opérateur unaire** (pas une fonction) qui donne, en **octets (bytes)**, la place qu'occupe un type ou une variable en mémoire. `sizeof(int)` vaut typiquement `4`. Son résultat est de type `size_t`, affiché avec `%lu` dans `printf`.

Point clé du chapitre : les tailles **dépendent de l'architecture**. Compilé en 32 bits (`-m32`) vs 64 bits (`-m64`), un `long int` passe de 4 à 8 octets. Cela illustre que le C colle au matériel : le langage garantit seulement des tailles *minimales*, pas des valeurs fixes.

### Trouver le bon header

Pour savoir quel `#include` ajouter pour une fonction standard, on lit le **manuel** : `man 3 printf`. En haut, la section **SYNOPSIS** indique le header à inclure (ici `#include <stdio.h>`). Le `3` cible la section « fonctions de bibliothèque » du manuel.

## Commandes & outils

### Compiler avec gcc

La commande de compilation imposée par Holberton :

```
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 main.c
```

Par défaut, gcc nomme l'exécutable **`a.out`**. On le lance avec `./a.out`. Pour choisir le nom, on utilise `-o` :

```
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 main.c -o hello
./hello
```

### Voir chaque étape de compilation

```
gcc main.c -E -o main.i      # 1. préprocesseur → main.i
gcc main.c -S                # 2. compilation   → main.s (assembleur)
gcc main.c -c                # 3. assemblage    → main.o (objet)
gcc main.c -o cisfun         # 4. tout, exécutable nommé cisfun
```

### Un programme minimal correct

```c
#include <stdio.h>

/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
int main(void)
{
	puts("Hello, World");
	return (0);
}
```

Flux complet : on écrit ce `.c`, on compile, on obtient un exécutable, on l'exécute, il affiche le texte et retourne `0`.

### Vérifier le code de sortie

```
./a.out
echo $?      # affiche la valeur retournée par main (0 = succès)
```

### Écrire sur la sortie d'erreur (stderr)

Sans utiliser `printf`/`puts` (interdits dans la tâche 9), on peut écrire directement avec l'appel système `write` : `write(2, "text", 4);` où **`2`** est le descripteur de **stderr** (`1` = stdout). `write` a besoin de `#include <unistd.h>`.

## Règles & style (linter)

Holberton impose le style **Betty**, vérifié par deux scripts Perl : **`betty-style.pl`** (indentation, longueur de ligne, accolades…) et **`betty-doc.pl`** (documentation des fonctions). Après installation, on lance simplement :

```
betty 4-puts.c
```

Règles majeures à respecter dès ce chapitre :

- **Compilation stricte** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`. `-Werror` transforme chaque *warning* en *erreur* : le code doit compiler **sans le moindre avertissement**. `-std=gnu89` fige la norme du langage (déclarer ses variables en début de bloc, commentaires `/* */` et non `//`).
- **En-tête de fonction obligatoire** (Betty-doc) : chaque fonction, y compris `main`, doit être précédée d'un bloc de commentaire décrivant son rôle et sa valeur de retour :

```c
/**
 * main - Entry point
 *
 * Return: Always 0 (Success)
 */
```

- **Indentation par tabulations**, une instruction par ligne, accolades sur leur propre ligne.
- **Chaque fichier se termine par une ligne vide** (newline final).
- **Fonctions interdites** : `system` est proscrit dans tout le projet. Dans certaines tâches, `printf` **ou** `puts` est interdit (lire l'énoncé : la tâche « puts » interdit `printf`, la tâche « printf » interdit `puts`, la tâche stderr interdit les deux).
- **Scripts shell** : exactement 2 lignes, la première étant `#!/bin/bash`.

## En pratique

- **Respecter le nom de fichier exact** demandé par l'énoncé (`4-puts.c`, `0-preprocessor`…) : la correction automatique en dépend.
- **Reproduire la sortie au caractère près** : un espace ou un `\n` en trop fait échouer le test. Utiliser `./prog | cat -e` (affiche `$` en fin de ligne) pour visualiser les fins de ligne.
- **Piège du `\n`** : `puts` l'ajoute tout seul, `printf` non. Oublier `\n` dans un `printf` est l'erreur la plus fréquente.
- **Piège `sizeof` + `%d`** : `sizeof` renvoie un `size_t`, à afficher avec `%lu`, pas `%d` (sinon warning avec `-Wall`).
- **Rendre les guillemets littéraux** : pour afficher un `"` dans une chaîne, l'échapper : `puts("\"Programming...");`.
- **Scripts exécutables** : `chmod +x 0-preprocessor` avant de lancer `./0-preprocessor`.
- Ne pas confondre **retourner** une valeur (`return (0);`) et **afficher** une valeur.

## Ressources

- [Everything you need to know to start with C (PDF Holberton)](https://s3.eu-west-3.amazonaws.com/hbtn.intranet/uploads/misc/2021/1/d801279f75de6a982a55d752dfd3632909f720f0.pdf)
- [Dennis Ritchie (Wikipedia)](https://en.wikipedia.org/wiki/Dennis_Ritchie)
- ["C" Programming Language: Brian Kernighan (YouTube)](https://www.youtube.com/watch?v=de2Hsvxaf8M)
- [Why C Programming Is Awesome (YouTube)](https://www.youtube.com/watch?v=smGalmxPVYc)
- [Understanding C program Compilation Process (YouTube)](https://www.youtube.com/watch?v=VDslRumKvRA)
- [Betty Coding Style (Wiki officiel)](https://github.com/hs-hq/Betty/wiki)
- [Linus Torvalds on C vs. C++](http://harmful.cat-v.org/software/c++/linus)
- Référence complémentaire : `man 3 printf`, `man puts`, `man putchar`, `man gcc` (manuels système)
- [The C Programming Language, Kernighan & Ritchie (« K&R »)](https://en.wikipedia.org/wiki/The_C_Programming_Language) — la bible du langage
- [cppreference — printf](https://en.cppreference.com/w/c/io/fprintf) — documentation détaillée des spécificateurs de format
