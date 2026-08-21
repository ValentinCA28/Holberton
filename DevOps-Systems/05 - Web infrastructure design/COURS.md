# Cours — Web infrastructure design

Ce chapitre est un exercice de **conception au tableau blanc** (whiteboarding). Pas de code : il s'agit de savoir **dessiner** et **expliquer** une infrastructure web, de la plus simple (un seul serveur LAMP) à la plus robuste (distribuée, sécurisée, monitorée, scalée). L'enjeu est de comprendre le **rôle de chaque composant**, les **points de défaillance** et la **redondance**.

## À retenir

### Les acronymes à connaître

| Acronyme | Signification | Idée clé |
|---|---|---|
| **LAMP** | Linux, Apache/Nginx, MySQL, PHP/Python | La pile web classique tout-en-un |
| **SPOF** | Single Point Of Failure | Un composant unique dont la panne casse **tout** le service |
| **QPS** | Queries Per Second | Mesure de charge : requêtes traitées par seconde |

### Les briques d'une infra web

- **Serveur** : une machine (physique ou virtuelle) qui exécute des logiciels et répond à des requêtes. Il a une **IP**.
- **Nom de domaine** : un nom lisible (`foobar.com`) qui, via le DNS, pointe vers une **IP**. Il évite de retenir des adresses numériques.
- **Enregistrement DNS** : dans `www.foobar.com`, `www` est un **enregistrement de type A** (ou CNAME) — un A fait pointer un nom directement vers une **adresse IPv4** (ici `8.8.8.8`).
- **Serveur web (Nginx)** : reçoit les requêtes HTTP, sert le **contenu statique** (HTML, CSS, images) et **transmet** les requêtes dynamiques au serveur d'application.
- **Serveur d'application** : exécute la **logique métier** (ton code : Python, PHP…) et génère les pages dynamiques.
- **Base de données (MySQL)** : stocke et restitue les **données** (utilisateurs, articles…).
- **Protocole de communication** : le serveur parle au navigateur de l'utilisateur en **HTTP/HTTPS**, transporté par **TCP/IP**.

### Tâche 0 — Simple web stack (1 serveur)

Un utilisateur tape `www.foobar.com` → le DNS résout vers `8.8.8.8` → la requête HTTP arrive sur l'unique serveur qui contient Nginx + app server + code + MySQL. Nginx sert le statique ou passe la main à l'app server, qui interroge MySQL au besoin, puis la réponse repart vers l'utilisateur.

**Les 3 problèmes de cette infra minimale (à savoir expliquer) :**

1. **SPOF** : un seul serveur. S'il tombe, tout tombe.
2. **Downtime en maintenance** : déployer du code ou redémarrer Nginx coupe le service.
3. **Ne scale pas** : un pic de trafic sature la machine unique, pas moyen de répartir.

### Tâche 1 — Distributed web infrastructure (3 serveurs)

On ajoute un **load balancer HAProxy** devant **deux serveurs** (chacun : Nginx + app + code + MySQL).

- **Pourquoi le load balancer ?** Répartir le trafic sur plusieurs serveurs → plus de capacité, et si un serveur tombe, l'autre encaisse.
- **Algorithme de distribution** : typiquement **Round Robin** (chaque serveur à tour de rôle) ou *least connections*. Round Robin envoie la requête N au serveur (N mod nombre_de_serveurs).
- **Active-Active vs Active-Passive** :
  - *Active-Active* : **tous** les serveurs traitent du trafic simultanément → plus de débit.
  - *Active-Passive* : un serveur actif, l'autre en **attente** (standby), il prend le relais seulement si l'actif tombe. Un LB qui distribue vers les deux implique de l'**Active-Active**.
- **Cluster MySQL Primary-Replica (Master-Slave)** :
  - Le **Primary** accepte les **écritures** (INSERT/UPDATE/DELETE) et réplique ses changements vers les Replicas.
  - Les **Replicas** ne font que des **lectures** (SELECT). Ils reçoivent une copie asynchrone du Primary.
  - **Du point de vue de l'application** : l'app **écrit sur le Primary** et peut **lire sur les Replicas** (déchargement des lectures). L'application ne modifie jamais directement un Replica.

**Problèmes restants (à expliquer) :**
- **SPOF** : le load balancer devient à son tour un point unique ; le Primary MySQL aussi (seul à écrire).
- **Sécurité** : pas de firewall, pas de HTTPS (trafic en clair).
- **Pas de monitoring** : aucune visibilité sur l'état/charge.

### Tâche 2 — Secured and monitored (sécurisée + monitorée)

On ajoute **3 firewalls**, **1 certificat SSL** (HTTPS) et **3 clients de monitoring**.

- **Firewalls** : filtrent le trafic entrant/sortant, n'autorisent que les ports nécessaires. Ils protègent chaque serveur des accès non désirés.
- **HTTPS/SSL** : chiffre le trafic entre l'utilisateur et le serveur → confidentialité et intégrité (personne ne peut lire ni altérer les données en transit). Indispensable pour mots de passe, données perso.
- **Monitoring** : surveille l'infra (disponibilité, erreurs, charge). L'outil **collecte les données via un agent** (data collector) installé sur chaque serveur, qui pousse métriques et logs vers le service (Sumologic, Prometheus…).
- **Monitorer le QPS du serveur web** : configurer l'agent pour lire les **logs Nginx** (chaque requête y est journalisée) et compter les requêtes par seconde ; on expose alors une métrique QPS.

**Problèmes à expliquer :**
- **Terminer le SSL au niveau du load balancer** : le trafic redevient **en clair** entre le LB et les serveurs internes → pas vraiment end-to-end encrypted.
- **Un seul MySQL acceptant les écritures** : le Primary reste un **SPOF pour les écritures** ; s'il tombe, plus d'écriture possible.
- **Serveurs identiques (web + app + DB sur chaque)** : couplage fort, difficile à scaler indépendamment, et une charge DB impacte le web sur la même machine.

### Tâche 3 — Scale up (séparation des composants)

On **découple** : chaque composant sur son propre serveur (web / application / base de données séparés), et on ajoute un **deuxième load balancer** configuré en **cluster** avec le premier (pour supprimer le SPOF du LB).

- **Pourquoi séparer web / app / DB ?** Chacun peut être **scalé et maintenu indépendamment** ; on dimensionne selon le besoin (plus de serveurs web si le front sature, plus de replicas si les lectures explosent).
- **Pourquoi un 2ᵉ load balancer en cluster ?** Redondance : si un LB tombe, l'autre prend le relais (via un mécanisme type keepalived/VRRP en Active-Passive). Fin du SPOF côté répartition.

### La redondance système

Principe transversal du chapitre : **éliminer les SPOF** en **dupliquant** chaque composant critique. Un système redondant continue de fonctionner malgré la panne d'un élément. C'est le cœur de la **haute disponibilité** (HA).

## Commandes & outils

Ce projet ne contient **aucun code ni script** — il s'agit de diagrammes et d'explications orales. Les « outils » sont donc conceptuels et de dessin :

- **HAProxy** — load balancer/proxy TCP-HTTP open source, très répandu.
- **Nginx** — serveur web et reverse proxy.
- **MySQL** — SGBD relationnel, ici en cluster Primary-Replica.
- **Sumologic / Prometheus / Datadog** — solutions de monitoring avec agents collecteurs.
- **Gliffy / draw.io / Excalidraw** — outils de diagramme pour whiteboarder proprement.

## Règles & style (linter)

**Pas de linter de code** ici (aucun script à valider). Les « bonnes pratiques » du domaine sont ce qui est évalué manuellement :

- **Schéma clair et lisible** : chaque composant nommé, les flux (flèches) explicites, le sens de la requête indiqué depuis l'utilisateur.
- **Terminologie correcte** : dire « serveur web » pour Nginx, « serveur d'application » pour la couche code, « load balancer » pour HAProxy — ne pas mélanger.
- **Whiteboarding** : tu devras redessiner l'infra **devant un mentor, sans notes ni ordinateur**, en 30 minutes. Entraîne-toi à dessiner de mémoire et à expliquer chaque brique.
- **Répondre à ce qui est demandé** : le README insiste — reste dans le périmètre, n'ajoute pas de détails non demandés (comme en entretien technique, la verbosité peut jouer contre toi).
- **Tout en anglais** (schémas et explications).
- Livraison : capture/screenshot du diagramme uploadée sur un hébergeur d'images (imgur…), lien inséré dans le fichier réponse poussé sur GitHub.

## En pratique

- Pour **chaque tâche**, produis un diagramme puis un fichier réponse (`0-simple_web_stack`, etc.) contenant le lien vers ton screenshot.
- Prépare une **explication verbale** de chaque composant : « à quoi il sert, pourquoi je l'ajoute ».
- Sache pointer les **SPOF** de chaque architecture et la façon de les lever à l'étape suivante — c'est le fil rouge de la progression 0 → 3.
- Pièges classiques :
  - Confondre **serveur web** (Nginx, sert le statique/route) et **serveur d'application** (exécute le code).
  - Dire qu'un load balancer supprime tous les SPOF : **non**, il en devient un lui-même tant qu'il n'est pas en cluster.
  - Oublier que **seul le Primary MySQL écrit** ; les Replicas sont en lecture seule.
  - Oublier le problème du **SSL terminé au LB** (trafic interne en clair).

## Ressources

- [LAMP stack (Wikipedia)](https://en.wikipedia.org/wiki/LAMP_%28software_bundle%29)
- [Qu'est-ce qu'une base de données (TechTarget)](https://www.techtarget.com/searchdatamanagement/definition/database)
- [Web server vs app server (vidéo IBM)](https://www.youtube.com/watch?v=S97eKyv2b9M)
- [Types d'enregistrements DNS (IBM)](https://www.ibm.com/think/topics/dns-server)
- [Single point of failure (Wikipedia)](https://en.wikipedia.org/wiki/Single_point_of_failure)
- [High availability cluster active-active/active-passive (Oracle)](https://docs.oracle.com/cd/E17904_01/core.1111/e10106/intro.htm)
- [HTTP vs HTTPS (Sectigo)](https://www.sectigo.com/blog/http-vs-https) · [Qu'est-ce qu'un firewall (Webopedia)](https://www.webopedia.com/definitions/firewall/)
- [Documentation HAProxy](https://www.haproxy.org/) · [MySQL Replication (doc officielle)](https://dev.mysql.com/doc/refman/8.0/en/replication.html)
