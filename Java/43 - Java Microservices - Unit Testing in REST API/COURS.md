# Cours — Java Microservices : Unit Testing in REST API

Ce chapitre couvre les tests automatisés d'une API REST Spring Boot : tester la logique métier de façon isolée avec **JUnit 5** et **Mockito**, tester la couche web (les controllers) avec **@WebMvcTest** et **MockMvc**, et enfin lancer des tests d'intégration bout en bout avec **@SpringBootTest**. L'objectif est d'écrire des tests rapides, fiables et ciblés pour chaque couche de l'application.

## À retenir

### Pourquoi tester une API REST ?
Une API REST est un contrat exposé à des clients. Une régression silencieuse (un status code qui change, un champ JSON qui disparaît, une validation qui saute) casse des consommateurs sans que le code ne « plante ». Les tests automatisés figent ce contrat : ils échouent *avant* la mise en production, pas après.

On distingue plusieurs niveaux de test, souvent représentés par la **pyramide des tests** :

| Niveau | Ce qu'on teste | Vitesse | Outils |
|--------|----------------|---------|--------|
| Unitaire | Une classe isolée (service, mapper) | Très rapide | JUnit + Mockito |
| Tranche web (slice) | La couche controller uniquement | Rapide | `@WebMvcTest` + `MockMvc` |
| Intégration | L'application complète (contexte Spring, DB) | Lent | `@SpringBootTest` |

La règle : **beaucoup** de tests unitaires, **quelques** tests de tranche, **peu** de tests d'intégration.

### JUnit 5 (Jupiter)
JUnit 5 est le framework de test standard. Les annotations essentielles :

| Annotation | Rôle |
|------------|------|
| `@Test` | Marque une méthode de test |
| `@BeforeEach` / `@AfterEach` | Exécuté avant/après **chaque** test (préparer/nettoyer) |
| `@BeforeAll` / `@AfterAll` | Exécuté une fois avant/après **toute** la classe (méthode `static`) |
| `@DisplayName("...")` | Nom lisible du test dans le rapport |
| `@Disabled` | Désactive temporairement un test |
| `@ParameterizedTest` | Exécute le même test avec plusieurs jeux de données |

Les assertions se trouvent dans `org.junit.jupiter.api.Assertions` : `assertEquals`, `assertTrue`, `assertNotNull`, `assertThrows`, etc. On préfère souvent **AssertJ** (`assertThat(...).isEqualTo(...)`) pour sa lisibilité fluide.

### Le pattern AAA (Arrange – Act – Assert)
Chaque test suit trois temps : on **prépare** le contexte (Arrange), on **exécute** l'action testée (Act), on **vérifie** le résultat (Assert). Cette structure rend les tests lisibles et faciles à maintenir.

```java
@Test
void add_shouldReturnSum() {
    // Arrange
    Calculator calc = new Calculator();
    // Act
    int result = calc.add(2, 3);
    // Assert
    assertEquals(5, result);
}
```

### Mockito : isoler la classe testée
Un service dépend souvent d'un repository ou d'un autre service. Pour tester le service **seul**, on remplace ses dépendances par des **mocks** : des objets factices dont on programme le comportement. C'est comme tester un moteur sur un banc d'essai avec de faux capteurs plutôt que dans la voiture entière.

- `@Mock` : crée un mock d'une dépendance.
- `@InjectMocks` : instancie la classe testée et y injecte les mocks.
- `@ExtendWith(MockitoExtension.class)` : active Mockito dans un test JUnit 5.
- `when(...).thenReturn(...)` : programme la réponse d'un mock (**stubbing**).
- `verify(...)` : vérifie qu'une méthode a bien été appelée.
- `any()`, `eq()` : *argument matchers* pour cibler les appels.

```java
@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @Test
    void getUser_whenExists_returnsUser() {
        User expected = new User(1L, "Alice");
        when(userRepository.findById(1L)).thenReturn(Optional.of(expected));

        User actual = userService.getUser(1L);

        assertEquals("Alice", actual.getName());
        verify(userRepository).findById(1L);
    }

    @Test
    void getUser_whenMissing_throws() {
        when(userRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(UserNotFoundException.class, () -> userService.getUser(99L));
    }
}
```

### @WebMvcTest + MockMvc : tester la couche controller
`@WebMvcTest` charge **uniquement** la tranche web (controllers, filtres, `@ControllerAdvice`, converters JSON) — pas les services ni la base de données. C'est beaucoup plus rapide que démarrer toute l'application. Les dépendances du controller (les services) sont fournies via des mocks (`@MockBean`).

`MockMvc` simule des requêtes HTTP sans démarrer de vrai serveur : on envoie une requête et on vérifie le status, les headers et le corps JSON de la réponse.

```java
@WebMvcTest(UserController.class)
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private UserService userService;

    @Test
    void getUser_returns200AndJson() throws Exception {
        when(userService.getUser(1L)).thenReturn(new User(1L, "Alice"));

        mockMvc.perform(get("/users/1"))
               .andExpect(status().isOk())
               .andExpect(jsonPath("$.name").value("Alice"));
    }

    @Test
    void getUser_whenMissing_returns404() throws Exception {
        when(userService.getUser(99L)).thenThrow(new UserNotFoundException(99L));

        mockMvc.perform(get("/users/99"))
               .andExpect(status().isNotFound());
    }
}
```

Note : dans Spring Boot 3.4+, `@MockBean` est déprécié au profit de `@MockitoBean` (même rôle).

### @SpringBootTest : le test d'intégration
`@SpringBootTest` démarre le **contexte Spring complet**. On l'utilise pour vérifier que toutes les couches (controller → service → repository → base) fonctionnent ensemble. Avec `webEnvironment = RANDOM_PORT`, un vrai serveur embarqué démarre et on peut appeler l'API avec `TestRestTemplate` ou `WebTestClient`. Souvent couplé à une base en mémoire (**H2**) pour ne pas dépendre d'une DB externe.

```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class UserApiIntegrationTest {

    @Autowired
    private TestRestTemplate restTemplate;

    @Test
    void createAndFetchUser() {
        User created = restTemplate.postForObject("/users", new User(null, "Bob"), User.class);
        assertNotNull(created.getId());

        User fetched = restTemplate.getForObject("/users/" + created.getId(), User.class);
        assertEquals("Bob", fetched.getName());
    }
}
```

### Choisir le bon outil

| Besoin | Outil |
|--------|-------|
| Tester une méthode de service isolée | JUnit + Mockito (`@Mock`, `@InjectMocks`) |
| Tester le mapping HTTP/JSON d'un controller | `@WebMvcTest` + `MockMvc` + `@MockBean` |
| Vérifier tout le flux avec une vraie DB | `@SpringBootTest` + `TestRestTemplate` |

## Commandes & outils

### Dépendance Maven
Le starter `spring-boot-starter-test` fournit d'un coup JUnit 5, Mockito, AssertJ, Hamcrest, JSONPath et le support Spring Test. Scope `test` : il n'est pas embarqué dans le livrable.

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-test</artifactId>
    <scope>test</scope>
</dependency>
```

### Lancer les tests
```bash
mvn test                     # compile + exécute tous les tests
mvn -Dtest=UserServiceTest test          # une seule classe
mvn -Dtest=UserServiceTest#getUser_whenExists_returnsUser test  # une méthode
mvn test -Dtest='*ControllerTest'        # par motif
mvn clean verify             # tests unitaires + intégration (surefire + failsafe)
```

Convention Maven : les classes `*Test.java` sont exécutées par le plugin **surefire** (`mvn test`), les classes `*IT.java` par **failsafe** (`mvn verify`). Les résultats détaillés sont dans `target/surefire-reports/`.

### Imports statiques utiles
```java
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
```

## Règles & style (linter)

Le projet suit les conventions Java standard et le **Google Java Style** (vérifiable avec **Checkstyle**).

- Nommage des tests : descriptif, souvent `methodName_condition_expectedResult` (ex. `getUser_whenMissing_returns404`).
- Un test = un comportement vérifié. Éviter d'entasser plusieurs assertions sans lien.
- Tests **indépendants et déterministes** : pas d'ordre imposé, pas d'état partagé mutable entre tests.
- Indentation 2 ou 4 espaces (cohérente dans tout le projet), pas de tabulations.

Lancer Checkstyle via Maven :
```bash
mvn checkstyle:check
```
avec, par exemple, la config `google_checks.xml` dans le `maven-checkstyle-plugin`. Pour mesurer la couverture des tests, on ajoute **JaCoCo** :
```bash
mvn test jacoco:report   # rapport dans target/site/jacoco/index.html
```

## En pratique

- **Choisir la bonne granularité.** Ne démarre pas `@SpringBootTest` pour tester une méthode pure : c'est lent et fragile. Réserve-le à l'intégration réelle.
- **`@WebMvcTest` ne charge pas les `@Service`.** Il faut fournir chaque dépendance du controller via `@MockBean` / `@MockitoBean`, sinon le contexte échoue à démarrer.
- **Piège Mockito :** `when(...).thenReturn(...)` ne fonctionne pas sur des mocks `lenient` non appelés → `UnnecessaryStubbingException`. Ne stub que ce que le test utilise.
- **Argument matchers :** si tu utilises `any()` pour un argument, tous les arguments doivent être des matchers (`eq(1L)`, pas `1L`).
- **`jsonPath` :** `$` est la racine du JSON, `$.name` un champ, `$[0].id` un élément de tableau. Vérifie le contrat, pas les détails internes.
- **Vérifie les cas d'erreur**, pas seulement le cas nominal : 404 sur ressource absente, 400 sur payload invalide, 500 mappé proprement.
- Contrainte Holberton : respecte le nom de fichier / la structure Maven (`src/test/java/...`) imposés par l'énoncé, et garde les tests dans le bon package (miroir de `src/main/java`).

## Ressources

- [Projet Holberton #3291](https://intranet.hbtn.io/projects/3291)
- [JUnit 5 User Guide](https://junit.org/junit5/docs/current/user-guide/)
- [Mockito Documentation](https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html)
- [Spring — Testing the Web Layer (guide officiel)](https://spring.io/guides/gs/testing-web/)
- [Spring Boot Reference — Testing](https://docs.spring.io/spring-boot/reference/testing/index.html)
- [AssertJ — Fluent Assertions](https://assertj.github.io/doc/)
