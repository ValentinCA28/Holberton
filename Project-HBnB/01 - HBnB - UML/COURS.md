# Cours — HBnB : Documentation technique & UML

Ce chapitre n'écrit aucun code : il pose le **plan d'architecture** de HBnB Evolution (un clone AirBnB simplifié) sous forme de diagrammes UML. L'objectif est d'apprendre à **penser un système avant de le coder** — décomposer en couches, modéliser les entités métier, et décrire les flux d'appels API. Ces diagrammes serviront de plan directeur pour les Parties 2 et 3.

## À retenir

### Pourquoi documenter avant de coder ?
Coder sans plan, c'est construire une maison sans plan d'architecte : on avance vite au début, puis chaque mur mal placé coûte cher à déplacer. L'UML (Unified Modeling Language) est le langage standard pour dessiner ce plan. Il force à répondre à trois questions **avant** la première ligne de Python :
- **Comment le système est-il organisé ?** → diagramme de packages
- **Quelles sont les données et leurs relations ?** → diagramme de classes
- **Comment les composants se parlent à l'exécution ?** → diagrammes de séquence

### L'architecture en couches (layered architecture)
HBnB est découpé en trois couches, chacune avec une **responsabilité unique** (principe de séparation des préoccupations). Chaque couche ne parle qu'à sa voisine directe, jamais en sautant un étage.

| Couche | Rôle | Contenu HBnB |
|---|---|---|
| **Presentation Layer** | Interface avec l'utilisateur (entrée/sortie) | Services, endpoints API (Flask) |
| **Business Logic Layer** | Cœur métier, règles, validation | Modèles `User`, `Place`, `Review`, `Amenity` |
| **Persistence Layer** | Stockage et récupération des données | Repository, accès base de données |

L'intérêt : on peut remplacer une couche sans toucher aux autres. En Partie 2, la persistance est un simple dépôt en mémoire ; en Partie 3, on le remplace par SQLAlchemy **sans réécrire** la logique métier ni l'API.

### Le patron Facade (Facade pattern)
Une **facade** est un point d'entrée unique qui masque la complexité interne d'un sous-système. Analogie : le comptoir d'accueil d'un hôtel — vous demandez « une chambre avec vue », et l'accueil orchestre ménage, réservation et facturation sans que vous connaissiez ces services.

Dans HBnB, la Presentation Layer ne manipule jamais directement les modèles ni le repository : elle appelle **une seule classe façade** (ex. `HBnBFacade`) qui coordonne la Business Logic et la Persistence. Bénéfices :
- **Couplage faible** : l'API ne dépend que de la façade, pas des détails internes.
- **Point de changement unique** : modifier la logique interne n'impacte pas l'API.

### Les trois types de diagrammes du chapitre

**1. Diagramme de packages** — vue macro. Il montre les trois couches comme des paquets et les flèches de dépendance entre elles (Presentation → Facade → Business Logic → Persistence). C'est la carte du territoire.

**2. Diagramme de classes** — vue statique des données. Il liste chaque entité avec ses **attributs** (état) et ses **méthodes** (comportement), puis les **relations** entre entités. Les relations UML clés :

| Relation | Notation Mermaid | Sens | Exemple HBnB |
|---|---|---|---|
| Association | `A --> B` | A connaît/utilise B | `Review --> User` |
| Héritage (generalization) | `A --|> B` | A est un B | `User --|> BaseModel` |
| Composition | `A *-- B` | B fait partie de A, B meurt avec A | `Place *-- Review` |
| Agrégation | `A o-- B` | A regroupe des B, mais B survit seul | `Place o-- Amenity` |

La **multiplicité** précise combien d'instances participent : `"1"` (un owner), `"0..*"` (zéro à plusieurs reviews). Un `Place` a **un** owner mais **plusieurs** amenities et reviews.

**3. Diagrammes de séquence** — vue dynamique. Ils montrent, dans le temps (de haut en bas), les messages échangés entre acteurs et couches pour réaliser un cas d'usage. Chaque flèche pleine est un appel, chaque flèche pointillée un retour.

### Les entités métier de HBnB
Toutes partagent un `id` unique (UUID4) et des horodatages `created_at` / `updated_at` (traçabilité/audit) — d'où l'intérêt d'une classe de base commune.

- **User** : `first_name`, `last_name`, `email`, `password`, `is_admin` (booléen). Peut s'enregistrer, se mettre à jour, être supprimé.
- **Place** : `title`, `description`, `price`, `latitude`, `longitude`, un `owner` (User) et une liste d'`Amenity`.
- **Review** : lié à un `Place` et un `User`, avec `rating` et `comment`.
- **Amenity** : `name`, `description`.

## Commandes & outils

Ce chapitre produit de la **documentation**, pas du code exécutable. L'outil central est **Mermaid.js**, qui génère des diagrammes à partir de texte — versionnable dans Git, contrairement à une image binaire.

### Diagramme de packages (via `classDiagram`)
Mermaid n'a pas de type `packageDiagram` ; la convention Holberton utilise `classDiagram` avec le stéréotype `<<Interface>>` pour représenter les couches.

```mermaid
classDiagram
class PresentationLayer {
    <<Interface>>
    +UserAPI
    +PlaceAPI
}
class BusinessLogicLayer {
    +User
    +Place
    +Review
    +Amenity
}
class PersistenceLayer {
    +Repository
}
PresentationLayer --> BusinessLogicLayer : Facade Pattern
BusinessLogicLayer --> PersistenceLayer : Database Operations
```

### Diagramme de classes
```mermaid
classDiagram
class BaseModel {
    +UUID4 id
    +datetime created_at
    +datetime updated_at
    +save()
    +update(data)
}
class User {
    +str first_name
    +str last_name
    +str email
    +str password
    +bool is_admin
    +register()
    +update_profile()
}
class Place {
    +str title
    +str description
    +float price
    +float latitude
    +float longitude
    +create()
    +update()
}
class Review {
    +int rating
    +str comment
    +create()
}
class Amenity {
    +str name
    +str description
}
BaseModel <|-- User
BaseModel <|-- Place
BaseModel <|-- Review
BaseModel <|-- Amenity
User "1" --> "0..*" Place : owns
Place "1" *-- "0..*" Review : contains
User "1" --> "0..*" Review : writes
Place "0..*" o-- "0..*" Amenity : offers
```

### Diagramme de séquence
Ordre du flux : `User → API → Facade/BusinessLogic → Persistence → retour`.

```mermaid
sequenceDiagram
participant User
participant API
participant BusinessLogic
participant Persistence

User->>API: POST /users (register)
API->>BusinessLogic: validate & create User
BusinessLogic->>Persistence: save(user)
Persistence-->>BusinessLogic: confirm
BusinessLogic-->>API: return user
API-->>User: 201 Created
```

Produire les **quatre** séquences demandées : User Registration, Place Creation, Review Submission, Fetching a List of Places.

### Rendu et vérification
- Coller le code dans l'éditeur live [mermaid.live](https://mermaid.live) pour valider la syntaxe avant de committer.
- GitHub rend nativement les blocs ` ```mermaid ` dans les fichiers Markdown : le diagramme s'affiche directement dans le `README.md`.
- Alternative graphique : [draw.io](https://www.drawio.com/) pour dessiner à la souris (export PNG/SVG).

## Règles & style (linter)

Pas de code Python ici, donc pas de `pycodestyle`. La rigueur porte sur la **cohérence documentaire** et le **respect des conventions UML**.

### Conventions UML à respecter
- **Classes** : nom en `PascalCase` (`BaseModel`, `PlaceReview`). Attributs et méthodes en `snake_case` (cohérent avec le Python qui suivra en Partie 2).
- **Visibilité** : `+` public, `-` privé, `#` protégé. En Mermaid, le préfixe précède le type/nom.
- **Types explicites** : indiquer le type de chaque attribut (`+float price`, `+bool is_admin`) et le retour des méthodes quand pertinent.
- **Multiplicités** : toujours préciser sur les associations (`"1"`, `"0..*"`, `"1..*"`).
- **Sens des flèches** : la pointe indique la dépendance ou l'appartenance. Ne pas confondre composition (`*--`, cycle de vie lié) et agrégation (`o--`, indépendante).
- **Cohérence inter-diagrammes** : un nom d'entité ou de méthode doit être **identique** dans le package, la classe et la séquence. `create_place()` ne doit pas devenir `add_place()` ailleurs.

### Conventions Mermaid
- Un seul type de diagramme par bloc ` ```mermaid `.
- Déclarer les `participant` dans l'ordre d'apparition (gauche→droite) pour un diagramme de séquence lisible.
- Flèche pleine `->>` = appel synchrone ; flèche pointillée `-->>` = message de retour.

### Rigueur documentaire attendue
- Chaque diagramme est accompagné de **notes explicatives** : but du diagramme, composants impliqués, décisions de conception et leur justification.
- Terminologie et formatage constants sur tout le document (guides de style Microsoft / Google recommandés).
- Les règles métier du sujet (owner unique par place, review liée à user+place, UUID + timestamps partout) doivent être **fidèlement traduites** dans les diagrammes.

## En pratique

**Structure du dépôt Holberton :**
- Dépôt GitHub : `holbertonschool-hbnb`
- Répertoire de cette partie : `part1`
- Le livrable final (Task 3) compile package + classes + séquences + notes dans un document technique unique (Markdown, ou export PDF).

**Ordre de travail recommandé :**
1. Diagramme de packages (vue d'ensemble, cadre les couches).
2. Diagramme de classes (verrouille les entités et relations — c'est la référence pour la Partie 2).
3. Les quatre diagrammes de séquence (vérifient que les flux respectent bien le passage par la façade).
4. Compilation + introduction + notes.

**Pièges classiques :**
- **Sauter la façade** dans les séquences : l'API ne doit jamais appeler directement le repository. Faire transiter par la Business Logic / la façade.
- **Composition vs agrégation** : une `Review` n'existe pas sans son `Place` → composition. Une `Amenity` (« Wi-Fi ») existe indépendamment et est partagée → agrégation.
- **Oublier les timestamps et l'UUID** dans le diagramme de classes : ils sont exigés pour toutes les entités (audit).
- **Incohérence de noms** entre diagrammes : la source n°1 d'erreurs à l'implémentation.
- **Diagrammes trop pauvres** : ils doivent être assez détaillés pour *guider le code* de la Partie 2 — attributs typés, méthodes nommées, multiplicités présentes.
- **Password exposé** : le noter dans le modèle, mais garder en tête qu'il ne devra jamais sortir dans les réponses API (contrainte reprise en Partie 2).

## Ressources

**UML — bases**
- [[Concept Page] OOP - Introduction to UML](https://intranet.hbtn.io/concepts/1166)
- [[Concept Page] Software Architecture Patterns - Layered Architecture in Python](https://intranet.hbtn.io/concepts/1158)
- [[Concept Page] OOP - SOLID Principles](https://intranet.hbtn.io/concepts/1216)

**Diagrammes de packages**
- [UML Package Diagram Overview](https://www.uml-diagrams.org/package-diagrams.html)
- [UML Package Diagrams Guide (Visual Paradigm)](https://www.visual-paradigm.com/guide/uml-unified-modeling-language/what-is-package-diagram/)

**Diagrammes de classes**
- [UML Class Diagram Tutorial (Creately)](https://creately.com/blog/software-teams/class-diagram-tutorial/)
- [How to Draw UML Class Diagrams (Visual Paradigm)](https://www.visual-paradigm.com/guide/uml-unified-modeling-language/what-is-class-diagram/)

**Diagrammes de séquence**
- [UML Sequence Diagram Tutorial (Creately)](https://creately.com/guides/sequence-diagram-tutorial/)
- [Understanding Sequence Diagrams (uml-diagrams.org)](https://www.uml-diagrams.org/sequence-diagrams.html)

**Patron Facade & SOLID**
- [Facade Pattern Overview (Refactoring Guru)](https://refactoring.guru/design-patterns/facade)
- [SOLID Principles Explained in Plain English](https://www.freecodecamp.org/news/solid-principles-explained-in-plain-english/)

**Outils de diagrammes**
- [Mermaid.js Documentation](http://mermaid.js.org/)
- [Mermaid Live Editor](https://mermaid.live)
- [draw.io](https://www.drawio.com/)

**Rédaction technique**
- [Google Developer Documentation Style Guide](https://developers.google.com/style)
- [Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/welcome/)
