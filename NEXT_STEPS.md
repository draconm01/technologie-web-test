# Prochaines étapes

## Cycle de qualification v2.10.3 : terminé
Le candidat Web a été qualifié localement, fusionné et publié. Référence : [`4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25`](https://github.com/draconm01/technologie-web-test/commit/4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25), [PR #1](https://github.com/draconm01/technologie-web-test/pull/1). Aucun correctif fonctionnel exigé par les contrôles exécutés. Ne pas relancer la campagne complète inchangée.

## Équilibrage 45 cartes : suite prioritaire
Candidat disponible sur la branche de revue GitHub `feature/deck-45-cards` ; campagne locale terminée. Ne pas réappliquer le correctif à cette branche. Les essais humains et l’accord explicite de fusion restent les prochaines étapes. Pour un essai humain, jouer d’abord **Hélios–Nexus en Stratégique** et **NYX–Biosyn en Découverte** dans les deux sens, avec les decks de départ, puis revenir à Nexus–Spectre en Découverte si nécessaire. L’utilisateur commence toujours contre l’IA ; changer de faction ne change pas qui commence. Noter le premier choix décisif, pas seulement le résultat. Des essais réels peuvent guider un nouveau lot ; ne pas relancer la campagne sur le candidat inchangé. Pas de GitHub Actions, d’ouverture de PR déclenchant la CI, de fusion ou de déploiement sans accord.

## Points ouverts, selon le prochain objectif
1. **Si une compatibilité sur appareils réels doit être annoncée**, tester sur les appareils visés d’abord. Firefox Android n’a pas exécuté le jeu ; l’essai sur Android physique reste en pause et ne reprend qu’après accord. Safari sur iPhone reste également sans preuve. Sur chaque appareil retenu, relever le modèle, le système, le navigateur et la version du jeu ; vérifier l’accueil et la lisibilité portrait/paysage, le démarrage tactile, une réaction et sa reprise après rechargement. Un test en émulateur accéléré est utile pour préparer l’essai Android mais ne remplace pas l’essai physique.
2. **Si le prochain objectif est une évolution du jeu**, vérifier le HEAD actuel de `main`, définir le lot et son critère de réussite, puis partir d’une branche dédiée. Tests ciblés pendant les travaux ; une seule campagne complète sur le candidat final. Ne pas modifier le journal du jeu au titre des normalisations réservées aux tests historiques. Pas de lancement GitHub Actions ni de fusion sans accord.
3. **Si un engagement de performance est nécessaire**, définir d’abord les appareils, les conditions réseau et les seuils à mesurer. Les mesures locales existantes ne suffisent pas.

Les anciennes tâches, relances et verdicts NO GO sont conservés dans le [plan pré-fusion archivé](https://github.com/draconm01/technologie-web-test/blob/4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25/NEXT_STEPS.md) comme historique, pas comme instructions actives.
