# Journal des modifications

## 26 décembre 2026 — normalisation des pages, vague 2 : actions secondaires et surcharges héritées
- Commit produit `d17dbc509c00c677d0094476670f679de2c943a8` ; SHA-256 du HTML publié `e1572f67aa89e8393766e61eab7da313a766ccae4f23ecb74b16e07f3d1d5819` (3 365 422 octets Git LF ; fichier de travail Windows CRLF SHA-256 `d346635afaa2483709849ffbe5cfe07094916d2ed7ae6d614944365557e1bae2`, 3 378 484 octets). Moteur encapsulé et Worker inchangés (`b911e2ba…`, `70a90386…`). Aucune règle de jeu modifiée.
- Nouveaux tokens `--ui-control-radius:10px`, `--ui-control-min-h:44px`, `--ui-control-font-size:12px`, `--ui-control-font-weight:800`. Normalisation : `.btn`/`.online-btn`/boutons qualité 44 px rayon 10 px avec transition commune (désactivée en mouvement réduit) ; liens outils Accueil et boutons de sélection du Guide à 44 px/rayon 10 ; boutons +/− de l'Atelier à 44×44 px rayon 8 ; actions de carte Encyclopédie ≥ 44 px ; cible tactile 44 px des boutons de tri main conservée via `::after` alors que la hauteur visuelle reste 34 px.
- **Réduction des surcharges héritées** : suppression de 21 sélecteurs morts (`.topbar`, `.toolbar`, `.game-toolbar`, `.bottom-nav`, `.nav-bottom`, `.home-return`, `.deck-builder`, `.ency-filter`, `.ency-tab`) et de 13 `!important` dans les blocs de thème clair ; malgré l'ajout de la vague 2, le HTML final perd **651 octets** (3 379 135 → 3 378 484).
- Validation : contrat d'interface 3/3 profils, **378 vérifications** ; pages/boutons/champs 26/26, 662 vérifications ; smoke 2/2 ; fermeture 39/39 ; version/catalogue 16/16 ; défilement Qualité 5/5 ; grisage 4/4 ; audit des 6 tutoriels 30/30 (215 étapes, 0 alerte) et **suite fonctionnelle publique complète 127/127** (14,0 min, 0 échec) sur le build vague 2.

## 26 décembre 2026 — formalisation et normalisation du socle d'interface des pages
- Commit produit `a89bc0fb948bddd2de69055f22ebe2af6ffe1e77` ; SHA-256 du HTML publié `814618656e96c4edb5849457ebcb5bb970b8e58b65baf84a68782571bf2728cc` (3 366 039 octets Git LF ; fichier de travail Windows CRLF SHA-256 `35e0a30c61bce0a0fa6fe00cbd503764c5c6259a8968060c399fbbd11a583412`, 3 379 135 octets). Moteur encapsulé inchangé (`b911e2ba52532f4d36e030e9bf3d4eb22a1c5324b13b8485e00c94de1919c0e1`). Aucune règle de jeu ni protocole en ligne modifié.
- **Spécification** : nouveau document `SPEC_INTERFACE_PAGES.md` — inventaire des surfaces, tokens, échelle z-index, contrat des champs et noms accessibles, modèle de défilement (document bureau, `.wrap` mobile), composants/états, checklist nouvelle page, vagues de normalisation.
- **Socle normalisé** (`style#ui-normalisation-pages`) : tokens `--ui-space-*`, `--ui-radius-*`, `--ui-tap-min:44px`, `--ui-field-*`, `--ui-z-*` (modal 10000, toast 10010, longpress 10020, turn-notice 10030, tutoriel 11000, cue 11020, qualité 2147483000, en ligne 2147483600) ; champs `#codexSearch`, `#builderSearch`, `#builderKind`, `#builderSort`, `#qaTestSearch`, `#onlineCodeInput` et recherches/sélecteurs des modales unifiés à 44 px / rayon 10 px / 14 px / couleurs de thème ; focus visible 3 px sur boutons, champs, sélecteurs, summaries et liens ; cases à cocher 20 px ; curseurs audio et champ fichier normalisés ; croix de fermeture 44×44 minimum.
- **Validation** : nouveau contrat d'interface `qa/candidat/test_interface_contract.cjs` 3/3 profils, 330 vérifications ; `test_all_pages_controls.cjs` 26/26 parcours, 662 vérifications ; audit des 6 tutoriels 30/30, 215 étapes, 0 alerte ; `test_tuto2.cjs` 25/25 ; `playthrough` 8/8 ; smoke 2/2 ; fermeture 39/39 ; version/catalogue 16/16 ; défilement Qualité 5/5 ; grisage 4/4 ; **suite fonctionnelle publique complète 127/127 sur le build normalisé (14,4 min, 0 échec)**.

## 25 décembre 2026 — audit des 6 tutoriels interactifs : cadrage mobile, réactions et bulles de guidage
- Versionnement : les recettes complémentaires sont désormais dans le dépôt public — `qa/candidat/` (`test_all_pages_controls.cjs`, `audit_tutoriels.cjs`, `test_tuto2.cjs`, `_playwright.cjs`, `README.md`) et `online-worker/test/` (`flow`, `playthrough`, `ws`, `lobby`, `ui.e2e`, `phase_cd.e2e`, `_playwright.cjs`). Le catalogue officiel intégré reste inchangé (160 tests / 37 fichiers).
- Commit produit `e33b669ed4eaa8ba11c3dcaf3155ab122128a2b0` ; SHA-256 du HTML publié `8c6e9185f9e1794e7de64f049384ff3172f29ccbd2a48e1de5ecb7d8eae5704e` (3 363 238 octets Git LF ; fichier de travail Windows CRLF SHA-256 `8be0d8bac8fbe6aa9d6665e19f73f30d92c342f9d5f59362c8fa17cf8c8c20e8`, 3 376 293 octets). Moteur encapsulé `engine.generated.js` SHA-256 `b911e2ba52532f4d36e030e9bf3d4eb22a1c5324b13b8485e00c94de1919c0e1` (670 409 octets). Aucune règle de jeu modifiée.
- **Suite fonctionnelle publique complète rejouée sur le build publié précédent** : 127/127 tests réussis en 17 min (0 échec) avant l'audit.
- **Audit géométrique et visuel des 6 tutoriels** (`_tools/audit_tutoriels.cjs`) : 30 parcours (6 modules × bureau 1366×768 clair/sombre, mobile 390×844 clair/sombre, mobile 360×640), 215 étapes contrôlées (cible active, indice visuel, recouvrement par le panneau, `elementFromPoint()`, clic souris réel, bouton Terminer). Défauts trouvés puis corrigés :
  - Tutoriel 3 « Se défendre » : « Passer la réaction » masqué sous le panneau sur mobile (même cause que le tutoriel 2 : défilement fluide de `beginReaction`) ; clic réel bloqué. Défilement automatique suspendu dès qu'un panneau de tutoriel est présent ; recentrage et stabilité assurés par le conteneur `.wrap`.
  - Tutoriel 6 « Partie complète » : sur mobile, cibles des cartes hors écran (étapes 2 et 8) et bouton « Terminer » hors fenêtre ; étape 1 sous la barre de navigation sur 360×640. Défilement `.wrap` rétabli, panneau laissé collant en portrait étroit, cibles et bouton Terminer recentrés sous le panneau.
  - Tutoriels 1 et 5 : cartes partiellement masquées par le panneau sur 360×640 ; défilement `.wrap` et calcul de zone utile (barre de navigation) appliqués.
  - Tutoriel 4 « Capacités » : la bulle recouvrait la description de la carte ; elle est maintenant placée à droite (ou à gauche) du badge de capacité. Modale de capacité descendue de 16 px sur écran court (≤ 700 px de haut) pour dégager le haut de la croix de fermeture sous le panneau.
  - Bulles « Touchez ici ↓ » : ancrage au coin supérieur droit des boutons ciblés pour les tutoriels 3 et 6 (comme le tutoriel 2) ; pour le tutoriel 5, bulle à l'intérieur de la carte pour les cartes, sous la réserve d'énergie, et au coin du bouton d'action.
- **Validation après corrections** : audit final **30/30 parcours, 0 blocage, 0 alerte, 215 étapes** sur les 5 profils ; `_tools/test_tuto2.cjs` 25/25 ; `playthrough.test.cjs` 8/8 ; `ws.test.cjs` et `lobby.test.cjs` OK contre le Worker redéployé ; smoke 2/2, fermeture 39/39, version/catalogue 16/16, défilement Qualité 5/5, grisage 4/4 ; suite fonctionnelle publique complète relancée sur le build final.
- Worker Cloudflare redéployé (moteur régénéré) : version `70a90386-d1f3-4610-932e-796db522d095`, bundle 816,34 Kio / 164,75 Kio gzip ; aucune règle de jeu ni protocole en ligne modifié. Seconde passe de recentrage du tutoriel 3 portée à 650 ms (après l'animation d'entrée mobile qui faussait la mesure à 300 ms). Audit final local : 30/30 parcours, 0 blocage, 0 alerte ; 16/16 répétitions mobiles 390×844 clair/sombre du tutoriel 3 sans recouvrement.
- **Nouvelle recette exhaustive des pages, boutons et champs** (`_tools/test_all_pages_controls.cjs`) : 13 scénarios × 2 profils (bureau 1366×900, mobile 390×844) = **26/26 parcours réussis, 662 vérifications**, 0 erreur JS. Couvre accueil, Nouvelle partie (6 factions, 3 difficultés, modes et 6 adversaires), Guide des factions (4 styles × 2 niveaux, 6 fiches, lexique, choix recommandé), Encyclopédie (recherche, 6 factions, 4 filtres, fiche, retour), Atelier des decks (recherche, 2 sélecteurs, tous les boutons +/− des 27 cartes, réinitialisation, validation), Sauvegardes (3 exports, champ fichier, import invalide/valide, Annuler/Confirmer), Découvrir le jeu (6 étapes, liens), Centre de tutoriels (6 modules lancer/quitter), Règles complètes (5 rubriques, 4 liens), Réglages (thèmes, dispositions, textes, contrastes, vibrations, animations, 4 boutons audio, 2 curseurs, confirmations Oui/Non, lien Qualité), catalogue Qualité (dépliage, recherche 160 tests), Charte des couleurs, et en partie : en-tête, modales, Accueil/Reprendre, toggles phase/main/énergie, 4 tris de main, fiche carte, capacité, nouvelle main, combat/retour, fin de tour Annuler/Confirmer, 5 pages légales.
- **Bug découvert et corrigé par cette recette** : dans l'Atelier des decks, le champ de recherche ne filtrait rien car `builderLiveSearch` ciblait `#modal.catalog.catline` au lieu de `#modal .catalog .catline` ; la recherche filtre désormais les lignes et se vide correctement. Worker redéployé avec ce correctif.
- Validation finale : `test_all_pages_controls.cjs` 26/26 (662 vérifications, local et en direct), **suite fonctionnelle publique complète 127/127 sur le build final** (14,6 min, 0 échec), audit des 6 tutoriels 30/30 (215 étapes, 0 alerte, en direct), `playthrough` 8/8, `ws`/`lobby` OK contre le Worker redéployé, `test_tuto2` 25/25 (local et en direct), smoke 2/2, fermeture 39/39, version/catalogue 16/16, défilement Qualité 5/5, grisage 4/4.

## 25 décembre 2026 — tutoriel interactif 2 « Attaquer » : guidage et cible réparés
- Commit produit `8245596ac6a319370ced309c5f5344435289f5db` ; SHA-256 du HTML publié `31073e3c17c538e4e4b110ed0a3a5cf17d238853851f418e081ea1578721be0e` (3 361 523 octets Git LF ; fichier de travail Windows CRLF SHA-256 `ce26eb7b63c0ed4c50c3a2abaee4d2ebec915a93c49d8a8a8ecb070f9869cc76`, 3 374 565 octets). Aucune règle de jeu modifiée.
- Tutoriel 2 « Attaquer » : étape 2/5, la carte attaquante n'était ni entourée ni guidée car le test `.battlefield.terrain-card.attack-ready` ne pouvait jamais correspondre à la carte (l'élément carte n'a pas la classe `.battlefield`, il en est le descendant). Elle reçoit de nouveau son anneau doré dédié et sa bulle « Touchez ici ↓ » ; le même sélecteur est corrigé pour les tutoriels 3 « Se défendre » et 6 « Partie complète ».
- Étape 5/5, le bouton « Passer la réaction » était masqué par le panneau du tutoriel : le défilement fluide vers la fenêtre de réaction (`beginReaction`) annulait le recentrage du tutoriel. Ce défilement est suspendu pendant le tutoriel 2, la cible est recentrée sous le panneau, et le défilement du conteneur interne mobile `.wrap` est pris en charge (petits écrans 360×640 inclus). Les bulles « Touchez ici ↓ » sont désormais ancrées au coin supérieur droit des boutons ciblés (et à l'intérieur de la carte pour l'attaquant) afin de ne plus recouvrir les titres et textes voisins.
- Worker Cloudflare redéployé après régénération du moteur encapsulé (`engine.generated.js`) : version `73f21c9b-c428-4fcc-85ac-d6c453b04e34`, bundle 814,33 Kio / 164,38 Kio gzip. Aucune règle de jeu ni protocole en ligne modifié.
- Validation : nouveau `_tools/test_tuto2.cjs` — 25 étapes vérifiées (5 étapes × 5 profils : bureau 1366×768 clair/sombre, mobile 390×844 clair/sombre, mobile 360×640), clics réels de l'étape 1/5 à la fin, anneau et bulle visibles, cible jamais recouverte par le panneau, statut « ✓ Terminé » enregistré dans le hub. En local et en direct. Non-régression : `playthrough.test.cjs` 8/8, `ws.test.cjs` et `lobby.test.cjs` contre le Worker redéployé, smoke 2/2, fermeture 39/39, version/catalogue 16/16, défilement Qualité 5/5, grisage 4/4, qualification fonctionnelle + responsive 31/31, médias 238/238.

## 25 décembre 2026 — mode en ligne phases C/D : partie rapide, repli IA 30 s, défis ouverts asynchrones
- Commit produit `6748e9d828a9f052d0005c619f82b3582f79f60e` ; SHA-256 du HTML publié `ff65f2d1ebb5ff8377148aaa2f84219f5b32647d392859a6adba43485674f789` (3 360 225 octets Git LF ; fichier de travail Windows CRLF SHA-256 `7599e773a245c8d1f1a064b5e3ecf6c82b8d696378606e7d3a3f39f5e4f05d5a`, 3 373 251 octets). Aucune règle de jeu modifiée.
- Backend Cloudflare : nouveau Durable Object **`Lobby`** (instance globale, migration SQLite `v2`), en plus de `Room`. Worker redéployé (`https://technologie-online.draconm01.workers.dev`, version `dd1f13a3-aeac-4a8d-a19c-5ea3490e2ef6`, bundle 812,36 Kio / 163,97 Kio gzip). Endpoint `/api/lobby/ws` (jeton invité anonyme haché), file d'attente FIFO, appariement direct, création de salons `Room` en mode `quick` ou `challenge`, pseudos Lobby, défis ouverts avec expiration 7 jours (alarme DO), livraison différée de la partie à l'hôte hors ligne (`pending` + acquittement), journal d'activité et expiration des parties asynchrones après 7 jours sans activité (alarme `Room`).
- Front : panneau « Jouer en ligne » restructuré avec profil invité, faction unique, **Partie rapide** (case « Autoriser l'IA après 30 s » cochée par défaut, file d'attente avec chronomètre, à 30 s message transparent + compte à rebours 5 s + boutons Continuer à attendre / Jouer contre l'IA maintenant / Annuler, match humain prioritaire, option décochée = recherche prolongée), **Salon privé par code** inchangé, **Défis ouverts** (création avec la faction choisie, liste des défis avec pseudo/faction/âge, bouton Relever, mention Votre défi). Le repli IA lance la partie solo locale existante (niveau IA local, faction choisie, adversaire aléatoire) via un helper contrôlé qui demande confirmation si une partie locale est en cours. La fermeture du panneau (croix) ne forfait plus : la session reste reprenable ; le bouton Quitter/Quitter le salon reste un abandon explicite.
- Validation : `playthrough.test.cjs` 8/8 parties complètes ; `ws.test.cjs` salon privé ; nouveau `lobby.test.cjs` (file rapide, annulation, défi en ligne, défi hors ligne + reprise + acquittement, tour autoritaire, expiration 7 jours) en local et contre le Worker déployé ; `ui.e2e.cjs` salon privé (icônes officielles, carte jouée, attaque, reconnexion, abandon) ; nouveau `phase_cd.e2e.cjs` (partie rapide deux navigateurs, repli IA à 30 s + Continuer à attendre + partie IA locale, option IA décochée au-delà de 30 s, défi ouvert avec hôte hors ligne, reprise hôte, rechargement invité, abandon) en local et avec le Worker déployé. Non-régression : fermeture 39/39, version/catalogue 16/16, défilement Qualité 5/5, smoke 2/2, médias 238/238.
- Limites : un seul salon actif par onglet/contexte ; parties rapide/privée non persistées au-delà de la reconnexion de session ; pas de notification hors ligne (retour sur le site pour reprendre un défi) ; combats/défis asynchrones sans horloge par tour (expiration 7 jours) ; comptes, classement et chat toujours hors périmètre.

## 25 décembre 2026 — mode en ligne : icônes officielles des factions et cartes joueurs
- Commit produit `9bb7c4ec220606c3f1a7a6521286ee3cc45121c0` ; SHA-256 du HTML publié `8b6d78feb8e6585d9ecef527661d917c0899ee80fa5547bf59048138f03b7f83` (3 339 775 octets Git LF ; fichier de travail Windows CRLF SHA-256 `666e75c969962005c7a7a4fdc8d594d37dfad64707c4a017f4d57e0e43ae63c9`, 3 352 799 octets). Aucune règle de jeu modifiée.
- Les sélecteurs de faction du panneau « Jouer en ligne » n'utilisent plus d'émojis ni de listes natives : ils affichent les **icônes PNG officielles du jeu** (`TECHNO_FACTION_ICON_V2`, celles de « Choisir son adversaire »), avec les noms complets des factions, une grille tactile et l'état sélectionné. Les icônes sont reprises dans le salon, les cartes joueurs et l'en-tête de partie (adversaire et vous).
- Correction au passage : dans le salon vu par l'invité, les deux cartes joueurs affichaient l'hôte deux fois ; l'invité voit désormais l'hôte et sa propre carte « (vous) ».
- Validation : recette Playwright deux navigateurs (`ui.e2e.cjs`) avec contrôle que les 12 icônes des deux sélecteurs proviennent exactement de `TECHNO_FACTION_ICON_V2`, qu'aucun émoji de faction de substitution n'apparaît, et que les icônes de partie sont chargées ; jeu, attaque UI, reconnexion et abandon OK ; non-régression locale et live (fermeture 39/39, version/catalogue 16/16, défilement Qualité 5/5, smoke 2/2, médias 238/238).

## 25 décembre 2026 — multijoueur en ligne phase B : salon privé par code
- Commit produit `09db9eb0c9a2bd3547ca87e6d1bdaa4e7afe26df` ; SHA-256 du HTML publié `733d8cd9fb091e8378ba359483a9307e3c99e6704655ced6783216843fde5d65` (3 336 825 octets Git LF ; fichier de travail Windows CRLF SHA-256 `54fd8ace1858d7cf9045f63d401d83435eafb28c645157c36125ca3dd0be3b85`, 3 349 849 octets). Aucune règle de jeu modifiée.
- Backend Cloudflare déployé : Worker `https://technologie-online.draconm01.workers.dev` (version `fd03643f-2a7b-48f9-9102-4160e3e80c59`), Durable Object SQLite `Room` par salon. Code source dans `online-worker/` (`src/index.js`, `src/room.js`, `src/game.js`, moteur encapsulé `src/engine.generated.js` généré depuis `index.html` par `build-engine.cjs`).
- Front : bouton « Jouer en ligne — Salon privé par code » sous le menu d'accueil (hors `.home-menu` pour ne pas modifier les tests existants), panneau de création/rejoindre, code copiable, lobby (factions, prêt, lancement par l'hôte), écran de partie (bases/PV/énergie, unités, main illustrée, journal, pile, ciblage, réactions, attaquants, bloqueurs, fin de tour), résultat, revanche et abandon. Configuration `apiBase` injectée dans `index.html` vers le Worker déployé ; repli local `http://127.0.0.1:8787` pendant le développement.
- Sécurité et intégrité : le moteur de règles existant s'exécute côté serveur, les actions sont validées, chaque joueur reçoit une vue filtrée sans main adverse, pioche, graine, jeton ni hash ; jetons de session hachés SHA-256 ; pseudos générés ; origines autorisées GitHub Pages + localhost ; limitation de débit.
- Validation : 8/8 parties complètes simulées (tours, technologies, attaques, blocages, réactions, fin), test WebSocket HTTP local et contre le Worker déployé, recette Playwright deux navigateurs (hôte desktop + invité mobile 390×844) avec carte jouée, attaque UI, reconnexion et victoire par abandon, `wrangler deploy --dry-run` (794,5 Kio / 161 Kio gzip). Non-régression : fermeture **39/39**, version/catalogue **16/16**, défilement Qualité **5/5**, grisage **4/4**, smoke public **2/2**, qualification fonctionnelle + responsive **31/31**, médias **238/238**.
- Limites du prototype : un salon actif par onglet/contexte, decks de départ uniquement, pas de compte ni de chat, pas de liste publique de salons ; file d'attente « Partie rapide » + repli IA transparent à 30 s (phase C) et défis ouverts asynchrones (phase D) à venir.

## 25 décembre 2026 - croix de fermeture uniforme, même emplacement que « Qualité & développement »
- Commit produit `964f1ce19613527de8a1f949eca7167d5055e013` ; SHA-256 du HTML publié `0e0c888890d78e3a5fbb74f7cdd2c8d47494a207809c8890beb0da3f42f43921` (3 283 373 octets Git LF ; fichier de travail Windows CRLF SHA-256 `456b00f0c5ff1bdece9939765eccfaba1a99809571764a81d03640e6b09d7d56`, 3 296 397 octets). Aucune règle de jeu modifiée.
- Croix unique `×` (cible tactile 44×44 px, boîte visuelle 40×40 px, glyphe 28 px, bordure 1 px, rayon 10 px, fond transparent) identique à celle de « Qualité & développement » sur toutes les pages secondaires, la fenêtre de capacité, la fiche de carte, la fiche détaillée Encyclopédie, le catalogue Qualité, l’inspection d’unité, l’aperçu de réaction, le zoom appui long, le rapport de fin de partie et les confirmations (attaque, défense, fin de tour rapide, import, remplacement de partie — branchées sur leur action `Annuler`).
- Emplacement conventionné partout : coin haut droit du panneau, cible à 21 px du bord haut et 23 px du bord droit en vue large, 15/17 px sous 700 px de large, exactement comme le catalogue Qualité ; titres et kickers d’en-tête réservent 56 px à droite ; le bouton texte `Fermer` reste conservé dans le pied de page.
- Validation : `test_close_buttons.cjs` **39/39** en local et en direct (décalage canonique exact contrôlé, 0 erreur JS), `functional-qualification.spec.cjs` + `responsive-qualification.spec.cjs` **31/31**, `test_version_catalog.cjs` **16/16** (local et direct), `test_quality_scroll.cjs` **5/5** (local et direct), `test_energy_grayscale.cjs` **4/4**, smoke public **2/2**, **238/238** WebP conformes, HTML publié vérifié (`0e0c8888…`). Contrôles complémentaires : 9 pages secondaires, Qualité, fiche Encyclopédie, fiche de carte, capacité, fin de tour, remplacement de partie, charte, pages juridiques et zoom appui long à 320/390/720/1400 px, sans débordement.

## 24 décembre 2026 - catalogue Qualité & développement : 129 tests adaptés v4.5 + 31 nouveaux tests
- Commit produit `ff8006d4ed3f1189b221860a1086ec45c94bdf6d` ; SHA-256 du HTML publié `cb4b7b6c239c0bf6c33982b207ad3001485f46414c2e6baf9db093a821cac331` (3 277 682 octets Git LF ; fichier de travail Windows CRLF SHA-256 `1f442fe7b21451aad61fd1e2d8af737a687c4c79a7bc68a90f01304baa8ec7a1`, 3 290 706 octets). Aucune règle de jeu modifiée.
- `window.TECHNOLOGIE_TEST_CATALOG` contient désormais **160 tests dans 37 fichiers** : les **129 tests adaptés v4.5** (127 fonctionnels + 2 smoke dans 6 fichiers `.spec.cjs`) et les **31 nouveaux tests v4.5** de la campagne candidat (`candidat-v4.5/test_…`, `audit_candidate_samples`, `smoke_candidate`, `verify_close_raised` inclus), libellé de synthèse « Fichiers de tests ». Source : validation du 24/12/2026 (127/127 + 2/2 smoke, campagne ciblée 29/29, version/catalogue 14/14, défilement Qualité 5/5).
- Validation finale : `test_version_catalog.cjs` **16/16** (bout-en-bout et live), `test_quality_scroll.cjs` **5/5**, smoke public **2/2** (4,2 s), médias **238/238**, aucune erreur JS.

## 24 décembre 2026 — défilement de « Qualité & développement » sur mobile
- Commit produit `3f1ea544f3b2f665aa05a2805005d4a69945dd4d` ; SHA-256 du HTML publié `5bb56860df04935e36187b29d4bf5210c4955559e6e61a784d54714d6e6e9b8a` (3 270 772 octets Git LF ; fichier de travail Windows CRLF SHA-256 `532018b51c59758e15e98ea9c50ea8f002e47061be2c273b9a2f91a15dfe591d`, 3 283 796 octets). Aucune règle de jeu modifiée.
- Fenêtre « Qualité & développement » : panneau en colonnes flex (`display:flex;flex-direction:column`), en-tête non rétractable, zone `.qa-catalog-scroll` en `flex:1 1 auto;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain` avec marge basse `env(safe-area-inset-bottom)` ; sur mobile, hauteur `calc(100dvh - 16px)` (repli `100vh`) et en-tête moins haut. Le bas de la liste, la dernière entrée `site-smoke.spec.cjs` et le dernier test développé sont atteignables sur mobile portrait, paysage et PC.
- Validation : `test_quality_scroll.cjs` **5/5** (390×844, 360×800, 320×640, paysage 844×390, desktop 1400×1000), `test_version_catalog.cjs` **14/14**, smoke public **2/2** (4,7 s), médias **238/238**, aucune erreur JS.

## 24 décembre 2026 — version TECHNOLOGIE v4.5 et catalogue Qualité & développement à jour
- Commit produit `97ddb309151463e60a4994445d6a886311ad30b3` ; SHA-256 du HTML publié `b3d8f907fbca12c0f5621e3bcafc4115ec6005eaf54aca22835bd82feb6357d3` (3 270 397 octets Git LF ; fichier de travail Windows CRLF SHA-256 `499a4036a82c8db15f792655c5b88df9220359da053eb5e2431da95e8b116fca`, 3 283 421 octets). Aucune règle de jeu modifiée.
- Version affichée : `GAME_VERSION='4.5'`, `GAME_VERSION_LABEL='TECHNOLOGIE v4.5'` ; pied de page de l'accueil et titre de l'onglet (`TECHNOLOGIE v4.5 — Conquête de l'Énergie`).
- Catalogue « Qualité & développement » : `window.TECHNOLOGIE_TEST_CATALOG` passe à `TECHNOLOGIE v4.5`, **129 tests** dans **6 fichiers** `.spec.cjs` (faction-thème 4, parties complètes 54, fonctionnel 22, responsive 9, régressions web 38, smoke 2), référence `index.html (dépôt public technologie-web-test)`, généré le 24/12/2026, statuts issus de la validation publique (127/127 + 2/2 smoke). Les anciens fichiers fantômes `v2103-regression.spec.cjs` / `v2103-visual-regression.spec.cjs` (33 tests, v2.10.3) sont retirés du catalogue.
- Correction au passage : la recherche du catalogue utilisait `.toLowerCase` sans parenthèses (elle comparait le texte de la fonction et ne trouvait jamais aucun test) ; remplacée par `.toLowerCase()`.
- Validation du build final : suite publique **127/127** (12,6 min), smoke **2/2** (9,3 s), test version/catalogue **14/14**, médias **238/238**, parité moteur **270/270** (19 961 étapes), smoke candidat OK, campagne ciblée 29/29 sur l'UI du 24/12.

## 24 décembre 2026 — main sans énergie : grisage partiel 40 % sans « INDISP. »
- Commit produit `ca59d873eb7bd04f7b482bbe6dbadf1ce9d12d36` ; SHA-256 du HTML publié `ace945498372cac2452e9768971c133df1311e9dec31139d7cc060509f93d195` (3 270 424 octets Git LF ; fichier de travail Windows CRLF SHA-256 `a362da0eee7be79971e75e49256b7f3291893ae1eb0c24e044148bad6452a564`, 3 283 448 octets). Aucune règle de jeu modifiée.
- Le libellé « INDISP. » est retiré du pied des cartes de la main. Les cartes dont l'énergie disponible est insuffisante sont désormais grisées partiellement : `grayscale(0.4) brightness(0.86) contrast(0.95)`, luminosité/opacité 78 %, illustration à 92 % ; le niveau 40 % a été retenu après démonstrations comparatives 72/60/50/40 %. Elles conservent une part notable de couleur et restent désactivées. Les cartes jouables restent en couleur ; le libellé accessible « Énergie insuffisante » est conservé.
- Validation : campagne ciblée **29/29** (dont grisage des cartes sans énergie **4/4**, plein écran réel **23/23**, multi-sélection **13/13**, bouton Main **12/12**, QA52 **5/5**, QA53 **32/32 + 4/4**), suite fonctionnelle publique adaptée WEB45 **127/127** (15,7 min), smoke public **2/2** (7,7 s), médias **238/238** WebP et **240/240** fichiers servis, parité moteur candidat/public **270/270** (19 961 étapes). La suite historique 664 reste non concluante avec son oracle V3.9.6 et n'est pas comptée comme réussie.

## 24 décembre 2026 — évolution UX et affichage réel en plein écran
- Commit produit `ffae6f65c3d478c1fc7579b9c5c8c2da7da5891e` ; SHA-256 du HTML publié `bce184544533a7ae5a2720bc6a6b9f36eba364cbeeeeb7945cab560c31602899` (3 269 719 octets Git LF ; fichier de travail Windows CRLF SHA-256 `7c3b94eed4601930a30b6ab3febf5d60a67978778efef72af05831f2a33e2bba`). Aucune règle de jeu modifiée.
- Interface : audio globalement muet (échantillons embarqués conservés), capacités consultables via les badges des cartes, bouton « ✕ Fermer » standard dans la fenêtre de capacité, bande de combat allégée, outils sous la main dans l'ordre Trier / Détails de l'énergie / Code couleur des cartes, pastilles d'énergie dans la base du joueur, cadre du tour et aide de la main repliables, flèches unifiées 28×28 px (cible 44×44 px), textes de base sur une ligne, compteurs sous les points de vie, boutons de tri 34 px (cible 44 px), trois modes d'affichage des cartes (Compact 124×192, Normal 165×250, Confort 270×370) avec marges latérales de 12 px, multi-sélection limitée aux cartes unité, bouton rapide « Main » aligné sur la rangée Trier.
- Plein écran : sur ordinateur ou tablette, les cartes reprennent leur vrai format (selon le mode Compact/Normal/Confort choisi) lorsque l'écran le permet ; repli automatique en mini-cartes sinon (téléphone ou écran trop court). Contrôles d'information et de capacité réalignés et cliquables, redimensionnement dynamique.
- Validation : campagne ciblée **28/28** (dont plein écran réel **23/23**, multi-sélection **13/13**, bouton Main **12/12**, QA52 **5/5**, QA53 **32/32 + 4/4**), suite fonctionnelle publique adaptée WEB45 **127/127** (15,0 min), smoke public **2/2**, médias **238/238** WebP et **240/240** fichiers servis, parité moteur candidat/public **270/270** (19 961 étapes). Les 127 tests publics adaptés sont dans le commit `cfd4b06`. La suite historique 664 reste non concluante avec son oracle V3.9.6 et n'est pas comptée comme réussie.

## 19–22 décembre 2026
- 19/12 : RC01 à 45 cartes, accueil direct puis écran de chargement. RC01-CHARGEMENT (45 cartes), publiée le 19 décembre 2026 à la même adresse. Commit produit `a2bb6bd15c9fc6034580ede00f96e5fa253b1721` ; SHA-256 du HTML `34e29415af0400321cbb453ff4cc74bc8e22980e3a13af08a3097fe598ef0136`. Ce commit désigne les octets du produit, non le dernier commit documentaire.
- 20/12 : branche publique historique deck-45 retirée après archivage, produit inchangé.
- 22/12 : documentation alignée sur la version réellement publiée ; aucun changement produit.

## 2026-12-07 — fusion et publication de v2.10.3
[PR #1](https://github.com/draconm01/technologie-web-test/pull/1) fusionnée après validation explicite de l’utilisateur : [`4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25`](https://github.com/draconm01/technologie-web-test/commit/4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25). Candidat QA [`114b0d3`](https://github.com/draconm01/technologie-web-test/commit/114b0d305a6239bcb11fc76fac1aebd4cd4db0a0). [déploiement GitHub Pages n° 47921127042](https://github.com/draconm01/technologie-web-test/actions/runs/47921127042) réussi ; HTML et 238 WebP servis contrôlés. Pas de nouvelle campagne fonctionnelle au déploiement. Firefox Android et Safari sur iPhone restent non validés.

## Après la publication — alignement documentaire
État de référence, décisions, preuves, limites et prochaines étapes réconciliés avec le commit de fusion. Aucun changement de jeu, médias, tests ou workflow ; aucun test fonctionnel relancé par cette mise à jour.

Les entrées suivantes retracent le cycle de qualification **avant** la fusion. Leurs statuts de préversion, de blocage et de « main inchangée » ne décrivent pas l’état publié.

## 2026-12-07 — documentation de continuité
- Mise en place de six documents légers sur la branche de qualification, sans modification intentionnelle du jeu.

## v2.10.3 — état historique documenté
- Préversion Web avec 238 WebP externes ; inventaire et contrôles des références (voir QA_STATUS_2026-12-07.md).
- Contrôles médias et smoke tests Chromium décrits dans README.md.
- Qualification fonctionnelle séparée ; résultats non encore validés (voir TEST_REPORT.md).

Ne pas inventer les versions intermédiaires : consulter les commits et rapports historiques au besoin. Pour chaque évolution future, noter date, version, commit/PR, changements, impact et tests réellement exécutés.

## 2026-12-07 — audit de reprise
Vérification des six documents, comparaison main/branche au SHA c27c699f04bffd196b13f450c93a9eca2894ceab et recoupement des deux runs Actions. Bilan fonctionnel 1/22 ; médias et smoke réussis. Documentation uniquement, aucun nouveau test ni modification du jeu.

## 2026-12-07 — correction des scripts de qualification
986f7d92272c723cfc402674108c57d45bb77a3d : remplacer les lectures ambiguës de game par l’état persisté et les exports réels ; attendre le plateau et la main ; renforcer refus, restauration et annulation. Aucun changement de gameplay. Diff vérifié : un seul fichier de test, +56/-19. Résultats CI à recouper.

- Validation de la correction des scripts : 22/22 en 18,2 s, jobs fonctionnel et Web réussis. Aucun changement du moteur requis pour ces échecs.

## 2026-12-07 — extension qualification parties complètes
1893e4c8212c829561060252435401f72cfc28e3 : 18 scénarios. 0b79b242406f12d63562132921f24ae42d62e6ef : inclusion dans la config existante. 1900489fbca58909b6c742c8dd1a36bf80b1a603 : déclenchement CI sur modification du nouveau test et plafond job 40 min. Aucun changement du moteur ni des 22 tests précédents.

## 2026-12-07 — audit et confirmation de la matrice
Lecture des six documents, comparaison main/branche au SHA 584bc59, vérification ciblée des journaux des runs 47800825686 et 47800825718 : 40/40 chacun, 2/2 smoke et 238 WebP contrôlés. Mise à jour documentaire uniquement ; aucun nouveau test exécuté, aucun changement de gameplay.

## 2026-12-07 — diversification des parties complètes
54c2d78 : 36 scénarios supplémentaires, profils économique et technologique, graines/adversaires variés, trace enrichie. Diff contrôlé : un seul script de test (+31/-8), aucune modification du moteur. CI déclenchée ; résultats à confirmer.

## Audit de reprise — 2026-12-07 (matrice étendue)
Audit documentaire : confirmation 74/76 sur les deux runs de la matrice étendue, 2/2 smoke ; comparaison main/branche au HEAD d95963fb. Aucun changement de gameplay ni nouveau test exécuté.

## 2026-12-07 — relecture des preuves sur `8b85cb55`
Les deux runs de ce SHA confirment 74/76, avec les mêmes deux échecs de ciblage. Actualisation documentaire uniquement ; aucun nouveau test lancé ni changement du jeu.

## 2026-12-07 — diagnostic local du ciblage
Deux échecs reproduits sur `3375c0e` ; absence d’affichage et de sauvegarde au passage en réaction confirmée après clic réel. Un prototype local valide les deux scénarios ciblés. Ce commit ne contient que la documentation.

## 2026-12-07 — correctif ciblé de l’ouverture de la réaction
Rafraîchissement et sauvegarde si un clic valide sur une unité ouvre une nouvelle fenêtre de réaction. Aucun changement de règles, cartes ou équilibre. Vérification du bouton, de la pile sauvegardée et de la résolution du contre dans les deux scénarios de régression. 76/76 tests fonctionnels et 2/2 smoke sous Chromium local ; aucune fusion.

## 2026-12-07 — premier lot de non-régression transféré au Web
Quatre nouveaux tests Web (deux parcours d’interface et deux cas de bouclier) ; ciblage Nexus renforcé dans le scénario de contre existant. Campagne locale 80/80. Code et règles du jeu inchangés.

## 2026-12-07 — couverture mobile et PC
Ajout de six contrôles Chromium du parcours principal pour des tailles d’écran mobiles et PC. 6/6 en local ; le jeu et les médias sont inchangés.

## 2026-12-07 — fonds des factions, thème sombre
La palette sombre du Guide est étendue aux sélecteurs Nouvelle partie/Adversaire et à l’Encyclopédie. Correction strictement CSS. 4/4 vérifications ciblées et 90/90 en local.

## 2026-12-07 — deuxième lot de non-régression Web
Trois cas de réaction ajoutés : double contre, cible disparue et absorption totale par bouclier. 93/93 sous Chromium local ; aucune modification des règles ou du jeu.

## Reprise vérifiée : trois cas limites du bouclier — 2026-12-07
Les deux campagnes existantes sur `7da7b7e` confirment 93/96. L'écart des trois nouveaux tests porte sur l'énergie après résolution du bouclier. Actualisation documentaire uniquement, sans test relancé ni changement du jeu.

## Bouclier après le combat adverse : contrôle d’énergie corrigé — 2026-12-07
Correction des trois tests de limites du bouclier : vérification distincte du paiement unique et du rechargement au début du nouveau tour. Aucun changement de jeu. En local : 3/3 ciblés, 96/96 fonctionnels, 2/2 smoke et 238 WebP vérifiés.

## Contre simple : sort de l’unité ciblée — 2026-12-07
Deux cas Web appariés avec/sans contre sur la même technologie létale ; registre historique complété. Aucun changement de jeu. En local : 2/2 ciblés, 98/98 fonctionnels, 2/2 smoke et 238 WebP.

## 2026-12-07 — cadence de qualification
Documentation de la méthode par lots validée. Aucun test ni fichier du jeu modifié dans ce commit.

## Fin de tour et énergie du second joueur — 2026-12-07
Quatre scénarios Web couvrent le nettoyage des effets, le bonus ponctuel initial, son report unique et le refus du report à solde nul. En local : 4/4 ciblés, 102/102 fonctionnels, 2/2 smoke et 238 WebP. Jeu inchangé.

## 2026-12-07 — campagne complète réservée à la fin des travaux
Tests ciblés uniquement pendant les lots intermédiaires ; une campagne complète sur le candidat final à la fin de l’ensemble des travaux. Harmonisation du terme « technologie » dans la priorité active. Documentation uniquement ; aucun test lancé ni changement du jeu.

## Cible disparue pendant la résolution — 2026-12-07
Trois scénarios d’interface ajoutés : élimination de la cible pendant l’un des deux ordres de résolution et témoin où elle survit aux deux effets. Cas existant renommé pour employer « technologie ». 4/4 ciblés ; aucune campagne complète, aucun changement de jeu.

## Lots Web : réactions, reprise portable et ergonomie — 2026-12-07
Onze cas ajoutés sur le bouclier après contre, l’export-import d’une réaction et les parcours au clavier et après rotation tactile. 11/11 ciblés en local sous Chromium, 116 recensés, aucune campagne complète ni changement de jeu. Premiers relevés de performance et état des essais d’autres moteurs dans le rapport.

## Firefox : reprise des contrôles ciblés — 2026-12-07
Firefox 159.0 démarre avec un dossier utilisateur isolé et accessible en écriture. 8/8 contrôles PC ciblés sur le candidat QA, sans changement du jeu, des tests ou des workflows.

## Affichage Firefox en largeurs mobile et PC — 2026-12-07
Mode de test « tailles de fenêtre uniquement » et deux contrôles d’un plateau chargé. Firefox 13/13 ciblés, Chromium 4/4 ciblés. Aucun changement de jeu ni campagne complète.

## Bilan de la campagne finale locale — 2026-12-07
Neuf tests d’interface sur les décisions de l’IA à information visible ; préparation reproductible des comparaisons historiques sans incorporer les sources privées. Campagne locale unique : **127/127** fonctionnels, **2/2** smoke, **664/664** historiques adaptés et 238 WebP. Jeu inchangé. Bilan : [QA_FINAL_SUMMARY.md](QA_FINAL_SUMMARY.md).
