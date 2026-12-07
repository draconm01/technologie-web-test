# Rapport synthétique de qualification

Date : 2026-12-08. État dépôt : `main` à `4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25`, après fusion de la PR #1. Verdict : GO technique local pour le périmètre couvert, pas une validation universelle ni une autorisation de publication. Voir la [synthèse finale](QA_FINAL_SUMMARY.md).

## État après fusion
Les résultats finaux sont ceux du candidat QA `9f5476bf81acd755dc255e622d1357d03795efd2` : 127/127 fonctionnels Web, 2/2 smoke, 664/664 vérifications historiques adaptées et 238 WebP contrôlés. Ils ont été exécutés localement avec Chromium 158, Playwright 1.65.1 et Node 24.22.3 ; voir le bilan détaillé ci-dessous. Aucun test n’a été relancé sur le commit de fusion `4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25`. Le commit de fusion porte `[skip ci]` ; aucun statut Actions n’y est attaché. Ce constat est distinct des preuves locales réussies et ne les remplace pas.

**Limites ouvertes :** pas d’essai Firefox Android ni Safari iOS sur appareil réel. Les essais PC, largeurs mobiles émulées, Firefox PC et WebKit Linux ne prouvent pas le comportement tactile ni les performances sur ces appareils. Ne pas annoncer leur compatibilité sans contrôle ciblé sur ces supports.


## Preuves documentaires du dépôt Web
QA_STATUS_2026-12-07.md : audit du commit 14d33c1d927916e729fd8c9bc1b359ab9addbc87 ; 238 WebP et 238 références HTML uniques, aucune correspondance manquante. Déploiement de départ successful. Ce résultat ne prouve pas le chargement effectif ni la jouabilité.

## Historique : premiers résultats rapportés dans TECHNOLOGIE 15
22 scénarios : 1 réussi, 21 échoués. Cause suspectée : accès aux données internes par les scripts Playwright ; aucun décompte de bugs confirmés. Identifiant de run et commit testés non vérifiés dans cette mise en place.

## Historique privé
664 tests historiques rapportés comme réussis sur une autre branche/version ; ne pas les présenter comme validation de v2.10.3. Le README privé mentionne des suites exhaustives non exécutées sur sa candidate locale.

## À vérifier
Médias, six factions, parties complètes, IA Découverte et Expert, sauvegardes, interactions, responsive, Android, performances et non-régression. Pour chaque exécution noter SHA, environnement, commande, lien du run, réussis/échoués/ignorés, anomalies et verdict. Aucun test de jeu relancé pour cette documentation.

## Résultats Actions vérifiés — 2026-12-07
SHA de branche : c27c699f04bffd196b13f450c93a9eca2894ceab. [Run fonctionnel 47792850252](https://github.com/draconm01/technologie-web-test/actions/runs/47792850252), job 146539163944 : 22 tests Chromium, 1 réussi (export JSON), 21 échoués, 29,2 s. Node 22, ubuntu-latest, Playwright 1.65.1 selon workflow. Assertions avec propriétés undefined et TypeError sur fid ; accès à game suspect, cause racine à confirmer. [Run Web 47792850269](https://github.com/draconm01/technologie-web-test/actions/runs/47792850269) : manifeste/médias et smoke/décodage réussis, qualification fonctionnelle échouée. Archives 16047072192 et 16048122252 disponibles. Aucun nouveau test lancé ni bug moteur confirmé durant la reprise.

## Nouvelle campagne — 2026-12-07
SHA testé : 986f7d92272c723cfc402674108c57d45bb77a3d. [Run fonctionnel 47795885295](https://github.com/draconm01/technologie-web-test/actions/runs/47795885295), [run Web 47795885298](https://github.com/draconm01/technologie-web-test/actions/runs/47795885298). Au premier contrôle, les deux runs sont en cours ; validation du manifeste/médias réussie dans le run Web. Aucun bilan Chromium nouveau acquis à ce stade. Diagnostic : id HTML game et état JS distinct ; lecture via stockage réel, plateau visible et exports. 22 scénarios maintenus ; validation dynamique de la correction encore nécessaire.

### Résultat final de la campagne
Run 47795885295, job 146549372146 : journal vérifié, 22 passed (18.2s), aucun échec. Run 47795885298, job 146549372639 : terminé avec succès, manifeste/médias, smoke/décodage et qualification fonctionnelle réussis. SHA de référence : 986f7d92272c723cfc402674108c57d45bb77a3d. Ne pas extrapoler aux parties complètes ni à Android ; NO GO global maintenu.

## Campagne de parties complètes — en cours de qualification
18 scénarios (six factions, trois IA, adversaires tournants, une graine par combinaison). Le joueur automatisé déploie unités/modules abordables, attaque avec les unités éligibles, utilise la défense automatique et passe les réactions ; l’IA adverse est celle du jeu. Contrôles : progression, ressources finies/non négatives, PV, fin naturelle, gagnant cohérent, erreurs JS, trace JSON. Limites : 650 actions, 120 tours et 90 s par scénario ; dépassement = échec à diagnostiquer. Cette politique n’exerce pas toutes les technologies du joueur et ne prouve pas l’équilibrage. Runs 47800825686 et 47800825718 observés en cours au SHA 0b79b242406f12d63562132921f24ae42d62e6ef. Aucun résultat nouveau confirmé à cette étape.

### Résultats vérifiés de la campagne complète — 2026-12-07
Runs 47800825686 (job 146566157359) et 47800825718 (job 146566157017) : succès. Journaux : 40 passed (1.1m) et 40 passed (1.5m), respectivement ; 2 smoke tests réussis (3.8s), 238 WebP contrôlés. SHA source 0b79b242406f12d63562132921f24ae42d62e6ef, merge de test 8d2add9 sur main 9a2f268e. Aucun échec dans ces campagnes ; aucune nouvelle exécution lancée lors de cet audit. Les runs push recherchés sur les SHA plus récents ne sont pas retournés ; ne pas assimiler ces preuves à une exécution du dernier HEAD. NO GO global maintenu.

## Matrice étendue — 2026-12-07
SHA 54c2d78b300f13be8c81947d29a6854d9e4b6e13 : 18 parties de référence conservées, 18 économiques (coût croissant), 18 technologiques (priorité aux technologies de phase principale, cibles unités valides via UI, engagement contrôlé par séquence persistée). Graines et adversaires variés ; les réactions restent passées, les cibles base ne sont pas exercées explicitement. Les traces comptent les actions technologiques, sans garantir chaque effet ni l'équilibrage. 76 tests attendus, runs [47812940981](https://github.com/draconm01/technologie-web-test/actions/runs/47812940981) et [47812940974](https://github.com/draconm01/technologie-web-test/actions/runs/47812940974) observés en cours. Aucun résultat nouveau acquis à ce contrôle.

## Audit de reprise — 2026-12-07 (matrice étendue)
Résultats vérifiés : SHA source 54c2d78b300f13be8c81947d29a6854d9e4b6e13, merge de test 470abe6. Runs 47812940981 (job 146607771723) et 47812940974 (job 146607771837) : 74 réussis, 2 échoués, respectivement 2,9 et 2,5 min ; smoke 2/2. Échecs : nexus vs synode / discovery / seed 20263212 et spectre vs nyx / strategic / seed 20263310, profil technology. Erreur commune : Valid technology target did not commit. Cause non confirmée ; aucune nouvelle exécution. NO GO.

## Confirmation sur le dernier état audité — 2026-12-07
SHA source `8b85cb551d08013d042025c70556222d7a09b811`, merge de test `9f820e3` sur `main` `9a2f268e`. Runs terminés : [qualification fonctionnelle 47814343800](https://github.com/draconm01/technologie-web-test/actions/runs/47814343800) et [validation Web 47814343841](https://github.com/draconm01/technologie-web-test/actions/runs/47814343841). Bilan : **74 réussis, 2 échoués** dans chaque campagne (3,6 min et 2,8 min). Le run Web confirme 2/2 smoke (2,9 s) et 238 WebP contrôlés.

Mêmes scénarios déterministes : Nexus/Synode (Découverte, graine `20263212`) et Spectre/Nyx (Stratégique, graine `20263310`). Message commun : `Valid technology target did not commit`. Les deux états finaux remontés sont en phase `reaction` au tour 5. Le pilote lit le compteur persisté immédiatement après le clic sur la cible ; le résultat à ce point ne démontre ni l’absence d’effet ni un bug moteur. Aucun nouveau test lancé pour cet audit. **NO GO.**

## Diagnostic local ciblé — 2026-12-07
SHA de départ `3375c0ea31a12258b552053556d12a0587f70b2e`, Node.js 24.22.3, Playwright 1.65.1, Chromium 158.0.8127.0 (binaire externe à la distribution Playwright). Commande : `playwright test -c local.functional.cjs --workers=1 --grep '20263212|20263310'`, configuration d’origine avec seul le chemin Chromium adapté. Sur le jeu non modifié : **0/2** ; les deux erreurs initiales sont reproduites.

Sonde temporaire en lecture seule et clic Playwright réel : dans les deux cas, le jeu accepte la technologie ciblée et l’IA ajoute un contre. L’état en mémoire passe à `reaction/player_main` (séquences 1→3 et 2→4), mais après deux images l’état sauvegardé est encore en `main1` et le bouton de résolution n’est pas visible. Le chemin `chooseUnit` ne rafraîchit pas l’interface après cette transition ; le rafraîchissement est aussi le point de sauvegarde. Ce n’est pas un rejet de cible ni une assertion à assouplir.

Preuve locale : ajouter le rafraîchissement uniquement si le ciblage réussi ouvre une nouvelle réaction rend les **2/2 tests d’origine** verts (13,9 s). Aucun changement du code du jeu n’est publié ; la matrice complète, les smoke et un test dédié du bouton/sauvegarde restent à exécuter sur la correction approuvée. Aucun workflow relancé. **NO GO.**

## Correction approuvée et matrice locale — 2026-12-07
Base `a46c60376f5cf6aa3981240fe7268b4a359794b4`. Node.js 24.22.3, Playwright 1.65.1 et Chromium 158.0.8127.0. Serveur local Python sur 127.0.0.1, ports 8765 à 8767. Configurations Playwright d’origine, avec seul le chemin du binaire Chromium configuré localement.

- Avant correction : les deux scénarios renforcés échouent à l’assertion de sauvegarde après un vrai clic. Après correction : **2/2** lors de la première validation ciblée. Les assertions vérifient que le joueur a joué la carte, que la réponse de l’IA référence cette carte dans la pile sauvegardée, que le bouton de résolution est visible et que son activation vide la pile et rend la main au joueur.
- Première matrice : 75/76 ; un scénario de clic réel a expiré en phase de sélection. La cible utilise une animation continue de déplacement. Pour stabiliser le clic sans forcer le contrôle, le test désactive uniquement cette animation sur les deux scénarios ciblés. Le jeu livré conserve l’animation et le bouton est toujours cliqué réellement.
- Suite fonctionnelle locale complète (trois workers, cas parallélisés) : **76/76 tests fonctionnels** (3,3 min). Deux smoke Chromium : **2/2** (5,2 s), dont le chargement et le décodage des illustrations ; `node scripts/verify-media.cjs` valide les 238 WebP, tailles, empreintes et références HTML.
- Empreintes SHA‑256 des fichiers testés : `index.html` `8e681961cb549cf5f144a6377baadecef4bf5c7f300d13acee77f240bdd034cf` ; `tests/full-game-qualification.spec.cjs` `5b35923d36141435d4a349a2a3b351020c6f3b0b76fe83bf6df77267aa1e7add`. Vérification hors GitHub Actions. Pas de validation sur Android physique ni de qualification globale de performance.

## Reprise en cours de réaction, profil mobile émulé — 2026-12-07
Jeu du commit `f4d89050170002465f127f2742a02b3c9b15bff4` inchangé, Chromium 158.0.8127.0 / Playwright 1.65.1 avec le profil Pixel 7 (412 × 839, tactile émulé). Les deux graines `20263212` et `20263310` passent (**2/2**, 11,7 s). Cibler par tap, vérifier les deux cartes en pile, fermer complètement Chromium durant la réaction, le relancer avec le même profil persistant, ouvrir « Continuer ma partie », résoudre par tap. Dans les deux cas, la sauvegarde restaurée conserve la phase, la pile, la main et le compteur ; après résolution, retour en phase principale I, pile vide, aucune erreur JavaScript. Le pilote de préparation local neutralise uniquement l’animation continue de la cible. Ni Android natif ni appareil physique n’ont été testés. Aucun changement de code ni exécution GitHub Actions pour cette vérification.

## Compatibilité des tests historiques avec la version Web — 2026-12-07
Candidat Web servi par HTTP local : commit `a4c5147548b482a509b6630aee07b245f649a7c3`, même fichier de jeu que le correctif publié. Les suites historiques en Chromium chargent un HTML autonome dont l’empreinte est imposée, et les tests moteur utilisent un adaptateur et une copie de moteur spécifiques. Les exécuter inchangées ne vérifierait donc pas ce candidat. Les contrôles purement simulateur ne valident pas le jeu Web non plus.

Essai de transfert ciblé, sur copie locale : deux contrôles d’interface sans injection moteur, seule la navigation est redirigée vers le véritable site Web servi localement. Menu de neuf actions et conservation du thème clair et de la taille du texte après rechargement : **2/2** (4,8 s ; Chromium 158, Playwright 1.65.1). Ni code de jeu ni scripts historiques publiés. Aucun GitHub Actions. Aucun résultat extrapolé aux 664 tests historiques.

## Non-régression Web, premier lot — 2026-12-07
Base `4ebfa98518946c717d835909cc8a09f286252fa1`, HTML du jeu identique au correctif précédent (blob `f14357f2cf0f43b419a948c949002fddcfcf2cd6`). Chromium 158.0.8127.0 / Playwright 1.65.1 ; serveur HTTP local. **6/6 contrôles ciblés** (21,6 s) ; **80/80** fonctionnels sur la campagne complète (3,8 min).

- Deux contrôles d’interface réécrits pour servir directement l’application Web : menu et persistance thème/taille du texte.
- Deux nouveaux cas avec sauvegarde synthétique de départ et actions d’interface réelles : bouclier à 1 énergie, qui absorbe 3 dégâts sur une attaque de 4 ; et bouclier non sélectionnable à 0 énergie, qui ne réduit pas les dégâts. La sauvegarde est préparée par le test, pas par l’utilisateur.
- Cas existant de ciblage Nexus renforcé : clic sur une unité adverse invalide, message de refus et aucune carte, énergie ou entrée de pile consommée ; ensuite ciblage valide et résolution du contre. Le scénario de contre Spectre reste vérifié.

Les 664 scénarios historiques constituent un inventaire de référence : 2 parcours d’interface, 50 cas avancés, 18 tactiques, 36 de décisions à information cachée et 558 de parité/audit/différentiel. Les deux parcours ont un équivalent directement vérifié sur le Web. Les nouveaux cas de réaction couvrent des comportements issus de la référence, mais ne sont pas un transfert à l’identique des tests historiques. Aucun workflow lancé ni modification du jeu.

## Adaptation aux navigateurs mobile et PC — 2026-12-07
Jeu testé : `5004b170665734bc3a37af5a66ce6e738ae38a78`, HTML inchangé (blob `f14357f2cf0f43b419a948c949002fddcfcf2cd6`). Chromium 158, Playwright 1.65.1 ; contexte mobile et tactile émulé pour les quatre formats mobiles, souris et validation par Entrée sur PC. Formats : 320×720, 360×800, 412×839, 844×390 paysage, 1280×800 et 1920×1080.

**6/6 tests responsive réussis** (11,6 s) via la configuration fonctionnelle, avec un serveur HTTP local et le seul chemin de Chromium ajouté à cette configuration pour l’environnement local. Pour chaque format : accueil, réglages (thème clair et texte très grand), sélection Nexus et lancement, visibilité de la main, accès au combat et retour, retour à l’accueil puis reprise. Largeur de la page égale à la fenêtre dans chacun des 36 relevés ; aucune erreur JavaScript. L’intégration recense désormais 86 scénarios dans la suite fonctionnelle ; cette exécution n’a relancé que les six nouveaux, séparément des 80/80 précédents. Pas d’essai sur appareil physique ni de validation Safari/Firefox.

## Fonds de faction sombres : diagnostic et correction — 2026-12-07
Base `3743445ba67ccec2a2bb006fa0f2635fa169d1ed`, candidat HTML SHA-256 `68240ef58728aebd28fce0d8aa4e3b1977fab7e385d295a5274736e705ad9d90`. Les fichiers public et QA avant correction avaient le même bloc CSS. En sombre, trois écrans utilisaient un dégradé uniforme au repos ; le Guide gardait six fonds distincts. Correction limitée au bloc CSS, HTML hors styles et JavaScript identiques.

Avant : 2 échecs sombres et 2 réussites claires ; après : **4/4** en Chromium (9,5 s), avec les six factions, sur mobile émulé et PC. Comparaison avant/après des styles calculés sur les quatre écrans et les deux formats : Guide et clair identiques ; sur les trois écrans sombres, seuls les fonds changent parmi les propriétés comparées (couleur du texte, dimensions, rayons, bordures, contours, ombres et filtre inchangés). Les 238 médias passent le contrôle d’intégrité ; les deux smoke Chromium (accueil et décodage des illustrations) passent également en 9,3 s. Suite fonctionnelle complète : **90/90** (4,3 min), Chromium 158.0.8127.0 / Playwright 1.65.1, serveur local, trois workers. Pas de GitHub Actions ni de fusion.

## Non-régression Web, deuxième lot — 2026-12-07
Base `98568c51c9e71ca7ef9bfaa3dac596e63a2d44e8`, HTML du jeu inchangé (blob `d04adbcf64a1779d8033b7de36de45e48b4d0e8b`). Chromium 158.0.8127.0 / Playwright 1.65.1 ; serveur local, trois workers sur la campagne complète. Lot de sept tests Web : **7/7** (10,9 s). Campagne fonctionnelle entière : **93/93** (3,9 min).

Trois nouveaux cas avec sauvegarde de départ synthétique et commandes réelles de l’interface :
- Le joueur contre le contre adverse. L’effet original se résout une seule fois (+3 ATQ), la pile se vide et le coût n’est payé qu’une fois.
- La cible du renforcement n’existe plus au début de la résolution. Aucun effet sur l’unité restée en jeu, aucun remboursement d’énergie, message de cible disparue.
- Le bouclier de phase absorbe une attaque directe de trois dégâts ; les PV restent identiques et le bouclier ne se reporte pas après le combat.

Ce sont des cas Web nouveaux inspirés des anciens scénarios, pas une exécution de la suite historique. Aucun fichier du jeu, workflow ni branche principale modifié.

## Historique : ajout des trois cas avancés (avant les campagnes suivantes) — 2026-12-07
Commit `6c5de939e9bf8a4d5dea3beaca42d930b9cf4b0a` : trois scénarios supplémentaires du bouclier Web pour des attaques de 1, 2 et 5 dégâts, avec clics réels et vérification de l'énergie, de la main, de la pile, des PV et de l'absence d'erreur JS. Le total attendu passe de 93 à **96 tests fonctionnels**, sous réserve de collecte Playwright. **Aucune exécution Chromium ni preuve de réussite pour ces trois nouveaux cas** à cette étape. Les 664 tests historiques restent un inventaire distinct ; ne pas annoncer leur transfert complet. Verdict global : NO GO.

## Reprise vérifiée : trois cas limites du bouclier — 2026-12-07
SHA source QA `7da7b7e2bc9f2c4de9a287452e8b5431f9fd0181`. [Campagne fonctionnelle 47836996585](https://github.com/draconm01/technologie-web-test/actions/runs/47836996585) : **93 réussites, 3 échecs sur 96** (4,0 min). [Campagne Web 47836996548](https://github.com/draconm01/technologie-web-test/actions/runs/47836996548) : même bilan (3,2 min) ; contrôle médias et smoke Chromium réussis. Les deux campagnes sont antérieures à cet audit ; aucune relance.

Les trois nouveaux tests (attaques de 1, 2 et 5) franchissent les assertions de paiement initial, retrait de la carte, pile, PV et disparition du bouclier. Tous échouent à la ligne 183 sur `after.p.gold === staged.p.gold` : 2 au lieu de 0. Le contrôle final des erreurs JS, placé après cette assertion, n'a pas été atteint dans ces trois tests. Le résultat ne permet pas de trancher entre gain de début de tour et effet indésirable. **NO GO**, aucun changement du jeu.

## Bouclier après le combat adverse : contrôle d’énergie corrigé — 2026-12-07
Les trois écarts sur des attaques de 1, 2 et 5 ont été reproduits sur `458bd1e` (0/3 avec les assertions d’origine). La carte est débitée une seule fois (1 → 0). La résolution du combat adverse enchaîne avec le début du tour du joueur : le compteur de tours du joueur avance de 1, la capacité passe de 1 à 2 et la réserve se recharge à 2. Les dégâts reçus sont respectivement 0, 0 et 2. Le test vérifie séparément le coût, le début de tour et la recharge, en conservant les contrôles de dégâts, de pile, de fin du bouclier et d’erreurs JavaScript. Le jeu reste inchangé.

Candidat : base `458bd1e432a58483815f0534b0057ad4616e0ccc`, seul `tests/web-regressions.spec.cjs` modifié (SHA-256 `0b5d19808fda045525e0fbf77ad2a1cf44f4f1fb732e3f0cd388efb2f88725c8`). Jeu inchangé (SHA-256 `68240ef58728aebd28fce0d8aa4e3b1977fab7e385d295a5274736e705ad9d90`). Node 24.22.3, Playwright 1.65.1, Chromium 158.0.8127.0, serveur HTTP local. Configurations Playwright du dépôt avec ajout local du chemin du navigateur et rapporteur `line`.

- `playwright test -c local.functional.cjs --workers=1 --grep 'shield absorbs at most'` : **3/3** (6,6 s).
- `playwright test -c local.functional.cjs --workers=3 --fully-parallel` : **96/96** (3,7 min).
- `playwright test -c local.smoke.cjs --workers=1` : **2/2** (6,2 s) ; `node scripts/verify-media.cjs` : **238 WebP**.

Aucun workflow relancé ; pas d’Android physique ni de validation globale des performances ou des 664 cas historiques. **NO GO global maintenu.**

## Contre simple : sort de l’unité ciblée — 2026-12-07
Deux cas via l’interface Web, à partir de sauvegardes synthétiques : une technologie létale est déjà en pile et vise une unité adverse intacte. Avec un contre en pile, l’unité reste intacte ; sans contre, elle est éliminée. Dans les deux cas, la pile se vide, le jeu revient en phase principale, les soldes d’énergie ne changent pas après résolution et aucune erreur JavaScript ne remonte.

Candidat local : base `b1d115a7484862cd539a5f78570223a208212eaf`, seul `tests/web-regressions.spec.cjs` modifié (SHA-256 `682fae03f7bfcae0a609abc681fc8bb16080715ea539551eac38a49bf597cd34`). Même HTML de jeu (blob `d04adbcf64a1779d8033b7de36de45e48b4d0e8b`). Node 24.22.3, Playwright 1.65.1 et Chromium 158.0.8127.0 ; serveur HTTP local. Seuls le chemin du binaire Chromium et le rapporteur sont adaptés dans les copies locales des configurations.

- `playwright test -c local.functional.cjs --workers=1 --grep 'a lethal technology'` : **2/2** (5,4 s).
- `playwright test -c local.functional.cjs --workers=3 --fully-parallel` : **98/98** (3,4 min).
- `playwright test -c local.smoke.cjs --workers=1` : **2/2** (4,7 s) ; `node scripts/verify-media.cjs` : **238 WebP**.

Le témoin sans contre vérifie que l’effet est effectivement létal. La sauvegarde prépare le contre ; sa sélection par l’IA n’est pas évaluée dans ces deux tests. Aucun résultat n’est extrapolé aux 664 historiques. **NO GO global maintenu.**

## Fin de tour et énergie du second joueur — 2026-12-07
Quatre cas via les commandes de fin de tour et leur confirmation, à partir de sauvegardes synthétiques :

- Une unité survivante perd son bonus d’attaque (+3) et son dégât temporaire dès le passage en défense ; elle reste épuisée et le prochain tour du joueur n’a pas encore commencé.
- Le premier tour du second joueur donne 2 points pour une capacité permanente de 1.
- Avec 1 point restant après le premier tour, le second donne 3 points pour une capacité de 2 ; le troisième reste à 3 pour une capacité de 3.
- Avec un solde nul, le second ne donne que 2 points pour une capacité de 2 ; le troisième reste à 3. La pioche reste réactive dans les cas d’énergie pour que l’IA ne dépense pas le montant contrôlé.

Base `0ee5628821cd394aef82d81ee3db4729dfd7a688`. Seul fichier de test modifié : `tests/web-regressions.spec.cjs` (SHA-256 `66c014dbc0cac52c75757e9a94e97710b4743046033089d9837abb99fa8a62a5`). HTML de jeu inchangé (blob `d04adbcf64a1779d8033b7de36de45e48b4d0e8b`). Node 24.22.3, Playwright 1.65.1 et Chromium 158.0.8127.0 ; serveur HTTP local. Seuls le chemin du binaire Chromium et le rapporteur sont adaptés dans les copies locales des configurations.

- `playwright test -c local.functional.cjs --workers=2 --fully-parallel --grep 'turn cleanup|second-seat energy'` : **4/4** (13,7 s).
- Une campagne complète, `playwright test -c local.functional.cjs --workers=3 --fully-parallel` : **102/102** (4,0 min).
- `playwright test -c local.smoke.cjs --workers=1` : **2/2** (4,3 s) ; `node scripts/verify-media.cjs` : **238 WebP**.

Aucune relance GitHub Actions, aucun essai Android physique. Ces scénarios ciblent les invariants Web ; ils ne requalifient pas les 664 tests historiques. **NO GO global maintenu.**

## Vérification de reprise — 2026-12-07
SHA QA vérifié : `1f0f01411ff789078adb7e552d47b423c5553279`. Le blob Git du test publié (`8f81247937f0d1a02fba824432ad44e9719af5dd`) correspond au fichier validé dans la campagne locale ci-dessus. L’HTML et les médias du candidat sont inchangés depuis ce lot. **102/102 fonctionnels, 2/2 smoke et 238 WebP** restent les dernières preuves locales ; aucune réexécution durant cette reprise, aucune campagne Actions sur ce SHA. La qualification globale reste ouverte ; les 664 cas historiques ne sont pas déclarés validés sur le Web.

## Cible disparue pendant la résolution — 2026-12-07
Base QA `92c9e885bb3649c491be35465d6e7a31afcfeba5`. Tests sur l’application Web réelle servie en HTTP local : sauvegarde synthétique contenant une cible présente, une autre unité témoin, deux technologies en pile et les soldes déjà débités. La résolution est déclenchée par le bouton de l’interface. Les deux ordres de résolution confirment qu’un effet élimine l’unité et que l’autre signale la cible disparue. Le témoin à 7 PV survit et reçoit les 6 dégâts cumulés. Dans les trois cas, l’autre unité, les mains, les réserves d’énergie et les PV des bases sont inchangés ; pile vide, retour en phase principale, aucune erreur JavaScript. Le paiement initial n’est pas reproduit dans ce scénario, seule l’absence de remboursement est vérifiée par le solde de départ.

Chromium 158.0.8127.0 / Playwright 1.65.1 / Node 24.22.3. `playwright test -c local.functional.cjs --workers=2 --fully-parallel --grep 'shared-target resolution|technology with a missing target'` : **4/4 ciblés (9,5 s)**, dont les trois nouveaux. `--list` recense **105 tests** ; aucun résultat n’est extrapolé au reste. SHA-256 du test `a9a0a282df50bc2fe7682b7711c6e3010de73149ad42a9d7f404462e08c9d9b1`. Jeu inchangé. Pas de smoke, de campagne complète ni de GitHub Actions à cette étape. **NO GO global maintenu.**

## Lots Web : réactions, reprise portable et ergonomie — 2026-12-07
Base QA `56c4124bd615dd907c7081fb57151250c2b762ed`. Chromium 158.0.8127.0 / Playwright 1.65.1 / Node 24.22.3, serveur HTTP local. Candidat modifié uniquement dans deux fichiers de tests : `tests/web-regressions.spec.cjs` (SHA-256 `66df13c4b87ca5a1c9db4991e66ed842cdd7cbbfe7e36a00d04d5fa6d222f54a`) et `tests/responsive-qualification.spec.cjs` (SHA-256 `facf8b8a883d2a83f82c55e12fc4c415e20ad87973543368f3d5d29fdb3a17cf`). Aucun accès au moteur privé durant les scénarios : les états de départ sont des sauvegardes synthétiques, les actions passent par l’interface.

- **Bouclier après un contre, joueur (3)** : accepté et débité une fois en défense, indisponible si le contre utilise la dernière énergie, refusé hors combat sans consommation même si abordable.
- **Bouclier après un contre, IA (5)** : décision du vrai jeu après le contre du joueur, sans préinsérer le bouclier. À 4 dégâts directs et 1 énergie, les trois niveaux (Découverte, Stratégique, Expert) le jouent. Les deux témoins Expert (0 énergie, ou attaque de 1 dégât contre une base intacte) ne le jouent pas. Vérification du paiement, des dégâts et du vidage de la pile.
- **Reprise portable (1)** : exporter pendant une réaction, importer dans un contexte vierge, reprendre et résoudre la même pile avec le coût déjà débité et l’effet appliqué une fois. La sauvegarde synthétique utilise des unités autorisées par le format d’import.
- **Ergonomie (2)** : rotation portrait-paysage-portrait pendant une réaction (aucune perte de pile ni débordement constaté, reprise tactile) et parcours d’accueil, nouvelle partie, combat, retour et reprise par Tab/Entrée sans clic ni focus forcé.

`playwright test -c local.functional.cjs --workers=3 --fully-parallel --grep 'shield after counter|portable reaction|mobile rotation|desktop keyboard'` : **11/11 (16,0 s)** sur le candidat final du groupe. Les deux premiers échecs de préparation étaient un sélecteur d’accueil et une unité synthétique non autorisée à l’import, corrigés uniquement dans les tests. `--list` : **116 tests dans 5 fichiers**, pas de résultat global nouveau.

### Premiers relevés de performance, non qualifiants
Cinq contextes neufs par format sur Chromium local, sans bridage réseau ni CPU configuré ; chronométrage côté pilote de la navigation à l’apparition du bouton Nouvelle partie et du clic sur Commencer à l’affichage de la première carte. Médiane (min–max) : PC 1280 × 800, **346 ms (253–396)** / **191 ms (148–281)** ; mobile émulé 412 × 839, **253 ms (231–271)** / **118 ms (108–130)**. Les mesures ne représentent ni un téléphone réel ni un site servi sur Internet ; elles ne vérifient pas les performances sur un plateau très chargé.

### Autres moteurs et limites
WebKit 27.2 (Playwright sous Linux) : **4/4 ciblés (38,1 s)** sur le parcours mobile portrait, le clavier PC, l’import portable et la rotation. Les dépendances manquantes ont été chargées dans un dossier de travail local, sans changement du dépôt. Ce moteur n’est pas Safari sur un iPhone réel. Firefox 159.0 : **3 essais bloqués avant le jeu**, le navigateur refusant d’ouvrir son dossier de profil, y compris avec un chemin de profil dédié. Aucun résultat de jeu sous Firefox à cette étape ; voir la reprise ciblée ci-dessous.

Pas de campagne complète, ni de smoke ou de contrôle intégral des médias, ni de GitHub Actions, ni d’Android physique. **NO GO global maintenu.**

## Firefox : reprise des contrôles ciblés — 2026-12-07
Candidat exact : `67bc159b8af573dab25d761427a1f3f4a172cd39`. Firefox 159.0 / Playwright 1.65.1 / Node 24.22.3 sous Linux, via HTTP local. Le blocage « Could not find profile folder » n’est plus observé quand `HOME`, `XDG_CONFIG_HOME`, `XDG_DATA_HOME`, `XDG_CACHE_HOME` et `TMPDIR` pointent vers des dossiers dédiés accessibles en écriture. Configuration locale : seuls le projet navigateur (Firefox) et le rapporteur sont changés ; aucune extension, aucun réglage de sécurité désactivé et aucun profil existant réutilisé.

`playwright test -c local.firefox.cjs --workers=2 --fully-parallel --grep 'desktop keyboard|portable reaction|laptop 1280x800|desktop 1920x1080|shared-target resolution|AI shield after counter: expert$'` : **8/8 réussis (18,0 s)**. Parcours principal sur PC 1280 × 800 et 1920 × 1080 (pas de défilement horizontal au niveau de la page), clavier seul, import portable d’une réaction dans un contexte vierge, trois cas de résolution d’une cible commune et un bouclier choisi par l’IA Expert après un contre. Résultats ciblés uniquement : ni Firefox pour Android ni campagne complète n’ont été exécutés. HTML, médias, tests et workflows inchangés. **NO GO global maintenu.**

## Firefox pour Android : essai bloqué avant le jeu — 2026-12-07
Candidat exact : `95e24003f68dd514211fd5851ddb8a1da17e0096` (HTML SHA-256 `68240ef58728aebd28fce0d8aa4e3b1977fab7e385d295a5274736e705ad9d90`). APK Firefox 159.0.1 x86_64 récupérée depuis Mozilla. Android 11 (API 30) préparé sur l’émulateur officiel ; l’environnement ne dispose pas d’accélération de virtualisation et la première tentative en émulation logicielle n’a pas atteint la fin du démarrage. Au redémarrage, la liaison de débogage et le gestionnaire de paquets ont répondu, mais l’installation a été refusée car le service système `settings` n’était pas prêt. **Aucun test du jeu n’a été exécuté dans Firefox pour Android.** Cela ne constitue pas un échec fonctionnel du jeu. Refaire sur un émulateur accéléré ou un appareil Android connecté. Les 8/8 sous Firefox PC restent une preuve distincte. Aucune campagne complète, publication du jeu ni modification de `main`.

## Affichage Firefox en largeurs mobile et PC — 2026-12-07
Base QA `b9ec08a84aae0da03c636ff64ced3bf528a95f00`. Firefox 159.0 PC, Playwright 1.65.1 / Node 24.22.3 en HTTP local. `QA_VIEWPORT_ONLY=1 playwright test -c local.firefox.cjs --workers=3 --fully-parallel --grep 'essential navigation has no horizontal page overflow|faction backgrounds remain distinct|desktop keyboard|a dense reaction'` : **13/13 ciblés (24,7 s)**. `QA_VIEWPORT_ONLY=1` conserve les dimensions des profils mais remplace le contexte et les gestes tactiles par un navigateur de bureau. Ce ne sont pas des essais Firefox Android.

- **6 formats** : 320 × 720, 360 × 800, 412 × 839, 844 × 390, 1280 × 800, 1920 × 1080. Accueil, réglages en grands caractères, choix de faction, plateau, combat et reprise ; aucun débordement horizontal de la page sur les 36 relevés.
- **4 cas de thème** : fonds distincts pour les six factions, sur les quatre écrans de sélection/consultation, en clair et sombre, à 412 et 1280 px. Un parcours séparé au clavier sur PC réussit.
- **2 cas d’écran chargé** : 8 unités de chaque côté, 10 cartes et 3 technologies en pile, en très grands caractères. À 320 px, passage à 844 × 390 puis retour, sans perte de pile ni débordement ; témoin PC à 1280 × 800. Résolution à la souris, retour à la phase d’origine, les trois effets s’appliquent aux trois unités attendues.

Sous Chromium 158, sans l’option `QA_VIEWPORT_ONLY`, **4/4 ciblés (6,7 s)** : parcours compact tactile, thème sombre tactile et deux cas de plateau chargé à la souris. **118 tests recensés** avec `--list`, non exécutés ensemble. HTML SHA-256 inchangé : `68240ef58728aebd28fce0d8aa4e3b1977fab7e385d295a5274736e705ad9d90`. Aucun essai Firefox Android, aucune campagne complète ni GitHub Actions. **NO GO global maintenu.**

## Bilan de la campagne finale locale — 2026-12-07
Base QA `9f5476bf81acd755dc255e622d1357d03795efd2`. Jeu intact. Nouveau fichier de tests Web : `tests/web-regressions.spec.cjs` (SHA-256 `beadc559411d9d76e4f0348361317872a073d9c57a0395579a403584690cb9e3`). Générateur : `scripts/prepare-historical-web-checks.cjs` (SHA-256 `5c06ecc1352378b5362b8b46d4f0a3c672a0d17937f241f9d9be7aea804eb8e2`). Chromium 158.0.8127.0 / Playwright 1.65.1 / Node 24.22.3, HTTP local. Après les vérifications ciblées, un seul lancement combiné de 793 cas, plus le contrôle médias : **127/127** fonctionnels Web, **2/2** smoke, **664/664** historiques adaptés, **238 WebP**. Durée totale Playwright : 6 min 10 s.

Neuf nouveaux tests d’interface comparent deux états qui ne diffèrent que par l’identité des cartes cachées du joueur, sans modifier la taille de sa main, la taille du paquet ni le plateau visible. Pour Découverte, Stratégique et Expert, vérifier trois décisions observées : déploiement et attaque de l’IA, attribution d’un blocage et réponse de contre. Les neuf cas ciblés ont réussi en 16,3 s. Ils complètent la matrice historique mais n’en reproduisent pas les six factions ni les deux sièges en interface.

Périmètre historique : 2 parcours à l’URL Web réelle, 600 comparaisons du moteur Web instrumenté dans Chromium, et 62 cas en exécution isolée du moteur ou de son pilote. Le jeu public n’est pas modifié : le pont de test, rendu neutralisé pour ces comparaisons, n’est injecté qu’en copie de test. L’oracle indépendant est l’extraction historique épinglée, pas un second jeu de résultats produit par le candidat. Les 18 départs et 18 duels du pilote correspondaient ; le catalogue dénombre 116 identifiants dans chaque moteur, sans différence sur les attributs métier comparés. Les 132 états associés aux 24 cas avancés et 108 différentiels ne sont pas textuellement identiques dans leur journal. Les assertions portent toujours sur l’état complet, avec une normalisation limitée aux espaces, à deux séparateurs et au signe de présentation du débit ; aucun extra ni statistique n’est masqué.

Échantillon local Chromium 158, 7 contextes neufs par profil. Médianes (min–max), en ms : PC 1280 × 800, accueil **272 (243–563)**, première carte **185 (154–346)**, résolution sur plateau chargé **97 (83–107)** ; format tactile émulé 320 × 720, **268 (205–321)**, **149 (123–210)**, **88 (74–104)**. Les mesures incluent l’interaction Playwright et l’attente de visibilité de l’élément. Aucun débit Internet, Android physique ni objectif de performance contractuel n’est représenté.

Le générateur `scripts/prepare-historical-web-checks.cjs` vérifie 18 empreintes Git des entrées historiques et exige un dossier de sortie neuf hors du dépôt Web. Utiliser `node scripts/prepare-historical-web-checks.cjs <dossier-prive-tests-active> <dossier-temporaire-hors-depot>`. Avec Playwright 1.65.1 et Chromium 158.0.8127.0, servir la racine Web en HTTP local à l’URL `QA_BASE_URL` (par défaut `http://127.0.0.1:8765/`), pointer le projet historique Chromium sur le dossier généré et ajouter les dépendances Playwright du dépôt Web à la résolution de modules (par exemple `NODE_PATH`). La campagne locale a agrégé les configurations Web fonctionnelle et smoke et le projet historique, avec 4 workers sans nouvelle tentative. Aucun fichier historique n’est inclus dans le dépôt Web.

Aucun échec, test ignoré ou réessai dans la campagne finale. Le journal historique n’est pas garanti à l’identique ; la normalisation est uniquement dans le test. La mise en ligne et une validation sur appareil réel restent des décisions séparées.

Pas de GitHub Actions, de modification du jeu, de déploiement ni de fusion vers `main`.
