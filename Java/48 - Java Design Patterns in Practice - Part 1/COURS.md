# Cours — Java Design Patterns in Practice - Part 1

Après la théorie, place à la pratique. Cette première partie met en œuvre les patrons **creational** (création d'objets) et **structural** (composition d'objets) dans des cas concrets. On apprend à reconnaître le problème, choisir le bon patron, et l'écrire proprement en Java.

## À retenir

### De la théorie à la pratique

Un pattern ne s'applique pas parce qu'il est « joli ». On part toujours d'un **problème** :

1. **Symptôme** : duplication, couplage fort, constructeur qui explose, `if/else` qui grossit, code rigide à faire évoluer.
2. **Diagnostic** : quelle partie du code doit varier indépendamment du reste ?
3. **Remède** : le pattern qui isole ce point de variation.

### Patrons creational en pratique

| Pattern | Problème résolu | Signe qu'il faut l'utiliser |
|---|---|---|
| **Factory Method** | Créer un objet sans coupler le client à sa classe concrète | `new` d'une classe concrète disséminé partout |
| **Abstract Factory** | Créer des **familles** d'objets cohérents | Plusieurs produits liés (bouton + fenêtre + menu par OS) |
| **Builder** | Construire un objet complexe étape par étape | Constructeur à 4+ paramètres, beaucoup d'optionnels |
| **Prototype** | Créer par **clonage** d'un objet existant | Instanciation coûteuse, ou configuration à dupliquer |
| **Singleton** | Une instance unique partagée | Ressource unique (config, cache, pool) |

### Patrons structural en pratique

| Pattern | Problème résolu | Analogie |
|---|---|---|
| **Adapter** | Rendre compatibles deux interfaces | Adaptateur de prise électrique |
| **Decorator** | Ajouter des fonctions dynamiquement | Habiller un mannequin (couche par couche) |
| **Facade** | Simplifier l'accès à un sous-système complexe | Standardiste d'une entreprise |
| **Composite** | Traiter objet simple et groupe d'objets pareillement | Arborescence de fichiers/dossiers |
| **Proxy** | Contrôler l'accès à un objet | Carte bancaire (proxy du compte) |
| **Bridge** | Découpler abstraction et implémentation | Télécommande / appareil |

### Le fil rouge : composition over inheritance

La plupart des patrons structuraux reposent sur le même principe : **assembler des objets** plutôt qu'empiler des sous-classes. Un `BufferedReader` *contient* un `Reader` (composition) au lieu d'en *hériter*. C'est plus flexible : on combine les briques à l'exécution.

## Commandes & outils

Projet Maven typique pour ces exercices :

```bash
mvn archetype:generate -DgroupId=com.holberton -DartifactId=patterns \
    -DarchetypeArtifactId=maven-archetype-quickstart -DinteractiveMode=false
cd patterns
mvn compile
mvn test
mvn exec:java -Dexec.mainClass="com.holberton.App"
```

### Abstract Factory — familles de produits

```java
// Produits abstraits
interface Button { void render(); }
interface Checkbox { void render(); }

// Famille "Dark"
class DarkButton implements Button {
    public void render() { System.out.println("Dark button"); }
}
class DarkCheckbox implements Checkbox {
    public void render() { System.out.println("Dark checkbox"); }
}

// Fabrique abstraite
interface UIFactory {
    Button createButton();
    Checkbox createCheckbox();
}

class DarkThemeFactory implements UIFactory {
    public Button createButton() { return new DarkButton(); }
    public Checkbox createCheckbox() { return new DarkCheckbox(); }
}

// Client : ignore les classes concrètes
class Application {
    private final Button button;
    private final Checkbox checkbox;

    Application(UIFactory factory) {
        this.button = factory.createButton();
        this.checkbox = factory.createCheckbox();
    }

    void renderUI() { button.render(); checkbox.render(); }
}
```

### Builder — validation à la construction

```java
public final class User {
    private final String name;      // requis
    private final String email;     // requis
    private final int age;          // optionnel

    private User(Builder b) {
        this.name = b.name;
        this.email = b.email;
        this.age = b.age;
    }

    public static Builder builder(String name, String email) {
        return new Builder(name, email);
    }

    public static final class Builder {
        private final String name;
        private final String email;
        private int age = 0;

        private Builder(String name, String email) {
            this.name = Objects.requireNonNull(name);
            this.email = Objects.requireNonNull(email);
        }

        public Builder age(int age) {
            if (age < 0) throw new IllegalArgumentException("age < 0");
            this.age = age;
            return this;
        }

        public User build() { return new User(this); }
    }
}
```

### Prototype — clonage

```java
interface Shape extends Cloneable {
    Shape cloneShape();
}

class Circle implements Shape {
    int radius;
    Circle(int r) { this.radius = r; }

    public Shape cloneShape() {
        return new Circle(this.radius);   // copie explicite (préférée à Object.clone())
    }
}
```

### Facade — masquer la complexité

```java
// Sous-système complexe
class VideoDecoder { void decode(String f) { } }
class AudioMixer { void mix(String f) { } }
class SubtitleLoader { void load(String f) { } }

// Facade : une porte d'entrée simple
class MediaPlayerFacade {
    private final VideoDecoder video = new VideoDecoder();
    private final AudioMixer audio = new AudioMixer();
    private final SubtitleLoader subs = new SubtitleLoader();

    public void play(String file) {
        video.decode(file);
        audio.mix(file);
        subs.load(file);
    }
}

// Client
new MediaPlayerFacade().play("movie.mp4");
```

### Composite — arbres d'objets

```java
interface FileNode {
    int size();
}

class Document implements FileNode {
    private final int bytes;
    Document(int bytes) { this.bytes = bytes; }
    public int size() { return bytes; }
}

class Folder implements FileNode {
    private final List<FileNode> children = new ArrayList<>();
    void add(FileNode node) { children.add(node); }
    public int size() {
        return children.stream().mapToInt(FileNode::size).sum();
    }
}
```

### Proxy — contrôle d'accès / lazy loading

```java
interface Image { void display(); }

class RealImage implements Image {
    private final String path;
    RealImage(String path) { this.path = path; load(); }
    private void load() { System.out.println("Loading " + path); }
    public void display() { System.out.println("Displaying " + path); }
}

class LazyImageProxy implements Image {
    private final String path;
    private RealImage real;   // chargé seulement au premier display()

    LazyImageProxy(String path) { this.path = path; }

    public void display() {
        if (real == null) real = new RealImage(path);
        real.display();
    }
}
```

## Règles & style (linter)

Conventions Java appliquées aux projets Holberton, vérifiées par **Checkstyle** (souvent le profil **Google Java Style**) :

- Indentation **4 espaces**, pas de tabulations.
- Classes `PascalCase`, méthodes/variables `camelCase`, constantes `UPPER_SNAKE_CASE`.
- Une classe publique par fichier ; nom de fichier == nom de la classe.
- **Javadoc** obligatoire sur classes et méthodes publiques.
- Champs privés + accès contrôlé (`final` quand possible pour l'immutabilité).
- Pas d'imports étoilés ; imports triés.

Commandes :

```bash
mvn checkstyle:check                        # échoue si violations
mvn checkstyle:checkstyle                    # rapport HTML dans target/site
java -jar google-java-format.jar --replace   # reformate le code
```

## En pratique

**Choisir le bon patron creational :**

- Un seul objet, création simple → `new` suffit, pas de pattern.
- Choix de classe concrète à l'exécution → **Factory Method**.
- Familles d'objets cohérents (thème, OS, driver) → **Abstract Factory**.
- Beaucoup de paramètres optionnels → **Builder**.
- Copie d'un objet configuré → **Prototype**.

**Choisir le bon patron structural :**

- Interface incompatible d'une lib externe → **Adapter**.
- Empiler des comportements optionnels → **Decorator**.
- API compliquée à simplifier → **Facade**.
- Structure hiérarchique uniforme → **Composite**.
- Chargement paresseux, cache, sécurité, log d'accès → **Proxy**.

**Pièges classiques :**

- **Builder sur un objet trivial** : sur-ingénierie ; garde-le pour les objets vraiment complexes.
- **Facade qui devient un God object** : elle doit *déléguer*, pas contenir la logique métier.
- **Adapter vs Decorator** : l'Adapter *change* l'interface, le Decorator la *conserve* en ajoutant du comportement.
- **Object.clone()** est piégeux (copie superficielle, `Cloneable` mal conçu) : préfère un constructeur de copie ou une méthode `copy()` explicite.

**Contraintes Holberton :**

- Respecter les noms de packages/classes imposés par chaque tâche.
- Une classe publique = un fichier `.java`.
- Compiler proprement avec la version Java du projet ; fournir la Javadoc attendue.

## Ressources

- [Refactoring Guru — Creational Patterns](https://refactoring.guru/design-patterns/creational-patterns) — Factory, Builder, Prototype, Singleton.
- [Refactoring Guru — Structural Patterns](https://refactoring.guru/design-patterns/structural-patterns) — Adapter, Decorator, Facade, Composite, Proxy.
- [Baeldung — Java Design Patterns](https://www.baeldung.com/java-design-patterns) — exemples Java.
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html).
- *Head First Design Patterns* (O'Reilly) — pédagogie et exemples Java.
