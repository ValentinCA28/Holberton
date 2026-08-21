# Cours — RNCP Frontend : RGPD

Volet de la préparation Frontend au titre RNCP consacré à un sujet transverse et souvent sous-estimé : le **RGPD**. Chapitre de ressources et de rappels, sans tâche à coder. L'objectif : savoir **ce qu'est le RGPD**, à quoi il sert, et **comment l'intégrer dans le développement d'une application** — de quoi le mettre en œuvre dans votre projet RNCP (fortement recommandé) ou, a minima, l'**expliquer au jury**. Ce cours synthétise l'essentiel.

## À retenir

### Qu'est-ce que le RGPD ?
Le **RGPD** (Règlement Général sur la Protection des Données, en anglais **GDPR**) est un **règlement européen** entré en application le **25 mai 2018**. Il encadre le **traitement des données personnelles** des personnes situées dans l'UE. Son but : redonner aux individus le **contrôle sur leurs données** et responsabiliser ceux qui les collectent. Il s'applique à **toute organisation** qui traite des données de résidents européens, quel que soit son pays.

### La CNIL
La **CNIL** (Commission Nationale de l'Informatique et des Libertés) est l'**autorité française** de contrôle du RGPD. Elle informe, accompagne, contrôle et **sanctionne** (amendes jusqu'à **20 M€ ou 4 % du chiffre d'affaires mondial**). Elle publie des guides très concrets, dont un **guide RGPD du développeur** — la référence pratique pour ce chapitre.

### Donnée personnelle : la définition à connaître
Une **donnée personnelle** est **toute information se rapportant à une personne physique identifiée ou identifiable** : nom, e-mail, téléphone, adresse IP, identifiant de cookie, données de localisation, photo… Même indirecte (un identifiant qui permet de remonter à quelqu'un), c'est une donnée personnelle. Les **données sensibles** (santé, opinions, religion, orientation, biométrie) bénéficient d'une protection renforcée.

### Les grands principes du RGPD
| Principe | En clair |
|---|---|
| **Licéité, loyauté, transparence** | Un traitement doit avoir une base légale et être expliqué clairement |
| **Limitation des finalités** | Collecter pour un but précis et déclaré, pas « au cas où » |
| **Minimisation des données** | Ne collecter que le **strict nécessaire** |
| **Exactitude** | Garder les données justes et à jour |
| **Limitation de conservation** | Ne pas garder indéfiniment ; définir une durée |
| **Intégrité et confidentialité** | Sécuriser les données (chiffrement, accès restreint) |
| **Responsabilité (accountability)** | Pouvoir **prouver** sa conformité |

### Les droits des personnes
Un site conforme permet d'exercer ces droits : **accès**, **rectification**, **effacement** (« droit à l'oubli »), **opposition**, **portabilité**, **limitation** du traitement. Concrètement, l'utilisateur doit pouvoir consulter, corriger et supprimer ses données, et retirer son consentement aussi facilement qu'il l'a donné.

### Le consentement et les cookies
Le **consentement** doit être **libre, spécifique, éclairé et univoque** — donc **actif** (cases non pré-cochées, pas de consentement implicite). Pour les **cookies non essentiels** (publicité, analytics tiers), il faut un **bandeau** offrant un vrai choix : accepter, refuser, personnaliser — refuser doit être aussi simple qu'accepter. Les cookies strictement nécessaires au fonctionnement du site sont exemptés.

## Méthodologie & outils

### Intégrer le RGPD dès la conception (Privacy by Design)
Le RGPD impose le **Privacy by Design** (protection dès la conception) et le **Privacy by Default** (paramètres les plus protecteurs par défaut). On ne « rajoute » pas le RGPD à la fin : on y pense **dès l'architecture**.

### Checklist développeur (d'après le guide CNIL)
1. **Minimiser** : ne demander que les champs réellement utiles dans les formulaires.
2. **Informer** : afficher une **politique de confidentialité** claire (quelles données, pourquoi, combien de temps, quels droits).
3. **Consentement** : bandeau cookies conforme ; cases à cocher non pré-cochées.
4. **Sécuriser** : **HTTPS** partout, mots de passe **hachés** (bcrypt/argon2, jamais en clair), accès aux données restreint.
5. **Durée de conservation** : prévoir la suppression/anonymisation automatique des données périmées.
6. **Droits** : offrir un moyen d'accéder, corriger, supprimer, exporter ses données.
7. **Registre des traitements** : documenter quelles données sont traitées et pourquoi.
8. **Sous-traitants** : vérifier que les services tiers (hébergeur, analytics) sont conformes.

### Exemples techniques concrets
```text
- Formulaire d'inscription : uniquement email + mot de passe (minimisation),
  case "J'accepte la politique de confidentialité" NON pré-cochée (consentement).
- Mots de passe stockés hachés (bcrypt), jamais en clair. HTTPS obligatoire.
- Bouton "Supprimer mon compte" qui efface réellement les données (droit à l'effacement).
- Bandeau cookies : "Tout accepter" / "Tout refuser" / "Personnaliser" au même niveau.
```

## Attendus (règles & conformité)

Le RGPD **est** le référentiel : c'est la « règle » à respecter, contrôlée par la CNIL.

- **Base légale** pour tout traitement (consentement, contrat, obligation légale…).
- **Minimisation** : pas de collecte superflue.
- **Transparence** : politique de confidentialité accessible et compréhensible.
- **Sécurité** : HTTPS, hachage des mots de passe (suivre la recommandation CNIL sur les mots de passe), chiffrement des données sensibles, moindre privilège.
- **Consentement actif** pour les cookies non essentiels.
- **Exercice des droits** rendu possible et simple.
- **Accountability** : être capable de **prouver** sa conformité (documentation, registre).

## En pratique

- **Pour le RNCP** : il est **fortement recommandé** d'intégrer le RGPD à votre projet (formulaires minimisés, mots de passe hachés, HTTPS, politique de confidentialité, gestion du consentement). Si ce n'est pas le cas, sachez **au moins expliquer** ce qu'est le RGPD, son utilité et comment l'intégrer — le jury peut le demander.
- **Piège n°1 : le mot de passe en clair.** Faute grave et fréquente. Toujours **hacher** (bcrypt/argon2), jamais chiffrer réversiblement ni stocker en clair.
- **Piège n°2 : sur-collecter.** Chaque champ de formulaire non essentiel est un risque. Minimiser.
- **Piège n°3 : cookies pré-cochés / refus impossible.** Non conforme. Le refus doit être aussi simple que l'acceptation.
- **Piège n°4 : politique de confidentialité absente ou copiée-collée.** Elle doit refléter **votre** traitement réel.
- **Lien avec la sécurité backend (chapitre 12)** : RGPD et sécurité applicative se renforcent — le chiffrement, le hachage et le contrôle d'accès servent les deux.

## Ressources

- [RGPD : de quoi parle-t-on ? (CNIL)](https://www.cnil.fr/fr/rgpd-de-quoi-parle-t-on)
- [Guide RGPD du développeur (CNIL)](https://www.cnil.fr/fr/guide-rgpd-du-developpeur)
- [Mots de passe : recommandations pour maîtriser sa sécurité (CNIL)](https://www.cnil.fr/fr/mots-de-passe-recommandations-pour-maitriser-sa-securite)
- [La CNIL (Wikipédia)](https://fr.wikipedia.org/wiki/Commission_nationale_de_l%27informatique_et_des_libert%C3%A9s)
- [2 min pour comprendre le RGPD (vidéo)](https://www.youtube.com/watch?v=hYwHaZj57zQ)
- [Comprendre le RGPD : guide pratique (vidéo)](https://www.youtube.com/watch?v=sO46w9h2PFg)
- [Texte officiel du RGPD (EUR-Lex)](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32016R0679)
