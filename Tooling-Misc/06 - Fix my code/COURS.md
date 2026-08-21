# Cours — Fix my code

Ce chapitre change de posture : au lieu d'écrire du code neuf, on plonge dans une **base existante et cassée** pour la **réparer**. On ne recode pas, on **corrige** — parfois dans un langage qu'on ne maîtrise pas (Python, JavaScript, Ruby, C). C'est exactement le quotidien d'un développeur : la majorité du temps se passe à lire et amender du code écrit par d'autres, pas à partir d'une page blanche.

## À retenir

### Débuguer, c'est enquêter — pas deviner
La tentation, face à un bug, est de modifier le code au hasard jusqu'à ce que « ça marche ». C'est le contraire de la bonne méthode. Un bug est une **différence mesurable** entre ce que le code fait et ce qu'il devrait faire. La démarche fiable :

1. **Reproduire** le comportement fautif (lancer le programme, observer la sortie réelle).
2. **Formuler l'attendu** précisément (ici l'énoncé le donne : `15` doit afficher `FizzBuzz`, pas `Fizz`).
3. **Localiser** la divergence — souvent une seule ligne, une condition, un opérateur.
4. **Corriger au minimum**, puis **re-tester** pour confirmer.

On touche le moins de code possible. Un correctif chirurgical se relit ; une réécriture complète introduit de nouveaux bugs et efface l'intention de l'auteur.

### Lire un langage qu'on ne connaît pas
Pas besoin d'être expert en Ruby pour repérer qu'un `<` devrait être un `>`. Les langages impératifs partagent une grammaire commune : conditions, boucles, comparaisons, indices de tableau. On s'accroche à ce socle et on lit la **logique**, pas la syntaxe exotique. Un tri qui rend un résultat non trié pointe forcément vers la **condition de comparaison** ; un carré tronqué pointe vers les **bornes de boucle**.

### La classe de bug par tâche
Chaque exercice illustre une famille d'erreurs classique. Les reconnaître, c'est gagner du temps sur les prochaines.

| Tâche | Langage | Symptôme | Classe de bug |
|-------|---------|----------|---------------|
| 0. FizzBuzz | Python | `15` affiche `Fizz` | **ordre des conditions** : le cas spécial (multiple de 3 **et** 5) doit être testé **avant** les cas généraux |
| 1. Print square | JavaScript | taille 10 → carré de 16 | **conversion de type / base** : `parseInt` sans radix, ou concaténation de chaîne au lieu d'addition |
| 2. Sort | Ruby | résultat non trié | **condition de comparaison** inversée dans l'insertion triée |
| 3. User password | Python | un test échoue | **encapsulation / hash** : getter, setter et validation du mot de passe MD5 |
| 4. Double linked list | C | nœuds mal supprimés | **gestion de pointeurs** : rebranchement `prev`/`next` et `free` lors d'une suppression par index |

### Le piège de l'ordre des conditions (FizzBuzz)
FizzBuzz est l'exemple canonique. La règle « multiple de 3 **et** de 5 → `FizzBuzz` » est un **sous-ensemble** des règles « multiple de 3 » et « multiple de 5 ». Si on teste `i % 3 == 0` en premier, `15` (qui est multiple de 3) déclenche `Fizz` et n'atteint jamais le cas `FizzBuzz`. Il faut donc tester le cas le plus spécifique en tête :

```python
if (i % 3) == 0 and (i % 5) == 0:   # le plus spécifique d'abord
    result = "FizzBuzz"
elif (i % 3) == 0:
    result = "Fizz"
elif (i % 5) == 0:
    result = "Buzz"
else:
    result = str(i)
```

C'est une leçon générale : **du cas particulier vers le cas général**, jamais l'inverse.

### `parseInt` et la base (Print square)
En JavaScript, `parseInt(x)` sans deuxième argument peut interpréter selon une base inattendue, et surtout `+` concatène si l'un des opérandes est une chaîne. Un carré de 16 pour une entrée `10` trahit un `10` traité comme texte ou un mauvais `parseInt`. La correction : forcer la base 10.

```javascript
const size = parseInt(process.argv[2], 10);   // radix explicite → entier décimal
```

### Comparaison dans un tri par insertion (Sort)
Un tri par insertion place chaque élément à sa position en comparant avec les déjà-triés. Si l'opérateur de comparaison est inversé (`<` au lieu de `>` ou l'inverse dans la condition d'avancement), les éléments se rangent dans le désordre. Le correctif tient dans le sens de l'inégalité qui décide « on continue » vs « on insère ici ».

### Encapsulation et hachage (User password)
La tâche 3 mêle plusieurs notions Python : attribut **privé** (`__password`, name-mangling), **property** (getter/setter), et **hachage MD5** via `hashlib`. Les pièges typiques : oublier de hacher dans le setter (le mot de passe reste en clair), ne pas renvoyer `None` pour une entrée invalide, ou comparer directement la valeur au lieu de comparer les hashs dans `is_valid_password`.

```python
@password.setter
def password(self, pwd):
    if pwd is None or type(pwd) is not str:
        self.__password = None
    else:
        self.__password = hashlib.md5(pwd.encode()).hexdigest().lower()
```

> Note de sécurité : MD5 est **obsolète** pour stocker des mots de passe (rapide à brute-forcer, collisions connues). L'exercice l'impose à des fins pédagogiques ; en production on utilise `bcrypt`, `scrypt` ou `argon2`.

### Pointeurs et suppression dans une liste doublement chaînée (C)
Supprimer un nœud par index dans une liste doublement chaînée exige de **rebrancher** les voisins : `node->prev->next = node->next` et `node->next->prev = node->prev`, avec les cas particuliers de la tête et de la queue (l'un des voisins est `NULL`). Puis `free(node)`. Un bug de rebranchement laisse des `0` fantômes ou des nœuds orphelins, exactement le symptôme observé dans la sortie.

## Commandes & outils

### Rendre un script exécutable et le lancer
Les scripts Python/JS/Ruby de ce challenge ont un **shebang** en première ligne (`#!/usr/bin/python3`, `#!/usr/bin/node`) et doivent être exécutables :

```bash
chmod +x 0-fizzbuzz.py       # donner le droit d'exécution
./0-fizzbuzz.py 50           # lancer via le shebang
python3 0-fizzbuzz.py 50     # ou appeler l'interpréteur explicitement
node 1-print_square.js 10
ruby 2-sort.rb 12 41 2 9
```

### Compiler et exécuter le C
La tâche 4 se compile avec les flags Holberton stricts, puis s'exécute :

```bash
gcc -Wall -pedantic -Werror -Wextra -std=gnu89 \
    main.c free_dlistint.c print_dlistint.c \
    add_dnodeint_end.c delete_dnodeint_at_index.c -o delete_dnodeint
./delete_dnodeint
```

- `-Wall -Wextra` : active tous les avertissements courants + les supplémentaires.
- `-Werror` : transforme chaque avertissement en **erreur** (compilation refusée).
- `-pedantic` : impose le respect strict du standard.
- `-std=gnu89` : version du C exigée par Holberton.

### Outils de diagnostic
- **`diff`** : comparer la sortie réelle et la sortie attendue.
  ```bash
  ./0-fizzbuzz.py 50 > got.txt
  diff got.txt expected.txt        # voir exactement où ça diverge
  ```
- **`git diff`** : après correction, vérifier qu'on n'a touché **que** la ligne fautive.
- **`gdb`** / **`valgrind`** (pour le C) : suivre l'exécution pas à pas et traquer les fuites mémoire / accès invalides sur les pointeurs.
  ```bash
  valgrind --leak-check=full ./delete_dnodeint
  ```

## Règles & style (linter)

Ce chapitre est **multi-langage** ; chaque fichier suit le linter et les conventions de son langage. On **corrige sans casser le style existant**.

| Langage | Linter / norme | Commande |
|---------|----------------|----------|
| Python | **pycodestyle** (PEP 8) | `pycodestyle 0-fizzbuzz.py 3-user.py` |
| JavaScript | **semistandard** (Holberton) | `semistandard 1-print_square.js` |
| Ruby | **RuboCop** | `rubocop 2-sort.rb` |
| C | **Betty** (style Holberton) | `betty-style 4-delete_dnodeint/*.c` |

Règles communes imposées par l'énoncé :

- **Éditeurs autorisés** : `vi`, `vim`, `emacs`.
- **Compilation / exécution** sur **Ubuntu 20.04 LTS**.
- **Tous les fichiers se terminent par une nouvelle ligne** (`\n` final).
- Un fichier **`README.md`** à la racine du projet est **obligatoire**.

Installer et lancer les linters :

```bash
pip install pycodestyle          # Python
npm install -g semistandard      # JavaScript
gem install rubocop              # Ruby
# Betty : script fourni par Holberton (betty-style / betty-doc)
```

## En pratique

- **Point de départ imposé** : télécharger le dépôt [`0x00-Fix_My_Code_Challenge`](https://github.com/hs-hq/0x00-Fix_My_Code_Challenge) et partir de **ses fichiers** — ne pas repartir de zéro.
- **Reproduire d'abord** : lance le programme cassé et observe la sortie réelle avant de lire le code. Le symptôme oriente l'enquête.
- **Correctif minimal** : la plupart de ces bugs tiennent en **une ou deux lignes**. Si tu réécris une fonction entière, tu t'es probablement trompé de cible.
- **Re-tester après chaque correction**, avec les cas de l'énoncé (`15 → FizzBuzz`, `taille 10 → carré 10×10`, arguments à trier, tests du `User`, suppression de nœuds).
- **Respecter le shebang et les droits d'exécution** (`chmod +x`) pour les scripts.
- **Ne pas dégrader le style** : après correction, passe le linter du langage concerné.
- **Piège fréquent** : « corriger » un symptôme en surface (ajouter un cas au forceps) au lieu de trouver la **cause racine** (l'ordre des conditions, la base de conversion, le sens d'une comparaison).
- **Attention aux fins de ligne et à l'encodage** : un `\n` final manquant fait échouer les checks Holberton, indépendamment de la logique.

## Ressources

- [Fix\_My\_Code\_Challenge (dépôt de départ)](https://github.com/hs-hq/0x00-Fix_My_Code_Challenge)
- [FizzBuzz — Wikipedia](https://en.wikipedia.org/wiki/Fizz_buzz)
- [PEP 8 — Style Guide for Python Code](https://peps.python.org/pep-0008/)
- [`hashlib` — Python docs](https://docs.python.org/3/library/hashlib.html)
- [MDN — `parseInt()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt)
- [Ruby — méthode `sort` et comparaisons](https://ruby-doc.org/core/Array.html#method-i-sort)
- [GDB — GNU Debugger](https://www.sourceware.org/gdb/) et [Valgrind](https://valgrind.org/) pour le débogage C
- [The Art of Debugging (méthodologie générale)](https://en.wikipedia.org/wiki/Debugging)
