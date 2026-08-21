# Cours — Software Testing : JUnit (Part 1)

Ce chapitre pose les bases du test unitaire en Java avec **JUnit 5** (aussi appelé *JUnit Jupiter*). L'objectif : savoir écrire une classe de test, poser des **assertions**, gérer le **cycle de vie** d'un test et lancer la suite via **Maven**. Le test unitaire n'est pas une corvée à ajouter après coup : c'est un filet de sécurité qui documente le comportement attendu de ton code et te prévient dès qu'une modification casse quelque chose.

## À retenir

### Pourquoi tester ?
Un **test unitaire** vérifie une petite unité de code (typiquement une méthode) de façon isolée, automatique et reproductible. Les bénéfices concrets :

- **Détection précoce des régressions** : si tu modifies une méthode et qu'un test échoue, tu sais immédiatement que tu as cassé un comportement attendu.
- **Documentation vivante** : un bon test montre *comment* utiliser une méthode et *ce qu'elle renvoie* dans tel cas. Contrairement à un commentaire, il ne ment jamais (sinon il échoue).
- **Confiance pour refactorer** : tu peux réorganiser le code interne sans peur, tant que les tests restent verts.

Analogie : les tests sont à ton code ce que les contrôles qualité sont à une chaîne de production. Chaque pièce (méthode) passe un gabarit avant d'être assemblée.

### JUnit 5, une architecture en trois modules
JUnit 5 n'est pas un bloc monolithique. Il se compose de trois sous-projets :

| Module | Rôle |
|---|---|
| **JUnit Platform** | Le socle qui lance les tests (moteur d'exécution, intégration Maven/Gradle/IDE). |
| **JUnit Jupiter** | Le nouveau modèle de programmation : les annotations `@Test`, `@BeforeEach`, les `Assertions`. C'est ce que tu écris. |
| **JUnit Vintage** | Un moteur de compatibilité pour faire tourner d'anciens tests JUnit 3/4. |

En pratique, tu écris du **Jupiter** et la **Platform** l'exécute. La dépendance à ajouter s'appelle `junit-jupiter`.

### L'anatomie d'un test : le patron AAA
Un test lisible suit presque toujours la structure **Arrange-Act-Assert** (AAA) :

1. **Arrange** (préparer) : on met en place les données et l'objet à tester.
2. **Act** (agir) : on appelle la méthode ciblée.
3. **Assert** (vérifier) : on compare le résultat obtenu au résultat attendu.

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class CalculatorTest {

    @Test
    void add_shouldReturnSum_whenGivenTwoPositives() {
        // Arrange
        Calculator calc = new Calculator();

        // Act
        int result = calc.add(2, 3);

        // Assert
        assertEquals(5, result);
    }
}
```

Remarque la convention de nommage : `methode_comportementAttendu_condition`. Le nom d'un test doit se lire comme une phrase qui décrit le contrat.

### Les assertions
Une **assertion** est une affirmation vérifiée par JUnit. Si elle est fausse, le test échoue en lançant un `AssertionError`. Elles se trouvent dans la classe statique `org.junit.jupiter.api.Assertions`. On les importe généralement en **static import** pour un code plus lisible.

Point de vigilance capital sur `assertEquals` : la signature est `assertEquals(expected, actual)`. **L'attendu vient en premier, l'obtenu en second.** Inverser les deux ne change pas le résultat (pass/fail) mais rend les messages d'erreur trompeurs (« expected 5 but was 3 » devient inversé).

| Assertion | Vérifie que… |
|---|---|
| `assertEquals(expected, actual)` | les deux valeurs sont égales (`equals`). |
| `assertNotEquals(unexpected, actual)` | les deux valeurs diffèrent. |
| `assertTrue(condition)` | la condition booléenne est vraie. |
| `assertFalse(condition)` | la condition booléenne est fausse. |
| `assertNull(object)` | la référence est `null`. |
| `assertNotNull(object)` | la référence n'est pas `null`. |
| `assertSame(expected, actual)` | même référence en mémoire (`==`). |
| `assertArrayEquals(expected, actual)` | deux tableaux ont mêmes éléments. |
| `assertThrows(Type.class, executable)` | l'exécution lève l'exception attendue. |

### Le piège des `float`/`double`
On ne compare jamais deux nombres à virgule flottante avec une égalité stricte : `0.1 + 0.2` ne vaut pas exactement `0.3` en binaire. JUnit fournit une surcharge avec une **tolérance** (delta) :

```java
assertEquals(0.3, 0.1 + 0.2, 1e-9); // ok à 1e-9 près
```

### Tester les exceptions avec `assertThrows`
Parfois le comportement correct *est* de lever une exception (argument invalide, division par zéro…). `assertThrows` capture l'exception, la retourne, et échoue si aucune (ou la mauvaise) n'est levée.

```java
import static org.junit.jupiter.api.Assertions.assertThrows;

@Test
void divide_shouldThrow_whenDividingByZero() {
    Calculator calc = new Calculator();
    ArithmeticException ex = assertThrows(
        ArithmeticException.class,
        () -> calc.divide(10, 0)
    );
    assertEquals("/ by zero", ex.getMessage());
}
```

Le second argument est un `Executable`, une lambda sans argument. On peut ensuite inspecter l'exception retournée (message, cause).

### Le cycle de vie d'un test
JUnit crée **une nouvelle instance de la classe de test pour chaque méthode `@Test`**. C'est volontaire : chaque test part d'un état propre et ne peut pas être pollué par un test précédent. Pour éviter de dupliquer le code de préparation, on utilise les annotations de cycle de vie :

| Annotation | Quand ? | Méthode statique ? |
|---|---|---|
| `@BeforeAll` | **une fois** avant tous les tests de la classe | oui (static) |
| `@BeforeEach` | avant **chaque** `@Test` | non |
| `@AfterEach` | après **chaque** `@Test` | non |
| `@AfterAll` | **une fois** après tous les tests | oui (static) |

`@BeforeAll`/`@AfterAll` doivent être `static` justement parce qu'elles tournent avant la création de toute instance. Usage typique : `@BeforeEach` pour instancier l'objet sous test, `@BeforeAll` pour ouvrir une ressource coûteuse (connexion, fichier) partagée.

```java
import org.junit.jupiter.api.*;

class AccountTest {

    private Account account;

    @BeforeAll
    static void setupClass() {
        System.out.println("Runs once before everything");
    }

    @BeforeEach
    void setup() {
        account = new Account(100); // fresh object per test
    }

    @Test
    void deposit_increasesBalance() {
        account.deposit(50);
        Assertions.assertEquals(150, account.getBalance());
    }

    @AfterEach
    void tearDown() {
        account = null;
    }

    @AfterAll
    static void tearDownClass() {
        System.out.println("Runs once after everything");
    }
}
```

Un test ne doit **jamais dépendre de l'ordre d'exécution** des autres. JUnit peut réordonner les tests ; l'isolation garantit la fiabilité.

## Commandes & outils

### La dépendance Maven
JUnit 5 s'ajoute via Maven dans le fichier `pom.xml`. L'artefact `junit-jupiter` est un agrégat qui embarque l'API, les assertions et le moteur d'exécution.

```xml
<dependencies>
    <dependency>
        <groupId>org.junit.jupiter</groupId>
        <artifactId>junit-jupiter</artifactId>
        <version>5.10.2</version>
        <scope>test</scope>
    </dependency>
</dependencies>
```

Le `<scope>test</scope>` signifie que JUnit n'est présent que pendant la compilation et l'exécution des tests, jamais dans le livrable final.

### Le plugin Surefire
C'est **Maven Surefire** qui découvre et lance les tests pendant la phase `test`. Pour JUnit 5, une version récente suffit (Surefire ≥ 2.22.0 gère nativement la Platform) :

```xml
<build>
    <plugins>
        <plugin>
            <groupId>org.apache.maven.plugins</groupId>
            <artifactId>maven-surefire-plugin</artifactId>
            <version>3.2.5</version>
        </plugin>
    </plugins>
</build>
```

Par convention, Surefire exécute les classes nommées `*Test`, `Test*` ou `*Tests` situées dans `src/test/java`.

### La structure de projet Maven standard
```
project/
├── pom.xml
├── src/
│   ├── main/java/        # le code de production
│   │   └── Calculator.java
│   └── test/java/        # les tests
│       └── CalculatorTest.java
```
La séparation `main`/`test` est fondamentale : le code de test n'est jamais livré, mais il a accès aux classes de `main`.

### Lancer les tests
```bash
mvn test          # compile et exécute tous les tests
mvn -q test       # mode "quiet", sortie réduite
mvn test -Dtest=CalculatorTest        # une seule classe de test
mvn test -Dtest=CalculatorTest#add_shouldReturnSum_whenGivenTwoPositives  # une seule méthode
mvn clean test    # nettoie target/ avant de tester
```

La sortie type indique le nombre de tests joués, réussis et échoués :
```
[INFO] Tests run: 4, Failures: 0, Errors: 0, Skipped: 0
[INFO] BUILD SUCCESS
```

Les rapports détaillés sont écrits dans `target/surefire-reports/`.

## Règles & style (linter)

- **Convention de style Java** : ce cursus suit le **Google Java Style Guide**, vérifié par **checkstyle**. Points principaux : indentation de **2 espaces** (jamais de tabulation), accolade ouvrante sur la même ligne, une déclaration par ligne, imports sans wildcard `*` (sauf usage explicite des static imports d'assertions, toléré dans les tests).
- **Lancer checkstyle** via Maven avec la configuration Google :
  ```bash
  mvn checkstyle:check
  ```
  ou en pointant une config : `mvn checkstyle:check -Dcheckstyle.config.location=google_checks.xml`.
- **Pas de `package`** si l'énoncé Holberton l'interdit : place tes fichiers sans déclaration `package` (default package) quand c'est demandé. Sinon, respecte l'arborescence `src/main/java` / `src/test/java`.
- **Fichiers `.java` uniquement** : chaque classe publique dans son propre fichier, nommé exactement comme la classe (`Calculator` → `Calculator.java`).
- **Nommage** : classes en `PascalCase`, méthodes et variables en `camelCase`, constantes en `UPPER_SNAKE_CASE`.
- **Toutes les classes de test se terminent par `Test`** pour être découvertes par Surefire.

## En pratique

- **Nom du fichier de test** : pour tester `Foo.java`, crée `FooTest.java`. C'est la convention Holberton et Maven.
- **Un test = une intention** : évite de tout empiler dans un `@Test`. Un test qui échoue doit pointer une cause unique.
- **N'écris pas de logique dans les tests** : pas de `if`, pas de boucle qui masque ce qui est vérifié. Si tu as besoin de tester plusieurs cas, ce sera l'objet du chapitre Part 2 (tests paramétrés).
- **Rends tes tests déterministes** : pas de dépendance à l'heure, au réseau, à un fichier externe non contrôlé, ni à l'ordre des tests.
- **Piège du `assertEquals` inversé** : mémorise `(expected, actual)`. Un message d'erreur inversé fait perdre du temps au débogage.
- **Piège de l'oubli du `static`** sur `@BeforeAll`/`@AfterAll` : JUnit lèvera une erreur à l'exécution.
- **Piège de l'import** : en JUnit 5, tout vient de `org.junit.jupiter.api.*`, **pas** de `org.junit.*` (qui est JUnit 4). Mélanger les deux est une source d'erreurs classique.
- **En-tête de fichier** : respecte les en-têtes/documentation imposés par l'énoncé Holberton (souvent une Javadoc de classe et de méthode).

## Ressources

- [JUnit 5 User Guide (documentation officielle)](https://junit.org/junit5/docs/current/user-guide/)
- [JUnit 5 — Annotations](https://junit.org/junit5/docs/current/user-guide/#writing-tests-annotations)
- [JUnit 5 — Assertions](https://junit.org/junit5/docs/current/user-guide/#writing-tests-assertions)
- [Javadoc — org.junit.jupiter.api.Assertions](https://junit.org/junit5/docs/current/api/org.junit.jupiter.api/org/junit/jupiter/api/Assertions.html)
- [Maven Surefire Plugin](https://maven.apache.org/surefire/maven-surefire-plugin/)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
- [Baeldung — A Guide to JUnit 5](https://www.baeldung.com/junit-5)
