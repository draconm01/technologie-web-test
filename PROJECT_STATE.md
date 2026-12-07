# TECHNOLOGIE — état de référence

## Version publiée
- Dépôt Web : `draconm01/technologie-web-test`. Version **v2.10.3 publiée le 7 décembre 2026** sur [le site du jeu](https://draconm01.github.io/technologie-web-test/).
- Fusion validée par l’utilisateur : [PR #1](https://github.com/draconm01/technologie-web-test/pull/1), commit de fusion sur `main` [`4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25`](https://github.com/draconm01/technologie-web-test/commit/4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25). La branche `qa/v2103-functional-qualification` et son dernier commit [`114b0d3`](https://github.com/draconm01/technologie-web-test/commit/114b0d305a6239bcb11fc76fac1aebd4cd4db0a0) servent de référence historique. Ne pas repartir de l’ancienne branche QA pour un nouveau lot.
- [déploiement GitHub Pages n° 47921127042](https://github.com/draconm01/technologie-web-test/actions/runs/47921127042) réussi. Après mise en ligne, l’intégrité du HTML et des **238 WebP** servis a été vérifiée. Ce contrôle n’est pas une campagne fonctionnelle sur le site.
- Dépôt du HTML autonome et des suites historiques : `draconm01/jdc-technologie`. Ne pas confondre les versions ni les preuves des deux dépôts.

## Ce qui est qualifié
- Campagne locale du candidat Web : **793/793 sous Chromium**, dont 127 fonctionnels (54 parties complètes), 2 tests de démarrage et 664 cas historiques adaptés (principalement du moteur, pas 664 parcours d’interface). Les mesures locales ne qualifient pas les performances sur un téléphone réel ni sur Internet.
- Firefox PC : **8/8** contrôles de jeu et **13/13** d’affichage, dont des fenêtres aux dimensions mobiles sans tactile ni Firefox Android. WebKit sous Linux : **4/4** contrôles ciblés, pas Safari sur iPhone.
- **Non validés sur appareils réels : Firefox Android et Safari sur iPhone.** L’essai réel Android reste en pause à la demande de l’utilisateur. Voir [TEST_REPORT.md](TEST_REPORT.md) pour le périmètre et les limites.

## Reprendre les travaux
Vérifier le HEAD de `main` avant tout nouveau lot. Lire [NEXT_STEPS.md](NEXT_STEPS.md), [CONVENTIONS.md](CONVENTIONS.md), [DECISIONS.md](DECISIONS.md), [TEST_REPORT.md](TEST_REPORT.md) et [CHANGELOG.md](CHANGELOG.md). Limiter ensuite la lecture aux fichiers nécessaires. Les bilans intermédiaires sont conservés dans l’[état pré-fusion archivé](https://github.com/draconm01/technologie-web-test/blob/4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25/PROJECT_STATE.md).
