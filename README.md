# 🎮 PS5 Game Launcher by KROSOVO

**L'accueil de la PS5 reconstruit à la main, dans une seule page HTML.**

PS5 Game Launcher reproduit l'interface d'accueil de la PS5 dans une page HTML/CSS/JS autonome — barre du haut, rangée de tuiles carrées avec anneau de focus conique, fond plein écran avec l'illustration du jeu, hub **Play / Options**, vues **Explore**, **Game Library** et **Media** — avec 22 jeux, la manette (DualSense, Xbox, manette standard) et le clavier / Steam Input.

🌐 [**Page du projet**](https://KROSOVO.github.io/ps5-game-launcher/) — présentation, aperçu, toutes les versions et support.

▶️ [**Ouvrir le launcher**](https://KROSOVO.github.io/ps5-game-launcher/app/) — directement dans le navigateur, sans rien installer.

🖥️ [**Thème Steam Big Picture**](https://github.com/KROSOVO/ps5-game-launcher/blob/main/steam-bigpicture-theme/README.md) — le même accueil dans Steam, avec les vrais jeux de la bibliothèque.

💬 [**Discord**](https://discord.com/users/809470888101543977) — support, signalement de bugs et suggestions.

📦 [**Dernière release**](https://github.com/KROSOVO/ps5-game-launcher/releases/latest) — ZIP prêt à l'emploi (réplique + thème Steam).

## 📸 Aperçu

| Accueil — Grand Theft Auto VI | Explore & tableau de bord | Game Library |
| --- | --- | --- |
| ![Accueil](assets/replica-gta6.jpg) | ![Explore](assets/replica-explore.jpg) | ![Bibliothèque](assets/replica-library.jpg) |

| Accueil Steam Big Picture | Paramètres | Pages de jeu |
| --- | --- | --- |
| ![Thème Steam — accueil](assets/steam-accueil.jpg) | ![Thème Steam — paramètres](assets/steam-parametres.jpg) | ![Thème Steam — page de jeu](assets/steam-page-jeu.jpg) |

## 🕹️ Le launcher

L'application est une **page HTML unique** (`app/index.html`) :

👉 [**Ouvrir le launcher**](https://KROSOVO.github.io/ps5-game-launcher/app/)

- **Écran de bienvenue** : sélection du profil « Player » façon PS5, puis build-in de l'accueil (la rangée glisse, les tuiles poussent, la barre du haut tombe, le hub monte).
- **Barre du haut** : onglets Games / Media, recherche, réglages, icônes Xbox / PS3 / PS4 / PS2 / Switch, profil et horloge en direct.
- **Carrousel** : tuiles carrées de 92 px, voisines à 63 %, anneau de focus conique animé, libellé + badge sous la tuile active.
- **Fond & hub** : illustration plein écran du jeu sélectionné avec fondu, titre, bouton **Play**, **Options**, cartes **Your Activity**, **About** et **Game Details**.
- **Explore** : cartes en verre — activité et temps de jeu, manette, stockage, captures, amis, What's New, Recently Played, téléchargements.
- **Game Library** : grille complète des 22 jaquettes avec anneau de focus, compteur et tri.
- **Media** : onglet dédié avec tuiles Musique / Médias.
- **Lancement** : overlay plein écran avec l'illustration du jeu et compteur de lancements (démonstration : aucun vrai jeu n'est lancé).

> ℹ️ Une connexion Internet est nécessaire pour charger les jaquettes et illustrations (hébergées sur `psclaud.com`).

## 🎮 Manette & Steam Input

| Bouton | Action |
| --- | --- |
| Croix directionnelle / stick gauche | Naviguer (avec auto-répétition) |
| ✕ / A / Entrée | Valider |
| ○ / B / Espace / Échap | Retour |
| □ / △ / PageUp / PageDown | Onglets Games / Media |
| Options / Tab | Options |
| PS / Guide / Home | Revenir à la tuile Explore |

La navigation spatiale passe par zones (`carousel`, `top`, `actions`, `explore`, `library`), au clavier comme à la manette. Le mode **Steam Input** (clavier virtuel) est pris en charge nativement.

## 🖥️ Thème Steam Big Picture

Le dossier [`steam-bigpicture-theme/`](steam-bigpicture-theme/) contient un thème complet pour **Steam Big Picture sur Windows**, injecté à la volée via le port de débogage CEF de Steam (`-cef-enable-debugging`, port 8080) sans modifier l'installation de Steam :

- **Accueil** : copie exacte de la réplique (barre du haut, tuiles 92 px, anneau conique, scrim, hub aux mêmes positions), pilotée par les jeux récents de Steam.
- **Paramètres**, **Bibliothèque**, **Téléchargements**, **Médias**, **pages de jeu**, **menu principal** et pied de page : verre PS5, fond aurore + étoiles, pilules et anneaux de focus.
- **GTA VI en jeu non Steam** : ajouté à la bibliothèque Steam comme raccourci **« Grand Theft Auto VI »** (App ID `2925502361`) pointant sur le lanceur du bureau **`VODKA (quick play).lnk`** (`vodka-launcher.exe --play`), avec les visuels et textes GTA VI de la réplique.

```powershell
# Depuis le dossier steam-bigpicture-theme/
.\Lancer-Theme-PS5.cmd     # relance Steam avec le port CEF, ouvre Big Picture et injecte le thème
.\Retirer-Theme-PS5.cmd    # retire le thème de la session en cours
```

📖 Guide complet : [`steam-bigpicture-theme/README.md`](steam-bigpicture-theme/README.md)

| Accueil (GTA VI) | Bibliothèque | Non Steam — GTA VI |
| --- | --- | --- |
| ![Accueil Steam](assets/steam-accueil.jpg) | ![Bibliothèque Steam](assets/steam-bibliotheque.jpg) | ![Non Steam](assets/steam-nonsteam.jpg) |

## ✨ Fonctionnalités

- 🎮 **Accueil PS5 fidèle** : barre du haut, tuiles, anneau de focus, libellé + badge, hub.
- 🖼️ **22 jeux, vraies jaquettes** : jaquettes, illustrations, logos et descriptions réels, avec repli automatique.
- 🧭 **Explore & tableau de bord** : cartes en verre (activité, manette, stockage, captures, amis, What's New, Recently Played, téléchargements).
- 📋 **Hub du jeu** : Play / Options, Your Activity, About, Game Details (source, développeur, éditeur, App ID).
- 🗂️ **Game Library & Media** : grille de jaquettes et onglet Media.
- 🕹️ **Manette & clavier** : DualSense / Xbox / manette standard, navigation spatiale par zones, auto-répétition, mode Steam Input.
- 👋 **Écran de bienvenue** : sélection de profil puis build-in de l'accueil, animations toujours actives.
- 🚀 **Lancement animé** : overlay plein écran avec l'illustration du jeu.
- 🖥️ **Thème Steam Big Picture** : accueil, paramètres, bibliothèque, téléchargements, médias, pages de jeu, menu principal ; GTA VI non Steam reconnu.
- 📦 **Zéro dépendance** : un seul fichier HTML, aucun framework, aucun build.

## 📦 Versions

**Version actuelle :** V1.0.0 — première version publique : la réplique complète (accueil, Explore, hub, bibliothèque, média, manette et Steam Input) et le thème Steam Big Picture avec GTA VI en jeu non Steam.

👉 [**Accéder à la dernière version**](https://KROSOVO.github.io/ps5-game-launcher/Pre-Releases/V1.0.0.html)

Les versions antérieures sont conservées dans le dossier [`Pre-Releases/`](Pre-Releases/). Chaque version est aussi publiée dans les [releases GitHub](https://github.com/KROSOVO/ps5-game-launcher/releases) avec une archive ZIP.

## 🚀 Lancer en local

- **Dans le navigateur** : ouvre [`app/index.html`](app/index.html) (Chrome, Edge, Brave ou Firefox récents).
- **Avec la release** : télécharge le ZIP de la [dernière release](https://github.com/KROSOVO/ps5-game-launcher/releases/latest), décompresse-le puis :
  - ouvre `index.html` pour la réplique ;
  - double-clique sur `steam-bigpicture-theme/Lancer-Theme-PS5.cmd` pour le thème Steam (Windows + Node.js requis).

## 📁 Fichiers

| Fichier / dossier | Rôle |
| --- | --- |
| `index.html` | Page de présentation du projet (GitHub Pages, thème PS5, FR / EN) |
| `app/` | Le launcher (réplique HTML autonome) + icônes et manifest |
| `Pre-Releases/` | Archives des versions publiées (`V1.0.0.html`, …) |
| `steam-bigpicture-theme/` | Thème Steam Big Picture : CSS/JS injectés, lanceurs `.cmd`, guide et captures |
| `assets/` | Captures d'écran et icône utilisées par la page de présentation et le README |
| `conditions.html` / `CONDITIONS-UTILISATION.md` | Conditions d'utilisation (FR / EN) |
| `LICENSE` | Licence MIT |

## ⚠️ Limites connues

- La **réplique HTML** est une démonstration : elle n'installe ni ne lance de vrais jeux (l'overlay de lancement est animé).
- Les jaquettes et illustrations sont **hot-linkées** depuis `psclaud.com` : sans Internet, seuls les textes et les dégradés de repli s'affichent.
- Le **thème Steam** est un prototype pour Steam Windows (testé avec le build `1797451042`, CEF 126) : certaines classes CSS de Steam sont obfusquées et peuvent changer après une mise à jour.
- Le thème nécessite que Steam soit lancé avec `-cef-enable-debugging` (le port 8080 n'écoute que sur `127.0.0.1`) et que Node.js soit installé pour le watcher `inject.js`.
- Le magasin Steam reste la page web intégrée de Steam ; « Contacts et chat » ouvre la fenêtre d'amis séparée, hors du thème.
- Le raccourci non Steam GTA VI suppose que le lanceur **VODKA (quick play)** est installé ; il pointe sur `C:\Users\usr\AppData\Local\VODKA\vodka-launcher.exe --play`.

## ⚖️ Licence & conditions

- Code source sous licence **MIT** — voir [`LICENSE`](LICENSE).
- Conditions d'utilisation : [`conditions.html`](conditions.html) · [`CONDITIONS-UTILISATION.md`](CONDITIONS-UTILISATION.md).
- Projet personnel de **KROSOVO**, non affilié à Sony Interactive Entertainment, Valve ou Rockstar Games. PS5, DualSense, Steam et les visuels de jeux appartiennent à leurs propriétaires respectifs.
