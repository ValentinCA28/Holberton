# Cours — Python : Serialization

Ce chapitre explore la **sérialisation** — transformer des objets Python en un format stockable ou transmissible — à travers JSON, `pickle`, CSV et XML, et distingue sérialisation et *marshaling*.

## À retenir

### Sérialisation et marshaling
- **Sérialisation** : convertir une structure de données ou l'état d'un objet en un format que l'on peut **sauvegarder dans un fichier** ou **envoyer sur le réseau**, afin de le **recréer à l'identique** ailleurs. But : la persistance et le partage d'état.
- **Marshaling** : notion voisine, plus large, qui inclut l'empaquetage d'objets (souvent en binaire) pour un transport entre plateformes ou processus (ex. appels de procédure distants).
- **Désérialisation** : l'opération inverse, qui reconstruit l'objet à partir du format sérialisé.

Analogie : sérialiser, c'est démonter un meuble à plat pour le transporter ; désérialiser, c'est le remonter à l'arrivée.

### JSON : le format d'échange universel
JSON est **textuel**, lisible, indépendant du langage. Idéal pour les API web et la config. Module `json` :
```python
import json

# objet Python → fichier JSON
def serialize_and_save_to_file(data, filename):
    with open(filename, "w", encoding="utf-8") as f:
        json.dump(data, f)

# fichier JSON → objet Python
def load_and_deserialize(filename):
    with open(filename, "r", encoding="utf-8") as f:
        return json.load(f)
```
`dumps`/`loads` travaillent sur des **strings**, `dump`/`load` sur des **fichiers**.

### pickle : la sérialisation native Python
`pickle` sérialise **presque n'importe quel objet Python** (y compris des instances de classes) en **binaire**.
```python
import pickle

with open("data.pkl", "wb") as f:      # mode binaire
    pickle.dump(obj, f)
with open("data.pkl", "rb") as f:
    obj = pickle.load(f)
```
⚠️ **Sécurité** : ne jamais désérialiser un pickle venant d'une source non fiable — il peut exécuter du code arbitraire. JSON n'a pas ce risque.

### CSV et XML
- **CSV** (module `csv`) : données tabulaires (lignes/colonnes). `csv.DictReader` / `csv.DictWriter` mappent chaque ligne sur un dict.
- **XML** (module `xml.etree.ElementTree`) : format hiérarchique à balises, plus verbeux que JSON.

### Comparer les formats
| Format | Lisible | Binaire | Inter-langage | Objets Python arbitraires |
|---|---|---|---|---|
| JSON | oui | non | oui | non (types de base seulement) |
| pickle | non | oui | non (Python seul) | oui |
| CSV | oui | non | oui | non (tabulaire) |
| XML | oui | non | oui | non |
JSON est souvent le meilleur compromis (lisibilité + interopérabilité). pickle est pratique en interne Python mais non portable et risqué.

## Commandes & outils

- **Aller-retour JSON** : `json.dump` puis `json.load` (voir plus haut).
- **Remplacer un fichier existant** : ouvrir en mode `"w"` écrase automatiquement.
- **CSV → JSON** : lire avec `csv.DictReader`, écrire avec `json.dump(list(reader), f)`.
- **Sérialiser un objet custom en JSON** : convertissez-le d'abord en dict (`obj.__dict__` ou une méthode `to_json`).

## Règles & style (linter)

Le README ne fixe pas de version, mais la convention Holberton Python reste **pycodestyle / PEP 8**. Lancement :
```bash
pycodestyle task_00_basic_serialization.py
```
Aucune sortie = conforme. Bonnes pratiques maintenues : docstrings en phrase pour modules et fonctions, deux lignes vides avant les définitions, lignes ≤ 79 caractères, imports en tête de fichier.

## En pratique

- **Fichiers** : ce chapitre livre des modules `task_0X_*.py` importés par des `main_*.py` (shebang `#!/usr/bin/env python3` dans les tests).
- **Toujours `with`** et `encoding="utf-8"` pour les fichiers texte ; mode **binaire** (`"wb"`/`"rb"`) pour pickle.
- **Piège JSON** : seuls les types de base passent (`dict`, `list`, `str`, `int`, `float`, `bool`, `None`). Un `set`, un objet, une date lèvent `TypeError` — convertissez-les d'abord.
- **Piège pickle** : ne désérialisez que des données de confiance.

## Ressources

- [Real Python — Serialization](https://realpython.com/python-serialize-data/)
- [Real Python — Working With JSON Data](https://realpython.com/python-json/)
- [Documentation `pickle`](https://docs.python.org/3/library/pickle.html)
- [CSV to JSON in Python](https://www.geeksforgeeks.org/python/convert-csv-to-json-using-python/)
- [Python XML ElementTree Guide](https://www.datacamp.com/tutorial/python-xml-elementtree)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
