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
