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
