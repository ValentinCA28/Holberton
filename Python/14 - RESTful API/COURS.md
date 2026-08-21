# Cours — Python : RESTful API

Ce chapitre couvre les **API RESTful** de bout en bout : comprendre HTTP/HTTPS, **consommer** une API (curl, `requests`), en **développer** une (`http.server`, Flask), la **sécuriser** et la **documenter** (OpenAPI).

## À retenir

### HTTP/HTTPS
HTTP (HyperText Transfer Protocol) est le protocole de communication du web : un **client** envoie une **requête**, un **serveur** renvoie une **réponse**. HTTPS est HTTP + chiffrement **SSL/TLS**, qui protège les données contre l'écoute et l'altération.

Une requête HTTP comporte une **méthode**, une **URL**, des **en-têtes** (headers) et parfois un **corps** (body).

| Méthode | Rôle (CRUD) |
|---|---|
| `GET` | lire une ressource |
| `POST` | créer une ressource |
| `PUT` / `PATCH` | mettre à jour |
| `DELETE` | supprimer |

Les réponses portent un **code de statut** :
| Classe | Sens | Exemples |
|---|---|---|
| 2xx | succès | 200 OK, 201 Created |
| 3xx | redirection | 301, 304 |
| 4xx | erreur client | 400, 401, 404 |
| 5xx | erreur serveur | 500, 503 |

### Qu'est-ce que REST ?
REST (Representational State Transfer) est un **style d'architecture** reposant sur des contraintes : communication **stateless** (chaque requête est autonome), ressources identifiées par des **URLs**, opérations via les méthodes HTTP standard, et représentations échangées (souvent en **JSON**). Cela donne des services **scalables** et **cacheables**.

### Consommer une API
En ligne de commande avec **curl** :
```bash
curl https://api.example.com/users        # GET
curl -X POST -d '{"name":"Alex"}' \
     -H "Content-Type: application/json" https://api.example.com/users
```
En Python avec la bibliothèque **`requests`** :
```python
import requests

r = requests.get("https://api.example.com/users")
print(r.status_code)      # 200
data = r.json()           # parse le JSON en objet Python
```

### Développer une API
Deux approches enseignées :
- **`http.server`** (module intégré) : on sous-classe `BaseHTTPRequestHandler`, on implémente `do_GET`, `do_POST`, on renvoie du JSON à la main. Bon pour comprendre les fondations.
```python
from http.server import BaseHTTPRequestHandler, HTTPServer
import json

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps({"message": "Hello"}).encode())
```
- **Flask** (micro-framework) : routage déclaratif, bien plus concis.
```python
from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/status")
def status():
    return jsonify({"status": "OK"})
```

### Sécurité & authentification
- **Basic Auth** : identifiant/mot de passe encodés en Base64 dans l'en-tête `Authorization` (à n'utiliser que sur HTTPS).
- **Tokens / JWT** : un jeton signé prouve l'identité sans renvoyer le mot de passe à chaque requête.
Principe : n'exposez que les ressources autorisées, validez toujours les entrées.

### Documentation : OpenAPI
**OpenAPI** (ex-Swagger) est un standard pour **décrire** une API (endpoints, paramètres, réponses) dans un fichier lisible par machine, générant automatiquement une documentation interactive. Une API documentée est utilisable et maintenable.

## Commandes & outils

- **Installer les dépendances** : `pip install requests flask`.
- **Requête avec en-têtes** : `requests.get(url, headers={"Authorization": "Bearer <token>"})`.
- **Lancer un serveur Flask** : `flask --app app run` ou `app.run(port=5000)`.
- **Tester une API locale** : `curl http://localhost:5000/status`.

## Règles & style (linter)

Le README impose **Python 3.9** pour les tests. La convention de style reste **pycodestyle / PEP 8** :
```bash
pycodestyle task_04_flask.py
```
Aucune sortie = conforme. Gardez : imports en tête, docstrings pour modules/fonctions, lignes ≤ 79 caractères.

## En pratique

- **Fichiers** : modules `task_0X_*.py` (shebang `#!/usr/bin/env python3` dans les mains fournis).
- **Piège du corps de requête** : en `http.server`, lisez le body avec `self.rfile.read(int(self.headers['Content-Length']))` puis décodez le JSON.
- **Piège des codes de statut** : renvoyez le bon code (404 pour une ressource absente, 401 sans auth). Ne renvoyez pas 200 pour tout.
- **Piège JSON** : encodez la réponse (`json.dumps(...).encode()`) et posez l'en-tête `Content-Type: application/json`.

## Ressources

- [MDN — HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [Documentation `http.server`](https://docs.python.org/3/library/http.server.html)
- [Flask — Documentation officielle](https://flask.palletsprojects.com/en/stable/)
- [Bibliothèque `requests`](https://requests.readthedocs.io/en/latest/)
- [OpenAPI Specification](https://swagger.io/specification/)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
