# Cours — Clean Code Principles

Ce chapitre traite des principes du **code propre** (Clean Code) : écrire du code lisible, prévisible et facile à faire évoluer. On y voit les noms explicites, les fonctions courtes, les principes **SOLID**, la règle **DRY**, et le bon usage des commentaires. L'idée centrale : le code est lu bien plus souvent qu'il n'est écrit — on optimise donc pour le lecteur.

## À retenir

### Pourquoi le clean code ?
Un logiciel vit des années : il est relu, corrigé, étendu par des personnes différentes. Du code obscur ralentit chaque modification et multiplie les bugs. Robert C. Martin (« Uncle Bob ») résume : *« The only way to go fast is to go well. »* Le code propre n'est pas de l'esthétique, c'est de la **vitesse durable**.

Un bon repère : le **WTF/minute**. Plus un relecteur se demande « pourquoi c'est écrit comme ça ? », moins le code est propre.

### Noms explicites
Un nom doit **révéler l'intention** : pourquoi cette variable existe, ce qu'elle contient, comment on l'utilise. Un bon nom rend le commentaire inutile.

| À éviter | Préférer |
|----------|----------|
| `int d;` | `int elapsedDays;` |
| `List<int[]> list;` | `List<int[]> flaggedCells;` |
| `getThem()` | `getFlaggedCells()` |
| `boolean flag;` | `boolean isActive;` |

Règles pratiques :
- **Classes** = noms (`Customer`, `InvoiceService`), **méthodes** = verbes (`save`, `computeTotal`, `isValid`).
- Pas d'abréviations cryptiques (`usrMgr` → `userManager`).
- Pas de « désinformation » : ne nomme pas `accountList` un objet qui n'est pas une `List`.
- Des noms **prononçables** et **recherchables** (évite les magic numbers isolés).
- Une même idée = un même mot dans tout le code (`fetch` / `get` / `retrieve` : choisis-en un).

### Fonctions courtes
Une fonction doit faire **une seule chose**, et la faire bien. Symptômes d'une fonction à découper : elle est longue, elle a plusieurs niveaux d'indentation, son nom contient « and », ou on doit la commenter par blocs.

Règles clés :
- **Petites** : idéalement quelques lignes, rarement plus de ~20.
- **Un seul niveau d'abstraction** par fonction : ne mélange pas la logique métier haut niveau et la manipulation de bytes.
- **Peu d'arguments** : 0–2 idéalement, 3 c'est déjà beaucoup. Au-delà, regroupe-les dans un objet.
- **Pas d'effets de bord cachés** : une fonction nommée `checkPassword` ne doit pas, en douce, initialiser une session.
- **Command/Query Separation** : une fonction *fait* quelque chose (command, retourne `void`) **ou** *répond* à une question (query, retourne une valeur), pas les deux.

```java
// Avant : fait trop de choses, mal nommé, indentation profonde
void proc(List<Order> o) {
    for (Order x : o) {
        if (x.getStatus() == 1) {
            double t = 0;
            for (Item i : x.getItems()) t += i.getPrice();
            x.setTotal(t);
            x.setStatus(2);
        }
    }
}

// Après : petites fonctions, noms explicites, une responsabilité chacune
void finalizePendingOrders(List<Order> orders) {
    for (Order order : orders) {
        if (order.isPending()) {
            finalize(order);
        }
    }
}

private void finalize(Order order) {
    order.setTotal(computeTotal(order));
    order.markAsConfirmed();
}

private double computeTotal(Order order) {
    return order.getItems().stream()
                .mapToDouble(Item::getPrice)
                .sum();
}
```

### DRY — Don't Repeat Yourself
Chaque connaissance doit avoir **une seule représentation** dans le code. Quand la même logique est copiée à 3 endroits, une correction en oublie toujours un. On factorise alors dans une méthode ou une classe partagée.

Attention à la nuance : DRY vise la **duplication de connaissance**, pas la ressemblance accidentelle. Deux bouts de code identiques aujourd'hui mais qui évolueront pour des raisons différentes ne doivent **pas** être fusionnés (ce serait du couplage prématuré). On factorise quand la duplication est réelle et stable.

### SOLID — les 5 principes de conception OO
SOLID regroupe cinq principes qui rendent un design orienté objet souple et maintenable.

| Lettre | Principe | Idée en une phrase |
|--------|----------|--------------------|
| **S** | Single Responsibility | Une classe n'a **qu'une seule raison de changer** (une seule responsabilité). |
| **O** | Open/Closed | Ouvert à l'**extension**, fermé à la **modification** : on ajoute du comportement sans réécrire l'existant. |
| **L** | Liskov Substitution | Une sous-classe doit pouvoir **remplacer** sa classe parente sans casser le programme. |
| **I** | Interface Segregation | Plusieurs **petites interfaces** ciblées valent mieux qu'une grosse interface fourre-tout. |
| **D** | Dependency Inversion | Dépendre d'**abstractions** (interfaces), pas d'implémentations concrètes. |

**Exemple SRP + DIP :** au lieu d'un `UserService` qui gère la logique métier *et* écrit directement dans une base MySQL, on lui injecte un `UserRepository` (interface). Le service dépend de l'abstraction ; l'implémentation (MySQL, en mémoire, mock de test) est interchangeable.

```java
// Dependency Inversion : le service dépend de l'interface, pas de la classe concrète
public interface UserRepository {
    Optional<User> findById(long id);
    User save(User user);
}

public class UserService {
    private final UserRepository repository; // abstraction

    public UserService(UserRepository repository) { // injection
        this.repository = repository;
    }

    public User register(String name) {
        return repository.save(new User(null, name));
    }
}
```

**Exemple Open/Closed :** pour ajouter un nouveau moyen de paiement, on crée une nouvelle classe implémentant `PaymentMethod` plutôt que d'ajouter un `if/else` dans une méthode existante.

### Commentaires : le juste usage
Le meilleur commentaire est celui qu'on n'a pas eu besoin d'écrire parce que le code est clair. Un commentaire qui explique *ce que fait* le code signale souvent que le code devrait être renommé/refactorisé. Les bons commentaires expliquent le **pourquoi** (une décision, un contexte, un contournement).

| Commentaire utile | Commentaire à supprimer |
|-------------------|--------------------------|
| Justifier un choix non évident (workaround, contrainte légale) | Paraphraser le code (`i++; // increment i`) |
| Avertir d'une conséquence (`// not thread-safe`) | Commentaires obsolètes/mensongers |
| Documentation d'API publique (Javadoc) | Code commenté « au cas où » (le versionner, pas le commenter) |
| `// TODO:` clair et actionnable | Journal de modifications (le git log s'en charge) |

### La règle du Boy Scout
« Laisse le code un peu plus propre que tu ne l'as trouvé. » On améliore progressivement : renommer une variable obscure, extraire une fonction, supprimer du code mort. Pas besoin d'une grande refonte pour maintenir la qualité.

## Commandes & outils

Le clean code se soutient avec de l'outillage automatique :

- **Formatage** — le style d'indentation, les accolades, les imports ne se discutent pas, ils s'automatisent :
```bash
mvn com.spotify.fmt:fmt-maven-plugin:format   # applique le google-java-format
```
- **Analyse statique** — détecter code smells et duplications :
```bash
mvn checkstyle:check      # règles de style
mvn pmd:check             # code smells, complexité, code mort
mvn pmd:cpd-check         # détecteur de copier-coller (DRY)
```
- **IDE** : IntelliJ IDEA / VS Code proposent « Extract Method », « Rename », « Inline » : les refactorings de base du clean code se font en un raccourci, sans risque.

Exemple de méthode extraite (refactoring « Extract Method ») :
```java
// avant
if (user.getAge() >= 18 && user.getCountry().equals("FR") && user.isVerified()) { ... }

// après : l'intention devient lisible
if (isEligibleAdult(user)) { ... }

private boolean isEligibleAdult(User user) {
    return user.getAge() >= 18
        && "FR".equals(user.getCountry())
        && user.isVerified();
}
```

## Règles & style (linter)

Le projet suit les conventions Java standard et le **Google Java Style Guide**, contrôlé par **Checkstyle**.

- **Nommage** : classes en `PascalCase`, méthodes/variables en `camelCase`, constantes en `UPPER_SNAKE_CASE`.
- **Accolades** obligatoires même pour un bloc d'une ligne ; accolade ouvrante en fin de ligne (style K&R).
- **Longueur de ligne** limitée (100 caractères pour le style Google), indentation cohérente (pas de tabulations mélangées).
- **Imports** ordonnés, pas d'import inutilisé ni de wildcard non maîtrisé.
- Un fichier public = une classe publique portant le nom du fichier.

Lancer le linter :
```bash
mvn checkstyle:check        # avec google_checks.xml dans maven-checkstyle-plugin
```
Le build échoue si des violations sont détectées, ce qui force la cohérence de style sur tout le projet.

## En pratique

- **Refactore par petits pas, avec des tests.** Le clean code se pratique surtout *après* avoir un code qui marche : on renomme, on extrait, on simplifie — et les tests garantissent qu'on n'a rien cassé.
- **Piège du « clever code » :** un code trop malin (ternaires imbriqués, one-liners cryptiques) impressionne mais coûte cher à relire. Préfère l'évident au brillant.
- **Piège du SOLID dogmatique :** ne crée pas une interface et trois classes pour une logique triviale utilisée une seule fois. SOLID sert la maintenabilité, pas le nombre de fichiers. Applique-le là où le changement est probable.
- **DRY prématuré = couplage.** N'unifie que la duplication réelle et stable (3+ occurrences de la *même* connaissance), pas la ressemblance de surface.
- **Code mort :** supprime-le au lieu de le commenter. Git conserve l'historique.
- Contrainte Holberton : respecte les noms de fichiers imposés, la structure de projet et, le cas échéant, les en-têtes / signatures de méthodes fournies dans l'énoncé.

## Ressources

- [Projet Holberton #3270](https://intranet.hbtn.io/projects/3270)
- [Clean Code — Robert C. Martin (résumé des principes)](https://www.oreilly.com/library/view/clean-code-a/9780136083238/)
- [The Principles of OOD (SOLID) — Uncle Bob](http://butunclebob.com/ArticleS.UncleBob.PrinciplesOfOod)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)
- [Refactoring Guru — Code Smells & Refactorings](https://refactoring.guru/refactoring)
- [DRY Principle — The Pragmatic Programmer](https://en.wikipedia.org/wiki/Don%27t_repeat_yourself)
