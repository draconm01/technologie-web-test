# TECHNOLOGIE - WEB45 (45 cartes), mise à jour du 25 décembre 2026

Mise à jour produit du 24-25 décembre 2026, publiée à la même adresse. **Version affichée : TECHNOLOGIE v4.5.** Commit produit `964f1ce19613527de8a1f949eca7167d5055e013` ; SHA-256 du HTML publié `0e0c888890d78e3a5fbb74f7cdd2c8d47494a207809c8890beb0da3f42f43921` (octets Git LF, 3 283 373 octets). Ce commit désigne les octets du produit, non le dernier commit documentaire.

[Jouer](https://draconm01.github.io/technologie-web-test/). L'accueil présente un écran de chargement puis le menu automatiquement.

## Évolutions du 24-25 décembre 2026
- Audio globalement muet (échantillons conservés pour une réactivation ultérieure), capacités consultables via les badges intégrés aux cartes, fenêtre de capacité avec la croix de fermeture standard.
- Fermeture uniforme (25 décembre 2026) : croix unique `×` (cible 44×44 px, boîte visuelle 40×40 px, glyphe 28 px) sur toutes les pages et modales, positionnée exactement comme dans « Qualité & développement » au coin haut droit du panneau (21 px du bord haut et 23 px du bord droit en vue large, 15/17 px sous 700 px de large) ; bouton texte `Fermer` conservé dans le pied de page ; confirmations branchées sur leur action `Annuler`.
- Bande de combat allégée, outils sous la main dans l'ordre Trier / Détails de l'énergie / Code couleur des cartes, pastilles d'énergie dans la base du joueur, flèches de repli uniques (28×28 px, cible 44×44 px), textes de base sur une ligne, compteurs de base sous les points de vie.
- Affichage des cartes en trois modes (Compact 124×192, Normal 165×250, Confort 270×370) avec marges latérales de 12 px ; multi-sélection de la main limitée aux cartes unité ; bouton rapide « Main » aligné sur la rangée Trier.
- Main sans énergie suffisante : plus de libellé « INDISP. » dans le pied ; les cartes concernées sont grisées partiellement (désaturation 40 %, luminosité 86 %, opacité 78 %, illustration conservée à 92 %) tout en gardant une part de couleur ; les cartes jouables restent en couleur.
- Version et qualité : libellé **TECHNOLOGIE v4.5** dans le pied de page et le titre de l'onglet ; catalogue embarqué « Qualité & développement » actualisé avec **160 tests** dans **37 fichiers** : les **129 tests adaptés v4.5** (127 fonctionnels + 2 smoke, 6 fichiers `.spec.cjs`) et les **31 nouveaux tests v4.5** de la campagne candidat (`candidat-v4.5/…`). Recherche du catalogue réparée et fenêtre défilable jusqu'au bas sur mobile (flex interne, hauteur `dvh`, zone de défilement dédiée).
- Plein écran : sur ordinateur ou tablette, les cartes reprennent leur vrai format quand l'écran et le mode d'affichage choisi le permettent ; repli automatique en mini-cartes sinon (téléphone ou écran trop court). Aucune règle de jeu modifiée.

## Organisation
- index.html : jeu Web.
- assets/art/ : 238 illustrations WebP ; manifeste dans assets/art-manifest.json.
- scripts/verify-media.cjs et tests/ : contrôles existants, à utiliser selon un mandat de qualification.
- [État actuel](PROJECT_STATE.md), [Décisions](DECISIONS.md), [Prochaines étapes](NEXT_STEPS.md), [Bilan de qualification](TEST_REPORT.md), [Journal](CHANGELOG.md).

Les rapports QA_* de v2.10.3 constituent des archives historiques, non des résultats de la mise à jour du 24 décembre 2026. Les trois workflows de tests personnalisés restent désactivés ; Pages natif assure uniquement la diffusion autorisée.

## Sauvegardes
Les nouvelles parties utilisent 45 cartes. Aucune migration automatique de l'ancien stockage ; garder une exportation de secours avant tout changement d'origine. Une sauvegarde d'une autre origine n'est pas automatiquement récupérée.
