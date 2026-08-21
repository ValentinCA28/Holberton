# Cours — OWASP Audit

Après la reconnaissance (chapitre 02), on passe à la **phase offensive contrôlée** : chercher, prouver et documenter les vulnérabilités de l'application cible. Ce chapitre s'appuie sur le référentiel de l'industrie — l'**OWASP Top 10** et l'**OWASP Web Security Testing Guide (WSTG)** — pour mener un audit **méthodique, reproductible et éthique**. L'objectif n'est pas de « hacker » au hasard, mais de tester chaque catégorie de risque de façon systématique et de produire des **findings exploitables** par une équipe de dev.

## À retenir

### Qu'est-ce que l'OWASP ?
L'**OWASP** (Open Worldwide Application Security Project) est une fondation à but non lucratif qui publie des standards ouverts sur la sécurité applicative. Deux livrables sont centraux pour cet audit :
- **OWASP Top 10** : le classement des 10 catégories de risques web les plus critiques, mis à jour périodiquement. C'est une **liste de sensibilisation**, pas une checklist complète.
- **OWASP WSTG** : le *Web Security Testing Guide*, un manuel détaillé de tests concrets, avec un identifiant par test (ex. `WSTG-INPV-05` pour l'injection SQL). C'est **la vraie checklist** de l'auditeur.

### L'OWASP Top 10 (édition 2021)
À connaître par cœur pour l'entretien comme pour l'audit :

| Rang | Catégorie | En clair |
|---|---|---|
| A01 | **Broken Access Control** | Un utilisateur accède à des ressources/actions qui ne lui sont pas destinées (IDOR, élévation de privilèges) |
| A02 | **Cryptographic Failures** | Données sensibles mal ou non chiffrées (HTTP en clair, hash faibles, secrets exposés) |
| A03 | **Injection** | Des données non fiables interprétées comme du code (SQLi, XSS, command injection) |
| A04 | **Insecure Design** | Défaut de conception, absence de contrôle prévu dès l'architecture |
| A05 | **Security Misconfiguration** | Config par défaut, services inutiles, en-têtes manquants, verbosité des erreurs |
| A06 | **Vulnerable & Outdated Components** | Librairies/frameworks obsolètes avec CVE connues |
| A07 | **Identification & Authentication Failures** | Auth faible : brute force possible, sessions mal gérées, mots de passe faibles |
| A08 | **Software & Data Integrity Failures** | Mises à jour non signées, désérialisation non sûre, CI/CD compromise |
| A09 | **Security Logging & Monitoring Failures** | Pas de logs, pas de détection d'intrusion |
| A10 | **Server-Side Request Forgery (SSRF)** | Le serveur est forcé de requêter une ressource interne choisie par l'attaquant |

### Les trois catégories d'injection à maîtriser
- **SQL Injection (SQLi)** : une entrée utilisateur non filtrée modifie la requête SQL. Test canonique : injecter `'` dans un champ et observer une erreur SQL, puis prouver l'exploitation avec un payload booléen (`' OR '1'='1`) ou temporel (`' OR SLEEP(5)-- `). La cause racine est **toujours** la concaténation de chaînes au lieu de requêtes paramétrées.
- **Cross-Site Scripting (XSS)** : du JavaScript injecté s'exécute dans le navigateur d'autres utilisateurs. Trois formes : **reflected** (payload dans l'URL, renvoyé immédiatement), **stored** (payload persisté en base, servi à tous), **DOM-based** (manipulation côté client). Preuve minimale et non destructive : `<script>alert(1)</script>` ou, plus sûr, injecter une balise inerte qui prouve le rendu HTML.
- **Command Injection** : une entrée est passée à un shell système (`ping`, `system()`). Test : `; id` ou `| whoami` selon le contexte.

### Broken Access Control : l'IDOR
Le test le plus rentable d'un audit. **IDOR** (*Insecure Direct Object Reference*) : on change un identifiant dans l'URL ou le corps d'une requête (`/api/invoice/1042` → `/api/invoice/1041`) et on accède aux données d'un autre utilisateur. À tester systématiquement sur tout endpoint qui expose un `id`. Vérifier aussi l'accès **vertical** : un compte standard peut-il atteindre `/admin` ?

### La démarche de test
Un audit sérieux n'est pas une suite de scans automatiques. Le cycle pour chaque vulnérabilité potentielle :
1. **Identifier** un point d'entrée (paramètre, formulaire, header, cookie) — issu de la recon.
2. **Émettre une hypothèse** (ce paramètre est-il injecté dans une requête SQL ?).
3. **Tester** avec un payload minimal et réversible.
4. **Confirmer** l'exploitation (Proof of Concept) sans causer de dommage.
5. **Documenter** : requête, réponse, capture, sévérité.

### Sévérité : CVSS
Chaque finding se note avec le **CVSS** (*Common Vulnerability Scoring System*), score de 0 à 10 basé sur des métriques (vecteur d'attaque, complexité, privilèges requis, impact CIA). Cela donne une échelle partagée : `Critical` (9.0–10), `High` (7.0–8.9), `Medium` (4.0–6.9), `Low` (0.1–3.9). L'auditeur priorise ce que l'équipe dev doit corriger d'abord (utilisé au chapitre 04).

### Manuel d'abord, automatique ensuite
Les scanners (ZAP, Nikto) trouvent le « bas de l'arbre » et beaucoup de **faux positifs**. La vraie valeur d'un pentester junior est la **validation manuelle** : un scanner signale une SQLi *possible* ; c'est vous qui la **prouvez** avec un PoC. Ne jamais recopier un rapport de scanner tel quel dans le livrable.

## Commandes & outils

> Rappel absolu : ces techniques ne s'exécutent **que sur la cible autorisée et dans le scope** défini au kick-off (chapitre 01). Un test hors périmètre est une infraction.

### Burp Suite / OWASP ZAP — le proxy d'interception
L'outil central de l'audit web. Il se place entre le navigateur et le serveur pour **intercepter, modifier et rejouer** chaque requête.
- **Proxy** : capturer une requête, la modifier à la volée (changer un `id`, un paramètre).
- **Repeater** (Burp) : rejouer une requête modifiée autant de fois qu'on veut — cœur du test manuel.
- **Intruder / Fuzzer** : automatiser l'envoi de nombreux payloads sur un même paramètre.
- ZAP est l'équivalent **open source et gratuit**, soutenu par l'OWASP — à privilégier dans un cadre pédagogique.

```bash
# Lancer un scan passif + spider avec ZAP en ligne de commande (baseline)
zap.sh -cmd -quickurl https://TARGET_IN_SCOPE -quickout /tmp/zap-report.html
```

### sqlmap — automatiser la preuve d'une injection SQL
À utiliser **après** avoir suspecté manuellement une SQLi, pour confirmer et cartographier.

```bash
# Tester un paramètre GET précis, sans jamais dépasser l'énumération (pas de dump massif)
sqlmap -u "https://TARGET_IN_SCOPE/item?id=1" -p id --batch --technique=B --level=2
# --dbs : lister les bases (preuve d'accès) — s'arrêter là, ne pas exfiltrer de données réelles
```

### nikto — scan de configuration serveur
```bash
# Repère fichiers obsolètes, en-têtes de sécurité manquants, méthodes HTTP dangereuses
nikto -h https://TARGET_IN_SCOPE -o nikto.txt
```

### curl — tester un finding à la main (reproductibilité)
```bash
# Prouver un IDOR : accéder à la ressource d'un autre utilisateur avec SON cookie de session
curl -s -H "Cookie: session=USER_A_TOKEN" https://TARGET_IN_SCOPE/api/invoice/1041 | head
# Vérifier les en-têtes de sécurité (finding A05 si absents)
curl -sI https://TARGET_IN_SCOPE | grep -iE 'content-security-policy|strict-transport|x-frame'
```

### nuclei — détection à base de templates
```bash
# Scan par signatures communautaires (CVE, misconfigs). Beaucoup de bruit : trier ensuite.
nuclei -u https://TARGET_IN_SCOPE -severity medium,high,critical
```

## Règles & style (méthodologie OWASP, outils, scope & éthique)

Il n'y a pas de linter ici : le « standard de qualité » est **méthodologique**, et c'est lui que le jury et un employeur évaluent.

- **Suivre le WSTG** : structurer l'audit par catégorie (INPV pour l'injection, ATHN pour l'auth, ACVT pour l'access control…) et **cocher chaque test**. Un audit qui ne couvre qu'une catégorie n'est pas un audit.
- **Un finding = une fiche standardisée** : titre, catégorie OWASP, sévérité CVSS, endpoint affecté, **étapes de reproduction** (requête + réponse), **preuve** (capture/PoC), et **remédiation recommandée**. Sans étapes de repro, un finding n'est pas actionnable.
- **PoC non destructif** : prouver la faille sans supprimer de données, sans DoS, sans exfiltrer de données personnelles réelles. On démontre l'accès, on ne l'exploite pas à fond.
- **Traçabilité** : garder un journal horodaté de chaque test (quelle requête, à quelle heure) — utile en cas de contestation et indispensable au retesting (chapitre 05).
- **Scope, encore** : chaque outil ci-dessus doit pointer une cible **explicitement autorisée**. Le fuzzing agressif et les scans bruyants se font aux horaires convenus.
- **Zéro faux positif dans le livrable** : tout ce qui est rapporté doit avoir été **reproduit manuellement**.

## En pratique

- **Ordre de bataille** : commencer par les catégories à fort ratio impact/effort — Access Control (IDOR) et Injection — avant les misconfigs.
- **Piège du scanner** : ne jamais livrer un export ZAP/Nikto brut. Trier, valider, supprimer les faux positifs.
- **Nommer les fichiers proprement** : un dossier par cible, un fichier de findings versionné (`findings.md`), des captures numérotées. Cette rigueur sert directement au rapport final.
- **XSS sans casse** : préférer un payload de preuve inoffensif (afficher `document.domain`) plutôt qu'un script qui altère la page pour de vrais utilisateurs.
- **Anticiper le chapitre 04** : pour chaque finding, noter **dès maintenant** la remédiation. Vous en aurez besoin immédiatement.
- **Attention aux données personnelles** : si l'audit expose des données réelles (RGPD), les masquer dans les captures du rapport.

## Ressources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Web Security Testing Guide (WSTG)](https://owasp.org/www-project-web-security-testing-guide/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [OWASP ZAP](https://www.zaproxy.org/)
- [PortSwigger Web Security Academy (gratuit, labs)](https://portswigger.net/web-security)
- [Calculateur CVSS 3.1 (FIRST)](https://www.first.org/cvss/calculator/3.1)
- [sqlmap — documentation](https://github.com/sqlmapproject/sqlmap/wiki)
