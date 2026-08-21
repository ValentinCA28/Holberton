# Cours — Shell, init files, variables and expansions

Ce chapitre explique comment le shell mémorise de l'information (variables), personnalise l'environnement (fichiers d'initialisation, alias) et transforme la ligne de commande avant de l'exécuter (expansions, substitution de commande, arithmétique).

## À retenir

### Variables locales vs globales (d'environnement)

Une **variable** est un nom associé à une valeur.

| Type | Création | Portée |
|------|----------|--------|
| **Locale** | `BEST="School"` | visible seulement dans le shell courant |
| **Globale (environnement)** | `export BEST="School"` | héritée par les **processus enfants** |

`export` promeut une variable locale en variable d'environnement : les programmes lancés depuis le shell la voient. Sans `export`, un script enfant ne connaît pas la variable.

- `printenv` (ou `env`) liste les variables **d'environnement**.
- `set` liste **tout** : variables locales, d'environnement, et fonctions.
- `unset VAR` supprime une variable.

### Variables réservées et paramètres spéciaux

Certaines variables ont un rôle défini par le système :

| Variable | Rôle |
|----------|------|
| `HOME` | dossier personnel de l'utilisateur |
| `PATH` | liste des dossiers où le shell cherche les commandes, séparés par `:` |
| `PS1` | définit l'apparence du prompt |
| `USER` | nom de l'utilisateur courant |

Les **paramètres spéciaux** commencent aussi par `$` :

- `$?` : code de retour de la **dernière** commande (`0` = succès, ≠ 0 = erreur).

### PATH : comment le shell trouve une commande

Quand on tape `ls`, le shell parcourt les dossiers de `PATH` **dans l'ordre**, de gauche à droite, et exécute le premier `ls` trouvé. Ajouter un dossier à la fin le rend prioritaire **en dernier** :

```
export PATH=$PATH:/action    # /action cherché en dernier
```

### Fichiers d'initialisation

À l'ouverture d'un shell, bash exécute des scripts de configuration :

- `/etc/profile` et `/etc/profile.d/` : configuration **globale**, pour tous les utilisateurs, aux shells de login.
- `~/.bashrc` : configuration **personnelle**, jouée à chaque shell interactif (alias, variables, prompt).

C'est là qu'on met ses alias et exports pour les rendre permanents.

### Les alias

Un **alias** est un raccourci de commande :

```
alias ll='ls -la'     # créer
alias                 # lister tous les alias
unalias ll            # supprimer
\ls                   # désactiver temporairement (backslash devant)
```

Le `\` devant un nom force l'usage de la commande d'origine en ignorant l'alias.

### Les expansions

Avant d'exécuter, le shell **réécrit** la ligne. Les principales expansions :

| Expansion | Exemple | Résultat |
|-----------|---------|----------|
| Variable | `echo $USER` | valeur de USER |
| Accolades (brace) | `echo {a..c}` | `a b c` |
| Arithmétique | `echo $((2+3))` | `5` |
| Substitution de commande | `echo $(date)` | sortie de `date` |
| Chemin (glob) | `ls *.c` | tous les `.c` |

### Simple vs double quote (rappel crucial)

- `'$USER'` → affiche littéralement `$USER` (aucune expansion).
- `"$USER"` → affiche la **valeur** de USER (expansion des variables).

### Substitution de commande

Insère la **sortie** d'une commande dans une autre :

```
echo "on est le $(date +%Y)"
```

Deux syntaxes existent : `$(...)` (recommandée, imbricable) et les backticks `` `...` `` (ancienne, à éviter — et d'ailleurs interdite ici).

### Arithmétique du shell

`$(( ... ))` évalue une expression **entière** :

| Opérateur | Sens |
|-----------|------|
| `+ - * /` | opérations de base (division **entière**) |
| `**` | puissance |
| `%` | modulo |
| `base#nombre` | interpréter dans une base |

```
echo $((128 + 5))        # 133
echo $((BREATH ** LOVE)) # puissance
echo $((2#101))          # binaire 101 → 5 en base 10
```

Le shell ne fait **pas** de calcul à virgule : pour les décimaux, on utilise `printf`.

## Commandes & outils

### Alias

```
#!/bin/bash
alias ls='rm -f *'
```

À charger avec `source ./0-alias` (l'alias doit s'installer dans le shell courant).

### Afficher une variable

```
#!/bin/bash
echo "hello $USER"       # double quote → $USER développé
```

### Manipuler PATH

```
#!/bin/bash
export PATH=$PATH:/action   # ajoute /action en fin de PATH
```

Compter les dossiers du PATH :

```
#!/bin/bash
echo "$PATH" | tr ':' '\n' | grep -v '^$' | wc -l
```

On remplace chaque `:` par un saut de ligne, on retire les lignes vides, on compte.

### Lister les variables

```
#!/bin/bash
printenv                 # variables d'environnement
```

```
#!/bin/bash
set                      # locales + environnement + fonctions
```

### Créer des variables

```
#!/bin/bash
BEST="School"            # locale
```

```
#!/bin/bash
export BEST="School"     # globale
```

### Arithmétique

```
#!/bin/bash
echo $((TRUEKNOWLEDGE + 128))
```

```
#!/bin/bash
echo $(( POWER / DIVIDE ))
```

```
#!/bin/bash
echo $(( BREATH ** LOVE ))
```

Conversion de base 2 → base 10 :

```
#!/bin/bash
echo $((2#$BINARY))
```

### Nombres décimaux et bases avec `printf`

`printf` formate une valeur selon un motif :

```
#!/bin/bash
printf "%.2f\n" "$NUM"      # deux décimales
```

```
#!/bin/bash
printf "%x\n" "$DECIMAL"    # base 10 → hexadécimal
```

`%.2f` = flottant à 2 décimales, `%x` = hexadécimal, `\n` = saut de ligne.

### Expansion d'accolades

Toutes les combinaisons de deux lettres sauf `oo` :

```
#!/bin/bash
echo {a..z}{a..z}| tr ' ' '\n' | grep -v "oo"
```

`{a..z}{a..z}` génère `aa ab ... zz`, `tr` met une par ligne, `grep -v` retire `oo`.

## Règles & style (linter)

Contraintes de format Holberton vérifiées par le checker :

- **Shebang** exact : `#!/bin/bash` en première ligne.
- **Exactement 2 lignes** : `wc -l fichier` doit afficher `2`.
- **Nouvelle ligne finale**.
- **Interdits** : `&&`, `||`, `;` — **et** `bc`, `sed`, `awk` (l'arithmétique se fait avec `$(())` et `printf`, pas `bc`).
- **Fichiers exécutables**.
- `README.md` du dossier décrivant chaque script.
- Contraintes de taille propres à certaines tâches : script `12-combinations` ≤ 64 caractères.
- Testé sur **Ubuntu 20.04 LTS**.

Aucun linter imposé ; **ShellCheck** (`shellcheck script`) reste recommandé — il repère notamment les variables non quotées.

## En pratique

- `export` fait la différence entre variable locale et globale : un enfant ne voit que ce qui est exporté.
- Scripts qui modifient l'environnement du shell (alias, PATH, variables) : les lancer avec `source ./script` ou `. ./script`, sinon l'effet se perd dans le sous-shell (voir les exemples du README qui utilisent `source`/`.`).
- Simple quote = littéral, double quote = expansion : erreur de quote = résultat faux.
- Pas de flottants dans `$(())` : passer par `printf "%.2f"`.
- Bases numériques : `$((base#valeur))` pour lire, `printf "%x"` pour écrire en hexa.
- Pièges classiques :
  - oublier `export` quand une variable doit être vue par un programme ;
  - division entière inattendue (`$((3/2))` vaut `1`) ;
  - utiliser `bc`/`sed`/`awk` alors qu'ils sont interdits.

## Ressources

- [Expansions (linuxcommand.org)](http://linuxcommand.org/lc3_lts0080.php)
- [Shell Arithmetic (GNU Bash manual)](https://www.gnu.org/software/bash/manual/html_node/Shell-Arithmetic.html)
- [Variables (Bash Beginners Guide)](https://tldp.org/LDP/Bash-Beginners-Guide/html/sect_03_02.html)
- [Shell initialization files](https://tldp.org/LDP/Bash-Beginners-Guide/html/sect_03_01.html)
- [The alias Command](https://www.linfo.org/alias.html)
- Pages de manuel : `man printenv`, `man set`, `man export`, `man alias`, `man printf`, `help source`
- [Bash Reference Manual — Shell Expansions](https://www.gnu.org/software/bash/manual/html_node/Shell-Expansions.html)
- [ShellCheck](https://www.shellcheck.net/)
