# TECHNOLOGIE — bilan final du rééquilibrage à 45 cartes

## Ce qui a changé
Quatre substitutions supplémentaires d’un exemplaire, à coût égal : Hélios h13 → h3, NYX n4 → n14, Spectre sp2 → sp1 et Nexus nx8 → nx10. Elles s’ajoutent aux dix échanges de la première passe ; Astra ne change pas. Vérification du maintien des cartes distinctes et du nombre de cartes à chaque coût pour tous les decks. Decks de départ : 24 unités, 16 technologies, 5 installations. Aucun changement de caractéristiques de carte, de règle, d’IA, de média ni de sauvegarde dans ce lot.

## Ce qui a été mesuré
13 variantes comparées sur 96 graines de réglage (6000 à 6095). Le candidat retenu a été comparé au premier candidat rééquilibré sur 384 graines **distinctes** (10000 à 10383), avec 15 duels × 2 sièges × 3 profils, soit 34 560 simulations par version, 69 120 au total. Même pilote de chaque côté (choix automatisés du moteur, pas de mulligan, réactions limitées aux contres et boucliers), avec le bonus normal du second. Les résultats décrivent ce protocole, pas des taux de victoire humains ni tous les decks personnalisés.

Taux de victoire des six factions contre les cinq autres (nul = 0,5), ancien réglage → réglage final :

| Faction | Découverte | Stratégique | Expert |
| --- | ---: | ---: | ---: |
| Hélios | 47,3 → 47,9 % | 45,2 → 45,5 % | 50,5 → 50,4 % |
| NYX | 47,3 → 46,5 % | 50,4 → 50,8 % | 49,7 → 50,2 % |
| Astra | 49,8 → 49,7 % | 48,5 → 48,4 % | 47,0 → 47,2 % |
| Spectre | 45,4 → 46,7 % | 49,9 → 51,3 % | 49,2 → 50,3 % |
| Biosyn | 55,3 → 55,4 % | 52,6 → 52,5 % | 51,7 → 51,8 % |
| Nexus | 54,8 → 53,7 % | 53,3 → 51,6 % | 51,9 → 50,1 % |

## Les 15 duels du candidat final
Pourcentage de victoire de la première faction nommée, sièges alternés. 768 parties par cellule (384 graines × 2 sièges).

| Duel | Découverte | Stratégique | Expert |
| --- | ---: | ---: | ---: |
| Hélios – NYX | 50,1 % | 45,1 % | 49,7 % |
| Hélios – Astra | 45,6 % | 44,7 % | 47,7 % |
| Hélios – Spectre | 55,3 % | 50,0 % | 55,3 % |
| Hélios – Biosyn | 44,0 % | 46,2 % | 51,2 % |
| Hélios – Nexus | 44,7 % | 41,4 % | 48,0 % |
| NYX – Astra | 46,7 % | 52,3 % | 53,3 % |
| NYX – Spectre | 47,3 % | 44,8 % | 45,4 % |
| NYX – Biosyn | 41,9 % | 48,0 % | 47,7 % |
| NYX – Nexus | 46,7 % | 53,6 % | 54,6 % |
| Astra – Spectre | 52,7 % | 47,9 % | 46,7 % |
| Astra – Biosyn | 42,2 % | 44,1 % | 43,9 % |
| Astra – Nexus | 46,1 % | 47,1 % | 46,4 % |
| Spectre – Biosyn | 45,6 % | 50,9 % | 51,4 % |
| Spectre – Nexus | 43,2 % | 48,2 % | 47,7 % |
| Biosyn – Nexus | 50,9 % | 51,8 % | 53,0 % |

- **Découverte** : écart entre les deux factions extrêmes de 9,9 à 8,9 points. Avantage maximal dans un duel : 57,9 % avant, 58,1 % après (Biosyn, duel NYX – Biosyn). Nexus contre Spectre : 57,9 → 56,8 %.
- **Stratégique** : écart entre les deux factions extrêmes de 8,1 à 7,0 points. Avantage maximal dans un duel : 58,5 % avant, 58,6 % après (Nexus, duel Hélios – Nexus). Nexus contre Spectre : 54,3 → 51,8 %.
- **Expert** : écart entre les deux factions extrêmes de 4,9 à 4,6 points. Avantage maximal dans un duel : 56,2 % avant, 56,1 % après (Biosyn, duel Astra – Biosyn). Nexus contre Spectre : 55,2 → 52,3 %.
- Pioches épuisées avant : 1/34 560. Parties arrêtées au plafond : 0/34 560.
- Pioches épuisées après : 0/34 560. Parties arrêtées au plafond : 0/34 560.

Le tour médian de fin est 10 dans les trois profils. Le siège qui ouvre gagne 51,7 % des cas en Découverte, 48,3 % en Stratégique et 47,9 % en Expert ; les simulations gardent l’ordre et la compensation de départ existants.

## Qualification technique
SHA du candidat testé : `57d3e6e856c74e1dd15af6fd08df3e1c797a5cec`. HTML SHA-256 `851f765c396e55b5f8985e5068a1a7820164311fd4014902d11576a8ba9637b7`.
- Web fonctionnel : **154/154** réussis (0 échec(s)).
- Démarrage et médias navigateur : **2/2** réussis (0 échec(s)).
- Scénarios historiques adaptés : **664/664** réussis (0 échec(s)).

- 238/238 WebP contrôlés (empreintes, taille, format et références HTML). Copie ZIP extraite et démarrée dans Chromium, deck ajusté et illustration vérifiés.
- Les 664 contrôles historiques utilisent leurs 18 sources épinglées ; pour comparer les moteurs sur les mêmes données d’entrée, seul l’ancien format de construction et les six listes de départ sont alignés à 45 dans la copie privée de l’ancien moteur. Les résultats attendus restent calculés par l’ancien moteur. Deux parcours historiques utilisent le jeu servi en HTTP ; ce ne sont pas 664 parcours d’interface.
- Deux vérifications de contre ont été découplées de tirages anciens et conservées avec des clics réels (dont un refus de cible). Les 54 scénarios de partie complète précédents sont conservés.
- Campagne finale locale unique : 8.2m. Chromium 158.0.8127.0 / Playwright 1.65.1 / Node 24.22.3. Les sources historiques privées ne sont pas livrées.
- Firefox Android, Safari sur iPhone et parties humaines non testés sur ce candidat. Aucun push, GitHub Actions, merge ou déploiement.

## Reproduire les chiffres du moteur
`node scripts/compare-starter-decks.cjs index.html 10000 384 '' discovery,strategic,expert`. Remplacer `index.html` par le précédent HTML rééquilibré pour la comparaison. Les JSON joints donnent les nombres observés par duel et par faction.
