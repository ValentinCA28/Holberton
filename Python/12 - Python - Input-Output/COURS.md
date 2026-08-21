# Cours — Python : Input/Output

Ce chapitre apprend à lire et écrire des fichiers proprement avec l'instruction `with`, puis introduit **JSON** pour la sérialisation et désérialisation de structures Python.

## À retenir

### Ouvrir un fichier : open et les modes
`open(filename, mode)` renvoie un objet fichier. Le **mode** précise l'intention :
| Mode | Effet |
|---|---|
| `"r"` | lecture (défaut), erreur si absent |
| `"w"` | écriture, **écrase** le contenu existant |
| `"a"` | ajout à la fin (append) |
| `"x"` | création exclusive, erreur si le fichier existe |
| `"r+"` | lecture + écriture |
Par défaut les fichiers sont ouverts en mode **texte** (UTF-8). Ajouter `"b"` (`"rb"`, `"wb"`) donne le mode **binaire**.

### L'instruction with : fermeture garantie
Un fichier ouvert doit être **fermé** pour libérer la ressource et vider le tampon d'écriture. `with` gère cela automatiquement, même en cas d'exception :
```python
with open("file.txt", "r", encoding="utf-8") as f:
    content = f.read()
# ici le fichier est déjà fermé, sans f.close() explicite
```
`with` est un **gestionnaire de contexte** : il garantit une action de nettoyage (fermeture) à la sortie du bloc. C'est la façon recommandée, plus sûre que `open()`/`close()` manuels.

### Lire un fichier
| Méthode | Renvoie |
|---|---|
| `f.read()` | tout le contenu en une string |
| `f.read(n)` | les `n` premiers caractères |
| `f.readline()` | la ligne suivante |
| `f.readlines()` | la liste de toutes les lignes |
| `for line in f:` | itère ligne par ligne (efficace en mémoire) |

### Écrire dans un fichier
`f.write(text)` écrit une string et **renvoie le nombre de caractères** écrits :
```python
with open("file.txt", "w", encoding="utf-8") as f:
    nb = f.write("Hello\n")   # nb == 6
```

### Déplacer le curseur
Un fichier a une **position de lecture/écriture**. `f.tell()` la donne, `f.seek(offset)` la déplace. Utile pour relire depuis le début après une lecture.

### JSON, sérialisation, désérialisation
- **Sérialisation** : transformer un objet Python en un format transmissible/stockable (ici une string JSON).
- **Désérialisation** : l'opération inverse.
- **JSON** (JavaScript Object Notation) est un format texte universel d'échange de données, indépendant du langage.

Correspondances Python ↔ JSON : `dict` ↔ object, `list` ↔ array, `str` ↔ string, `int/float` ↔ number, `True/False` ↔ true/false, `None` ↔ null.

Le module `json` fournit quatre fonctions clés :
| Fonction | Rôle |
|---|---|
| `json.dumps(obj)` | objet Python → string JSON |
| `json.loads(s)` | string JSON → objet Python |
| `json.dump(obj, f)` | écrit l'objet en JSON dans un fichier |
| `json.load(f)` | lit un fichier JSON → objet Python |
Moyen mnémotechnique : le **`s`** de `dumps`/`loads` = « string ».
```python
import json

with open("data.json", "w", encoding="utf-8") as f:
    json.dump({"name": "Alex", "age": 20}, f)

with open("data.json", "r", encoding="utf-8") as f:
    data = json.load(f)     # {"name": "Alex", "age": 20}
```

## Commandes & outils

- **Lire tout un fichier et l'afficher** :
  ```python
  def read_file(filename=""):
      with open(filename, "r", encoding="utf-8") as f:
          print(f.read(), end="")
  ```
- **Arguments de ligne de commande** : `import sys; sys.argv` (voir chapitre import & modules).
- **Vérifier un JSON écrit** : `cat data.json` puis contrôler la structure.

## Règles & style (linter)

Le projet impose **pycodestyle** (2.7.\*), norme **PEP 8**. Lancement :
```bash
pycodestyle 0-read_file.py
```
Aucune sortie = conforme. **Documentation obligatoire** (module + fonctions, en phrase complète). Rappels : deux lignes vides avant les définitions (`E302`), lignes ≤ 79 caractères. Tests doctest dans `tests/*.txt`.

## En pratique

- **Shebang** `#!/usr/bin/python3`, fichiers exécutables, Ubuntu 20.04 / python3 3.8.5.
- **Toujours `with`** : la consigne l'exige pour garantir la fermeture. N'utilisez pas `open` seul.
- **Toujours `encoding="utf-8"`** pour éviter les surprises selon la locale du système.
- **Piège du mode `w`** : il **écrase** silencieusement le fichier ; utilisez `"a"` pour ajouter.
- **Piège JSON** : les clés d'un objet JSON sont toujours des strings ; un `dict` Python avec des clés entières verra ses clés converties en strings après un aller-retour JSON.

## Ressources

- [Reading and Writing Files (tutoriel officiel)](https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files)
- [Predefined Clean-up Actions (with)](https://docs.python.org/3/tutorial/errors.html#predefined-clean-up-actions)
- [JSON encoder and decoder (doc)](https://docs.python.org/3/library/json.html)
- [Learn to Program 8 : Reading / Writing Files (vidéo)](https://www.youtube.com/watch?v=EukxMIsNeqU)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
