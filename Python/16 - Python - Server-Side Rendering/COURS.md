# Cours — Python : Server-Side Rendering

Ce chapitre apprend le **rendu côté serveur** (SSR) : générer des pages HTML complètes sur le serveur avec **Flask** et le moteur de templates **Jinja2**, en injectant des données issues de JSON, CSV ou SQLite.

## À retenir

### SSR vs CSR
- **Server-Side Rendering (SSR)** : le serveur construit la page HTML **complète** et l'envoie au navigateur, prête à afficher.
- **Client-Side Rendering (CSR)** : le serveur envoie un HTML minimal + du JavaScript, et le **navigateur** construit la page à partir de données récupérées ensuite.

| Critère | SSR | CSR |
|---|---|---|
| HTML généré par | le serveur | le navigateur (JS) |
| Premier affichage | rapide | plus lent (attend le JS) |
| SEO | excellent (contenu déjà présent) | plus délicat |
| Charge serveur | plus élevée | plus faible |

Le SSR est apprécié pour le **SEO** (les moteurs voient le contenu directement) et un premier rendu rapide.

### Le templating
Un **template** est un squelette HTML contenant des **placeholders** remplacés par des données dynamiques. Version basique en Python pur avec `str.replace` ou `str.format` :
```python
template = "Hello {name}, welcome to {event_title}!"
output = template.format(name="Alex", event_title="PyCon")
```
Pour du vrai HTML, on utilise un moteur dédié : **Jinja2**.

### Jinja2 : le moteur de Flask
Jinja2 sépare la logique (Python) de la présentation (HTML). Syntaxe :
- `{{ variable }}` : insère une valeur.
- `{% for item in items %} ... {% endfor %}` : boucle.
- `{% if condition %} ... {% endif %}` : condition.
- `{% extends %}` / `{% block %}` : héritage de templates (une base commune, des blocs surchargés).
```html
<ul>
{% for user in users %}
    <li>{{ user.name }} — {{ user.age }}</li>
{% endfor %}
</ul>
```

### Flask + templates
Flask cherche les templates dans un dossier `templates/`. On les rend avec `render_template` :
```python
from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    users = [{"name": "Alex", "age": 20}]
    return render_template("index.html", users=users)
```
Les variables passées en arguments (`users=users`) deviennent accessibles dans le template.

### Lire des données de plusieurs sources
- **JSON** : `json.load(open("data.json"))`.
- **CSV** : `csv.DictReader` pour obtenir une liste de dicts.
- **SQLite** : base légère intégrée, sans serveur.
```python
import sqlite3
conn = sqlite3.connect("data.db")
conn.row_factory = sqlite3.Row      # accès par nom de colonne
rows = conn.execute("SELECT * FROM products").fetchall()
conn.close()
```
Un même template peut afficher des données quelle que soit leur origine : on unifie tout en listes de dicts avant de rendre.

### Gérer les entrées et les erreurs
On lit les paramètres d'URL avec `request.args.get("id")` et on **valide** toujours. Gérez les cas limites (template vide, données manquantes → valeur `"N/A"`, fichier absent) avec des messages clairs.

## Commandes & outils

- **Installer Flask** : `pip install Flask` (Jinja2 vient avec).
- **Lancer l'app** : `flask --app app run` ou `python3 app.py` si `app.run()` est appelé.
- **Générer des fichiers depuis un template** (tâche 0) :
  ```python
  content = template.replace("{name}", attendee.get("name", "N/A"))
  with open(f"output_{i}.txt", "w", encoding="utf-8") as f:
      f.write(content)
  ```
- **Paramètre de requête** : `request.args.get("name", "guest")`.

## Règles & style (linter)

Le README ne fixe pas de version, mais la convention Holberton Python reste **pycodestyle / PEP 8** :
```bash
pycodestyle task_00_intro.py
```
Aucune sortie = conforme. Gardez : imports en tête, docstrings pour modules et fonctions, lignes ≤ 79 caractères. (Le contenu des fichiers `.html` de templates n'est pas soumis à pycodestyle.)

## En pratique

- **Structure Flask** : le code Python à la racine, les templates dans `templates/`, les données (`.json`, `.csv`, `.db`) accessibles.
- **Piège du chemin des templates** : `render_template` cherche dans `templates/` ; un mauvais placement donne `TemplateNotFound`.
- **Piège des valeurs manquantes** : remplacez par `"N/A"` plutôt que de laisser un placeholder non résolu.
- **Piège du nommage des sorties** : la tâche 0 numérote `output_1.txt`, `output_2.txt`... en commençant à **1**, pas à 0.
- **Échappement HTML** : Jinja2 échappe automatiquement les variables (protection XSS) ; n'utilisez `| safe` que sur du contenu de confiance.

## Ressources

- [MDN — Server-Side Web Development](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side)
- [Flask — Documentation officielle](https://flask.palletsprojects.com/en/stable/)
- [Jinja2 — Documentation](https://jinja.palletsprojects.com/en/latest/)
- [Python `sqlite3`](https://docs.python.org/3/library/sqlite3.html)
- [Python `csv`](https://docs.python.org/3/library/csv.html)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
