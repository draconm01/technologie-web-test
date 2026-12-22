# TECHNOLOGIE — WEB45 RC01

RC01-CHARGEMENT (45 cartes), publiée le 19 décembre 2026 à la même adresse. Commit produit `a2bb6bd15c9fc6034580ede00f96e5fa253b1721` ; SHA-256 du HTML `34e29415af0400321cbb453ff4cc74bc8e22980e3a13af08a3097fe598ef0136`. Ce commit désigne les octets du produit, non le dernier commit documentaire.

[Jouer](https://draconm01.github.io/technologie-web-test/). L'accueil présente un écran de chargement puis le menu automatiquement.

## Organisation
- index.html : jeu Web.
- assets/art/ : 238 illustrations WebP ; manifeste dans assets/art-manifest.json.
- scripts/verify-media.cjs et tests/ : contrôles existants, à utiliser selon un mandat de qualification.
- [État actuel](PROJECT_STATE.md), [Décisions](DECISIONS.md), [Prochaines étapes](NEXT_STEPS.md), [Bilan de qualification](TEST_REPORT.md), [Journal](CHANGELOG.md).

Les rapports QA_* de v2.10.3 constituent des archives historiques, non des résultats de RC01. Les trois workflows de tests personnalisés restent désactivés ; Pages natif assure uniquement la diffusion autorisée.

## Sauvegardes
Les nouvelles parties utilisent 45 cartes. Aucune migration automatique de l'ancien stockage ; garder une exportation de secours avant tout changement d'origine. Une sauvegarde d'une autre origine n'est pas automatiquement récupérée.
