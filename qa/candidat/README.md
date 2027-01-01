# Recettes et inventaire actualisés — 01/01/2027

Les tests ciblés audio, animations et cartes figurent dans la rubrique séparée du catalogue. 9/9 groupes audio sur l'HTML final et 10/10 catalogue ; preuve [QA_V25_AUDIO_FINAL_20270101.json](QA_V25_AUDIO_FINAL_20270101.json), [QA_V25_CATALOGUE_CONSOLIDATION_20270101.json](QA_V25_CATALOGUE_CONSOLIDATION_20270101.json). La suite de présentation est maintenue et la campagne historique de 820 IDs reste distincte. Firefox uniquement.

---

# Recettes du complement V25 du 01/01/2027
Firefox exclusivement. La suite de presentation inclut maintenant le test d'animations tactiques, le test audio (9 groupes : 47 decodages, 10 boucles, mixage, exclusivite, alertes et factions) et le test compact / surbrillance (6 groupes : 5 solo et 1 multijoueur reel sur Worker local). Les commandes autonomes : node qa/candidat/test_v25_audio.cjs ; node qa/candidat/test_v25_tactical_fx.cjs ; node qa/candidat/test_v25_card_highlight.cjs. QA_REPORT_DIR doit etre un repertoire existant ; QA_SCOPE=all et ONLINE_BASE=adresse loopback du Worker local pour les recettes reelles en ligne. Aucun Worker de production. Historique date et limites : ../../QA_V25_PUBLICATION_20270101.md.
---
# Recette identité sonore — 31/12/2026

Firefox exclusif, candidat local. `node qa/candidat/test_v25_audio.cjs` (8 groupes ; QA_REPORT_DIR et PLAYWRIGHT_CORE_PATH facultatifs), puis `test_v25_tactical_fx.cjs` (QA_SCOPE=all, ONLINE_BASE=Worker local). Voir [rapport audio](../../QA_V25_AUDIO_20261231.md). Tests anciens de réglages maintenus ; pas de nouvelle qualification globale.

---

# Recette animations tactiques — candidat privé du 31/12/2026

Recette Firefox locale : test_v25_tactical_fx.cjs (QA_SCOPE=solo, online ou all ; ONLINE_BASE en loopback pour online). Régression : test_v25_scroll_flight.cjs et test_v25_turn_draw.cjs. Voir QA_V25_ANIMATIONS_20261231.md à la racine, preuves et résumé de régression dans ce dossier. 27 groupes ciblés, pas de qualification globale.

---

# Recettes du complément V25 post-lot 47

Firefox uniquement. Voir [rapport de livraison](../../QA_V25_POST47_20261231.md) et [résultats des descriptions](QA_V25_POST47_DESCRIPTIONS.json). Recettes locales : test_v25_lot48_bandeau_desktop.cjs et test_v25_badges_capacites.cjs. Pas de nouvelle campagne lors de la publication exceptionnelle ; la référence complète demeure le lot 47 R2.

---

# Recettes complémentaires - Firefox exclusivement, V25 lot 47 R2 (31 décembre 2026)

Plan consolidé : `node scripts/final-qualification-plan.cjs --list` depuis la racine (27 étapes/lots, inventaire uniquement). Qualification V25 lot 47 R2 : 820/820 identifiants, 818 oracles, 11 compléments de présentation, 60/60 comparaisons terrain, catalogue 10/10 ; voir [qualification V25](../../QA_V25_LOT47_QUALIFICATION.md), [rapport général](../../TEST_REPORT.md) et [index des preuves](../../QA_V25_LOT47_EVIDENCE.json). Conserver les sources privées et rapports bruts hors dépôt. Les commandes Firefox ci-dessous restent applicables ; les résultats V21/V23 cités sont datés et historiques ; les commandes Chromium archivées ne sont pas applicables.

## Archive - recettes V23 (29 décembre 2026)

Recettes complémentaires - Firefox exclusivement V23 (29 décembre 2026)

---

# Recettes complémentaires — Firefox exclusivement (V21)

Les commandes ci-dessous sont les recettes actuelles. Les anciennes commandes Chrome sont une archive, à ne pas relancer. Node 22+, Playwright avec Firefox installé localement (`npx playwright install firefox`), `PLAYWRIGHT_CORE_PATH` si module non résolu, `QA_BASE_URL` pointant vers le candidat exact servi sur loopback. Worker réel local isolé sur 127.0.0.1:8787 pour les parcours en ligne uniquement ; jamais l'environnement de production. Rapports en dehors du dépôt, HTML exact via QA_HTML/QA_EXPECTED_SHA256 pour la matrice immersion.

- `test_interface_contract.cjs`, `test_all_pages_controls.cjs`, `audit_tutoriels.cjs`, `test_tuto2.cjs`, `test-tutoriels-position.cjs`, `test-tutoriels-sortie.cjs` : exécuter avec Node ; profils et assertions V21 conservés.
- `test_plein_ecran_solo.cjs` : matrice 18 cas, 9 insets zéro et 9 simulation mémoire 24 px. Pas d'API CDP native Firefox ; ancienne recette Chromium gardée dans l'historique Git, pas rejouée. `QA_REPORT_DIR` dossier existant facultatif (sinon temporaire).
- `test_design_immersion.cjs` : contrôle de présentation et journal. Tests E2E `online-worker/test/ui.e2e.cjs`, `phase_cd.e2e.cjs` Firefox.
- Installer et exécuter les suites Web historiques selon ../../QA_HISTORICAL_820.md, les suites thèmes selon ../../QA_THEME_QUALIFICATION.md. Les deux configs `v17-interaction.config.cjs` et `v18-visual.config.cjs` sont distinctes du registre, Firefox uniquement. Ne pas relancer les lots acquis sans motif.

Les résultats V21, limites et portée figurent dans ../../TEST_REPORT.md. Aucun rapport bruts ni source privée dans ce dépôt.


---

## Archive documentaire — état antérieur (non applicable à V21)

# Recettes complémentaires TECHNOLOGIE (hors catalogue officiel)

> **P1 V13 (27 décembre 2026).** Les tests et résultats décrits ci-dessous restent historiques et associés à leur build de référence. Consultez le [bilan V13](../../TEST_REPORT.md) pour les seuls contrôles exécutés sur cette version. Les huit parties moteur et le flux de base ont été rejoués, mais pas la suite complète ni les parcours WebSocket/Worker réel. Le catalogue embarqué est préservé ; l’adaptation des tests à l’immersion proportionnelle, au Journal, aux bases et aux nouveaux libellés reste à faire lors d’une qualification autorisée.


Ces scripts sont les recettes de qualification complémentaires utilisées pour valider les fonctionnalités, les pages, les boutons et les champs du jeu. Ils complètent la suite officielle `tests/*.spec.cjs` (127 tests + smoke) sans modifier le catalogue embarqué dans l'application (160 tests / 37 fichiers).

## Prérequis

- Node.js 22 ou plus récent (fetch et WebSocket globaux pour les tests Worker).
- Google Chrome installé (par défaut `C:/Program Files/Google/Chrome/Application/chrome.exe`) ou chemin fourni via `CHROME_PATH`.
- Le module **`playwright-core`** accessible :
  - soit installé localement (`npm i playwright-core`),
  - soit via la variable `PLAYWRIGHT_CORE_PATH` pointant vers le dossier du module.
- Pour les tests navigateur : servir `index.html` (et `assets/`) localement, par exemple `http://127.0.0.1:8006/index.html`, ou pointer vers le site publié avec `QA_BASE_URL`.

```powershell
$env:PLAYWRIGHT_CORE_PATH = "C:\chemin\vers\node_modules\playwright-core"
$env:QA_BASE_URL = "https://draconm01.github.io/technologie-web-test/index.html"
```

## Tests navigateur (`qa/candidat/`)

| Script | Rôle | Résultat attendu |
|---|---|---|
| `test_interface_contract.cjs` | Contrat d'interface : tokens `--ui-*`, hiérarchie z-index, styles normalisés des champs, actions/boutons (44 px), consultation, plateau/main/modales de partie, gestion (adversaire 44 px, fichier de sauvegarde 44 px, curseurs audio 44 px) et multijoueur (case 44 px, actions unité/blocage/défi 44 px, page dédiée plein écran `#multijoueur`, en-tête 4 actions dont Règles et Cartes 44 px/10 px, API `TECHNOLOGIE_UI` (`openSettings`, `rules`, `codexOpen`, `openCardInfo`), inertie, route directe et retour navigateur, surbrillance de la faction choisie et boutons or en thème clair, ouverture/fermeture des Réglages, des Règles et de l’Encyclopédie au-dessus de la page, titres de zones d’unités masqués), noms accessibles, croix 44×44, focus visible, panneau tutoriel. 3 profils (bureau clair/sombre, mobile clair). | `3/3` profils, `561` vérifications |
| `test_all_pages_controls.cjs` | Toutes les pages, modales, boutons et champs : accueil, nouvelle partie, guide, encyclopédie, atelier des decks, sauvegardes, découverte, centre de tutoriels, règles, réglages, qualité, charte des couleurs, partie en cours, pages légales. Bureau 1366×900 et mobile 390×844. | `26/26` parcours, `662` vérifications, 0 erreur JS |
| `audit_tutoriels.cjs` | Audit géométrique des 6 tutoriels interactifs (30 parcours : 6 modules × 5 profils) : cible visible, indice, recouvrement panneau, `elementFromPoint`, clic souris réel. | `30/30` parcours, `215` étapes, 0 blocage, 0 alerte |
| `test_tuto2.cjs` | Recette ciblée du tutoriel 2 « Attaquer » (5 étapes × 5 profils) avec clics réels et progression. | `25/25` étapes |
| `test_plein_ecran_solo.cjs` | Plein écran solo mobile 800×360 (Android, tactiles) avec zones sûres émulées 24 px en haut et en bas : plein écran actif, colonne d’action à droite, carte réduite 45×70 px, bouton ⓘ discret, sélection d’une carte conservée (barre d’action dans la colonne), sortie et restauration. | `PLEIN ECRAN SOLO MOBILE OK` |

```powershell
node qa/candidat/test_interface_contract.cjs
node qa/candidat/test_all_pages_controls.cjs
node qa/candidat/audit_tutoriels.cjs
node qa/candidat/test_tuto2.cjs
node qa/candidat/test_plein_ecran_solo.cjs
```

Le contrat est décrit dans `SPEC_INTERFACE_PAGES.md` (tokens, z-index, champs, défilement, accessibilité, checklist nouvelle page).

Sorties :
- résultats JSON écrits à côté des scripts (`tests_pages_controles_resultats.json`, `audit_tutoriels_resultats.json`, `tuto2_resultats.json`) ;
- captures d'écran dans `SHOT_DIR` ou dans le dossier temporaire du système (`technologie-audit-tutoriels`, `technologie-tuto2`).

## Tests Worker et en ligne (`online-worker/test/`)

| Script | Rôle |
|---|---|
| `flow.test.cjs` | Flux moteur serveur (moteur encapsulé + contrôleur). |
| `playthrough.test.cjs` | Parties simulées de bout en bout côté serveur (8/8). |
| `ws.test.cjs` | Intégration HTTP + WebSocket d'un salon privé. |
| `lobby.test.cjs` | Lobby : file rapide, annulation, défi en ligne, défi hors ligne + reprise, tour autoritaire. |
| `ui.e2e.cjs` | Recette deux navigateurs : salon privé par code, partie (terrain et main du jeu simple), statut de tour `role=status`/`aria-live`, fiche de carte ouverte au clavier, fiche d’unité déployée (PV courants/max), clic long d’inspection sans effet de jeu, focus clavier conservé après rendu, mode plein écran partagé identique au solo (barre « Infos et outils » + « Quitter le plein écran », grille et tiroir, cartes miniatures 124×192 conservant leur design et tous leurs éléments en unités proportionnelles ; sur mobile paysage, barre d’action à droite, cartes réduites de moitié et bouton ⓘ discret en bas à droite ; fiche ouverte au-dessus, repli/rétablissement au redimensionnement, Entrée/Échap, refus explicité en portrait), attaque, reconnexion, résumé de fin (tours, dégâts, cartes, unités, attaques) conservé après reconnexion, abandon. |
| `phase_cd.e2e.cjs` | Recette deux navigateurs : partie rapide, repli IA à 30 s (option cochée/décochée), défi ouvert asynchrone. |

```powershell
cd online-worker/test
node playthrough.test.cjs
node flow.test.cjs
$env:ONLINE_BASE = "http://127.0.0.1:8787"   # ou https://technologie-online.draconm01.workers.dev
node ws.test.cjs
node lobby.test.cjs
$env:QA_BASE_URL = "https://draconm01.github.io/technologie-web-test/index.html"
node ui.e2e.cjs
node phase_cd.e2e.cjs
```

`ws.test.cjs` et `lobby.test.cjs` attendent un Worker local (`wrangler dev`, port 8787 par défaut) ou `ONLINE_BASE`. `phase_cd.e2e.cjs` attend le vrai délai serveur de repli IA (30 s par défaut ; surchargeable avec `FALLBACK_WAIT_MS`).

## Remarque

Ces recettes sont des tests de qualification complémentaires ; elles n'altèrent ni les règles du jeu, ni les sauvegardes, ni le catalogue officiel intégré. Les résultats ci-dessus correspondent au build publié `e86330cb0cea6a6aebf40a52e98bb660650070be` / HTML SHA-256 `6f7483b182763d01a7ef8e28dbdb649e1c7a998860f244a19519f91fa26e975f`.


**Préparation V22 :** suivre le plan unique `node scripts/final-qualification-plan.cjs --list` depuis la racine ; les lots complémentaires sont distincts du registre et restent séquentiels. Rapports en dossiers dédiés via QA_REPORT_DIR et SHOT_DIR, audit tutoriels incomplet/alerte éliminatoire. Voir ../../QA_PERF_01_02.md.
