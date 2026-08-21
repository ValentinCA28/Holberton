# Cours — Microservices in Java : Spring Security

Ce chapitre pose les fondations de la sécurité applicative avec **Spring Security** : distinguer authentification et autorisation, comprendre la chaîne de filtres, hacher les mots de passe, protéger les endpoints par rôle, et découvrir l'approche stateless avec JWT. L'objectif est de savoir configurer une sécurité moderne (bean `SecurityFilterChain`) sans se noyer dans la magie du framework.

## À retenir

### Authentification vs autorisation

Ce sont deux questions différentes, posées dans cet ordre.

| Question | Terme | Exemple |
|---|---|---|
| **Qui es-tu ?** | Authentication (AuthN) | Login/password, token JWT, certificat |
| **As-tu le droit ?** | Authorization (AuthZ) | Rôle `ADMIN`, permission `READ_ORDERS` |

Analogie : à l'entrée d'un immeuble, le vigile vérifie **ta carte d'identité** (authentification), puis vérifie que **ton badge ouvre bien l'étage** que tu demandes (autorisation). On ne peut pas autoriser quelqu'un qu'on n'a pas d'abord identifié.

Spring Security matérialise l'identité par un objet `Authentication` stocké dans le `SecurityContext` (lui-même dans le `SecurityContextHolder`). Une fois l'utilisateur authentifié, cet objet contient son `Principal` (l'utilisateur) et ses `GrantedAuthority` (rôles/permissions).

### La chaîne de filtres (SecurityFilterChain)

Spring Security n'est pas magique : c'est une **série de servlet filters** qui interceptent chaque requête HTTP **avant** qu'elle atteigne ton controller. Chaque filtre a une responsabilité unique.

```
Requête HTTP
   │
   ▼
[SecurityFilterChain]
   ├─ SecurityContextPersistenceFilter  (charge le contexte)
   ├─ UsernamePasswordAuthenticationFilter (form login)
   ├─ BasicAuthenticationFilter          (Basic Auth)
   ├─ ... (CSRF, CORS, etc.)
   └─ FilterSecurityInterceptor / AuthorizationFilter (autorisation)
   │
   ▼
DispatcherServlet → ton @RestController
```

Le point clé : la sécurité s'applique **en amont** du controller. Si un filtre rejette la requête (401/403), ton code métier n'est jamais exécuté.

### UserDetailsService : d'où viennent les utilisateurs

Pour authentifier, Spring a besoin de récupérer un utilisateur par son nom. C'est le rôle du contrat `UserDetailsService`, avec **une seule méthode** :

```java
UserDetails loadUserByUsername(String username) throws UsernameNotFoundException;
```

Tu l'implémentes pour aller chercher l'utilisateur en base (via un `UserRepository` JPA, par exemple). Il retourne un `UserDetails` qui contient le username, le **mot de passe haché**, et les autorités. Spring compare ensuite le mot de passe fourni au mot de passe haché stocké.

### PasswordEncoder et BCrypt

**Règle absolue : on ne stocke JAMAIS un mot de passe en clair.** On stocke un **hash**. Spring exige un `PasswordEncoder`.

BCrypt est le standard recommandé car :
- Il est **lent par conception** (facteur de coût configurable) → résiste au brute-force.
- Il intègre un **salt aléatoire** dans chaque hash → deux utilisateurs avec le même mot de passe ont des hashs différents, ce qui casse les rainbow tables.

Un hash BCrypt ressemble à `$2a$10$N9qo8uLOickgx2ZMRZoMy...` : `$2a$` = version, `10` = coût, puis salt+hash. La vérification se fait via `encoder.matches(raw, hashed)` — on ne « déchiffre » jamais un hash, on re-hache et on compare.

### Autorisation : rôles et @PreAuthorize

Deux approches complémentaires :

1. **Autorisation par URL** (dans la config) : `requestMatchers("/admin/**").hasRole("ADMIN")`.
2. **Autorisation par méthode** (annotations) : `@PreAuthorize("hasRole('ADMIN')")` directement sur une méthode de service ou de controller.

Attention au piège **`hasRole` vs `hasAuthority`** : `hasRole("ADMIN")` cherche en réalité l'autorité `ROLE_ADMIN`. Le préfixe `ROLE_` est ajouté automatiquement. Donc en base, tes autorités de rôle doivent être stockées comme `ROLE_ADMIN`, et tu écris `hasRole("ADMIN")` (sans le préfixe) dans la config.

### Form login vs Basic Auth

| | Form Login | HTTP Basic |
|---|---|---|
| Transport des identifiants | Formulaire HTML, session | Header `Authorization: Basic base64(user:pass)` |
| État | **Stateful** (session + cookie `JSESSIONID`) | Envoyé à **chaque** requête |
| Usage typique | Applications web avec pages | APIs, scripts, tests |
| Déconnexion | `/logout` invalide la session | Pas de vraie déconnexion serveur |

Basic Auth est simple mais renvoie les identifiants à chaque appel : à n'utiliser **que sous HTTPS**.

### JWT : l'approche stateless

Un **JWT** (JSON Web Token) est un jeton signé, autoporteur. Il a trois parties séparées par des points : `header.payload.signature`, chacune en Base64URL.

```
eyJhbGciOiJIUzI1NiJ9 . eyJzdWIiOiJhbGljZSIsInJvbGUiOiJBRE1JTiJ9 . <signature>
    header (algo)             payload (claims: sub, exp, roles)        signature HMAC/RSA
```

Le principe **stateless** : le serveur **ne stocke rien** en session. À chaque requête, le client envoie son token dans `Authorization: Bearer <token>`. Le serveur **vérifie la signature** avec sa clé secrète : si elle est valide, il fait confiance aux claims (identité, rôles) sans consulter la base. C'est ce qui rend l'approche scalable pour des microservices (n'importe quelle instance peut valider le token).

Contrepartie : un JWT est difficile à révoquer avant son expiration (`exp`). D'où des durées de vie courtes + un refresh token. **Le payload est lisible par tous** (juste encodé, pas chiffré) : on n'y met jamais de secret, seulement de l'identité.

### CSRF

Le **Cross-Site Request Forgery** exploite le fait qu'un navigateur envoie automatiquement les cookies. Un site malveillant peut forger une requête vers ton API : le navigateur y joint le cookie de session, et l'action s'exécute au nom de la victime.

- **Session + cookies (form login)** → CSRF **activé** (c'est le défaut). Le serveur exige un token CSRF imprévisible dans les requêtes mutantes (POST/PUT/DELETE).
- **API stateless avec JWT dans un header** → CSRF **peut être désactivé**, car il n'y a pas de cookie envoyé automatiquement : le navigateur n'attache pas spontanément un header `Authorization`. C'est pourquoi on voit souvent `csrf(csrf -> csrf.disable())` sur les APIs JWT.

## Commandes & outils

### Dépendance Maven

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>
```

Dès que ce starter est présent, **tout** est sécurisé par défaut : un mot de passe généré s'affiche au démarrage (`Using generated security password: ...`) et un form login apparaît.

### Configuration moderne : le bean SecurityFilterChain

Depuis Spring Security 6 / Spring Boot 3, on **n'étend plus** `WebSecurityConfigurerAdapter` (supprimé). On déclare des **beans**.

```java
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable) // API stateless
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/public/**", "/login").permitAll()
                .requestMatchers("/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated()
            )
            .sessionManagement(sm -> sm
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .httpBasic(withDefaults());
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
```

(`withDefaults()` provient de `org.springframework.security.config.Customizer.withDefaults`.)

### UserDetailsService personnalisé

```java
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class AppUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    public AppUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) {
        AppUser user = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));

        return User.withUsername(user.getUsername())
                   .password(user.getPassword())   // already BCrypt-hashed in DB
                   .roles(user.getRole())           // "ADMIN" -> authority ROLE_ADMIN
                   .build();
    }
}
```

### Activer @PreAuthorize

L'autorisation par méthode n'est pas active par défaut. Il faut l'activer :

```java
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

@Configuration
@EnableMethodSecurity   // active @PreAuthorize / @PostAuthorize
public class MethodSecurityConfig { }
```

```java
@RestController
@RequestMapping("/orders")
public class OrderController {

    @GetMapping
    @PreAuthorize("hasRole('USER')")
    public List<Order> myOrders() { /* ... */ }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable Long id) { /* ... */ }
}
```

### Encoder un mot de passe (pour un seed en base)

```java
PasswordEncoder encoder = new BCryptPasswordEncoder();
String hashed = encoder.encode("myPassword123");   // à stocker en base
boolean ok = encoder.matches("myPassword123", hashed); // true
```

### Tester avec curl

```bash
# HTTP Basic
curl -u alice:password123 http://localhost:8080/orders

# Endpoint public
curl http://localhost:8080/public/health

# Avec un JWT
curl -H "Authorization: Bearer eyJhbGciOi..." http://localhost:8080/orders
```

## Règles & style (linter)

- **Checkstyle / Google Java Style** : indentation de 2 (Google) ou 4 espaces, accolade ouvrante sur la même ligne, un `import` par ligne sans wildcard (`import x.*` interdit), `UpperCamelCase` pour les classes, `lowerCamelCase` pour méthodes et variables, `UPPER_SNAKE_CASE` pour les constantes.
- Lancer Checkstyle via Maven :
  ```bash
  mvn checkstyle:check
  ```
  Avec le plugin configuré dans le `pom.xml` :
  ```xml
  <plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-checkstyle-plugin</artifactId>
    <configuration>
      <configLocation>google_checks.xml</configLocation>
    </configuration>
  </plugin>
  ```
- **Conventions Spring Boot** : une classe de config = `@Configuration` ; les beans exposés via `@Bean` ; injection **par constructeur** (pas `@Autowired` sur les champs, meilleure testabilité et champs `final`). Ne jamais logger un mot de passe ou un token.
- Compiler et vérifier :
  ```bash
  mvn clean compile
  mvn spring-boot:run
  ```

## En pratique

- **Ne jamais stocker un mot de passe en clair.** Toujours `BCryptPasswordEncoder`. Vérifie que le mot de passe en base commence bien par `$2a$` ou `$2b$`.
- **Erreur classique `There is no PasswordEncoder mapped for the id "null"`** : tu compares un mot de passe en clair. Il faut soit un `PasswordEncoder` bean, soit préfixer avec `{noop}` (seulement en démo, jamais en prod).
- **hasRole vs authority** : `hasRole("ADMIN")` attend l'autorité `ROLE_ADMIN`. Utilise `.roles("ADMIN")` (qui ajoute le préfixe) ou `.authorities("ROLE_ADMIN")`.
- **Ordre des règles** dans `authorizeHttpRequests` : du plus spécifique au plus général. `anyRequest()` toujours en dernier.
- **CSRF** : ne le désactive **que** pour une API stateless (JWT/header). Pour une app web à session, laisse-le activé.
- **`@EnableMethodSecurity` obligatoire** pour que `@PreAuthorize` fonctionne — sinon l'annotation est silencieusement ignorée.
- **JWT** : garde des `exp` courts, ne mets jamais de données sensibles dans le payload (lisible), signe avec une clé secrète robuste stockée hors du code (variable d'environnement).
- Contrainte Holberton habituelle : chaque fichier `.java` doit compiler, respecter le style checkstyle, et le projet doit démarrer avec `mvn spring-boot:run`.

## Ressources

- [Spring Security Reference (documentation officielle)](https://docs.spring.io/spring-security/reference/index.html)
- [Spring Security — Architecture](https://docs.spring.io/spring-security/reference/servlet/architecture.html)
- [Spring Security — Password Storage (BCrypt)](https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html)
- [Spring Security — Method Security (@PreAuthorize)](https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html)
- [RFC 7519 — JSON Web Token (JWT)](https://datatracker.ietf.org/doc/html/rfc7519)
- [jwt.io — décoder et comprendre les JWT](https://jwt.io/)
- [Baeldung — Spring Security guides](https://www.baeldung.com/security-spring)
