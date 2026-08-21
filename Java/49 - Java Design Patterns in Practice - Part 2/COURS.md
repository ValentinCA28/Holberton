# Cours — Java Design Patterns in Practice - Part 2

Cette seconde partie se concentre sur les patrons **behavioral** (comportementaux) : comment les objets communiquent, se répartissent les responsabilités et font varier leurs algorithmes à l'exécution. Ce sont les patrons qui rendent le code souple face au changement de comportement.

## À retenir

### Ce que résolvent les patrons comportementaux

Les patrons behavioral traitent de la **collaboration entre objets** : qui appelle qui, comment un traitement circule, comment remplacer un algorithme sans toucher au reste. Ils remplacent souvent de gros `if/else` ou `switch` par du polymorphisme.

| Pattern | Problème résolu | Signe qu'il faut l'utiliser |
|---|---|---|
| **Strategy** | Rendre un algorithme interchangeable | `switch` sur un « type de calcul » |
| **Observer** | Notifier des abonnés d'un changement d'état | « quand X change, prévenir A, B, C » |
| **Command** | Encapsuler une action en objet (undo, queue, log) | Boutons, files de tâches, historique |
| **Template Method** | Fixer le squelette d'un algorithme, varier les étapes | Étapes communes, détails variables |
| **State** | Changer de comportement selon un état interne | Machine à états, `if (state == ...)` partout |
| **Iterator** | Parcourir une collection sans exposer sa structure | Itération custom sur une structure |
| **Chain of Responsibility** | Faire passer une requête dans une chaîne de handlers | Validation/middleware en pipeline |
| **Mediator** | Centraliser la communication entre objets | Objets trop interconnectés |

### La différence clé Strategy vs State

Les deux ont la même **structure** (délégation à un objet interchangeable) mais une **intention** opposée :

- **Strategy** : *le client choisit* explicitement l'algorithme (tri rapide vs tri fusion). Les stratégies s'ignorent entre elles.
- **State** : *l'objet change son propre comportement* automatiquement quand son état interne évolue (distributeur : `NoCoin → HasCoin → Dispensing`). Les états se connaissent et déclenchent les transitions.

### Le principe de Hollywood

*« Don't call us, we'll call you »* — au cœur de **Template Method** et **Observer** : c'est le framework/la classe de base qui appelle ton code, pas l'inverse. Ça inverse le contrôle et réduit le couplage.

## Commandes & outils

```bash
mvn compile
mvn test                                   # exécute les tests JUnit
mvn exec:java -Dexec.mainClass="com.holberton.Main"
```

### Strategy — algorithme injectable

```java
@FunctionalInterface
interface DiscountStrategy {
    double apply(double price);
}

class Cart {
    private DiscountStrategy discount = price -> price;   // pas de remise par défaut

    void setDiscount(DiscountStrategy s) { this.discount = s; }
    double checkout(double price) { return discount.apply(price); }
}

// Usage : les lambdas sont des stratégies naturelles en Java 8+
Cart cart = new Cart();
cart.setDiscount(price -> price * 0.9);   // 10 % de remise
System.out.println(cart.checkout(100));   // 90.0
```

### Observer — publication/abonnement

```java
interface Observer {
    void update(double temperature);
}

class WeatherStation {
    private final List<Observer> observers = new ArrayList<>();
    private double temperature;

    void subscribe(Observer o) { observers.add(o); }
    void unsubscribe(Observer o) { observers.remove(o); }

    void setTemperature(double t) {
        this.temperature = t;
        observers.forEach(o -> o.update(t));   // notification automatique
    }
}

class Display implements Observer {
    private final String name;
    Display(String name) { this.name = name; }
    public void update(double t) { System.out.println(name + ": " + t + "°C"); }
}
```

### Command — encapsuler une action (avec undo)

```java
interface Command {
    void execute();
    void undo();
}

class Light {
    void on() { System.out.println("Light on"); }
    void off() { System.out.println("Light off"); }
}

class LightOnCommand implements Command {
    private final Light light;
    LightOnCommand(Light light) { this.light = light; }
    public void execute() { light.on(); }
    public void undo() { light.off(); }
}

class RemoteControl {
    private final Deque<Command> history = new ArrayDeque<>();
    void press(Command c) { c.execute(); history.push(c); }
    void undoLast() { if (!history.isEmpty()) history.pop().undo(); }
}
```

### Template Method — squelette figé, étapes variables

```java
abstract class DataProcessor {
    // Template method : l'ordre est fixé, "final" pour empêcher la surcharge
    public final void process() {
        readData();
        transform();
        writeData();
    }

    protected abstract void readData();
    protected abstract void transform();
    protected void writeData() { System.out.println("Writing..."); } // hook par défaut
}

class CsvProcessor extends DataProcessor {
    protected void readData() { System.out.println("Read CSV"); }
    protected void transform() { System.out.println("Transform CSV"); }
}
```

### State — comportement piloté par l'état

```java
interface State {
    void insertCoin(VendingMachine m);
    void dispense(VendingMachine m);
}

class NoCoinState implements State {
    public void insertCoin(VendingMachine m) { m.setState(new HasCoinState()); }
    public void dispense(VendingMachine m) { System.out.println("Insert a coin first"); }
}

class HasCoinState implements State {
    public void insertCoin(VendingMachine m) { System.out.println("Coin already inserted"); }
    public void dispense(VendingMachine m) {
        System.out.println("Dispensing...");
        m.setState(new NoCoinState());
    }
}

class VendingMachine {
    private State state = new NoCoinState();
    void setState(State s) { this.state = s; }
    void insertCoin() { state.insertCoin(this); }
    void dispense() { state.dispense(this); }
}
```

### Chain of Responsibility — pipeline de handlers

```java
abstract class Handler {
    protected Handler next;
    Handler linkTo(Handler next) { this.next = next; return next; }

    abstract boolean handle(String request);

    protected boolean passToNext(String request) {
        return next == null || next.handle(request);
    }
}

class NotEmptyHandler extends Handler {
    boolean handle(String r) {
        if (r == null || r.isEmpty()) { System.out.println("Empty!"); return false; }
        return passToNext(r);
    }
}
```

### Iterator — l'API standard Java

Java fournit déjà `Iterator<E>` et `Iterable<E>` ; les implémenter permet le `for-each` :

```java
class Range implements Iterable<Integer> {
    private final int start, end;
    Range(int start, int end) { this.start = start; this.end = end; }

    public Iterator<Integer> iterator() {
        return new Iterator<>() {
            private int current = start;
            public boolean hasNext() { return current < end; }
            public Integer next() { return current++; }
        };
    }
}

for (int i : new Range(0, 3)) System.out.println(i);   // 0 1 2
```

## Règles & style (linter)

Mêmes conventions Java que les autres chapitres, vérifiées par **Checkstyle** (profil **Google Java Style**) :

- Indentation 4 espaces ; accolades K&R.
- `PascalCase` (classes), `camelCase` (méthodes/variables), `UPPER_SNAKE_CASE` (constantes).
- Une classe publique par fichier ; Javadoc sur l'API publique.
- `@FunctionalInterface` sur les interfaces à méthode unique utilisées comme lambdas.
- `@Override` systématique sur les redéfinitions.
- Pas d'imports étoilés.

Commandes de vérification :

```bash
mvn checkstyle:check
java -jar checkstyle.jar -c /google_checks.xml src/main/java
java -jar google-java-format.jar --replace src/main/java/**/*.java
```

## En pratique

**Choisir le bon patron comportemental :**

- Algorithme à choisir librement → **Strategy** (souvent une simple lambda en Java 8+).
- Un changement d'état à diffuser → **Observer**.
- Action à mettre en file, journaliser ou annuler → **Command**.
- Squelette commun, détails variables → **Template Method**.
- Comportement qui dépend d'un état et transite → **State**.
- Parcours custom d'une structure → **Iterator** (utilise `Iterable`).
- Traitements enchaînés (validation, middleware) → **Chain of Responsibility**.

**Pièges classiques :**

- **Observer et fuites mémoire** : oublier de `unsubscribe` garde les observateurs vivants. Pense au désabonnement (ou `WeakReference`).
- **Strategy quand une lambda suffit** : en Java moderne, pas besoin d'une classe par stratégie triviale.
- **State vs Strategy confondus** : vérifie l'*intention* (qui décide du changement).
- **Template Method non `final`** : la méthode-squelette doit être `final` pour que les sous-classes ne cassent pas l'ordre.
- **Chain sans fin** : toujours prévoir la sortie de chaîne (`next == null`).

**Contraintes Holberton :**

- Respecter noms de classes/packages et signatures imposés par chaque tâche.
- Une classe publique par fichier `.java` ; Javadoc attendue par le checker.
- Compiler et exécuter proprement avec la version Java du projet.

## Ressources

- [Refactoring Guru — Behavioral Patterns](https://refactoring.guru/design-patterns/behavioral-patterns) — Strategy, Observer, Command, State, etc.
- [Baeldung — Behavioral Design Patterns in Java](https://www.baeldung.com/java-behavioral-patterns) — implémentations Java.
- [Oracle — The Java Tutorials](https://docs.oracle.com/javase/tutorial/) — collections et `Iterator`.
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html).
- *Head First Design Patterns* (O'Reilly) — chapitres Strategy, Observer, Command, State.
