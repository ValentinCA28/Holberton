# Cours — What happens when you type google.com in your browser and press Enter

Cette question est un **classique d'entretien** pour évaluer la compréhension globale de la stack web. Le livrable est un **billet de blog** (Medium/LinkedIn) + un **schéma**. Ce cours détaille tout le voyage d'une requête, de la frappe de `https://www.google.com` jusqu'à l'affichage de la page, en couvrant les huit points imposés : DNS, TCP/IP, firewall, HTTPS/SSL, load balancer, web server, application server, database.

## À retenir

### Vue d'ensemble : le voyage d'une requête

```
1. Tu tapes https://www.google.com et Entrée
2. DNS  : le nom -> une adresse IP
3. TCP/IP : établissement de la connexion (handshake) vers l'IP:443
4. Firewall : le trafic doit franchir les pare-feux
5. HTTPS/SSL : négociation TLS, tout est chiffré
6. Load balancer : la requête est répartie vers un serveur disponible
7. Web server (Nginx/Apache) : reçoit et sert / route la requête
8. Application server : génère la page dynamique (logique métier)
9. Database : l'app y lit/écrit les données nécessaires
10. La réponse HTTP remonte le chemin inverse, le navigateur rend la page
```

### 1. La résolution DNS

Le navigateur a besoin de l'**adresse IP** derrière `www.google.com` : les machines ne routent pas des noms, mais des IP. Le **DNS** (*Domain Name System*) est l'annuaire mondial qui traduit noms → IP. La résolution suit une cascade de caches, puis une hiérarchie de serveurs :

1. **Cache navigateur**, puis **cache OS**, puis fichier **`/etc/hosts`**.
2. Sinon, requête au **resolver** (souvent celui du FAI).
3. Le resolver interroge un **serveur racine** (`.`), qui renvoie vers le **TLD** (`.com`).
4. Le serveur TLD renvoie vers le **serveur de noms autoritaire** de `google.com`.
5. Celui-ci renvoie l'**enregistrement A** (IPv4) ou **AAAA** (IPv6) de `www`.

Le résultat est mis en cache selon son **TTL**. Types d'enregistrements utiles : **A/AAAA** (nom → IP), **CNAME** (alias), **MX** (mail), **NS** (serveurs de noms).

### 2. TCP/IP : établir la connexion

Une fois l'IP connue, le navigateur ouvre une connexion **TCP** vers `IP:443` (443 = HTTPS). **TCP** garantit une livraison **fiable et ordonnée** ; **IP** assure le **routage** des paquets à travers les réseaux (couches 4 et 3 du modèle OSI). La connexion s'ouvre par le **three-way handshake** :

```
Client  --- SYN --->      Serveur
Client  <-- SYN-ACK --    Serveur
Client  --- ACK --->      Serveur   (connexion établie)
```

Les paquets IP transitent de routeur en routeur (LAN → FAI → backbone → datacenter Google) jusqu'à destination.

### 3. Le firewall

Avant d'atteindre le serveur, le trafic franchit un ou plusieurs **firewalls** (pare-feux). Un firewall **filtre** les paquets selon des règles : il n'autorise que les ports/protocoles légitimes (ex : 443 entrant) et bloque le reste. Il existe côté client (parfois), chez le FAI, et surtout à l'entrée du datacenter pour protéger l'infrastructure des accès malveillants (scans, attaques).

### 4. HTTPS / SSL-TLS : chiffrer l'échange

Comme l'URL commence par `https://`, la connexion est **chiffrée** via **TLS** (successeur de SSL). Juste après le handshake TCP, un **handshake TLS** a lieu :

1. Le serveur présente son **certificat** (signé par une autorité de certification, CA), prouvant son identité.
2. Le client **vérifie** le certificat (chaîne de confiance, validité, nom de domaine).
3. Client et serveur négocient une **clé de session symétrique** (aujourd'hui via ECDHE) pour chiffrer tout le trafic.

Résultat : **confidentialité** (personne ne lit les données), **intégrité** (personne ne les altère), **authentification** (tu parles bien à Google). Le cadenas du navigateur matérialise cet état.

### 5. Le load balancer

À l'échelle de Google, ce n'est pas un serveur unique qui répond mais des **milliers**. Un **load balancer** (HAProxy, Nginx, ou matériel/L4-L7) reçoit la requête et la **distribue** vers un serveur disponible, selon un algorithme (**Round Robin**, *least connections*, géolocalisation…). Il apporte :

- **Répartition de charge** : aucun serveur n'est saturé.
- **Haute disponibilité** : si un serveur tombe (health check en échec), le LB l'évite.
- **Scalabilité** : on ajoute des serveurs derrière lui de façon transparente.

Selon l'architecture, le LB peut **terminer le TLS** (déchiffrer ici puis reparler en clair/re-chiffré au backend) ou faire du *pass-through*.

### 6. Le serveur web

La requête atteint un **serveur web** (Nginx ou Apache). Son rôle : **recevoir la requête HTTP**, servir directement le **contenu statique** (HTML, CSS, JS, images) et **router** les requêtes dynamiques vers le serveur d'application (reverse proxy, FastCGI, uWSGI…). Il gère aussi la compression, le cache, parfois le TLS.

### 7. Le serveur d'application

Pour une page dynamique, le serveur web délègue au **serveur d'application** qui exécute la **logique métier** (code applicatif : Python, Java, Go…). Il assemble la page, applique les règles (authentification, personnalisation), et fait appel à la base de données quand il a besoin de **données**.

### 8. La base de données

Le serveur d'application interroge la **base de données** (MySQL, PostgreSQL, Bigtable côté Google…) pour **lire ou écrire** les données nécessaires (résultats de recherche, préférences utilisateur). La DB renvoie les données à l'app, qui finalise la page.

### Le chemin retour et le rendu

La **réponse HTTP** (statut `200 OK`, en-têtes, corps HTML) remonte : DB → app → web server → load balancer → (chiffrée en TLS) → à travers les firewalls et le réseau → jusqu'au navigateur. Celui-ci **parse le HTML**, construit le **DOM**, télécharge les ressources liées (CSS, JS, images — souvent en parallèle), applique les styles (CSSOM), exécute le JS, et **peint** la page à l'écran. C'est ce que tu vois.

## Commandes & outils

Pas de code à livrer (billet de blog + schéma), mais des outils permettent d'**observer** chaque étape :

- **`dig www.google.com`** / **`nslookup www.google.com`** — observer la résolution DNS et les enregistrements A/AAAA.
- **`ping www.google.com`** — vérifier la joignabilité (ICMP) et la latence.
- **`traceroute www.google.com`** — voir les routeurs (sauts) traversés jusqu'au serveur.
- **`curl -v https://www.google.com`** — voir le handshake TLS, les en-têtes HTTP requête/réponse.
- **`openssl s_client -connect www.google.com:443`** — inspecter le certificat et la négociation TLS.
- **DevTools navigateur (onglet Network)** — voir le timing DNS/connexion/TLS/téléchargement et le rendu.

## Règles & style (linter)

**Aucun linter de code** : le livrable est un **article** et un **diagramme**. Les bonnes pratiques du domaine :

- **Couvrir les 8 points imposés** explicitement : DNS, TCP/IP, firewall, HTTPS/SSL, load balancer, web server, application server, database. C'est la grille de correction.
- **Schéma clair** (tâche 1) montrant : résolution DNS, requête frappant l'**IP sur le bon port**, trafic **chiffré**, passage par un **firewall**, répartition par un **load balancer**, réponse du **web server**, génération par l'**application server**, et **requête à la base de données**. Flèches directionnelles et composants nommés.
- **Terminologie correcte** : distinguer serveur web et serveur d'application, ne pas confondre DNS resolver et serveur autoritaire.
- **Conseil d'entretien** (rappelé par le README) : demander à l'interlocuteur s'il veut que tu approfondisses une zone précise (front-end → DOM/rendu ; SRE → load balancing) avant de dérouler.
- **En anglais**, publié sur Medium ou LinkedIn, lien inséré dans le fichier réponse.

## En pratique

- Livrables : `0-blog_post` (lien vers l'article) et `1-what_happen_when_diagram` (lien vers le schéma). L'article doit être **publié** et le lien partagé.
- Structure recommandée de l'article : une intro accrocheuse, puis une section par étape dans l'ordre du voyage, avec le schéma en support.
- Pièges classiques :
  - **Oublier une des 8 briques** (souvent le firewall ou la distinction web/app server).
  - **Mélanger DNS et TCP** : le DNS trouve l'IP *avant* que TCP n'ouvre la connexion.
  - **Placer le chiffrement au mauvais endroit** : TLS s'établit *après* le handshake TCP, *avant* l'échange HTTP.
  - **Confondre serveur web et serveur d'application** dans le schéma.
  - Diagramme trop vague : montre bien l'**IP:443**, le **chiffrement**, le **firewall**, le **LB** et l'appel **app → DB**.

## Ressources

- [What happens when… (dépôt de référence GitHub)](https://github.com/alex/what-happens-when)
- [How DNS works (bande dessinée explicative)](https://howdns.works/)
- [TLS handshake expliqué (Cloudflare)](https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/)
- [Types d'enregistrements DNS (IBM)](https://www.ibm.com/think/topics/dns-server)
- [HTTP vs HTTPS (Sectigo)](https://www.sectigo.com/blog/http-vs-https)
- [Three-way handshake TCP (Wikipedia)](https://en.wikipedia.org/wiki/Transmission_Control_Protocol#Connection_establishment)
- [Populating the page: how browsers work (MDN)](https://developer.mozilla.org/en-US/docs/Web/Performance/How_browsers_work)
- [Gliffy (outil de diagramme)](https://www.gliffy.com/)
