# Prochaines étapes

1. Vérifier la branche et le dernier run Actions ; retrouver le rapport exact des 22 scénarios et le SHA testé.
2. Reproduire et classer les échecs : script, environnement ou bug confirmé. Corriger les scripts sans masquer les assertions.
3. Corriger uniquement les anomalies du jeu confirmées, sur branche de qualification.
4. Relancer les scénarios concernés puis les suites complètes ; vérifier la compatibilité des 664 tests historiques avant réutilisation.
5. Vérifier les six factions, les parties complètes, les IA Découverte/Expert, sauvegardes, médias, responsive, performances et Android.
6. Produire un rapport final traçable, avec risques résiduels et verdict GO/NO GO.
7. Soumettre à validation avant fusion vers main. Ne pas reprendre les évolutions avant qualification.

À chaque session : limiter le périmètre, lire les fichiers de suivi, actualiser les documents concernés et indiquer les actions réellement effectuées. Ne pas déclarer un test réussi sans preuve.

## Reprise vérifiée — 2026-12-07
Étape 1 effectuée : SHA et runs identifiés, bilan 1/22 confirmé. Priorité : étape 2, inspecter uniquement la structure d’état réelle et les chemins game utilisés par les assertions ; distinguer accès erroné, synchronisation et anomalie réelle. Corriger les tests sans réduire la couverture, puis relancer Chromium. Ne pas modifier le moteur sans diagnostic.
