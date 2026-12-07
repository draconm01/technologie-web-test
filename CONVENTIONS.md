# Conventions de travail

- Identifier explicitement dépôt, branche, version et SHA ; ne pas confondre Web et HTML autonome.
- Préserver main ; travailler sur une branche dédiée, commits ciblés, revue du diff et PR avant fusion validée.
- Ne pas modifier volontairement règles, équilibrage, cartes, factions ou médias pendant une qualification.
- Distinguer faits vérifiés, résultats historiques, hypothèses et propositions. Ne jamais inventer un résultat ou masquer un test échoué.
- Tester les corrections et les non-régressions ; conserver les preuves (run, SHA, environnement). Ne pas supprimer de tests sans justification et validation.
- Conserver les rapports historiques ; mettre à jour les six documents de suivi après chaque étape significative, sans copier les logs volumineux.
- Reprise ChatGPT : lire les six documents, puis uniquement les extraits nécessaires ; résumer les résultats des outils, éviter les dumps de HTML et logs. Si une information manque, consulter sa source ciblée.
- Ne pas publier de secrets, jetons, données personnelles ou contenus privés dans le dépôt Web public.

## Cadence de qualification Web par lots
- Regrouper 3 à 5 scénarios cohérents par lot lorsque le périmètre le permet ; ne pas créer de doublons pour atteindre un quota. Comparer les cas historiques au registre avant de les réécrire.
- Exécuter les tests ciblés au fur et à mesure. Sur le candidat final du lot, lancer une seule campagne Chromium locale complète, les smoke et le contrôle médias avant publication sur QA. Si le candidat change après un échec, vérifier de nouveau son état final ; ne pas publier un lot comme validé sans preuve.
- Documenter les résultats et le prochain lot dans le dépôt. Garder les 664 cas historiques distincts de leurs équivalents Web. Pas de GitHub Actions pour ces lots ; Android physique en pause ; aucune fusion vers `main` sans validation.
