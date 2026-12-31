# Registre permanent — dernière preuve V25 lot 47 R2 (31 décembre 2026)

[Qualification V25 lot 47 R2](QA_V25_LOT47_QUALIFICATION.md) : 820/820 identifiants PASS, 818 oracles, 154 Web, 2 smoke, 662 moteur instrumenté ; 0 manquant, ignoré, instable ou non reconnu. Empreinte HTML du candidat `3a1bff15f943f55f83bb1cfd4e6f595159cc9d8e6a7e02574a86ef2af3928a32` ; preuve registre `073a3a3078f56a99bd89bf1a6f0e3df6f4fd5fdfeed083f030ffaad1e2e7e506` (indexée dans [QA_V25_LOT47_EVIDENCE.json](QA_V25_LOT47_EVIDENCE.json)). Deux aliases et 31 archives complémentaires dans le catalogue. Aucun rapport brut ni source historique privée publié. Les références V23 et antérieures ci-dessous restent historiques.

---

# Registre permanent — dernière preuve V23 (29 décembre 2026)

[Qualification V23](QA_V23_SHARED_INTERFACE.md) : 820/820 identifiants PASS, 818 oracles, 154 Web, 2 smoke, 662 moteur instrumenté. Deux aliases et 31 archives complémentaires dans le catalogue. Empreinte de la preuve V23 `eb4ebb069a420adb297932fdb9715cc70dd2e0913c25c74b782c079974c0a0aa`. Le [complément catalogue](QA_V23_CATALOGUE_CONSOLIDATION.md) affiche cette véritable référence, sans modifier ni relancer le registre. Aucun rapport brut ni source historique privée publié. La référence V22 ci-dessous est historique.

---

# Registre permanent des 820 tests historiques

Dernière qualification : [V22 Firefox, 820/820 IDs, 818 oracles distincts, 28 décembre 2026](QA_V22_QUALIFICATION.md). Les preuves privées restent hors dépôt public.

## Exécution locale, sans GitHub Actions
- 820 identifiants historiques, 818 oracles distincts : 154 fonctionnels Web + 2 smoke, et 662 moteur instrumenté. Les deux parcours UI historiques sont dédupliqués par équivalence complète d'oracle avec les tests Web, renforcés en conséquence.
- Les sources historiques privées **ne sont pas intégrées dans ce dépôt public**. Le générateur vérifie les empreintes des fichiers originaux avant toute adaptation. Ne jamais déposer le dossier généré, l'ancien HTML, les archives ou rapports privés dans ce dépôt.
- Node.js et @playwright/test (Firefox installé localement) requis. Aucun serveur externe nécessaire.

```powershell
$env:QA_HISTORICAL_SOURCES = '<dossier local autorisé des sources historiques originales>'
$env:QA_REPORT_DIR = '<dossier de rapports hors du dépôt>'
$env:QA_HTML = '<fichier HTML candidat exact, facultatif>'
$env:QA_EXPECTED_SHA256 = '<empreinte SHA-256 attendue du candidat>'
node --test scripts/qualification-820-policy.test.cjs scripts/qualification-820-register.test.cjs scripts/final-qualification-plan.test.cjs scripts/final-qualification-gate.test.cjs
node scripts/final-qualification-plan.cjs --list
node scripts/run-qualification-820.cjs --list
node scripts/run-qualification-820.cjs
```

Sans QA_HTML, le runner lit les octets du blob git HEAD:index.html, pas la copie de travail convertie CRLF. Le candidat explicite est servi sur un port HTTP loopback éphémère, avec ses actifs locaux. Sans source privée authentifiée, les 662 cas moteur sont signalés bloqués et la sortie est non nulle ; les tests Web restent exécutables. Options : --web-only, --smoke, --historical-only, --grep/-g et --grep-invert/-gv Playwright. Un filtre grep explicite signale une campagne partielle. Pour une campagne non filtrée, tout cas sélectionné manquant, non exécuté, ignoré, bloqué, inconnu ou en échec entraîne un code non nul. --list vérifie uniquement la correspondance exhaustive des titres sélectionnés, sans PASS ; une liste filtrée est signalée comme inventaire partiel. Exécuter les tests Web et moteur sur **le même candidat**, sans modifier le produit et sans prétendre qu'un inventaire --list est une réussite.

Chaque invocation crée un nouveau sous-dossier qualification-820-* dans QA_REPORT_DIR (ou dans le dossier temporaire si non renseigné). Le chemin exact est affiché dès le démarrage et dans la synthèse finale ; aucune sortie antérieure ne peut être relue. Le JSON register-820-results.json conserve le résultat réel par ID ; PASS (assertions exécutées), FAIL, SKIPPED, NOT_RUN, BLOCKED_SOURCE, BLOCKED_GENERATION. Les nouveaux tests hors registre sont rapportés séparément. Les sorties de lots peuvent être regroupées avec node scripts/merge-qualification-820-results.cjs <rapport1> <rapport2> ... ; refus des empreintes différentes, conflits signalés. Les rapports restent hors dépôt.

## Adaptations et limites
- Format 45, anciennes sauvegardes 60 : import/export officiel, restauration et reprise confirmée IndexedDB ; aucune injection directe dans le stockage natif. Le test v04 adapte explicitement l'oracle : une ancienne clé reste intacte, **pas** de migration automatique ; l'ancien oracle d'affichage automatique à 60 n'est plus applicable depuis la décision d'annulation. Le titre source demeure dans le registre.
- Les 12 duels croisés Nexus/Spectre gardent graines, niveaux, politiques, résultat terminal, comptage, contrôle des decks, déploiement/attaque et clics réels des technologies/résolution ; les deux scénarios ciblés contre-technologies conservent leurs vérifications de pile, de coût et de cible.
- Moteur: le banc compare la logique instrumentée du candidat réel dans Firefox aux modèles et fonctions historiques adaptés au moteur actuel. Les fixtures d'initiation d'une technologie normale partent de main1 puis passent en phase de technologie/réaction ; elles conservent leurs assertions de survie, pile, coûts et effets. La VM utilise un bootstrap synchronisé, une sauvegarde et un rendu neutralisés, un chronomètre de test. L'ancien moteur est authentifié mais n'est plus l'oracle de deck et de phase : les comparaisons portent sur le modèle Web courant, le simulateur indépendant historique et les invariants de chaque scénario. Les identifiants, graines, matrices et assertions des scripts restent préservés (sauf adaptation explicitement indiquée). Le simulateur historique indépendant comprend désormais la décision de défense tactique du robot (technologies instantanées de dégâts, soin et renfort), avant la résolution du combat. Il ne fait pas appel à la décision native aiMayRespond et conserve la comparaison stricte de chaque action et état, ainsi que les checkpoints et le résultat terminal.
- Les résultats moteur instrumentés ne prouvent **ni le stockage physique, ni les gestes réels, ni la durabilité** ; les tests Web couvrent distinctement l'interface et les confirmations. Une poursuite de recette native terminale ou de durabilité requiert sa propre campagne. Les résultats d'une version antérieure ne sont pas transférables.

Source de vérité de la correspondance : tests/historical-820-map.json. Le registre conserve les IDs historiques et les noms actuels, sans preuves privées, liens internes ni anciens fichiers confidentiels.


**Directive 28/12/2026 :** Firefox uniquement pour les prochains lancements ; les 820 résultats V21 acquis avant la directive et le rejeu Web Firefox 156/156 sont détaillés dans TEST_REPORT.md. `QA_VIEWPORT_ONLY=1` est imposé dans les configurations Firefox pour les tests nécessitant une géométrie de viewport sans le paramètre isMobile non pris en charge. Les tests tactiles distincts contrôlent hasTouch avec isMobile=false. Les titres historiques (dont la mention Chromium d’un smoke) restent des clés de correspondance, pas le moteur de lancement.


**Préparation V22 :** QA_WORKERS=2 pour Web par défaut, QA_HISTORICAL_WORKERS=1 pour le moteur (1/2 bornés pour diagnostics), smoke=1. Les 154 Web et 2 smoke sont déjà dans le registre ; ne jamais les lancer en second lot. V6-WEB-115 conserve les deux viewports et V6-WEB-116 décode une fois les 238 actifs. Validation stricte des aliases, refus des répétitions et de la fusion de PASS dupliqués ; les diagnostics ne sont pas des preuves finales. Voir [QA_PERF_01_02.md](QA_PERF_01_02.md).
