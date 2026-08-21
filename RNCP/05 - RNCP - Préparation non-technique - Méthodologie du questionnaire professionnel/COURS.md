# Cours — RNCP : Méthodologie du questionnaire professionnel

Cinquième et dernier volet de la préparation non-technique au titre RNCP (DWWM niveau 5 ou CDA niveau 6). Ce chapitre prépare une épreuve spécifique : le **questionnaire professionnel**, une série de questions à laquelle vous répondez **en vous appuyant sur une documentation technique fournie le jour même**. Il n'y a pas de tâche à coder : ce cours explique le fonctionnement de l'épreuve, la méthode de réponse, et les points clés pour ne pas se faire piéger.

## À retenir

### Ce qu'est le questionnaire professionnel
C'est une épreuve **écrite et guidée** : le jury vous remet une **documentation technique** (un texte de référence), et vous répondez à des questions **en vous y référant explicitement**. Depuis la mise à jour du format, ce questionnaire **remplace l'ancienne introduction orale en anglais** : une partie des questions est donc **en anglais**. Le déroulement est semblable entre RNCP 5 et RNCP 6 ; seules les **questions diffèrent** selon le titre visé.

### Le principe : lecture active d'une documentation
L'épreuve évalue moins vos connaissances brutes que votre capacité à **exploiter une documentation technique** — une compétence de développeur du quotidien. Beaucoup de questions commencent par « **En vous référant à la documentation technique jointe…** ». La bonne réponse est **dans le document** : il faut savoir le lire vite et cibler l'information.

### Le vocabulaire du titre
| Terme | Signification |
|---|---|
| **DWWM** | Développeur Web et Web Mobile — RNCP niveau 5 |
| **CDA** | Concepteur Développeur d'Applications — RNCP niveau 6 |
| **REAC** | Référentiel Emploi Activités Compétences |
| **REV** | Référentiel d'ÉValuation |

### Deux types de questions
1. **Questions « documentation »** : la réponse se trouve dans le texte fourni. Exemples réels :
   - *« quel outil n'est pas un besoin dans un environnement de développement ? »* (Git / Linux / NodeJS) → on cible ce que la doc décrit comme non essentiel.
   - *« quelle instruction git permet d'ajouter de nouveaux fichiers ? »* (mkdir / git-push / git-add) → réponse : **git add**.
2. **Questions de culture technique** (parfois en anglais), à répondre avec vos connaissances de base :
   - *« What features does GitHub provide? »* → hébergement de dépôts Git, pull requests, issues, CI/CD (Actions), revue de code, collaboration.
   - *« What is the major/central concept of Node.js? »* → un runtime JavaScript côté serveur, **event-driven**, **non-bloquant** (I/O asynchrone), mono-thread avec event loop.

### Ce qu'on attend de vous
Des réponses **justes, concises et justifiées**. Pour les questions en anglais, un anglais technique **simple et correct** suffit : le jury évalue la compréhension du concept, pas votre style. Savoir dire l'essentiel en anglais sur Git, GitHub, Node.js, HTTP, les bases de données, etc.

## Méthodologie & outils

### Méthode de réponse (question « documentation »)
1. **Lire la question en entier** et repérer le mot-clé (l'outil, la commande, le concept visé).
2. **Retourner à la documentation** et chercher le passage correspondant (Ctrl+F mental : le terme exact).
3. **Éliminer** les distracteurs : dans un QCM, les mauvaises réponses sont souvent des termes proches (`git-push` vs `git-add`).
4. **Répondre précisément**, en citant si utile la partie de la doc qui fonde la réponse.

### Méthode de réponse (question de culture / anglais)
1. Identifier le **concept central** demandé.
2. Répondre en **une ou deux phrases claires**, avec le bon vocabulaire technique.
3. En anglais : phrases courtes, termes exacts. Mieux vaut *« Node.js is a server-side JavaScript runtime based on an event-driven, non-blocking I/O model »* que trois lignes hésitantes.

### Se préparer efficacement
- **S'entraîner à lire vite une doc technique** en anglais et en français.
- **Réviser le socle** : Git (add/commit/push/pull/branch/merge), GitHub (features), Node.js (event loop, npm), HTTP, notions de BDD, environnement de dev (éditeur, terminal, gestionnaire de versions).
- **Préparer un mini-lexique bilingue** des termes du métier (repository, commit, deployment, request/response, database…).

## Attendus du jury (règles & forme)

- **Toujours s'appuyer sur la documentation fournie** quand la question l'exige : ne pas répondre « de mémoire » si la question renvoie au document.
- **Précision** : une réponse exacte et courte vaut mieux qu'une longue approximation.
- **Anglais technique correct** attendu sur la partie anglophone — compréhensible, avec le bon vocabulaire.
- **Cohérence avec le niveau du titre** : les questions du RNCP 6 (CDA) sont plus exigeantes que celles du RNCP 5 (DWWM).
- **Honnêteté** : mieux vaut une réponse partielle assumée qu'une invention.

## En pratique

- **Piège n°1 : répondre sans lire la doc.** Les questions « en vous référant à… » ont leur réponse dans le texte ; ne pas y aller, c'est se tromper.
- **Piège n°2 : les distracteurs proches.** `git-add` vs `git-push`, `mkdir` vs `git add` — lire l'intitulé exact.
- **Piège n°3 : bloquer sur l'anglais.** Répondre simplement et juste ; le fond compte plus que la forme.
- **Gérer le temps** : ne pas s'attarder ; passer et revenir aux questions difficiles.
- **Réviser le socle outils** : Git, GitHub, Node.js, environnement de dev reviennent souvent — ce sont les fondamentaux du métier.
- **Ce chapitre complète l'oral (chapitre 04)** : le questionnaire a remplacé l'intro anglaise de la soutenance ; les deux forment l'évaluation non-technique.

## Ressources

- [PDF — Le questionnaire professionnel (Holberton)](https://drive.google.com/file/d/1708SK1KfA1xkMMu6QYtgNqBG6N9sN2TX/view?usp=sharing)
- [PDF — Documentation technique (support d'entraînement)](https://drive.google.com/file/d/1maIEeRNwA8aAMTf6yf0xBKfjuargJm8c/view?usp=sharing)
- [Vidéo — Méthodologie du questionnaire professionnel](https://drive.google.com/file/d/1hQUqTUelSEFNmYQDF42Tp6J2my4cNH88/view?usp=sharing)
- [REV2 DWWM V04 — RNCP 5](https://drive.google.com/file/d/1hKUlcD1WOXjU-6gpFz9SjsUMP9mVijaH/view?usp=sharing)
- [REAC DWWM V04 — RNCP 5](https://drive.google.com/file/d/1zhURP7wKeEAjPCELdLxZmB41sJ75H1DI/view?usp=sharing)
- [Documentation Git officielle](https://git-scm.com/doc)
- [À propos de GitHub (docs officielles)](https://docs.github.com/fr/get-started/start-your-journey/about-github-and-git)
- [Node.js — À propos](https://nodejs.org/en/about)
