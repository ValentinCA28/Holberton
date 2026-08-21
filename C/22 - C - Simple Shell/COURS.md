# Cours — C - Simple Shell

Ce projet est un aboutissement : tu écris ton propre **interpréteur de commandes UNIX** (`hsh`), une mini-version de `/bin/sh`. C'est ici que se rejoignent tout ce que tu as appris — pointeurs, chaînes, allocation mémoire, arguments — autour d'un thème central : **comment un système d'exploitation crée et exécute des programmes**.

## À retenir

### Un peu d'histoire (souvent au quiz)

- **Ken Thompson** a conçu et implémenté le premier système **UNIX** (aux Bell Labs, ~1969) et a écrit le premier **shell UNIX** (le *Thompson shell*, `sh`).
- Il a aussi inventé le langage **B**, l'ancêtre direct du **C** (créé ensuite par Dennis Ritchie).

### Qu'est-ce qu'un shell et comment ça marche ?

Un **shell** est un programme qui lit des commandes (au clavier ou depuis un fichier/pipe), les interprète, lance les programmes correspondants, attend leur fin, puis recommence. Sa boucle de vie (*REPL*) :

1. **Afficher un prompt** (en mode interactif seulement).
2. **Lire** une ligne (`getline`).
3. **Découper** la ligne en mots (*tokenization*, `strtok`) : la commande + ses arguments.
4. **Localiser** l'exécutable (via le `PATH`).
5. **Créer un processus enfant** (`fork`) et y **exécuter** le programme (`execve`).
6. Le parent **attend** la fin de l'enfant (`wait`/`waitpid`).
7. Recommencer.

### PID et PPID

Chaque processus a un identifiant unique, le **PID** (*Process ID*), et connaît le PID de son parent, le **PPID** (*Parent Process ID*). Quand ton shell fait un `fork`, il devient le **parent** du nouveau processus enfant. `getpid()` renvoie le PID courant, `getppid()` celui du parent.

### fork / execve / wait : le cœur du mécanisme

C'est **le** concept central du projet. Pour lancer un programme externe, un shell ne peut pas simplement « appeler » ce programme : il doit d'abord se **dupliquer**, puis **remplacer** le double par le programme voulu.

- **`fork()`** duplique le processus courant. À partir de cet instant il y a **deux** processus quasi identiques. `fork` renvoie :
  - `0` **dans l'enfant**,
  - le **PID de l'enfant dans le parent**,
  - `-1` en cas d'échec.
- **`execve(path, argv, envp)`** **remplace** l'image du processus courant par un nouveau programme. Si `execve` réussit, il **ne revient jamais** (le code qui suit n'est atteint qu'en cas d'échec). C'est pour ça qu'on l'appelle **dans l'enfant** : on ne veut pas écraser le shell lui-même.
- **`wait`/`waitpid`** suspend le **parent** jusqu'à ce que l'enfant se termine, et récupère son **statut de sortie**. Sans `wait`, le parent continuerait immédiatement (et créerait des processus *zombies*).

```c
pid_t pid = fork();
if (pid == -1)
    perror("fork");
else if (pid == 0)          /* --- enfant --- */
{
    if (execve(path, argv, environ) == -1)
    {
        perror(argv[0]);
        exit(EXIT_FAILURE); /* si execve échoue, on quitte l'enfant */
    }
}
else                        /* --- parent --- */
    wait(&status);          /* on attend la fin de l'enfant */
```

Schéma mental : `fork` = la cellule se divise en deux ; `execve` = l'un des deux jumeaux se transforme en un autre être ; `wait` = le parent patiente que le jumeau transformé finisse sa vie.

### Fonction vs system call

- Une **fonction de bibliothèque** (ex. `printf`, `malloc`, `strtok`) s'exécute en *espace utilisateur* ; elle fait partie de la libc.
- Un **appel système** (*system call*, ex. `fork`, `execve`, `read`, `write`, `wait`) demande un **service au noyau** : c'est un basculement vers l'espace noyau, plus coûteux. D'où la consigne « n'utilise les appels système que quand c'est nécessaire » : par exemple `write` fait un syscall à chaque appel, alors que `printf` bufferise.

### Le rôle du PATH

Quand tu tapes `ls`, le shell ne sait pas *où* est le binaire `ls`. Il consulte la variable d'environnement **`PATH`** — une liste de répertoires séparés par `:` (ex. `/usr/local/bin:/usr/bin:/bin`). Le shell teste, dans l'ordre, `PATH_dir/ls` jusqu'à en trouver un **exécutable** (vérifié avec `access(path, X_OK)`). Si la commande contient déjà un `/` (ex. `/bin/ls`), on n'utilise **pas** le PATH.

> Optimisation exigée par la tâche 4 : ne fais **pas** de `fork` si la commande n'existe pas. Résous d'abord le chemin, et seulement s'il est valide, `fork` + `execve`.

### L'environnement

L'**environnement** est la liste de variables `NOM=valeur` héritée par chaque processus. En C, on y accède via la variable globale `environ` (`extern char **environ;`) ou le troisième paramètre de `main`. Le built-in `env` du projet consiste simplement à **afficher `environ`** ligne par ligne. Tu dois **passer `environ` à `execve`** pour que les programmes lancés héritent du même environnement.

### Les trois prototypes de main

```c
int main(void);
int main(int argc, char **argv);
int main(int argc, char **argv, char **envp);  /* 3e forme : accès à l'environnement */
```

La troisième forme donne accès à l'environnement via `envp`, utile pour un shell.

### EOF (End Of File) et Ctrl+D

**EOF** signale qu'il n'y a plus rien à lire. En mode interactif, l'utilisateur l'envoie avec **Ctrl+D** ; en mode non-interactif (pipe/fichier), il survient à la fin de l'entrée. `getline` renvoie **`-1`** à l'EOF : ton shell doit alors **s'arrêter proprement** (sortir de la boucle, libérer la mémoire). Ne pas gérer l'EOF = boucle infinie.

### Interactif vs non-interactif

`isatty(STDIN_FILENO)` te dit si l'entrée est un terminal. En **interactif**, tu affiches le prompt à chaque tour. En **non-interactif** (`echo "/bin/ls" | ./hsh` ou `cat file | ./hsh`), tu n'affiches **pas** de prompt et tu exécutes chaque ligne reçue. Ta sortie doit alors être **identique** à celle de `/bin/sh`.

## Commandes & outils

### Compilation

Tous les `.c` sont compilés ensemble en un binaire nommé **`hsh`** :

```
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 *.c -o hsh
```

### Exécution

Mode interactif :
```
$ ./hsh
($) /bin/ls
hsh  main.c  shell.c
($) exit
$
```

Mode non-interactif :
```
$ echo "/bin/ls" | ./hsh
hsh  main.c  shell.c
```

### Les briques à connaître (man)

| Appel | Section man | Rôle |
|---|---|---|
| `getline` | 3 | lire une ligne, alloue le buffer |
| `strtok` | 3 | découper la ligne en tokens |
| `fork` | 2 | dupliquer le processus |
| `execve` | 2 | remplacer l'image par un programme |
| `wait` / `waitpid` | 2 | attendre la fin de l'enfant |
| `access` | 2 | tester l'existence/exécutabilité d'un chemin |
| `getenv`/`environ` | — | lire l'environnement |
| `perror` | 3 | afficher un message d'erreur système |
| `isatty` | 3 | l'entrée est-elle un terminal ? |
| `signal` | 2 | intercepter Ctrl+C sans quitter |

Tape `man 2 execve`, `man 3 getline`, etc. pour les signatures exactes.

### Les built-ins du projet

Un **built-in** est une commande exécutée **par le shell lui-même**, sans `fork`/`execve` (car elle doit agir sur le shell) :
- **`exit`** (tâche 5) : quitte le shell (sortie de la boucle + libération mémoire).
- **`env`** (tâche 6) : affiche l'environnement courant.

## Règles & style (linter)

- **Compilation imposée** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89 *.c -o hsh` sur Ubuntu 20.04.
- **Style Betty** : [`betty-style.pl`](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) + [`betty-doc.pl`](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl). Documentation obligatoire de chaque fonction/fichier.
  ```
  betty *.c *.h
  ```
- **Aucune fuite mémoire** : c'est une exigence explicite. Chaque `getline`/`malloc`/tableau de tokens doit être `free`. Vérifie avec :
  ```
  valgrind --leak-check=full --show-leak-kinds=all ./hsh
  ```
- **Maximum 5 fonctions par fichier.**
- **Header include-guardé** (ex. `shell.h`) avec tous les prototypes et les `#include` nécessaires.
- Tous les fichiers finissent par une **nouvelle ligne**.
- **N'utilise les appels système que si nécessaire** (préfère la libc bufferisée quand tu peux).

### Fonctions autorisées (liste fermée)

Seules ces fonctions/appels sont permis — tout le reste est **interdit** :

- **Toutes** les fonctions de `<string.h>` (`strtok`, `strcmp`, `strcpy`, `strlen`, `strdup`, …).
- **Fichiers/processus** : `access`, `chdir`, `close`, `closedir`, `execve`, `exit`, `_exit`, `fork`, `getcwd`, `getpid`, `kill`, `open`, `opendir`, `read`, `readdir`, `stat`/`lstat`/`fstat`, `wait`, `waitpid`, `wait3`, `wait4`, `write`.
- **Mémoire/IO** : `malloc`, `free`, `getline`, `fflush`, `perror`, `printf`, `fprintf`, `vfprintf`, `sprintf`, `putchar`, `signal`, `isatty`.

> À retenir : `execve`, `fork`, `wait*` sont **au cœur** du shell. Utilise-les explicitement — pas de `system()` (interdit), pas de `execvp`/`execlp` (interdits, ils cachent la résolution du PATH que tu dois coder toi-même).

## En pratique

- **Reproduis exactement la sortie de `/bin/sh`**, y compris sur la **sortie d'erreur**. La seule différence permise : le nom du programme dans le message d'erreur doit être ton **`argv[0]`**. Format attendu :
  ```
  ./hsh: 1: qwerty: not found
  ```
  (nom du programme, numéro de la commande, commande, message).
- **Gère l'EOF (Ctrl+D)** : `getline` renvoie `-1` → sortie propre. Sans ça, boucle infinie.
- **Libère systématiquement** : le buffer de `getline` (même après EOF), le tableau d'arguments, tout chemin construit pour le PATH. `valgrind` doit être clean.
- **Ne `fork` pas pour rien** : vérifie l'existence de la commande **avant** (tâche 4). Un `fork` inutile par commande introuvable = gaspillage et comportement incorrect.
- **`execve` échoué** : si `execve` revient, c'est un échec → `perror`/message puis `exit`/`_exit` dans l'enfant, sinon tu te retrouves avec deux shells en parallèle.
- **`environ`** doit être passé à `execve` (3e argument) pour que les programmes héritent de l'environnement.
- **Fichiers projet obligatoires** : `README.md`, `AUTHORS` (liste des contributeurs, format Docker), un `man` pour ton shell (`man_1_simple_shell`). Le dépôt s'appelle `holbertonschool-simple_shell`.
- **Progression par versions** : commence minimal (0.1 : un mot, pas d'arguments, pas de PATH), puis empile — arguments (0.2), PATH (0.3), `exit` (0.4), `env` (1.0). Ne saute pas d'étape.
- **Travail en binôme** : projet conçu pour deux, d'où l'`AUTHORS`. Répartissez-vous des fichiers différents pour éviter les conflits git.

## Ressources

- [Unix shell (Wikipedia)](https://en.wikipedia.org/wiki/Unix_shell)
- [Thompson shell (Wikipedia)](https://en.wikipedia.org/wiki/Thompson_shell)
- [Ken Thompson (Wikipedia)](https://en.wikipedia.org/wiki/Ken_Thompson)
- `man sh`, `man 2 execve`, `man 2 fork`, `man 2 wait`, `man 3 getline` — les pages man sont ta référence première
- [Betty — le linter de style Holberton](https://github.com/hs-hq/Betty)
- [Writing a shell in C (Stephen Brennan)](https://brennan.io/2015/01/16/write-a-shell-in-c/) — tutoriel de référence, clair et progressif, sur le trio fork/exec/wait
