# Cours — Shell, basics

Ce chapitre transforme les commandes tapées à la main en **scripts** : de petits fichiers de deux lignes, exécutables, qui automatisent une action du shell. On y consolide navigation, listing, manipulation de fichiers, liens, wildcards et lecture des pages de manuel.

## À retenir

### Terminal, shell, prompt

Trois mots souvent confondus :

| Terme | Rôle |
|-------|------|
| **Terminal** | la fenêtre/programme qui affiche du texte et reçoit ce que tu tapes |
| **Shell** | le programme qui *interprète* tes commandes (ici `bash`) |
| **Prompt** | l'invite affichée par le shell (`$`, `julien@ubuntu:~$`) qui indique qu'il attend une commande |

Le terminal est l'écran ; le shell est le cerveau derrière. `bash` (Bourne Again Shell) est le shell utilisé dans tout ce cours.

### Le Shebang

La **première ligne** d'un script, `#!/bin/bash`, s'appelle le *shebang*. Le `#!` indique au système quel interpréteur doit lire le fichier. Sans lui, le système ne sait pas que c'est un script bash. C'est pourquoi la convention Holberton l'impose en ligne 1, exactement.

### Un script exécutable

Un script est un fichier texte. Pour le lancer avec `./mon_script`, il faut deux choses :

1. le shebang en première ligne ;
2. la **permission d'exécution** : `chmod u+x mon_script`.

Ensuite, `./mon_script` demande au shell de l'exécuter. Le `./` précise « le fichier ici, dans le dossier courant ».

### Chemins, `.`, `..`, home et root

- `.` = dossier courant, `..` = dossier parent.
- Le **home** de l'utilisateur (`~`) est son dossier personnel (`/home/julien`). `cd ~` ou `cd` y retourne.
- La **racine** `/` est le sommet de l'arbre. À ne pas confondre avec `/root`, le home de l'utilisateur *root* (l'administrateur).
- `cd -` revient au **dernier** dossier visité — pratique pour faire des allers-retours.

### Fichiers cachés

Un fichier dont le nom commence par un point (`.bashrc`) est **caché** : `ls` ne l'affiche pas par défaut. `ls -a` (all) les révèle. C'est une simple convention de nommage, pas une protection.

### Liens : symboliques vs durs

- Un **lien symbolique** (`ln -s cible nom`) est un raccourci : un petit fichier qui *pointe* vers un chemin. Si la cible disparaît, le lien est cassé.
- Un **lien dur** (`ln cible nom`) est un second nom pour les *mêmes données* sur le disque. Les deux noms sont équivalents ; supprimer l'un ne détruit pas les données tant qu'un autre nom existe.

### Wildcards (globbing)

Le shell **développe** certains caractères en noms de fichiers avant d'exécuter la commande :

| Motif | Sens | Exemple |
|-------|------|---------|
| `*` | n'importe quelle suite de caractères | `*.html` → tous les `.html` |
| `?` | exactement un caractère | `file?.txt` |
| `[A-Z]*` | commence par une majuscule | `[A-Z]*` |

C'est le **shell** qui fait ce travail, pas la commande. `mv [A-Z]* /tmp/u` déplace tous les fichiers commençant par une majuscule.

### Types de commandes

`type`, `which`, `help`, `man` renseignent sur une commande :

- une commande peut être un **exécutable** (`/bin/ls`), un **builtin** du shell (`cd`), un **alias** ou une **fonction** ;
- `man` documente les exécutables ; `help` documente les builtins.

## Commandes & outils

### Navigation et listing

```
#!/bin/bash
pwd            # chemin absolu du dossier courant
```

```
#!/bin/bash
ls -l          # format long
```

```
#!/bin/bash
ls -l -a       # format long + fichiers cachés
```

```
#!/bin/bash
ls -ln -a      # comme -la mais UID/GID numériques
```

Lister plusieurs dossiers d'un coup, dans l'ordre donné :

```
#!/bin/bash
ls -la . .. /boot
```

### Aller au home / revenir en arrière

```
#!/bin/bash
cd ~           # home, sans utiliser de variable ($HOME interdit ici)
```

```
#!/bin/bash
cd -           # dossier précédent
```

Ces scripts modifient le dossier du shell courant : on les lance avec `source ./script` (ou `. ./script`), sinon le changement se perd avec le sous-shell.

### Manipuler fichiers et dossiers

```
#!/bin/bash
mkdir /tmp/my_first_directory
```

```
#!/bin/bash
mv /tmp/betty /tmp/my_first_directory
```

```
#!/bin/bash
rm /tmp/my_first_directory/betty
```

```
#!/bin/bash
rmdir /tmp/my_first_directory     # dossier vide uniquement
```

Créer une arborescence en une commande avec `-p` (crée les parents manquants) :

```
#!/bin/bash
mkdir -p welcome/to/school
```

### `file`, `ln`, wildcards

```
#!/bin/bash
file /tmp/iamafile        # décrit le TYPE réel du fichier
```

```
#!/bin/bash
ln -s /bin/ls __ls__      # lien symbolique vers /bin/ls
```

```
#!/bin/bash
cp -u *.html ..           # copie les .html plus récents/absents dans le parent
```

`cp -u` (update) ne copie que si la source est plus récente que la destination ou si la destination n'existe pas.

```
#!/bin/bash
mv [A-Z]* /tmp/u 2>/dev/null   # déplace ce qui commence par une majuscule
```

Le `2>/dev/null` jette les messages d'erreur (ex. un lien ne correspondant pas). La redirection d'erreurs est vue en détail au chapitre suivant.

```
#!/bin/bash
rm *~                     # supprime les fichiers de sauvegarde d'Emacs
```

## Règles & style (linter)

Il n'y a pas de linter dédié pour bash dans ce projet, mais des **règles de format strictes** vérifiées par le checker :

- **Shebang** : la première ligne doit être exactement `#!/bin/bash`.
- **Deux lignes** : chaque script fait **exactement 2 lignes** — `wc -l fichier` doit afficher `2`. Vérifier : `wc -l 0-current_working_directory`.
- **Nouvelle ligne finale** : chaque fichier se termine par un saut de ligne.
- **Interdits** : les backticks `` ` ``, `&&`, `||` et `;`. Une seule commande par script, donc.
- **Exécutable** : `chmod u+x FILENAME`.
- Un `README.md` à la racine du repo et un à la racine du dossier projet décrivant chaque script.

Vérifications utiles :

```
wc -l 12-file_type          # doit afficher : 2
head -n 1 12-file_type      # doit afficher : #!/bin/bash
```

Bien qu'aucun outil ne soit imposé, **ShellCheck** (`shellcheck script`) est l'analyseur statique de référence pour bash et est fortement recommandé pour prendre de bonnes habitudes.

## En pratique

- Nommer les fichiers **exactement** comme demandé (`0-current_working_directory`, `13-symbolic_link`…). Le checker est sensible à la casse et aux tirets.
- Pour les scripts qui changent de dossier (`cd`), tester avec `source ./script`, pas `./script`.
- Contrainte de la tâche 17 : au plus deux espaces dans le script → `mkdir -p welcome/to/school`.
- Un seul « instruction utile » par script (contrainte 2 lignes) : pas de `cmd1 ; cmd2`.
- Pièges classiques :
  - oublier `chmod u+x` → `Permission denied` ;
  - script à 3 lignes (ligne vide en trop) → échec du `wc -l` ;
  - shebang mal orthographié ou espace parasite.

## Ressources

- [What Is "The Shell"?](http://linuxcommand.org/lc3_lts0010.php)
- [Navigation](http://linuxcommand.org/lc3_lts0020.php)
- [Looking Around](http://linuxcommand.org/lc3_lts0030.php)
- [A Guided Tour](http://linuxcommand.org/lc3_lts0040.php)
- [Manipulating Files](http://linuxcommand.org/lc3_lts0050.php)
- [Working With Commands](http://linuxcommand.org/lc3_lts0060.php)
- [Reading Man pages](http://linuxcommand.org/lc3_man_pages/man1.html)
- [Keyboard shortcuts for Bash](https://www.howtogeek.com/181/keyboard-shortcuts-for-bash-command-shell-for-ubuntu-debian-suse-redhat-linux-etc/)
- [Shebang (Wikipedia)](https://en.wikipedia.org/wiki/Shebang_%28Unix%29)
- [Ubuntu LTS](https://wiki.ubuntu.com/LTS)
- [ShellCheck](https://www.shellcheck.net/) — analyseur statique de scripts shell
