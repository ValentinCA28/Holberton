# Cours — Networking basics #1

Ce chapitre est pratique : on manipule la résolution de noms locale via `/etc/hosts`, on distingue `localhost` de `0.0.0.0`, on liste les interfaces réseau de la machine, et on ouvre un port en écoute avec `netcat`. Objectif : savoir configurer et inspecter la couche réseau d'une machine Ubuntu depuis le shell.

## À retenir

### localhost / 127.0.0.1

**`localhost`** est un nom d'hôte qui désigne **la machine elle-même**. Il résout par défaut vers l'adresse de **bouclage** `127.0.0.1` (IPv4). Le trafic vers cette adresse ne quitte jamais la machine — il boucle en interne via l'interface `lo`. C'est indispensable pour tester un service en local sans exposer quoi que ce soit sur le réseau.

À noter : **tout le bloc `127.0.0.0/8`** est loopback. C'est pourquoi le README fait résoudre `localhost` vers `127.0.0.2` — c'est toujours une adresse de bouclage valide, juste différente de la valeur par défaut.

### 0.0.0.0

**`0.0.0.0`** n'est pas une adresse de destination : c'est une adresse « joker ». Deux usages :

- **Côté serveur (écoute)** : « écoute sur **toutes** les interfaces réseau disponibles ». C'est pour ça qu'un serveur Flask/nginx bind sur `0.0.0.0` pour être joignable de l'extérieur, au lieu de `127.0.0.1` qui ne serait accessible que localement.
- **Côté routage** : signifie « route par défaut / n'importe quelle adresse ».

| Adresse | Signification |
|---|---|
| `127.0.0.1` | Moi-même, uniquement en local |
| `0.0.0.0` (écoute) | Toutes les interfaces de cette machine |
| IP publique | Une machine précise sur le réseau |

### /etc/hosts

`/etc/hosts` est un **fichier de résolution de noms local**, consulté **avant** le DNS. Chaque ligne associe une IP à un ou plusieurs noms d'hôtes :

```
127.0.0.1   localhost
8.8.8.8     facebook.com
```

C'est un moyen simple de forcer un nom vers une IP sans passer par un serveur DNS — pratique pour du développement, du blocage de domaines, ou des tests. **Attention** : modifier `localhost` peut casser beaucoup de choses ; le README rappelle de remettre `127.0.0.1` après l'exercice.

### Interfaces réseau

Une **interface réseau** est un point de connexion de la machine au réseau. Les classiques :

- **`lo`** : loopback (`127.0.0.1`).
- **`eth0` / `enpXsY`** : Ethernet filaire.
- **`wlan0`** : Wi-Fi.

Lister les IPv4 actives permet de voir sur quelles adresses la machine est joignable (on y retrouve toujours `127.0.0.1`).

### netcat (nc) : le couteau suisse réseau

**`netcat`** lit et écrit des données à travers des connexions réseau TCP/UDP. On peut l'utiliser en **client** (se connecter à un port) ou en **serveur** (écouter sur un port). C'est l'outil de debug idéal : tester si un port est ouvert, ouvrir un canal de discussion brut entre deux machines, diagnostiquer un firewall.

## Commandes & outils

- **Modifier `/etc/hosts` par script** — remplacer les résolutions (tâche 0). On réécrit le fichier avec les nouvelles associations :
  ```bash
  #!/usr/bin/env bash
  # Configures localhost -> 127.0.0.2 and facebook.com -> 8.8.8.8
  sed -i 's/127.0.0.1\s*localhost/127.0.0.2 localhost/' /etc/hosts
  echo -e "8.8.8.8\tfacebook.com" >> /etc/hosts
  ```
  (Nécessite `sudo`.) Vérification : `ping localhost` doit répondre depuis `127.0.0.2`, `ping facebook.com` depuis `8.8.8.8`.

- **`ifconfig`** — affiche/configure les interfaces. Pour n'extraire que les **IPv4 actives** (tâche 1) :
  ```bash
  #!/usr/bin/env bash
  # Displays all active IPv4 IPs on the machine
  ifconfig | grep "inet " | cut -d " " -f 10
  ```
  On grep les lignes `inet` (IPv4, à distinguer de `inet6`) puis on découpe avec `cut` pour isoler l'adresse. Le champ exact (`-f 10`) dépend de l'espacement de sortie ; on peut aussi utiliser `grep -oP 'inet \K[\d.]+'`.

- **`cut`** — découpe une ligne par délimiteur. `-d` = délimiteur, `-f` = champ(s) :
  ```bash
  echo "8.8.8.8:facebook.com" | cut -d ":" -f 1   # -> 8.8.8.8
  ```

- **`netcat` en écoute** (tâche 2, port 98 sur localhost) :
  ```bash
  #!/usr/bin/env bash
  # Listens on port 98 on localhost
  nc -l -p 98
  ```
  Selon la version de `nc`, la syntaxe peut être `nc -l 98` (sans `-p`). Nécessite `sudo` car le port 98 est < 1024 (port privilégié).

- **`telnet`** — client pour tester la connexion (côté « Terminal 1 » du README) :
  ```bash
  telnet localhost 98
  ```
  Ce qu'on tape est reçu par le script `nc -l` de l'autre côté.

## Règles & style (linter)

Les scripts sont validés par **ShellCheck version 0.7.0** (installé via `apt-get`), sans aucune erreur.

```bash
sudo apt-get install shellcheck
shellcheck 0-change_your_home_IP
```

Contraintes Holberton :

- Interprétés sur **Ubuntu 22.04**.
- **Première ligne exactement** : `#!/usr/bin/env bash`.
- **Deuxième ligne** : un **commentaire** décrivant le script.
- Fichiers **exécutables** (`chmod +x`) et terminés par un **saut de ligne**.
- Bonnes pratiques : guillemeter les variables, éviter les commandes dépréciées si ShellCheck les signale. Note : `ifconfig` (paquet `net-tools`) peut ne pas être installé par défaut sur Ubuntu 22.04 — `sudo apt-get install net-tools` si besoin.

## En pratique

- **Tâche 0** exige `sudo` (écriture dans `/etc/hosts`). Pense à **sauvegarder** le fichier avant de l'écraser, et à remettre `127.0.0.1 localhost` après pour ne pas casser ta machine.
- **Tâche 1** : bien filtrer `inet ` (avec l'espace) pour exclure les lignes `inet6`. Le numéro de champ de `cut` dépend du format exact de `ifconfig` sur ta machine — teste et ajuste.
- **Tâche 2** : le port 98 est privilégié → `sudo`. Ouvre **deux terminaux** : l'un lance le script (`nc -l`), l'autre s'y connecte via `telnet localhost 98`. Le texte tapé côté telnet apparaît côté script.
- Piège : confondre `-l` (listen) et un simple appel client de `nc`. Sans `-l`, netcat essaie de se connecter, pas d'écouter.

## Ressources

- [What is localhost (Wikipedia)](https://en.wikipedia.org/wiki/Localhost)
- [What is 0.0.0.0 (Wikipedia)](https://en.wikipedia.org/wiki/0.0.0.0)
- [Modifier le fichier hosts sous Linux (MakeUseOf)](https://www.makeuseof.com/tag/modify-manage-hosts-file-linux/)
- [Exemples de netcat (The Geek Stuff)](https://www.thegeekstuff.com/2012/04/nc-command-examples/)
- [ShellCheck — doc officielle](https://www.shellcheck.net/)
- [`man ifconfig`, `man nc`, `man cut`, `man telnet`](https://man7.org/linux/man-pages/)
