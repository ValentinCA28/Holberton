# RNCP Preparation - Backend - Sécurité, Infrastructure & tests

> Holberton · projet #3234 · **RNCP 5 - Parcours de préparation**  
> https://intranet.hbtn.io/projects/3234

# RNCP Preparation - Backend - Sécurité, Infrastructure & tests

<br>

#### Clarification
* Selon la spécialisation choisie, vous allez soit découvrir de nouvelles choses dans **tout le parcours** de la préparation au passage de titre RNCP,  soit revoir des éléments que vous connaissez déjà.
* **Très important**
	* La série des projets de préparation au titre RNCP est constituée principalement d'une liste de ressources, des documentations, des rappels et de quizzes Et non pas des tâches.
	* L'objectif est de mieux vous préparer à ce qui est attendu **d'un point de vue technique** dans le rapport et **à l'entretien technique auprès des jurés**.
	* Les questions des quizzes couvrent des questions types que nombreux candidats ont eu mais ça reste toujours une liste non-exhaustive OU **des questions qui vous rapprochent des questions sur des sujets qu'on peut vous poser** !

<br>

#### Introduction
* La sécurité informatique est un point primordial dans le développement d'applications.
* Pour la réussite du titre RNCP, il est important de connaître au moins quelques types de failles de sécurité, savoir les définir, d'où elles viennent et comment se protéger d'elles ! Il faut avoir plus de détails et de connaissances pour le RNCP 6 que le RNCP 5
* Vous n'êtes pas obligé de maîtriser le sujet mais vous devez au moins avoir des connaissances générales et être capable de répondre à des questions sur les failles de sécurité : comment s'en prémunir et mettre certaines mesures de sécurité dans l'application.
* Vous devez savoir expliquer et mettre en place des stratégies de sécurité telle que le hachage, le chiffrement etc...
* Vous devez connaître les différents types d'architecture d'application web, pour le RNCP 6.
* **Faites attention :**
	* Ne partagez pas des données de configurations sensibles et ne les mettez pas sur github, gitlab ou autre..
	* Pensez au hachage et au chiffrement de data.
	* etc..

<br>

#### Concepts et notions
* Application monolithe (Monolithic application) **==> Puisque vous travaillez sur des projets perso (des prototype) vous allez naturellement faire une application monolithe !**
* Microservices Architecture
* Le modèle MVC
* Injections SQL
* CSRF
* XSS
* Monitoring
* Hachage (Hashing)
* Chiffrement (Encryption)
* Backup de BDD
* HTTPS
* SSL / TLS
* **PoLP** The principle of least privilege (EN) - Principe de moindre privilège (FR)
* Et bien plus d'autres vulnérabilités (cette liste n'est pas exhaustive).

<br>

#### Les objectifs
###### Vous devez être capable de :
* Mettre en place ou au moins de savoir comment mettre en place des mesures de sécurité.
* Savoir expliquer et définir les failles.
* Maîtriser au moins quelques points tels que : hashing, encryption et SQL injection.
* Comprendre la différence entre le hachage et le chiffrement.
* Les concepts et notions mentionnés
* De nombreuses autres vulnérabilités existantes…

<br>

#### Les ressources - Infrastructure et architecture d'application
* [Architecture en couches](https://fr.wikipedia.org/wiki/Architecture_en_couches)
* [Qu’est-ce Qu’une APPLICATION MULTI-COUCHES En Développement](https://www.youtube.com/watch?v=L3A1KRJMZBA&ab_channel=NicoDevelop)
* [MVC - wiki](https://fr.wikipedia.org/wiki/Mod%C3%A8le-vue-contr%C3%B4leur)
*  [Qu'est-ce que l'architecture MVC](https://www.youtube.com/watch?v=gs-61l4Z32M&t=68s&ab_channel=BandedeCodeurs)
*  [Application monolithe](https://fr.wikipedia.org/wiki/Application_monolithe)
*  [Comprendre les microservices en 6 minutes](https://www.youtube.com/watch?v=ucHwp1jUS2w&ab_channel=Cookieconnect%C3%A9)

<br>

#### Les ressources - Sécurité
* [Présentation courte - Le Hachage](https://docs.google.com/presentation/d/180EQkmZEUl8h9JVCrfan2H4YjV6dgdJID0W-DQ9glVI/edit?usp=sharing)
* [Présentation courte - Le chiffrement](https://docs.google.com/presentation/d/1S8siHZShpQngljso8Ze1CfuPri4xUeGAbqXJtaZi4BQ/edit?usp=sharing)
* [Présentation - Scalabilité / Scalability](https://docs.google.com/presentation/d/1lCc5H3ekJ4D0sZLag0Thg6-FFmcLuhRWYFfBadgd1Fg/edit?usp=sharing)
*  [PoLP - Principe de moindre privilège](https://fr.wikipedia.org/wiki/Principe_de_moindre_privil%C3%A8ge)
* [50 minutes - 6 vidéos - Injections SQL, CSRF, XSS ...](https://www.youtube.com/playlist?list=PLjwdMgw5TTLX78SfXDcVIV-O-RGdfx7ld&cbrd=1&ucbcb=1)
* [SSL et HTTPS](https://www.cloudflare.com/fr-fr/learning/ssl/what-is-ssl/#:~:text=SSL%2C%20ou%20Secure%20Sockets%20Layer,donn%C3%A9es%20dans%20les%20communications%20Internet.)
* [Injections SQL (SQLi) : principes, impacts, exploitations et bonnes pratiques de sécurité](https://www.vaadata.com/blog/fr/injections-sql-principes-impacts-exploitations-bonnes-pratiques-securite/)
* [ Tout ce qu'il faut savoir sur les failles CSRF en 5 minutes](https://www.youtube.com/watch?v=UxmXhnrYv8k&ab_channel=Hack%26DevavecR%C3%A9mi)
* [Tout ce qu'il faut savoir sur les failles XSS en 5 minutes](https://www.youtube.com/watch?v=SzWtrFUflQU&ab_channel=Hack%26DevavecR%C3%A9mi)
* [Découverte de MySQL : Sauvegarde ses bases avec mysqldump](https://www.youtube.com/watch?v=O5GADAyuOPo&ab_channel=Grafikart.fr)
* [OWASP](https://owasp.org/www-project-top-ten/)

<br>

#### Suggestions des projets (à faire / refaire / revisiter, en cas de besoin)
* [Web infrastructure design](https://intranet.hbtn.io/rltoken/Q_LMZgma9psHRxlIHj8Ugw)
* **==> Si vous n'avez pas accès à ces projets n'hésitez pas à demander à votre SWE ou à la personne qui le / la remplace s'il / elle est absent(e).**


#### Testing
##### Pour RNCP 5 seulement. Pour le RNCP 6 il y a un projet sur le DevOps et le testing donc pas besoin de consulter cette partie
* Pensez à préparer un jeu de test,  comment vous avez effectuer les tests ?
	* Des tests manuels avec Postman ?
	* Des test unitaires ?
	* etc...
* Pensez à prendre des captures d'écrans des tests effectués pour les ajouter dans le rapport du titre RNCP
* Pensez à bien organiser et planifier les scénarios de tests avant de passer à l'action
* Pensez à ajouter des jeux de tests effectuer dans le rapport.
* **Ressources sur les tests :**
	* [Comment faire des tests unitaires ?](https://www.youtube.com/results?search_query=comment+faire+des+tests+unitaires)
	* [Tests d'intégration](https://yogosha.com/fr/blog/test-integration/)
	* [Vidéo - tester son API avec Postman](https://www.youtube.com/watch?v=wPsdU4tWuy4&t=66s&ab_channel=AKDEV)

<br>
