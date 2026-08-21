# Cours — Reconnaissance & Fingerprinting

La reconnaissance est la **première phase technique** d'un pentest : avant d'attaquer, on cartographie. L'objectif de ce chapitre est de dresser la **surface d'attaque** de l'application cible — technologies utilisées, sous-domaines, endpoints exposés, en-têtes HTTP, informations publiques (OSINT) — sans jamais sortir du périmètre autorisé au kick-off. On ne casse rien : on **observe et on cartographie**.

## À retenir

### Reconnaissance passive vs active
C'est la distinction fondamentale du chapitre.

| | Reconnaissance **passive** | Reconnaissance **active** |
|---|---|---|
| Principe | Collecter des infos **sans toucher** directement la cible | **Interroger** directement la cible |
| Exemples | `whois`, Google dorking, certificats TLS publics, DNS via résolveurs tiers, archives web | `nmap`, banner grabbing, `whatweb`, requêtes HTTP directes |
| Trace laissée | Quasi nulle, indiscernable d'un visiteur normal | Visible dans les logs de la cible (IP, requêtes) |
| Risque de scope | Faible | Élevé : chaque paquet doit rester dans le périmètre autorisé |

On commence **toujours par le passif** : il est discret, légal partout, et oriente le peu d'actif qu'on fera ensuite. Analogie : le passif, c'est étudier les plans d'un bâtiment et le regarder depuis la rue ; l'actif, c'est aller frapper aux portes pour voir lesquelles sont ouvertes — et ça se voit.

### Le fingerprinting
« Prendre les empreintes » d'un système, c'est **identifier précisément** ce qui tourne : serveur web (nginx, Apache), langage/framework (PHP, Django, Express, Rails), CMS (WordPress, Drupal), version du système, technologies front (React, jQuery), CDN, WAF. Pourquoi ? Parce qu'une **version connue** mène à des **vulnérabilités connues** (CVE). Savoir « nginx 1.18.0 + PHP 7.4 » transforme une cible opaque en liste de pistes concrètes.

### La surface d'attaque
C'est l'ensemble des **points d'entrée** par lesquels un attaquant peut interagir avec le système : pages, formulaires, API, ports ouverts, sous-domaines, paramètres d'URL, en-têtes. **Plus la surface est large, plus il y a de risques.** La recon vise à la rendre **visible et exhaustive** — on ne peut auditer que ce qu'on a découvert.

### DNS, sous-domaines et WHOIS
- **DNS** : le système qui traduit les noms (`example.com`) en IP. Les enregistrements (`A`, `AAAA`, `MX`, `NS`, `TXT`, `CNAME`) révèlent l'infrastructure : serveurs mail, services tiers, sous-domaines.
- **Sous-domaines** : `admin.`, `dev.`, `staging.`, `api.` cachent souvent des environnements moins sécurisés ou oubliés. Les énumérer élargit la surface. Attention : **ne tester que les sous-domaines dans le scope**.
- **WHOIS** : l'enregistrement d'un nom de domaine (propriétaire, dates, registrar, parfois contacts). Utile pour comprendre le contexte organisationnel.

### En-têtes HTTP et banner grabbing
Les réponses HTTP en disent long. L'en-tête `Server:` ou `X-Powered-By:` trahit la stack ; l'**absence** d'en-têtes de sécurité (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`) est déjà un finding en soi. Le **banner grabbing** consiste à lire la « bannière » qu'un service renvoie à la connexion (version du serveur, protocole).

### OSINT (Open Source Intelligence)
Le renseignement en sources ouvertes : tout ce qu'on peut apprendre **légalement et publiquement** — dépôts GitHub (secrets/clés oubliés), pages LinkedIn (noms d'employés → emails), Google dorks, moteurs comme Shodan, archives web. En pentest applicatif, l'OSINT révèle des sous-domaines, des technos, parfois des identifiants divulgués par erreur.

## Commandes & outils

> Toutes les commandes ci-dessous ne s'exécutent **que sur une cible explicitement autorisée** (voir chapitre 01). Remplace `example.com` par ta cible en scope.

### whois — enregistrement de domaine (passif)
```bash
whois example.com
# Filtrer l'essentiel : dates, registrar, name servers
whois example.com | grep -iE 'registrar|creation|expir|name server'
```

### dig / host — interrogation DNS (passif via résolveurs tiers)
```bash
dig example.com A +short          # adresse(s) IPv4
dig example.com MX +short         # serveurs mail
dig example.com TXT +short        # SPF, vérifications de domaine, indices d'outils
dig NS example.com +short         # serveurs de noms faisant autorité
dig example.com ANY               # vue globale (souvent limitée par les résolveurs)
```

### Énumération de sous-domaines
```bash
# Passif via les logs de certificats TLS publics (Certificate Transparency)
curl -s "https://crt.sh/?q=%25.example.com&output=json" | \
  grep -oE '"name_value":"[^"]+"' | cut -d'"' -f4 | sort -u
```

### nmap — scan de ports et services (actif)
```bash
# Scan rapide des ports courants + détection de version des services
nmap -sV --top-ports 1000 example.com

# Découverte de service + scripts par défaut (attention : plus bruyant)
nmap -sC -sV -oN recon/nmap.txt example.com

# Cibler des ports web précis et deviner la techno
nmap -p 80,443,8080,8443 -sV example.com
```
- `-sV` : détecte la **version** des services (cœur du fingerprinting).
- `-sC` : lance les scripts NSE par défaut (bannières, certificats, infos utiles).
- `-oN fichier` : sauvegarde le rapport (traçabilité pour le rapport final).

### whatweb — fingerprinting web
```bash
whatweb https://example.com                 # techno détectée, serveur, CMS, JS
whatweb -a 3 https://example.com             # niveau d'agressivité 3 (plus poussé)
```

### Banner grabbing manuel
```bash
# Lire uniquement les en-têtes HTTP de réponse (méthode HEAD)
curl -sI https://example.com

# Repérer les en-têtes de sécurité manquants (finding potentiel)
curl -sI https://example.com | grep -iE 'server|x-powered-by|strict-transport|content-security|x-frame'

# Bannière d'un service via une connexion TCP brute
echo -e "HEAD / HTTP/1.0\r\n\r\n" | nc example.com 80
```

### nikto — scan web de premier niveau (actif)
```bash
nikto -h https://example.com -o recon/nikto.txt
# Repère fichiers obsolètes, en-têtes manquants, configs à risque
```

## Règles & style (méthodologie, éthique & scope)

Il n'y a pas de linter ici. La « qualité » d'une recon se mesure à sa **méthode** et au respect strict du **cadre**.

### Méthodologie
1. **Passif d'abord, actif ensuite.** On épuise les sources sans contact avant d'envoyer le moindre paquet.
2. **Du large au précis.** D'abord la surface (domaines, ports), puis on affine (versions, endpoints).
3. **Tout documenter, horodaté.** Chaque commande, chaque sortie sauvegardée (`-oN`, `-o`, `tee`). La recon alimente directement le rapport final.
4. **Corréler.** Un sous-domaine `dev.` + une version obsolète repérée par `whatweb` = une piste prioritaire pour l'audit (chapitre 03).

### Éthique & scope — non négociable
- **Autorisation écrite obligatoire** avant toute recon **active**. Le passif reste discret, mais l'actif touche la cible et se voit.
- **Rester strictement dans le périmètre** défini au kick-off : ne scanner que les domaines/IP autorisés. Un sous-domaine découvert n'est pas automatiquement dans le scope.
- **Pas de scan agressif** susceptible de dégrader le service (rate élevé, DoS) sans accord explicite.
- **Attention aux tiers** : scanner une IP d'hébergeur (AWS, Cloudflare…) peut violer *ses* conditions — vérifier à qui appartient réellement l'infra.
- **Confidentialité** : les infos collectées restent dans le cadre de l'audit (responsible disclosure).

## En pratique

**Objectif du chapitre :** produire une **cartographie de la surface d'attaque** de l'application cible, qui servira de base à l'audit OWASP (chapitre 03).

**Déroulé conseillé :**

1. Recon **passive** : `whois`, DNS (`dig`), sous-domaines via `crt.sh`, OSINT (GitHub, Google dorks).
2. Fingerprint web **passif/léger** : `curl -sI` sur les en-têtes, repérer les techs.
3. Recon **active** ciblée et autorisée : `nmap -sV`, `whatweb`, `nikto` sur les hôtes en scope.
4. **Consolider** : un document listant stack technique, sous-domaines, endpoints, ports ouverts, en-têtes de sécurité manquants.

**Pièges classiques :**

- **Scanner hors scope** : l'erreur la plus grave. Un sous-domaine trouvé ≠ autorisé.
- **Sauter le passif** et taper direct au `nmap -A` bruyant : on se fait repérer et on rate le contexte.
- **Ne rien sauvegarder** : sans logs horodatés, impossible de justifier un finding ou de rédiger le rapport.
- **Confondre bannière et réalité** : une bannière peut être masquée ou mentie (WAF, header custom). Croiser plusieurs outils.
- **Scans agressifs** qui perturbent une app en production : rester léger, prévenir le client si besoin.

## Ressources

- [Projet #4032 — Cyber Portfolio Kickstart (intranet Holberton)](https://intranet.hbtn.io/projects/4032)

**Références fiables :**

- [OWASP WSTG — Information Gathering](https://owasp.org/www-project-web-security-testing-guide/stable/4-Web_Application_Security_Testing/01-Information_Gathering/) — la phase de recon selon OWASP.
- [Nmap — Reference Guide officiel](https://nmap.org/book/man.html) — options, timing, scripts NSE.
- [WhatWeb (GitHub)](https://github.com/urbanadventurer/WhatWeb) — fingerprinting web.
- [crt.sh — Certificate Transparency search](https://crt.sh/) — découverte passive de sous-domaines.
- [OWASP Amass](https://github.com/owasp-amass/amass) — cartographie de surface d'attaque et énumération de sous-domaines.
- [Shodan](https://www.shodan.io/) — moteur de recherche des services exposés (OSINT).
