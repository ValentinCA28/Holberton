# Cours — Docker

Ce chapitre construit pas à pas, avec Docker, une petite infrastructure web complète : un **reverse proxy** qui distribue le trafic entre un serveur de contenu statique (front-end Nginx) et plusieurs serveurs d'API (back-end Flask), le tout orchestré par **Docker Compose** et équilibré en **Round Robin**. On part d'une image « Hello, World! » et on finit avec un load balancer horizontal.

## À retenir

### Qu'est-ce que Docker et pourquoi ?

Docker **conteneurise** les applications : il les empaquette avec tout ce dont elles ont besoin (bibliothèques, dépendances, config) dans un environnement isolé et portable. L'analogie classique : un **conteneur maritime**. Peu importe ce qu'il y a dedans, il s'empile et se transporte de la même façon partout — de ton laptop à un serveur de production, sans le fameux « ça marche sur ma machine ».

| Notion | Définition |
|---|---|
| **Image** | Un modèle en lecture seule, construit à partir d'un `Dockerfile`. C'est la « recette ». |
| **Conteneur** | Une instance en cours d'exécution d'une image. C'est le « plat cuisiné ». |
| **Dockerfile** | Le fichier de recette : suite d'instructions pour construire l'image. |
| **Docker Compose** | Un orchestrateur qui lance plusieurs conteneurs d'un coup via un `docker-compose.yml`. |

Un conteneur est **léger** (il partage le noyau de l'hôte, contrairement à une VM) et démarre en quelques secondes. Règle d'or : **un process par conteneur** — un pour le front, un par API, un pour le proxy.

### L'architecture cible

```
              Client (navigateur)
                     |
                  port 80
                     v
            [ Proxy Nginx ]  <-- reverse proxy + load balancer
             /            \
        /  (route)         (route /api)
       v                       v
[ Front-end Nginx ]     [ Back-end Flask ] x N
  contenu statique         API dynamique
     port 9000              port 5252
```

### Reverse proxy vs forward proxy

- Un **forward proxy** se met devant les **clients** : il cache leur identité vis-à-vis d'Internet (ex : proxy d'entreprise).
- Un **reverse proxy** se met devant les **serveurs** : le client ne parle qu'à lui, et lui décide vers quel serveur interne router. C'est ce qu'on construit. Avantages : le client n'a qu'**une seule adresse** à connaître, on peut cacher/changer les serveurs internes librement, et on peut répartir la charge.

### Round Robin load balancing

Quand plusieurs serveurs d'API existent, le load balancer distribue les requêtes **à tour de rôle** : requête 1 → serveur A, requête 2 → serveur B, requête 3 → serveur A, etc. Simple et équitable, chaque serveur reçoit une part égale du trafic. C'est l'algorithme par défaut de Nginx en `upstream`, et c'est exactement ce qu'on observe dans les logs de la tâche 6 (les requêtes alternent entre `back-end-1` et `back-end-2`).

### CORS : pourquoi le front ne peut pas parler au back directement

Le front (port 9000) et l'API (port 5252) sont sur des **origines différentes**. Par sécurité, le navigateur bloque par défaut ces requêtes *cross-origin*. On installe `flask-cors` et on entoure l'app de `CORS(app)` pour autoriser le front à appeler l'API. Note qu'à partir de la tâche 5, le proxy résout élégamment le problème : tout passe par la **même origine** (le proxy), donc plus besoin de CORS côté navigateur.

### La magie du DNS interne de Docker Compose

Dans un `docker-compose.yml`, chaque service porte un **nom** (`front-end`, `back-end`, `proxy`). Docker crée un réseau interne avec un DNS : à l'intérieur, `http://back-end:5252` résout automatiquement vers la bonne IP du conteneur. On n'a jamais besoin de connaître les IP réelles — d'où `proxy_pass http://back-end:5252;` dans la config Nginx.

### Ports : HOST:CONTAINER

La syntaxe `9999:4567` mappe le port **4567 interne** du conteneur vers le port **9999 de l'hôte**. Si on ne mappe pas un port vers l'hôte, le service reste joignable **entre conteneurs** mais pas depuis l'extérieur. À la tâche 5, on **retire** les mappings du front et du back vers l'hôte : seul le proxy (port 80) est exposé, tout le reste transite par lui.

## Commandes & outils

- **Construire une image** :
  ```bash
  docker build -f ./Dockerfile -t softy-pinko:task0 .
  ```
  `-f` = chemin du Dockerfile, `-t` = tag (nom), `.` = contexte de build.

- **Lancer un conteneur** :
  ```bash
  docker run -it --rm --name softy-pinko-task0 softy-pinko:task0
  ```
  `--rm` supprime le conteneur à l'arrêt, `-it` = interactif, `--name` = nom du conteneur.

- **Mapper un port** :
  ```bash
  docker run -p 5252:5252 -it --rm softy-pinko:task1
  ```

- **Docker Compose** :
  ```bash
  docker-compose build      # construit tous les services
  docker-compose up         # lance tout
  docker-compose up --build --scale back-end=2   # 2 serveurs d'API (tâche 6)
  ```

- **Dockerfile back-end typique (Flask)** :
  ```dockerfile
  FROM ubuntu:latest
  RUN apt-get update && apt-get upgrade -y
  RUN apt-get install -y python3 python3-pip
  RUN pip3 install flask flask-cors
  WORKDIR /app
  COPY ./api.py /app/api.py
  CMD ["python3", "api.py"]
  ```

- **Dockerfile front-end (Nginx)** :
  ```dockerfile
  FROM nginx:latest
  COPY ./softy-pinko-front-end /var/www/html/softy-pinko-front-end
  COPY ./softy-pinko-front-end.conf /etc/nginx/conf.d/default.conf
  ```

- **proxy.conf (reverse proxy)** :
  ```nginx
  server {
      listen 80;
      location / {
          proxy_pass http://front-end:9000;
      }
      location /api {
          proxy_pass http://back-end:5252;
      }
  }
  ```

## Règles & style (linter)

Il n'y a pas de « linter Holberton » imposé ici, mais les **bonnes pratiques Dockerfile** sont ce qui te fait gagner des points et évite les pièges. Le linter de référence de l'écosystème est **hadolint** :

```bash
docker run --rm -i hadolint/hadolint < Dockerfile
```

Règles à appliquer :

- **Ordonner les layers du moins au plus volatile** : `FROM`, puis installation des dépendances, puis `COPY` du code en **dernier**. Comme chaque instruction est un layer mis en cache, copier le code (qui change souvent) en fin de fichier évite de réinstaller les dépendances à chaque modif. On le voit dans les builds : `CACHED [2/8] RUN apt-get update` reste en cache tant que rien n'a changé au-dessus.
- **Regrouper les `RUN`** avec `&&` pour réduire le nombre de layers (`apt-get update && apt-get install -y ...`).
- **`apt-get install -y`** : le flag `-y` évite que le build bloque sur une question interactive.
- **Image la plus légère possible** : préférer une image de base minimale quand c'est possible (Nginx officiel plutôt qu'Ubuntu + install manuelle pour du statique).
- **Un seul process par conteneur** : front, back et proxy sont trois images distinctes.
- **`.dockerignore`** : exclure `.git`, `node_modules`, fichiers temporaires du contexte de build pour l'accélérer.
- **Épingler les versions** (`nginx:1.25` plutôt que `nginx:latest`) en production pour la reproductibilité — le projet utilise `latest` par simplicité pédagogique.

Astuce du README : si `pip3 install` échoue avec `This environment is externally managed`, ajouter avant l'appel à pip :
```dockerfile
RUN rm /usr/lib/python*/EXTERNALLY-MANAGED
```

## En pratique

Progression des tâches :

- **task0** : image Ubuntu qui echo `Hello, World!`.
- **task1** : back-end Flask sur `0.0.0.0:5252` (pas `127.0.0.1`, sinon injoignable depuis l'extérieur du conteneur).
- **task2** : réorganisation en `back-end/` et `front-end/` ; front Nginx servant `softy-pinko-front-end` sur le port 9000.
- **task3** : connexion front↔back via AJAX + `flask-cors`.
- **task4** : `docker-compose.yml` (`services`, `build/context/dockerfile`, `image`, `ports`, `depends_on`).
- **task5** : ajout du **proxy** Nginx sur le port 80 ; on retire les ports exposés du front/back ; le JS appelle `/api/hello` (relatif) au lieu de l'URL absolue.
- **task6** : scaling horizontal, fichier `2-api-servers.txt` contenant la commande exacte, Round Robin entre les back-ends.

Pièges classiques :

- **Flask sur `127.0.0.1`** : injoignable hors du conteneur. Toujours `host='0.0.0.0'`.
- **Oublier le mapping de port** : le service tourne mais tu ne peux pas l'atteindre (« firewall » Docker).
- **Nom de service ≠ nom utilisé dans `proxy_pass`** : le DNS interne ne résoudra pas.
- **Ne pas retirer les ports hôte du front/back à la tâche 5** : les services restent accessibles en direct, ce qui contourne le proxy.
- **`2-api-servers.txt` sans newline final** : le checker de la tâche 6 échoue. Le fichier doit finir par un saut de ligne, et le back-end doit s'appeler `back-end`.
- **Chemin de contexte de build** : `docker build ... ./front-end` — le `.` du contexte détermine ce que `COPY` peut voir.

## Ressources

- [Docker Get Started (tutoriel officiel)](https://docs.docker.com/get-started/introduction/)
- [Docker Cheatsheet (PDF officiel)](https://docs.docker.com/get-started/docker_cheatsheet.pdf)
- [Proxy vs Reverse Proxy — ByteByteGo](https://www.youtube.com/watch?v=4NB0NDtOwIQ)
- [What is a Reverse Proxy? — Anton Putra](https://www.youtube.com/watch?v=b_O501x_F68)
- [Dockerfile best practices (doc officielle)](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- [hadolint — Dockerfile linter](https://github.com/hadolint/hadolint)
- [Nginx reverse proxy — doc officielle](https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/)
