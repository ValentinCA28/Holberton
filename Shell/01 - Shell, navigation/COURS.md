# Cours — Shell, navigation

Premier contact avec le terminal Unix. L'objectif de ce chapitre est d'apprendre à se déplacer dans le système de fichiers et à manipuler fichiers et dossiers depuis la ligne de commande, directement dans la sandbox `Ubuntu 22.04`.

## À retenir

### Le système de fichiers est un arbre

Sous Unix, tout est organisé en **arborescence** à partir d'une racine unique notée `/`. Chaque dossier peut contenir des fichiers et d'autres dossiers. Un chemin comme `/root/school` se lit de gauche à droite : depuis la racine `/`, on entre dans `root`, puis on désigne `school`.

Deux types de chemins :

| Type | Exemple | Point de départ |
|------|---------|-----------------|
| **Absolu** | `/tmp/right_school` | toujours depuis la racine `/` |
| **Relatif** | `school_is_amazing` | depuis le dossier courant |

Un chemin absolu commence **toujours** par `/`. Un chemin relatif dépend de « où on se trouve » : c'est le **working directory** (répertoire de travail courant).

### Le répertoire de travail

À chaque instant, le shell est « positionné » dans un dossier. C'est le point de référence pour tous les chemins relatifs. Deux réflexes indispensables, répétés dans chaque tâche du chapitre :

1. **Vérifier où on est** avant d'agir (`pwd`).
2. **Vérifier le résultat** de l'action en listant le contenu (`ls`).

C'est une hygiène de travail : on ne supprime ni ne déplace un fichier « à l'aveugle ».

### Créer, copier, déplacer, supprimer

Le cœur du chapitre est un petit vocabulaire d'actions sur les fichiers :

- **créer** un fichier vide (`touch`) ou un dossier (`mkdir`) ;
- **copier** un fichier vers un autre emplacement (`cp`) — l'original reste ;
- **déplacer / renommer** (`mv`) — renommer, c'est déplacer au même endroit sous un autre nom ;
- **supprimer** un fichier (`rm`) ou un dossier vide (`rmdir`).

Point conceptuel important : sous Unix, **renommer et déplacer sont la même opération**. `mv old_school new_school` renomme ; `mv not_here /tmp/right_school` déplace. La commande `mv` change simplement le chemin (nom + emplacement) d'un fichier.

## Commandes & outils

### `pwd` — print working directory

Affiche le chemin absolu du dossier courant.

```
$ pwd
/root
```

### `cd` — change directory

Change de répertoire courant.

```
cd /root        # aller dans /root (chemin absolu)
cd ..           # remonter d'un cran vers le parent
cd              # revenir dans le home de l'utilisateur
```

`.` désigne le dossier courant, `..` le dossier parent. Ce sont deux entrées présentes dans **tout** dossier.

### `ls` — list

Liste le contenu d'un dossier.

```
ls              # contenu du dossier courant
ls /root        # contenu d'un dossier précis
ls -l           # format long (permissions, taille, date)
```

### `touch` — créer un fichier vide

```
cd /root
touch so_cool
```

`touch` crée le fichier s'il n'existe pas (et met à jour sa date de modification s'il existe).

### `cp` — copier

```
cd /root
cp school /tmp
```

Copie `school` dans `/tmp`. L'original dans `/root` est conservé.

### `mv` — déplacer / renommer

```
cd /root
mv old_school new_school       # renommer sur place
mv not_here /tmp/right_school  # déplacer (et renommer) vers /tmp
```

### `rm` et `rmdir` — supprimer

```
rm ready_to_be_removed   # supprime un fichier
rmdir empty_directory    # supprime un dossier VIDE
```

`rmdir` échoue si le dossier n'est pas vide — c'est une sécurité voulue. Attention : `rm` est **définitif**, il n'y a pas de corbeille.

### `mkdir` — créer un dossier

```
cd /root
mkdir school_is_amazing
```

## Règles & style (linter)

Ce chapitre est **interactif** : les tâches s'exécutent en tapant les commandes dans le terminal de la sandbox, il n'y a pas de script `.sh` à rendre ni de linter associé. La seule exigence explicite du README :

- **Toutes les tâches doivent être réalisées dans la sandbox `Ubuntu 22.04`**.

Bonnes pratiques de rigueur attendues (répétées dans les *Advices* de chaque tâche) :

- valider le répertoire courant avec `pwd` avant d'agir ;
- valider le résultat avec `ls` après l'action.

Pour les chapitres suivants qui demandent des scripts, la convention Holberton imposera un shebang `#!/bin/bash` en première ligne — inutile ici puisqu'on ne rend pas de fichier.

## En pratique

- **Toujours** faire `cd /root` en début de tâche : les consignes partent de ce dossier.
- Enchaîner systématiquement `pwd` → action → `ls` pour se prémunir des erreurs.
- Différencier `cp` (l'original reste) et `mv` (l'original disparaît de sa position d'origine).
- `rmdir` ne supprime qu'un dossier **vide** ; pour un dossier plein on verra plus tard `rm -r` (à manier avec prudence).
- Pièges classiques :
  - se tromper de dossier courant et agir au mauvais endroit ;
  - confondre chemin absolu (`/tmp/...`) et relatif ;
  - oublier que `rm` est irréversible.

## Ressources

- [Linux navigation](http://linuxcommand.org/lc3_lts0020.php)
- [Linux - looking around](http://linuxcommand.org/lc3_lts0030.php)
- [Linux - manipulating files](http://linuxcommand.org/lc3_lts0050.php)
- [Linux - /tmp](https://tldp.org/LDP/Linux-Filesystem-Hierarchy/html/tmp.html)
- Pages de manuel : `man pwd`, `man ls`, `man cd`, `man touch`, `man cp`, `man mv`, `man rm`, `man mkdir`, `man rmdir`
- [Filesystem Hierarchy Standard](https://refspecs.linuxfoundation.org/fhs.shtml) — la logique des dossiers Unix (`/`, `/tmp`, `/root`, `/home`…)
