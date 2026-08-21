# Cours — Emacs

Ce chapitre a pour objectif de vous rendre autonome dans l'éditeur **Emacs** : ouvrir, éditer, chercher et sauver un fichier entièrement au clavier, sans jamais quitter la ligne de commande d'un serveur Unix.

## À retenir

**Emacs** est un éditeur de texte extensible créé en 1976 et développé, dans sa version GNU, par **Richard Stallman** — le fondateur du projet GNU et du mouvement du logiciel libre (Free Software Foundation, licence GPL). Emacs est bien plus qu'un éditeur : c'est un environnement programmable en Lisp (Emacs Lisp) dans lequel on lit ses mails, gère ses fichiers, compile son code. Ici on se limite à l'édition de texte.

**La logique des raccourcis.** Emacs ne fonctionne pas par « modes » comme vi : on est toujours en train de taper du texte, et les commandes s'invoquent par des **combinaisons de touches**. Deux touches de modification reviennent partout :

| Notation | Signification |
|----------|---------------|
| `C-` | maintenir la touche **Control** enfoncée |
| `M-` | maintenir la touche **Meta** (= `Alt`, ou `Esc` tapé avant) |

Ainsi `C-x C-s` se lit « Control-x puis Control-s ». Beaucoup de commandes importantes commencent par le préfixe `C-x`, une sorte de « touche de menu ».

**Le point et la marque.** Le curseur s'appelle le **point**. Pour sélectionner une zone (une *region*), on pose une **marque** avec `C-SPC` (Control-Espace) à un endroit, puis on déplace le point ailleurs : la *region* est tout le texte compris entre la marque et le point. C'est sur cette *region* qu'agissent le couper, le copier, le remplacement, etc.

**Kill et yank (couper/coller).** Emacs n'utilise pas le vocabulaire « cut/paste » mais **kill** (couper vers un anneau mémoire, le *kill ring*) et **yank** (recoller le dernier élément tué). Le *kill ring* garde un historique : après un `yank`, `M-y` recolle l'élément précédent. C'est l'ancêtre du presse-papier à historique.

**Les buffers.** Chaque fichier ouvert vit dans un **buffer** (une zone mémoire d'édition). On peut avoir des dizaines de buffers ouverts en même temps et passer de l'un à l'autre sans fermer quoi que ce soit. Un buffer n'est pas forcément lié à un fichier (le *scratch buffer*, les résultats de commandes, etc.). Sauver un fichier = écrire le contenu du buffer sur le disque.

**Annuler et abandonner.** `C-/` (ou `C-x u`) annule la dernière action. Surtout, `C-g` **abandonne** une commande à moitié tapée : c'est votre bouton de secours quand vous vous êtes trompé de raccourci et qu'Emacs attend la suite d'une combinaison.

## Commandes & outils

| Action | Raccourci | Commande nommée |
|--------|-----------|-----------------|
| Ouvrir un fichier | `C-x C-f` | `find-file` |
| Sauver le buffer courant | `C-x C-s` | `save-buffer` |
| Sauver sous un autre nom | `C-x C-w` | `write-file` |
| Quitter Emacs | `C-x C-c` | `save-buffers-kill-terminal` |
| Couper la fin de ligne | `C-k` | `kill-line` |
| Coller (yank) | `C-y` | `yank` |
| Coller l'élément précédent | `M-y` | `yank-pop` |
| Poser la marque | `C-SPC` | `set-mark-command` |
| Couper la region | `C-w` | `kill-region` |
| Copier la region | `M-w` | `kill-ring-save` |
| Rechercher vers l'avant | `C-s` | `isearch-forward` |
| Rechercher vers l'arrière | `C-r` | `isearch-backward` |
| Annuler | `C-/` ou `C-x u` | `undo` |
| Abandonner une commande | `C-g` | `keyboard-quit` |
| Invoquer une commande par son nom | `M-x` | — |
| Changer de buffer | `C-x b` | `switch-to-buffer` |
| Lister les buffers | `C-x C-b` | `list-buffers` |

**Couper une ligne entière.** `C-k` supprime du point jusqu'à la fin de la ligne. Pour effacer aussi le saut de ligne, on tape `C-k` deux fois (ou on se met en début de ligne avec `C-a` puis `C-k C-k`). La ligne part dans le *kill ring* et peut donc être recollée avec `C-y`.

**Recherche incrémentale.** `C-s` lance une recherche qui filtre au fur et à mesure que vous tapez. Tapez `C-s` à nouveau pour aller à l'occurrence suivante, `Enter` pour vous arrêter sur un résultat, `C-g` pour annuler et revenir au point de départ.

**Invoquer par nom.** `M-x` ouvre le mini-buffer en bas de l'écran : tapez le nom d'une commande (avec complétion par `Tab`), par exemple `M-x replace-string`. Toute action a un nom, même celles qui ont un raccourci.

## Règles & style (linter)

Emacs n'impose **aucun linter** : c'est un éditeur, pas un vérificateur de code. Les bonnes pratiques portent donc sur la configuration et l'hygiène d'édition :

- **Indentation cohérente.** Choisissez espaces *ou* tabulations selon la norme du langage (4 espaces en Python, tabs en C façon Betty) et tenez-vous-y. La touche `Tab` en Emacs ré-indente la ligne selon le *major mode* actif.
- **Un major mode par langage.** Emacs détecte l'extension (`.py`, `.c`, `.js`) et active le mode adapté qui gère coloration, indentation et commentaires. Vérifiez qu'il est bien actif (nom affiché dans la *mode line* en bas).
- **`.editorconfig`.** Placez un fichier `.editorconfig` à la racine du projet pour figer indentation, fin de ligne et encodage de façon portable entre éditeurs ; le paquet `editorconfig` d'Emacs le lit automatiquement.
- **Fin de fichier par une newline.** Beaucoup de linters (dont Betty) l'exigent ; Emacs peut l'ajouter via `require-final-newline`.
- **Intégrer un linter.** Le mode `flycheck` affiche en direct les erreurs de `pycodestyle`, `gcc`, `shellcheck` dans la marge — utile dès qu'on écrit du vrai code.

Le fichier de configuration personnel est `~/.emacs` ou `~/.emacs.d/init.el`, écrit en Emacs Lisp.

## En pratique

Ce chapitre demande d'écrire, dans des fichiers de `/root/emacs/`, **le raccourci** correspondant à chaque question (ouvrir, sauver, couper, coller, chercher, annuler, quitter). Concrètement :

1. Créez le dossier : `mkdir -p /root/emacs`.
2. Lancez `emacs nom_fichier` dans le terminal, expérimentez chaque raccourci, puis notez la réponse attendue (ex. `C-x C-s` pour sauver).

**Pièges classiques :**
- **Rester bloqué dans un préfixe.** Si vous tapez `C-x` puis hésitez, Emacs attend. `C-g` vous libère.
- **Confondre `C-` et `M-`.** `C-w` coupe la region, `M-w` la copie : une lettre de modification change tout.
- **Vouloir quitter avec `Ctrl+C` seul** (habitude du shell) : ça ne quitte pas Emacs. C'est `C-x C-c`.
- **Perdre ses modifications** : à la sortie, Emacs demande de sauver les buffers modifiés — répondez `y`.
- **Format de réponse.** Ces fichiers-réponses ne doivent contenir que le raccourci demandé ; vérifiez la taille avec `ls -l` comme le montre l'énoncé.

## Ressources

- [A Guided Tour of Emacs (GNU)](https://www.gnu.org/software/emacs/tour/)
- [The Feynman Learning Technique](https://fs.blog/feynman-learning-technique/) — pour savoir réexpliquer sans Google
- [GNU Emacs Manual](https://www.gnu.org/software/emacs/manual/) — la référence complète
- Tutoriel intégré : lancez Emacs et tapez `C-h t` pour le tutoriel officiel interactif
- [GNU Emacs Reference Card (PDF)](https://www.gnu.org/software/emacs/refcards/pdf/refcard.pdf) — la carte des raccourcis à imprimer
