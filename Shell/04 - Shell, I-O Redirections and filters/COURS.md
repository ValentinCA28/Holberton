# Cours — Shell, I/O Redirections and filters

Ce chapitre est le cœur de la puissance du shell Unix : rediriger les flux d'entrée/sortie et enchaîner de petits programmes (« filtres ») avec des tubes (`|`) pour composer des traitements de texte. On y voit aussi les caractères spéciaux et le format des fichiers `/etc/passwd` et `/etc/shadow`.

## À retenir

### Les trois flux standard

Tout programme Unix dispose de trois canaux, identifiés par un numéro :

| Flux | Numéro | Rôle |
|------|--------|------|
| **stdin** | 0 | entrée standard (le clavier par défaut) |
| **stdout** | 1 | sortie standard (l'écran) |
| **stderr** | 2 | sortie d'erreur (l'écran aussi, mais séparé) |

L'idée fondamentale : ces canaux peuvent être **débranchés** de l'écran/clavier et **rebranchés** sur des fichiers ou sur d'autres programmes. C'est la redirection.

### Rediriger les sorties

| Opérateur | Effet |
|-----------|-------|
| `>` | envoie stdout dans un fichier (**écrase** le contenu) |
| `>>` | envoie stdout dans un fichier (**ajoute** à la fin) |
| `2>` | redirige stderr |
| `2>/dev/null` | jette les erreurs (`/dev/null` = « trou noir ») |

```
ls -la > ls_cwd_content     # écrase le fichier avec la sortie
echo "ligne" >> fichier     # ajoute une ligne à la fin
```

La distinction `>` (écrase) vs `>>` (ajoute) est essentielle : `>` détruit sans prévenir le contenu existant.

### Rediriger l'entrée

`<` fait lire un fichier à la place du clavier :

```
./script < quote     # script lit le contenu de quote sur stdin
```

Beaucoup de filtres lisent stdin par défaut : `sort`, `uniq`, `tr`, `rev`, `grep` sans fichier. Ils attendent alors le texte du clavier ou d'un tube.

### Les tubes (pipes)

Le `|` **branche le stdout d'une commande sur le stdin de la suivante**. C'est ce qui permet de composer :

```
head -n 3 iacta | tail -n 1     # la 3e ligne : 3 premières, puis la dernière
ls -t | head -n 10              # les 10 fichiers les plus récents
sort | uniq -u                  # trie puis garde les lignes uniques
```

Philosophie Unix : chaque outil fait **une** chose bien, on les combine par tubes.

### Filtres : lire, découper, transformer

Un **filtre** lit du texte, le transforme, et le ressort. Les principaux du chapitre :

| Filtre | Rôle |
|--------|------|
| `cat` | concatène/affiche des fichiers |
| `head` / `tail` | premières / dernières lignes |
| `wc` | compte lignes/mots/octets |
| `sort` | trie les lignes |
| `uniq` | gère les doublons de lignes **adjacentes** |
| `grep` | filtre les lignes selon un motif |
| `tr` | traduit/supprime des caractères |
| `rev` | inverse chaque ligne |
| `cut` | extrait des colonnes |
| `find` | recherche des fichiers dans l'arbre |

Point important sur `uniq` : il ne détecte que les doublons **consécutifs**. D'où le motif classique `sort | uniq` : trier d'abord pour regrouper les identiques.

### Caractères spéciaux et quoting

Le shell interprète certains caractères (`*`, `$`, `"`, `'`, `\`, espace, `#`, `|`, `~`…). Pour qu'un caractère soit pris **littéralement**, on le protège :

| Protection | Effet |
|------------|-------|
| `'...'` (simples) | tout est littéral, aucune interprétation |
| `"..."` (doubles) | littéral **sauf** `$`, `` ` `` et `\` (les variables sont développées) |
| `\c` | protège **un seul** caractère |

Exemple : `echo "\"(Ôo)'"` affiche `"(Ôo)'` — les guillemets internes sont échappés par `\`.

### `/etc/passwd` et `/etc/shadow`

- `/etc/passwd` liste les comptes, une ligne par utilisateur, champs séparés par `:` :
  `nom:x:UID:GID:commentaire:home:shell`. Le champ mot de passe est `x` (déporté).
- `/etc/shadow` contient les mots de passe **chiffrés**, lisible par root uniquement.

`cut -d ':' -f1,6 /etc/passwd` extrait le nom (champ 1) et le home (champ 6).

## Commandes & outils

### Afficher du texte et des fichiers

```
#!/bin/bash
echo "Hello, World"
```

```
#!/bin/bash
echo "\"(Ôo)'"          # caractères protégés
```

```
#!/bin/bash
cat /etc/passwd
```

```
#!/bin/bash
cat /etc/passwd /etc/hosts    # plusieurs fichiers à la suite
```

### Début / fin de fichier

```
#!/bin/bash
tail -n 10 /etc/passwd        # 10 dernières lignes
```

```
#!/bin/bash
head -n 10 /etc/passwd        # 10 premières lignes
```

```
#!/bin/bash
head -n 3 iacta | tail -n 1   # exactement la 3e ligne
```

### Redirections

```
#!/bin/bash
ls -la > ls_cwd_content       # écrase avec la sortie de ls -la
```

```
#!/bin/bash
tail -n 1 iacta >> iacta      # duplique la dernière ligne
```

Créer un fichier au nom truffé de caractères spéciaux (tout est échappé) :

```
#!/bin/bash
echo "Best School" >> "\\*\\\\'\"Best School\"\\'\\\\*$\\?\\*\\*\\*\\*\\*:)"
```

### Recherche de fichiers avec `find`

```
#!/bin/bash
find . -type f -name "*.js" -exec rm {} +   # supprime tous les .js récursivement
```

```
#!/bin/bash
find . -type d ! -path "." | wc -l          # compte les sous-dossiers
```

`-type f` = fichiers, `-type d` = dossiers, `-name` = motif, `-exec ... {} +` = exécute une commande sur les résultats.

### Trier, dédupliquer, compter

```
#!/bin/bash
sort | uniq -u                # garde les mots apparaissant une seule fois
```

`uniq -u` = uniquement les lignes non répétées ; `uniq -d` = seulement les doublons.

### Rechercher un motif avec `grep`

```
#!/bin/bash
grep "root" /etc/passwd       # lignes contenant "root"
```

```
#!/bin/bash
grep -c "bin" /etc/passwd     # COMPTE les lignes correspondantes
```

```
#!/bin/bash
grep -A 3 "root" /etc/passwd  # la ligne + 3 lignes After
```

```
#!/bin/bash
grep -v "bin" /etc/passwd     # inVerse : lignes NE contenant PAS "bin"
```

```
#!/bin/bash
grep "^[[:alpha:]]" /etc/ssh/sshd_config   # lignes commençant par une lettre
```

`^` = début de ligne, `[[:alpha:]]` = classe des lettres.

### Transformer avec `tr` et `rev`

```
#!/bin/bash
tr "Ac" "Ze"     # remplace A→Z et c→e
```

```
#!/bin/bash
tr -d 'cC'       # supprime tous les c et C
```

```
#!/bin/bash
rev              # inverse chaque ligne
```

### Extraire des colonnes avec `cut`

```
#!/bin/bash
cut -d ":" -f1,6 /etc/passwd | sort   # utilisateur:home, trié
```

`-d` = délimiteur, `-f` = champs voulus.

## Règles & style (linter)

Contraintes de format Holberton vérifiées par le checker :

- **Shebang** exact : `#!/bin/bash` en première ligne.
- **Exactement 2 lignes** : `wc -l fichier` doit afficher `2`.
- **Nouvelle ligne finale** sur chaque fichier.
- **Interdits** : backticks, `&&`, `||`, `;` — **et** `sed` et `awk` sont **interdits** dans ce chapitre (on doit s'en tenir aux filtres au programme).
- **Fichiers exécutables**.
- `README.md` du dossier décrivant chaque script.
- Testé sur **Ubuntu 20.04 LTS**.

Aucun linter imposé ; **ShellCheck** (`shellcheck script`) reste recommandé.

## En pratique

- Choisir le bon opérateur : `>` écrase, `>>` ajoute. Se tromper peut détruire un fichier.
- Beaucoup de filtres lisent stdin : dans un tube, ne pas leur passer de fichier en argument (`... | sort | uniq -u`).
- `uniq` sans `sort` préalable rate les doublons non adjacents.
- Pour compter des correspondances, préférer `grep -c` plutôt que `grep ... | wc -l` (plus direct).
- Quoting : simples quotes pour du littéral total, doubles quotes quand on veut développer une variable.
- Pièges classiques :
  - oublier que `sed`/`awk` sont interdits ici ;
  - mal échapper les caractères spéciaux dans les noms de fichiers ;
  - confondre `-A` (after) et `-B` (before) de `grep`.

## Ressources

- [Shell, I/O Redirection](http://linuxcommand.org/lc3_lts0070.php)
- [Special Characters (BashGuide)](http://mywiki.wooledge.org/BashGuide/SpecialCharacters)
- Pages de manuel : `man echo`, `man cat`, `man head`, `man tail`, `man find`, `man wc`, `man sort`, `man uniq`, `man grep`, `man tr`, `man rev`, `man cut`, `man 5 passwd`
- [GNU Grep manual](https://www.gnu.org/software/grep/manual/grep.html)
- [ShellCheck](https://www.shellcheck.net/)
