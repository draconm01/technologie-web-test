## Consolidation du 01/01/2027

Jeu inchangé (HTML SHA-256 bf3e68d5dff7f381a1649a680abcc66b5b24b7f7e2a6d91d883e0ee418f479f5). Le catalogue affiche séparément les 42 groupes de recettes ciblées datées : 27 animations sur le candidat du 31/12, 9 audio et 6 cartes sur l'HTML final. Les 820 identifiants historiques demeurent rattachés au lot 47 R2. Intégrité : 238 illustrations et 47 WAV ; 10/10 tests Firefox du catalogue, audio final 9/9. Voir [rapport de consolidation](QA_V25_CONSOLIDATION_20270101.md).

---

# TECHNOLOGIE - complement V25 du 1er janvier 2027

**Reference autorisee pour main.** HTML SHA-256 bf3e68d5dff7f381a1649a680abcc66b5b24b7f7e2a6d91d883e0ee418f479f5. Animations tactiques, 47 sons originaux dont sept instrumentales de louange martiale avec violon sans orgue, mixage exclusif et correctifs de marge compact/surbrillance. Suivi automatique du bandeau Tour annule. Derniere recette du produit : 6/6 groupes Firefox sur l'HTML final, 22/22 controles unitaires de vue/plan ; 9/9 groupes audio (47/47 sons) sur l'HTML final, rejoués le 01/01/2027. Derniere qualification complete : 820/820 sur V25 lot 47 R2 du 31/12/2026, non rejouee. Voir [rapport de livraison](QA_V25_PUBLICATION_20270101.md).

---

## Archive - travaux du 31 decembre 2026
# Candidat local V25 — animations et identité sonore (31/12/2026)

**Non publié.** Candidat audio : 47 WAV originaux, moteur partagé, réglages indépendants et mixage dynamique. HTML SHA-256 `ce7cbfe9ce93dd6958940d36431fe7a2f2771720c0e4b7f61b006f0e5fff2a09`. Recette ciblée Firefox : 8/8 groupes audio et 9/9 groupes tactiques/audio, dont deux clients réels en local. Voir [rapport audio](QA_V25_AUDIO_20261231.md) et [animations](QA_V25_ANIMATIONS_20261231.md). Référence publique précédente inchangée ; 820/820 historiques du lot 47 R2, non rejoués pour ce candidat.

---

# Complément V25 — 31 décembre 2026

**Complément V25 post-lot 47 — 31/12/2026.** Diffusion sur main autorisée exceptionnellement sans nouvelle campagne à 19 h 56 CET. HTML : `41a843c9aa396ba36a55f25f806cc7976a03b3148e6a20c93ec7abfc710f572e`. Bandeau desktop lot 48 conservé, trois bases harmonisées, galerie des six bases, badges cliquables et dialogues épurés. Dernière qualification complète : V25 lot 47 R2 (820/820), non rejouée sur ce complément. [Périmètre et preuves ciblées](QA_V25_POST47_20261231.md).

---

## Référence historique V25 lot 47 R2

# Décisions — 31 décembre 2026

- **V25 lot 47 R2** : qualification Firefox complète sur l'instantané `3a1bff15…` (27/27 étapes, 820/820 identifiants, 818 oracles, 24 PASS bruts + 3 arbitrages tracés) ; diffusion sur `main` autorisée par le propriétaire le 30/12/2026 à 15 h 05 CET ; publication GitHub Pages vérifiée (HTML servi identique au blob Git). Commit produit `c3129da0ec7cf98d71f7d8a7200db7b1d4e3b63e`, tag `v25-lot47-r2`. Aucun déploiement Worker, aucun workflow de test activé, aucune modification des règles, assets ou moteur.
- **Complément documentaire et hygiène du dépôt** (commit séparé, sans changement de `index.html`, des assets, du moteur ni du Worker) : harmonisation `CHANGELOG.md`, `TEST_REPORT.md`, `SPEC_INTERFACE_PAGES.md`, `README.md`, `qa/candidat/README.md`, `online-worker/README.md`, `QA_THEME_QUALIFICATION.md`, `QA_HISTORICAL_820.md`, `CONVENTIONS.md` ; index de preuves `QA_V25_LOT47_EVIDENCE.json` ; licence « tous droits réservés » ; `.gitattributes` (LF) et `.gitignore` ; retrait du fichier IDE suivi ; suppression de la branche distante obsolète `qa/historical-820-v13-20261227` ; description et topics GitHub. Le tag `v25-lot10` n'est pas créé : l'instantané `0e513ee` du lot 10 n'appartient pas à l'historique Git public (seule son empreinte HTML est documentée).
- **Points ouverts pour le prochain lot produit** (V25-48, non inclus ici pour préserver l'empreinte `3a1bff15…`) : accessibilité de l'immersion mobile (cible ⓘ des cartes natives réduites mesurée entre 15 et 24 px, lisibilité 3,5–7,7 px), bandeau des bases non immersif desktop (192 px contre 114 px en V24), badge « Serveur en ligne » affiché sans requête de vérification. La protection clickjacking par en-têtes n'est pas disponible sur GitHub Pages (`frame-ancestors` n'est pas honoré dans une balise meta) ; toute CSP meta devra rester compatible avec les scripts inline.
- **QA-CADENCE-01** : compteur remis à 0 sur la référence V25 lot 47 R2 ; le prochain lot produit comptera 1 lot et n'exige que des tests ciblés Firefox ; campagne complète vers ~10 lots ou avant publication sur demande.

---

# Décisions — 29 décembre 2026

- Mutualisation du terrain et de ses composants entre simple/multijoueur, immersion et hors immersion : une définition commune des composants et paramètres, adaptateurs de données/commandes distincts. Aucune modification du moteur, du stockage ou du protocole serveur.
- V23 qualifiée Firefox (26 lots, 820/820 IDs), publication sur main autorisée à 09 h 53 CET et vérifiée, commit `7a43865`.
- Consolidation documentaire et catalogue autorisée à 10 h 00 CET. Conserver les preuves datées, les archives et les deux aliases ; le catalogue indique le SHA de l'exécution réellement prouvée. Aucun changement de gameplay, serveur, workflows, assets ou notice légale. Nouvelle empreinte de métadonnées testée séparément ; diffusion sur main autorisée le 29/12/2026 à 10 h 28 CET.
- Firefox uniquement, aucune GitHub Actions de test, aucune fusion/main sans accord explicite. Voir [V23](QA_V23_SHARED_INTERFACE.md) et [complément catalogue](QA_V23_CATALOGUE_CONSOLIDATION.md).

---

# Décisions — 28 décembre 2026

- Qualification navigateur TECHNOLOGIE sur Firefox exclusivement (directive propriétaire 12h23). Tests Node indépendants conservés, résultats historiques acquis conservés avec leur navigateur réel ; aucun lancement Chromium/WebKit supplémentaire.
- Réintégration du registre de 820 IDs historiques, 818 oracles distincts, adaptation des oracles obsolètes sans perdre les invariants. Deux aliases explicitement documentés. Les sources historiques privées restent hors dépôt public.
- Tests de placement de « Touchez ici » et d'adaptation des pages/éléments aux deux thèmes, qualification finale consolidée puis diffusion autorisée conditionnée à la réussite. Aucune action GitHub de test, aucune modification du Worker déployé.
- Les trois travaux post-livraison QA-PERF-01, QA-PERF-02 et QA-CATALOG-01 figurent dans NEXT_STEPS.md. Aucune optimisation prématurée ni mise à jour implicite du catalogue embarqué.


---

## Archive documentaire — état antérieur (non applicable à V21)

# Registre des décisions - état applicable au 27 décembre 2026

- 27/12 : P1 V13, améliorations d'interface solo et harmonisation des libellés, validées pour diffusion par le propriétaire. Mise à jour de main au commit produit `0a169fd2791f9a32f3e58fad66e9fbb2610bb833` ; SHA-256 HTML `9f82a92b0ca771c054b3d0f103959492223d5f3669d12f5cb6fc7e266238cba3` ; Pages natif réussi et vérifié. Dépôt privé et Worker déployé inchangés. Contrôles ciblés, aucune qualification globale revendiquée.
- 27/12 : consolidation documentaire du dépôt public autorisée uniquement ; conserver strictement les octets du produit, les preuves historiques et les workflows de tests désactivés. Le catalogue intégré ne change pas dans ce lot.


- 19/12 : livraison WEB45 locale dissociée de D02-A2 ; garanties locales standard ; migration automatique annulée.
- 19/12 : autorisation Pages natif seulement, trois workflows de tests désactivés.
- 19/12 : GO diffusion RC01, puis accueil direct et écran de chargement ; RC01-CHARGEMENT (45 cartes), publiée le 19 décembre 2026 à la même adresse. Commit produit `a2bb6bd15c9fc6034580ede00f96e5fa253b1721` ; SHA-256 du HTML `34e29415af0400321cbb453ff4cc74bc8e22980e3a13af08a3097fe598ef0136`. Ce commit désigne les octets du produit, non le dernier commit documentaire.
- 20/12 : ancienne branche publique deck-45 retirée après archivage.
- 24/12 : évolution UX/interface du produit, sans modification des règles : audio globalement muet (échantillons conservés), capacités via badges intégrés, fenêtre standard, bande de combat allégée, outils réordonnés, pastilles d'énergie, flèches de repli, textes de base sur une ligne, compteurs sous les PV, trois modes d'affichage des cartes avec marges de 12 px, multi-sélection limitée aux unités, défilement du bouton Main, et plein écran avec vrai format des cartes lorsque l'écran et le mode choisi le permettent (repli mini-cartes sinon).
- 24/12 : remplacement du libellé « INDISP. » sous les cartes de la main par un grisage partiel des cartes sans énergie suffisante (désaturation 40 % retenue après comparaison 72/60/50/40 %, luminosité 86 %, opacité 78 %, illustration 92 %, part de couleur conservée) ; cartes jouables en couleur, libellé accessible « Énergie insuffisante » conservé.
- 24/12 : version affichée **TECHNOLOGIE v4.5** (pied de page et titre de l'onglet) ; catalogue « Qualité & développement » actualisé avec les 129 tests publics (6 fichiers `.spec.cjs`, statuts de la validation publique) et recherche du catalogue réparée (`.toLowerCase()`).
- 24/12 : correction du défilement de la fenêtre « Qualité & développement » sur mobile (panneau flex en colonnes, zone `.qa-catalog-scroll` défilable, hauteur `100dvh`, marge basse de sécurité) pour atteindre le bas de la liste et le dernier test.
- 24/12 : catalogue « Qualité & développement » complété avec les **129 tests adaptés v4.5** (6 fichiers `.spec.cjs`) et les **31 nouveaux tests v4.5** de la campagne candidat (160 tests / 37 fichiers), libellé « Fichiers de tests ».
- 24/12 : livraison publique autorisée et effectuée sur `main` — dernier commit produit `ff8006d4ed3f1189b221860a1086ec45c94bdf6d`, SHA-256 du HTML publié `cb4b7b6c239c0bf6c33982b207ad3001485f46414c2e6baf9db093a821cac331`, avec les 127 tests publics adaptés WEB45 (commit `cfd4b06`). Qualification du jour : campagne ciblée 29/29, suite publique 127/127 (12,6 min), smoke 2/2, test version/catalogue 16/16, défilement Qualité 5/5, médias 238/238, parité moteur 270/270. La suite historique 664 reste non concluante avec son oracle V3.9.6 et n'est pas comptée comme réussie.

Garanties locales standard retenues le 19 décembre ; migration automatique des anciennes sauvegardes annulée, import manuel conservé. Ne pas promettre la détection d'un recul complet du poste. D02-A2 est distincte de la version locale. Aucune nouvelle publication, modification de règles, fusion produit, test GitHub Actions ou manipulation de sauvegardes réelles sans mandat adapté.
