# TECHNOLOGIE — WEB45 (45 cartes), mise à jour du 24 décembre 2026

Mise à jour produit du 24 décembre 2026, publiée à la même adresse. Commit produit `ca59d873eb7bd04f7b482bbe6dbadf1ce9d12d36` ; SHA-256 du HTML publié `ace945498372cac2452e9768971c133df1311e9dec31139d7cc060509f93d195` (octets Git LF, 3 270 424 octets). Ce commit désigne les octets du produit, non le dernier commit documentaire.

[Jouer](https://draconm01.github.io/technologie-web-test/). L'accueil présente un écran de chargement puis le menu automatiquement.

## Évolutions du 24 décembre 2026
- Audio globalement muet (échantillons conservés pour une réactivation ultérieure), capacités consultables via les badges intégrés aux cartes, bouton « ✕ Fermer » standard dans la fenêtre de capacité.
- Bande de combat allégée, outils sous la main dans l'ordre Trier / Détails de l'énergie / Code couleur des cartes, pastilles d'énergie dans la base du joueur, flèches de repli uniques (28×28 px, cible 44×44 px), textes de base sur une ligne, compteurs de base sous les points de vie.
- Affichage des cartes en trois modes (Compact 124×192, Normal 165×250, Confort 270×370) avec marges latérales de 12 px ; multi-sélection de la main limitée aux cartes unité ; bouton rapide « Main » aligné sur la rangée Trier.
- Main sans énergie suffisante : plus de libellé « INDISP. » dans le pied ; les cartes concernées sont grisées partiellement (désaturation 40 %, luminosité 86 %, opacité 78 %, illustration conservée à 92 %) tout en gardant une part de couleur ; les cartes jouables restent en couleur.
- Plein écran : sur ordinateur ou tablette, les cartes reprennent leur vrai format quand l'écran et le mode d'affichage choisi le permettent ; repli automatique en mini-cartes sinon (téléphone ou écran trop court). Aucune règle de jeu modifiée.

## Organisation
- index.html : jeu Web.
- assets/art/ : 238 illustrations WebP ; manifeste dans assets/art-manifest.json.
- scripts/verify-media.cjs et tests/ : contrôles existants, à utiliser selon un mandat de qualification.
- [État actuel](PROJECT_STATE.md), [Décisions](DECISIONS.md), [Prochaines étapes](NEXT_STEPS.md), [Bilan de qualification](TEST_REPORT.md), [Journal](CHANGELOG.md).

Les rapports QA_* de v2.10.3 constituent des archives historiques, non des résultats de la mise à jour du 24 décembre 2026. Les trois workflows de tests personnalisés restent désactivés ; Pages natif assure uniquement la diffusion autorisée.

## Sauvegardes
Les nouvelles parties utilisent 45 cartes. Aucune migration automatique de l'ancien stockage ; garder une exportation de secours avant tout changement d'origine. Une sauvegarde d'une autre origine n'est pas automatiquement récupérée.
