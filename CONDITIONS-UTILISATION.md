# Conditions d'utilisation — PS5 Game Launcher

En ouvrant, en téléchargeant ou en utilisant **PS5 Game Launcher** (la réplique HTML et le thème Steam Big Picture), vous acceptez les conditions suivantes.

La version bilingue (FR / EN) est disponible ici : [`conditions.html`](conditions.html).

## 1. Objet
PS5 Game Launcher est un projet **open-source, amateur et non officiel** : une réplique d'interface inspirée de l'accueil de la PS5 et un thème pour Steam Big Picture. Il n'est ni affilié à, ni approuvé par Sony Interactive Entertainment, Valve, Rockstar Games ou leurs filiales. « PS5 », « DualSense », « Steam » et les autres marques citées appartiennent à leurs propriétaires respectifs.

## 2. Utilisation à vos risques et périls
PS5 Game Launcher est fourni **« en l'état »**, sans aucune garantie. L'auteur ne peut être tenu responsable d'aucun dommage matériel, logiciel, perte de données ou préjudice résultant de son utilisation, y compris dans le cadre du thème Steam.

## 3. Contenus, jaquettes et marques
- Les jaquettes, illustrations, logos et descriptions des jeux proviennent de services tiers publics et restent la propriété de leurs éditeurs et ayants droit.
- Le projet ne distribue **aucun fichier de jeu, aucun code de jeu et aucune ressource propriétaire** : il affiche des visuels publics dans une interface de démonstration.
- Si vous êtes titulaire de droits sur un contenu affiché et souhaitez son retrait, contactez l'auteur sur Discord : le visuel sera retiré ou remplacé.

## 4. Jeux et lancement
- La **réplique HTML** est une démonstration : le bouton Play affiche un overlay de lancement animé et ne démarre aucun vrai jeu.
- Le **thème Steam** relaie uniquement les lancements de Steam : jeux de votre bibliothèque et raccourcis non Steam que vous avez configurés (par exemple GTA VI via le raccourci « VODKA (quick play) »).
- **Vous restez responsable** des jeux, émulateurs, lanceurs et logiciels que vous installez et lancez, ainsi que du respect de leurs licences respectives.

## 5. Thème Steam Big Picture
- Le thème est injecté à la volée dans la page CEF de Big Picture via le port de débogage local de Steam (`-cef-enable-debugging`, `127.0.0.1:8080`). Il ne modifie **aucun fichier d'installation** de Steam.
- Le raccourci non Steam GTA VI est enregistré dans les **données utilisateur** de Steam (`shortcuts.vdf` et dossier `grid`). Vous pouvez le supprimer à tout moment depuis Steam.
- Le port de débogage ne doit **jamais être exposé sur Internet** ni laissé ouvert sans nécessité : quittez Steam ou relancez-le sans l'option pour le refermer.
- Le thème dépend de l'interface interne de Steam et peut cesser de fonctionner après une mise à jour de Steam.

## 6. Données et services tiers
- Vos préférences (langue de la page de présentation) restent localement dans votre navigateur (`localStorage`). Aucun tracker, aucune analytique, aucune donnée personnelle n'est collectée par le projet.
- Les visuels des jeux sont chargés depuis un service tiers (`psclaud.com`) et les polices de la page de présentation depuis Google Fonts, sans garantie de disponibilité. Une connexion Internet est nécessaire pour afficher les jaquettes.

## 7. Aucune garantie
PS5 Game Launcher est distribué dans l'espoir qu'il sera utile, **sans garantie d'aucune sorte**, expresse ou implicite, y compris sans garantie de qualité marchande ou d'adéquation à un usage particulier.

## 8. Évolution des conditions
Ces conditions peuvent évoluer avec les versions. La version en vigueur est celle publiée dans ce dépôt à la date d'utilisation. Le code source est publié sous licence MIT (voir [`LICENSE`](LICENSE)).
