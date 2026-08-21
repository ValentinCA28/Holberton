# Cours — Open Visual Studio Code

Ce chapitre vous fait prendre en main **Visual Studio Code (VS Code)**, ici dans sa version **web** connectée à un sandbox Linux distant. Objectif : ouvrir un dossier de travail, utiliser le terminal intégré, installer des extensions et maîtriser les raccourcis essentiels.

## À retenir

**VS Code** est un éditeur de code léger, gratuit et open source développé par **Microsoft** (première sortie en 2015). Contrairement à un IDE lourd, il démarre vite mais devient très puissant grâce à ses **extensions**. Il gère la coloration syntaxique, l'autocomplétion (IntelliSense), le débogage et l'intégration Git de série.

**VS Code for the Web sur un sandbox distant.** Le point crucial de ce projet : vous **n'utilisez pas** le VS Code de votre machine. L'éditeur tourne dans le navigateur mais son *backend* (fichiers, terminal, paquets) est un **serveur Ubuntu 22.04 temporaire dans le cloud**. Conséquence directe :

- **Le sandbox dure 8 heures**, avec un minuteur en haut de l'écran ; cliquez **« Add More Time »** avant l'échéance.
- **À l'expiration ou à la fermeture, tout est effacé** : fichiers, réglages, extensions installées.
- **Un nouveau sandbox repart de zéro** : il faut refaire l'installation des extensions et la sélection du dossier.

La leçon d'architecture à retenir : l'éditeur (client, dans le navigateur) et l'environnement d'exécution (serveur, dans le cloud) sont **séparés**. C'est exactement le modèle du développement distant (SSH, conteneurs, Codespaces).

**Le workspace.** Ouvrir un **dossier** (ici `/root`) définit le *workspace* : la racine à partir de laquelle l'Explorer affiche l'arborescence, et le contexte dans lequel s'appliquent réglages et extensions. Sans workspace ouvert, l'Explorer est vide.

**L'anatomie de la fenêtre.** À gauche l'**Activity Bar** (icônes : Explorer, Search, Source Control, Run/Debug, Extensions). À côté la **Side Bar** (contenu du panneau actif). En bas la **Status Bar**. Au centre l'éditeur, éventuellement scindé. En bas un **Panel** qui héberge le terminal, les problèmes et la sortie.

**La Command Palette : la clé de tout.** `Ctrl + Shift + P` ouvre la **palette de commandes**, un champ où l'on tape le nom de n'importe quelle action (« Format Document », « Toggle Terminal », « Install Extensions »...). C'est l'équivalent du `M-x` d'Emagcs ou du `:` de vi : tout est atteignable au clavier, sans chercher dans les menus.

**Le terminal intégré.** VS Code embarque un vrai shell (ici bash sur l'Ubuntu distant). Pas besoin d'alterner entre l'éditeur et une fenêtre de terminal : on édite et on exécute au même endroit. On y navigue (`cd`, `ls`), on lance des programmes, on installe des paquets, on utilise Git.

## Commandes & outils

**Raccourcis essentiels (Windows / Linux) :**

| Action | Raccourci |
|--------|-----------|
| Command Palette | `Ctrl + Shift + P` |
| Nouveau fichier | `Ctrl + N` |
| Rechercher dans le fichier | `Ctrl + F` |
| Rechercher dans tout le projet | `Ctrl + Shift + F` |
| Afficher/masquer la Side Bar | `Ctrl + B` |
| Ouvrir/fermer le terminal intégré | `Ctrl + ` ` (backtick) |
| Aperçu Markdown | `Ctrl + Shift + V` |
| Aperçu Markdown côte à côte | `Ctrl + K` puis `V` |
| Aller à un fichier (Quick Open) | `Ctrl + P` |
| Commenter/décommenter une ligne | `Ctrl + /` |
| Sauver | `Ctrl + S` |
| Renommer un symbole | `F2` |
| Multi-curseur | `Alt + Clic` |

**Ouvrir le dossier `/root` :** dans l'Explorer, cliquez **Open Folder**, saisissez `/root`, confirmez. L'arborescence (`.cache`, `school`, etc.) apparaît.

**Ouvrir le terminal :** menu **Terminal → New Terminal**, ou `Ctrl + ` ``. Testez :

```bash
pwd        # affiche le dossier courant
ls         # liste les fichiers
```

**Installer un paquet Linux depuis le terminal :**

```bash
apt-get update
apt-get install -y tree
tree               # affiche l'arborescence en arbre
```

(Deux cas d'usage typiques du terminal en développement : naviguer/manipuler les fichiers du projet, et installer des outils en ligne de commande.)

**Installer une extension :** icône **Extensions** dans l'Activity Bar (ou `Ctrl + Shift + X`), recherchez dans la marketplace (ex. « Python », « ESLint », « Prettier »), cliquez **Install**. Rappel : sur ce sandbox, les extensions installées disparaissent à l'expiration.

**Aperçu Markdown :** ouvrez un fichier `.md`, écrivez quelques lignes, puis `Ctrl + Shift + V` (ou `Ctrl + K V` pour une vue scindée montrant le rendu à côté de la source).

## Règles & style (linter)

VS Code n'impose **aucun linter par défaut** : c'est via des **extensions** qu'on branche l'outil adapté au langage. Bonnes pratiques :

- **Un linter par langage, via extension.** `Pylance`/`pycodestyle` ou `Flake8` pour Python, `ESLint` pour JavaScript, `C/C++` (Microsoft) pour le C. Les erreurs s'affichent soulignées dans le code et regroupées dans l'onglet **Problems** (`Ctrl + Shift + M`).
- **Formatage automatique.** L'extension `Prettier` (ou le formateur natif) reformate à la sauvegarde si vous activez `"editor.formatOnSave": true` dans les réglages.
- **`.editorconfig`.** L'extension `EditorConfig for VS Code` lit le fichier `.editorconfig` à la racine du projet et impose indentation, fin de ligne et encodage — cohérence garantie entre tous les contributeurs, quel que soit leur éditeur.
- **Indentation cohérente.** Réglez `"editor.tabSize"` et `"editor.insertSpaces"` selon la norme (4 espaces en Python) ; la Status Bar affiche le réglage courant et permet de le changer d'un clic.
- **Fin de fichier par une newline.** Activez `"files.insertFinalNewline": true` et `"files.trimTrailingWhitespace": true` : deux exigences fréquentes des linters (Betty, pycodestyle).

Les réglages vivent dans `settings.json` (accessible via la palette : « Preferences: Open User Settings (JSON) »), en version *User* (globale) ou *Workspace* (propre au projet, fichier `.vscode/settings.json`).

## En pratique

Le chapitre est une prise en main guidée : lancer le sandbox, configurer l'écran de bienvenue (thème), ouvrir `/root`, ouvrir un terminal, y lancer des commandes, installer `tree`, et essayer les raccourcis. Il n'y a pas de fichier-réponse à produire comme pour Emacs/vi ; l'objectif est de savoir opérer l'éditeur.

**Pièges classiques :**
- **Croire que le sandbox est persistant.** Il ne l'est pas : sauvegardez votre travail ailleurs (commit Git, push) avant l'expiration des 8 heures.
- **Oublier « Add More Time ».** Le minuteur ne prévient pas toujours ; surveillez-le.
- **Confondre l'éditeur local et le distant.** Les extensions et fichiers du VS Code de votre machine n'existent pas dans le sandbox, et inversement.
- **Chercher une action dans les menus** alors que `Ctrl + Shift + P` la trouve instantanément.
- **`apt-get` sans droits.** Sur le sandbox vous êtes `root`, donc `apt-get install` fonctionne ; sur une vraie machine il faudrait `sudo`.

## Ressources

- [Official Visual Studio Code Documentation](https://code.visualstudio.com/docs)
- [VS Code Key Bindings (raccourcis complets)](https://code.visualstudio.com/docs/getstarted/keybindings)
- [Integrated Terminal](https://code.visualstudio.com/docs/terminal/basics)
- [VS Code for the Web (vscode.dev)](https://code.visualstudio.com/docs/editor/vscode-web)
- [Debugging in VS Code](https://code.visualstudio.com/docs/editor/debugging)
