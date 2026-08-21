# Cours — C - File I/O

L'objectif de ce chapitre est d'apprendre à manipuler des fichiers **directement via les appels système POSIX** (`open`, `read`, `write`, `close`) plutôt qu'avec la bibliothèque standard (`fopen`, `fprintf`…). On y découvre les **descripteurs de fichiers** et les **permissions**.

## À retenir

### Appel système vs fonction de bibliothèque

Une **fonction** ordinaire (comme `strlen` ou `printf`) s'exécute entièrement en *espace utilisateur* : c'est du code lié à votre programme.

Un **appel système** (*syscall*) est une **demande faite au noyau** du système d'exploitation. Ouvrir un fichier, écrire sur le disque, réserver de la mémoire : seul le noyau a le droit de toucher au matériel. Le programme fait une transition contrôlée (*mode noyau*) le temps de l'opération, puis reprend la main.

`printf` est une fonction ; elle finit d'ailleurs par appeler le syscall `write` en interne. Dans ce projet, on travaille **directement** avec les syscalls : plus de `printf`, on écrit avec `write`.

### Les descripteurs de fichiers (*file descriptors*)

Quand on ouvre un fichier, le noyau renvoie un **entier positif** : le *file descriptor* (fd). C'est un **ticket** que le programme présentera ensuite à `read`, `write`, `close` pour désigner ce fichier. Le noyau tient une table par processus qui associe ce numéro au vrai fichier.

Trois descripteurs sont **toujours ouverts** au démarrage d'un programme :

| fd | Nom POSIX | Rôle |
|---|---|---|
| 0 | `STDIN_FILENO` | entrée standard (clavier par défaut) |
| 1 | `STDOUT_FILENO` | sortie standard (écran) |
| 2 | `STDERR_FILENO` | sortie d'erreur standard |

Les fichiers que l'on ouvre reçoivent les numéros suivants (3, 4, …). **Conseil Holberton** : utiliser les constantes symboliques (`STDOUT_FILENO`) plutôt que les nombres bruts (`1`).

### Les flags d'ouverture

`open` prend un ou plusieurs *flags* combinés avec l'opérateur OU binaire `|` :

| Flag | Effet |
|---|---|
| `O_RDONLY` | lecture seule |
| `O_WRONLY` | écriture seule |
| `O_RDWR` | lecture **et** écriture |
| `O_CREAT` | créer le fichier s'il n'existe pas (exige un 3ᵉ argument : les permissions) |
| `O_TRUNC` | vider (tronquer à 0) le fichier s'il existe déjà |
| `O_APPEND` | écrire **à la fin** du fichier existant |

Exemple : `O_WRONLY | O_CREAT | O_TRUNC` = « ouvre en écriture, crée-le au besoin, et vide-le ».

### Les permissions

Sur un système de type Unix, chaque fichier porte des permissions pour trois catégories : **propriétaire** (*user*), **groupe**, **autres**. Chacune a trois droits : lecture `r` (4), écriture `w` (2), exécution `x` (1). On les note en **octal** :

- `rw-------` = `0600` : le propriétaire lit et écrit, personne d'autre n'a de droit.
- `rw-rw-r--` = `0664` : propriétaire et groupe lisent/écrivent, les autres lisent seulement.

Ces permissions sont passées **en 3ᵉ argument de `open`**, mais **uniquement** quand on crée le fichier (avec `O_CREAT`). Note : le `umask` du processus peut retirer des bits ; en pratique Holberton attend la valeur exacte demandée.

### Le buffer et la boucle de lecture

`read(fd, buffer, n)` lit **jusqu'à** `n` octets et retourne le nombre **réellement lu** — qui peut être inférieur à `n`. Il retourne `0` à la **fin du fichier** (EOF) et `-1` en cas d'**erreur**. On lit donc par blocs dans une boucle :

```c
char buffer[1024];
ssize_t r;

while ((r = read(fd_from, buffer, 1024)) > 0)
	write(fd_to, buffer, r);   /* écrire exactement r octets, pas 1024 ! */
```

Lire par blocs de 1024 octets (au lieu d'octet par octet) **réduit le nombre de syscalls** donc accélère fortement le programme.

Le type `ssize_t` (*signed size*) est utilisé pour les retours de `read`/`write` car il doit pouvoir valoir `-1`.

## Commandes & outils

### `open` — ouvrir/créer

```c
int fd = open("file.txt", O_WRONLY | O_CREAT | O_TRUNC, 0600);
if (fd == -1)
	return (-1);   /* toujours vérifier l'échec */
```

Nécessite `#include <fcntl.h>`.

### `read` — lire

```c
ssize_t n = read(fd, buffer, count);   /* retourne octets lus, 0=EOF, -1=erreur */
```

### `write` — écrire

```c
ssize_t w = write(fd, buffer, count);  /* retourne octets écrits, -1=erreur */
```

**Vérifier** que `write` a bien écrit **tout** : si `w != count`, l'écriture est incomplète (disque plein, etc.) et c'est une erreur.

### `close` — fermer

```c
if (close(fd) == -1)
	/* gérer l'erreur */ ;
```

Fermer libère le descripteur. Ne pas fermer = fuite de descripteurs. `read`/`write`/`open`/`close` nécessitent `#include <unistd.h>` (et `<fcntl.h>` pour `open`).

### `dprintf` — écrire un message formaté sur un fd

Autorisé pour la tâche `cp`, pratique pour les messages d'erreur sur `stderr` :

```c
dprintf(STDERR_FILENO, "Error: Can't read from file %s\n", argv[1]);
```

### Compilation et test

```
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 3-cp.c -o cp
./cp source.txt dest.txt
ls -l dest.txt        # vérifier permissions et taille
```

## Règles & style (linter)

Contraintes obligatoires de ce projet Holberton :

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`. Aucun warning (`-Werror`).
- **Style Betty** : `betty-style.pl` et `betty-doc.pl` (indentation par tabulations, accolades sur leur ligne, ≤ 80 colonnes, doc au-dessus de chaque fonction).
- **Fonctions de la libc autorisées** : uniquement `malloc`, `free`, `exit`. `printf`, `puts`… sont **interdits** — on écrit avec `write`. (`dprintf` est explicitement autorisé pour la tâche `cp`.)
- **Syscalls autorisés** : `read`, `write`, `open`, `close`.
- **Pas de variables globales**, **maximum 5 fonctions par fichier**.
- **Header** : tous les prototypes (+ celui de `_putchar`) dans `main.h`, **include-guardé**.
- Chaque fichier finit par une **nouvelle ligne**.
- **Préférer les constantes symboliques POSIX** : `read(STDIN_FILENO, ...)` plutôt que `read(0, ...)`.

Lancer le linter :

```
betty main.h *.c
```

## En pratique

- **Nommer les fichiers exactement** : `0-read_textfile.c`, `1-create_file.c`, `2-append_text_to_file.c`, `3-cp.c`.
- **Pousser `main.h`**, pas les `main.c` de test.

### Header type

```c
#ifndef MAIN_H
#define MAIN_H

#include <sys/types.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>
#include <stdlib.h>

int _putchar(char c);
ssize_t read_textfile(const char *filename, size_t letters);
int create_file(const char *filename, char *text_content);
int append_text_to_file(const char *filename, char *text_content);

#endif /* MAIN_H */
```

### Codes de sortie de `cp` (tâche 3)

Le programme `cp` doit sortir avec des codes précis et écrire sur `stderr` :

| Code | Condition | Message |
|---|---|---|
| `97` | mauvais nombre d'arguments | `Usage: cp file_from file_to` |
| `98` | lecture de `file_from` impossible | `Error: Can't read from file NAME` |
| `99` | écriture de `file_to` impossible | `Error: Can't write to NAME` |
| `100` | `close` échoue | `Error: Can't close fd FD_VALUE` |

### Pièges classiques

- **Écrire `count` au lieu de `r`** : après `read`, on écrit **exactement** le nombre d'octets lus (`write(fd, buffer, r)`), jamais la taille du buffer — sinon on écrit des octets parasites en fin de fichier.
- **Oublier de vérifier `open`/`read`/`write`** : chaque syscall retourne `-1` en cas d'échec. Toujours tester.
- **Fuite de mémoire ou de descripteur** : en cas d'erreur au milieu, `free` le buffer et `close` les fd ouverts **avant** de retourner.
- **`write` partiel** : `write` peut écrire moins que demandé ; comparer le retour à la quantité voulue.
- **Permissions passées sans `O_CREAT`** : le 3ᵉ argument de `open` n'a d'effet qu'à la **création** du fichier.
- **`read_textfile`** : allouer un buffer de `letters` octets, écrire exactement ce qui a été lu, et retourner `0` sur toute erreur (filename NULL, open échoué, write incomplet).

## Ressources

- [File descriptors — Wikipedia](https://en.wikipedia.org/wiki/File_descriptor)
- [How to Use the I/O System Calls Open, Close, Read and Write](https://medium.com/@muirujackson/how-to-use-the-i-o-system-calls-open-close-read-and-write-f6f80dc61e2a)
- [C Programming in Linux — open() read() write() (YouTube)](https://www.youtube.com/watch?v=WxNSJAbQ8Ik)
- `man 2 open`, `man 2 read`, `man 2 write`, `man 2 close`, `man 3 dprintf`
- [Betty style checker (hs-hq/Betty)](https://github.com/hs-hq/Betty)
- [Feynman Learning Technique](https://fs.blog/feynman-learning-technique/)
