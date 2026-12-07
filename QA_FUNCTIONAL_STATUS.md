# Qualification fonctionnelle TECHNOLOGIE v2.10.3 — état vérifiable

> **Archive d’étape antérieure à la campagne finale.** Son constat « tests non exécutés dans cette session » ne décrit que cette étape historique. Pour l’état courant après fusion de la PR #1 dans `main` (`4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25`), consulter [TEST_REPORT.md](TEST_REPORT.md) et [QA_FINAL_SUMMARY.md](QA_FINAL_SUMMARY.md). Les limites Firefox Android et Safari iOS sur appareil réel restent ouvertes si ces compatibilités doivent être annoncées.

> Historique : les preuves actuelles sont dans [TEST_REPORT.md](TEST_REPORT.md), section « Correction approuvée et matrice locale ». Les constats ci-dessous décrivent des étapes antérieures.

Base stable : `main` au commit `9a2f268eae37fc1c49dc30e7ae1a6dfeb1ece9e2`.
Branche de travail : `qa/v2103-functional-qualification`.

## Couverture ajoutée
- 18 scénarios de démarrage : 6 factions × 3 niveaux IA (Découverte, Stratégique, Expert). Vérifient l'état initial, **pas** des parties complètes.
- Export d'une sauvegarde JSON et contrôle de sa structure.
- Refus d'un fichier invalide sans remplacement de la partie active.
- Import valide d'une partie Nyx contre Hélios, IA Expert, puis comparaison de l'état restauré et contrôle après rechargement.
- Annulation explicite d'une importation valide sans altérer la partie en cours.
- Les contrôles de médias, démarrage et HTTPS de `main` ont réussi lors des campagnes antérieures (ne prouvent pas cette branche).

## État des preuves
- Présence des sélecteurs d'interface des nouveaux tests vérifiée contre `index.html`.
- **Tests Playwright de cette branche : NON EXÉCUTÉS dans cette session.**
- Aucune conclusion « 100 % réussi » ne doit être tirée de ce seul ajout de code.
- Pas de mesure Android physique, ni de série de parties complètes, ni de comparaison statistique IA.
- Ne pas fusionner dans `main` avant exécution Chromium et revue des résultats.

## Exécution gratuite sur ordinateur
Prérequis : Node.js 22, Python 3, Chromium Playwright et environnement de test local.

Dans la racine du dépôt :

```bash
npm install --no-save --package-lock=false @playwright/test@1.65.1
npx playwright install chromium
python3 -m http.server 8765 --bind 127.0.0.1
```

Dans un autre terminal :

```bash
node scripts/verify-media.cjs
npx playwright test --project=chromium
npx playwright test --config=playwright.functional.config.cjs
```

Le serveur local doit rester actif pendant l'exécution. En cas d'échec, conserver `test-results/` et `playwright-report/` pour diagnostic. Aucun usage de minutes GitHub Actions n'est nécessaire pour cette voie.

## Prochaines étapes prioritaires
1. Exécuter les tests ci-dessus et consigner résultats, erreurs, versions de navigateur et environnement.
2. Corriger les erreurs constatées dans les tests sans altérer le moteur.
3. Développer des parties complètes reproductibles avec les six factions, tous niveaux IA, victoire/défaite et limites de durée.
4. Tester sauvegardes pendant combat, après victoire, compatibilité de version et import dangereux.
5. Contrôler plusieurs résolutions, thèmes et orientations ; confirmer sur Android réel.
6. Repasser la suite de non-régression du dépôt privé sur la version réellement correspondante.
7. Réviser une Pull Request ; merger uniquement si les critères sont satisfaits.

## Protection de la version stable
Aucun changement des règles, cartes, factions, IA ni moteur dans cette campagne de tests. `main` reste inchangé.

## Actualisation des preuves — 2026-12-07
Le statut historique NON EXÉCUTÉS ci-dessus est désormais dépassé : run 47792850252 au SHA c27c699f04bffd196b13f450c93a9eca2894ceab, 1 réussi (export JSON), 21 échoués. Voir TEST_REPORT.md pour les preuves et NEXT_STEPS.md pour la priorité. NO GO.

## Campagne de fiabilisation — 2026-12-07
Tests corrigés au SHA 986f7d92272c723cfc402674108c57d45bb77a3d ; 22 scénarios conservés. Deux runs CI déclenchés, résultats en attente au premier contrôle. Références et prochaines étapes dans TEST_REPORT.md et NEXT_STEPS.md.

### Résultats vérifiés
Les deux jobs de la campagne corrigée sont terminés avec succès ; 22/22 tests fonctionnels en 18,2 s selon journal du run 47795885295. Le run Web 47795885298 confirme également médias et smoke. Qualification globale incomplète.
