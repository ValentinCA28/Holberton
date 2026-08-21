# Cours — C - argc, argv

Ce chapitre explique comment un programme C **reçoit des arguments de la ligne de commande**. Jusqu'ici votre `main` était `int main(void)` ; on découvre ici sa seconde forme, `int main(int argc, char *argv[])`, qui donne accès à ce que l'utilisateur a tapé après le nom du programme. On écrit des programmes qui affichent leur nom, comptent leurs arguments, les listent, puis les **valident et convertissent** pour multiplier ou additionner des nombres.

## À retenir

### Les deux prototypes de `main`
Il existe deux signatures standard de `main` :

| Prototype | Quand l'utiliser |
|-----------|------------------|
| `int main(void)` | le programme n'a pas besoin des arguments de la ligne de commande |
| `int main(int argc, char *argv[])` | le programme lit ce que l'utilisateur passe en ligne de commande |

Le système d'exploitation appelle `main` en lui transmettant automatiquement `argc` et `argv`. Vous ne les remplissez jamais vous-même : ils sont fournis au lancement.

### `argc` et `argv` : le compte et le contenu
- **`argc`** (*argument count*) : le **nombre** d'arguments, **y compris le nom du programme**. Donc `argc` vaut au minimum 1.
- **`argv`** (*argument vector*) : un **tableau de chaînes** (`char *[]`). Chaque `argv[i]` est une chaîne C terminée par `'\0'`.
  - `argv[0]` = le **nom du programme** tel qu'invoqué (ex. `./mul`).
  - `argv[1]`, `argv[2]`… = les arguments réels.
  - `argv[argc]` = `NULL` (le tableau est terminé par un pointeur nul — utile pour itérer sans connaître `argc`).

Exemple : `./add 1 10 100` donne `argc == 4`, `argv[0] == "./add"`, `argv[1] == "1"`, `argv[2] == "10"`, `argv[3] == "100"`, `argv[4] == NULL`.

```
./mul   2    3
 │      │    │
argv[0] argv[1] argv[2]     argc == 3
```

### Point crucial : les arguments arrivent en **texte**
`argv[i]` est **toujours une chaîne de caractères**, jamais un nombre. `"2"` n'est pas l'entier `2` : c'est le caractère `'2'` (valeur ASCII 50) suivi de `'\0'`. Pour faire de l'arithmétique, il **faut convertir** la chaîne en `int` vous-même (l'énoncé de ce projet interdit d'employer `atoi` : on l'écrit à la main).

Conversion chaîne → entier, chiffre par chiffre :

```c
int result = 0;
while (*str >= '0' && *str <= '9')
{
    result = result * 10 + (*str - '0'); /* '5' - '0' == 5 */
    str++;
}
```

Le truc `*str - '0'` marche parce que les chiffres `'0'`…`'9'` sont **consécutifs** dans la table ASCII : la différence donne la valeur numérique du chiffre.

### Le shell découpe la ligne de commande à votre place
C'est le **shell** (bash…) qui sépare la ligne en arguments, en utilisant les espaces comme séparateurs — sauf ce qui est entre guillemets. D'où le comportement de l'exercice 1 :

| Commande | `argc - 1` |
|----------|------------|
| `./nargs hello` | 1 |
| `./nargs "hello, world"` | 1 (les guillemets groupent) |
| `./nargs hello, world` | 2 (l'espace sépare) |

Votre programme ne voit **jamais** la ligne brute : il reçoit déjà le découpage fait par le shell.

### Ignorer un paramètre inutilisé : `(void)` et `__attribute__((unused))`
Avec `-Wall -Wextra -Werror`, un paramètre **déclaré mais non utilisé** provoque un warning → une erreur. Deux façons propres de le neutraliser :

```c
int main(int argc, char *argv[])
{
    (void)argc;             /* "je jette volontairement argc" */
    printf("%s\n", argv[0]);
    return (0);
}
```

ou, directement dans la signature :

```c
int main(int argc __attribute__((unused)), char *argv[])
```

- `(void)nom;` : une instruction qui « consomme » la variable sans rien faire — la plus courante et lisible.
- `__attribute__((unused))` : une annotation GCC posée sur le paramètre lui-même.

### Toujours valider les entrées
Les entrées viennent de l'utilisateur : elles peuvent être absentes ou invalides. Les exercices l'imposent :
- **`3-mul`** : si `argc != 3`, afficher `Error` et renvoyer `1`.
- **`4-add`** : si un argument contient un caractère non-chiffre, afficher `Error` et renvoyer `1` ; si aucun argument, afficher `0`.

D'où une fonction `check_num` qui vérifie que chaque caractère est un chiffre (en tolérant un signe `+`/`-` en tête) **avant** toute conversion. C'est le réflexe « valider aux frontières du système ».

### La valeur de retour de `main` = le code de sortie
`return (0)` signale un succès au système ; `return (1)` (ou toute valeur non nulle) signale une erreur. On peut le consulter dans le shell avec `echo $?`. C'est pourquoi les tâches renvoient `1` en cas d'erreur.

## Commandes & outils

### Compilation et exécution avec arguments
```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 3-mul.c -o mul
./mul 2 3        # affiche 6
./mul            # affiche "Error", code retour 1
echo $?          # 1
```

### `argv[0]` suit le renommage
Comme `argv[0]` est le nom d'invocation, renommer le binaire change la sortie **sans recompiler** :

```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 0-whatsmyname.c -o mynameis
./mynameis        # ./mynameis
mv mynameis mynewnameis
./mynewnameis     # ./mynewnameis
```

### Itérer sur les arguments
```c
int i;
for (i = 0; i < argc; i++)   /* i = 0 inclut argv[0], le nom du programme */
    printf("%s\n", argv[i]);
```

### Header `main.h`
Ce projet **autorise la bibliothèque standard** (`printf` permis), mais les prototypes de vos fonctions restent attendus dans `main.h` :

```c
#ifndef MAIN_H
#define MAIN_H

int _putchar(char c);
int check_num(char *str);
int conv(char *str);

#endif /* MAIN_H */
```

## Règles & style (linter)

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89` sur Ubuntu 20.04. Aucun warning (attention aux paramètres non utilisés → `(void)` / `__attribute__((unused))`).
- **Style Betty** : [`betty-style.pl`](https://github.com/hs-hq/Betty/blob/master/betty-style.pl) + [`betty-doc.pl`](https://github.com/hs-hq/Betty/blob/master/betty-doc.pl). Tabulations, accolades sur ligne propre, ≤ 80 colonnes, en-tête Doxygen par fonction (documentez `@argc`/`@argv`).
- **Bibliothèque standard AUTORISÉE** ici (`printf` OK) — c'est la différence avec les projets précédents. En revanche `atoi` reste à éviter selon l'esprit des exercices (conversion à la main).
- **Pas de variables globales**, **max 5 fonctions par fichier**, fichiers terminés par une nouvelle ligne.
- Prototypes (dont `_putchar`) dans `main.h`.

Lancer Betty :
```bash
betty 3-mul.c
```

## En pratique

- **Nombre d'arguments « utiles »** = `argc - 1` (on retire le nom du programme). L'exercice 1 attend précisément `argc - 1`.
- **`(void)argc;` / `(void)argv;`** dès qu'un paramètre n'est pas utilisé, sinon `-Werror` casse la compilation.
- **Validez avant de convertir** : dans `3-mul` et `4-add`, appelez `check_num` sur chaque argument ; à la moindre chaîne invalide, imprimez `Error\n` et `return (1)`.
- **Gérez le signe** dans `check_num`/`conv` : un `'-'` ou `'+'` en première position est licite, le reste doit être des chiffres.
- **Respectez les sorties exactes** : `Error` (majuscule E) suivi d'un `\n` ; `4-add` sans argument affiche `0`, pas une ligne vide.
- **Débordement d'`int`** : les énoncés garantissent que résultats et sommes tiennent dans un `int`, donc pas de gestion `long` à prévoir.
- **Nom de fichier exact** par tâche (`0-whatsmyname.c`, `1-args.c`, `2-args.c`, `3-mul.c`, `4-add.c`).

## Ressources

Liens de la section *Resources* du README :

- [Arguments to main (The C Book — GBdirect)](https://publications.gbdirect.co.uk//c_book/chapter10/arguments_to_main.html)
- [argc and argv (Crasseux — C Tutorial)](http://crasseux.com/books/ctutorial/argc-and-argv.html)
- [What does argc and argv mean? (YouTube)](https://www.youtube.com/watch?v=aP1ijjeZc24)

Références complémentaires fiables :

- [`main` function — cppreference](https://en.cppreference.com/w/c/language/main_function)
- [Betty — le style Holberton](https://github.com/hs-hq/Betty)
