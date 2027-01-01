# Prochaines étapes — 01/01/2027

Version jeu publiée sur main f8543ec, 294/294 ressources vérifiées. Sept lots regroupés depuis la dernière qualification globale : complément post47, animations, identité sonore, exclusivité, refonte audio, instrumentales, cartes. Le présent complément qualité/documentation ne modifie pas le jeu et ne compte pas comme un nouveau lot produit.

| Étape | Statut | Critère |
|---|---|---|
| Recette physique | À faire | Solo/multi, thèmes, immersion, lisibilité, écoute des instrumentales sur téléphone |
| QA-PERF-01 | À étudier | Mesurer les tests isolables et l'impact du parallélisme Firefox ; Worker partagé séquentiel |
| QA-PERF-02 | À étudier | Rechercher les doublons d'oracles sans perte de couverture |
| QA-CADENCE-01 | En vigueur | Tests ciblés par lot, campagne complète après plusieurs évolutions (environ dix) |
| Durabilité TX1 | Distincte | Ne pas assimiler les recettes Web à une certification de stockage |

[Rapport de consolidation](QA_V25_CONSOLIDATION_20270101.md).

---

# Prochaines etapes - V25 lot 47 R2 (31/12/2026)

Qualification complete Firefox et complement catalogue termines: [rapport](QA_V25_LOT47_QUALIFICATION.md). 820/820 identifiants, 818 oracles, 27 etapes consolidees. Compteur QA-CADENCE-01 remis a zero. La livraison sur main est autorisee pour ce candidat uniquement; recette manuelle sur telephone distincte.

| Etape | Statut | Critere |
|---|---|---|
| Recette manuelle mobile | A faire | Portrait/paysage, simple/multi, clair/sombre, interaction et animations sur appareil physique |
| QA-PERF-01 - parallelisation | A etudier apres livraison | Inventorier tests isolables; mesurer temps, instabilite et charge, un Worker a la fois si partage, Firefox seul; valider avant adoption |
| QA-PERF-02 - audit recouvrements | A etudier apres livraison | Identifier les memes oracles, conserver toute couverture distincte et les identifiants historiques; documenter les preuves de doublons |
| QA-CADENCE-01 | En vigueur | Tests cibles et non-regression par lot; campagne complete apres plusieurs evolutions (environ dix); pas de retour Chromium/WebKit |

---

## Historique des lots et decisions precedents

## Lots 33-36 - 30/12/2026

Alerte Énergie insuffisante 2,5 s centrée, chronologie vraie des notices de tour 3 s, zone centrale d'annulation supprimée. HTML dd5c7ed77876e8c58e41f4a6508404596fe356f2813700b1ef28fa66816aa0da (c474f8d), 10/10 profils ciblés Firefox, 3/3 profils du séparateur inerte (71 actions) sur lot36 avant intégration des tours. Aperçu HTTPS lot36 vérifié. 26 lots supplémentaires depuis la campagne lot10 : prochain jalon qualification globale Firefox sur copie figée, pas de publication sans autorisation et verdict.

## Lots 24-32 - 30/12/2026

Textes tech adverses réduits, pastilles du bandeau replié, bases pleine largeur à illustration plafonnée, main adverse hors terrain, suppression d'énergie au titre de main, sélection passive sans saut et reprise d'attaquant éligible, second clic de désélection. HTML 83e07d64b15bcbbe6108296cd4e500837f346fee6319740e68c5d5e1193032a7 (a7ffca2), 19/19 profils intégrés ciblés et résultats dédiés (64 textes, 30 tailles/thèmes de base), 83 actions de sélection, 28 cas présélection, 15 contrôles dos. Aperçu HTTPS lot32 vérifié. Qualification globale complète à programmer une fois le candidat stabilisé ; V23 publique inchangée.

## Lots 19-23 - 30/12/2026

Défense, énergie de la main, installations cliquables et colorées, bases plafonnées 240 × 180 px, Blocage automatique. HTML 18616a53bb6de4ca3cde0faf99cab01316442f7e8c5436cf006e782ff4e984cb (702c23b), 14/14 unitaires BATTLE_VIEW, 3/3 plan, 39/39 parcours/profils ciblés Firefox ; aperçu HTTPS lot 23 vérifié. Plus de dix évolutions depuis la dernière campagne complète ; qualification globale à lancer dès stabilisation du candidat, V23 publique inchangée.

## Lot 18 - 30/12/2026

Suivi du déplacement de carte avec défilement synchronisé, y compris révélation horizontale. HTML 34ad2dfa4944c64cacdd68ce667e418fe86b0288a29498aa9fe5d8a17d182490 (64da160), 12/12 unitaires, 11/11 parcours de suivi, 4 vols multijoueur confirmés, 7/7 groupes ciblés réconciliés (6/7 bruts + 1/1 rejeu paysage sombre). Aperçu HTTPS lot 18 vérifié. Qualification globale finale à prévoir, V23 publique inchangée.

## Lots 14 à 17 — 30/12/2026

Stabilité du défilement PC, animations vers le vrai terrain, dos de main adverse, libellé Technologie. Candidat actuel c7acd49ec2f3bde38d5c8ebdb34cb46b520cc2e0f97f579f28a4a3b4d709a763 (a3c3594), 11/11 unitaires, 7/7 groupes intégrés Firefox dont 9/9 vols/défilement, aperçu HTTPS lot 17. Qualification globale finale à prévoir une fois stabilisé, V23 publique inchangée.

## Lot 13 — 30/12/2026

Message adverse également au-dessus de la carte sur terrain : 7/7 Firefox ciblés, HTML 2728fd9221d6ee3176fe9e83c729e6b87b8902204e7e9b9f24cae2a5b64e202e. Candidat éditable et aperçu lot 13, qualification globale finale à prévoir. V23 publique inchangée.

## Bilan du lot 10 - 30/12/2026

Qualification Firefox terminee, 27/27 lots executes (22 PASS, 3 FAIL, 2 revues brutes). Les diagnostics cibles sont favorables, mais le verdict strict reste NO GO. Voir [bilan et preuves](QA_V25_LOT10_QUALIFICATION.md). Le lot 12 reste distinct, aucun nouveau passage complet ni publication automatique.

# V25 — préparation et compteur de lots

Les lots V25-11 et V25-12 sont ajoutés après gel de l'instantané du lot 10. Candidat éditable : lot 12, HTML SHA-256 `697ba1ce86159a4e409e905fdca5fe04a32433ca8fa0c9aa2d04aa9e1b977fc9`. Deux lots additionnels testés de manière ciblée ; qualification complète du lot 10 sur instantané distinct, aucun résultat global attribué au lot 12. Revalider le candidat final avant publication.

Référence complète V24 : 26 lots, 820/820, 818 oracles. Dix lots V25 testés de manière ciblée (immersion portrait, annonce technologie adverse avec voile, bases illustrées dans bandeau supérieur avec compteurs, puis présentation compacte et illustration pleine largeur avec textes en dessous, puis marges de 5 px autour des illustrations et illustrations des bases en immersion portrait et vraie face de carte Technologie adverse suite aux essais sur téléphone, puis mutualisation du design de toutes les cartes de partie, centrage et surbrillance de la technologie adverse et message de phase commun). [Rapport V25](QA_V25_PRESENTATION_LOTS.md). Catalogue indépendant : preuve complète V24 actualisée, sans attribuer les résultats à V25. Compteur QA-CADENCE-01 : **10 lots depuis V24**, qualification globale Firefox déclenchée à ce seuil, sans autorisation de publication. Pas de publication autorisée à ce stade ; V23 publique inchangée.

---


# Politique de qualification - décision du 29 décembre 2026 à 12 h 15 CET

QA-CADENCE-01 : la qualification complète n'est plus déclenchée après chaque évolution. Regrouper plusieurs lots (environ 10 à titre indicatif), puis exécuter la campagne complète sur Firefox uniquement. Chaque lot reçoit des tests ciblés et les contrôles de non-régression associés, avec preuves, périmètre et état ; capitaliser les nouvelles anomalies dans les tests. Tenir un compteur de lots depuis la dernière qualification complète, sans compter une relance ni un doublon comme une évolution. La campagne V24 déjà lancée se termine ; réinitialiser le compteur uniquement après validation complète de la version de référence. Une qualification complète plus tôt nécessite un besoin identifié et la validation du propriétaire. La publication sur main reste soumise à son autorisation explicite. Aucun GitHub Actions de test, Chromium ou WebKit.

---

# Prochaines étapes — V23, 29 décembre 2026

V23 publiée et vérifiée (`7a43865`, 240/240 ressources), preuve intégrale [V23](QA_V23_SHARED_INTERFACE.md). Les tâches V22 QA-PERF-01/02 et QA-CATALOG-01 ont été intégrées et diffusées ; ne pas les rouvrir ni répéter les tests sans motif. Le [complément documentaire et catalogue V23](QA_V23_CATALOGUE_CONSOLIDATION.md) est préparé et 7/7 tests ciblés réussis ; diffusion sur main autorisée le 29/12/2026 à 10 h 28 CET pour cette empreinte distincte.

| Étape | Statut | Critère |
|---|---|---|
| Recette manuelle téléphone Android | À faire par le propriétaire | Partie simple et multijoueur, immersion/hors immersion, texte/cartes, Journal, phase d'attaque, clair/sombre |
| Cohérence confidentialité/mentions légales | À instruire séparément | Contact et hébergement effectifs à vérifier ; pas de modification non autorisée |
| Qualification production en ligne | Distincte de V23 | Aucun résultat de serveur local assimilé à la production |
| TX1-R2 durabilité | Expérimental | Ne pas revendiquer garantie de durabilité ni migration silencieuse |

Toute future évolution suit le plan Firefox seul et un candidat isolé, sans GitHub Actions de test. L'état V22 ci-dessous est archivé.

---

# Prochaines étapes — 28 décembre 2026 (V22 autorisée pour main)

La référence produit V22 qualifiée est décrite dans [PROJECT_STATE.md](PROJECT_STATE.md) ; la V21 est conservée dans l’historique Git. Toute prochaine modification du HTML doit faire l'objet d'un candidat séparé, avec nouvelle qualification et accord de diffusion. Firefox uniquement ; aucune GitHub Actions de test.

| ID | Tâche | Statut | Critères de validation |
|---|---|---|---|
| QA-PERF-01 | Audit et parallélisation des tests Firefox | VALIDÉ LOCAL V22 (diffusion autorisée) | Inventorier tests isolables et séquentiels, stockage, ports et Worker; proposer 2 workers initiaux, profils isolés, durée/mémoire/CPU et stabilité mesurées; conserver exactitude des résultats et interdépendances. Aucun second navigateur. |
| QA-PERF-02 | Audit des chevauchements/doublons | VALIDÉ LOCAL V22 (diffusion autorisée) | Conserver 820 IDs, 818 oracles distincts, et les aliases V310-UI-001→V6-WEB-117 / V310-UI-002→V6-WEB-118 ; distinguer doublon exact, variante complémentaire et même parcours avec assertions différentes. Fusion uniquement si équivalence/couverture démontrée ; pas de suppression anticipée. |
| QA-CATALOG-01 | Catalogue « Qualité & développement » : liste complète des 818 contrôles historiques | VALIDÉ LOCAL V22 (diffusion autorisée) | Intégrer les entrées distinctes dans l'existant, lier les 2 aliases et les 129 anciennes entrées recouvrantes, conserver les 31 anciennes complémentaires, afficher catégorie, recherche et filtres, statuts et dates/empreintes réellement prouvés, pagination adaptée clair/sombre et mobile. Pas de source privée ; tests Firefox dédiés, pas de nouveau déploiement sans qualification. |

Les trois tâches sont préparées dans V22. Voir [rapport de performance et déduplication](QA_PERF_01_02.md), [catalogue](QA_CATALOG_01.md) et le plan `node scripts/final-qualification-plan.cjs --list` (inventaire, non exécution). La campagne Firefox V22 est terminée ; les 25 lots sont réconciliés dans [QA_V22_QUALIFICATION.md](QA_V22_QUALIFICATION.md). Publication sur main autorisée le 28/12/2026 à 21 h 18 CET ; contrôle HTTPS après diffusion. Les trois tâches sont distinctes de la qualification V21. Ne pas réexécuter des tests simplement pour répéter un résultat. Validation physique Android et durabilité TX1-R2 restent distinctes. Le diagnostic d'optimisation précède le changement de configuration.

Autres chantiers existants : recette mobile physique, audit de reprise en ligne/confidentialité et mentions légales avant usage commercial ; TX1-R2 expérimental séparé, aucune migration automatique.


---

## Archive documentaire — état antérieur (non applicable à V21)

# Prochaines étapes - 27 décembre 2026

Le produit WEB45 P1 V13 est publié au commit `0a169fd2791f9a32f3e58fad66e9fbb2610bb833`, SHA-256 HTML `9f82a92b0ca771c054b3d0f103959492223d5f3669d12f5cb6fc7e266238cba3`. Le présent lot est documentaire. Ne pas relancer les contrôles acquis sans modification justifiant la reprise. Avant une évolution, identifier le commit produit exact, définir le périmètre, travailler sur copie ou branche autorisée, vérifier les écarts, puis qualifier le candidat stabilisé.

- Priorité : conserver le produit V13 stable ; toute correction supplémentaire nécessite un mandat.
- Qualification ultérieure : campagne finale consolidée (notamment Chrome/Firefox/Android, géométrie immersion, Journal, bases, ciblage et chemins en ligne) lorsque demandée. Les 160 entrées embarquées et les rapports anciens ne sont pas un résultat de cette campagne.
- Catalogue : préparer une adaptation des tests et de leurs oracles aux nouvelles interfaces, puis mettre à jour le catalogue embarqué uniquement dans un lot produit explicitement autorisé ; aucun statut de réussite inventé.
- Mode en ligne : le moteur généré du dépôt a été synchronisé, mais le Worker déployé n'a pas changé. Qualifier les parcours réels et traiter séparément les points d'audit du 27 décembre (délais/reprise et livraison des défis, confidentialité). Aucun déploiement serveur implicite.
- Dépôt privé et TX1-R2 : restent distincts ; aucune intégration/diffusion de l'expérimentation sans décision spécifique.

- Réactivation audio éventuelle : traitement séparé, les échantillons restent embarqués et le silence global est conservé tant qu'aucun mandat ne le lève.
- Validation complémentaire éventuelle sur appareils réels et autres navigateurs, sans présenter Firefox PC comme Firefox Android ni WebKit Linux comme Safari iPhone.
- Migration du harnais historique 664 vers un oracle compatible WEB45 si ce contrôle est souhaité : la suite V3.9.6 actuelle n'est pas concluante sur RC01.
- Toute évolution des tests publics doit aussi mettre à jour le catalogue embarqué « Qualité & développement » (`window.TECHNOLOGIE_TEST_CATALOG`) et le libellé de version affiché.
- Migration automatique annulée ; maintien de l'import manuel. D02-A2 est un chantier distinct. Toute nouvelle diffusion nécessite un accord explicite.
