# Thème « PS5 Game Launcher » pour Steam Big Picture (Windows) — prototype

Ce dossier contient un essai fonctionnel de thème pour **Steam Big Picture sur Windows** qui
reprend l'apparence de la réplique PS5 (`../index.html`) sur **tout Big Picture** :

- **Accueil (réplique exacte du PS5 Game Launcher)** : superposition fidèle à
  `../index.html` — barre du haut complète (Games / Media, recherche, réglages, icônes
  Xbox / PS3 / PS4 / PS2 / Switch, avatar, horloge), rangée de tuiles carrées 92 px
  (voisines à 63 %, pas de 66 + 21 px, anneau conique animé sur la tuile active, libellé
  + badge PC sous la tuile), fond plein écran avec l'art du jeu et le voile exact de la
  réplique, hub **Your Activity / About / Game Details** placé aux mêmes endroits
  (titre à 38,4 vh, boutons à +46 px, cartes à 56,5 vh) avec les vraies données Steam
  (temps de jeu, description, développeur, éditeur). La liste des jeux récents de Steam
  reste présente mais invisible : la croix directionnelle / le clavier continuent de la
  parcourir et la superposition suit la tuile sélectionnée.
- **Paramètres** (toutes les catégories : Système, Internet, Stockage, Affichage, Audio,
  Contrôleur, Clavier, Personnalisation, Accessibilité, Notifications, Contacts et chat,
  Téléchargements, Cloud, En jeu, Famille, Remote Play, Voix en jeu, Enreg. de parties,
  Accueil, Bibliothèque, Magasin, Interface) : fond aurore + étoiles, barre « Paramètres /
  catégorie », barre latérale en verre avec pilules et anneau de focus, lignes en cartes de
  verre, listes déroulantes et boutons en pilules PS5, interrupteurs bleus.
- **Bibliothèque** : filtres en pilules (Tous vos jeux, Installés, Favoris, Non Steam),
  jaquettes arrondies avec anneau de focus, barre « Bibliothèque / filtre ».
- **Téléchargements** : sections et lignes en cartes de verre, boutons ronds, barre
  « Téléchargements ».
- **Médias** : captures arrondies avec anneau de focus, barre « Médias ».
- **Pages de jeu** (Activité / Contenu perso / Communauté / Informations sur le jeu) :
  bandeau d'actions en verre, bouton principal et boutons ronds façon PS5, onglets en
  pilules, barre « Bibliothèque / nom du jeu ».
- **Menu principal** (panneau latéral Steam) : panneau en verre marine, entrées en pilules
  avec anneau de focus.
- **Pied de page** de Big Picture : fines indications de touches sur dégradé sombre.

Aucun fichier d'installation de Steam n'est modifié : le thème est injecté à la volée dans
la page CEF de Big Picture et dans la vue du menu principal via le port de débogage de Steam
(`-cef-enable-debugging`, port local 8080).

### GTA VI en jeu non Steam

**Grand Theft Auto VI** a été ajouté à la bibliothèque Steam comme jeu **non Steam**
(raccourci `Grand Theft Auto VI`, App ID `2925502361`) :

- il pointe sur le lanceur du bureau **`VODKA (quick play).lnk`** :
  `"C:\Users\usr\AppData\Local\VODKA\vodka-launcher.exe"` avec l'option `--play`
  (et non le simple `VODKA.lnk` sans argument) ;
- Steam a enregistré le raccourci dans
  `C:\Program Files (x86)\Steam\userdata\1419674924\config\shortcuts.vdf` et les
  jaquettes/bannière GTA VI dans le dossier `grid\` voisin (`2925502361p.png`,
  `2925502361_hero.png`, `2925502361.png`) ;
- le thème (v21) reconnaît cet App ID : dans l'accueil, la page de jeu et la
  bibliothèque, il affiche l'art et les textes GTA VI de la réplique PS5
  (`background.webp`, `icon.webp`, description Rockstar Games, source « Non-Steam ») ;
- il apparaît dans **Bibliothèque → Non Steam** et dans les jeux récents de l'accueil
  (un premier lancement réel a été effectué, ce qui a créé la tuile « Récents »).

## Lancer l'essai

1. Vérifie que **Node.js** est installé (`node -v` dans un terminal).
2. Double-clique sur **`Lancer-Theme-PS5.cmd`**.
   - Si Steam tourne déjà sans le port de débogage, le script le ferme proprement
     (`steam.exe -shutdown`) puis le relance avec `-cef-enable-debugging`.
   - Il ouvre ensuite **Steam Big Picture** et lance le « watcher » qui injecte le thème.
   - Si Steam demande « Qui joue ? », choisis ton profil : Big Picture s'ouvre et le thème
     s'applique automatiquement (le watcher attend).
3. Garde la fenêtre noire du script ouverte pendant l'utilisation (Ctrl+C ou fermeture =
   arrêt du watcher ; le thème reste jusqu'à la fermeture de Big Picture).

## Ce que fait le thème

- **Fond** : art `library_hero` du jeu sélectionné en plein écran (fondu entre les jeux),
  étoiles/bokeh et voile dégradé façon réplique.
- **Barre du haut** : onglets `Games` / `Media` à gauche (les icônes Steam restent à droite :
  réseau, chat, horloge, profil).
- **Carrousel** : les tuiles Steam « Jeux récents » deviennent des tuiles arrondies ; la tuile
  sélectionnée reçoit un anneau blanc lumineux. La navigation manette/clavier native de Steam
  continue de fonctionner (croix directionnelle / stick, ✕ / A, ○ / B).
- **Hub** : titre du jeu, bouton `Play` (relaie le clic sur la tuile focalisée, même action
  que ✕ / A), bouton `…` (rappel des contrôles) et cartes :
  - `Your Activity` : temps de jeu (2 semaines), dernier lancement ;
  - `About` : description officielle + genres (API publique du Store Steam, mise en cache) ;
  - `Game Details` : source (`Steam` ou `Non-Steam`), développeur, éditeur, App ID.
- **Jeux non Steam personnalisés** : GTA VI (App ID `2925502361`) utilise l'art et les
  textes de la réplique PS5 (voir ci-dessus) ; les autres raccourcis non Steam utilisent
  leurs propres jaquettes Steam.
- **Nettoyage** : le fil d'actualité (Nouveautés / Contacts / Recommandations) et le pied de
  page Steam sont masqués sur l'accueil pour laisser place au hub. Dès que tu quittes
  l'accueil, le thème bascule automatiquement sur le style PS5 de la page correspondante
  (Paramètres, Bibliothèque, Téléchargements, Médias, page de jeu…).

## Retirer le thème

- Ferme la fenêtre du watcher (ou Ctrl+C), puis lance **`Retirer-Theme-PS5.cmd`**, ou
  ferme/relance Big Picture.
- Pour revenir à un Steam 100 % normal : quitte Steam puis relance-le sans
  `-cef-enable-debugging` (ou redémarre simplement le PC).

## Fichiers

| Fichier | Rôle |
|---|---|
| `Lancer-Theme-PS5.cmd` / `start.js` | Relance Steam avec le port CEF, ouvre Big Picture, lance le watcher |
| `inject.js` | Injecte `theme.css` + `theme.js` via CDP (`--watch`, `--remove`) |
| `theme.css` | Style du thème (accueil, fond aurore, paramètres, bibliothèque, téléchargements, médias, pages de jeu, pied de page) |
| `overlay.css` | Style du menu principal latéral (injecté dans la vue CEF `MainMenu_uid*`) |
| `Retirer-Theme-PS5.cmd` | Retire le thème de la session Big Picture en cours |
| `captures/` | Captures d'écran du thème dans Big Picture (accueil, paramètres, bibliothèque, médias, page de jeu, menu principal, non Steam) |

## Captures

| Fichier | Écran |
|---|---|
| `captures/steam-accueil.jpg` | Accueil exact (réplique PS5) avec GTA VI en jeu non Steam |
| `captures/steam-accueil-eurotruck.jpg` | Accueil avec Euro Truck Simulator 2 sélectionné |
| `captures/steam-parametres.jpg` | Paramètres (Système, Contrôleur, Audio) |
| `captures/steam-bibliotheque.jpg` | Bibliothèque (filtres en pilules, jaquettes arrondies) |
| `captures/steam-telechargements.jpg` | Téléchargements |
| `captures/steam-medias.jpg` | Médias |
| `captures/steam-page-jeu.jpg` | Page de jeu (Aimlabs) |
| `captures/steam-menu.jpg` | Menu principal latéral |
| `captures/09-bibliotheque-non-steam.jpg` | Bibliothèque → Non Steam avec GTA VI |

## Limites connues (prototype)

- **Magasin** : la boutique est la page web `store.steampowered.com` intégrée par Steam
  (vue CEF séparée) ; elle garde son propre habillage. Seuls la barre « Magasin » et le
  pied de page PS5 de Big Picture s'appliquent autour.
- **Contacts et chat** ouvre la fenêtre d'amis séparée de Steam, hors de la page thémée.
- Certains sous-écrans très spécifiques des Paramètres (listes personnalisées, écrans
  avancés) peuvent garder quelques éléments natifs de Steam.
- Si un film de démarrage Steam se lance à l'ouverture de Big Picture, le thème s'applique
  dès que l'interface apparaît (le watcher attend).
- Les jeux se lancent normalement depuis Steam (le thème ne touche pas aux jeux ni aux
  fichiers d'installation de Steam ; seul le raccourci non Steam GTA VI ajoute une entrée
  dans les données utilisateur de Steam, `shortcuts.vdf` et `grid\`).
- Testé avec Steam build `1797451042` (CEF 126) ; certaines classes CSS de Steam sont
  obfusquées et pourraient changer après une mise à jour de Steam (le JS retrouve néanmoins
  les éléments principaux par structure et par rôles).
- L'emplacement « grande tuile » du carrousel est géré par Steam : selon le mode de
  navigation, la grande carte peut rester sur le premier jeu alors que l'anneau, le fond et
  le hub suivent la tuile réellement focalisée.
- Le port CEF 8080 n'écoute que sur `127.0.0.1` mais reste ouvert tant que Steam tourne avec
  `-cef-enable-debugging`.
- Si Steam est lancé avec le port de débogage, Steam demande parfois de choisir le compte
  (« Qui joue ? ») : c'est normal, le thème s'injecte dès que Big Picture est ouvert.
