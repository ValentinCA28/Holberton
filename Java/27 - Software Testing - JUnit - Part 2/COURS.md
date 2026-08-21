# Cours — Software Testing : JUnit (Part 2)

Ce chapitre approfondit JUnit 5 : **tests paramétrés** pour couvrir plusieurs cas sans dupliquer le code, organisation avec `@Nested` et `@DisplayName`, assertions groupées (`assertAll`), gestion des **timeouts** et des **tags**, puis introduction aux **test doubles** et à **Mockito** pour isoler l'unité testée de ses dépendances. On passe de « je sais écrire un test » à « je sais concevoir une suite de tests lisible et robuste ».

## À retenir

### Les tests paramétrés : un test, plusieurs jeux de données
Écrire dix `@Test` quasi identiques pour `add(1,1)`, `add(2,3)`, `add(-1,1)`… est fastidieux et bruyant. Un **`@ParameterizedTest`** exécute la même méthode plusieurs fois avec des arguments différents fournis par une *source*. Chaque exécution est comptée comme un test distinct.

```java
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import static org.junit.jupiter.api.Assertions.assertTrue;

@ParameterizedTest
@ValueSource(ints = {2, 4, 6, 100})
void isEven_shouldBeTrue_forEvenNumbers(int number) {
    assertTrue(number % 2 == 0);
}
```

Il faut l'annotation `@ParameterizedTest` (et non `@Test`) **plus** au moins une source d'arguments.

### Les sources d'arguments
Le choix de la source dépend de la forme des données :

| Source | Fournit | Usage typique |
|---|---|---|
| `@ValueSource` | une seule valeur par appel (ints, longs, doubles, strings…) | cas simples à un paramètre. |
| `@CsvSource` | plusieurs colonnes par ligne, écrites en ligne | quelques cas avec entrée(s) + résultat attendu. |
| `@CsvFileSource` | mêmes colonnes lues depuis un fichier `.csv` | grands jeux de données. |
| `@EnumSource` | les valeurs d'une énumération | tester tous les cas d'un enum. |
| `@MethodSource` | des arguments produits par une méthode statique | données complexes (objets, listes). |
| `@NullSource` / `@EmptySource` | injecte `null` / valeur vide | tests des cas limites. |

`@CsvSource` — pratique pour associer entrées et sortie attendue :

```java
import org.junit.jupiter.params.provider.CsvSource;
import static org.junit.jupiter.api.Assertions.assertEquals;

@ParameterizedTest
@CsvSource({
    "2, 3, 5",
    "0, 0, 0",
    "-1, 1, 0"
})
void add_shouldReturnSum(int a, int b, int expected) {
    assertEquals(expected, new Calculator().add(a, b));
}
```

`@MethodSource` — quand les arguments sont des objets. La méthode source doit être `static` et renvoyer un `Stream<Arguments>` :

```java
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.Arguments;
import java.util.stream.Stream;

@ParameterizedTest
@MethodSource("provideStringsForLength")
void length_shouldMatch(String input, int expectedLength) {
    assertEquals(expectedLength, input.length());
}

static Stream<Arguments> provideStringsForLength() {
    return Stream.of(
        Arguments.of("abc", 3),
        Arguments.of("", 0),
        Arguments.of("hello", 5)
    );
}
```

Note : les tests paramétrés nécessitent la dépendance `junit-jupiter-params` (incluse dans l'agrégat `junit-jupiter`).

### Nommer et organiser : `@DisplayName` et `@Nested`
`@DisplayName` remplace le nom technique de la méthode par une phrase lisible dans les rapports, espaces et emojis permis :

```java
@Test
@DisplayName("A withdrawal larger than the balance is rejected")
void withdrawTooMuch() { /* ... */ }
```

`@Nested` permet de regrouper des tests dans des classes internes **non statiques**, pour structurer par contexte (« quand le compte est vide », « quand le compte est plein »). Cela produit une arborescence lisible dans l'IDE.

```java
@Nested
@DisplayName("When the account is empty")
class WhenEmpty {
    @Test
    void withdrawFails() { /* ... */ }
}
```

### `@Disabled` : désactiver temporairement
`@Disabled("reason")` neutralise un test (ou une classe) sans le supprimer. Toujours accompagner d'une raison. Ces tests apparaissent en « Skipped ». À utiliser avec parcimonie : un test désactivé qu'on oublie est un trou dans le filet.

### `assertAll` : vérifier tout d'un coup
Avec des assertions successives, la première qui échoue arrête le test — tu ne vois pas les suivantes. `assertAll` regroupe plusieurs vérifications et les évalue **toutes**, puis rapporte l'ensemble des échecs. Idéal pour valider plusieurs propriétés d'un même objet.

```java
import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertEquals;

@Test
void newUser_hasCorrectFields() {
    User u = new User("Ada", 36);
    assertAll("user",
        () -> assertEquals("Ada", u.getName()),
        () -> assertEquals(36, u.getAge())
    );
}
```

### Timeouts : borner la durée d'un test
Un test qui boucle sans fin bloque toute la suite. `assertTimeout` échoue si l'exécution dépasse une durée. `assertTimeoutPreemptively` interrompt en plus l'exécution dès le dépassement (utile contre les boucles infinies).

```java
import static org.junit.jupiter.api.Assertions.assertTimeout;
import java.time.Duration;

@Test
void completesQuickly() {
    assertTimeout(Duration.ofMillis(100), () -> service.compute());
}
```

On peut aussi utiliser l'annotation `@Timeout(1)` (en secondes) sur la méthode.

### Tags : filtrer les tests
`@Tag("slow")` étiquette un test. On peut ensuite ne lancer que certains groupes, par exemple exclure les tests lents en intégration continue rapide.

```java
@Test
@Tag("integration")
void talksToDatabase() { /* ... */ }
```
```bash
mvn test -Dgroups=integration          # ne joue que les tests tagués "integration"
mvn test -DexcludedGroups=slow         # exclut les tests tagués "slow"
```

### Test doubles : isoler l'unité
Un test unitaire doit tester **une** unité, pas ses dépendances (base de données, service réseau, horloge…). Un **test double** est un objet de remplacement qui simule une dépendance. Vocabulaire (d'après Gerard Meszaros / Martin Fowler) :

| Double | Rôle |
|---|---|
| **Dummy** | passé mais jamais utilisé (remplit une signature). |
| **Stub** | renvoie des réponses prédéfinies aux appels. |
| **Spy** | un stub qui enregistre en plus comment il a été appelé. |
| **Mock** | pré-programmé avec des attentes, vérifie les interactions. |
| **Fake** | implémentation allégée mais fonctionnelle (ex. base en mémoire). |

Pourquoi ? Pour rendre le test **rapide**, **déterministe** et **ciblé**. Si le test d'un `OrderService` échoue, on veut savoir que c'est `OrderService` le fautif, pas la base de données.

### Mockito
**Mockito** est la bibliothèque de mocking de référence en Java. Trois gestes clés :

1. **Créer un mock** : `mock(Type.class)`.
2. **Programmer un comportement** : `when(...).thenReturn(...)` (stubbing).
3. **Vérifier une interaction** : `verify(mock).method(...)`.

```java
import static org.mockito.Mockito.*;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

@Test
void getGreeting_usesRepository() {
    // Arrange : on crée un faux repository
    UserRepository repo = mock(UserRepository.class);
    when(repo.findNameById(1)).thenReturn("Ada");

    GreetingService service = new GreetingService(repo);

    // Act
    String greeting = service.greet(1);

    // Assert : sur le résultat...
    assertEquals("Hello, Ada!", greeting);
    // ...et sur l'interaction attendue avec la dépendance
    verify(repo).findNameById(1);
    verify(repo, never()).deleteById(anyInt());
}
```

`when(...).thenThrow(...)` simule une panne ; `verify(mock, times(2))` contrôle le nombre d'appels ; les *matchers* (`anyInt()`, `eq(...)`, `any()`) assouplissent les vérifications.

Avec l'extension JUnit 5 de Mockito, on peut injecter des mocks par annotation :

```java
import org.mockito.Mock;
import org.mockito.InjectMocks;
import org.mockito.junit.jupiter.MockitoExtension;
import org.junit.jupiter.api.extension.ExtendWith;

@ExtendWith(MockitoExtension.class)
class GreetingServiceTest {
    @Mock UserRepository repo;
    @InjectMocks GreetingService service; // reçoit repo dans son constructeur
    // ... tests
}
```

## Commandes & outils

### Dépendances Maven
```xml
<dependencies>
    <dependency>
        <groupId>org.junit.jupiter</groupId>
        <artifactId>junit-jupiter</artifactId>
        <version>5.10.2</version>
        <scope>test</scope>
    </dependency>
    <dependency>
        <groupId>org.mockito</groupId>
        <artifactId>mockito-core</artifactId>
        <version>5.11.0</version>
        <scope>test</scope>
    </dependency>
    <dependency>
        <groupId>org.mockito</groupId>
        <artifactId>mockito-junit-jupiter</artifactId>
        <version>5.11.0</version>
        <scope>test</scope>
    </dependency>
</dependencies>
```
`junit-jupiter` embarque déjà `junit-jupiter-params` : les tests paramétrés sont disponibles sans dépendance supplémentaire.

### Commandes utiles
```bash
mvn test                                  # toute la suite
mvn test -Dtest=CalculatorTest            # une classe
mvn test -Dgroups=fast                    # seulement les tests tagués "fast"
mvn test -DexcludedGroups=slow            # tout sauf les tests tagués "slow"
mvn clean test                            # nettoyage puis tests
```

### Flux d'un test paramétré
Surefire détecte `@ParameterizedTest`, résout la source (ValueSource, CsvSource, MethodSource…), puis appelle la méthode une fois par jeu de données. Chaque invocation est rapportée séparément :
```
[INFO] add_shouldReturnSum(int, int, int) -- [1] 2, 3, 5
[INFO] add_shouldReturnSum(int, int, int) -- [2] 0, 0, 0
```

## Règles & style (linter)

- **Style Java** : **Google Java Style** vérifié par **checkstyle** — indentation 2 espaces, pas de tabulation, pas d'imports wildcard hors static imports d'assertions/Mockito (tolérés dans les tests). Ligne ≤ 100 caractères.
- **Lancer le linter** :
  ```bash
  mvn checkstyle:check
  ```
- **Pas de `package`** si l'énoncé Holberton l'interdit. Sinon, garder l'arborescence `src/main/java` / `src/test/java`.
- **Fichiers `.java` uniquement**, une classe publique par fichier nommé comme la classe.
- **Classes de test suffixées `Test`** pour la découverte Surefire.
- **Méthodes source `@MethodSource` en `static`** et renvoyant un `Stream`/`Collection`.
- **Toujours documenter un `@Disabled`** avec une raison.

## En pratique

- **Nom du fichier** : `FooTest.java` teste `Foo.java`.
- **Piège des imports paramétrés** : ils sont dans `org.junit.jupiter.params.*`, pas dans `org.junit.jupiter.api.*`.
- **Piège `@MethodSource`** : la méthode doit être `static` (sauf configuration spéciale du cycle de vie `PER_CLASS`) et son nom doit correspondre exactement à la chaîne passée en argument.
- **Ne pas sur-mocker** : mocker un objet simple (une `String`, une `List`) est un anti-pattern. On mocke les dépendances **externes** ou coûteuses, pas les valeurs.
- **Piège du stubbing inutile** : avec `MockitoExtension` en mode strict, un `when(...)` jamais déclenché fait échouer le test (`UnnecessaryStubbingException`). C'est voulu : ça révèle du code de test mort.
- **`verify` vérifie l'interaction, pas la valeur** : combine assertions (sur le résultat) et `verify` (sur les appels aux dépendances).
- **`assertTimeoutPreemptively` vs `assertTimeout`** : le premier interrompt le thread (utile pour les boucles infinies), le second laisse finir puis échoue. Attention au premier avec du code sensible aux threads.
- **En-tête / Javadoc** : respecte les en-têtes imposés par l'énoncé Holberton.

## Ressources

- [JUnit 5 — Parameterized Tests](https://junit.org/junit5/docs/current/user-guide/#writing-tests-parameterized-tests)
- [JUnit 5 — Nested Tests](https://junit.org/junit5/docs/current/user-guide/#writing-tests-nested)
- [JUnit 5 — assertAll & assertions](https://junit.org/junit5/docs/current/user-guide/#writing-tests-assertions)
- [Mockito — documentation officielle (Javadoc)](https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html)
- [Martin Fowler — Mocks Aren't Stubs](https://martinfowler.com/articles/mocksArentStubs.html)
- [Baeldung — Mockito Series](https://www.baeldung.com/mockito-series)
- [Baeldung — Guide to JUnit 5 Parameterized Tests](https://www.baeldung.com/parameterized-tests-junit-5)
