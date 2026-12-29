# TECHNOLOGIE — Consolidation documentaire et catalogue V23, 29 décembre 2026

**Périmètre autorisé : documentation et catalogue Qualité et développement uniquement.** V23 publiée au commit `7a4386562e34bae683d78d3209727024ee934c8a`, qualification complète du produit `da6ccb319c4fc241ed71c5c70ef190867508085e`, HTML SHA-256 `eb4ebb069a420adb297932fdb9715cc70dd2e0913c25c74b782c079974c0a0aa`. Voir [qualification V23](QA_V23_SHARED_INTERFACE.md). Le nouveau candidat de consolidation, HTML SHA-256 `7b58df64073cde2bdf549e2f43362f5296e1d0400608364e38d5f8cccdc0c552`, est distinct de l'HTML intégralement qualifié : aucune campagne complète n'a été prétendue sur cette nouvelle empreinte.

## Catalogue

- Génération depuis le rapport complet V23 authentifié par le registre et le contrôle final : 820/820 identifiants PASS, 818 oracles distincts (154 Web + 2 smoke + 662 moteur instrumenté), 2 aliases, 31 archives complémentaires, soit 849 entrées. Aucun test ni archive retiré ; les 818 objets du registre sont strictement identiques à ceux du catalogue V22.1/V23 publié.
- Seuls les trois champs `reference`, `date` et `sha256` du bloc `PERMANENT_QA` changent : V23, 2026-12-29, empreinte du véritable candidat qualifié. L'intégralité des octets hors des marqueurs du bloc est identique à V23. On n'attribue jamais le résultat au SHA du fichier qui affiche cette preuve. La preuve V21 reste historique dans Git et les rapports antérieurs ; les 31 archives conservent leurs dates et statuts originaux.
- L'assertion de référence dans le test dédié a été adaptée. Aucun autre test ni paramètre de campagne modifié.

## Qualification du complément

Firefox uniquement, 7/7 tests du catalogue réussis, zéro échec, instable ou ignoré (34,3 s). Parcours intégral des 22 pages, 818 identifiants uniques, 31 archives, deux aliases, filtres, recherche et exactitude de la référence V23 ; six profils portrait/paysage/bureau en clair et sombre, contraste calculable, absence de débordement, fermeture et erreurs JavaScript. Rapport JSON de cette exécution SHA-256 `7ee4633bd869452b14f1ef4afa4ab6c60b3860522a31222d19fb8a39de92c732`. Preuve préalable complète V23 SHA-256 `d0c7e264f97c7061f3ae90b2ac1610bfe565930d4f5916df173f0681fcc20824`. Les rapports bruts privés restent hors du dépôt public.

Différence exclusivement documentaire : règles, rendu hors catalogue, commandes, stockage, Worker, assets, workflows et 818 objets de tests inchangés. La différence de métadonnées et le test ciblé ne justifient pas de rejouer à l'identique les 820 contrôles de gameplay ; la qualification complète reste expressément attachée à son empreinte originale. La recette physique Android, la qualification du serveur en production et la durabilité TX1 restent séparées. La notice juridique (contact à compléter) n'est pas modifiée.

Statut : consolidation testée localement ; autorisation distincte de diffusion sur main donnée le 29/12/2026 à 10 h 28 CET pour cette nouvelle empreinte.
