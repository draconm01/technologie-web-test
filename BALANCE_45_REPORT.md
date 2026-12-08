# TECHNOLOGIE — équilibrage des decks de départ à 45 cartes

## Ajustements retenus
Dix substitutions d’un exemplaire, toujours à coût d’énergie égal. Le nombre d’unités distinctes et la courbe exacte de coûts restent identiques. Chaque starter conserve ses 24 unités, 16 technologies et 5 installations. Aucun changement de statistiques, d’IA, de règles, de factions, de médias ou de sauvegardes. NYX, Astra (synode) et Nexus ne changent pas.

| Faction | Exemplaires remplacés (ID source → destination) | Intention |
| -- | -- | -- |
| Hélios | h4 → h13 ; h5 → h6 ; h2 → h12 | Moins de pression aérienne immédiate ; davantage de soin et d’interception. |
| Biosyn | b4 → b5 ; b7 → b8 ; b3 → b5 ; b10 → b9 | Plus de réponses aux unités volantes, de déploiements rapides et de Réplication. |
| Spectre | sp6 → sp8 ; sp17 → sp4 ; sp7 → sp8 | Plus de mobilité aérienne et de Rapidité, sans retirer le brouillage du deck. |

## Méthode et limites
Le diagnostic utilise le moteur du jeu et deux pilotes symétriques construits autour des choix de l’IA : même profil pour les deux camps, mêmes graines de mélange pour chaque faction lors de l’inversion des sièges, avec le bonus normal du second. Les phases de jeu et dégâts sont calculés par le moteur ; pas de rendu, pas de mulligan, et la politique de réaction du pilote se limite aux contres et boucliers. Ce n’est ni une mesure de parties humaines, ni l’intégralité des scénarios de l’interface.

Trois variations ont été comparées sur les graines 0 à 63, avec Stratégique et Expert. Le réglage retenu a ensuite été rejoué sans changement sur des **graines nouvelles : 1000 à 1127**, en ajoutant Découverte, qui n’a pas servi à choisir la variante. Chaque version : 15 duels × 128 graines × 2 sièges × 3 profils, soit **11 520 simulations**. Trois versions comparées sur ce même plan, soit **34 560 simulations de confirmation**. Deux répétitions supplémentaires d’un bloc réduit ont produit des résultats identiques.

## Confirmation indépendante du réglage
Taux de victoire simulés agrégés par faction, contre les cinq autres, sièges alternés. Flèche : 45 initial → 45 ajusté.

| Faction | Découverte | Stratégique | Expert |
| -- | --: | --: | --: |
| Hélios | 55,9 → 49,8 % | 54,1 → 46,7 % | 58,8 → 51,8 % |
| Faune Ferrique (NYX) | 51,9 → 50,5 % | 55,2 → 54,1 % | 54,9 → 52,7 % |
| Astra (synode) | 48,9 → 49,8 % | 47,8 → 48,0 % | 48,3 → 47,7 % |
| Spectre | 42,3 → 45,6 % | 45,2 → 49,3 % | 44,8 → 49,1 % |
| Biosyn | 45,9 → 50,8 % | 43,4 → 49,3 % | 39,6 → 47,3 % |
| Nexus | 55,2 → 53,6 % | 54,4 → 52,5 % | 53,6 → 51,3 % |

- **Expert :** l’écart entre les factions extrêmes passe de 19,1 à 5,4 points. Le duel Hélios–Biosyn passe de 66,0–34,0 à 55,5–44,5.
- **Stratégique :** l’écart passe de 11,8 à 7,4 points. **Découverte :** de 13,7 à 8,0 points.
- L’écart d’un duel individuel peut rester supérieur à l’écart agrégé : **Nexus–Spectre en Découverte passe de 68,8–31,3 à 61,3–38,7**. C’est la priorité du test humain, pas un motif suffisant pour un nouveau changement automatique.
- Pioches épuisées : **0/11 520** à 60, **1/11 520** à 45 initial, **0/11 520** à 45 ajusté. Pas de partie bloquée dans cet échantillon. Cela ne couvre pas toutes les stratégies lentes humaines. La règle de défaite à pioche vide est conservée.
- Tour médian de fin du candidat ajusté : **10** pour chaque profil. Le 95e centile : **13** en Découverte, **15** en Stratégique et Expert.

## Rejouer le diagnostic
```sh
git show aa6ac21:index.html > /tmp/tech60.html
git show 212c583:index.html > /tmp/tech45-initial.html
node scripts/compare-starter-decks.cjs /tmp/tech60.html 1000 128 '' strategic,expert,discovery
node scripts/compare-starter-decks.cjs /tmp/tech45-initial.html 1000 128 '' strategic,expert,discovery
node scripts/compare-starter-decks.cjs index.html 1000 128 '' strategic,expert,discovery
```

Si le patch est appliqué en un seul commit, le HTML 45 initial peut être repris dans le ZIP d’essai précédent ; son SHA-256 est `f3b680618614a721c72a53478706e5024497526fe574b9d4c7c0d0536f31c8f2`. Candidat ajusté : `27866ac0dc73c4dc21ca0f6b4832e5b8288ac78f776f9c0a52c36c6c25c46b06`.
