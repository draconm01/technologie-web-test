# Registre des décisions

## 2026-12-07 — fusion de v2.10.3 validée (décision appliquée)
L’utilisateur a choisi « Valider la fusion vers main » pour le candidat Web [`114b0d3`](https://github.com/draconm01/technologie-web-test/commit/114b0d305a6239bcb11fc76fac1aebd4cd4db0a0). [PR #1](https://github.com/draconm01/technologie-web-test/pull/1) fusionnée au commit [`4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25`](https://github.com/draconm01/technologie-web-test/commit/4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25). Cette validation ne vaut que pour cette fusion ; toute fusion ultérieure requiert un nouvel accord. La publication ne valide pas Firefox Android, Safari sur iPhone ni les performances sur appareils réels. L’essai sur Android physique reste en pause.

Les décisions ci-dessous restent applicables dans leur périmètre ; les autorisations de correctifs et les anciennes cadences explicitement historiques ne sont pas de nouvelles consignes de travail.

## Décisions de projet rapportées dans les échanges
- Stabiliser v2.10.3 avant de reprendre les évolutions.
- Conserver le format de 60 cartes ; expérimentation 45 cartes abandonnée.
- Préserver les six factions, les règles, les cartes, les illustrations et l’équilibrage pendant la qualification ; toute évolution volontaire requiert validation.
- Maintenir une branche de qualification distincte et ne pas fusionner avant validation.
- Utiliser des documents légers comme point de reprise plutôt que l’historique complet des chats.

Ces décisions de conversation ne constituent pas une preuve d’implémentation. En cas de divergence avec le dépôt, documenter l’écart et demander arbitrage avant modification fonctionnelle. Toute nouvelle décision doit être datée, motivée et associée à sa source.

## 2026-12-07 — correctif autorisé sur la branche QA
L’utilisateur a approuvé dans le fil de travail le correctif ciblé de l’affichage et de la sauvegarde lors de l’ouverture d’une réaction (option « Appliquer et tester »). Autorisation limitée à la branche QA et aux tests locaux ; pas de GitHub Actions ni de fusion vers `main`.

## 2026-12-07 — critère de validation mobile et PC
La version Web doit rester jouable et lisible dans un navigateur mobile tactile comme sur PC au clavier et à la souris. Tester les mêmes parcours essentiels sur mobile portrait et paysage et sur PC, sans débordement horizontal de la page ; autoriser le défilement interne prévu (par exemple une rangée de cartes). L’essai Android physique reste en pause.

## 2026-12-07 — fonds de faction sombres
Avec l’accord de l’utilisateur, harmoniser les fonds des factions de Nouvelle partie, Choisir son adversaire et Encyclopédie avec les teintes sombres du Guide. Préserver le Guide, le thème clair, les emblèmes, la géométrie et les contours de sélection.

## Historique — qualification Web par lots (cadence initiale du 7 décembre 2026)
L’utilisateur valide des lots cohérents de 3 à 5 scénarios, avec vérifications ciblées pendant la préparation et une campagne complète locale avant la publication du lot sur QA. Repérer les recouvrements historiques avant transfert. Cette décision ne réduit pas le périmètre de qualification et n’autorise ni changement de gameplay ni fusion.

## 2026-12-07 — cadence de validation finale (en vigueur)
L’utilisateur décide de réserver une seule campagne complète à la fin de tous les travaux. Les lots intermédiaires ne déclenchent que des tests ciblés. Cette décision remplace la campagne complète en fin de chaque lot ; le travail par lots et les garde-fous existants sont conservés.
