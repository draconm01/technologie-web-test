> **Archive de migration des médias v2.10.3.** Les constats ci-dessous ne décrivent pas l'état actuel : 238 WebP et 47 WAV sont vérifiés dans la version du 01/01/2027. Le JSON historique QA_REPORT.json est conservé sans réécriture. Voir [rapport actuel](QA_V25_CONSOLIDATION_20270101.md).

---

# Contrôle de migration des médias — TECHNOLOGIE v2.10.3

- Source de référence : `TECHNOLOGIE_v2.10.3_guide_factions_fiches_compactes.html` ; SHA-256 `4c529ce833ada935148b9deeb4d0eefbe14adc8707b72375399db9447d2ae9f9`.
- 229/238 illustrations WebP extraites **sans recompression**, et empreintes SHA-256 vérifiées.
- 9 blocs Base64 préexistants mal formés, conservés dans le HTML : `full-t5`, `thumb-t6`, `full-s14`, `full-n5`, `full-h16`, `full-b7`, `thumb-n11`, `thumb-nx10`, `thumb-nx16`. Ils peuvent requérir un audit de récupération séparé.
- HTML 55,87 Mo → 5,47 Mo, hors illustrations externes (37,81 Mo au total). Cela ne garantit pas une réduction équivalente de la somme des transferts réseau.
- 244 balises `<script>` conservées ; une seule section JS exécutable modifiée, uniquement pour l'URL des images.
- CSS identique octet pour octet ; syntaxe JS validée avec `node --check`.
- Chromium sur HTML injecté, 1440×900 et 412×915 : chargement sans erreur JavaScript, pas de débordement horizontal.
- Accès HTTP localhost dans Chromium bloqué (`ERR_BLOCKED_BY_ADMINISTRATOR`) : **aucune validation du chargement réel des fichiers externes en navigateur**.
- Dépôt distant non modifié, GitHub Pages non publié ; une recette sur HTTPS réelle est indispensable.
