# Cours — Shell, permissions

Ce chapitre explique le modèle de sécurité des fichiers Unix : qui possède un fichier, qui peut le lire, l'écrire ou l'exécuter, et comment modifier ces droits, propriétaires et groupes avec `chmod`, `chown`, `chgrp`, et changer d'identité avec `su`/`sudo`.

## À retenir

### Trois catégories, trois permissions

Chaque fichier appartient à un **propriétaire** (owner/user) et à un **groupe**. Les droits sont définis pour trois catégories :

| Catégorie | Lettre | Qui |
|-----------|--------|-----|
| **Owner** | `u` | le propriétaire du fichier |
| **Group** | `g` | les membres du groupe du fichier |
| **Other** | `o` | tous les autres |

Pour chaque catégorie, trois permissions possibles :

| Permission | Lettre | Sur un fichier | Sur un dossier |
|------------|--------|----------------|----------------|
| **Read** | `r` | lire le contenu | lister le contenu |
| **Write** | `w` | modifier le contenu | créer/supprimer des entrées |
| **Execute** | `x` | exécuter le fichier | entrer (`cd`) dans le dossier |

### Lire un `ls -l`

La première colonne de `ls -l` résume tout :

```
-rwxr-x--x
```

- caractère 1 : type (`-` fichier, `d` dossier, `l` lien symbolique) ;
- caractères 2-4 : droits **owner** (`rwx`) ;
- caractères 5-7 : droits **group** (`r-x`) ;
- caractères 8-10 : droits **other** (`--x`).

### La notation octale (chiffres)

Chaque jeu de trois droits se code par **un chiffre** en additionnant :

| Permission | Valeur |
|------------|--------|
| `r` (read) | 4 |
| `w` (write) | 2 |
| `x` (execute) | 1 |

On additionne dans chaque catégorie, puis on met les trois chiffres côte à côte :

| Droits | Calcul | Octal |
|--------|--------|-------|
| `rwx` | 4+2+1 | **7** |
| `r-x` | 4+0+1 | **5** |
| `r--` | 4+0+0 | **4** |
| `-wx` | 0+2+1 | **3** |
| `--x` | 0+0+1 | **1** |

Ainsi `rwxr-x--x` = **751**, `rwxr-xr--` = **754**, `-------rwx` = **007**, `rwxr-x-wx` = **753**.

### Deux façons de dire la même chose

`chmod` accepte deux syntaxes :

- **Octale (absolue)** : `chmod 754 hello` fixe l'état exact des 9 bits.
- **Symbolique (relative)** : `chmod u+x hello` **ajoute** `x` à l'owner sans toucher au reste. Opérateurs : `+` (ajouter), `-` (retirer), `=` (fixer). Cibles : `u`, `g`, `o`, `a` (all).

### Propriétaire et groupe

- `chown` change le **propriétaire** : `chown betty hello`. On peut changer les deux d'un coup : `chown vincent:staff hello`.
- `chgrp` change seulement le **groupe** : `chgrp school hello`.

**Pourquoi un utilisateur normal ne peut pas `chown` un fichier ?** Parce que « donner » un fichier à quelqu'un d'autre pourrait contourner des quotas ou piéger un autre utilisateur : seul **root** peut changer le propriétaire. D'où l'usage de `sudo` dans plusieurs tâches.

### Changer d'identité : `su` et `sudo`

- `su betty` **devient** l'utilisateur betty (switch user) — ouvre un shell sous son identité.
- `sudo commande` exécute **une** commande avec les privilèges root, si l'utilisateur y est autorisé.
- `whoami` affiche l'utilisateur effectif ; `id` affiche UID/GID ; `groups` liste les groupes.

## Commandes & outils

### Identité

```
#!/bin/bash
su betty          # devient l'utilisateur betty
```

```
#!/bin/bash
whoami            # nom de l'utilisateur effectif
```

```
#!/bin/bash
groups            # groupes de l'utilisateur courant
```

### Changer les permissions

Symbolique — ajouter l'exécution à l'owner :

```
#!/bin/bash
chmod u+x hello
```

À tout le monde, sans virgule (interdit) :

```
#!/bin/bash
chmod a+x hello
```

Octal — état exact :

```
#!/bin/bash
chmod 754 hello   # rwxr-xr--
```

```
#!/bin/bash
chmod 007 hello   # ---, ---, rwx
```

Copier les droits d'un autre fichier :

```
#!/bin/bash
chmod --reference=olleh hello
```

Récursif sur les seuls sous-dossiers (les fichiers ne changent pas car `x` sur un fichier ordinaire ≠ traversée de dossier ; ici on cible `*/`) :

```
#!/bin/bash
chmod a+x */ -R 2>/dev/null
```

### Créer avec des droits précis

```
#!/bin/bash
mkdir -m 751 my_dir   # crée my_dir directement en rwxr-x--x
```

### Propriétaire et groupe

```
#!/bin/bash
chgrp school hello
```

```
#!/bin/bash
chown vincent:staff *          # owner + groupe, sur tout le dossier
```

Sur un **lien symbolique** lui-même (pas sa cible), avec `-h` :

```
#!/bin/bash
chown -h vincent:staff _hello
```

Conditionnel — ne change que si le propriétaire actuel est `guillaume` :

```
#!/bin/bash
chown --from=guillaume vincent hello
```

## Règles & style (linter)

Mêmes contraintes de format Holberton que les autres chapitres shell, vérifiées par le checker :

- **Shebang** exact en ligne 1 : `#!/bin/bash`.
- **Exactement 2 lignes** par script : `wc -l fichier` doit afficher `2`.
- **Nouvelle ligne finale** sur chaque fichier.
- **Interdits** : backticks, `&&`, `||`, `;`. Certaines tâches interdisent aussi la **virgule** (tâches 7, 8, 9) → utiliser la forme octale ou `a+x`.
- **Fichiers exécutables** (`chmod u+x fichier`).
- `README.md` du dossier décrivant chaque script.
- **Attention** : les tâches 3, 13, 14, 15, 16 doivent être présentes **dans la sandbox, dans `/tmp`**, pour être corrigées (elles nécessitent `sudo`).

Aucun linter imposé ; **ShellCheck** (`shellcheck script`) reste l'outil recommandé pour valider ses scripts.

## En pratique

- Traduire une consigne en octal : décomposer catégorie par catégorie (owner/group/other), additionner `r=4 w=2 x=1`.
- « aucune permission » = `0` ; « toutes » = `7`.
- Les tâches avec `chown`/`chgrp` demandent souvent `sudo ./script` car seul root peut changer le propriétaire.
- Pour un lien symbolique, sans `-h` c'est la **cible** qui est modifiée, pas le lien.
- `chmod --reference=fichier` et `chown --from=...` évitent de coder en dur un mode/propriétaire : plus robuste face aux cas variables.
- Pièges classiques :
  - utiliser une virgule là où elle est interdite ;
  - oublier `sudo` sur les tâches de propriété ;
  - confondre `chmod` (droits) et `chown`/`chgrp` (propriété).

## Ressources

- [Permissions (linuxcommand.org)](http://linuxcommand.org/lc3_lts0090.php)
- Pages de manuel : `man chmod`, `man chown`, `man chgrp`, `man su`, `man sudo`, `man id`, `man groups`, `man whoami`
- [chmod calculator](https://chmod-calculator.com/) — pour visualiser la correspondance symbolique/octale
- [GNU Coreutils — File permissions](https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html)
