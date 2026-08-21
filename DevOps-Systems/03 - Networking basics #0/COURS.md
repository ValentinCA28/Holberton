# Cours — Networking basics #0

Ce chapitre pose les fondations du réseau : le **modèle OSI**, les types de réseaux (LAN/WAN/Internet), les adresses (MAC, IP), les protocoles de transport (TCP/UDP), les **ports**, et deux outils shell (`netstat`, `ping`). L'objectif est de pouvoir expliquer, sans Google, comment deux machines communiquent.

## À retenir

### Le modèle OSI

**OSI** (*Open Systems Interconnection*) est un **modèle conceptuel** — pas un logiciel, pas un composant tangible. Il découpe la communication réseau en **7 couches**, de la plus basse (physique) à la plus haute (application). Son intérêt : segmenter un problème complexe en tranches indépendantes, pour raisonner et déboguer couche par couche.

| # | Couche | Rôle | Exemple |
|---|---|---|---|
| 7 | Application | Communication applicative | HTTP, SMTP, DNS |
| 6 | Présentation | Format, chiffrement | TLS/SSL, encodage |
| 5 | Session | Ouverture/maintien des sessions | sockets |
| 4 | **Transport** | Livraison bout-en-bout | **TCP, UDP** |
| 3 | **Réseau** | Routage entre réseaux | **IP, ICMP** |
| 2 | Liaison | Trames sur le lien local | Ethernet, **MAC** |
| 1 | Physique | Signal brut | câble, fibre, radio |

Organisation : **de la couche la plus basse (1) à la plus haute (7)**. Dans ce projet on se concentre sur la **couche 4 (Transport : TCP/UDP)** et la **couche 3 (Réseau : IP/ICMP)**.

> Réponses aux QCM du README : *« Qu'est-ce que le modèle OSI ? »* → **2** (modèle conceptuel décrivant les fonctions de communication sans égard à la structure interne). *« Comment est-il organisé ? »* → **2** (du plus bas au plus haut niveau).

### LAN, WAN, Internet

| | LAN | WAN |
|---|---|---|
| Nom | *Local Area Network* | *Wide Area Network* |
| Usage | Relier des appareils **locaux** (maison, bureau, campus) | Relier des **LAN entre eux** sur de grandes distances |
| Taille | Petite : une pièce, un bâtiment | Grande : villes, pays, continents |

En résumé : le **LAN** connecte des appareils locaux, le **WAN** connecte des LAN, et les WAN opèrent au-dessus de l'**Internet** (le réseau mondial des réseaux). Ton ordinateur chez toi est sur un **LAN** ; relier deux bureaux à quelques rues d'écart relève du **WAN** ; naviguer sur google.com depuis un smartphone en 4G passe par l'**Internet**.

### MAC vs IP address

- **Adresse MAC** (*Media Access Control*) : **identifiant unique** d'une interface réseau, gravé par le fabricant (ex : `00:1A:2B:3C:4D:5E`). Elle vit à la couche 2, ne change pas, et sert à identifier physiquement la carte réseau.
- **Adresse IP** : elle est **aux appareils réseau ce que l'adresse postale est aux maisons**. Elle localise l'appareil dans un réseau et permet le routage (couche 3). Elle peut changer (DHCP).

L'analogie : la **MAC** est comme ton numéro de sécurité sociale (fixe, personnel) ; l'**IP** est comme ton adresse postale (dépend d'où tu habites, peut changer).

### IP : publiques, privées, IPv4/IPv6, localhost, subnet

- **Deux types d'IP** : **publique** (visible sur Internet, attribuée par ton FAI) et **privée** (interne au LAN, plages `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`).
- **`localhost` / `127.0.0.1`** : l'adresse de **bouclage** (loopback) — la machine se désigne elle-même. Utile pour tester un service local sans passer par le réseau.
- **Subnet (sous-réseau)** : découpage d'un réseau IP en segments plus petits, via un **masque** (ex : `/24`). Ça organise le trafic et limite les domaines de diffusion.
- **IPv6** : créé parce que l'**IPv4 est épuisé** — ses ~4,3 milliards d'adresses (32 bits) ne suffisent plus. IPv6 utilise **128 bits**, soit un espace d'adressage colossal (~3,4×10³⁸ adresses).

### TCP vs UDP

Ce sont les **deux protocoles de transport** principaux au-dessus d'IP (couche 4).

| | TCP | UDP |
|---|---|---|
| Fiabilité | **Fiable** : accusés de réception, retransmission, ordre garanti | **Non fiable** : « fire and forget », pertes possibles |
| Vitesse | Plus lent (overhead) | Plus rapide (léger) |
| Analogie (README) | « lent mais sûr » | « rapide mais peut perdre des données » |
| Le worker TCP demande | *« As-tu bien reçu les colis x, y, z ? »* | (n'attend pas de confirmation) |
| Usages | Web, e-mail, transfert de fichiers | Streaming, jeux en ligne, DNS, VoIP |

> Réponses QCM : boîte TCP → **1** (lent mais sûr) ; boîte UDP → **2** (rapide, peut perdre) ; worker TCP → **1** (« as-tu reçu les colis ? »).

### Ports et sockets

Si l'IP est l'adresse postale de la maison, les **ports** sont ses **portes et fenêtres**. Un appareil dispose de **65535 ports**. Trois à mémoriser absolument :

| Port | Service |
|---|---|
| **22** | SSH |
| **80** | HTTP |
| **443** | HTTPS |

Un **socket** = **IP + port**. C'est le point de terminaison précis d'une connexion (ex : `192.168.1.10:443`).

### ICMP / ping

**ICMP** (*Internet Control Message Protocol*) est le protocole que les appareils utilisent pour **vérifier la disponibilité** d'autres appareils et remonter des erreurs. L'outil **`ping`** s'appuie sur ICMP : il envoie une requête « es-tu là ? » et mesure le temps d'aller-retour (RTT). Un ping rapide (quelques ms) = réseau en bonne santé ; un ping lent = latence, problème potentiel.

## Commandes & outils

- **`netstat`** — liste les connexions et sockets. Pour n'afficher que les sockets **en écoute** avec le PID et le nom du programme :
  ```bash
  sudo netstat -tulpn
  # -t TCP, -u UDP, -l listening, -p PID/program, -n numérique
  ```
  Variante conforme à l'exemple du README (colonne « only servers » + PID) :
  ```bash
  #!/usr/bin/env bash
  # Displays listening sockets with the PID and program name
  netstat -ltupn
  ```

- **`ping`** — teste la joignabilité via ICMP. Pinguer 5 fois :
  ```bash
  ping -c 5 8.8.8.8
  ```
  `-c 5` limite à 5 paquets. Sans `-c`, ping tourne indéfiniment.

- **Paramètres positionnels en Bash** — `$1` est le premier argument, `$#` le nombre d'arguments :
  ```bash
  #!/usr/bin/env bash
  # Pings an IP address passed as the first argument 5 times
  if [ "$#" -eq 0 ]; then
      echo "Usage: 5-is_the_host_on_the_network {IP_ADDRESS}"
  else
      ping -c 5 "$1"
  fi
  ```

## Règles & style (linter)

Les scripts Bash de ce projet sont validés par **ShellCheck** (aucune erreur tolérée).

```bash
sudo apt-get install shellcheck
shellcheck 4-TCP_and_UDP_ports
```

Contraintes Holberton pour les scripts Bash :

- Interprétés sur **Ubuntu 22.04**.
- **Première ligne exactement** : `#!/usr/bin/env bash`.
- **Deuxième ligne** : un **commentaire** expliquant ce que fait le script.
- Fichiers **exécutables** : `chmod +x 5-is_the_host_on_the_network`.
- Chaque fichier finit par un **saut de ligne**.
- Bonnes pratiques ShellCheck : **toujours guillemeter les variables** (`"$1"` et non `$1`) pour éviter le word-splitting, préférer `[ ... ]` ou `[[ ... ]]` correctement, ne pas utiliser de commandes non portables.

Pour les tâches à **QCM** (`0-OSI_model`, `1-types_of_network`, `2-MAC_and_IP_address`, `3-UDP_and_TCP`), le fichier réponse contient simplement le **numéro** de la bonne réponse, une réponse par ligne, terminé par un saut de ligne.

## En pratique

- Distingue bien **tâches QCM** (fichier texte avec un numéro) et **tâches scripts** (Bash exécutable + ShellCheck).
- Pour le script `netstat` (tâche 4), il faut souvent `sudo` pour voir le PID des process d'autres utilisateurs.
- Pour `5-is_the_host_on_the_network` : le message d'usage doit être **exactement** `Usage: 5-is_the_host_on_the_network {IP_ADDRESS}` (nom du fichier compris) et s'afficher quand **aucun** argument n'est passé.
- Piège fréquent : oublier `-c 5` sur `ping` (il faut 5 paquets, pas un flux infini).
- Piège ShellCheck : `ping -c 5 $1` déclenche un avertissement — mettre `"$1"`.

## Ressources

- [OSI model (Wikipedia)](https://en.wikipedia.org/wiki/OSI_model)
- [Les différents types de réseaux (Lifewire)](https://www.lifewire.com/lans-wans-and-other-area-networks-817376)
- [LAN (Wikipedia)](https://en.wikipedia.org/wiki/Local_area_network) · [WAN (Wikipedia)](https://en.wikipedia.org/wiki/Wide_area_network) · [Internet (Wikipedia)](https://en.wikipedia.org/wiki/Internet)
- [MAC address](https://whatismyipaddress.com/mac-address) · [What is an IP address](https://www.bleepingcomputer.com/tutorials/ip-addresses-explained/)
- [Private vs public IP](https://www.iplocation.net/public-vs-private-ip-address) · [IPv4 vs IPv6](https://www.webopedia.com/insights/ipv6-ipv4-difference/)
- [TCP vs UDP (How-To Geek)](https://www.howtogeek.com/190014/htg-explains-what-is-the-difference-between-tcp-and-udp/) · [Liste des ports TCP/UDP](https://en.wikipedia.org/wiki/List_of_TCP_and_UDP_port_numbers)
- [Ping / ICMP (Wikipedia)](https://en.wikipedia.org/wiki/Ping_%28networking_utility%29) · [Port vs socket (Stack Overflow)](https://stackoverflow.com/questions/152457/what-is-the-difference-between-a-port-and-a-socket)
- [ShellCheck — doc officielle](https://www.shellcheck.net/)
