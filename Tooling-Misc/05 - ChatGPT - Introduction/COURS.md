# Cours — ChatGPT : introduction pour développeurs

L'objectif de ce chapitre est d'apprendre à utiliser un assistant IA comme ChatGPT **de façon efficace et responsable** dans le travail de code : déboguer, documenter, automatiser des tâches répétitives — tout en gardant un regard critique sur ce que le modèle produit.

---

## À retenir

### Qu'est-ce qu'un LLM ?

ChatGPT est bâti sur un **LLM** (*Large Language Model*), un réseau de neurones entraîné sur d'immenses quantités de texte. Son unique compétence fondamentale : **prédire le prochain mot** (plus exactement le prochain *token*) le plus probable, compte tenu de tout ce qui précède. En enchaînant ces prédictions, il produit des phrases, du code, des explications.

Conséquence essentielle à graver : **un LLM ne « sait » pas, il estime ce qui est plausible.** Il n'a ni base de vérité, ni exécution du code qu'il écrit, ni conscience de se tromper. Il génère la suite de texte la plus vraisemblable — ce qui est souvent correct, mais **jamais garanti**.

### Token, contexte et fenêtre de contexte

- **Token** : une unité de texte (un mot court, un morceau de mot, un signe). Le modèle lit et écrit en tokens.
- **Contexte** : tout ce que le modèle « voit » pour répondre = ton prompt **+** l'historique de la conversation **+** sa propre réponse en cours.
- **Fenêtre de contexte** (*context window*) : la taille maximale de ce contexte. Au-delà, les messages les plus anciens sont « oubliés ». D'où l'importance de **redonner le contexte utile** quand une conversation devient longue.

Le modèle n'a **pas de mémoire persistante** entre deux conversations distinctes : chaque nouveau chat repart de zéro (sauf mécanismes de mémoire explicites).

### Le prompt engineering

Le **prompt engineering** est l'art de formuler une requête pour obtenir une réponse utile. Puisque la sortie dépend entièrement de l'entrée, **la qualité du prompt détermine la qualité de la réponse**. Un prompt vague donne une réponse vague ; un prompt précis, contextualisé et contraint donne une réponse exploitable.

Les quatre piliers d'un bon prompt :

| Pilier | Question à se poser | Exemple |
|---|---|---|
| **Rôle / cadre** | Qui doit répondre, dans quel registre ? | « Agis comme un développeur Python senior. » |
| **Tâche claire** | Que dois-je obtenir exactement ? | « Corrige ce bug de boucle infinie. » |
| **Contexte** | Quelles infos le modèle doit-il connaître ? | Le code, le message d'erreur, la version. |
| **Contraintes / format** | Sous quelle forme ? Quelles limites ? | « Réponds en Python 3, PEP 8, avec docstrings. » |

### Les limites : hallucinations et compétences absentes

Une **hallucination** est une réponse fausse énoncée avec assurance : fonction inexistante, API inventée, fait erroné, référence bibliographique fictive. C'est une conséquence directe du fonctionnement (« ce qui est plausible » ≠ « ce qui est vrai »).

Autres limites concrètes à connaître :

- **Pas d'exécution** : le modèle n'exécute pas le code qu'il écrit ; il ne peut pas *savoir* qu'il tourne.
- **Date de coupure** (*knowledge cutoff*) : il ignore ce qui s'est passé après son entraînement.
- **Mathématiques et comptage** : peu fiable sur les calculs exacts et la logique fine.
- **Sensibilité au phrasé** : reformuler la question change parfois radicalement la réponse.
- **Biais** : il reproduit les biais présents dans ses données d'entraînement.

D'où la règle du chapitre, répétée dans l'énoncé : **tester, vérifier, évaluer de façon critique** tout ce que ChatGPT propose.

### Où l'IA aide vraiment le développeur

- **Débogage** : expliquer un message d'erreur, repérer une faute logique (boucle infinie, faute de frappe dans un identifiant, décalage d'index).
- **Documentation** : générer docstrings, commentaires, README à partir du code.
- **Automatisation** : produire du *boilerplate*, des squelettes de tests unitaires, des conversions de format.
- **Apprentissage** : reformuler un concept, comparer plusieurs approches.

Dans tous les cas, l'IA est un **copilote**, pas un pilote : c'est toi qui valides, testes et assumes le code final.

---

## Commandes & outils (structurer et itérer un prompt)

Il n'y a pas de « commandes » au sens shell, mais des **patterns de prompt** reproductibles.

### Anatomie d'un bon prompt de débogage

Plutôt que « corrige ce code », donne au modèle tout ce dont un humain aurait besoin :

```
Rôle    : Tu es un développeur Python expérimenté.
Tâche   : Ce script doit afficher la factorielle de son argument, mais il
          boucle à l'infini. Corrige-le et explique la cause.
Contexte: [coller le code complet]
          [coller le message d'erreur / traceback complet]
Format  : Donne le code corrigé en Python 3, puis 2-3 lignes d'explication.
```

Exemple appliqué au premier exercice du chapitre (une factorielle qui boucle car `n` n'est jamais décrémenté) :

> « Voici `factorial.py`. Il reste bloqué sur `./factorial.py 2`. Le traceback montre une boucle `while n > 1`. Corrige le bug, gère aussi le cas d'un nombre négatif et l'absence d'argument, et explique la cause en une phrase. »

La correction attendue : ajouter `n -= 1` dans la boucle (sinon `n` reste constant → boucle infinie), et sécuriser les entrées.

### L'itération : affiner par le dialogue

Rarement la première réponse est parfaite. On **itère** :

- « La solution plante si l'argument est négatif — ajoute une gestion d'erreur. »
- « Trop verbeux, garde uniquement l'essentiel. »
- « Ajoute des docstrings au format Google. »

Chaque échange s'appuie sur le contexte précédent : c'est un **dialogue**, pas une commande unique.

### Le few-shot prompting

Le **few-shot** consiste à donner un ou plusieurs **exemples** du résultat voulu avant de poser la vraie question. Le modèle imite le motif.

```
Documente cette fonction en suivant CE format exact :

Exemple :
def add(a, b):
    """
    Function description: adds two integers.
    Parameters: a (int), b (int).
    Returns: int — the sum a + b.
    """

Maintenant, applique le même format à :
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)
```

- **Zero-shot** = aucune démonstration, on décrit juste la tâche.
- **One-shot / few-shot** = un ou plusieurs exemples pour cadrer le style et le format.

Le few-shot est très efficace pour la **documentation** et la **génération de tests** : il fige le format attendu.

### Décomposer les tâches complexes

Pour une tâche riche (ex. « détecter la victoire au Démineur »), on **découpe** : « D'abord, écris une méthode `has_won()` qui renvoie True quand toutes les cases non-minées sont révélées. Ensuite seulement, intègre-la dans la boucle de jeu. » Un modèle traite mieux des sous-problèmes clairs qu'une demande monolithique.

---

## Règles & style (bonnes pratiques et éthique)

Aucun linter ici. Les « règles » sont des **bonnes pratiques de prompting** et surtout une **discipline de vérification et d'éthique**.

### Bonnes pratiques de prompt

- **Clarté** : une demande = une intention explicite. Évite l'ambiguïté.
- **Contexte** : fournis le code, l'erreur, la version du langage, l'objectif métier.
- **Contraintes** : impose le langage, le style (PEP 8), le format de sortie, la longueur.
- **Itération** : corrige et raffine au lieu de tout reformuler à zéro.
- **Exemples (few-shot)** : montre le résultat attendu quand le format compte.

### Vérification factuelle — non négociable

- **Exécute toujours** le code généré avant de l'utiliser. Le modèle n'a pas testé son propre code.
- **Teste les cas limites** : entrées invalides, valeurs négatives, chaîne vide, argument manquant. Beaucoup de bugs proposés par l'énoncé (checkbook, tic-tac-toe) portent précisément sur la **robustesse aux entrées utilisateur**.
- **Méfie-toi des API et fonctions** citées : vérifie leur existence dans la doc officielle.
- **Recoupe** toute affirmation factuelle avec une source fiable ; ne prends jamais une réponse pour argent comptant.

### Citation des sources et honnêteté

- Quand tu réutilises du code ou une idée fournis par une IA, **sache d'où ça vient** et cite tes sources quand le contexte l'exige.
- Ne présente pas une sortie IA comme une vérité vérifiée si tu ne l'as pas vérifiée.

### Éthique académique et professionnelle

- **Ne jamais rendre du code que tu ne comprends pas.** Si tu ne peux pas expliquer chaque ligne, tu n'as pas appris — et tu ne pourras ni le déboguer ni le défendre.
- L'IA doit **accélérer ta compréhension**, pas la remplacer. Utilise-la pour apprendre le *pourquoi*, pas seulement copier le *quoi*.
- Respecte les **règles de ton école / employeur** sur l'usage de l'IA (certaines évaluations l'interdisent).
- **Attention aux données sensibles** : ne colle jamais de secrets, mots de passe, données personnelles ou code propriétaire confidentiel dans un prompt — il peut être conservé ou utilisé pour l'entraînement.

---

## En pratique

**La boucle de travail avec l'IA :**

1. **Formuler** un prompt précis : rôle + tâche + contexte (code + erreur) + format.
2. **Lire** la réponse de façon critique, pas passive.
3. **Exécuter et tester**, y compris les cas limites.
4. **Itérer** : signaler ce qui ne va pas, demander un affinage.
5. **Comprendre** avant d'intégrer : sois capable d'expliquer le correctif.

**Exemples typiques du chapitre :**

- *Factorielle qui boucle* : la cause est un `n` jamais décrémenté (`n -= 1` manquant). Bon prompt = coller le code + le traceback + demander l'explication.
- *Afficher les arguments sans le nom du script* : itérer sur `sys.argv[1:]` au lieu de `sys.argv`.
- *Bouton HTML qui ne réagit pas* : faute de frappe sur l'`id` (`colorButon` vs `colorButton`) — l'IA repère vite ce genre d'incohérence.
- *Documenter une fonction* : idéal en few-shot pour imposer les sections description / paramètres / retour.
- *Robustesse (checkbook, tic-tac-toe)* : demander explicitement la gestion des entrées invalides (`try/except ValueError`), sinon le programme crashe.

**Pièges classiques :**

- **Copier-coller sans exécuter** : le bug le plus fréquent est de faire confiance à un code jamais lancé.
- **Prompt trop vague** → réponse générique inutilisable.
- **Oublier le contexte** dans une longue conversation : le modèle a pu « perdre » le début.
- **Croire une hallucination** : une fonction inventée qui semble plausible.
- **Sur-déléguer** : rendre du code non compris. Tu restes responsable du résultat.
- **Ne pas tester les cas limites** : l'IA optimise souvent le cas nominal et néglige les entrées aberrantes.

---

## Ressources

Liens et outils du chapitre :

- [Éditeur HTML en ligne (OneCompiler)](https://onecompiler.com/html/) — pour tester rapidement l'exercice HTML/JS
- [Dépôt d'exercices (holbertonschool-chatgpt-introduction)](https://github.com/hs-hq-service/3156) — code source des tâches à corriger

Références fiables complémentaires :

- [OpenAI — Documentation](https://platform.openai.com/docs/) — référence officielle sur les modèles et l'API
- [OpenAI — Prompt engineering guide](https://platform.openai.com/docs/guides/prompt-engineering) — bonnes pratiques officielles de rédaction de prompts
- [OpenAI — Usage policies](https://openai.com/policies/usage-policies) — cadre d'usage responsable
- [Prompt Engineering Guide (DAIR.AI)](https://www.promptingguide.ai/) — panorama complet des techniques (zero-shot, few-shot, chain-of-thought)
- [Python — PEP 8 Style Guide](https://peps.python.org/pep-0008/) — pour valider le style du code généré en Python
