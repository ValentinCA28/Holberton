# Cours — Retesting & Final Validation

C'est le **dernier chapitre du cursus de pentesting** et la phase qui clôt tout engagement professionnel. Après avoir trouvé (03) puis corrigé (04) les vulnérabilités, on **revérifie** que chaque correctif tient réellement, on met à jour l'état de chaque finding, et on produit le **rapport final** — le seul livrable que le client garde. Un audit sans retest ni rapport propre n'a aucune valeur professionnelle : la maturité d'un pentester junior se mesure ici, à sa capacité à **conclure proprement**.

## À retenir

### Pourquoi retester ?
Corriger n'est pas prouver. Le **retesting** (ou *remediation testing*) consiste à **rejouer chaque PoC** du chapitre 03 sur la version corrigée pour vérifier :
1. que la vulnérabilité **ne se reproduit plus** (le fix fonctionne) ;
2. qu'aucune **régression** ni **nouvelle faille** n'a été introduite par le correctif.

Un correctif mal fait est fréquent : il bloque le payload exact testé mais pas ses variantes. Le retest les couvre.

### Les statuts de findings
Chaque finding reçoit un statut final, cœur du rapport :

| Statut | Signification |
|---|---|
| **Fixed / Resolved** | Le PoC échoue, cause racine supprimée, pas de régression |
| **Partially fixed** | Le cas testé est bloqué mais une variante passe encore |
| **Not fixed / Reopened** | Le PoC fonctionne toujours |
| **Risk accepted** | Le client assume le risque en connaissance de cause (décision documentée) |
| **Not applicable** | Faux positif confirmé, ou fonctionnalité retirée |

Le retest **transforme** les statuts issus du chapitre 04 en un verdict vérifié : « corrigé selon le dev » devient « corrigé et **prouvé** par l'auditeur ».

### La régression de sécurité
Un correctif peut en casser un autre, ou rouvrir une faille déjà fermée. La **validation finale** est donc un **retest complet et ciblé** : on rejoue tous les PoC critiques, pas seulement ceux qu'on vient de corriger. C'est aussi l'occasion d'une passe rapide sur les zones touchées par les commits de remédiation.

### Le rapport de pentest — le livrable
C'est l'artefact final. Structure standard de l'industrie :
1. **Executive Summary** — 1 page, sans jargon, pour un décideur : combien de failles, quelle criticité, quel niveau de risque global, est-ce corrigé.
2. **Scope & méthodologie** — cible, périmètre autorisé, dates, standards suivis (OWASP WSTG/Top 10), outils.
3. **Findings détaillés** — un par vulnérabilité : catégorie OWASP, sévérité **CVSS**, description, **étapes de reproduction**, preuve (captures), impact, **remédiation**, et **statut de retest**.
4. **Synthèse de remédiation** — tableau récapitulatif avant/après (statut initial → statut final).
5. **Annexes** — logs, requêtes brutes, outils et versions.

Un bon rapport s'adresse à **deux publics** : le management (executive summary) et les développeurs (findings techniques reproductibles).

### La divulgation responsable, jusqu'au bout
Le rapport contient des informations sensibles (comment attaquer le système). Il se transmet de façon **confidentielle** au seul client autorisé, jamais publié. Après remise, l'auditeur **détruit ou sécurise** les données collectées (identifiants, dumps de preuve). C'est l'engagement éthique du chapitre 01, tenu jusqu'à la clôture.

### Le cycle complet, bouclé
```
Kick-off (01) → Recon (02) → Audit OWASP (03) → Remédiation (04) → Retest + Rapport (05)
```
Le retest **boucle** sur l'audit : mêmes techniques, mêmes payloads, mais cette fois pour **prouver l'absence** de la faille. La boucle peut se répéter (retest → nouveaux correctifs → retest) jusqu'à ce que tous les findings critiques soient `Fixed`.

## Commandes & outils

> Toujours dans le scope autorisé, comme depuis le chapitre 01.

### Rejouer un PoC — reproductibilité
On réutilise **exactement** la requête qui prouvait la faille au chapitre 03. Si elle échoue désormais, le correctif tient.

```bash
# Retest d'un IDOR : la requête qui exposait la facture d'autrui doit renvoyer 403 maintenant
curl -s -o /dev/null -w "%{http_code}\n" \
  -H "Cookie: session=USER_A_TOKEN" https://TARGET_IN_SCOPE/api/invoice/1041
# Attendu : 403 (avant : 200)
```

```bash
# Retest d'une SQLi : le payload booléen ne doit plus modifier la réponse
sqlmap -u "https://TARGET_IN_SCOPE/item?id=1" -p id --batch --level=2
# Attendu : "parameter does not seem to be injectable"
```

### Retester les en-têtes de sécurité corrigés
```bash
curl -sI https://TARGET_IN_SCOPE | grep -iE 'strict-transport-security|content-security-policy|x-frame-options'
# Attendu : les en-têtes ajoutés au chapitre 04 sont présents
```

### Tester les variantes (fix partiel ?)
```bash
# Le filtre XSS bloque <script> ? Vérifier qu'il bloque aussi les gestionnaires d'événements
# Payloads de preuve inoffensifs, dans le scope uniquement
#   <img src=x onerror=alert(1)>
#   <svg onload=alert(1)>
```

### Journaliser le retest
```bash
# Un log horodaté par retest : traçabilité pour le rapport final
echo "$(date -u +%FT%TZ) F-012 IDOR retest -> 403 FIXED" >> retest-log.txt
```

### Générer/mettre en forme le rapport
Le rapport se rédige en Markdown (versionnable) puis s'exporte souvent en PDF. Des gabarits existent :
```bash
# Exemple : convertir le rapport Markdown en PDF (si pandoc disponible)
pandoc report.md -o report.pdf
```

## Règles & style (méthodologie de clôture, rapport & éthique)

Pas de linter : le standard, c'est la **qualité et la reproductibilité du rapport**.

- **Chaque finding doit avoir un statut de retest final** — aucun finding ne reste sans verdict vérifié.
- **Rejouer le PoC exact** avant de déclarer `Fixed` : un correctif se prouve, il ne se croit pas sur parole.
- **Étapes de reproduction impérative** : un dev doit pouvoir rejouer chaque test sans vous. Requête + réponse + capture.
- **Deux niveaux de lecture** : executive summary sans jargon **et** détails techniques. Ne pas mélanger.
- **Sévérité cohérente** : réutiliser le CVSS du chapitre 03, l'ajuster si le contexte a changé.
- **Confidentialité du livrable** : diffusion restreinte au client, pas de publication, nettoyage des données sensibles après remise.
- **Honnêteté** : un fix partiel se déclare `Partially fixed`, pas `Fixed`. Un faux positif se déclare et se justifie. La crédibilité de l'auditeur en dépend.
- **Versionner le rapport** : un rapport = une version datée ; le retest peut produire une v2.

## En pratique

- **Ne jamais marquer `Fixed` sans avoir rejoué le test** — c'est l'erreur n°1 des débutants.
- **Retester large** : un correctif peut rouvrir une autre faille ; rejouer aussi les findings critiques voisins.
- **Soigner l'executive summary** : c'est la seule page que beaucoup liront. Claire, chiffrée, sans jargon.
- **Masquer les données personnelles** dans les captures du rapport (RGPD).
- **Boucler si nécessaire** : s'il reste des `Not fixed` critiques, renvoyer au dev et re-retester. Le cursus se conclut quand le risque résiduel est maîtrisé et documenté.
- **Valeur portfolio** : ce rapport final est un livrable concret à montrer en entretien — le rendre professionnel, anonymisé si besoin, sert directement votre employabilité.
- **Cohérence avec l'éthique du chapitre 01** : autorisation, scope, confidentialité — le fil rouge de tout le cursus se referme ici.

## Ressources

- [OWASP Web Security Testing Guide — Reporting](https://owasp.org/www-project-web-security-testing-guide/)
- [PTES — Penetration Testing Execution Standard (Reporting)](http://www.pentest-standard.org/index.php/Reporting)
- [OWASP Risk Rating Methodology](https://owasp.org/www-community/OWASP_Risk_Rating_Methodology)
- [CVSS 3.1 Calculator (FIRST)](https://www.first.org/cvss/calculator/3.1)
- [NIST SP 800-115 — Technical Guide to Information Security Testing](https://csrc.nist.gov/publications/detail/sp/800-115/final)
- [Exemples de rapports de pentest (public report templates)](https://github.com/juliocesarfort/public-pentesting-reports)
