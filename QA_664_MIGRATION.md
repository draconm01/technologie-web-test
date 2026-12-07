# Migration des 664 tests historiques — registre de traçabilité

Date : 2026-12-07. Source : `draconm01/jdc-technologie`, branche `qa/v310-functional-coverage`, dossier `tests/active`. Cible : `draconm01/technologie-web-test`, branche `qa/v2103-functional-qualification`. Voir le bilan d’exécution au bas de ce document.

**Important : ce document est un inventaire et un plan de transfert, pas une preuve d'exécution ou de couverture équivalente.** Les tests historiques reposent sur une copie HTML à empreinte figée, un moteur adapté et parfois des injections `engine`. La cible Web doit être testée telle que livrée. Aucun test de parité ne doit être remplacé par un simple smoke test.

| Suite source | Décompte Playwright | Source de vérité | Adaptation attendue | État avant la campagne finale |
|---|---:|---|---|---|
| `user-journey.spec.cjs` | 2 | Actions de menu, préférences | Parcours sur URL Web | 2 équivalents Web documentés, pas une réexécution des originaux |
| `advanced.spec.cjs` | 50 | 8 cas × 3 graines, 6 politiques de contre, 18 duels reproductibles, 1 bouclier après contre, 1 groupe de 72 cas | Séparer tests d'interface, invariants moteur et oracle IA ; préserver les assertions | Partiel : plusieurs équivalents Web, 3 cas limites validés sur le Web après correction du contrôle d’énergie ; correspondance historique à établir par identifiant |
| `tactical.spec.cjs` | 18 | 6 factions × 3 IA ; 6 sous-cas chacun | Conserver 108 assertions tactiques dans les 18 tests ou les individualiser | Non transféré |
| `hidden.spec.cjs` | 36 | 6 factions × 3 IA × 2 camps | Contrôle d'indépendance vis-à-vis des informations cachées, oracle isolé | Non transféré |
| `audit.spec.cjs` | 90 | 6 factions × 5 adversaires × 3 IA | Comparaison d'états et traces avec oracle compatible Web | Non transféré |
| `full.spec.cjs` | 90 | 6 factions × 5 adversaires × 3 IA | Vérifier les résultats et points de contrôle de partie, pas seulement la terminaison | Couverture partielle par 54 parties Web, équivalence non établie |
| `differential.spec.cjs` | 108 | 6 factions × 3 IA × 6 étapes | Comparer les résultats de init/decision/combat/turn/end/reaction | Non transféré |
| `action.spec.cjs` | 270 | 6 factions × 5 adversaires × 3 IA × 3 graines | Comparaison de traces d'actions et première divergence | Non transféré |
| **Total** | **664** | | | **Bilan final ci-dessous** |

## Conditions de validation d'un cas transféré

1. Identifier précisément le cas historique et son oracle ; conserver son identifiant ou une correspondance explicite.
2. Exécuter le jeu Web réel (HTTP) ; pas de substitution du HTML autonome, du moteur ni d'un simulateur comme cible.
3. Décrire le niveau de couverture : interface réelle, sauvegarde synthétique + interface, comparaison moteur, ou simulateur seulement.
4. Préserver les assertions métier, graines, factions et niveaux IA ; documenter toute adaptation nécessaire.
5. Pendant les travaux, exécuter uniquement les tests ciblés. À la fin de l’ensemble des travaux, exécuter la suite Web entière, médias et smoke sur le **même candidat final** ; enregistrer commande, environnement, réussis/échoués/ignorés.
6. Ne compter un test historique comme transféré que si son équivalence est démontrée ; ne pas additionner les 93 tests Web aux 664 comme s'ils étaient disjoints.
7. Ne modifier ni gameplay, ni cartes, ni équilibrage, ni `main`.

## État à la création

Les suites sources et leur logique de génération ont été inspectées par lecture ciblée via le connecteur GitHub. Les trois nouveaux scénarios de limites de bouclier sont présents sur la branche QA mais ne sont pas exécutés. Dernière campagne Web prouvée dans le rapport : 93/93, sur un état antérieur. **Aucune campagne des 664 tests n'a été exécutée lors de cette reprise.**

## Ordre de travail initial

1. Étape faite : diagnostiquer et valider les trois cas limites du bouclier sur le candidat Web (96/96, smoke et médias).
2. Établir la correspondance individuelle des 24 cas avancés paramétrés, sans doublons ; transférer les invariants manquants.
3. Transférer les 18 tests tactiques (108 sous-cas) et les 36 tests d'information cachée avec oracle.
4. Porter les 90 tests de parties complètes et les 108 différentiels.
5. Construire l'oracle de parité Web nécessaire aux 90 audits et 270 tests d'actions ; contrôler les divergences au lieu d'affaiblir les assertions.
6. Qualifier les 664 cas par identifiant, puis produire le rapport final GO/NO GO.

## Vérification ultérieure — 2026-12-07
Deux campagnes Web existantes sur `7da7b7e` : 93 réussites et 3 échecs, tous sur le solde d'énergie après résolution des trois nouveaux cas limites. Voir [TEST_REPORT.md](TEST_REPORT.md). Aucun de ces trois cas n'est compté comme transféré et validé par ces résultats. Aucun changement dans le décompte historique de 664.

## Validation Web des trois cas limites — 2026-12-07
Les trois cas passent en local après distinction entre paiement et recharge, puis 96/96 fonctionnels, 2/2 smoke et 238 WebP. Voir [TEST_REPORT.md](TEST_REPORT.md). Ces preuves concernent le Web ; elles ne constituent pas une réexécution des scénarios sources, et le rapprochement exact de leurs identifiants reste à faire.

## Rapprochement ciblé des cas avancés — 2026-12-07
Les lignes ci-dessous concernent des invariants vérifiés ou à vérifier, pas une équivalence avec l’oracle d’état complet des tests historiques.

| Cas historique dans `advanced.spec.cjs` | Couverture côté Web | Écart à combler |
|---|---|---|
| `counter seed …` (3 graines) | Les nouveaux cas comparent, par clic réel, la même technologie létale avec et sans contre et vérifient si l’unité survit et la pile. | Invariant couvert, mais pas les trois états complets de référence ni la décision de l’IA ; aucun de ces trois scénarios historiques n’est compté comme entièrement transféré. |
| `double-counter seed …` (3) | Contre sur contre déjà vérifié avec un bonus appliqué une seule fois. | Effet comparé différent et pas d’oracle d’état complet ; ne pas dupliquer simplement les tests. |
| `missing-target seed …` (3) | Cible absente au départ et séquence de deux technologies offensives sur une cible commune, avec les deux ordres et un témoin. | Invariant couvert, mais pas de comparaison des états historiques complets sur les trois graines. |
| `cleanup seed …` (3) | Cas dédié via la fin du tour : bonus et dégâts temporaires remis à zéro sur une unité survivante, avant le prochain tour du joueur. | Invariant couvert, comparaison d’état complet non établie. |
| `resume seed …` (3) | Retour à la phase d’origine après résolution vérifié ; redémarrage du navigateur vérifié séparément en profil mobile émulé. | Un aller-retour via fichier portable pendant une réaction est aussi couvert ; comparaison d’état historique non établie. |
| `energy seed …` (3) | Recharge du joueur après le bouclier et trois cas Web du second joueur : bonus initial, report unique et absence de report à solde nul. | Invariants couverts, comparaison des états historiques complets non établie. |
| `counter policy …` (6) | Les parties Web couvrent des réactions de l’IA, mais le nouveau test ne met pas à l’épreuve sa décision. | Comparaison des deux camps et trois niveaux, avec oracle adapté. |

Bilan local du candidat : 2/2 nouveaux cas, 98/98 fonctionnels, 2/2 smoke et 238 WebP. Les 664 tests historiques restent distincts.

## Validation Web du lot fin de tour et énergie — 2026-12-07
Quatre nouveaux cas d’interface passent ; 102/102 fonctionnels, 2/2 smoke et 238 WebP. Voir [TEST_REPORT.md](TEST_REPORT.md). Le nettoyage des effets et l’énergie du second joueur sont maintenant couverts au niveau des invariants ciblés. Ces preuves ne constituent pas une réexécution des scénarios sources.

## Validation Web du lot de cible disparue — 2026-12-07
**4/4 ciblés**, dont trois nouveaux cas et le cas existant renommé. 105 tests recensés, pas de campagne complète. Le rapprochement du comportement est établi sans réexécution des trois cas historiques ni oracle d’état complet. Voir [TEST_REPORT.md](TEST_REPORT.md).

## Bouclier après contre, reprise et ergonomie — 2026-12-07
11/11 ciblés sous Chromium. Le comportement « bouclier après contre » est vérifié sur l’interface pour le joueur et via la décision du jeu côté IA sur les trois niveaux. Cette preuve ne compare pas l’IA à un simulateur historique et ne transfère pas les six cas `counter policy …`. Le parcours de reprise portable d’une pile payée complète les contrôles de reprise. Les 664 tests historiques restent distincts ; aucune relance de leur campagne.

## Exécution finale du transfert adapté — 2026-12-07
**664/664** au total. Ces résultats ne sont pas une réexécution des anciens fichiers HTML inchangés ni 664 scénarios joués par l’interface.

| Suite | Réussis |
|---|---:|
| Parcours UI | 2/2 |
| Avancés | 50/50 |
| Tactiques | 18/18 |
| Informations cachées | 36/36 |
| Audit | 90/90 |
| Parties complètes historiques | 90/90 |
| Différentiels | 108/108 |
| Traces d’actions | 270/270 |

Périmètre historique : 2 parcours à l’URL Web réelle, 600 comparaisons du moteur Web instrumenté dans Chromium, et 62 cas en exécution isolée du moteur ou de son pilote. Le jeu public n’est pas modifié : le pont de test, rendu neutralisé pour ces comparaisons, n’est injecté qu’en copie de test. L’oracle indépendant est l’extraction historique épinglée, pas un second jeu de résultats produit par le candidat. Les 18 départs et 18 duels du pilote correspondaient ; le catalogue dénombre 116 identifiants dans chaque moteur, sans différence sur les attributs métier comparés. Les 132 états associés aux 24 cas avancés et 108 différentiels ne sont pas textuellement identiques dans leur journal. Les assertions portent toujours sur l’état complet, avec une normalisation limitée aux espaces, à deux séparateurs et au signe de présentation du débit ; aucun extra ni statistique n’est masqué.

Le générateur `scripts/prepare-historical-web-checks.cjs` vérifie 18 empreintes Git des entrées historiques et exige un dossier de sortie neuf hors du dépôt Web. Utiliser `node scripts/prepare-historical-web-checks.cjs <dossier-prive-tests-active> <dossier-temporaire-hors-depot>`. Avec Playwright 1.65.1 et Chromium 158.0.8127.0, servir la racine Web en HTTP local à l’URL `QA_BASE_URL` (par défaut `http://127.0.0.1:8765/`), pointer le projet historique Chromium sur le dossier généré et ajouter les dépendances Playwright du dépôt Web à la résolution de modules (par exemple `NODE_PATH`). La campagne locale a agrégé les configurations Web fonctionnelle et smoke et le projet historique, avec 4 workers sans nouvelle tentative. Aucun fichier historique n’est inclus dans le dépôt Web.
