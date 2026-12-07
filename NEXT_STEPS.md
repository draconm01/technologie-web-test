## État courant après fusion — 2026-12-08
La qualification v2.10.3 a été fusionnée dans `main` au commit `4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25` (PR #1). Le bilan reste un GO technique local pour le périmètre décrit dans [QA_FINAL_SUMMARY.md](QA_FINAL_SUMMARY.md) ; aucun feu vert de publication n’en découle. Ne pas relancer la campagne complète inchangée. Les rapports historiques ci-dessous documentent les étapes terminées et ne constituent plus des tâches à reprendre.

## Étapes encore ouvertes
- Si la compatibilité Firefox Android doit être annoncée, exécuter les parcours tactiles sur un appareil Android ou un émulateur exploitable, notamment accueil, nouvelle partie, retour/rechargement et reprise d’une réaction.
- Si la compatibilité Safari iOS doit être annoncée, effectuer les parcours essentiels sur un appareil iOS réel.
- Si aucun de ces supports n’entre dans la cible de diffusion, aucun correctif fonctionnel n’est actuellement requis par les contrôles exécutés.
- Pour toute évolution ultérieure, reprendre sur une branche dédiée à partir du `main` courant, conserver les tests ciblés pendant les lots et réserver une seule campagne complète finale au candidat final. Ne pas fusionner sans validation.

Les essais physiques sont encore en pause ; ces contrôles ne sont à lancer que si le périmètre de compatibilité ou de diffusion l’exige. Aucune campagne n’a été relancée lors de la réconciliation documentaire.

## Historique des travaux terminés

## Historique : qualifier les supports et cadrer la couverture restante
Les lots Web de bouclier après contre, de reprise portable et d’ergonomie ciblée sont intégrés. Les premières mesures locales sont documentées, sans seuil de qualification. Sur Firefox PC, les contrôles d’affichage ciblés réussissent aussi en largeurs mobile et PC : six formats et deux cas de plateau chargé. Firefox pour Android reste non testé : l’émulateur logiciel n’a pas permis d’installer et de piloter le navigateur. Reprendre sur un émulateur accéléré ou un appareil Android connecté ; tester l’accueil et la lisibilité, une nouvelle partie au tactile, le retour/rechargement et la reprise d’une réaction. Utiliser le candidat QA, pas le site public basé sur `main`. Pour la suite : compléter les écrans denses non couverts si le périmètre retenu l’exige. Côté historique, définir puis vérifier une référence de comparaison pour les politiques de contre des deux camps et les autres suites avant de déclarer les 664 transférés. Fixer le périmètre de qualification et les seuils de performance avant la campagne finale. Tests ciblés seulement tant que les travaux ne sont pas terminés ; une seule campagne complète finale, pas de GitHub Actions, d’Android physique ni de fusion vers `main`.

## Historique : vérifier les réactions proposées après un contre
Le cas de la cible qui disparaît en cours de résolution est couvert sur le Web. Pour le prochain lot, partir du cas historique « bouclier après contre » et inventorier les situations inédites où le camp qui défend peut encore jouer un bouclier, ou doit en être empêché. Distinguer une réaction composée dans une sauvegarde synthétique d’une décision réellement prise par l’IA ; la parité des deux camps et des trois niveaux reste un travail distinct. Tests ciblés uniquement ; une seule campagne complète à la fin de l’ensemble des travaux. Pas de GitHub Actions, d’Android physique ni de fusion vers `main`.

## Historique : cible qui disparaît pendant la résolution
Repérer dans le registre les cas Web déjà couverts avant de choisir le prochain lot. Priorité à une technologie qui perd sa cible entre deux résolutions de la même pile ; le test Web existant ne vérifie que le cas où elle manque dès le départ. Préparer un lot cohérent sans dupliquer les contrôles de reprise ou de ciblage déjà validés. Pour la parité des 664 cas historiques, l’oracle d’état complet reste à traiter séparément. Pendant les lots intermédiaires, exécuter uniquement les tests ciblés. Réserver la campagne complète locale à la fin de l’ensemble des travaux, sur le candidat final. Pas de GitHub Actions, d’Android physique ni de fusion vers `main`.

Critère du premier cas du lot : la cible est présente quand les deux effets entrent en pile ; le premier effet résolu élimine l’unité, le suivant signale la cible disparue sans toucher un autre élément ni rembourser l’énergie déjà dépensée. Confirmer le retour à la phase d’origine et la pile vide. Prévoir un témoin sans l’effet qui retire la cible si cela permet de distinguer le résultat d’une technologie inactive.

## Historique : lot fin de tour et énergie du second joueur
Ce lot portait sur la remise à zéro des effets temporaires, la première compensation d’énergie et son report unique. Il suivait l’ancienne cadence ; pour les prochains lots, voir [CONVENTIONS.md](CONVENTIONS.md).

### Critères pour les effets temporaires
Le contre simple et son témoin sans contre sont vérifiés en local. Prochain cas inédit : préparer une unité survivante avec un bonus d’attaque et des dégâts temporaires, terminer le tour via l’interface, puis vérifier que ces deux valeurs reviennent à zéro. Garder une assertion sur la conservation de l’unité et distinguer ce nettoyage d’une régénération de la base ou d’un changement de tour qui masquerait l’erreur. Voir [QA_664_MIGRATION.md](QA_664_MIGRATION.md) pour les cas déjà couverts et les écarts. Android physique en pause ; pas de GitHub Actions ni de fusion vers `main`.

## Historique : rapprocher les cas avancés historiques des tests Web
Les limites du bouclier sont validées dans la suite locale. Pour le prochain petit lot, identifier par scénario les cas avancés historiques sur le contre, le nettoyage des effets, la reprise et l’énergie, puis les comparer aux tests Web déjà présents. Commencer par un cas de condition de jeu qui change entre la mise en pile et la résolution, seulement si le registre montre qu'il n'est pas déjà couvert. Conserver les assertions métier et distinguer l'équivalence vérifiée de la simple inspiration. Les 664 tests ne sont pas requalifiés. Android physique en pause ; pas de GitHub Actions ni de fusion vers `main`.

## Historique : isoler le coût du bouclier de la transition de tour
Rejouer les trois scénarios (attaques de 1, 2 et 5) sous Chromium local sur le candidat QA. Lire uniquement les états avant paiement, après paiement, après résolution et au changement de tour (camp, phase, numéro de tour, énergie et traces pertinentes). Les campagnes existantes donnent 93/96, les trois divergences étant 2 énergies observées pour 0 attendu à la fin de la résolution. Déterminer si la transition crédite normalement l'énergie ; si oui, corriger la mesure du test en conservant la preuve d'un paiement unique et du gain attendu. Si le jeu est en cause, documenter la reproduction et obtenir l'accord avant toute modification. Ensuite, relancer les trois cas, la suite complète, les smoke et l'intégrité médias sur le même candidat. Android physique en pause ; pas de GitHub Actions ni de fusion vers `main`.

## Historique : priorité après le deuxième lot fonctionnel
Compléter la couverture des réactions pour les deux camps et vérifier les cas où un contre ou un bouclier est proposé alors que sa condition de jeu n’est plus remplie. Côté historique, séparer les cas réécrits via l’interface des scénarios qui nécessitent un oracle de parité adapté au moteur Web. Ne pas revendiquer l’exécution des 664 sur le Web. Android physique en pause ; pas de GitHub Actions ni de fusion vers `main`.

## Contrôles de thème après harmonisation
Conserver le contrôle des fonds distincts sur les quatre écrans, dans les deux thèmes et en largeur mobile et PC. Le correctif est validé en Chromium local ; aucune fusion ni validation des navigateurs supplémentaires. Le deuxième lot fonctionnel a été réalisé ; voir la priorité actuelle ci-dessus.

## Adaptation mobile et PC
Les six formats Chromium émulés passent sur le parcours principal. Compléter lors de la qualification avec tests des écrans denses en cours de partie, rotation à chaud, navigation clavier complète et autres moteurs de navigateur. Les essais physiques restent en pause. Conserver les vérifications responsive dans les campagnes Web suivantes.

## Priorité après le premier lot de non-régression
Continuer par **contre sur contre**, disparition de la cible avant résolution, et absorption totale du bouclier. Préférer des tests du jeu Web à travers l’interface, avec scénario et assertions métier identifiés. Ne pas substituer un HTML Web à la référence autonome figée pour revendiquer les anciens résultats. Conserver les tests de parité du moteur en référence tant qu’il n’existe pas d’oracle de comparaison adapté au Web. Android physique en pause. Pas de GitHub Actions ni de fusion vers `main`.

## Historique : priorité après l’audit de réutilisation
Test sur Android physique en pause selon la demande du 7 décembre. Étendre par petits lots la couverture du jeu Web à partir des cas historiques, sans reprendre leurs références figées : en priorité les réactions par l’interface (contre, bouclier, énergie insuffisante et cible non admissible). Tester les deux camps lorsque pertinent. En parallèle du futur bilan, mesurer les performances du Web séparément. Ne pas modifier le gameplay sans demande, lancer GitHub Actions ni fusionner vers `main`.

## Priorité après correction — 2026-12-07
Le parcours de reprise après fermeture réussit sur deux scénarios en Chromium mobile émulé. Refaire le même parcours sur Android physique, sur la version QA, pas sur le site public qui sert `main`.
Vérifier sur un vrai téléphone Android, sur cet état exact du jeu : affichage de la réaction après un ciblage, bouton utilisable, sauvegarde et reprise à cet instant, puis résolution et retour à la phase d’origine. Le smoke à largeur mobile sous Chromium n’est pas un essai sur appareil. Ensuite, établir les mesures de performance et vérifier la compatibilité des suites historiques avant toute qualification finale. Pas de GitHub Actions ni de fusion vers `main`.

## Historique : étape suivant le diagnostic — 2026-12-07
Si la correction est approuvée, rafraîchir l’interface et sauvegarder lorsqu’un ciblage valide fait passer d’une phase principale à une nouvelle réaction. Préserver les règles de ciblage, le contre de l’IA et les réactions déjà ouvertes. Ajouter un scénario à clic réel qui vérifie la présence du bouton, la pile sauvegardée et la résolution du contre, puis relancer localement les tests ciblés, la matrice complète et les smoke tests sur le même état du code. Pas de GitHub Actions ni de fusion vers `main`.

## Historique : priorité avant diagnostic — 2026-12-07
Rejouer **uniquement** les deux scénarios de ciblage technologique (graines `20263212` et `20263310`) sous Chromium sur une copie de la branche, sans GitHub Actions. Comparer un clic Playwright réel au clic du pilote : cible affichée, phase avant/après, traces et état sauvegardé après la résolution. Un passage en réaction peut différer d’un rejet ; ne pas corriger le jeu ni assouplir l’assertion avant d’avoir distingué les deux.

Si le pilote est en cause, corriger uniquement le test et rejouer les deux cas, puis les 76 scénarios et les smoke tests sur le même SHA. Si un défaut de jeu est confirmé, documenter sa reproduction et demander validation avant de modifier un comportement déjà validé. Qualification globale encore ouverte : non-régression approfondie, responsive/Android et performances.

## Plan général et historique

1. Vérifier la branche et le dernier run Actions ; retrouver le rapport exact des 22 scénarios et le SHA testé.
2. Reproduire et classer les échecs : script, environnement ou bug confirmé. Corriger les scripts sans masquer les assertions.
3. Corriger uniquement les anomalies du jeu confirmées, sur branche de qualification.
4. Relancer les scénarios concernés puis les suites complètes ; vérifier la compatibilité des 664 tests historiques avant réutilisation.
5. Vérifier les six factions, les parties complètes, les IA Découverte/Expert, sauvegardes, médias, responsive, performances et Android.
6. Produire un rapport final traçable, avec risques résiduels et verdict GO/NO GO.
7. Soumettre à validation avant fusion vers main. Ne pas reprendre les évolutions avant qualification.

À chaque session : limiter le périmètre, lire les fichiers de suivi, actualiser les documents concernés et indiquer les actions réellement effectuées. Ne pas déclarer un test réussi sans preuve.

## Reprise vérifiée — 2026-12-07
Étape 1 effectuée : SHA et runs identifiés, bilan 1/22 confirmé. Priorité : étape 2, inspecter uniquement la structure d’état réelle et les chemins game utilisés par les assertions ; distinguer accès erroné, synchronisation et anomalie réelle. Corriger les tests sans réduire la couverture, puis relancer Chromium. Ne pas modifier le moteur sans diagnostic.

## Priorité actualisée — 2026-12-07
Correction de l’accès aux données des tests enregistrée au SHA 986f7d92272c723cfc402674108c57d45bb77a3d. Priorité immédiate : lire les conclusions des runs 47795885295 et 47795885298, compter succès/échecs et analyser uniquement les erreurs résiduelles. Ne pas modifier le moteur avant confirmation d’un bug. Ne pas fusionner.

## Suite après validation des scripts
Étape de fiabilisation terminée : 22/22. Aucun bug moteur confirmé nécessitant correction dans cette campagne. Priorité suivante : concevoir des scénarios reproductibles de parties complètes avec les six factions et les trois niveaux IA, assertions de victoire/défaite et limites de durée ; vérifier ensuite la non-régression. Ne pas fusionner main.

## Priorité après ajout de la matrice
Consulter les runs 47800825686 et 47800825718, ainsi que ceux du dernier SHA si disponibles ; vérifier les 40 tests attendus, analyser les traces des éventuels échecs (pilote, délai ou moteur), puis corriger et relancer sans réduire les assertions. Étendre ensuite les stratégies, graines et technologies, puis non-régression approfondie. Ne pas fusionner main.

## Priorité actualisée — 2026-12-07
40/40 confirmés dans les deux runs de la matrice. Prochaine étape : étendre la couverture des parties complètes (graines déterministes supplémentaires, stratégies diversifiées, technologies du joueur, adversaires), puis vérifier la compatibilité des suites historiques et effectuer les non-régressions. Vérifier également la CI sur le dernier état de branche ; ne pas extrapoler les preuves d'un SHA précédent. Responsive, Android et performances restent à qualifier. Aucun changement de gameplay ni fusion main.

## Priorité après extension — 2026-12-07
Vérifier les runs 47812940981 et 47812940974 et le décompte de 76 tests ; analyser les traces et le nombre d'actions technologiques, distinguer défaut du pilote et bug moteur. Ensuite compléter les effets/cibles/réactions insuffisamment couverts, examiner la compatibilité des 664 tests historiques et la non-régression. Ne pas fusionner main.

## Audit de reprise — 2026-12-07 (matrice étendue)
Priorité immédiate : reproduire les deux échecs technology (graines 20263212 et 20263310), inspecter le ciblage UI, la séquence persistée et les traces ; distinguer pilote et moteur avant correction. Relancer les deux scénarios puis les 76 tests et smoke. Ne pas réduire les assertions ni fusionner main.

## Reprise ciblée — 2026-12-07 : dédoublonnage du troisième lot
Lecture du seul fichier `tests/web-regressions.spec.cjs` : le contre sur contre, le bouclier à énergie nulle et la cible disparue disposent déjà de scénarios Web. Ne pas les dupliquer pour atteindre un total arbitraire. Priorité : inventorier les lacunes sur les réactions des deux camps, les conditions d'éligibilité qui changent et les coûts à la résolution ; ajouter uniquement des assertions métier inédites. Les nouveaux tests doivent être exécutés sur le candidat exact avant toute déclaration de réussite. Environnement de reprise actuel sans copie locale du dépôt ni accès réseau Git depuis le conteneur : aucune campagne Chromium exécutée. Ne pas déclencher GitHub Actions ni fusionner `main`.

## Historique : ajout des trois tests de bouclier — 2026-12-07
Trois cas de limites du bouclier (attaques de 1, 2 et 5) ajoutés à `tests/web-regressions.spec.cjs` au commit `6c5de939e9bf8a4d5dea3beaca42d930b9cf4b0a`, sans changement de gameplay. Priorité : exécuter ces trois cas, puis les 96 tests fonctionnels attendus et les smoke sur le même SHA. Examiner ensuite les cas historiques `counter`, `cleanup`, `resume` et `energy` non équivalents, sans dédoubler les tests Web existants. Aucun résultat de test nouveau n'est confirmé ; pas de fusion.
