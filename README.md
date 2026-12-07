# TECHNOLOGIE v2.10.3 — préversion Web

Le dépôt public contient la préversion Web avec 238 images WebP externes. Le jeu HTML autonome et les suites de qualification approfondies sont dans le dépôt privé draconm01/jdc-technologie.

## Organisation
- index.html : jeu Web.
- assets/art/ : 238 fichiers WebP.
- assets/art-manifest.json : identifiants, tailles et empreintes SHA-256.
- scripts/verify-media.cjs : vérification des 238 images et des références HTML.
- tests/site-smoke.spec.cjs : contrôles Chromium d'accueil, de choix de faction et de décodage de toutes les images.
- QA_REPORT.md et QA_REPORT.json : rapports historiques initiaux, non représentatifs de tous les correctifs ultérieurs.
- QA_STATUS_2026-12-07.md : synthèse de l'état actuel.

## Exécuter les contrôles
Depuis la racine :
    node scripts/verify-media.cjs
    npm install --no-save --package-lock=false @playwright/test@1.65.1
    npx playwright install chromium
Dans un terminal :
    python3 -m http.server 8765 --bind 127.0.0.1
Dans un autre :
    npx playwright test --project=chromium

Le workflow Validate TECHNOLOGIE web media and browser exécute ces vérifications sur push et pull request.

Ces contrôles ne prouvent pas à eux seuls l'équilibrage des factions, les parties complètes, le bon fonctionnement de toutes les IA ou les performances Android.

## Sauvegardes
Une sauvegarde locale ou issue d'une autre origine HTTPS n'est pas automatiquement récupérée sur GitHub Pages. Exporter sa sauvegarde avant de changer d'origine.

Site de test : https://draconm01.github.io/technologie-web-test/
