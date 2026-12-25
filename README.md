# TECHNOLOGIE - WEB45 (45 cartes), mise à jour du 25 décembre 2026

Mise à jour produit du 24-25 décembre 2026, publiée à la même adresse. **Version affichée : TECHNOLOGIE v4.5.** Commit produit `6748e9d828a9f052d0005c619f82b3582f79f60e` ; SHA-256 du HTML publié `ff65f2d1ebb5ff8377148aaa2f84219f5b32647d392859a6adba43485674f789` (octets Git LF, 3 360 225 octets). Ce commit désigne les octets du produit, non le dernier commit documentaire. Mode en ligne (partie rapide, salon privé par code, défis ouverts) : Worker `https://technologie-online.draconm01.workers.dev`.

[Jouer](https://draconm01.github.io/technologie-web-test/). L'accueil présente un écran de chargement puis le menu automatiquement.

## Évolutions du 24-25 décembre 2026
- Audio globalement muet (échantillons conservés pour une réactivation ultérieure), capacités consultables via les badges intégrés aux cartes, fenêtre de capacité avec la croix de fermeture standard.
- Fermeture uniforme (25 décembre 2026) : croix unique `×` (cible 44×44 px, boîte visuelle 40×40 px, glyphe 28 px) sur toutes les pages et modales, positionnée exactement comme dans « Qualité & développement » au coin haut droit du panneau (21 px du bord haut et 23 px du bord droit en vue large, 15/17 px sous 700 px de large) ; bouton texte `Fermer` conservé dans le pied de page ; confirmations branchées sur leur action `Annuler`.
- Bande de combat allégée, outils sous la main dans l'ordre Trier / Détails de l'énergie / Code couleur des cartes, pastilles d'énergie dans la base du joueur, flèches de repli uniques (28×28 px, cible 44×44 px), textes de base sur une ligne, compteurs de base sous les points de vie.
- Affichage des cartes en trois modes (Compact 124×192, Normal 165×250, Confort 270×370) avec marges latérales de 12 px ; multi-sélection de la main limitée aux cartes unité ; bouton rapide « Main » aligné sur la rangée Trier.
- Main sans énergie suffisante : plus de libellé « INDISP. » dans le pied ; les cartes concernées sont grisées partiellement (désaturation 40 %, luminosité 86 %, opacité 78 %, illustration conservée à 92 %) tout en gardant une part de couleur ; les cartes jouables restent en couleur.
- Version et qualité : libellé **TECHNOLOGIE v4.5** dans le pied de page et le titre de l'onglet ; catalogue embarqué « Qualité & développement » actualisé avec **160 tests** dans **37 fichiers** : les **129 tests adaptés v4.5** (127 fonctionnels + 2 smoke, 6 fichiers `.spec.cjs`) et les **31 nouveaux tests v4.5** de la campagne candidat (`candidat-v4.5/…`). Recherche du catalogue réparée et fenêtre défilable jusqu'au bas sur mobile (flex interne, hauteur `dvh`, zone de défilement dédiée).
- **Jouer en ligne — phases C/D (25 décembre 2026)** : panneau « Jouer en ligne » complété avec **Partie rapide** (file d'attente anonyme, appariement direct, **repli IA transparent après 30 s** avec compte à rebours 5 s, options « Continuer à attendre » / « Jouer contre l'IA maintenant », option IA désactivable, partie IA locale identifiée) et **Défis ouverts asynchrones** (création, liste, acceptation, jeu à son rythme, reprise par jeton local, expiration après 7 jours sans activité). Durable Object `Lobby` global pour la file, les défis, les pseudos invités et les parties en attente, en plus du `Room` par salon. Aucune règle de jeu modifiée, aucune main adverse ni graine envoyée au client.
- **Jouer en ligne — phase B (25 décembre 2026)** : bouton « Jouer en ligne — Salon privé par code » sous le menu d'accueil ; création/rejoindre un salon à 6 caractères, choix de faction, prêt, lancement par l'hôte, partie deux joueurs humains pilotée par un serveur autoritaire Cloudflare Workers + Durable Object `Room` (SQLite, WebSockets, jetons de reprise hachés, pseudos générés, reconnexion, abandon, revanche). Aucune main adverse, graine ou jeton n'est envoyée au client ; aucune règle de jeu modifiée. Backend dans `online-worker/`, déployé sur `https://technologie-online.draconm01.workers.dev`. Icônes de factions officielles du jeu (`TECHNO_FACTION_ICON_V2`) dans le panneau en ligne et la partie, sans émojis de substitution.
- Plein écran : sur ordinateur ou tablette, les cartes reprennent leur vrai format quand l'écran et le mode d'affichage choisi le permettent ; repli automatique en mini-cartes sinon (téléphone ou écran trop court). Aucune règle de jeu modifiée.

## Organisation
- index.html : jeu Web.
- online-worker/ : Worker Cloudflare, Durable Objects `Room` et `Lobby`, contrôleur de partie en ligne et moteur encapsulé (voir `online-worker/README.md`).
- assets/art/ : 238 illustrations WebP ; manifeste dans assets/art-manifest.json.
- scripts/verify-media.cjs et tests/ : contrôles existants, à utiliser selon un mandat de qualification.
- [État actuel](PROJECT_STATE.md), [Décisions](DECISIONS.md), [Prochaines étapes](NEXT_STEPS.md), [Bilan de qualification](TEST_REPORT.md), [Journal](CHANGELOG.md).

Les rapports QA_* de v2.10.3 constituent des archives historiques, non des résultats de la mise à jour du 24 décembre 2026. Les trois workflows de tests personnalisés restent désactivés ; Pages natif assure uniquement la diffusion autorisée.

## Sauvegardes
Les nouvelles parties utilisent 45 cartes. Aucune migration automatique de l'ancien stockage ; garder une exportation de secours avant tout changement d'origine. Une sauvegarde d'une autre origine n'est pas automatiquement récupérée.
