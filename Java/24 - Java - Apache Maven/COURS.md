# Cours — Java : Apache Maven

Jusqu'ici on compilait à la main avec `javac`. Dès qu'un projet grandit — plusieurs classes, des bibliothèques externes, des tests — cette approche ne tient plus. **Maven** est un outil de **build et de gestion de dépendances** qui automatise tout le cycle de vie d'un projet Java à partir d'un seul fichier de configuration, le `pom.xml`. Ce chapitre explique le *pourquoi* de Maven, la structure standard d'un projet, le `pom.xml`, les dépendances et le cycle de build.

---

## À retenir

### 1. Le problème que Maven résout

Sans outil de build, un projet réel impose de :

- télécharger et gérer **à la main** les `.jar` des bibliothèques (et celles dont elles dépendent…),
- reconstruire le bon `classpath` à chaque `javac`/`java`,
- lancer les tests, générer un `.jar`, réécrire les mêmes commandes sans cesse.

Maven remplace tout ça par **une convention et une commande**. Sa philosophie : **convention plutôt que configuration** — si tu ranges tes fichiers aux emplacements attendus, Maven sait quoi faire sans qu'on le lui explique.

> **Analogie** : Maven est un chef de chantier avec un plan standardisé. Tu poses les matériaux aux endroits convenus (`src/main/java`…), tu dis « construis » (`mvn package`), et il enchaîne compilation, tests et emballage dans le bon ordre, en allant chercher lui-même les matériaux manquants (les dépendances).

### 2. La structure standard d'un projet Maven

Maven impose (par convention) cette arborescence :

```
my-app/
├── pom.xml                          # project configuration
└── src/
    ├── main/
    │   ├── java/                    # production source code
    │   │   └── com/example/App.java
    │   └── resources/               # config files, properties...
    └── test/
        └── java/                    # test source code
            └── com/example/AppTest.java
```

Le code compilé et le `.jar` final atterrissent dans `target/` (dossier généré, à ne pas versionner).

### 3. Le `pom.xml` — cœur du projet

**POM** = *Project Object Model*. C'est un fichier XML qui décrit le projet : son identité, ses dépendances, sa configuration de build.

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>

    <!-- coordinates: uniquely identify the artifact -->
    <groupId>com.example</groupId>
    <artifactId>my-app</artifactId>
    <version>1.0.0</version>
    <packaging>jar</packaging>

    <properties>
        <maven.compiler.source>17</maven.compiler.source>
        <maven.compiler.target>17</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter</artifactId>
            <version>5.10.0</version>
            <scope>test</scope>
        </dependency>
    </dependencies>
</project>
```

### 4. Les coordonnées (GAV)

Chaque artefact (le tien comme les dépendances) est identifié de façon unique par trois valeurs :

| Élément | Rôle | Exemple |
|---|---|---|
| **groupId** | l'organisation / le namespace | `org.apache.commons` |
| **artifactId** | le nom du projet | `commons-lang3` |
| **version** | la version | `3.14.0` |

C'est ce triplet **GAV** que Maven utilise pour retrouver un `.jar` dans un dépôt.

### 5. Les dépendances et le dépôt

Tu déclares une dépendance par ses coordonnées ; Maven la **télécharge automatiquement** depuis le **Maven Central Repository** et la range dans le dépôt **local** (`~/.m2/repository`) pour la réutiliser ensuite.

**Dépendances transitives** : si ta bibliothèque A a besoin de B, Maven ramène B **tout seul**. Tu ne gères que le premier niveau.

**Scopes** — quand une dépendance est-elle disponible ?

| Scope | Disponible pour… | Exemple |
|---|---|---|
| `compile` (défaut) | compilation + tests + exécution | la plupart |
| `test` | uniquement la compilation/exécution des tests | JUnit |
| `provided` | fourni à l'exécution par l'environnement | API servlet |
| `runtime` | exécution seulement, pas compilation | driver JDBC |

### 6. Le cycle de vie du build (lifecycle)

Maven définit des **phases** exécutées **dans l'ordre**. Lancer une phase exécute automatiquement **toutes celles qui la précèdent** :

```
validate → compile → test → package → verify → install → deploy
```

- **`compile`** : compile `src/main/java` vers `target/classes`.
- **`test`** : compile et exécute les tests (`src/test/java`).
- **`package`** : produit le `.jar`/`.war` dans `target/`.
- **`install`** : copie l'artefact dans le dépôt local `~/.m2` (réutilisable par d'autres projets locaux).
- **`deploy`** : publie sur un dépôt distant.

Ainsi `mvn package` fait **aussi** compile et test avant d'emballer.

### 7. Plugins et goals

Maven ne fait rien lui-même : tout passe par des **plugins**, dont les actions s'appellent des **goals**. `maven-compiler-plugin` compile, `maven-surefire-plugin` lance les tests, `maven-jar-plugin` emballe. Chaque phase du lifecycle est reliée à des goals de plugins. On les configure dans `<build><plugins>...`.

---

## Commandes & outils

### Les commandes essentielles

```bash
mvn --version                  # check Maven & JDK version
mvn compile                    # compile main sources
mvn test                       # compile + run tests
mvn package                    # build the .jar into target/
mvn clean                      # delete target/
mvn clean package              # clean then rebuild from scratch (common)
mvn install                    # install artifact into local ~/.m2 repo
mvn dependency:tree            # show the full dependency tree
mvn exec:java -Dexec.mainClass=com.example.App   # run a main class
```

`mvn clean package` est la combinaison la plus utilisée : on repart propre et on reconstruit tout.

### Créer un projet depuis un archétype

```bash
mvn archetype:generate \
  -DgroupId=com.example \
  -DartifactId=my-app \
  -DarchetypeArtifactId=maven-archetype-quickstart \
  -DinteractiveMode=false
```

Cela génère l'arborescence standard + un `pom.xml` prêt à l'emploi.

### Exécuter le jar produit

```bash
java -jar target/my-app-1.0.0.jar   # if the jar declares a Main-Class
```

---

## Règles & style (linter)

Contraintes Maven / Java standard :

- **Respecter l'arborescence standard** : sources dans `src/main/java`, tests dans `src/test/java`. Maven ne trouvera pas du code rangé ailleurs.
- **Le `pom.xml` est à la racine** du projet, encodé en UTF-8, XML valide (balises fermées, indentation 2 ou 4 espaces).
- **Fixer les versions** des dépendances et du compilateur (`maven.compiler.source/target`) — ne pas laisser flotter.
- **Ne pas versionner `target/`** ni `~/.m2` : ajouter `target/` au `.gitignore`.
- **Package Java cohérent avec les coordonnées** (`com.example` ↔ `groupId`). Contrairement aux chapitres précédents « pas de package », un projet Maven **utilise** des packages ; le nom de la classe publique reste = nom du fichier.
- **Style de code** : Google Java Style / checkstyle, applicable via le `maven-checkstyle-plugin` :

```bash
mvn checkstyle:check
```

- **README.md obligatoire** à la racine du projet.

---

## En pratique

### Marche à suivre

1. Générer ou créer le squelette (`archetype:generate` ou à la main) avec un `pom.xml`.
2. Renseigner les coordonnées (GAV) et la version du compilateur.
3. Ajouter les dépendances dans `<dependencies>` avec le bon `scope`.
4. Écrire le code dans `src/main/java`, les tests dans `src/test/java`.
5. Construire avec `mvn clean package` ; exécuter le `.jar` ou `mvn exec:java`.

### Pièges classiques

- **Fichiers mal placés** : du code hors de `src/main/java` est ignoré par Maven.
- **Oublier `<version>`** ou le `scope test` de JUnit → dépendance indisponible ou fuite en production.
- **`groupId`/package incohérents** : le code compile mais l'organisation devient confuse.
- **Committer `target/`** : pollue le dépôt Git.
- **Confondre phase et goal** : `mvn package` (phase) ≠ `mvn compiler:compile` (goal).
- **Réseau requis au premier build** : Maven télécharge les dépendances ; sans accès au dépôt, le build échoue.
- **Conflits de versions transitives** : diagnostiquer avec `mvn dependency:tree`.

---

## Ressources

- [Apache Maven — Official Site](https://maven.apache.org/)
- [Maven — Getting Started Guide (Maven in 5 Minutes)](https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html)
- [Maven — Introduction to the POM](https://maven.apache.org/guides/introduction/introduction-to-the-pom.html)
- [Maven — Introduction to the Build Lifecycle](https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html)
- [Maven — Dependency Mechanism](https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html)
- [Baeldung — Apache Maven Tutorial](https://www.baeldung.com/maven)
