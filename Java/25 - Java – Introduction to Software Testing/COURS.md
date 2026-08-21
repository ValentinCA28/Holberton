# Cours — Java : Introduction to Software Testing

Écrire du code qui compile ne suffit pas : il faut prouver qu'il fait **ce qu'on attend**, et le garder correct quand on le modifie. Ce chapitre introduit les **fondamentaux du test logiciel** : pourquoi tester, les niveaux de test (unitaire, intégration…), la notion de **test unitaire**, le patron **AAA**, la couverture, et le principe du **TDD**. C'est la théorie qui prépare les chapitres pratiques sur JUnit.

---

## À retenir

### 1. Pourquoi tester ?

Un test automatisé est un **filet de sécurité** : c'est du code qui vérifie ton code. Il apporte trois choses :

- **Détecter les bugs tôt** — bien moins coûteux qu'en production.
- **Prévenir les régressions** — une modification qui casse un comportement existant est signalée immédiatement.
- **Documenter le comportement attendu** — un test est un exemple exécutable de « voici ce que la méthode doit faire ».

> **Analogie** : les tests sont les gardes-fous d'un pont. Tant qu'ils sont là, tu peux refaire le tablier (refactorer) sans crainte de tomber. Sans eux, chaque changement est un pari.

### 2. La pyramide des tests

Les tests se classent par **portée**, du plus fin au plus large. La « pyramide » indique la **proportion** idéale : beaucoup de tests unitaires (rapides, isolés), moins de tests d'intégration, très peu de tests end-to-end (lents, fragiles).

```
        /\        E2E / UI        (peu : lents, coûteux)
       /  \
      /----\      Integration     (moyen)
     /      \
    /--------\    Unit tests       (beaucoup : rapides, isolés)
```

| Niveau | Ce qu'on teste | Vitesse |
|---|---|---|
| **Unitaire** | une classe/méthode isolée | très rapide |
| **Intégration** | plusieurs composants ensemble (ex. code + base) | moyen |
| **End-to-end (E2E)** | l'application complète, comme un utilisateur | lent |

### 3. Le test unitaire

Un **test unitaire** vérifie **une unité** de code — typiquement une méthode — **en isolation** des autres. Il doit être **rapide, déterministe et indépendant** : le relancer donne toujours le même résultat, et l'ordre d'exécution n'a pas d'importance.

Un bon test unitaire suit l'acronyme **FIRST** : **F**ast, **I**ndependent, **R**epeatable, **S**elf-validating (verdict pass/fail automatique), **T**imely (écrit tôt).

### 4. Le patron AAA (Arrange-Act-Assert)

La structure standard d'un test, en trois temps :

1. **Arrange** — préparer les données et l'objet à tester.
2. **Act** — exécuter l'action à vérifier.
3. **Assert** — comparer le résultat obtenu au résultat attendu.

```java
// Arrange
Calculator calc = new Calculator();
// Act
int result = calc.add(2, 3);
// Assert
assertEquals(5, result);
```

Un test = **un comportement** vérifié. Éviter d'entasser dix assertions sans rapport.

### 5. L'assertion — le cœur du test

Une **assertion** exprime « ceci doit être vrai ». Si c'est faux, le test **échoue** (rouge) ; sinon il **passe** (vert). Les familles d'assertions (ici en style JUnit) :

```java
assertEquals(expected, actual);      // equality
assertTrue(condition);               // boolean true
assertFalse(condition);
assertNull(obj);   assertNotNull(obj);
assertThrows(IllegalArgumentException.class, () -> risky());  // an exception is thrown
```

> **Ordre** : `assertEquals(expected, actual)` — l'**attendu d'abord**. Inverser ne casse pas le test mais rend les messages d'erreur trompeurs.

### 6. Les cas à tester

Un bon jeu de tests ne se limite pas au « cas normal ». Il couvre :

- **Cas nominal** (happy path) : entrée typique, résultat attendu.
- **Cas limites** (edge cases) : zéro, valeur vide, min/max, collection vide.
- **Cas d'erreur** : entrée invalide → exception attendue.

Exemple pour une méthode `divide(a, b)` : un cas normal, `b = 0` (exception), nombres négatifs.

### 7. La couverture de code (coverage)

La **couverture** mesure le pourcentage de code exécuté par les tests (lignes, branches). C'est un **indicateur utile mais trompeur** : 100 % de couverture ne prouve pas l'absence de bugs (une ligne exécutée n'est pas une ligne *vérifiée*). Vise une couverture raisonnable sur la **logique métier**, pas un chiffre pour le chiffre. Outil courant en Java : **JaCoCo**.

### 8. Le TDD (Test-Driven Development)

Le **développement piloté par les tests** inverse l'ordre habituel : on écrit **le test d'abord**, puis le code pour le faire passer. Le cycle **Red-Green-Refactor** :

1. **Red** : écrire un test qui échoue (le code n'existe pas encore).
2. **Green** : écrire le **minimum** de code pour le faire passer.
3. **Refactor** : nettoyer le code, les tests restant verts.

Bénéfice : le code naît **testable** et on ne code que ce qui est nécessaire.

### 9. Doublures de test (mocks & stubs)

Pour tester une unité **en isolation** alors qu'elle dépend d'autres composants (base de données, service réseau), on remplace ces dépendances par des **doublures** :

- **Stub** : renvoie des réponses prédéfinies.
- **Mock** : en plus, vérifie **comment** il a été appelé.

En Java, la bibliothèque de référence est **Mockito**. (Approfondi dans les chapitres JUnit.)

---

## Commandes & outils

### L'écosystème de test Java

- **JUnit** : le framework de test unitaire standard (JUnit 5 = « Jupiter »). Fournit les annotations (`@Test`, `@BeforeEach`) et les assertions.
- **Mockito** : création de mocks/stubs.
- **JaCoCo** : rapport de couverture.
- **Maven/Gradle** : lancent les tests dans le build.

### Lancer les tests avec Maven

Les tests vivent dans `src/test/java`. Maven les exécute via le plugin Surefire :

```bash
mvn test              # compile and run all tests
mvn clean test        # from a clean state
```

Un rapport apparaît dans `target/surefire-reports/`.

### Un test minimal (aperçu JUnit 5)

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class CalculatorTest {

    @Test
    void add_returnsSum() {
        // Arrange
        Calculator calc = new Calculator();
        // Act
        int result = calc.add(2, 3);
        // Assert
        assertEquals(5, result);
    }

    @Test
    void divide_byZero_throws() {
        Calculator calc = new Calculator();
        assertThrows(ArithmeticException.class, () -> calc.divide(1, 0));
    }
}
```

Convention : la classe de test s'appelle `<ClasseTestée>Test`, chaque méthode `@Test` couvre un comportement nommé explicitement.

---

## Règles & style (linter)

Contraintes Java standard pour le test :

- **Nom de fichier = nom de la classe publique.** `public class CalculatorTest` → `CalculatorTest.java`.
- **Tests dans `src/test/java`** (projet Maven), reflétant la structure de packages du code testé.
- **Un test = un comportement**, nommé clairement (`method_condition_expectedResult`).
- **Tests indépendants** : pas de dépendance à l'ordre d'exécution ni à un état partagé mutable.
- **`assertEquals(expected, actual)`** — attendu en premier.
- **Style Google Java Style / checkstyle** : indentation 4 espaces, imports statiques pour les assertions. Lancement du linter :

```bash
mvn checkstyle:check
# ou : java -jar checkstyle.jar -c /google_checks.xml CalculatorTest.java
```

- **README.md obligatoire** à la racine du projet.

---

## En pratique

### Marche à suivre

1. Identifier l'unité à tester (méthode publique et son contrat).
2. Lister les cas : nominal, limites, erreurs.
3. Écrire chaque test en **AAA**, une assertion centrale par comportement.
4. Lancer (`mvn test`), corriger le code jusqu'au vert.
5. (TDD) inverser : test d'abord, puis code.

### Pièges classiques

- **Tester l'implémentation plutôt que le comportement** : un test trop couplé casse au moindre refactor.
- **Tests non déterministes** (dépendants de l'heure, du réseau, de l'aléa) → « flaky », inutilisables.
- **Un seul énorme test** qui vérifie tout : quand il échoue, on ne sait pas quoi.
- **Ignorer les cas limites et d'erreur** — c'est là que se cachent les bugs.
- **Confondre couverture et qualité** : 100 % de lignes exécutées ≠ code correct.
- **Tests dépendants entre eux** : l'un prépare l'état d'un autre → fragiles.

---

## Ressources

- [JUnit 5 — User Guide](https://junit.org/junit5/docs/current/user-guide/)
- [Oracle — Unit Testing (Java Tutorials index)](https://docs.oracle.com/javase/tutorial/)
- [Martin Fowler — TestPyramid](https://martinfowler.com/bliki/TestPyramid.html)
- [Martin Fowler — Unit Test](https://martinfowler.com/bliki/UnitTest.html)
- [Baeldung — A Guide to JUnit 5](https://www.baeldung.com/junit-5)
- [Baeldung — Test-Driven Development in Java](https://www.baeldung.com/java-test-driven-development)
