# Cours — RNCP Preparation Backend : Sécurité, Infrastructure & tests

Ce chapitre de préparation au titre RNCP ne contient pas de tâches de code : c'est un socle de **connaissances à maîtriser pour le rapport écrit et l'entretien technique** face au jury. L'objectif est de savoir **définir** les grandes failles de sécurité, expliquer **d'où elles viennent** et **comment s'en protéger**, connaître les **architectures d'applications web**, et savoir présenter une **stratégie de tests**. Ce cours synthétise les attendus, la méthodologie et les points techniques clés.

## À retenir

### Le contrat du RNCP sur la sécurité
Vous n'avez pas à être expert en cybersécurité. Le jury attend que vous sachiez, pour au moins quelques failles majeures : **la définir**, **expliquer son origine**, **décrire une contre-mesure concrète** que vous avez (ou auriez) mise dans votre projet. Trois sujets sont incontournables : **hashing**, **encryption**, **SQL injection**. Le RNCP 6 exige plus de profondeur que le RNCP 5.

### Hachage vs chiffrement — la distinction qui tombe toujours
C'est la question piège classique. Ne les confondez jamais.

| | Hachage (hashing) | Chiffrement (encryption) |
|---|---|---|
| Réversible ? | **Non** — fonction à sens unique | **Oui** — avec la clé |
| But | Vérifier une intégrité / stocker un mot de passe | Protéger la confidentialité d'une donnée à lire plus tard |
| Exemple | Mot de passe utilisateur en base | Numéro de carte, données personnelles en transit |
| Algorithmes | bcrypt, argon2, SHA-256 | AES (symétrique), RSA (asymétrique) |

Analogie : le **hachage** est un hachoir à viande — on ne remonte jamais au steak. Le **chiffrement** est un coffre-fort — avec la bonne clé, on récupère l'original intact.

Point crucial : **un mot de passe ne se chiffre pas, il se hache** (avec un *salt* aléatoire par utilisateur, via bcrypt ou argon2). Chiffrer un mot de passe est une faute, car quiconque a la clé récupère tous les mots de passe en clair.

### Les failles web à connaître (OWASP Top 10)
- **SQL Injection (SQLi)** : l'attaquant injecte du SQL via un champ non contrôlé (`' OR '1'='1`). Origine : concaténation de l'input utilisateur dans la requête. **Parade : requêtes préparées / paramétrées**, jamais de concaténation, principe de moindre privilège sur le compte SQL.
- **XSS (Cross-Site Scripting)** : injection de JavaScript dans une page (ex. un commentaire contenant `<script>`), exécuté chez les autres visiteurs. **Parade : échapper/encoder toute sortie**, `Content-Security-Policy`, cookies `HttpOnly`.
- **CSRF (Cross-Site Request Forgery)** : un site tiers force le navigateur de la victime, déjà authentifiée, à exécuter une action (virement, changement d'email). **Parade : jeton anti-CSRF** par formulaire, cookies `SameSite`, vérification du header `Origin`.
- **PoLP (Principle of Least Privilege)** : chaque compte / service ne reçoit que les droits strictement nécessaires. Un compte applicatif MySQL n'a pas besoin de `DROP DATABASE`.

### Transport sécurisé : SSL/TLS et HTTPS
**SSL/TLS** est le protocole qui chiffre la communication entre client et serveur. **HTTPS** = HTTP transporté dans une session TLS. Bénéfices : **confidentialité** (données chiffrées), **intégrité** (non modifiées en route) et **authentification** du serveur via un **certificat** signé par une autorité (CA). Sans HTTPS, mots de passe et cookies circulent en clair sur le réseau.

### Architectures d'applications web
- **Application monolithe** : tout le code (UI, logique, accès BDD) dans un seul bloc déployable. Simple à développer et déployer — c'est **naturellement ce que produit un projet perso / prototype**, et c'est parfaitement légitime de le dire au jury.
- **Architecture en couches (n-tier)** : séparation présentation / logique métier / données. Améliore la maintenabilité.
- **Microservices** : l'application est découpée en petits services indépendants qui communiquent par le réseau (API). Scalabilité et déploiement indépendants, au prix d'une complexité opérationnelle (réseau, monitoring).
- **Modèle MVC (Model-View-Controller)** : patron d'organisation du code. Le **Model** (données/BDD), la **View** (affichage), le **Controller** (logique qui relie les deux). Découple l'affichage de la logique.

### Résilience et exploitation
- **Backup de BDD** : sauvegardes régulières (ex. `mysqldump`), testées en restauration — une sauvegarde jamais restaurée n'est pas une sauvegarde.
- **Monitoring** : surveiller disponibilité, erreurs, charge, tentatives d'intrusion pour réagir vite.
- **Ne jamais committer de secrets** (mots de passe, clés API, `.env`) sur GitHub/GitLab. Utiliser variables d'environnement et `.gitignore`.

### Les tests (RNCP 5)
Le jury veut voir une **démarche de test structurée**, pas des essais au hasard :
- **Planifier les scénarios** de test **avant** de tester (cas nominaux + cas d'erreur).
- Types : **tests manuels** (via Postman pour une API), **tests unitaires** (une fonction isolée), **tests d'intégration** (plusieurs composants ensemble).
- **Prendre des captures d'écran** des tests réussis pour les intégrer au rapport RNCP.
> Pour le RNCP 6, le testing est traité dans un projet DevOps dédié — cette partie concerne le RNCP 5.

## Commandes & outils

### Hacher un mot de passe (bcrypt, Python)
```python
import bcrypt

password = b"S3cret!"
# A unique salt is generated and embedded in the hash
hashed = bcrypt.hashpw(password, bcrypt.gensalt())

# Verification later, at login
if bcrypt.checkpw(b"S3cret!", hashed):
    print("Password OK")
```

### Requête paramétrée contre l'injection SQL (Python, MySQL)
```python
# WRONG: string concatenation -> SQL injection
# query = "SELECT * FROM users WHERE name = '" + user_input + "'"

# RIGHT: parameterized query, the driver escapes the value
cursor.execute(
    "SELECT * FROM users WHERE name = %s",
    (user_input,)
)
```

### Principe de moindre privilège en SQL
```sql
-- The app account can only read/write its own data, nothing more
CREATE USER 'app_user'@'localhost' IDENTIFIED BY 'strong_password';
GRANT SELECT, INSERT, UPDATE, DELETE ON app_db.* TO 'app_user'@'localhost';
-- No DROP, no GRANT, no access to other databases
FLUSH PRIVILEGES;
```

### Sauvegarde et restauration MySQL
```bash
# Backup a database to a dated SQL dump
mysqldump -u root -p app_db > backup_$(date +%F).sql

# Restore it
mysql -u root -p app_db < backup_2026-08-21.sql
```

### Générer un certificat de test et servir en HTTPS (dev)
```bash
# Self-signed certificate for local testing only
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes
```

### Tester une API en ligne de commande
```bash
# Send a POST request and inspect the response (manual test)
curl -i -X POST https://localhost/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"a@b.com","password":"S3cret!"}'
```

## Règles & style

Ce chapitre n'impose pas de linter (pas de code à rendre), mais les **bonnes pratiques de sécurité** attendues à l'oral font office de « règles » :

- **Mots de passe** : toujours **hachés + salés** (bcrypt/argon2), jamais chiffrés ni en clair.
- **Base de données** : **requêtes paramétrées** systématiques, compte applicatif à privilèges minimaux (PoLP).
- **Sorties HTML** : toujours **échappées** pour bloquer le XSS ; `Content-Security-Policy` activée.
- **Formulaires** : **jetons anti-CSRF** et cookies `SameSite` / `HttpOnly`.
- **Transport** : **HTTPS partout**, pas de HTTP en production.
- **Secrets** : hors du dépôt Git (`.env` + `.gitignore`), injectés par variables d'environnement.
- **Sauvegardes** : régulières, automatisées, et **testées en restauration**.
- **Tests** : scénarios planifiés à l'avance, preuves (captures) archivées dans le rapport.

Pour auditer un projet réel, des outils gratuits existent : **OWASP ZAP** (scanner de vulnérabilités web), `npm audit` / `pip-audit` (dépendances vulnérables), `bandit` (analyse statique Python).

## En pratique

- **Pour le rapport RNCP** : consacrez une section à la sécurité. Pour chaque faille que vous citez, donnez le triptyque **définition → origine → contre-mesure appliquée dans votre projet**. C'est ce que le jury note.
- **Pour l'entretien** : préparez-vous à la question « différence entre hachage et chiffrement » et « comment protégez-vous contre les injections SQL ». Ayez un exemple concret tiré de VOTRE projet.
- **Piège classique** : dire « je chiffre les mots de passe ». Non — on les **hache**. Cette erreur décrédibilise immédiatement.
- **Piège classique** : ne pas savoir justifier son architecture. Assumez le **monolithe** pour un prototype, et sachez expliquer quand des microservices deviendraient pertinents (scalabilité, équipes séparées).
- **Assets à préparer** : captures des tests (Postman, tests unitaires), schéma d'architecture de l'application, et la liste des mesures de sécurité mises en place.
- **Ne partagez jamais** de données de configuration sensibles sur un dépôt public — c'est un motif d'inquiétude pour le jury.

## Ressources

Infrastructure et architecture :
- [Architecture en couches (Wikipedia)](https://fr.wikipedia.org/wiki/Architecture_en_couches)
- [Qu'est-ce qu'une application multi-couches (YouTube)](https://www.youtube.com/watch?v=L3A1KRJMZBA&ab_channel=NicoDevelop)
- [Modèle-vue-contrôleur (Wikipedia)](https://fr.wikipedia.org/wiki/Mod%C3%A8le-vue-contr%C3%B4leur)
- [Qu'est-ce que l'architecture MVC (YouTube)](https://www.youtube.com/watch?v=gs-61l4Z32M&t=68s&ab_channel=BandedeCodeurs)
- [Application monolithe (Wikipedia)](https://fr.wikipedia.org/wiki/Application_monolithe)
- [Comprendre les microservices en 6 minutes (YouTube)](https://www.youtube.com/watch?v=ucHwp1jUS2w&ab_channel=Cookieconnect%C3%A9)

Sécurité :
- [Présentation — Le Hachage](https://docs.google.com/presentation/d/180EQkmZEUl8h9JVCrfan2H4YjV6dgdJID0W-DQ9glVI/edit?usp=sharing)
- [Présentation — Le chiffrement](https://docs.google.com/presentation/d/1S8siHZShpQngljso8Ze1CfuPri4xUeGAbqXJtaZi4BQ/edit?usp=sharing)
- [Présentation — Scalabilité](https://docs.google.com/presentation/d/1lCc5H3ekJ4D0sZLag0Thg6-FFmcLuhRWYFfBadgd1Fg/edit?usp=sharing)
- [PoLP — Principe de moindre privilège (Wikipedia)](https://fr.wikipedia.org/wiki/Principe_de_moindre_privil%C3%A8ge)
- [Playlist — Injections SQL, CSRF, XSS (YouTube)](https://www.youtube.com/playlist?list=PLjwdMgw5TTLX78SfXDcVIV-O-RGdfx7ld&cbrd=1&ucbcb=1)
- [SSL et HTTPS (Cloudflare)](https://www.cloudflare.com/fr-fr/learning/ssl/what-is-ssl/)
- [Injections SQL : principes, impacts, bonnes pratiques (Vaadata)](https://www.vaadata.com/blog/fr/injections-sql-principes-impacts-exploitations-bonnes-pratiques-securite/)
- [Les failles CSRF en 5 minutes (YouTube)](https://www.youtube.com/watch?v=UxmXhnrYv8k&ab_channel=Hack%26DevavecR%C3%A9mi)
- [Les failles XSS en 5 minutes (YouTube)](https://www.youtube.com/watch?v=SzWtrFUflQU&ab_channel=Hack%26DevavecR%C3%A9mi)
- [Sauvegarder ses bases avec mysqldump (YouTube)](https://www.youtube.com/watch?v=O5GADAyuOPo&ab_channel=Grafikart.fr)
- [OWASP Top Ten](https://owasp.org/www-project-top-ten/)

Tests :
- [Tests d'intégration (Yogosha)](https://yogosha.com/fr/blog/test-integration/)
- [Tester son API avec Postman (YouTube)](https://www.youtube.com/watch?v=wPsdU4tWuy4&t=66s&ab_channel=AKDEV)

Références complémentaires fiables :
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) — fiches pratiques par thème (Auth, SQLi, XSS…).
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) — comment stocker un mot de passe correctement.
- [MDN — HTTPS et sécurité web](https://developer.mozilla.org/fr/docs/Web/Security)
