# Cours — Git & GitHub : les bases du contrôle de version

L'objectif de ce chapitre est de comprendre **comment Git enregistre l'histoire d'un projet** et comment collaborer avec GitHub : suivre des fichiers, créer des commits, travailler avec des branches, fusionner, résoudre des conflits et revenir en arrière en toute sécurité.

---

## À retenir

### Pourquoi un système de contrôle de version (VCS) ?

Sans Git, on sauvegarde des dossiers `projet_final`, `projet_final_v2`, `projet_final_vraiment_final`. C'est fragile, illisible et impossible à partager proprement. Un **Version Control System** résout trois problèmes à la fois :

- **Historique** : chaque changement est enregistré comme un « point de sauvegarde » (un *commit*) qu'on peut retrouver et restaurer.
- **Expérimentation sûre** : on peut essayer une idée sur une **branche** sans casser la version stable.
- **Collaboration** : plusieurs personnes travaillent sur le même code et fusionnent leurs contributions.

Git est un VCS **distribué** : chaque développeur possède une copie complète de l'historique en local. GitHub n'est qu'un **serveur d'hébergement** (un des multiples : GitLab, Bitbucket…) qui sert de point de rendez-vous commun.

### Dépôt local vs dépôt distant

| | Dépôt **local** | Dépôt **distant** (remote) |
|---|---|---|
| Où ? | Sur ta machine, dans le dossier `.git/` | Sur un serveur (GitHub) |
| Créé par | `git init` ou `git clone` | Sur l'interface web GitHub |
| Contient | Tout l'historique du projet | La copie partagée du projet |
| Nom usuel | — | `origin` |

Le dépôt local est **complet et autonome** : on peut committer, créer des branches, consulter l'historique **sans connexion réseau**. Le réseau ne sert qu'à **synchroniser** avec le distant (`push` / `pull`).

### Le cycle de vie d'un fichier : les trois zones

C'est le concept central de Git. Un fichier voyage entre trois zones :

```
  Working Directory   →   Staging Area (index)   →   Repository (.git)
  (ton dossier)           (git add)                  (git commit)
```

L'analogie du bureau :

- **Working directory** = ton bureau, avec les documents que tu es en train d'éditer.
- **Staging area** (ou *index*) = un bac dans lequel tu déposes **précisément** les documents que tu veux archiver au prochain envoi.
- **Repository** = l'armoire d'archives : `git commit` scelle le contenu du bac dans un tiroir permanent avec une étiquette (le message de commit).

Cette étape intermédiaire du staging est ce qui rend Git puissant : elle permet de **choisir quels changements** entrent dans un commit, plutôt que de tout envoyer en bloc. On peut ainsi construire des commits atomiques et cohérents.

### Tracked vs untracked

- **Untracked** : le fichier existe sur ton disque mais Git ne le connaît pas encore (jamais ajouté).
- **Tracked** : Git suit déjà ce fichier. Il peut alors être *unmodified*, *modified* (édité depuis le dernier commit) ou *staged* (préparé pour le prochain commit).

`git status` affiche en permanence dans quel état se trouvent tes fichiers : c'est la commande que l'on consulte le plus souvent.

### Le commit

Un **commit** est un instantané (*snapshot*) de l'ensemble du projet à un moment donné, identifié par un **hash** unique (ex. `a1b2c3d…`). Chaque commit pointe vers son ou ses parents, formant une chaîne : c'est **l'historique**. Un commit contient aussi l'auteur, la date et le message. C'est pourquoi on configure d'abord son identité (`user.name`, `user.email`) : elle est gravée dans chaque commit.

### Les branches

Une **branche** est simplement un **pointeur mobile vers un commit**. `main` est la branche « officielle ». Créer une **feature branch** permet de développer une fonctionnalité isolément.

L'analogie du livre : `main` est la version publiée du livre, la feature branch est un brouillon où l'on teste de nouveaux chapitres. Si le brouillon est bon, on le **fusionne** (merge) dans la version publiée.

Les branches sont **très légères** dans Git (juste un pointeur de 40 caractères), c'est pourquoi on en crée sans hésiter, une par tâche.

### Merge et conflits

Le **merge** combine le travail d'une branche dans une autre. Deux cas :

- **Fast-forward** : si la branche cible n'a pas avancé, Git déplace simplement le pointeur. Aucun conflit.
- **Merge à trois voies** (*three-way merge*) : les deux branches ont divergé ; Git crée un **commit de merge** avec deux parents.

Un **conflit** survient quand les deux branches ont modifié **la même portion** du même fichier différemment. Git ne peut pas décider à ta place : il insère des marqueurs et te demande de trancher.

```
<<<<<<< HEAD
Version de la branche courante (main)
=======
Version de la branche fusionnée (feature-greeting)
>>>>>>> feature-greeting
```

Résoudre = éditer le fichier pour obtenir le texte final voulu, **supprimer les marqueurs**, puis `git add` + `git commit`.

### Revenir en arrière : reset vs revert

| | `git reset` | `git revert` |
|---|---|---|
| Effet | Déplace le pointeur de branche vers un commit antérieur | Crée un **nouveau** commit qui annule un commit passé |
| Historique | **Réécrit** l'histoire (les commits disparaissent) | **Préserve** l'histoire (ajout d'un commit inverse) |
| Analogie | Arracher une page du carnet | Écrire une nouvelle page « annule ce que j'ai écrit avant » |
| Sûr en équipe ? | **Non** si déjà poussé (casse le dépôt des autres) | **Oui** |

Règle d'or : **`revert`** dès que le commit a été **partagé** (pushé). **`reset --hard`** uniquement sur des commits **locaux non partagés**.

---

## Commandes & outils

### Configuration initiale

```bash
git --version                                   # vérifier que Git est installé
git config --global user.name "Your Name"       # identité gravée dans chaque commit
git config --global user.email "your@email.com"
```

### Créer / cloner un dépôt

```bash
git init                # transforme le dossier courant en dépôt Git (crée .git/)
git clone <url>         # copie un dépôt distant existant en local
```

### Le flux quotidien : working directory → staging → repo

```bash
git status                          # état des trois zones : quoi est modifié / stagé
git add README.md                   # place UN fichier dans le staging
git add .                           # place TOUT le working directory dans le staging
git commit -m "Add initial README"  # scelle le staging dans un commit
git log                             # historique complet
git log --oneline                   # historique condensé (un commit par ligne)
```

Exemple complet d'un premier commit :

```bash
echo "# Git Intro Project" > README.md
git add README.md
git commit -m "Add initial README"
```

### Le dépôt distant : push / pull

```bash
git remote add origin https://github.com/<user>/<repo>.git  # relie le local au distant
git remote -v                          # liste les remotes configurés
git branch -M main                     # renomme la branche courante en main
git push -u origin main                # 1er envoi + mémorise le lien de suivi (upstream)
git push                               # envois suivants (l'upstream est connu)
git pull origin main                   # récupère + intègre les commits du distant
```

Le flux complet des données :

```
Working Directory --add--> Staging --commit--> Local repo --push--> Remote (GitHub)
                                                Local repo <--pull-- Remote (GitHub)
```

> **Authentification GitHub** : depuis 2021, GitHub n'accepte plus le mot de passe pour HTTPS. On utilise un **Personal Access Token (PAT)** avec le scope `repo`, saisi à la place du mot de passe. Pour ne pas le retaper à chaque fois, un cache mémoire :
> ```bash
> git config --global credential.helper 'cache --timeout=7200'  # token gardé ~2 h en RAM
> ```
> Le token reste **en mémoire uniquement**, jamais écrit sur le disque : pratique en classe, à éviter en production.

### Les branches

```bash
git branch                       # liste les branches (l'actuelle est marquée *)
git checkout -b feature-greeting # crée ET bascule sur une nouvelle branche
git checkout main                # revient sur main
git branch -vv                   # montre le suivi de chaque branche (upstream)
```

> Note : Git moderne propose aussi `git switch` (basculer) et `git switch -c` (créer + basculer), plus explicites que `checkout` qui fait beaucoup de choses. `checkout` reste parfaitement valide et utilisé dans ce chapitre.

Visualiser plusieurs branches en même temps :

```bash
git log --oneline --decorate --graph --all
```

### Fusionner et résoudre un conflit

```bash
git checkout main
git merge feature-greeting        # fusionne feature-greeting dans main
# → en cas de conflit : éditer le fichier, retirer les marqueurs, puis :
git add message.txt
git commit -m "Resolve conflict in message.txt"
```

### Revenir en arrière

```bash
git log --oneline                 # repérer le hash du commit visé
git tag -a v1 -m "Stable version" # poser un marque-page sur un commit sain
git revert a1b2c3d                # crée un commit qui annule a1b2c3d (SÛR)
git reset --hard v1               # ramène brutalement la branche à v1 (DANGEREUX si pushé)
```

---

## Règles & style (conventions de commit)

Il n'y a pas de *linter de code* pour Git, mais des **conventions de messages de commit** universellement admises. Un bon message se lit comme une instruction donnée au dépôt.

### Structure d'un message de commit

```
Add credential cache configuration        ← ligne de résumé (≤ 50 caractères)
                                          ← ligne vide obligatoire
Store the PAT in memory for two hours so  ← corps explicatif (≤ 72 char/ligne)
the checker can push non-interactively.
Explain WHY, not just WHAT.
```

### Les règles clés

- **Impératif présent** : « Add feature », « Fix bug », « Update docs » — jamais « Added » ni « Fixes ». Astuce mnémotechnique : le message complète la phrase *« If applied, this commit will… »* (« …add feature »).
- **Ligne de résumé courte** : **≤ 50 caractères**, sans point final, commençant par une majuscule.
- **Corps explicatif** (optionnel) : séparé par une ligne vide, il explique **le pourquoi** et le contexte, pas le comment (le diff montre déjà le comment).
- **Commits atomiques** : un commit = **un seul changement logique**. On ne mélange pas « corrige un bug » et « reformate 10 fichiers ». Un historique atomique se relit, se `revert` et se bissecte facilement.

### `.gitignore`

Le fichier `.gitignore` liste les **patterns** de fichiers que Git doit ignorer. Il évite de polluer l'historique avec des artefacts.

```gitignore
*.log              # tous les fichiers de log
__pycache__/       # caches Python
node_modules/      # dépendances (se réinstallent)
.env               # secrets d'environnement — NE JAMAIS committer
.DS_Store          # fichiers système macOS
```

### Ne jamais committer de secrets

Tokens, mots de passe, clés d'API, fichiers `.env` : une fois pushés, ils sont **dans l'historique pour toujours** (un simple `rm` au commit suivant ne les efface pas du passé). Règle absolue : les exclure via `.gitignore` **avant** le premier commit. Si un secret fuite, il faut le **révoquer immédiatement** puis nettoyer l'historique.

---

## En pratique

**La boucle de travail type :**

1. `git status` avant tout, pour savoir où l'on en est.
2. Créer une branche par tâche : `git checkout -b feature-x`.
3. Coder, puis `git add` **ce qui a du sens ensemble**, `git commit -m "…"`.
4. `git push -u origin feature-x`.
5. Ouvrir une **Pull Request** sur GitHub (base = `main`, compare = `feature-x`).
6. Faire relire, résoudre les conflits éventuels, **merger**, supprimer la branche.
7. En local : `git checkout main` puis `git pull` pour récupérer le merge.

**Le GitHub Flow** en une phrase : `branch → commit → push → Pull Request → review → merge → (rollback si besoin)`.

**Pièges classiques :**

- Oublier `git add` après avoir édité : le commit ne prend **que** ce qui est stagé. Le fichier modifié mais non ajouté n'est pas dans le commit.
- Committer sur `main` directement au lieu d'une branche : évite-le, travaille toujours sur une feature branch.
- `git reset --hard` sur un commit déjà pushé : casse l'historique partagé. Utilise `revert`.
- Laisser des marqueurs de conflit (`<<<<<<<`) dans un fichier committé : relis toujours après résolution.
- Committer `node_modules/`, des logs ou un `.env` : configure `.gitignore` **dès le début**.
- Messages vagues (« update », « fix », « wip ») : inutilisables six mois plus tard.
- Confondre `git pull` (fetch + merge) et `git fetch` (récupère sans intégrer) : `pull` modifie ton working directory, `fetch` non.

**Inspecter et se repérer :**

```bash
git log --oneline --graph --all --decorate   # carte visuelle de toutes les branches
git diff                                      # changements non stagés
git diff --staged                             # changements stagés (prêts à committer)
git show <hash>                               # détail d'un commit précis
```

---

## Ressources

Liens du chapitre :

- [Pro Git Book (en)](https://git-scm.com/book/en/v2) — la référence gratuite et complète
- [Git Command Reference](https://git-scm.com/docs)
- [What is Version Control? (Git Book)](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control)
- [Installing Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git)
- [Recording Changes to the Repository](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)
- [Working with Remotes](https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes)
- [Branches in a Nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)
- [Basic Branching and Merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
- [Git Tools – Reset Demystified](https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified)
- [gitignore Documentation](https://git-scm.com/docs/gitignore)
- [GitHub – Getting Started](https://docs.github.com/en/get-started)
- [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)
- [GitHub – Managing Merge Conflicts](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts)
- [GitHub – Creating a Personal Access Token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)

Références fiables complémentaires :

- [Atlassian Git Tutorials](https://www.atlassian.com/git/tutorials) — explications visuelles excellentes (merge, rebase, revert)
- [Conventional Commits](https://www.conventionalcommits.org/) — convention structurée de messages de commit (`feat:`, `fix:`…)
- [Oh Shit, Git!?!](https://ohshitgit.com/) — comment se sortir des situations Git courantes
