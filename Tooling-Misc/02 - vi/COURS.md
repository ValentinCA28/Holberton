# Cours — vi

Ce chapitre vous initie à **vi**, l'éditeur de texte présent sur pratiquement tous les systèmes Unix. Objectif : comprendre ses **modes** et savoir éditer, chercher, copier et quitter sans souris ni menu.

## À retenir

**vi** (pour *visual*) a été écrit en 1976 par **Bill Joy**, cofondateur de Sun Microsystems et auteur de la distribution BSD d'Unix. Sa force : il est installé par défaut *partout*, y compris sur un serveur minimal auquel vous accédez par SSH. Sur les systèmes modernes, `vi` est souvent un lien vers **Vim** (« Vi IMproved »), une version enrichie compatible.

**Le concept central : les modes.** Contrairement à Emacs ou à un éditeur graphique, vi sépare deux activités qui se mélangent d'habitude : *se déplacer / commander* et *taper du texte*. On bascule de l'un à l'autre.

| Mode | Rôle | Comment y entrer |
|------|------|------------------|
| **Normal** (command) | déplacer le curseur, couper, coller, chercher | `Esc` (mode par défaut au démarrage) |
| **Insert** | saisir du texte comme dans un éditeur classique | `i`, `a`, `o`... |
| **Command-line** (ex) | commandes après `:` (sauver, quitter, remplacer) | taper `:` en mode normal |

**La règle d'or : `Esc` ramène toujours au mode normal.** Quand vous ne savez plus où vous en êtes, tapez `Esc`. C'est de là qu'on donne les ordres. Une lettre tapée en mode normal n'écrit pas de texte : elle exécute une commande. `dd` supprime une ligne, `x` un caractère, `p` colle. C'est déroutant au début, très efficace ensuite.

**Entrer en mode insert de plusieurs façons.** Le point d'insertion dépend de la touche : `i` insère *avant* le curseur, `a` *après* (append), `o` ouvre une nouvelle ligne dessous, `O` au-dessus, `A` en fin de ligne. Chacune vous met en mode insert.

**Couper / copier / coller.** vi utilise un **registre** (un tampon). `dd` supprime *et met en tampon* la ligne (c'est un couper) ; `yy` copie la ligne (*yank*, sans la supprimer) ; `p` colle le contenu du tampon *après* la ligne courante, `P` *avant*. Les commandes se composent avec un nombre : `3dd` coupe 3 lignes, `5yy` en copie 5.

**Chercher.** `/motif` cherche vers l'avant, `?motif` vers l'arrière. `n` va à l'occurrence suivante (dans le sens de la recherche), `N` dans le sens inverse.

**Annuler.** `u` annule la dernière modification, `Ctrl-r` la rétablit (redo). Sur le vrai vi historique, `u` bascule annuler/refaire ; sur Vim, `u` annule plusieurs fois.

**Sauver et quitter, la source d'angoisse classique.** Les commandes de sortie passent par `:`. `:w` écrit (sauve), `:q` quitte, `:wq` fait les deux, `:q!` **quitte en forçant, sans sauver** — indispensable quand on a fait des bêtises et qu'on veut sortir sans conséquence.

## Commandes & outils

| Action | Commande | Mode |
|--------|----------|------|
| Lancer vi sur un fichier | `vi fichier` | shell |
| Insérer avant le curseur | `i` | normal → insert |
| Insérer après le curseur | `a` | normal → insert |
| Ouvrir une ligne dessous | `o` | normal → insert |
| Revenir en mode normal | `Esc` | insert → normal |
| Couper la ligne courante | `dd` | normal |
| Copier (yank) la ligne | `yy` | normal |
| Coller après la ligne | `p` | normal |
| Coller avant la ligne | `P` | normal |
| Supprimer un caractère | `x` | normal |
| Aller au début de ligne | `0` | normal |
| Aller à la fin de ligne | `$` | normal |
| Chercher vers l'avant | `/motif` puis `Enter` | normal |
| Chercher vers l'arrière | `?motif` puis `Enter` | normal |
| Occurrence suivante | `n` | normal |
| Annuler | `u` | normal |
| Sauver | `:w` | command-line |
| Quitter | `:q` | command-line |
| Sauver et quitter | `:wq` (ou `ZZ`) | command-line |
| Quitter sans sauver | `:q!` | command-line |

**Exemple de session complète.** Éditer une ligne et sortir proprement :

```
vi notes.txt      # ouverture, on est en mode normal
i                 # passage en insert
Bonjour le monde  # on tape le texte
Esc               # retour en mode normal
:wq               # sauver et quitter
```

**Couper une ligne et la déplacer :** placez le curseur dessus, `dd` (elle disparaît, dans le tampon), déplacez-vous à la destination, `p` (elle réapparaît en dessous).

**Déplacement de début/fin de ligne :** `0` (le chiffre zéro) va à la toute première colonne ; `^` va au premier caractère non blanc ; `$` va au dernier caractère.

## Règles & style (linter)

vi/Vim n'impose **aucun linter** en soi, mais c'est l'outil avec lequel vous éditerez du code soumis à des linters (Betty, pycodestyle, ShellCheck). Bonnes pratiques :

- **Indentation cohérente.** Réglez `set expandtab` (tabs → espaces) et `set shiftwidth=4` pour du Python, ou laissez de vraies tabulations pour du C style Betty. Ces réglages vont dans `~/.vimrc`.
- **Voir les caractères invisibles.** `:set list` affiche tabs et fins de ligne — utile pour traquer les espaces en fin de ligne que les linters rejettent.
- **Numéros de ligne.** `:set number` aide à cibler la ligne signalée par un linter ou un compilateur.
- **`.editorconfig`.** Le plugin `editorconfig-vim` applique automatiquement indentation, encodage et newline finale définis à la racine du projet.
- **Fin de fichier par une newline.** Vim l'ajoute par défaut à la sauvegarde (`endofline`), ce qu'exigent la plupart des linters.
- **Intégrer un linter.** Les plugins `ALE` ou `syntastic` lancent `pycodestyle`, `gcc`, `shellcheck` à la sauvegarde et affichent les erreurs dans la marge.

## En pratique

Le chapitre demande d'écrire, dans des fichiers de `/root/vi/`, **la commande** répondant à chaque question (insérer avant le curseur, couper la ligne, coller après, annuler, quitter sans sauver, début et fin de ligne).

1. Créez le dossier : `mkdir -p /root/vi`.
2. Pour chaque tâche, testez la commande dans `vi` puis notez la réponse (ex. `i`, `dd`, `p`, `u`, `:q!`, `0`, `$`).

**Pièges classiques :**
- **Taper du texte en mode normal.** Si des lettres déclenchent des actions bizarres, c'est que vous n'êtes pas en insert : appuyez sur `Esc` puis `i`.
- **Impossible de quitter.** L'erreur `E37: No write since last change` signifie qu'il reste des modifications : `:q!` pour sortir sans sauver, `:wq` pour sauver et sortir.
- **Confondre `0`, `^` et `$`.** `0` = toute première colonne, `^` = premier caractère non blanc, `$` = fin de ligne.
- **`:q!` vs `:w!`.** `:q!` jette les changements ; `:w!` force l'écriture. Ne les confondez pas.
- **Format de réponse.** Le fichier doit contenir *exactement* la commande demandée ; vérifiez avec `ls -l` (le README montre 2 octets attendus pour `i` + newline).

## Ressources

- [Basic vi Commands (Colorado State University)](https://www.cs.colostate.edu/helpdocs/vi.html)
- [How to Copy, Cut and Paste in Vim (Linuxize)](https://linuxize.com/post/how-to-copy-cut-paste-in-vim/)
- [The Feynman Learning Technique](https://fs.blog/feynman-learning-technique/)
- Tutoriel intégré : tapez `vimtutor` dans le terminal pour un cours interactif de 30 minutes
- [Vim documentation officielle](https://www.vim.org/docs.php)
