# TECHNOLOGIE — Nexus–Spectre en Découverte

## Ce qui a été testé
24 parties complètes automatisées dans l’interface Chromium PC (158.0.8127.0 / Playwright 1.65.1 / Node 24.22.3), à raison de 12 pour chacun des deux HTML à 45 cartes. Six graines (451201 à 451206), jouées dans les deux sens : trois avec priorité aux cartes peu coûteuses, trois avec usage de technologies. Pas de modification des sauvegardes pour forcer un résultat. Le joueur piloté commence toujours ; les factions, pas les rôles, sont inversées. Les cibles des technologies et le bouton de résolution de réaction sont actionnés par le pointeur ; d’autres actions sont automatisées via les contrôles du jeu. Rendu en mouvements réduits.

| Candidat | Parties terminées | Tour min / médian / max | Victoires Nexus / Spectre / nul | Victoires du pilote / de l’IA du jeu | Actions de technologie du pilote |
| --- | ---: | ---: | ---: | ---: | ---: |
| 45 cartes initial | 12/12 | 6 / 7,5 / 13 | 7 / 5 / 0 | 1 / 11 | 18 |
| 45 cartes rééquilibré | 12/12 | 6 / 7,0 / 11 | 6 / 6 / 0 | 0 / 12 | 15 |

Les parties ont toutes enregistré leur résultat ; aucune pioche terminée vide, aucun blocage, aucune erreur JavaScript. Les chiffres par faction ne sont **pas des taux d’équilibrage** : les deux rôles n'utilisent pas le même pilote et l’échantillon sert à vérifier des parcours. La comparaison symétrique sans interface reste décrite dans le rapport d’équilibrage. Aucun nouvel ajustement n’est justifié par ces tests seuls.

## Suite
Tester avec un vrai joueur, une partie de chaque côté en Découverte. Noter le premier choix qui fait basculer le duel, plutôt que le seul résultat. Voir la fiche d’essai jointe. Conserver la campagne complète pour la fin de tous les travaux. Ne pas fusionner ni publier sans accord.

## Reproduction
`npx playwright test -c playwright.functional.config.cjs tests/full-game-qualification.spec.cjs -g 'duel Nexus–Spectre' --fully-parallel`. Démarrer le serveur du dépôt ou fournir `QA_BASE_URL` vers l’HTML à qualifier. Les 54 cas antérieurs sont conservés ; ce lot en ajoute 12 ciblés. HTML non modifié ici : candidat équilibré SHA-256 `27866ac0dc73c4dc21ca0f6b4832e5b8288ac78f776f9c0a52c36c6c25c46b06` ; candidat 45 initial `f3b680618614a721c72a53478706e5024497526fe574b9d4c7c0d0536f31c8f2`.
