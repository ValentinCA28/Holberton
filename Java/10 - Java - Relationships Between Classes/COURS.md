# Cours — Java : Relationships Between Classes

En programmation orientée objet, un programme n'est presque jamais **une** classe isolée : c'est un réseau de classes qui **se connaissent** et **collaborent**. Ce chapitre décrit les différents types de **relations** entre classes (association, agrégation, composition, dépendance, héritage, réalisation), comment les reconnaître, comment les traduire en code Java, et comment les lire sur un diagramme **UML**.

---

## À retenir

### 1. Pourquoi parler de « relations » ?

Une classe modélise un concept (`Car`, `Engine`, `Driver`). Mais un concept seul ne fait rien d'utile. Une `Car` **a** un `Engine`, **est** un `Vehicle`, **utilise** une `FuelStation`. Ces verbes — *a*, *est*, *utilise* — sont exactement les relations qu'on va nommer. Savoir les distinguer, c'est savoir **où placer les responsabilités** et **qui possède quoi** dans le cycle de vie des objets.

Les deux grandes familles à retenir :

| Famille | Question | Mot-clé |
|---|---|---|
| **is-a** (est-un) | « Un X est-il un type de Y ? » | héritage (`extends`), réalisation (`implements`) |
| **has-a** (a-un) | « Un X contient/possède-t-il un Y ? » | association, agrégation, composition |

### 2. L'association : « connaît un »

L'**association** est la relation la plus générale : un objet **connaît** un autre et peut lui envoyer des messages (appeler ses méthodes). Concrètement, une classe garde une **référence** vers une autre en attribut.

```java
public class Driver {
    private Car car;   // a Driver knows a Car

    public void drive() {
        car.start();   // sends a message to the associated object
    }
}
```

- **Multiplicité** : un `Driver` peut être associé à un `Car` (1-1), une `Library` à plusieurs `Book` (1-plusieurs), etc.
- **Direction** : l'association peut être **unidirectionnelle** (le `Driver` connaît la `Car` mais pas l'inverse) ou **bidirectionnelle** (chacun garde une référence vers l'autre).

L'agrégation et la composition sont deux **cas particuliers** d'association, qui précisent le lien de **possession** et de **cycle de vie**.

### 3. Agrégation vs composition : la question du cycle de vie

C'est la distinction la plus subtile — et la plus testée — du chapitre. Les deux expriment un « **a-un** » (whole/part, tout/partie), mais diffèrent sur **la vie et la mort** de la partie.

| | **Agrégation** | **Composition** |
|---|---|---|
| Nature | « a-un » faible | « a-un » fort |
| Le tout **possède** la partie ? | Non, il la **partage/utilise** | Oui, il la **possède exclusivement** |
| La partie survit au tout ? | **Oui** | **Non**, elle meurt avec lui |
| Analogie | Une `Team` et ses `Player` : si l'équipe se dissout, les joueurs existent toujours | Une `House` et ses `Room` : si on détruit la maison, les pièces n'ont plus de sens |
| UML | losange **vide** ◇ côté tout | losange **plein** ◆ côté tout |

**Agrégation** — la partie est fournie de l'extérieur, elle existe indépendamment :

```java
public class Team {
    private List<Player> players;   // players exist outside the team

    public Team(List<Player> players) {   // injected from outside
        this.players = players;
    }
}
```

**Composition** — le tout **crée** ses parties et les détruit avec lui :

```java
public class House {
    private final List<Room> rooms = new ArrayList<>();

    public House() {
        rooms.add(new Room("kitchen"));   // the House builds its own rooms
        rooms.add(new Room("bedroom"));   // they don't exist without the House
    }
}
```

> **Le test rapide** : « Si je détruis le tout, la partie a-t-elle encore un sens ? » Oui → agrégation. Non → composition.

### 4. La dépendance : « utilise » (le lien le plus faible)

Une **dépendance** existe quand une classe **utilise** une autre **temporairement**, sans la stocker en attribut — typiquement en **paramètre de méthode**, en variable locale, ou en type de retour.

```java
public class Printer {
    // Printer depends on Document, but does not hold one as a field
    public void print(Document doc) {
        System.out.println(doc.getText());
    }
}
```

Si la signature de `Document` change, `Printer` peut casser : il en **dépend**. Mais le lien est éphémère (le temps de l'appel), contrairement à une association qui persiste dans un attribut. En UML : une **flèche pointillée**.

### 5. L'héritage : « est-un » (`extends`)

L'**héritage** exprime un « **is-a** » : la sous-classe **est une sorte de** la super-classe et hérite de ses attributs et méthodes.

```java
public class Vehicle {
    protected int speed;
    public void move() { System.out.println("moving"); }
}

public class Car extends Vehicle {   // a Car IS-A Vehicle
    private int doors;
}
```

- Une `Car` peut utiliser `move()` et `speed` sans les redéfinir.
- Java n'autorise **qu'un seul parent** (`extends` unique) : pas d'héritage multiple de classes.
- **Piège de conception** : n'utilise l'héritage que pour un vrai « est-un ». Une `Stack` n'*est pas* vraiment une `ArrayList` même si c'est techniquement possible — préfère souvent la **composition** (« a-un ») à l'héritage. C'est le principe **« favor composition over inheritance »**.

### 6. La réalisation : implémenter une interface (`implements`)

La **réalisation** est un « est-un » de **contrat** : une classe s'engage à fournir les méthodes déclarées par une **interface**.

```java
public interface Drivable {
    void drive();   // contract, no body
}

public class Car implements Drivable {   // Car realizes the Drivable contract
    @Override
    public void drive() { System.out.println("vroom"); }
}
```

- Une classe peut implémenter **plusieurs** interfaces (`implements A, B, C`) — c'est la façon dont Java contourne l'absence d'héritage multiple de classes.
- En UML : une **flèche pointillée à triangle vide** vers l'interface.

### 7. Tableau récapitulatif des relations

| Relation | Sens | Force | Traduction Java | Symbole UML |
|---|---|---|---|---|
| **Dépendance** | « utilise » | très faible | paramètre / variable locale | flèche pointillée `- - ▷` |
| **Association** | « connaît » | faible | attribut référence | trait plein `——▷` |
| **Agrégation** | « a-un » (partagé) | moyenne | attribut injecté de l'extérieur | losange vide `◇——` |
| **Composition** | « a-un » (exclusif) | forte | attribut créé/détruit par le tout | losange plein `◆——` |
| **Héritage** | « est-un » | forte | `extends` | triangle plein `——▷` |
| **Réalisation** | « est-un contrat » | forte | `implements` | triangle vide pointillé `- -▷` |

### 8. Couplage et cohésion

Ces relations déterminent la **qualité** de ton design :

- **Couplage (coupling)** : degré de dépendance entre classes. Un couplage **fort** (composition, héritage) rend le code rigide : changer une classe force à changer les autres. Vise un couplage **faible** quand c'est possible.
- **Cohésion (cohesion)** : degré auquel une classe a **une seule responsabilité claire**. Vise une cohésion **forte**.

> Règle de conception : **low coupling, high cohesion**. Les bonnes relations sont celles qui gardent chaque classe focalisée et remplaçable.

---

## Commandes & outils

### Compiler plusieurs classes liées

Quand des classes se référencent, `javac` résout automatiquement les dépendances si les fichiers sont dans le même dossier. On peut compiler tout d'un coup :

```bash
javac *.java        # compiles every .java in the folder
java Main           # runs the class holding main
```

`javac` compile aussi les classes dépendantes à la demande : `javac Main.java` compilera `Car.java` si `Main` l'utilise et qu'il est trouvable.

### Snippet complet — les relations en action

```java
// Engine.java
public class Engine {
    private int horsepower;
    public Engine(int hp) { this.horsepower = hp; }
    public void start() { System.out.println("Engine started (" + horsepower + "hp)"); }
}

// Vehicle.java
public class Vehicle {                       // parent for inheritance
    protected String name;
    public Vehicle(String name) { this.name = name; }
    public void describe() { System.out.println("Vehicle: " + name); }
}

// Car.java
public class Car extends Vehicle {           // inheritance: Car IS-A Vehicle
    private final Engine engine;             // composition: Car OWNS its Engine

    public Car(String name, int hp) {
        super(name);
        this.engine = new Engine(hp);        // created by the Car -> composition
    }

    public void turnKey(Driver d) {          // dependency: uses a Driver briefly
        System.out.println(d.getName() + " turns the key");
        engine.start();
    }
}

// Driver.java
public class Driver {
    private String name;
    public Driver(String name) { this.name = name; }
    public String getName() { return name; }
}

// Main.java
public class Main {
    public static void main(String[] args) {
        Car car = new Car("Tesla", 480);
        Driver alex = new Driver("Alex");     // exists independently
        car.turnKey(alex);
        car.describe();
    }
}
```

- `Car extends Vehicle` → **héritage**.
- `Car` crée son `Engine` dans le constructeur → **composition** (l'`Engine` meurt avec la `Car`).
- `Driver` est passé en paramètre → **dépendance**.

---

## Règles & style (linter)

Ce chapitre est **théorique/conceptuel**, mais s'il comporte des tâches de code, les contraintes Holberton habituelles pour Java s'appliquent :

- **Un fichier `.java` par classe `public`**, et le **nom du fichier = nom de la classe** (`Car` → `Car.java`, casse comprise).
- **Pas de `package`** en tête de fichier (les IDE en ajoutent souvent : à supprimer).
- On **n'upload jamais les `.class`** (bytecode généré) : seulement les `.java` sources.
- Le code doit **compiler proprement avec `javac` sur Ubuntu 20.04**.
- **Convention Google Java Style / checkstyle** : indentation 2 espaces, une classe par fichier, accolade ouvrante en fin de ligne, noms de classes en `PascalCase`, attributs/méthodes en `camelCase`, constantes en `UPPER_CASE`. Lancer un linter checkstyle :

```bash
java -jar checkstyle.jar -c /google_checks.xml *.java
```

- Un `README.md` à la racine du projet est **obligatoire** (règle du dépôt Holberton).

---

## En pratique

### Comment choisir la bonne relation

1. **« est-un » clair et durable** → héritage (`extends`) ou réalisation (`implements`).
2. **« a-un » où le tout crée/détruit la partie** → composition (attribut créé dans le constructeur).
3. **« a-un » où la partie vient de l'extérieur et lui survit** → agrégation (attribut injecté).
4. **« utilise juste le temps d'un appel »** → dépendance (paramètre de méthode).

### Pièges classiques

- **Confondre agrégation et composition.** Le seul critère fiable est le **cycle de vie** de la partie : meurt-elle avec le tout ? Si oui, composition.
- **Abuser de l'héritage.** L'héritage crée le couplage le plus fort. Beaucoup de « est-un » apparents sont en réalité des « a-un » (composition). Demande-toi toujours : « ma sous-classe peut-elle **remplacer** son parent partout sans surprise ? » (principe de substitution de Liskov). Sinon, compose.
- **Associations bidirectionnelles non maîtrisées** : deux classes qui se pointent mutuellement compliquent la synchronisation et peuvent créer des cycles. Préfère l'unidirectionnel quand une seule direction suffit.
- **Oublier `@Override`** quand tu redéfinis une méthode héritée (voir le chapitre *Overriding and Overloading*).
- **Confondre héritage et réalisation** : `extends` pour une classe/comportement hérité, `implements` pour un contrat d'interface.

---

## Ressources

Références fiables :

- [Oracle — The Java™ Tutorials : Inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
- [Oracle — The Java™ Tutorials : Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
- [Baeldung — Composition, Aggregation, and Association in Java](https://www.baeldung.com/java-composition-aggregation-association)
- [UML Class Diagram Relationships (association, aggregation, composition, dependency)](https://www.uml-diagrams.org/association.html)
- [Refactoring Guru — Relations Between Objects](https://refactoring.guru/design-patterns/what-is-object-oriented-programming)
