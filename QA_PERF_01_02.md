# État au 01/01/2027

Les tâches QA-PERF-01 (mesure du parallélisme) et QA-PERF-02 (recouvrements d'oracles) restent à étudier après publication. Aucun nouveau réglage de concurrence ni retrait de test : les 820 identifiants et 818 oracles sont conservés. Les recettes audio, tactique et surbrillance sont intégrées à la suite de présentation et ne relancent pas le registre. Firefox seul.

---

# État V23 — 29 décembre 2026

Les optimisations et la déduplication V22 ont été intégrées, diffusées et conservées dans V23. Campagne V23 : Firefox uniquement, Web à deux workers, archives moteur séquentielles, 820 IDs / 818 oracles, 26 lots distincts avec nouveau comparatif partagé. Aucun changement supplémentaire de parallélisme ou de déduplication dans le complément catalogue. Voir [qualification V23](QA_V23_SHARED_INTERFACE.md). Les mesures et statuts de préparation V22 ci-dessous restent datés, pas de réexécution des lots sans motif.

---

# QA-PERF-01 / QA-PERF-02 — préparation V22, 28 décembre 2026

> Mise à jour V22 : campagne Firefox consolidée, éligible à la revue technique locale ; diffusion sur main autorisée par le propriétaire le 28/12/2026 à 21 h 18 CET. Voir [QA_V22_QUALIFICATION.md](QA_V22_QUALIFICATION.md). Les résultats ci-dessous restent historiques et datés.

**Statut : préparé localement, pas de qualification globale ni de publication.** Candidat HTML inchangé : `f5dd0054c66ec0faac4c44ca96d2cf3b9ba02e8ec74ad28463cf664497182f6e`. V21 demeure la référence publique stable. Firefox exclusivement ; aucun lancement Chromium/WebKit, GitHub Actions ni déploiement Worker.

## Mesure et décision

Diagnostic reproductible : `node scripts/benchmark-qa-workers.cjs`, sur HTML explicitement épinglé, sources privées authentifiées et rapports hors dépôt. Échantillon Web (12 oracles, dont 6 parties complètes, sauvegarde valide/refusée, réglages, navigation, bouclier) + moteur instrumenté (28 oracles, 4 par famille). Les mêmes oracles ont été exécutés à 1 puis 2 workers uniquement pour cette comparaison de performance ; ces rapports partiels ne constituent pas une recette finale. PC de mesure : 8 processeurs logiques, 16,94 Go de RAM ; aucun autre navigateur de test.

| Lot | 1 worker | 2 workers | Gain observé | CPU système moyen (1 → 2) | Décision |
|---|---:|---:|---:|---:|---|
| Web : 12/12 dans les deux réglages | 132,618 s | 103,606 s | 21,88 % | ~63 → 86 % | 2 |
| Moteur : 28/28 dans les deux réglages | 52,670 s | 51,915 s | 1,43 % | ~69 → 92 % | 1 |

0 test échoué, ignoré ou instable ; identités des contrôles réussis identiques. Mémoire libre minimale : Web ~6,68 → 6,10 Go ; moteur ~6,79 → 6,22 Go. Le gain Web est mesuré sur échantillon, **pas** une durée garantie de campagne complète. Le très faible gain moteur ne justifie pas la saturation CPU. Playwright Web exploite deux processus avec isolation par contexte, fixtures dans la page et rapports distincts ; aucun oracle modifié pour accélérer. Les sessions Worker réel, files de défis et lobbies, matrices thème en ligne et contrôles complémentaires restent séquentiels. Aucun essai >2 workers. Le mode de diagnostic peut être reproduit en modifiant explicitement les deux valeurs bornées ; en cas d'instabilité, diagnostiquer en séquentiel sans effacer le résultat initial.

## Déduplication et preuve

- Un unique lot `register-820-firefox` avec Web, smoke et moteur ; **ne pas** ajouter les anciens lancements séparés `web-firefox` ou `playwright.functional.config.cjs` / `playwright.config.cjs` dans cette campagne. 154 exécutions Web strictement répétées dans l'ancien plan sont écartées. Les 2 smoke avaient des viewports différents : V6-WEB-115 conserve les deux variantes (412×915 et 1280×720) dans deux contextes neufs sous le même ID ; V6-WEB-116 décode directement les 238 fichiers une seule fois (indépendant du viewport). Son titre historique mentionne Chromium, sa configuration exécute Firefox.
- 820 identifiants, 818 oracles canoniques (662 moteur, 154 Web, 2 smoke) ; deux aliases V310-UI-001→V6-WEB-117 et V310-UI-002→V6-WEB-118 maintenus. Validation stricte des identités, suites, fichiers, collisions de clés et aliases ; refus des répétitions/relances automatiques imposées par CLI et des observations multiples. Un rapport de diagnostic/inventaire ne peut pas constituer une preuve finale.
- Aucun autre doublon exact démontré. Les mêmes parcours tutoriels recouvrent des conditions et assertions distinctes (indications, géométrie, clics, sortie avec état préalable, contrastes/surbrillance). Conserver toutes ces variantes, les 7 tests du catalogue et les 6 contrôles de titres. Pas de suppression de source historique.
- Plan `node scripts/final-qualification-plan.cjs --list` : 25 lots, tous les 10 fichiers spec publics classés une fois, 818 oracles recensés. C'est l'inventaire de référence pour l'orchestration **à lancer après accord**, pas un lancement ni une qualification. Les six suites en ligne et le Worker local isolé conservent leurs contrôles indépendants ; le thème aléatoire nécessite examen des identités, preuve même-match et si besoin diagnostic à graine fixe sur Worker séparé. Les contrastes non mesurables nécessitent revue visuelle. Les preuves et plafonds demeurent ceux de V21 jusqu'à nouvelle campagne exacte.

## Vérifications faites sur la préparation

- 20/20 tests Node : politique de rapports/échec fermé, intégrité des 820 identifiants, unicité des lots et prévention des doublons.
- Inventaire Playwright complet : 818 oracles attendus et observés, 820 ID `NOT_RUN`, zéro manquant/inconnu, **aucun PASS attribué par inventaire**. Config Web=2, moteur=1, smoke=1.
- 2/2 smoke Firefox PASS sur le HTML exact, incluant la fusion des deux viewports et les 238 illustrations décodées ; aucun échec/ignoré/instable.
- Le rapport tutoriel global est désormais éliminatoire si parcours incomplet, blocage ou alerte ; rapports complémentaires isolables hors dépôt. Contrôles de thème rattachés au SHA du candidat, y compris même-match auparavant figé à V21. Ces adaptations de harnais seront qualifiées avec les autres lots lors de la recette totale, non exécutée ici.
- HTML, assets, moteur, stockage, Worker, interface et catalogue des 818 inchangés par cette optimisation. Les 7 tests catalogue et 6 tests titre précédents restent attachés à leurs empreintes respectives ; ne pas les présenter comme campagne totale.

## Commandes de préparation / future exécution

Prérequis de QA_HISTORICAL_820.md (Node, Firefox local, Playwright, source historique authentifiée, dossier de rapports externe). `QA_WORKERS` : 2 par défaut pour Web, 1 pour repli. `QA_HISTORICAL_WORKERS` : 1 par défaut, 2 uniquement pour diagnostic. Smoke et lots complémentaires : 1. Aucune option de répétition/réessai/multi-projet acceptée par le registre.

```powershell
node --test scripts/qualification-820-policy.test.cjs scripts/qualification-820-register.test.cjs scripts/final-qualification-plan.test.cjs scripts/final-qualification-gate.test.cjs
node scripts/final-qualification-plan.cjs --list
node scripts/run-qualification-820.cjs --list
# Après autorisation explicite de la campagne, une seule invocation du registre complet :
node scripts/run-qualification-820.cjs
# Puis les autres lots du plan (une invocation chacun), serveur candidat exact sur loopback,
# dossiers de rapports uniques par lot, Worker local isolé démarré uniquement pour les lots requis.
```

La qualification finale reste à réaliser ; corriger toute anomalie sans transférer de PASS ancien, vérifier les preuves exactes et obtenir l'accord avant publication main. Ne pas inclure les rapports bruts, fichiers temporaires ou sources privées au dépôt public.

Le garde final `node scripts/final-qualification-gate.cjs FINAL_EVIDENCE_JSON EXPECTED_SHA` refuse un lot absent/en échec, un SHA divergent, un compteur incomplet ou des revues visuelle/en ligne non résolues, même si les 820 IDs sont PASS. Les preuves synthétiques Node ne représentent aucune preuve produit. La synthèse probante ne peut être constituée qu’après exécution réelle de chaque lot ; le garde ne déclenche ni GO de diffusion ni publication.
