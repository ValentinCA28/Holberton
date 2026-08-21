# Cours — C - Function pointers

Ce chapitre révèle que **le code lui-même a une adresse** : une fonction vit quelque part en mémoire, et on peut stocker cette adresse dans une variable — un *pointeur de fonction*. Cela permet de traiter les fonctions comme des données : les passer en argument, les ranger dans un tableau, choisir laquelle appeler à l'exécution. C'est le fondement des *callbacks* et des tables de dispatch (comme celle qu'on construira pour `printf`).

## À retenir

### Une fonction a une adresse
Le code compilé d'une fonction est chargé dans une zone de la mémoire virtuelle appelée le **segment texte** (text/code segment), en lecture seule et exécutable — distincte de la pile et du tas. Le nom d'une fonction, utilisé sans parenthèses, s'évalue en cette **adresse de départ** du code. Un pointeur de fonction contient donc « l'endroit où sauter » pour exécuter ce code. `f` et `&f` donnent la même adresse (le `&` est optionnel pour les fonctions), et `f(x)` comme `(*f)(x)` appellent la fonction : le langage est indulgent ici.

### Lire et écrire un pointeur de fonction
La syntaxe déroute au début. Décomposons `void (*f)(char *)` :
- `f` est le nom de la variable,
- `(*f)` : c'est un **pointeur**,
- `(char *)` : vers une fonction qui prend un `char *`,
- `void` : et ne renvoie rien.

Les parenthèses autour de `*f` sont **indispensables**. Sans elles, `void *f(char *)` déclarerait une *fonction qui renvoie un `void *`* — tout autre chose. Règle de lecture : « `f` est un pointeur (`*f`) vers une fonction (`(...)`) renvoyant `void` ».

| Déclaration | Sens |
|-------------|------|
| `void (*f)(char *)` | pointeur vers fonction `(char*) -> void` |
| `int (*cmp)(int)` | pointeur vers fonction `(int) -> int` |
| `int (*f)(int, int)` | pointeur vers fonction `(int,int) -> int` |
| `void *f(char *)` | **fonction** renvoyant `void *` (pas un pointeur de fonction !) |

### Appeler via un pointeur (le callback)
Une fois `f` initialisé (`f = print_name_as_is;`), on appelle avec `f("Bob");`. Le point clé : `print_name` ne sait pas *quelle* fonction elle appelle ; l'appelant la lui fournit. C'est le principe du **callback** — « rappelle cette fonction-là quand tu en as besoin ». `array_iterator` applique ainsi une action fournie de l'extérieur à chaque élément, sans connaître cette action à l'avance. C'est de la généricité : une seule fonction de parcours, mille comportements possibles.

### Le pointeur de fonction comme critère
`int_index` reçoit un `cmp` (comparateur) et renvoie l'index du premier élément pour lequel `cmp` est non nul. Selon la fonction passée (`is_98`, `is_strictly_positive`…), la « recherche » change complètement de sens sans qu'on touche à `int_index`. C'est exactement l'idée derrière `qsort` de la libc, qui reçoit votre fonction de comparaison.

### La table de dispatch (tâche `calc`)
On peut ranger des pointeurs de fonction dans un **tableau de structures**, associant une clé à une fonction :
```c
typedef struct op
{
    char *op;
    int (*f)(int a, int b);
} op_t;
```
`get_op_func("+")` parcourt le tableau et renvoie le pointeur `op_add`. Résultat : plus de `switch` géant, plus de cascade de `if/else` — on **remplace le branchement par une donnée**. Ajouter une opération = ajouter une ligne au tableau. C'est un patron d'architecture puissant, précisément ce qu'on réutilise pour dispatcher les spécificateurs de `printf`.

### Le type de retour de `get_op_func`
`int (*get_op_func(char *s))(int, int)` fait peur mais se lit de l'intérieur : `get_op_func(char *s)` est une fonction ; ce qu'elle renvoie, `(*...)( int, int)` renvoyant `int`, est un pointeur vers une fonction `(int,int)->int`. Un `typedef` rend cela lisible : `typedef int (*op_func)(int, int);` puis `op_func get_op_func(char *s);`.

## Commandes & outils

### Compilation (plusieurs fichiers pour `calc`)
```bash
gcc -Wall -Werror -Wextra -pedantic -std=gnu89 \
    3-main.c 3-op_functions.c 3-get_op_func.c -o calc
./calc 1024 '*' 98      # les métacaractères shell (*, %) se protègent par des quotes
```
Note : `*`, `%` sont interprétés par le shell → on les met entre guillemets (`'*'`).

### Passer une fonction en argument
```c
void print_name(char *name, void (*f)(char *))
{
    if (name != NULL && f != NULL)
        f(name);        /* appel via le pointeur */
}

/* appel : print_name("Bob", print_name_as_is); */
```

### Alléger avec typedef
```c
typedef int (*op_func)(int, int);

op_func get_op_func(char *s);   /* équivalent lisible du prototype tordu */
```

## Règles & style (linter)

- **Compilation** : `gcc -Wall -Werror -Wextra -pedantic -std=gnu89`, zéro warning.
- **Style Betty** :
  ```bash
  betty-style.pl function_pointers.h 0-print_name.c
  betty-doc.pl function_pointers.h 0-print_name.c
  ```
- **Fonctions autorisées** : *uniquement* `malloc`, `free`, `exit` — sauf la tâche `calc` (n°3) qui autorise explicitement la bibliothèque standard (`printf`, `atoi`). Ailleurs, `printf` est interdit ; on utilise `_putchar`.
- **Contraintes de style imposées par l'énoncé `calc`** (à respecter sous peine d'échec) :
  - `get_op_func` : pas de `switch`, pas de `for`/`do…while`, pas de `goto`, pas de `else`, **un seul `if`**, **une seule boucle `while`**.
  - `3-main.c` : uniquement la fonction `main`, aucune boucle, **max 3 `if`**, interdiction d'appeler `op_add`…`op_mod` directement (on passe par `get_op_func`), usage obligatoire d'`atoi`.
- **Header include-guarded** : `function_pointers.h` (et `3-calc.h` pour la calculatrice), prototypes + prototype de `_putchar`.
- **Pas de variables globales**, **max 5 fonctions par fichier** (les 5 `op_*` tiennent exactement dans `3-op_functions.c`).

## En pratique

- **Noms de fichiers exacts** : `0-print_name.c`, `1-array_iterator.c`, `2-int_index.c`, `3-main.c`, `3-op_functions.c`, `3-get_op_func.c`, `3-calc.h`, et le header `function_pointers.h`.
- **Toujours tester les pointeurs avant appel** : appeler via un pointeur de fonction `NULL` = crash. `if (array && action)` avant d'itérer.
- **`size_t` pour les tailles** : `array_iterator` prend `size_t size` — utilisez `size_t i;` pour la boucle (évite les warnings de signe avec `-Wextra`).
- **Codes de sortie de `calc`** : arguments en nombre incorrect → `Error` + `exit(98)` ; opérateur inconnu → `exit(99)` ; division/modulo par zéro → `exit(100)`. Vérifiez la division par zéro **après** avoir validé l'opérateur.
- **Sentinelle du tableau** : la ligne `{NULL, NULL}` termine `ops[]` ; la boucle `while (ops[i].op)` s'arrête dessus. On compare aussi `s[1] == '\0'` pour rejeter les opérateurs à plusieurs caractères (`"++"`).
- **Piège de syntaxe** : ne pas confondre `void (*f)(char *)` (pointeur de fonction) et `void *f(char *)` (fonction renvoyant un pointeur). Les parenthèses font toute la différence.
- **Ne pas pousser les `main.c`** de test (sauf `3-main.c`, qui fait partie de la tâche).

## Ressources

- [Function Pointer in C — GeeksforGeeks](https://www.geeksforgeeks.org/c/function-pointer-in-c/)
- [Pointers to functions — The C Book (GBdirect)](https://publications.gbdirect.co.uk//c_book/chapter5/function_pointers.html)
- [Function Pointers in C / C++ (vidéo)](https://www.youtube.com/watch?v=ynYtgGUNelE)
- [Everything you need to know about pointers in C](https://boredzo.org/pointers/)
- [cppreference — Pointers to functions](https://en.cppreference.com/w/c/language/pointer#Pointers_to_functions)
