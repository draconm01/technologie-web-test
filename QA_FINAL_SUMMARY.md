# TECHNOLOGIE v2.10.3 — bilan final de la QA Web locale

Branche : `qa/v2103-functional-qualification`. Base du candidat : `9f5476bf81acd755dc255e622d1357d03795efd2`. `index.html` SHA-256 `68240ef58728aebd28fce0d8aa4e3b1977fab7e385d295a5274736e705ad9d90`.

**Verdict : GO technique local pour le périmètre Web testé.** La PR #1 a depuis été fusionnée dans `main` au commit `4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25`. Cette synthèse rapporte les preuves exécutées sur le candidat QA `9f5476bf81acd755dc255e622d1357d03795efd2` ; les tests n’ont pas été relancés sur le commit de fusion. Aucun déploiement n’est attesté ici.

| Vérification | Résultat et portée |
|---|---|
| Campagne Web Chromium | **127/127** tests fonctionnels, **2/2** smoke. |
| Comparaison historique adaptée | **664/664** sur 664 ; preuve séparée, pas 664 parcours d’interface. |
| Médias Web | 238 WebP : empreintes, tailles et références contrôlées. |
| Multi-navigateurs déjà vérifié | Firefox 159 PC : 8/8 ciblés de jeu puis 13/13 ciblés d’affichage, dont largeurs mobile et PC ; WebKit Linux : 4/4 ciblés. Ces essais s’ajoutent aux preuves, pas au nombre de cas finaux Chromium. |
| Appareil réel | Pas de preuve Firefox Android ou Safari sur iPhone ; aucun essai physique ajouté au périmètre de cette campagne. |

## Ce qui a été couvert
Matrice des factions et niveaux d’IA, parties complètes, réaction et ciblage, effets temporaires, économie d’énergie, sauvegarde/export/reprise, fonds de faction, clavier et affichage étroit/large. Neuf nouveaux tests d’interface comparent deux états qui ne diffèrent que par l’identité des cartes cachées du joueur, sans modifier la taille de sa main, la taille du paquet ni le plateau visible. Pour Découverte, Stratégique et Expert, vérifier trois décisions observées : déploiement et attaque de l’IA, attribution d’un blocage et réponse de contre. Les neuf cas ciblés ont réussi en 16,3 s. Ils complètent la matrice historique mais n’en reproduisent pas les six factions ni les deux sièges en interface.

## Conditions et limites
Périmètre historique : 2 parcours à l’URL Web réelle, 600 comparaisons du moteur Web instrumenté dans Chromium, et 62 cas en exécution isolée du moteur ou de son pilote. Le jeu public n’est pas modifié : le pont de test, rendu neutralisé pour ces comparaisons, n’est injecté qu’en copie de test. L’oracle indépendant est l’extraction historique épinglée, pas un second jeu de résultats produit par le candidat. Les 18 départs et 18 duels du pilote correspondaient ; le catalogue dénombre 116 identifiants dans chaque moteur, sans différence sur les attributs métier comparés. Les 132 états associés aux 24 cas avancés et 108 différentiels ne sont pas textuellement identiques dans leur journal. Les assertions portent toujours sur l’état complet, avec une normalisation limitée aux espaces, à deux séparateurs et au signe de présentation du débit ; aucun extra ni statistique n’est masqué.

Échantillon local Chromium 158, 7 contextes neufs par profil. Médianes (min–max), en ms : PC 1280 × 800, accueil **272 (243–563)**, première carte **185 (154–346)**, résolution sur plateau chargé **97 (83–107)** ; format tactile émulé 320 × 720, **268 (205–321)**, **149 (123–210)**, **88 (74–104)**. Les mesures incluent l’interaction Playwright et l’attente de visibilité de l’élément. Aucun débit Internet, Android physique ni objectif de performance contractuel n’est représenté.

Aucun échec, test ignoré ou réessai dans la campagne finale. Le journal historique n’est pas garanti à l’identique ; la normalisation est uniquement dans le test. La mise en ligne et une validation sur appareil réel restent des décisions séparées.

Pour les résultats détaillés et la reproduction, voir [TEST_REPORT.md](TEST_REPORT.md) et [QA_664_MIGRATION.md](QA_664_MIGRATION.md). La décision de publier, et tout changement de règles, restent hors de l’autorisation donnée pour la qualification.
