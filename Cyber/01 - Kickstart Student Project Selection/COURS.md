# Cours — Kickstart Student Project Selection & Kick-off

Ce premier chapitre ne contient aucune manipulation technique : il pose le **cadre professionnel, légal et éthique** de tout le cursus de pentesting. Avant de scanner ou d'attaquer quoi que ce soit, un pentester junior apprend ici à **choisir sa cible, obtenir une autorisation écrite, définir un périmètre (scope) et organiser une relation client-auditeur**. C'est l'étape la plus importante de toutes : sans elle, tout le reste est illégal.

## À retenir

### Le cycle de vie complet d'un pentest
Le cursus reproduit un vrai engagement de sécurité, en 5 phases qui s'enchaînent :

| Phase | Nom | Ce qu'on y fait |
|---|---|---|
| 0 | **Selection & kick-off** | Choisir une application déployée, formaliser l'autorisation, cadrer le scope |
| 1 | **Reconnaissance & fingerprinting** | Cartographier la surface d'attaque (stack, sous-domaines, endpoints, headers, OSINT) |
| 2 | **OWASP Audit** | Audit complet : statique, infra, dynamique, authentification |
| 3 | **Patch / Remediation** | Aider le développeur à corriger les failles trouvées |
| 4 | **Retesting & validation** | Vérifier les correctifs, livrer un rapport signé, recommandation |

L'idée pédagogique clé : **recon → audit → report → patch → retest**. Chaque phase produit un livrable qui alimente la suivante.

### La relation client-auditeur
Dans ce cursus, l'« attaquant » (toi) audite l'application d'un **autre étudiant développeur**, qui joue le rôle du **client**. Ce n'est pas un CTF ni un lab jetable : c'est une **application réelle, déployée en production**. La conséquence est directe : tu as en face de toi une personne dont le travail est en jeu. La communication, le respect du périmètre et la clarté du rapport comptent autant que la compétence technique.

Analogie : un pentester est comme un serrurier qu'on **engage** pour tester ses propres serrures. Forcer la serrure du voisin sans mandat, c'est un cambriolage — même intention, même technique, mais l'**autorisation** change tout, y compris juridiquement.

### L'autorisation : la ligne rouge absolue
Un test de pénétration sans autorisation écrite est un **délit** (en France, articles 323-1 et suivants du Code pénal ; aux USA, Computer Fraud and Abuse Act). Ce qui rend un pentest légal, ce n'est pas la technique employée, c'est le **document d'autorisation** (parfois appelé *Rules of Engagement*, *scope agreement* ou *authorization letter*). Retiens : **pas d'autorisation écrite = pas de test. Jamais.**

Le chapitre impose d'ailleurs une règle explicite : *« Do not start any testing before receiving this validation »*. La validation par le SWE et l'accord du développeur sont ton mandat.

### Le scope (périmètre)
Le scope définit **ce que tu as le droit de tester** et, tout aussi important, **ce que tu n'as pas le droit de tester**. Un scope typique précise :

- Les **domaines / sous-domaines / URLs** inclus (ex. `app.example.com`) et exclus.
- Les **types de tests autorisés** (ex. tests applicatifs oui, déni de service non).
- Les **fenêtres de temps** (quand tester, pour ne pas casser une démo).
- Les **données** : peut-on créer des comptes de test ? Toucher à des données réelles ?
- Les **tiers** : un service d'hébergement (AWS, Vercel…) peut exiger sa propre autorisation.

Sortir du scope, même « juste pour voir », rompt le contrat de confiance et peut être illégal.

### Le kick-off call
La réunion de lancement (kick-off) aligne les deux parties **avant** tout test. Elle couvre : présentation, définition du scope, collecte d'infos sur la stack technique et l'environnement de déploiement, deadline, et *rules of engagement*. Elle se conclut par un **rapport de kick-off** partagé (Google Doc) accessible aux deux parties et au SWE référent. Ce document devient la **preuve** de ce qui a été convenu.

## Commandes & outils

Ce chapitre est organisationnel : les « outils » sont surtout collaboratifs. Mais un pentester junior installe déjà son environnement.

- **Outils de kick-off** : [Zoom](https://zoom.us), [Google Meet](https://meet.google.com) pour l'appel ; un **Google Doc partagé** pour le rapport de cadrage.
- **Distribution de pentest** : la plupart des professionnels travaillent sous **Kali Linux** ou **Parrot OS**, qui embarquent les outils des chapitres suivants (`nmap`, `whatweb`, `nikto`, Burp Suite…).

```bash
# Vérifier que les outils de base seront disponibles pour la phase suivante
which nmap whatweb whois dig nikto
# S'ils manquent sous Debian/Kali :
sudo apt update && sudo apt install -y nmap whatweb whois dnsutils nikto
```

- **Prise de notes structurée** : garder un journal horodaté de chaque action est une bonne habitude dès le départ (utile pour le rapport final et la preuve de bonne foi).

```bash
# Exemple : démarrer un dossier d'engagement propre, une trace par cible
mkdir -p ~/engagements/target-name/{recon,audit,evidence,report}
date -u +"%Y-%m-%dT%H:%M:%SZ  Engagement kickoff notes" >> ~/engagements/target-name/journal.md
```

## Règles & style (méthodologie, éthique & scope)

Il n'y a pas de linter ici : la « qualité » se mesure au respect de la **déontologie** et des **standards de l'industrie**. Ce sont les règles non négociables du métier.

### Éthique — les engagements du cursus
Le README fixe quatre engagements que tu signes en participant :

1. **Tester uniquement l'application explicitement autorisée.**
2. **Ne jamais exploiter une vulnérabilité hors du cadre du programme.**
3. **Ne rien divulguer en dehors du cadre défini** (confidentialité des findings).
4. **Rester dans le scope défini au kick-off.**

Toute violation entraîne une sanction disciplinaire. Dans le monde réel, elle entraîne des poursuites.

### Responsible disclosure (divulgation responsable)
Quand tu trouves une faille, tu la signales **au propriétaire, en privé**, avec assez de détails pour qu'il puisse corriger — jamais en public, jamais sur les réseaux, jamais à un tiers. On laisse au client le temps de patcher avant toute communication. Ici, le « client » est le développeur étudiant : les findings restent entre vous, le SWE et personne d'autre.

### Standards de référence
Le cursus s'appuie sur les cadres reconnus de l'industrie :

- **OWASP** (méthodologie de test applicatif) — voir chapitres 02 et 03.
- **CVSS** (Common Vulnerability Scoring System) pour noter la gravité des failles — voir chapitre 05.
- **PTES** (Penetration Testing Execution Standard) pour la structure globale d'un engagement.

### Rappels de scope
- Le scope se **négocie et s'écrit avant**, il ne s'improvise pas pendant.
- En cas de doute sur « est-ce que j'ai le droit de faire X ? », la réponse par défaut est **non** : on demande d'abord.
- Un scope peut être élargi, mais seulement par **accord écrit** des deux parties.

## En pratique

**Ce que tu dois produire dans ce chapitre :**

1. **Sélectionner un projet** dans la liste partagée — en vérifiant qu'**aucun auditeur n'y est déjà assigné** (on ne double pas un binôme).
2. **Soumettre ta sélection** via le formulaire (nom + confirmation de l'engagement éthique).
3. **Attendre la validation SWE** — c'est ton feu vert légal. Aucun test avant.
4. **Organiser le kick-off call** avec le développeur, couvrir scope + stack + deadline + rules of engagement.
5. **Rédiger le rapport de kick-off** dans un Google Doc partagé, accessible au développeur et au SWE, et le soumettre.

**Pièges classiques :**

- **Commencer à scanner « pour préparer »** avant la validation : c'est déjà hors-cadre. Patience.
- **Choisir un projet trop gros ou trop vide** : une app avec une vraie surface d'attaque (auth, formulaires, API) est plus formatrice qu'une simple page statique.
- **Kick-off flou** : un scope non écrit = des conflits garantis en phase d'audit. Écris tout, fais valider.
- **Oublier de partager le doc avec le SWE** : le livrable n'est pas seulement le test, c'est la **traçabilité**.
- **Confondre urgence technique et méthode** : ce métier récompense la rigueur documentaire autant que le skill offensif.

**Contraintes Holberton :** le livrable de la tâche 1 est le **lien vers le Google Doc** de rapport de kick-off, déposé dans le champ de soumission du projet. La deadline est fixée d'un commun accord pendant le kick-off (Projet 0).

## Ressources

- [Projet #4030 — Cyber Portfolio Kickstart (intranet Holberton)](https://intranet.hbtn.io/projects/4030)
- [Liste des projets disponibles à auditer (Google Sheets)](https://docs.google.com/spreadsheets/d/1TnlSclc0HNIAwz3is5n6_LGTuKlGiy2hsV8bRK5p9z4)
- [Formulaire de sélection de projet (Google Forms)](https://docs.google.com/forms/d/1GnMCWhAI6kKhqsgdAwHfRW_T2HlUZ6--H9FzdC0zoxk)
- [Zoom](https://zoom.us) · [Google Meet](https://meet.google.com)

**Références fiables complémentaires :**

- [OWASP Web Security Testing Guide (WSTG)](https://owasp.org/www-project-web-security-testing-guide/) — la méthodologie de référence pour tout le cursus.
- [Penetration Testing Execution Standard (PTES)](http://www.pentest-standard.org/) — structure d'un engagement, du pre-engagement au reporting.
- [FIRST — CVSS v3.1 Specification](https://www.first.org/cvss/specification-document) — le scoring de gravité utilisé dès le rapport.
