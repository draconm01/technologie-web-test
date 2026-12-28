# TECHNOLOGIE — Qualification consolidée P1 V22 (28 décembre 2026)

**Verdict : éligible à la revue technique locale ; diffusion sur main autorisée séparément par le propriétaire le 28/12/2026 à 21 h 18 CET.** Référence publique précédente V21. HTML candidat V22 (base source `76d0098`) SHA-256 `f5dd0054c66ec0faac4c44ca96d2cf3b9ba02e8ec74ad28463cf664497182f6e`. Assets, moteur, Worker et HTML inchangés pendant la consolidation. Firefox uniquement ; aucune GitHub Actions, aucun déploiement Worker.

## Exécution et preuves

| Périmètre | Résultat exact |
|---|---|
| Registre historique | 820/820 identifiants PASS, 818 oracles distincts : 154 Web fonctionnels, 2 smoke, 662 moteur instrumenté. Les 27 premiers succès ont été réconciliés avec le journal original et les 127 nouveaux contrôles Web restants ; aucune répétition des 27 succès, aucune absence ou erreur de mode. |
| Médias et politique de recette | 238 illustrations conformes ; 20 tests de garde initiaux réussis. Sept tests du garde final actualisé réussis séparément. |
| Interaction, visuel et catalogue | 3/3, 12/12, 7/7 ; 6/6 contrôles des titres harmonisés. Catalogue : 818 entrées distinctes + 31 archives (849), 22 pages, deux aliases. Le résultat V21 embarqué est toujours daté comme preuve V21, non transféré artificiellement à V22. |
| Tutoriels | 30/30 parcours d'audit (29 + 1 reprise ciblée), 25/25 contrôles du tutoriel 2, 42/42 placement, 6/6 sortie (5 + 1 reprise). |
| Interface et pages | 561 assertions sur 3 profils ; 26/26 parcours de pages (24 + 2 reprise ciblée, 668 assertions réussies). |
| Immersion | 18/18 et design conforme ; 9 mesures insets natifs nuls, 9 simulations mémoire de 24 px. Pas d'Android physique. |
| Worker local | Six suites concluantes (flow, playthrough, ws, lobby, UI, phases CD). Pas de service de production testé ou déployé. |
| Contraste factions | 24 états, 6 factions, deux écrans et deux thèmes ; aucun échec automatique ; 1 912 gradients, aucun minimum sous seuil ; 24 captures revues visuellement. Code brut 2 (revue). |
| Matrice des thèmes | 15 cas, dont 12 combinaisons appareil/thème et 3 changements dynamiques, 1 345 états ; 54 641 mesures calculables, 39 098 non calculables, 22 834 gradients, aucun minimum sous seuil ni échec automatique. 80 captures (40 paires) examinées. Code brut 1 pour 18 écarts de comparaison multijoueur de parties différentes. |
| Même partie / tirage identique | 196 états, 6 groupes, 98 comparaisons et 98 adaptations conformes ; puis 336 états, 12 profils en Worker local distinct à graine fixe, 3 042 mesures calculables, 4 878 non calculables, 2 868 gradients tous au-dessus du seuil, aucune divergence système/explicite, aucun échec ni erreur. Codes bruts 2 (revue), pas de simulation transférée en production. |

## Reprises ciblées, sans réexécuter des succès

Bilan initial des 25 lots : 18 PASS, 5 FAIL et 2 REVIEW_REQUIRED. Les résultats initiaux restent intacts.

- Audit tutoriels : un cas desktop sombre/technologie bloqué initialement (NO_ACTION_TARGET), puis nouvelle tentative bloquée à l'étape suivante. Le troisième essai a montré que le focus et la bulle apparaissaient, respectivement après 741 ms et 280 ms depuis le premier relevé du diagnostic. Le bouton/cible a été réellement actionné ; six étapes et sortie réussies. L'attente bornée (2 s) est capitalisée sans supprimer ni assouplir les assertions de placement. Une intermittence initiale reste documentée, pas une garantie de stabilité absolue.
- Placement et sortie : mauvais chemin du harnais initial (404), arrêt des lots incomplets, reprise avec le HTML et les assets exacts. Placement 42/42. Sortie 5/6, puis défense seule réussie après ajout d'une observation bornée de la bulle ; restauration exacte de la partie, retrait du panneau et des indices, retour hub. Les échecs bruts sont conservés.
- Pages : l'ancien oracle attendait plus de 100 lignes simultanées ; la pagination réelle affiche 40 sur 849. Seuls les deux parcours qualité ont été rejoués, avec page suivante/précédente, détail, recherche de V6-WEB-116, absence de résultat, restauration et fermeture. Le tiret demi-cadratin U+2013 du libellé a été correctement pris en compte.
- Thèmes : les 18 écarts bruts sont limités aux palettes de cartes multijoueur (styles, disponibilité, art, coût, et une absence d'identité commune). Le même plateau et le banc séparé à graine fixe les réconcilient. Le Worker semé est un banc de diagnostic local, jamais une version à déployer ; seul le tirage a été fixé, quatre autres sources identiques.

## Décision de la porte technique

18 lots PASS bruts, 4 PASS_AFTER_RECOVERY et 3 ADJUDICATED_REVIEW. Les codes bruts des sept lots réconciliés sont préservés (non convertis en 0). Le garde `scripts/final-qualification-gate.cjs` vérifie la provenance et les empreintes des preuves, les comptes, les échecs/remplacements disjoints et l'arbitrage limité des thèmes. Verdict réel : `ELIGIBLE_FOR_TECHNICAL_REVIEW_NOT_PUBLICATION_APPROVAL`. Manifeste de preuves local `final-evidence-v22.json` SHA-256 `a0f43fa046235f958a223a94de30a7a4945f94ecb4390af96c6c0d4a103cfe16`. Rapports bruts, captures, archives privées du moteur et observations conservés séparément ; aucune donnée privée n'est incorporée à ce document.

**Limites** : les occurrences dont le contraste ne peut être calculé ne sont pas déclarées conformes individuellement. Les revues visuelles sont ciblées, pas une certification pixel exhaustive. Aucun test sur un smartphone physique, aucune qualification de durabilité TX1-R2 ni du Worker de production. Aucun changement de règles, sauvegardes, illustrations ou produit pendant les reprises. Autorisation distincte de publication reçue ; elle ne vaut pas qualification physique Android ni déploiement du Worker.