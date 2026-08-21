# Cours — Python : Exceptions

Ce chapitre apprend à gérer les erreurs à l'exécution de façon contrôlée grâce au mécanisme des **exceptions** : `try`/`except`/`else`/`finally` et `raise`.

## À retenir

### Erreur vs exception
- Une **erreur de syntaxe** (`SyntaxError`) empêche le programme de démarrer : le code est mal écrit.
- Une **exception** survient **pendant l'exécution** d'un code pourtant valide (division par zéro, index hors limites, fichier absent...). C'est ce type d'événement qu'on peut **attraper et traiter**.

### Pourquoi gérer les exceptions ?
Sans gestion, une exception non attrapée **arrête** le programme et affiche un traceback. La gestion permet de **réagir proprement** : afficher un message, ignorer un élément invalide, continuer le traitement. C'est la clé d'un programme robuste.

### try / except
Le bloc `try` contient le code « à risque » ; le bloc `except` s'exécute **seulement si** une exception se produit.
```python
try:
    result = 10 / x
except ZeroDivisionError:
    result = 0
    print("division by zero avoided")
```
On peut cibler un type précis (`ZeroDivisionError`, `ValueError`, `IndexError`, `TypeError`...) ou attraper large avec `except Exception as e:` pour accéder au message via `e`.

### else et finally
Structure complète :
```python
try:
    val = int(user_input)
except ValueError:
    print("not a number")
else:
    print("ok:", val)     # s'exécute si AUCUNE exception
finally:
    print("done")         # s'exécute TOUJOURS
```
| Bloc | Quand |
|---|---|
| `try` | code surveillé |
| `except` | si une exception correspondante survient |
| `else` | si aucune exception |
| `finally` | dans tous les cas (nettoyage) |

`finally` sert aux **actions de nettoyage** (clean-up) : fermer un fichier, libérer une ressource — même en cas d'erreur.

### Lever une exception : raise
On déclenche volontairement une exception avec `raise`, pour signaler une condition invalide :
```python
def set_age(age):
    if age < 0:
        raise ValueError("age must be positive")
    return age
```
On peut aussi **re-lever** l'exception courante dans un `except` avec `raise` seul, pour la propager après l'avoir loggée.

### Le motif du chapitre : boucle protégée
Beaucoup de tâches consistent à parcourir une liste et à **ignorer** les éléments qui provoquent une erreur, tout en comptant les succès :
```python
def safe_print_list(my_list=[], x=0):
    count = 0
    for i in range(x):
        try:
            print("{:d}".format(my_list[i]), end="")
            count += 1
        except (IndexError, ValueError, TypeError):
            pass
    print()
    return count
```
Ici `IndexError` couvre le cas où `x` dépasse la taille de la liste — sans avoir besoin de `len()`.

## Commandes & outils

- **Attraper plusieurs types** : `except (TypeError, ValueError):`.
- **Récupérer le message** : `except Exception as e:` puis `print(type(e).__name__, e)`.
- **Afficher sur stderr** (pour ne pas polluer stdout) :
  ```python
  import sys
  print("error", file=sys.stderr)
  ```
- **Vérifier le comportement** : lancez le `-main.py` fourni et comparez la sortie exacte.

## Règles & style (linter)

Le projet impose **pycodestyle** (2.7.\*), norme **PEP 8**. Lancement :
```bash
pycodestyle 0-safe_print_list.py
```
Aucune sortie = conforme. Points de vigilance :
- **Évitez `except:` nu** (`E722` « do not use bare except ») : nommez toujours l'exception attrapée.
- **`E302`** : deux lignes vides avant une définition de fonction.
- Ligne max **79 caractères**.

## En pratique

- **Shebang** `#!/usr/bin/python3`, fichiers exécutables, Ubuntu 20.04 / python3 3.8.5.
- **Docstring de module** en tête de fichier.
- **Contraintes fréquentes** : interdiction d'importer un module, ou d'utiliser `len()` — d'où l'usage de `try/except IndexError` pour détecter la fin d'une liste.
- **Piège de l'`except` trop large** : attraper `Exception` masque des bugs. Ciblez le type attendu quand c'est possible.
- **`pass`** dans un `except` = « je consomme l'erreur et je continue » ; à n'utiliser que quand ignorer est réellement voulu.

## Ressources

- [Errors and Exceptions (tutoriel officiel)](https://docs.python.org/3/tutorial/errors.html)
- [Learn to Program 11 : Static & Exception Handling (vidéo)](https://www.youtube.com/watch?v=7vbgD-3s-w4)
- [PEP 8 (officiel)](https://peps.python.org/pep-0008/)
- [Liste des exceptions intégrées](https://docs.python.org/3/library/exceptions.html)
