# TECHNOLOGIE — état de référence

## Version publiée
- Dépôt Web : `draconm01/technologie-web-test`. Version **v2.10.3 publiée le 7 décembre 2026** sur [le site du jeu](https://draconm01.github.io/technologie-web-test/).
- Fusion validée par l’utilisateur : [PR #1](https://github.com/draconm01/technologie-web-test/pull/1), commit de fusion sur `main` [`4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25`](https://github.com/draconm01/technologie-web-test/commit/4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25). La branche `qa/v2103-functional-qualification` et son dernier commit [`114b0d3`](https://github.com/draconm01/technologie-web-test/commit/114b0d305a6239bcb11fc76fac1aebd4cd4db0a0) servent de référence historique. Ne pas repartir de l’ancienne branche QA pour un nouveau lot.
- [déploiement GitHub Pages n° 47921127042](https://github.com/draconm01/technologie-web-test/actions/runs/47921127042) réussi. Après mise en ligne, l’intégrité du HTML et des **238 WebP** servis a été vérifiée. Ce contrôle n’est pas une campagne fonctionnelle sur le site.
- Dépôt du HTML autonome et des suites historiques : `draconm01/jdc-technologie`. Ne pas confondre les versions ni les preuves des deux dépôts.

## Candidat non publié : format 45 cartes
Branche de revue GitHub `feature/deck-45-cards` (sans fusion ni déploiement), basée sur `aa6ac21c0d966afa2350b811dc8a80d7a0d941e3`. La version publiée conserve 60 cartes. Le candidat propose 45 cartes pour les nouvelles parties des six factions ; les sauvegardes antérieures restent utilisables. Qualification ciblée distincte du bilan v2.10.3 ci-dessous.

Sur la branche d’équilibrage, les starters Hélios, Biosyn et Spectre ont été ajustés par échanges à coût identique. Le [rapport de simulation](BALANCE_45_REPORT.md) distingue les résultats des pilotes des essais humains encore à faire. La version publique n’a pas bougé.

Le duel Nexus–Spectre en Découverte a été vérifié dans les deux sens sous Chromium, sans retoucher le candidat équilibré. [Résultats du test ciblé](QA_DUEL_45_NEXUS_SPECTRE.md) ; l’appréciation humaine de l’équilibre reste ouverte.

Candidat final local `feature/deck-45-final`, SHA de qualification `57d3e6e856c74e1dd15af6fd08df3e1c797a5cec`. Quatre échanges de copies ajoutés à la première passe ; aucun nouveau changement de règles. Campagne Chromium locale terminée : 820/820 ; Interface et sauvegardes vérifiés dans la suite fonctionnelle. [État du rééquilibrage](BALANCE_45_FINAL.md). Jeu en ligne inchangé (60 cartes).

Le commit d’intégration `ff58de611b17dc0ecb40969a6e0025d68a9e43ed` reprend exactement l’arbre du correctif cumulatif. Ce suivi documentaire ne modifie ni le HTML ni les tests.

## Ce qui est qualifié dans la version publiée
- Campagne locale du candidat Web : **793/793 sous Chromium**, dont 127 fonctionnels (54 parties complètes), 2 tests de démarrage et 664 cas historiques adaptés (principalement du moteur, pas 664 parcours d’interface). Les mesures locales ne qualifient pas les performances sur un téléphone réel ni sur Internet.
- Firefox PC : **8/8** contrôles de jeu et **13/13** d’affichage, dont des fenêtres aux dimensions mobiles sans tactile ni Firefox Android. WebKit sous Linux : **4/4** contrôles ciblés, pas Safari sur iPhone.
- **Non validés sur appareils réels : Firefox Android et Safari sur iPhone.** L’essai réel Android reste en pause à la demande de l’utilisateur. Voir [TEST_REPORT.md](TEST_REPORT.md) pour le périmètre et les limites.

## Reprendre les travaux
Vérifier le HEAD de `main` avant tout nouveau lot. Lire [NEXT_STEPS.md](NEXT_STEPS.md), [CONVENTIONS.md](CONVENTIONS.md), [DECISIONS.md](DECISIONS.md), [TEST_REPORT.md](TEST_REPORT.md) et [CHANGELOG.md](CHANGELOG.md). Limiter ensuite la lecture aux fichiers nécessaires. Les bilans intermédiaires sont conservés dans l’[état pré-fusion archivé](https://github.com/draconm01/technologie-web-test/blob/4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25/PROJECT_STATE.md).
