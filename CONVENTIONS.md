# Conventions de travail

- Identifier explicitement dépôt, branche, version et SHA ; ne pas confondre Web et HTML autonome.
- Vérifier le HEAD de `main` et partir d’une branche dédiée pour chaque nouveau lot. La branche QA v2.10.3 est une référence historique. Limiter les commits, contrôler le diff et soumettre à revue avant toute fusion explicitement validée.
- Ne pas modifier volontairement règles, équilibrage, cartes, factions ou médias pendant une qualification.
- Distinguer faits vérifiés, résultats historiques, hypothèses et propositions. Ne jamais inventer un résultat ou masquer un test échoué.
- Tester les corrections et les non-régressions ; conserver les preuves (run, SHA, environnement). Ne pas supprimer de tests sans justification et validation.
- Conserver les rapports historiques avec des liens vers leur commit. Après chaque étape significative, actualiser les documents de suivi concernés en séparant état publié, éléments historiques et tâches ouvertes. Ne pas recopier les logs volumineux.
- Reprise ChatGPT : lire les six documents, puis uniquement les extraits nécessaires ; résumer les résultats des outils, éviter les dumps de HTML et logs. Si une information manque, consulter sa source ciblée.
- Ne pas publier de secrets, jetons, données personnelles ou contenus privés dans le dépôt Web public.

## Cadence de qualification Web par lots
- Regrouper 3 à 5 scénarios cohérents par lot lorsque le périmètre le permet ; ne pas créer de doublons pour atteindre un quota. Comparer les cas historiques au registre avant de les réécrire.
- Pendant les travaux, exécuter uniquement les tests ciblés sur les changements du lot. Sur QA, documenter où ils ont été exécutés et leur résultat sans présenter le lot comme qualifié globalement.
- Lancer la campagne Chromium locale complète une seule fois à la fin de l’ensemble des travaux, sur le candidat final, avec les smoke et le contrôle intégral des médias. Ne la lancer ni à la fin d’un lot intermédiaire ni lors d’un audit documentaire. Un échec ou une preuve manquante bloque la qualification finale.
- Documenter les résultats et le prochain lot dans le dépôt. Garder les 664 cas historiques distincts de leurs équivalents Web. Pas de GitHub Actions pour ces lots ; Android physique en pause ; aucune fusion vers `main` sans validation.

## Publication et compatibilité
- Enregistrer séparément le SHA du candidat testé, le SHA de fusion et la preuve de déploiement. Un contrôle d’intégrité du site ne vaut pas une campagne fonctionnelle.
- Distinguer largeur mobile sur navigateur PC, profil tactile émulé et appareil réel. Ne pas présenter Firefox PC comme Firefox Android, ni WebKit Linux comme Safari sur iPhone.
- Une fusion validée ne vaut pas autorisation pour les suivantes. Ne pas ouvrir de PR qui déclencherait GitHub Actions automatiquement sans accord.
