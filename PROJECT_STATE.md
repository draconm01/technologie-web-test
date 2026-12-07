# TECHNOLOGIE — état de référence

Mise à jour : 2026-12-08. Version Web : v2.10.3, préversion. État de référence : `main` à `4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25`. Verdict : GO technique local pour le périmètre testé ; cela ne vaut pas feu vert de publication.

- Dépôt Web : draconm01/technologie-web-test ; qualification intégrée dans `main` par la PR [#1](https://github.com/draconm01/technologie-web-test/pull/1). Les futurs changements restent sur branche dédiée et ne sont pas fusionnés sans validation.
- Dépôt privé du HTML autonome et des suites approfondies : draconm01/jdc-technologie. Ne pas confondre les versions ni les résultats des deux dépôts.
- Site : https://draconm01.github.io/technologie-web-test/
- Six factions ; format de 60 cartes retenu selon les décisions de conversation, à recouper avec le code si nécessaire.
- 238 WebP externes et 238 références uniques selon QA_STATUS_2026-12-07.md.
- Qualification fonctionnelle : voir [TEST_REPORT.md](TEST_REPORT.md). Priorité : approfondir la non-régression et les performances. Essai sur Android physique mis en pause à la demande de l’utilisateur.

## État courant après fusion — 2026-12-08
`main` est au commit `4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25` (fusion de la PR #1, le 7 décembre 2026). Les preuves finales ont été obtenues localement sur le candidat QA `9f5476bf81acd755dc255e622d1357d03795efd2` : 127/127 tests Web, 2/2 smoke, 664/664 vérifications historiques adaptées et 238 médias contrôlés. Aucun test n’a été relancé sur le commit de fusion ; celui-ci porte `[skip ci]` et aucun statut Actions n’y est attaché. Les limites restantes sont Firefox Android et Safari iOS sur appareil réel ; voir [NEXT_STEPS.md](NEXT_STEPS.md). Le journal et les règles du jeu n’ont pas été modifiés par la qualification.

## Bilan de la campagne finale locale — 2026-12-07
Seule campagne complète du cycle de fin : **127/127** fonctionnels Web, **2/2** smoke, **664/664** historiques adaptés, contrôle des 238 médias. L’essai réel Firefox Android reste indisponible. Voir [QA_FINAL_SUMMARY.md](QA_FINAL_SUMMARY.md) pour le périmètre, la comparaison historique et les limites.

## Affichage Firefox en largeurs mobile et PC — 2026-12-07
**13/13 ciblés sous Firefox 159 PC** : six tailles, thèmes et fonds de faction, clavier et deux cas de plateau chargé. **4/4 ciblés sous Chromium** en complément. Le mode Firefox en largeur mobile ne simule ni le tactile ni Firefox Android. **118 tests fonctionnels recensés**, sans exécution complète ; jeu inchangé.

## Lots Web : réactions, reprise portable et ergonomie — 2026-12-07
**11/11 ciblés** sous Chromium : bouclier après contre (joueur et IA), sauvegarde portable d’une réaction, rotation et clavier. **116 tests fonctionnels recensés**, pas exécutés ensemble. Premières mesures locales consignées ; **4/4 ciblés sous WebKit**, **8/8 ciblés sous Firefox 159.0** après résolution du blocage de démarrage (voir [TEST_REPORT.md](TEST_REPORT.md)). Jeu inchangé. Dernier bilan complet : **102/102** sur le lot fin de tour précédent.

## Cible disparue pendant la résolution — 2026-12-07
Dernier lot : trois nouveaux cas sur deux technologies visant la même unité ; **4/4 ciblés** avec le cas existant. L’ordre de résolution, l’absence d’effet si la cible disparaît, le témoin et l’absence de remboursement sont vérifiés en local. Playwright recense **105 tests fonctionnels** ; la dernière campagne complète reste **102/102 sur le lot précédent**. Aucun changement de jeu. Qualification globale ouverte.

## Fin de tour et énergie du second joueur — 2026-12-07
Candidat local (base `0ee5628`) : **102/102** fonctionnels, **2/2** smoke Chromium et **238 WebP** vérifiés. Quatre nouveaux cas couvrent le nettoyage des effets temporaires et la compensation énergétique du second joueur. Jeu inchangé. Qualification globale encore ouverte ; Android physique en pause.

## Contre simple : sort de l’unité ciblée — 2026-12-07
Candidat local (base `b1d115a`) : **98/98** fonctionnels, **2/2** smoke Chromium et **238 WebP** vérifiés. Le rapprochement avec les cas avancés historiques distingue le comportement couvert des vérifications d’état et de décision IA encore manquantes. Jeu inchangé. **NO GO global**, Android physique en pause.

## Bouclier après le combat adverse : contrôle d’énergie corrigé — 2026-12-07
Candidat local (base `458bd1e`) : **96/96** fonctionnels, **2/2** smoke Chromium et **238 WebP** vérifiés. Les trois échecs précédents supposaient à tort que la résolution ne changeait pas de tour : le paiement et la recharge sont désormais vérifiés séparément. Jeu et médias inchangés. **NO GO global** : couverture approfondie et performances non qualifiées, Android physique en pause.

## Historique : état vérifié de la qualification — 2026-12-07
Au commit QA `7da7b7e2bc9f2c4de9a287452e8b5431f9fd0181`, la branche est 62 commits devant `main` (`9a2f268e`), 0 derrière. Le jeu et les médias sont identiques au dernier lot local à 93/93 (`85f5233`) ; seuls des tests et documents ont changé depuis ce lot. Les deux campagnes existantes de la PR comptent **93 réussites et 3 échecs sur 96**. Les trois échecs concernent l'énergie relevée après la résolution du bouclier, pas l'assertion de dégâts. Qualification **NO GO** ; voir [TEST_REPORT.md](TEST_REPORT.md) et [NEXT_STEPS.md](NEXT_STEPS.md).

## Correctif du passage en réaction — 2026-12-07
Sur la branche QA, un ciblage réussi qui ouvre une nouvelle réaction affiche désormais la fenêtre et sauvegarde la partie. Les règles et l’équilibrage ne changent pas. Validation locale : 2/2 cas ciblés, 76/76 tests fonctionnels, 2/2 smoke et 238 WebP. Qualification globale encore ouverte ; `main` reste inchangée.

## Deuxième lot de non-régression Web — 2026-12-07
Trois cas de réaction issus de la référence historique sont maintenant exercés par l’interface Web : double contre, cible disparue et absorption totale. Jeu inchangé. Campagne Chromium locale : **93/93**. Les 664 tests historiques restent une référence distincte.

## Fonds de faction en thème sombre — 2026-12-07
Nouvelle partie, choix d’adversaire et Encyclopédie utilisent les teintes sombres du Guide, au repos et en sélection. Guide, thème clair, texte, bordures et logique du jeu inchangés. Validation sur Chromium mobile émulé et PC : 4/4 contrôles de couleur ; 90/90 sur la campagne complète.

## Adaptation navigateur mobile et PC — 2026-12-07
Le parcours principal est un critère de qualification sur écrans tactiles et PC. Six formats Chromium vérifiés (320 à 1920 px, dont mobile paysage) : accueil, réglages en grands caractères, choix de faction, plateau, combat et reprise sans débordement horizontal de la page. Ces contrôles ne remplacent pas un essai sur appareil physique ou sur d’autres moteurs de navigateur.

## Premier lot de non-régression Web — 2026-12-07
Deux contrôles d’interface historiques ont été réécrits pour le Web et deux cas de bouclier ont été ajoutés ; le cas de contre Nexus vérifie aussi le refus d’une cible avant le clic valide. Jeu inchangé. Campagne Web locale : **80/80**. Ces preuves ne requalifient pas les 664 tests sur le Web.

## Compatibilité des suites historiques — 2026-12-07
Deux contrôles d’interface historiques adaptés à l’URL Web ont passé la validation locale : menu d’accueil et persistance des préférences. Les 664 tests historiques restent liés à leur cible d’origine et ne valident pas la version Web. Voir [TEST_REPORT.md](TEST_REPORT.md).

## Reprise après fermeture en format mobile — 2026-12-07
Deux scénarios ont réussi sur Chromium avec profil tactile Pixel 7 émulé : fermeture complète du navigateur en phase de réaction, redémarrage avec le même profil, reprise et résolution. La validation sur appareil Android physique reste à faire. Voir [TEST_REPORT.md](TEST_REPORT.md).

## Historique : blocage reproduit localement
Sur `3375c0e`, les deux échecs de ciblage sont confirmés : le jeu reçoit bien le clic et l’IA contre, mais la phase de réaction n’est ni affichée ni sauvegardée. Une correction essayée en copie temporaire passe les deux cas, sans modification du jeu dans le dépôt. **NO GO** jusqu’à correction approuvée et qualification.

## Historique : état après la matrice étendue
- Dernier état audité : `8b85cb551d08013d042025c70556222d7a09b811`, 48 commits devant `main` (`9a2f268e`), 0 derrière. Les 12 chemins modifiés sont limités à la QA, la configuration et la documentation ; aucun fichier du jeu ou média ne diffère de `main`.
- Derniers runs : 74/76 dans les deux campagnes ; 2/2 smoke Chromium et 238 WebP contrôlés dans le run Web. Les deux échecs de ciblage technologique sont reproductibles entre runs ; leur cause n’est pas établie. Verdict : **NO GO**. Voir [TEST_REPORT.md](TEST_REPORT.md) et [NEXT_STEPS.md](NEXT_STEPS.md).

## Reprise rapide
Lire ce fichier puis [NEXT_STEPS.md](NEXT_STEPS.md), [CONVENTIONS.md](CONVENTIONS.md), [DECISIONS.md](DECISIONS.md), [TEST_REPORT.md](TEST_REPORT.md) et [CHANGELOG.md](CHANGELOG.md). Vérifier la branche et le dernier commit avant toute action. Lire uniquement les portions de code nécessaires. Ne pas relire les anciens chats ou les logs complets par défaut.

## Vérification de reprise — 2026-12-07
Au SHA c27c699f04bffd196b13f450c93a9eca2894ceab : branche 12 commits devant main, 0 derrière ; diff limité aux tests, workflows et documentation. Actions : médias et smoke Chromium réussis, qualification fonctionnelle échouée. NO GO maintenu.

## Fiabilisation des tests — 2026-12-07
Commit de test 986f7d92272c723cfc402674108c57d45bb77a3d : seul tests/functional-qualification.spec.cjs modifié. PR #1 en brouillon. Relance CI déclenchée ; qualification NO GO jusqu’aux preuves. Voir TEST_REPORT.md.

## Résultat vérifié de la campagne
22/22 scénarios fonctionnels réussis au SHA 986f7d92272c723cfc402674108c57d45bb77a3d ; les deux jobs Actions réussis. NO GO global maintenu : parties complètes, non-régression approfondie, responsive/Android et performances restent à qualifier.

## Campagne de parties complètes — 2026-12-07
18 scénarios ajoutés (6 factions × 3 IA), tirages déterministes, commandes UI réelles. Config CI étendue à 40 tests au commit 0b79b242406f12d63562132921f24ae42d62e6ef ; résultats non encore confirmés. NO GO maintenu.

## Audit de reprise — 2026-12-07
Au SHA 584bc59ba90d9ee5425a0049ad1c66325d3b7fc1 : 35 commits devant main, 0 derrière, 12 fichiers limités aux tests, workflows, configuration et documentation. Campagne 40/40 confirmée sur 0b79b242 (merge de test 8d2add9). NO GO global maintenu. Priorité : couverture approfondie des parties et non-régression, voir NEXT_STEPS.md.

## Extension de la qualification — 2026-12-07
SHA 54c2d78b300f13be8c81947d29a6854d9e4b6e13 : 54 parties complètes, 76 tests fonctionnels attendus. Diff vérifié : seul le script de parties complètes change. Les 40/40 précédents restent la dernière preuve acquise tant que la nouvelle CI n'est pas confirmée. NO GO global.

## Audit de reprise — 2026-12-07 (matrice étendue)
Audit de reprise : HEAD d95963fb8c46103495ea475d88682800ca927b5e, 44 commits devant main, 0 derrière, 12 fichiers exclusivement QA/configuration/documentation. Matrice 74/76 dans les deux runs ; NO GO maintenu.
