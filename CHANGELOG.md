# Journal des modifications

## 2026-12-08 — réglage final des decks à 45 cartes (non publié)
Quatre substitutions à coût égal supplémentaires chez Hélios, NYX, Spectre et Nexus. Sur 34 560 simulations de confirmation de cette version, la faction la plus favorisée dans un duel atteint 58,6 % au pire. Campagne locale du candidat : 820/820 contrôles, plus 238 WebP. Pas de publication. [Résultats](BALANCE_45_FINAL.md).

## 2026-12-08 — qualification ciblée Nexus–Spectre
Douze scénarios d’interface ajoutés ; les 54 cas précédents restent disponibles. Comparaison des deux candidats à 45 cartes, sans modifier l’HTML, les règles ni les decks. [Vérifications](QA_DUEL_45_NEXUS_SPECTRE.md).

## 2026-12-08 — équilibrage 45 cartes (candidat local)
Dix substitutions d’un exemplaire à coût égal dans les starters Hélios, Biosyn et Spectre. Courbes de coûts, variété, taille et types préservés. Aucun changement des cartes, des règles, de l’IA ou de la compatibilité des sauvegardes. [Mesures et limites](BALANCE_45_REPORT.md).

## 2026-12-08 — 45 cartes (candidat local)
Nouvelles parties : 45 cartes pour le joueur et l’IA ; decks de départ à 24 unités, 16 technologies et 5 installations. L’atelier et les textes actifs reflètent cette taille. Anciens decks : retrait choisi ou réinitialisation confirmée ; partie en cours : reprise sans réduction de la pioche. Cartes, règles de combat et médias inchangés. Voir [TEST_REPORT.md](TEST_REPORT.md) pour les vérifications, distinctes de la version publiée.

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
