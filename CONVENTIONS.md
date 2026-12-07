# Conventions de travail

- Identifier explicitement dépôt, branche, version et SHA ; ne pas confondre Web et HTML autonome.
- Préserver main ; travailler sur une branche dédiée, commits ciblés, revue du diff et PR avant fusion validée.
- Ne pas modifier volontairement règles, équilibrage, cartes, factions ou médias pendant une qualification.
- Distinguer faits vérifiés, résultats historiques, hypothèses et propositions. Ne jamais inventer un résultat ou masquer un test échoué.
- Tester les corrections et les non-régressions ; conserver les preuves (run, SHA, environnement). Ne pas supprimer de tests sans justification et validation.
- Conserver les rapports historiques ; mettre à jour les six documents de suivi après chaque étape significative, sans copier les logs volumineux.
- Reprise ChatGPT : lire les six documents, puis uniquement les extraits nécessaires ; résumer les résultats des outils, éviter les dumps de HTML et logs. Si une information manque, consulter sa source ciblée.
- Ne pas publier de secrets, jetons, données personnelles ou contenus privés dans le dépôt Web public.

## Mise à jour après fusion
- Après une fusion validée, actualiser l’état de référence, le journal, le rapport de tests et les prochaines étapes avec le SHA de `main`.
- Distinguer le commit testé du commit de fusion ; ne pas présenter une campagne exécutée sur le candidat comme une exécution du commit de fusion.
- Maintenir visibles les limites des navigateurs et appareils qui n’ont pas été testés. Un GO local ne vaut pas déclaration générale de compatibilité ni feu vert de publication.

## Cadence de qualification Web par lots
- Regrouper 3 à 5 scénarios cohérents par lot lorsque le périmètre le permet ; ne pas créer de doublons pour atteindre un quota. Comparer les cas historiques au registre avant de les réécrire.
- Pendant les travaux, exécuter uniquement les tests ciblés sur les changements du lot. Sur QA, documenter où ils ont été exécutés et leur résultat sans présenter le lot comme qualifié globalement.
- Lancer la campagne Chromium locale complète une seule fois à la fin de l’ensemble des travaux, sur le candidat final, avec les smoke et le contrôle intégral des médias. Ne la lancer ni à la fin d’un lot intermédiaire ni lors d’un audit documentaire. Un échec ou une preuve manquante bloque la qualification finale.
- Documenter les résultats et le prochain lot dans le dépôt. Garder les 664 cas historiques distincts de leurs équivalents Web. Pas de GitHub Actions pour ces lots ; Android physique en pause ; aucune fusion vers `main` sans validation.
